import { useState } from "react";
import { Flame, Coins, Zap, Star, Lock, ChevronRight } from "lucide-react";
import { Ar, Icon, Stars, Bar } from "./ui";
import {
  LEVELS, WORLDS, levelsOfWorld, levelState, isCompleted, completedCount,
  totalStars, nextLevelFor, worldCount, learnedItems,
} from "./data";
import { ACHIEVEMENTS, THEMES, rankFor, DAILY_BONUS } from "./rewards";
import { currentStreak, todayKey } from "./useProgress";

// ---------- Welcome ----------
export function Welcome({ playerName, onStart, onExit }) {
  return (
    <div className="ar-card ar-welcome">
      <Ar className="ar-hero-ar">مَرْحَبًا</Ar>
      <h2 className="ar-h">Arabic Adventure</h2>
      <p className="ar-lead">
        {playerName}, bilkul zero se shuru karo. Salam se le kar Arabic baat-cheet tak: 10 worlds, 100 levels.
      </p>
      <ul className="ar-points">
        <li>Har level mein Arabic, Roman, English aur Urdu</li>
        <li>Audio, practice aur 3 dil wala quiz</li>
        <li>XP, coins, stars, streak aur badges</li>
        <li>Progress is device pe save hoti hai</li>
      </ul>
      <button className="ar-btn primary" onClick={onStart}>
        Safar shuru karo
      </button>
      <button className="ar-btn ghost" onClick={onExit}>
        Hub pe wapas
      </button>
    </div>
  );
}

