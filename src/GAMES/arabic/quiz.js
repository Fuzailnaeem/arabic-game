  import { LEVELS, itemsUpTo } from "./data";
  import { hasArabicVoice } from "./speech";

  const norm = (s) => String(s || "").trim().toLowerCase();
  let uid = 0;
  const nextId = () => `q${++uid}`;

  function hashString(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // Seed wala random (daily challenge har din same rehta hai)
  export function makeRng(seed) {
    let a = typeof seed === "number" ? seed >>> 0 : hashString(String(seed));
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  export const shuffle = (arr, rng = Math.random) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const pick = (arr, n, rng) => shuffle(arr, rng).slice(0, n);
  const tokens = (ar) => ar.replace(/[؟،.!?,]/g, " ").split(/\s+/).filter(Boolean);

  // Ghalat options: alag matlab/alag key wale alfaaz
  function distract(item, pool, n, rng, keyOf) {
    const used = new Set([keyOf(item)]);
    const out = [];
    for (const c of shuffle(pool, rng)) {
      if (norm(c.en) === norm(item.en)) continue;
      const k = keyOf(c);
      if (used.has(k)) continue;
      used.add(k);
      out.push(c);
      if (out.length === n) break;
    }
    return out;
  }

  // ---------- Sawal ke types ----------
  function qMeaning(item, ctx) {
    const wrong = distract(item, ctx.pool, 3, ctx.rng, (i) => norm(i.en));
    if (wrong.length < 1) return null;
    const opts = shuffle([item, ...wrong], ctx.rng);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Is Arabic ka matlab kya hai?",
      promptAr: item.ar,
      promptTr: item.tr,
      audio: item.ar,
      options: opts.map((o) => ({ text: o.en, sub: o.ur, subRtl: true })),
      answer: opts.indexOf(item),
      explain: item,
    };
  }

  function qArabic(item, ctx) {
    const wrong = distract(item, ctx.pool, 3, ctx.rng, (i) => i.ar);
    if (wrong.length < 1) return null;
    const opts = shuffle([item, ...wrong], ctx.rng);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Is ko Arabic mein kya kehte hain?",
      promptText: item.en,
      promptUr: item.ur,
      options: opts.map((o) => ({ text: o.ar, ar: true, sub: o.tr })),
      answer: opts.indexOf(item),
      explain: item,
    };
  }

  function qPron(item, ctx) {
    const wrong = distract(item, ctx.pool, 3, ctx.rng, (i) => norm(i.tr));
    if (wrong.length < 1) return null;
    const opts = shuffle([item, ...wrong], ctx.rng);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Sahi talaffuz (pronunciation) chuno",
      promptAr: item.ar,
      audio: item.ar,
      options: opts.map((o) => ({ text: o.tr })),
      answer: opts.indexOf(item),
      explain: item,
    };
  }

  function qListen(item, ctx) {
    if (!ctx.canListen) return null;
    const wrong = distract(item, ctx.pool, 3, ctx.rng, (i) => norm(i.en));
    if (wrong.length < 1) return null;
    const opts = shuffle([item, ...wrong], ctx.rng);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Suno aur sahi matlab chuno",
      audio: item.ar,
      autoPlay: true,
      options: opts.map((o) => ({ text: o.en, sub: o.ur, subRtl: true })),
      answer: opts.indexOf(item),
      explain: item,
    };
  }

  function qFill(item, ctx) {
    const t = tokens(item.ar);
    if (t.length < 2) return null;
    const idx = Math.floor(ctx.rng() * t.length);
    const correct = t[idx];
    const tokenPool = [...new Set(ctx.pool.flatMap((i) => tokens(i.ar)))].filter((x) => x !== correct);
    const wrong = pick(tokenPool, 3, ctx.rng);
    if (wrong.length < 1) return null;
    const opts = shuffle([correct, ...wrong], ctx.rng);
    const endsQ = /[؟?]\s*$/.test(item.ar);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Khali jagah bharo",
      promptAr: t.map((w, i) => (i === idx ? "____" : w)).join(" ") + (endsQ ? " ؟" : ""),
      promptSub: item.en,
      options: opts.map((w) => ({ text: w, ar: true })),
      answer: opts.indexOf(correct),
      explain: item,
    };
  }

  function qArrange(item, ctx) {
    const t = tokens(item.ar);
    if (t.length < 2 || t.length > 6) return null;
    let words = shuffle(t, ctx.rng);
    for (let k = 0; k < 5 && words.join("|") === t.join("|"); k++) words = shuffle(t, ctx.rng);
    return {
      id: nextId(),
      type: "arrange",
      prompt: "Alfaaz ko sahi tarteeb mein lagao",
      hint: item.en,
      hintUr: item.ur,
      audio: item.ar,
      words: words.map((w, i) => ({ id: i, text: w })),
      answer: t,
      explain: item,
    };
  }

  function qMatch(items, ctx) {
    const seen = new Set();
    const uniq = [];
    for (const it of shuffle(items, ctx.rng)) {
      const k = norm(it.en);
      if (seen.has(k)) continue;
      seen.add(k);
      uniq.push(it);
      if (uniq.length === 4) break;
    }
    if (uniq.length < 3) return null;
    return {
      id: nextId(),
      type: "match",
      prompt: "Arabic ko uske matlab se milao",
      pairs: uniq.map((it, i) => ({ id: i, ar: it.ar, tr: it.tr, en: it.en, ur: it.ur })),
      explain: null,
    };
  }

  // Baat-cheet: A ke sawal ka sahi jawab chuno
  function qChat({ prompt, reply }, ctx) {
    const bad = new Set([reply.ar, ...(prompt.ok || [])]);
    const seen = new Set();
    const cands = ctx.pool.filter((i) => {
      if (bad.has(i.ar) || seen.has(i.ar)) return false;
      seen.add(i.ar);
      return true;
    });
    const wrong = pick(cands, 3, ctx.rng);
    if (wrong.length < 1) return null;
    const opts = shuffle([{ ar: reply.ar, tr: reply.tr, right: true }, ...wrong], ctx.rng);
    return {
      id: nextId(),
      type: "mcq",
      prompt: "Is jumle ka sahi jawab kya hoga?",
      promptAr: prompt.ar,
      promptTr: prompt.tr,
      promptSub: prompt.en,
      audio: prompt.ar,
      options: opts.map((o) => ({ text: o.ar, ar: true, sub: o.tr })),
      answer: opts.findIndex((o) => o.right),
      explain: reply,
    };
  }

  const GEN = {
    meaning: qMeaning,
    arabic: qArabic,
    pron: qPron,
    listen: qListen,
    fill: qFill,
    arrange: qArrange,
  };

  function dialoguePairs(d = []) {
    const out = [];
    for (let i = 0; i < d.length - 1; i++) {
      if (d[i].who === "A" && d[i + 1].who === "B") out.push({ prompt: d[i], reply: d[i + 1] });
    }
    return out;
  }

  function generate({ focus, pool, rng, count, order, pairs = [], matchItems }) {
    const ctx = { pool, rng, canListen: hasArabicVoice() };
    const f = shuffle(focus, rng);
    const out = [];
    let t = 0;
    let fi = 0;
    let pi = 0;
    let guard = 0;
    while (out.length < count && guard++ < count * 10) {
      const type = order[t++ % order.length];
      let q = null;
      if (type === "chat") {
        if (pi < pairs.length) q = qChat(pairs[pi++], ctx);
      } else if (type === "match") {
        q = qMatch(matchItems, ctx);
      } else {
        q = GEN[type](f[fi++ % f.length], ctx);
      }
      if (q) out.push(q);
    }
    return out;
  }

  const ORDER = ["meaning", "chat", "arabic", "match", "pron", "fill", "arrange", "listen"];

  // Level ka final quiz: 8 naye alfaaz ke sawal + 2 purane alfaaz ke review sawal
  export function buildLevelQuiz(levelId, { count = 6 } = {}) {
    const rng = makeRng(Math.floor(Math.random() * 2 ** 32));
    const level = LEVELS[levelId - 1];
    const pool = itemsUpTo(levelId);
    const focus = level.content.items;
    const focusSet = new Set(focus.map((i) => i.ar));
    const prior = pool.filter((i) => !focusSet.has(i.ar));
    const reviewN = Math.min(2, prior.length);
    const matchItems = focus.length >= 4 ? focus : [...focus, ...pick(prior, 4 - focus.length, rng)];

    const main = generate({
      focus,
      pool,
      rng,
      count: count - reviewN,
      order: ORDER,
      pairs: dialoguePairs(level.content.dialogue),
      matchItems,
    });

    const ctx = { pool, rng, canListen: hasArabicVoice() };
    pick(prior, reviewN, rng)
      .map((it, i) => (i % 2 ? qArabic(it, ctx) : qMeaning(it, ctx)))
      .filter(Boolean)
      .forEach((q, i) => main.splice(Math.min(main.length, 3 + i * 3), 0, q));

    return main;
  }

  // Chhota practice (dil nahi katte)
  export function buildPractice(levelId) {
    const rng = makeRng(Math.floor(Math.random() * 2 ** 32));
    const level = LEVELS[levelId - 1];
    const pool = itemsUpTo(levelId);
    const focus = level.content.items;
    const focusSet = new Set(focus.map((i) => i.ar));
    const prior = pool.filter((i) => !focusSet.has(i.ar));
    const matchItems = focus.length >= 4 ? focus : [...focus, ...pick(prior, 4 - focus.length, rng)];
    return generate({
      focus,
      pool,
      rng,
      count: 4,
      order: ["match", "meaning", "arabic", "arrange"],
      matchItems,
    });
  }

  // Daily challenge: aaj ki date se seed, seekhe hue alfaaz se 5 sawal
  export function buildDailyQuiz(dateKey, items) {
    if (!items.length) return [];
    const rng = makeRng(dateKey);
    return generate({
      focus: items,
      pool: items,
      rng,
      count: 5,
      order: ["meaning", "arabic", "pron", "fill", "arrange", "match", "listen"],
      matchItems: items,
    });
  }