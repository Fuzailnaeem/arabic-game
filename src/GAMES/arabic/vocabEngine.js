import { shuffle, makeRng } from "./quiz";
import { VOCAB_CATEGORIES, WORDS, WORD_BY_ID, catWords } from "./vocabData";
import { hasArabicVoice } from "./speech";
import { todayKey, yesterdayKey } from "./useProgress";

// ---------- Spaced repetition (Leitner boxes) ----------
// box 0 = abhi seekha / bhoola (foran revision), box 5 = sab se pakka
// Sahi jawab: box +1 aur agla revision door. Ghalat: box kam aur revision foran.
export const DAY = 24 * 60 * 60 * 1000;
export const BOX_DAYS = [0, 1, 3, 7, 14, 30]; // box -> agla revision kitne din baad
export const MASTER_BOX = 4; // lagatar 4 baar sahi = mastered

const emptyRec = () => ({ box: 0, due: 0, seen: 0, correct: 0, wrong: 0, last: null });

export const isMastered = (r) => r.box >= MASTER_BOX;
export const isDifficult = (r) => r.wrong >= 2 && r.wrong >= r.correct;

// ---------- Daily goals ----------
export const VOCAB_GOALS = [
  { id: "learn", title: "Learn 10 new words", key: "learned", target: 10, xp: 30, coins: 15 },
  { id: "revise", title: "Revise 5 learned words", key: "revised", target: 5, xp: 20, coins: 10 },
  { id: "match", title: "Complete a matching challenge", key: "matched", target: 1, xp: 15, coins: 5 },
  { id: "correct", title: "Get 8 correct answers in vocabulary quizzes", key: "correct", target: 8, xp: 25, coins: 10 },
  { id: "speak", title: "Practice pronunciation: listen to 5 words", key: "spoken", target: 5, xp: 15, coins: 5 },
];

export const freshDaily = () => ({
  date: todayKey(),
  learned: 0,
  revised: 0,
  matched: 0,
  correct: 0,
  spoken: 0,
  claimed: {},
});

export const ensureDaily = (v) => (v.daily.date === todayKey() ? v : { ...v, daily: freshDaily() });
export const dailyView = (v) => (v.daily.date === todayKey() ? v.daily : freshDaily());

// ---------- Streak ----------
export function touchVocabStreak(v) {
  const today = todayKey();
  if (v.streak.last === today) return v;
  const count = v.streak.last === yesterdayKey() ? v.streak.count + 1 : 1;
  return { ...v, streak: { count, last: today } };
}

export const vocabStreak = (v) =>
  v.streak.last === todayKey() || v.streak.last === yesterdayKey() ? v.streak.count : 0;

// ---------- Progress updates (sab pure functions) ----------
export function introduceWord(v0, id) {
  if (v0.words[id]) return v0;
  const v = touchVocabStreak(ensureDaily(v0));
  const now = Date.now();
  return {
    ...v,
    words: { ...v.words, [id]: { ...emptyRec(), seen: 1, due: now, last: now } },
    daily: { ...v.daily, learned: v.daily.learned + 1 },
  };
}

export function addSpoken(v0) {
  const v = touchVocabStreak(ensureDaily(v0));
  return { ...v, daily: { ...v.daily, spoken: v.daily.spoken + 1 } };
}

export function markMatched(v0) {
  const v = touchVocabStreak(ensureDaily(v0));
  return { ...v, daily: { ...v.daily, matched: v.daily.matched + 1 } };
}