// ---------- Dashboard ----------
export function Dashboard({ progress, playerName, onContinue, onDaily, onMap }) {
  const streak = currentStreak(progress);
  const done = completedCount(progress);
  const nextId = nextLevelFor(progress);
  const rank = rankFor(progress.xp);
  const lastDone = [...LEVELS].reverse().find((l) => isCompleted(progress, l.id));
  const curId = nextId || (lastDone ? lastDone.id : 1);
  const cur = LEVELS[curId - 1];
  const world = WORLDS[cur.world - 1];
  const dailyDone = progress.dailyDone === todayKey();
  const recent = Object.keys(progress.achievements)
    .slice(-3)
    .reverse()
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean);

  return (
    <>
      <div className="ar-card ar-hello">
        <div>
          <p className="ar-muted">Assalamu alaykum</p>
          <h2 className="ar-h">{playerName}</h2>
          <p className="ar-muted">{rank.cur.name}</p>
        </div>
        <Ar className="ar-hero-ar">أَهْلًا</Ar>
      </div>

      <div className="ar-stats">
        <div className="ar-stat"><Zap size={16} /><b>{progress.xp}</b><span>XP</span></div>
        <div className="ar-stat"><Coins size={16} /><b>{progress.coins}</b><span>Coins</span></div>
        <div className="ar-stat"><Flame size={16} /><b>{streak}</b><span>Din streak</span></div>
        <div className="ar-stat"><Star size={16} /><b>{totalStars(progress)}</b><span>Stars</span></div>
      </div>

      <div className="ar-card ar-continue" style={{ "--w": world.color }}>
        <div className="ar-row-between">
          <span className="ar-chip">World {world.id} · {world.name}</span>
          <span className="ar-muted">{done}/100 levels</span>
        </div>
        <Bar pct={done} />
        {nextId ? (
          <>
            <h3 className="ar-h">Level {cur.id}: {cur.title}</h3>
            <button className="ar-btn primary" onClick={() => onContinue(nextId)}>
              Continue Learning <ChevronRight size={16} />
            </button>
          </>
        ) : (
          <>
            <h3 className="ar-h">Abhi ka saara content complete!</h3>
            <p className="ar-muted">Agli worlds jaldi aa rahi hain. Tab tak purane levels se 3 stars lo.</p>
            <button className="ar-btn" onClick={onMap}>Map dekho</button>
          </>
        )}
      </div>

      <div className="ar-card">
        <div className="ar-row-between">
          <h3 className="ar-h">Daily Challenge</h3>
          <span className="ar-chip dim">+{DAILY_BONUS.xp} XP · +{DAILY_BONUS.coins} coins</span>
        </div>
        <p className="ar-muted">
          {dailyDone ? "Aaj ka challenge complete. Kal wapas aana!" : "Seekhe hue alfaaz ke 5 sawal. Roz ek baar."}
        </p>
        {!dailyDone && (
          <button className="ar-btn" onClick={onDaily}>Challenge shuru karo</button>
        )}
      </div>

      <div className="ar-card">
        <h3 className="ar-h">Recent badges</h3>
        {recent.length === 0 ? (
          <p className="ar-muted">Abhi koi badge nahi. Pehla level complete karo!</p>
        ) : (
          <div className="ar-badges">
            {recent.map((a) => (
              <div key={a.id} className="ar-badge">
                <Icon name={a.icon} size={20} />
                <b>{a.title}</b>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

// ---------- 100-level map ----------
export function WorldMap({ progress, onStart }) {
  const [sel, setSel] = useState(nextLevelFor(progress) || 1);
  const selLevel = LEVELS[sel - 1];
  const st = levelState(progress, selLevel);
  const selWorld = WORLDS[selLevel.world - 1];

  const stateText = {
    done: `Complete · ${progress.levels[sel]?.stars || 0} stars`,
    open: "Khelne ke liye tayyar",
    locked: "Pehle pichla level pass karo",
    soon: "Ye level jaldi aa raha hai",
  }[st];

  const chunk = (arr, n) => {
    const out = [];
    for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n));
    return out;
  };

  return (
    <>
      <div className="ar-card ar-selected" style={{ "--w": selWorld.color }}>
        <div className="ar-row-between">
          <span className="ar-chip">Level {selLevel.id}</span>
          <span className="ar-chip dim">{selWorld.name}</span>
        </div>
        <h3 className="ar-h">{selLevel.title}</h3>
        <p className="ar-muted">{stateText}</p>
        {(st === "open" || st === "done") && (
          <button className="ar-btn primary" onClick={() => onStart(sel)}>
            {st === "done" ? "Dobara khelo" : "Start"}
          </button>
        )}
      </div>

      {WORLDS.map((w) => {
        const lvls = levelsOfWorld(w.id);
        const ready = lvls.some((l) => l.content);
        return (
          <div key={w.id} className="ar-card ar-world" style={{ "--w": w.color }}>
            <div className="ar-world-head">
              <span className="ar-world-icon"><Icon name={w.icon} size={18} /></span>
              <div>
                <b>World {w.id}: {w.name}</b>
                <p className="ar-muted">{ready ? `${worldCount(progress, w.id)}/10 complete · ${w.tagline}` : "Jaldi aa raha hai"}</p>
              </div>
            </div>

            <div className="ar-rows">
              {chunk(lvls, 5).map((row, ri) => (
                <div key={ri} className={`ar-row ${ri % 2 ? "rev" : ""}`}>
                  {row.map((lv) => {
                    const s = levelState(progress, lv);
                    return (
                      <button
                        key={lv.id}
                        className={`ar-node ${s} ${sel === lv.id ? "picked" : ""}`}
                        onClick={() => setSel(lv.id)}
                        aria-label={`Level ${lv.id}`}
                      >
                        {s === "locked" || s === "soon" ? <Lock size={16} /> : <span>{lv.id}</span>}
                        {s === "done" && (
                          <i className="ar-node-stars">
                            <Stars count={progress.levels[lv.id].stars} size={10} />
                          </i>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

// ---------- Daily challenge ----------
export function DailyScreen({ progress, onStart }) {
  const done = progress.dailyDone === todayKey();
  const learned = learnedItems(progress).length;
  return (
    <div className="ar-card ar-daily">
      <h2 className="ar-h">Daily Challenge</h2>
      <p className="ar-lead">
        Seekhe hue alfaaz ke 5 sawal, 3 dil. Har din naye sawal; sahi jawab pe XP aur coins.
      </p>
      <p className="ar-muted">
        Inaam: +{DAILY_BONUS.xp} XP aur +{DAILY_BONUS.coins} coins (aur har sahi jawab pe +10 XP)
      </p>
      {done ? (
        <p className="ar-note">Aaj ka challenge complete ho gaya. Kal wapas aana!</p>
      ) : learned === 0 ? (
        <p className="ar-note">Pehle Level 1 complete karo, phir daily challenge khulega.</p>
      ) : (
        <button className="ar-btn primary" onClick={onStart}>Shuru karo</button>
      )}
    </div>
  );
}

// ---------- Achievements ----------
export function Achievements({ progress }) {
  const got = Object.keys(progress.achievements).length;
  return (
    <div className="ar-card">
      <div className="ar-row-between">
        <h2 className="ar-h">Achievements</h2>
        <span className="ar-chip dim">{got}/{ACHIEVEMENTS.length}</span>
      </div>
      <div className="ar-badges big">
        {ACHIEVEMENTS.map((a) => {
          const on = Boolean(progress.achievements[a.id]);
          return (
            <div key={a.id} className={`ar-badge ${on ? "" : "locked"}`}>
              <Icon name={a.icon} size={22} />
              <b>{a.title}</b>
              <span>{a.desc}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Stats ----------
export function Stats({ progress }) {
  const { correct, wrong, lessons, perfect, daily } = progress.stats;
  const acc = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
  const rows = [
    ["Levels complete", `${completedCount(progress)} / 100`],
    ["Total stars", totalStars(progress)],
    ["Accuracy", `${acc}%`],
    ["Sahi jawab", correct],
    ["Ghalat jawab", wrong],
    ["Perfect lessons", perfect],
    ["Naye lessons", lessons],
    ["Daily challenges", daily],
    ["Streak (abhi)", `${currentStreak(progress)} din`],
  ];
  return (
    <>
      <div className="ar-card">
        <h2 className="ar-h">Progress aur Statistics</h2>
        {rows.map(([k, v]) => (
          <div className="ar-kv" key={k}>
            <span>{k}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="ar-card">
        <h3 className="ar-h">Worlds</h3>
        {WORLDS.map((w) => (
          <div key={w.id} className="ar-world-line" style={{ "--w": w.color }}>
            <div className="ar-row-between">
              <span>{w.name}</span>
              <b>{worldCount(progress, w.id) * 10}%</b>
            </div>
            <Bar pct={worldCount(progress, w.id) * 10} />
          </div>
        ))}
      </div>
    </>
  );
}

// ---------- Profile ----------
export function Profile({ progress, playerName, onBuy, onEquip, onReset }) {
  const rank = rankFor(progress.xp);
  return (
    <>
      <div className="ar-card ar-hello">
        <div>
          <h2 className="ar-h">{playerName}</h2>
          <p className="ar-muted">{rank.cur.name}</p>
          <p className="ar-muted">{progress.xp} XP{rank.nxt ? ` · agla rank ${rank.nxt.min} XP pe` : " · sab se ooncha rank"}</p>
        </div>
        <span className="ar-avatar">{playerName.charAt(0).toUpperCase()}</span>
      </div>
      <div className="ar-card">
        <Bar pct={rank.pct} />
      </div>

      <div className="ar-card">
        <div className="ar-row-between">
          <h3 className="ar-h">Themes</h3>
          <span className="ar-chip dim"><Coins size={12} /> {progress.coins}</span>
        </div>
        {THEMES.map((t) => {
          const owned = progress.ownedThemes.includes(t.id);
          const active = progress.theme === t.id;
          return (
            <div key={t.id} className="ar-theme">
              <span className="ar-swatch" style={{ background: t.color }} />
              <b>{t.name}</b>
              {active ? (
                <span className="ar-chip">Equipped</span>
              ) : owned ? (
                <button className="ar-btn small" onClick={() => onEquip(t.id)}>Equip</button>
              ) : (
                <button className="ar-btn small" disabled={progress.coins < t.price} onClick={() => onBuy(t.id)}>
                  {t.price} coins
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button className="ar-btn danger" onClick={onReset}>Saari Arabic progress reset karo</button>
    </>
  );
}

// ---------- Result / World completion ----------
export function ResultScreen({ result, onNext, onRetry, onReview, onMap, onHome }) {
  const { kind, passed, reward, unlocked = [], levelId, nextId } = result;
  const wb = reward?.worldBonus;
  const world = wb ? WORLDS[wb.worldId - 1] : null;

  if (!passed) {
    return (
      <div className="ar-card ar-result">
        <h2 className="ar-h">Dil khatam ho gaye</h2>
        <p className="ar-lead">
          Koi baat nahi! {kind === "level" ? "Lesson ek baar dobara dekho aur phir koshish karo." : "Kal naye sawal aayenge, ya Map se practice karo."}
        </p>
        {kind === "level" && (
          <>
            <button className="ar-btn primary" onClick={onRetry}>Quiz dobara</button>
            <button className="ar-btn" onClick={onReview}>Lesson dobara dekho</button>
          </>
        )}
        <button className="ar-btn ghost" onClick={kind === "level" ? onMap : onHome}>
          {kind === "level" ? "Map" : "Home"}
        </button>
      </div>
    );
  }

  return (
    <div className="ar-card ar-result">
      {wb && (
        <div className="ar-worlddone" style={{ "--w": world.color }}>
          <Icon name={world.icon} size={26} />
          <h3 className="ar-h">World {wb.worldId} complete!</h3>
          <p className="ar-muted">{world.name} · bonus +{wb.xp} XP, +{wb.coins} coins</p>
        </div>
      )}

      <h2 className="ar-h">{kind === "daily" ? "Daily Challenge complete!" : `Level ${levelId} complete!`}</h2>
      {kind === "level" && <div className="ar-result-stars"><Stars count={reward.stars} size={34} /></div>}

      <div className="ar-reward">
        <span><Zap size={16} /> +{reward.xp} XP</span>
        <span><Coins size={16} /> +{reward.coins} coins</span>
      </div>
      {kind === "level" && reward.perfect && <p className="ar-note">Perfect score! Bonus XP mil gaya.</p>}

      {unlocked.length > 0 && (
        <div className="ar-badges">
          {unlocked.map((a) => (
            <div key={a.id} className="ar-badge">
              <Icon name={a.icon} size={20} />
              <b>Naya badge: {a.title}</b>
            </div>
          ))}
        </div>
      )}

      {kind === "level" && nextId && (
        <button className="ar-btn primary" onClick={onNext}>Agla level (Level {nextId})</button>
      )}
      {kind === "level" && <button className="ar-btn" onClick={onMap}>Map</button>}
      <button className="ar-btn ghost" onClick={onHome}>Home</button>
    </div>
  );
}