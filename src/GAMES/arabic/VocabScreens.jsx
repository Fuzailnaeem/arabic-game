import { useEffect, useRef, useState } from "react";
import {
  BookOpen, Award, RotateCw, Flame, Shuffle, Target, Volume2, Pencil,
  ChevronLeft, ChevronRight, X, Check,
} from "lucide-react";
import { Ar, Ur, Bar, Icon } from "./ui";
import { speak, speechSupported, hasArabicVoice } from "./speech";
import { VOCAB_CATEGORIES, catWords, DIFF_LABEL } from "./vocabData";
import {
  vocabSummary, wordState, modeAvailability, dailyView, VOCAB_GOALS, BOX_DAYS,
} from "./vocabEngine";

const MODES = [
  { id: "learn", title: "Learn Words", desc: "Flashcards: palto, suno, aage barho", Icon: BookOpen },
  { id: "match", title: "Match the Meaning", desc: "Arabic ko uske matlab se milao", Icon: Shuffle },
  { id: "guess", title: "Guess the Word", desc: "English dekho, sahi Arabic lafz chuno", Icon: Target },
  { id: "listen", title: "Listen & Identify", desc: "Awaaz suno, sahi lafz pehchano", Icon: Volume2 },
  { id: "complete", title: "Complete the Word", desc: "Gum harf chuno", Icon: Pencil },
  { id: "recall", title: "Recall Challenge", desc: "Seekha hua lafz bina hint yaad karo", Icon: RotateCw },
];

const STATE_LABEL = { new: "Naya", due: "Revision due", learning: "Seekh rahe", mastered: "Master" };

