import { LEVELS, worldDone, totalStars } from "./data";
import { touchStreak, currentStreak, todayKey } from "./useProgress";

export const XP_PER_CORRECT = 10;
export const PERFECT_BONUS = 20;
export const WORLD_BONUS = { xp: 50, coins: 25 };
export const DAILY_BONUS = { xp: 30, coins: 15 };

// 0 galti = 3 stars, 1 galti = 2, 2 galti = 1 (3 galti = dil khatam = fail)
export const starsFor = (mistakes) => (mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1);

export function applyLevelResult(p, levelId, { correct, mistakes }) {
  const stars = starsFor(mistakes);
  const prev = p.levels[levelId];
  const prevStars = prev?.stars || 0;
  const xp = correct * XP_PER_CORRECT + (mistakes === 0 ? PERFECT_BONUS : 0);
  // Coins: pehli baar poora; dobara khelne pe sirf jab stars badhein
  const coins = prevStars === 0 ? 10 + stars * 5 : Math.max(0, stars - prevStars) * 5;

  let next = touchStreak(p);
  next = {
    ...next,
    started: true,
    xp: next.xp + xp,
    coins: next.coins + coins,
    levels: {
      ...next.levels,
      [levelId]: { stars: Math.max(prevStars, stars), attempts: (prev?.attempts || 0) + 1 },
    },
    stats: {
      ...next.stats,
      correct: next.stats.correct + correct,
      wrong: next.stats.wrong + mistakes,
      lessons: next.stats.lessons + (prevStars === 0 ? 1 : 0),
      perfect: next.stats.perfect + (mistakes === 0 ? 1 : 0),
    },
  };

  const wid = LEVELS[levelId - 1].world;
  let worldBonus = null;
  if (!worldDone(p, wid) && worldDone(next, wid)) {
    worldBonus = { worldId: wid, ...WORLD_BONUS };
    next = { ...next, xp: next.xp + WORLD_BONUS.xp, coins: next.coins + WORLD_BONUS.coins };
  }

  return {
    next,
    reward: { stars, xp, coins, perfect: mistakes === 0, firstTime: prevStars === 0, worldBonus },
  };
}

export function applyDaily(p, { correct, mistakes }) {
  const xp = correct * XP_PER_CORRECT + DAILY_BONUS.xp;
  const coins = DAILY_BONUS.coins;
  let next = touchStreak(p);
  next = {
    ...next,
    xp: next.xp + xp,
    coins: next.coins + coins,
    dailyDone: todayKey(),
    stats: {
      ...next.stats,
      correct: next.stats.correct + correct,
      wrong: next.stats.wrong + mistakes,
      daily: next.stats.daily + 1,
    },
  };
  return { next, reward: { xp, coins } };
}

// Fail hone pe sirf stats update
export function recordAttempt(p, { correct, mistakes }) {
  return {
    ...p,
    stats: { ...p.stats, correct: p.stats.correct + correct, wrong: p.stats.wrong + mistakes },
  };
}

// ---------- Badges ----------
export const ACHIEVEMENTS = [
  { id: "first_steps", title: "First Steps", desc: "Level 1 complete karo", icon: "Sparkles", test: (p) => (p.levels[1]?.stars || 0) > 0 },
  { id: "salam_master", title: "Salam Master", desc: "World 1 poori karo", icon: "Award", test: (p) => worldDone(p, 1) },
  { id: "three_stars", title: "Perfect Student", desc: "Kisi level mein 3 stars lo", icon: "Star", test: (p) => Object.values(p.levels).some((l) => l.stars === 3) },
  { id: "flawless", title: "Flawless", desc: "3 perfect lessons karo", icon: "Target", test: (p) => p.stats.perfect >= 3 },
  { id: "stars_10", title: "Star Collector", desc: "Total 10 stars jama karo", icon: "Star", test: (p) => totalStars(p) >= 10 },
  { id: "xp_100", title: "Rising Learner", desc: "100 XP kamao", icon: "Zap", test: (p) => p.xp >= 100 },
  { id: "xp_500", title: "XP Hunter", desc: "500 XP kamao", icon: "Zap", test: (p) => p.xp >= 500 },
  { id: "streak_3", title: "On Fire", desc: "3 din ka streak", icon: "Flame", test: (p) => currentStreak(p) >= 3 },
  { id: "streak_7", title: "Week Warrior", desc: "7 din ka streak", icon: "Flame", test: (p) => currentStreak(p) >= 7 },
  { id: "daily_1", title: "Daily Hero", desc: "Daily challenge complete karo", icon: "Trophy", test: (p) => p.stats.daily >= 1 },
  { id: "collector", title: "Style Collector", desc: "Ek theme khareedo", icon: "Coins", test: (p) => p.ownedThemes.length >= 2 },
];

export function grantAchievements(p) {
  const unlocked = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && a.test(p));
  if (!unlocked.length) return { next: p, unlocked: [] };
  const d = todayKey();
  const achievements = { ...p.achievements };
  unlocked.forEach((a) => {
    achievements[a.id] = d;
  });
  return { next: { ...p, achievements }, unlocked };
}

// ---------- Ranks aur themes ----------
export const RANKS = [
  { name: "Mubtadi' (Beginner)", min: 0 },
  { name: "Talib (Student)", min: 200 },
  { name: "Qari (Reader)", min: 600 },
  { name: "Mutakallim (Speaker)", min: 1500 },
  { name: "Ustadh (Master)", min: 3000 },
];

export function rankFor(xp) {
  let i = 0;
  RANKS.forEach((r, idx) => {
    if (xp >= r.min) i = idx;
  });
  const cur = RANKS[i];
  const nxt = RANKS[i + 1] || null;
  const pct = nxt ? Math.round(((xp - cur.min) / (nxt.min - cur.min)) * 100) : 100;
  return { cur, nxt, pct };
}

export const THEMES = [
  { id: "gold", name: "Desert Gold", color: "#fbbf24", ink: "#1a1300", price: 0 },
  { id: "emerald", name: "Oasis Green", color: "#34d399", ink: "#052e1b", price: 60 },
  { id: "sky", name: "Blue Lagoon", color: "#38bdf8", ink: "#04283a", price: 100 },
  { id: "rose", name: "Rose Dunes", color: "#fb7185", ink: "#3b0612", price: 150 },
];