export function answerWord(v0, id, ok, { review = false } = {}) {
  const v = touchVocabStreak(ensureDaily(v0));
  const now = Date.now();
  const prev = v.words[id];
  const r = prev || emptyRec();

  let box = r.box;
  if (ok) box = Math.min(box + 1, BOX_DAYS.length - 1);
  else box = box >= 3 ? box - 2 : 0;

  const rec = {
    box,
    due: ok ? now + BOX_DAYS[box] * DAY : now, // ghalat = foran dobara revision
    seen: r.seen + 1,
    correct: r.correct + (ok ? 1 : 0),
    wrong: r.wrong + (ok ? 0 : 1),
    last: now,
  };

  return {
    ...v,
    words: { ...v.words, [id]: rec },
    stats: {
      ...v.stats,
      answered: v.stats.answered + 1,
      correct: v.stats.correct + (ok ? 1 : 0),
    },
    daily: {
      ...v.daily,
      learned: v.daily.learned + (prev ? 0 : 1),
      revised: v.daily.revised + (review && prev ? 1 : 0),
      correct: v.daily.correct + (ok ? 1 : 0),
    },
  };
}

// ---------- Counts ----------
export const learnedCount = (v) => Object.keys(v.words).filter((id) => WORD_BY_ID[id]).length;
export const masteredCount = (v) =>
  Object.entries(v.words).filter(([id, r]) => WORD_BY_ID[id] && isMastered(r)).length;