// ---------- Vocabulary home ----------
export function VocabHome({ progress, message, onStart, onReview }) {
  const v = progress.vocab;
  const sum = vocabSummary(v);
  const [sel, setSel] = useState(null);
  const [voice, setVoice] = useState(hasArabicVoice());

  useEffect(() => {
    if (!speechSupported()) return undefined;
    const synth = window.speechSynthesis;
    const h = () => setVoice(hasArabicVoice());
    synth.addEventListener("voiceschanged", h);
    h();
    return () => synth.removeEventListener("voiceschanged", h);
  }, []);

  const cat = sel ? VOCAB_CATEGORIES.find((c) => c.id === sel) : null;

  // ----- Category ke andar: modes aur alfaaz -----
  if (cat) {
    const words = catWords(cat.id);
    const st = sum.cats.find((c) => c.id === cat.id);
    return (
      <>
        <div className="ar-card" style={{ "--w": cat.color }}>
          <button className="ar-link" onClick={() => setSel(null)}>
            <ChevronLeft size={16} /> Categories
          </button>
          <div className="vc-cat-head">
            <span className="vc-glyph">
              <Ar>{cat.glyph}</Ar>
            </span>
            <div>
              <h2 className="ar-h">{cat.name}</h2>
              <p className="ar-muted">
                {st.learned}/{st.total} seekhe · {st.mastered} master
              </p>
            </div>
          </div>
          <Bar pct={(st.learned / st.total) * 100} />
          {message && <p className="ar-note">{message}</p>}
        </div>

        <div className="ar-card">
          <h3 className="ar-h">Seekhne ke tareeqe</h3>
          <div className="vc-modes">
            {MODES.map(({ id, title, desc, Icon: ModeIcon }) => {
              const av = modeAvailability(id, v, cat.id, voice);
              return (
                <button
                  key={id}
                  className="vc-mode"
                  disabled={!av.ok}
                  onClick={() => onStart(id, cat.id)}
                >
                  <span className="vc-mode-icon">
                    <ModeIcon size={18} />
                  </span>
                  <span className="vc-mode-info">
                    <b>{title}</b>
                    <small>{av.ok ? desc : av.reason}</small>
                  </span>
                  <ChevronRight size={16} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="ar-card">
          <h3 className="ar-h">Alfaaz ({words.length})</h3>
          <p className="ar-muted">Kisi lafz pe tap karo to uska talaffuz sunai dega.</p>
          <div className="vc-words">
            {words.map((w) => {
              const s = wordState(v, w.id);
              return (
                <button key={w.id} className="vc-word" onClick={() => speak(w.ar)}>
                  <i className={`vc-dot ${s}`} title={STATE_LABEL[s]} />
                  <Ar className="vc-word-ar">{w.ar}</Ar>
                  <span className="vc-word-info">
                    <b>{w.tr}</b>
                    <small>{w.en}</small>
                  </span>
                  <span className="vc-word-state">{STATE_LABEL[s]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </>
    );
  }

  // ----- Overview -----
  return (
    <>
      <div className="ar-card ar-hello">
        <div>
          <h2 className="ar-h">Vocabulary</h2>
          <p className="ar-muted">Flashcards, games aur smart revision se alfaaz pakke karo.</p>
        </div>
        <Ar className="ar-hero-ar">كَلِمَات</Ar>
      </div>

      <div className="ar-stats">
        <div className="ar-stat"><BookOpen size={16} /><b>{sum.learned}</b><span>Seekhe</span></div>
        <div className="ar-stat"><Award size={16} /><b>{sum.mastered}</b><span>Master</span></div>
        <div className="ar-stat"><RotateCw size={16} /><b>{sum.due}</b><span>Revision due</span></div>
        <div className="ar-stat"><Flame size={16} /><b>{sum.streak}</b><span>Din streak</span></div>
      </div>

      <div className="ar-card">
        <div className="ar-row-between">
          <h3 className="ar-h">Progress</h3>
          <span className="ar-chip dim">{sum.total} total alfaaz</span>
        </div>
        <div className="vc-line">
          <div className="ar-row-between">
            <span>Seekhe hue</span>
            <b>{sum.learned} / {sum.total}</b>
          </div>
          <Bar pct={(sum.learned / sum.total) * 100} />
        </div>
        <div className="vc-line">
          <div className="ar-row-between">
            <span>Mastered</span>
            <b>{sum.mastered} / {sum.total}</b>
          </div>
          <Bar pct={(sum.mastered / sum.total) * 100} />
        </div>
        <div className="ar-kv"><span>Accuracy</span><b>{sum.accuracy}%</b></div>
        <div className="ar-kv"><span>Mushkil alfaaz</span><b>{sum.difficult}</b></div>
        <div className="ar-kv"><span>Revision ke liye due</span><b>{sum.due}</b></div>
      </div>

      <div className="ar-card">
        <div className="ar-row-between">
          <h3 className="ar-h">Review Words</h3>
          <span className="ar-chip">{sum.due} due</span>
        </div>
        <p className="ar-muted">
          Jo alfaaz bhool rahe ho ya jinka revision ka waqt aa gaya hai. Sahi jawab pe agla revision door
          ({BOX_DAYS.slice(1).join(", ")} din), ghalat pe jaldi wapas.
        </p>
        {message && <p className="ar-note">{message}</p>}
        <button className="ar-btn primary" disabled={sum.due === 0} onClick={onReview}>
          {sum.due ? `Review shuru karo (${Math.min(sum.due, 10)} alfaaz)` : "Abhi koi lafz due nahi"}
        </button>
      </div>

      <div className="ar-card">
        <h3 className="ar-h">Categories</h3>
        <div className="vc-cats">
          {VOCAB_CATEGORIES.map((c) => {
            const st = sum.cats.find((x) => x.id === c.id);
            return (
              <button key={c.id} className="vc-cat" style={{ "--w": c.color }} onClick={() => setSel(c.id)}>
                <span className="vc-glyph">
                  <Ar>{c.glyph}</Ar>
                </span>
                <b>{c.name}</b>
                <span className="ar-muted">
                  {st.learned}/{st.total} seekhe · {st.mastered} master
                </span>
                <Bar pct={(st.learned / st.total) * 100} />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ---------- Flashcards (Learn Words) ----------
export function Flashcards({ title, words, knownIds, onIntroduce, onSpoke, onFinish, onQuit }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const flippedIds = useRef(new Set());

  const w = words[i];
  const last = i === words.length - 1;
  const ok = speechSupported();

  const flip = () => {
    setFlipped((f) => !f);
    if (!flippedIds.current.has(w.id)) {
      flippedIds.current.add(w.id);
      onIntroduce(w.id);
    }
  };

  const play = (e, text, slow = false) => {
    e.stopPropagation();
    if (speak(text, slow ? 0.5 : 0.8)) onSpoke();
  };

  const finish = () => {
    const ids = Array.from(flippedIds.current);
    onFinish({
      viewed: ids.length,
      newWords: ids.filter((id) => !knownIds.has(id)).length,
      total: words.length,
    });
  };

  const go = (d) => {
    const n = i + d;
    if (n < 0) return;
    if (n >= words.length) {
      finish();
      return;
    }
    setI(n);
    setFlipped(false);
  };

  return (
    <div className="ar-card ar-quiz">
      <div className="ar-quiz-top">
        <button className="ar-icon" onClick={onQuit} aria-label="Band karo">
          <X size={18} />
        </button>
        <div className="ar-bar">
          <span style={{ width: `${((i + 1) / words.length) * 100}%` }} />
        </div>
      </div>

      <p className="ar-quiz-title">
        {title} · {i + 1}/{words.length}
      </p>

      <div
        key={w.id}
        className={`vc-card ${flipped ? "flipped" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Card palto"
        onClick={flip}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          }
        }}
      >
        <div className="vc-inner">
          <div className="vc-face vc-front">
            <span className={`vc-diff d${w.diff}`}>{DIFF_LABEL[w.diff]}</span>
            <Ar className="vc-ar">{w.ar}</Ar>
            <button className="ar-audio" disabled={!ok} onClick={(e) => play(e, w.ar)}>
              <Volume2 size={16} /> Suno
            </button>
            <span className="vc-hint">
              <RotateCw size={14} /> Matlab dekhne ke liye tap karo
            </span>
          </div>

          <div className="vc-face vc-back">
            <Ar className="vc-ar sm">{w.ar}</Ar>
            <div className="ar-tr">{w.tr}</div>
            <div className="vc-mean">
              <span>{w.en}</span>
              <Ur>{w.ur}</Ur>
            </div>
            <div className="vc-example">
              <Ar className="vc-ex-ar">{w.exAr}</Ar>
              <span>{w.exEn}</span>
            </div>
            <div className="ar-audio-row">
              <button className="ar-audio" disabled={!ok} onClick={(e) => play(e, w.ar)}>
                <Volume2 size={16} /> Lafz
              </button>
              <button className="ar-audio" disabled={!ok} onClick={(e) => play(e, w.exAr)}>
                <Volume2 size={16} /> Jumla
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ar-lesson-nav">
        <button className="ar-btn" disabled={i === 0} onClick={() => go(-1)}>
          <ChevronLeft size={16} /> Peechay
        </button>
        <button className="ar-btn primary" onClick={() => go(1)}>
          {last ? "Khatam" : "Aage"} {!last && <ChevronRight size={16} />}
        </button>
      </div>
    </div>
  );
}

// ---------- Session result ----------
export function VocabResult({ result, dueCount, onAgain, onHome, onReview }) {
  const acc = result.total > 0 ? Math.round((result.correct / result.total) * 100) : null;
  return (
    <div className="ar-card ar-result">
      <h2 className="ar-h">{result.kind === "cards" ? "Cards complete!" : "Session complete!"}</h2>
      <p className="ar-muted">{result.title}</p>

      {result.kind === "cards" ? (
        <div className="ar-reward">
          <span><Check size={16} /> {result.viewed} cards dekhe</span>
          <span><BookOpen size={16} /> {result.newWords} naye alfaaz</span>
        </div>
      ) : (
        <>
          <div className="vc-score">{acc}%</div>
          <p className="ar-muted">
            {result.correct} / {result.total} sahi
          </p>
        </>
      )}

      {(result.xp > 0 || result.coins > 0) && (
        <div className="ar-reward">
          <span>+{result.xp} XP</span>
          <span>+{result.coins} coins</span>
        </div>
      )}

      {result.unlocked && result.unlocked.length > 0 && (
        <div className="ar-badges">
          {result.unlocked.map((a) => (
            <div key={a.id} className="ar-badge">
              <Icon name={a.icon} size={20} />
              <b>Naya badge: {a.title}</b>
            </div>
          ))}
        </div>
      )}

      <button className="ar-btn primary" onClick={onAgain}>
        Dobara
      </button>
      {dueCount > 0 && (
        <button className="ar-btn" onClick={onReview}>
          Review Words ({dueCount} due)
        </button>
      )}
      <button className="ar-btn ghost" onClick={onHome}>
        Vocabulary home
      </button>
    </div>
  );
}

// ---------- Daily screen mein vocabulary goals ----------
export function VocabGoals({ progress }) {
  const d = dailyView(progress.vocab);
  const done = VOCAB_GOALS.filter((g) => d.claimed[g.id] || d[g.key] >= g.target).length;
  return (
    <div className="ar-card">
      <div className="ar-row-between">
        <h3 className="ar-h">Vocabulary goals</h3>
        <span className="ar-chip dim">
          {done}/{VOCAB_GOALS.length}
        </span>
      </div>
      {VOCAB_GOALS.map((g) => {
        const val = Math.min(d[g.key], g.target);
        const complete = Boolean(d.claimed[g.id]) || d[g.key] >= g.target;
        return (
          <div key={g.id} className={`vc-goal ${complete ? "done" : ""}`}>
            <div className="ar-row-between">
              <span>{g.title}</span>
              <b>{complete ? "Done" : `${val}/${g.target}`}</b>
            </div>
            <Bar pct={(val / g.target) * 100} />
            <span className="ar-muted">
              +{g.xp} XP · +{g.coins} coins
            </span>
          </div>
        );
      })}
      <p className="ar-muted">Poora hone pe reward khud tumhare XP aur coins mein jud jata hai.</p>
    </div>
  );
}

// ---------- Goal poora hone ka chhota notification ----------
export function GoalToast({ goals, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 5000);
    return () => clearTimeout(t);
  }, [goals, onClose]);

  return (
    <div className="vc-toast" role="status" onClick={onClose}>
      <b>Goal complete!</b>
      {goals.map((g) => (
        <span key={g.id}>
          {g.title}: +{g.xp} XP, +{g.coins} coins
        </span>
      ))}
    </div>
  );
}