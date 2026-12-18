import { useEffect, useState } from "react";

export const todayKey = (d = new Date()) => {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

export const yesterdayKey = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
};

// Vocabulary ki progress (spaced repetition, streak, daily goals)
export const emptyVocab = () => ({
  words: {}, // { [wordId]: { box, due, seen, correct, wrong, last } }
  streak: { count: 0, last: null },
  stats: { answered: 0, correct: 0, sessions: 0 },
  daily: { date: null, learned: 0, revised: 0, matched: 0, correct: 0, spoken: 0, claimed: {} },
});

export const emptyProgress = () => ({
  started: false,
  xp: 0,
  coins: 0,
  streak: 0,
  lastActive: null,
  levels: {}, // { [levelId]: { stars, attempts } }
  achievements: {}, // { [id]: dateKey }
  dailyDone: null, // aakhri daily challenge ki date
  theme: "gold",
  ownedThemes: ["gold"],
  stats: { correct: 0, wrong: 0, lessons: 0, perfect: 0, daily: 0 },
  vocab: emptyVocab(),
  promosUsed: [],
});

// Saved data ko naye default structure ke saath milata hai (purana data kabhi nahi hatta)
function normalize(saved) {
  const base = emptyProgress();
  const sv = (saved && saved.vocab) || {};
  return {
    ...base,
    ...saved,
    stats: { ...base.stats, ...((saved && saved.stats) || {}) },
    vocab: {
      ...base.vocab,
      ...sv,
      words: sv.words || {},
      streak: { ...base.vocab.streak, ...(sv.streak || {}) },
      stats: { ...base.vocab.stats, ...(sv.stats || {}) },
      daily: {
        ...base.vocab.daily,
        ...(sv.daily || {}),
        claimed: { ...((sv.daily && sv.daily.claimed) || {}) },
      },
    },
  };
}

// Progress kitni "bhari hui" hai (levels + seekhe hue alfaaz)
const richness = (p) =>
  Object.keys((p && p.levels) || {}).length +
  Object.keys((p && p.vocab && p.vocab.words) || {}).length;

const backupKey = (k) => `${k}__backup`;
const corruptKey = (k) => `${k}__corrupt`;

// Backup sirf tab update hota hai jab naya data purane backup se kam na ho
function backupIfRicher(key, raw, saved) {
  try {
    const oldRaw = localStorage.getItem(backupKey(key));
    if (oldRaw) {
      const old = JSON.parse(oldRaw);
      if (richness(old) > richness(saved)) return;
    }
    localStorage.setItem(backupKey(key), raw);
  } catch {
    /* ignore */
  }
}

function load(key) {
  let raw = null;
  try {
    raw = localStorage.getItem(key);
    if (!raw) return emptyProgress();
    const saved = JSON.parse(raw);
    backupIfRicher(key, raw, saved);
    return normalize(saved);
  } catch {
    // Data kharab mila: asli text bacha lo, phir hi default do
    try {
      if (raw) localStorage.setItem(corruptKey(key), raw);
    } catch {
      /* ignore */
    }
    return emptyProgress();
  }
}

// Aaj pehli activity pe streak badhao
export function touchStreak(p) {
  const today = todayKey();
  if (p.lastActive === today) return p;
  const streak = p.lastActive === yesterdayKey() ? p.streak + 1 : 1;
  return { ...p, streak, lastActive: today };
}

// Do din se zyada gap ho to streak 0 dikhao
export function currentStreak(p) {
  if (p.lastActive === todayKey() || p.lastActive === yesterdayKey()) return p.streak;
  return 0;
}

export default function useProgress(storageKey) {
  const [progress, setProgress] = useState(() => load(storageKey));

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      /* ignore */
    }
  }, [storageKey, progress]);

  const reset = () => setProgress(emptyProgress());

  // Poori progress text ke roop mein (file mein save karne ke liye)
  const exportData = () => JSON.stringify(progress);

  // Text se progress wapas lao. true = kamyab, false = galat data
  const importData = (text) => {
    try {
      const saved = JSON.parse(text);
      if (!saved || typeof saved !== "object") return false;
      setProgress(normalize(saved));
      return true;
    } catch {
      return false;
    }
  };

  // Automatic backup se wapas lao. true = mil gaya, false = backup nahi hai
  const restoreBackup = () => {
    try {
      const raw = localStorage.getItem(backupKey(storageKey));
      return raw ? importData(raw) : false;
    } catch {
      return false;
    }
  };

  return { progress, setProgress, reset, exportData, importData, restoreBackup };
}