export function dueIds(v, now = Date.now()) {
  return Object.entries(v.words)
    .filter(([id, r]) => WORD_BY_ID[id] && r.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

// "new" | "due" (revision chahiye) | "learning" | "mastered"
export function wordState(v, id) {
  const r = v.words[id];
  if (!r) return "new";
  if (isMastered(r)) return "mastered";
  if (r.due <= Date.now()) return "due";
  return "learning";
}

export function vocabSummary(v) {
  const now = Date.now();
  const recs = Object.entries(v.words).filter(([id]) => WORD_BY_ID[id]);
  return {
    total: WORDS.length,
    learned: recs.length,
    mastered: recs.filter(([, r]) => isMastered(r)).length,
    due: recs.filter(([, r]) => r.due <= now).length,
    difficult: recs.filter(([, r]) => isDifficult(r)).length,
    accuracy: v.stats.answered ? Math.round((v.stats.correct / v.stats.answered) * 100) : 0,
    streak: vocabStreak(v),
    cats: VOCAB_CATEGORIES.map((c) => {
      const ids = catWords(c.id).map((w) => w.id);
      return {
        id: c.id,
        total: ids.length,
        learned: ids.filter((id) => v.words[id]).length,
        mastered: ids.filter((id) => v.words[id] && isMastered(v.words[id])).length,
      };
    }),
  };
}

// ---------- Arabic letters (Complete the Word) ----------
const MARKS = /[\u064B-\u065F\u0670\u0640]/g;
const BASE = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي".split("");
const SIMILAR = [
  ["ب", "ت", "ث", "ن", "ي"], ["ج", "ح", "خ"], ["د", "ذ"], ["ر", "ز"], ["س", "ش"],
  ["ص", "ض"], ["ط", "ظ"], ["ع", "غ"], ["ف", "ق"], ["ك", "ل"], ["ه", "ح"], ["م", "ن"],
];

const skeleton = (ar) => Array.from(ar.replace(MARKS, "").replace(/\s+/g, ""));

function hideable(w) {
  if (/\s/.test(w.ar.trim())) return [];
  const chars = skeleton(w.ar);
  if (chars.length < 3) return [];
  return chars.map((c, i) => (BASE.includes(c) ? i : -1)).filter((i) => i >= 0);
}

export const isCompletable = (w) => hideable(w).length >= 3;

// ---------- Questions (Quiz.jsx ke format mein) ----------
const nid = (() => {
  let n = 0;
  return () => `vq${++n}`;
})();
const norm = (s) => String(s || "").trim().toLowerCase();

// Ghalat options: pehle usi category se, phir baaqi alfaaz se
function distract(word, n, keyFn, rng) {
  const same = shuffle(WORDS.filter((w) => w.id !== word.id && w.cat === word.cat), rng);
  const other = shuffle(WORDS.filter((w) => w.id !== word.id && w.cat !== word.cat), rng);
  const seen = new Set([keyFn(word)]);
  const out = [];
  for (const c of [...same, ...other]) {
    const k = keyFn(c);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(c);
    if (out.length === n) break;
  }
  return out;
}

// Mode 3: English dekho, sahi Arabic lafz chuno
function qGuess(w, rng) {
  const opts = shuffle([w, ...distract(w, 3, (x) => x.ar, rng)], rng);
  return {
    id: nid(),
    type: "mcq",
    wordId: w.id,
    prompt: "Sahi Arabic lafz chuno",
    promptText: w.en,
    promptUr: w.ur,
    options: opts.map((o) => ({ text: o.ar, ar: true, sub: o.tr })),
    answer: opts.indexOf(w),
    explain: w,
  };
}

// Arabic dekho, sahi matlab chuno (review mein bhi kaam aata hai)
function qMeaning(w, rng) {
  const opts = shuffle([w, ...distract(w, 3, (x) => norm(x.en), rng)], rng);
  return {
    id: nid(),
    type: "mcq",
    wordId: w.id,
    prompt: "Is Arabic lafz ka matlab kya hai?",
    promptAr: w.ar,
    promptTr: w.tr,
    audio: w.ar,
    options: opts.map((o) => ({ text: o.en, sub: o.ur, subRtl: true })),
    answer: opts.indexOf(w),
    explain: w,
  };
}

// Mode 4: awaaz suno, sahi lafz pehchano
function qListen(w, rng) {
  const opts = shuffle([w, ...distract(w, 3, (x) => x.ar, rng)], rng);
  return {
    id: nid(),
    type: "mcq",
    wordId: w.id,
    prompt: "Suno aur sahi Arabic lafz chuno",
    audio: w.ar,
    autoPlay: true,
    options: opts.map((o) => ({ text: o.ar, ar: true, sub: o.tr })),
    answer: opts.indexOf(w),
    explain: w,
  };
}

// Mode 5: ek harf chhupa hai, sahi harf chuno
function qComplete(w, rng) {
  const idxs = hideable(w);
  if (idxs.length < 3) return null;
  const chars = skeleton(w.ar);
  const idx = idxs[Math.floor(rng() * idxs.length)];
  const c = chars[idx];
  const similar = shuffle((SIMILAR.find((g) => g.includes(c)) || []).filter((x) => x !== c), rng).slice(0, 2);
  const rest = shuffle(BASE.filter((x) => x !== c && !similar.includes(x)), rng);
  const opts = shuffle([c, ...[...similar, ...rest].slice(0, 3)], rng);
  return {
    id: nid(),
    type: "mcq",
    wordId: w.id,
    prompt: "Gum harf (missing letter) chuno",
    promptAr: chars.map((x, i) => (i === idx ? "_" : x)).join(" "),
    promptSub: w.en,
    options: opts.map((o) => ({ text: o, ar: true })),
    answer: opts.indexOf(c),
    explain: w,
  };
}

// Mode 6: bina hint ke yaad karo, phir khud batao yaad tha ya nahi
function qRecall(w) {
  return {
    id: nid(),
    type: "recall",
    wordId: w.id,
    prompt: "Is lafz ka matlab yaad karo",
    promptAr: w.ar,
    audio: w.ar,
    explain: w,
  };
}

// Mode 2: Arabic ko matlab se milao
function qMatch(words) {
  return {
    id: nid(),
    type: "match",
    prompt: "Arabic ko uske matlab se milao",
    pairs: words.map((w, i) => ({ id: i, wordId: w.id, ar: w.ar, tr: w.tr, en: w.en, ur: w.ur })),
    explain: null,
  };
}

function qFor(kind, w, rng, canListen) {
  let k = kind;
  if (k === "listen" && !canListen) k = "guess";
  if (k === "complete" && !isCompletable(w)) k = "meaning";
  if (k === "guess") return qGuess(w, rng);
  if (k === "meaning") return qMeaning(w, rng);
  if (k === "listen") return qListen(w, rng);
  if (k === "complete") return qComplete(w, rng) || qMeaning(w, rng);
  if (k === "recall") return qRecall(w);
  return null;
}

export const MODE_TITLES = {
  learn: "Learn Words",
  match: "Match the Meaning",
  guess: "Guess the Word",
  listen: "Listen & Identify",
  complete: "Complete the Word",
  recall: "Recall Challenge",
  review: "Review Words",
};

export function modeAvailability(mode, v, catId, voice) {
  const words = catWords(catId);
  if (mode === "listen" && !voice) return { ok: false, reason: "Is device pe Arabic voice nahi mili" };
  if (mode === "recall" && !words.some((w) => v.words[w.id]))
    return { ok: false, reason: "Pehle Learn Words se kuch alfaaz seekho" };
  if (mode === "complete" && !words.some(isCompletable))
    return { ok: false, reason: "Is category ke liye available nahi" };
  return { ok: true };
}

// Session banao. Return: { kind: "cards", words } | { kind: "quiz", questions, review } | { error }
export function buildVocabSession(mode, v, catId) {
  const rng = makeRng(Math.floor(Math.random() * 2 ** 32));
  const cat = VOCAB_CATEGORIES.find((c) => c.id === catId);
  const all = cat ? catWords(cat.id) : WORDS;
  const label = cat ? cat.name : "All words";
  const title = `${MODE_TITLES[mode]} · ${label}`;
  const canListen = hasArabicVoice();

  if (mode === "learn") {
    const fresh = shuffle(all.filter((w) => !v.words[w.id]), rng).sort((a, b) => a.diff - b.diff);
    const known = shuffle(all.filter((w) => v.words[w.id]), rng);
    const words = [...fresh, ...known].slice(0, 10);
    if (!words.length) return { error: "Is category mein abhi alfaaz nahi hain." };
    return { kind: "cards", title, words };
  }

  if (mode === "match") {
    const ws = shuffle(all, rng);
    const rounds = [];
    for (let i = 0; i < ws.length && rounds.length < 2; i += 4) {
      let chunk = ws.slice(i, i + 4);
      if (chunk.length < 4) {
        chunk = [...chunk, ...shuffle(ws.filter((w) => !chunk.includes(w)), rng)].slice(0, 4);
      }
      if (chunk.length >= 3) rounds.push(qMatch(chunk));
    }
    if (!rounds.length) return { error: "Is category mein kaafi alfaaz nahi hain." };
    return { kind: "quiz", title, questions: rounds, review: false };
  }

  if (mode === "guess" || mode === "listen" || mode === "complete") {
    if (mode === "listen" && !canListen) return { error: "Is device pe Arabic voice nahi mili." };
    const pool = mode === "complete" ? all.filter(isCompletable) : all;
    const questions = shuffle(pool, rng)
      .slice(0, 8)
      .map((w) => qFor(mode, w, rng, canListen))
      .filter(Boolean);
    if (!questions.length) return { error: "Is mode ke liye alfaaz nahi mile." };
    return { kind: "quiz", title, questions, review: false };
  }

  if (mode === "recall") {
    const known = all
      .filter((w) => v.words[w.id])
      .sort((a, b) => v.words[a.id].due - v.words[b.id].due)
      .slice(0, 8);
    if (!known.length) return { error: "Pehle Learn Words se kuch alfaaz seekho." };
    return { kind: "quiz", title, questions: known.map(qRecall), review: true };
  }

  if (mode === "review") {
    const ids = dueIds(v).slice(0, 10);
    if (!ids.length) return { error: "Abhi koi lafz revision ke liye due nahi hai." };
    const kinds = ["meaning", "guess", "recall", "complete", "listen"];
    const questions = ids
      .map((id, i) => qFor(kinds[i % kinds.length], WORD_BY_ID[id], rng, canListen))
      .filter(Boolean);
    return { kind: "quiz", title, questions, review: true };
  }

  return { error: "Ye mode nahi mila." };
}