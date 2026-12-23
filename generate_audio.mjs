import { EdgeTTS } from "node-edge-tts";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const SRC = "src";
const OUT = "public/audio";

// pehli awaz main hai, doosri fallback
const AR_VOICES = ["ar-SA-HamedNeural", "ar-SA-ZariyahNeural"];
const UR_VOICES = ["ur-PK-AsadNeural", "ur-PK-UzmaNeural"];

// code ki saari strings jin mein Arabic/Urdu ho
const STR_RE = /(["'`])((?:(?!\1)[^\n\\])*[\u0600-\u06FF](?:(?!\1)[^\n\\])*)\1/g;

// ye huroof hon to string Urdu samjhi jayegi (Urdu wale ک aur ی bhi)
const URDU_RE = /[ٹڈڑںھہۂۃےۓپچژگکی]/;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const makeTts = (voice) =>
  new EdgeTTS({ voice, lang: voice.slice(0, 5), timeout: 30000 });

const hasAudio = (file) => fs.existsSync(file) && fs.statSync(file).size > 0;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

// ---------- Strings collect karo ----------
const found = new Set();
for (const f of walk(SRC)) {
  if (!/\.(js|jsx|ts|tsx|json)$/.test(f)) continue;
  const code = fs.readFileSync(f, "utf8");
  for (const m of code.matchAll(STR_RE)) {
    const s = m[2].trim();
    const arabicChars = (s.match(/[\u0600-\u06FF]/g) || []).length;
    const latinChars = (s.match(/[A-Za-z]/g) || []).length;
    // sirf wahi strings jo zyada tar Arabic/Urdu hon (Roman Urdu explanations skip)
    if (arabicChars > 0 && latinChars <= arabicChars * 0.3) found.add(s);
  }
}

console.log(`${found.size} Arabic/Urdu strings mili`);
fs.mkdirSync(OUT, { recursive: true });

const manifest = {};
const failed = [];

// ---------- Audio banao (retry + delay ke saath) ----------
for (const t of found) {
  const isUrdu = URDU_RE.test(t);
  const voices = isUrdu ? UR_VOICES : AR_VOICES;
  const key = isUrdu ? "ur:" + t : t; // Urdu ki alag file
  const name =
    crypto.createHash("md5").update(key, "utf8").digest("hex").slice(0, 12) + ".mp3";
  const file = path.join(OUT, name);

  // pehle se bani hui file (khali file dobara banegi)
  if (hasAudio(file)) {
    manifest[t] = name;
    continue;
  }

  let ok = false;
  for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
    const voice = voices[attempt <= 2 ? 0 : 1]; // 3rd, 4th try: doosri awaz
    try {
      await makeTts(voice).ttsPromise(t, file);
      if (!hasAudio(file)) throw new Error("khali audio");
      ok = true;
      console.log(`made (${voice}):`, t);
    } catch (e) {
      fs.rmSync(file, { force: true }); // adhoori file hata do
      console.log(`retry ${attempt} [${voice}] (${e?.message ?? e}):`, t);
      if (attempt < 4) await sleep(2000 * attempt); // 2s, 4s, 6s
    }
  }

  if (ok) {
    manifest[t] = name;
  } else {
    failed.push(t);
    console.log("FAILED:", t);
  }

  await sleep(600); // har request ke beech thoda break
}

fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 1),
  "utf8"
);

console.log(`\nho gaya: ${Object.keys(manifest).length} files ready`);
if (failed.length) {
  console.log(`${failed.length} fail hui, script dobara chalao:`);
  failed.forEach((t) => console.log(" -", t));
}