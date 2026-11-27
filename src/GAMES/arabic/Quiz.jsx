import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, X } from "lucide-react";
import { Ar, Ur, AudioButton } from "./ui";
import { speak } from "./speech";
import { shuffle } from "./quiz";

const CHEERS = ["Shabaash!", "Bilkul sahi!", "Zabardast!", "Wah!"];

function Explain({ item }) {
  if (!item) return null;
  return (
    <div className="ar-explain">
      <Ar className="ar-explain-ar">{item.ar}</Ar>
      <div className="ar-tr">{item.tr}</div>
      <div>{item.en}</div>
      <Ur>{item.ur}</Ur>
      {item.exAr && (
        <div className="ar-explain-ex">
          <Ar>{item.exAr}</Ar>
          <div>{item.exEn}</div>
        </div>
      )}
    </div>
  );
}

// ---------- Multiple choice (meaning, Arabic, pronunciation, listen, fill, chat) ----------
function McqQ({ q, locked, onResolve }) {
  const [sel, setSel] = useState(null);

  useEffect(() => {
    if (!q.autoPlay) return undefined;
    const t = setTimeout(() => speak(q.audio), 300);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <>
      <p className="ar-prompt">{q.prompt}</p>

      {q.autoPlay && (
        <div className="ar-listen">
          <AudioButton text={q.audio} label="Suno" />
          <AudioButton text={q.audio} slow label="Slow" />
        </div>
      )}

      {(q.promptAr || q.promptText) && (
        <div className="ar-promptbox">
          {q.promptAr && <Ar className="ar-big">{q.promptAr}</Ar>}
          {q.promptTr && <div className="ar-tr">{q.promptTr}</div>}
          {q.promptText && <div className="ar-en-big">{q.promptText}</div>}
          {q.promptUr && <Ur>{q.promptUr}</Ur>}
          {q.promptSub && <div className="ar-sub">{q.promptSub}</div>}
          {q.audio && !q.autoPlay && <AudioButton text={q.audio} />}
        </div>
      )}

      <div className="ar-options">
        {q.options.map((o, i) => {
          let cls = "";
          if (locked && i === q.answer) cls = "right";
          else if (locked && i === sel) cls = "wrong";
          else if (sel === i) cls = "sel";
          return (
            <button key={i} className={`ar-opt ${cls}`} disabled={locked} onClick={() => setSel(i)}>
              {o.ar ? <Ar className="ar-opt-ar">{o.text}</Ar> : <span>{o.text}</span>}
              {o.sub && (o.subRtl ? <Ur className="ar-opt-sub">{o.sub}</Ur> : <span className="ar-opt-sub">{o.sub}</span>)}
            </button>
          );
        })}
      </div>

      {!locked && (
        <button className="ar-btn primary" disabled={sel === null} onClick={() => onResolve(sel === q.answer)}>
          Check
        </button>
      )}
    </>
  );
}

// ---------- Match ----------
function MatchQ({ q, locked, onResolve }) {
  const right = useMemo(() => shuffle(q.pairs), [q]);
  const [done, setDone] = useState([]);
  const [left, setLeft] = useState(null);
  const [flash, setFlash] = useState(null);
  const [slip, setSlip] = useState(false);
  const missed = useRef(new Set()); // jin Arabic alfaaz ko galat milaya gaya

  const clickLeft = (id) => {
    if (locked || done.includes(id)) return;
    setLeft(id);
  };

  const clickRight = (id) => {
    if (locked || left === null || done.includes(id)) return;
    if (left === id) {
      const nd = [...done, id];
      setDone(nd);
      setLeft(null);
      if (nd.length === q.pairs.length) onResolve(!slip, { missed: Array.from(missed.current) });
    } else {
      setSlip(true);
      missed.current.add(left);
      setFlash({ l: left, r: id });
      setLeft(null);
      setTimeout(() => setFlash(null), 600);
    }
  };

  return (
    <>
      <p className="ar-prompt">{q.prompt}</p>
      <div className="ar-match">
        <div className="ar-col">
          {q.pairs.map((p) => (
            <button
              key={p.id}
              disabled={locked}
              className={`ar-pair ${done.includes(p.id) ? "done" : ""} ${left === p.id ? "picked" : ""} ${flash?.l === p.id ? "flash" : ""}`}
              onClick={() => clickLeft(p.id)}
            >
              <Ar className="ar-opt-ar">{p.ar}</Ar>
              <span className="ar-opt-sub">{p.tr}</span>
            </button>
          ))}
        </div>
        <div className="ar-col">
          {right.map((p) => (
            <button
              key={p.id}
              disabled={locked}
              className={`ar-pair ${done.includes(p.id) ? "done" : ""} ${flash?.r === p.id ? "flash" : ""}`}
              onClick={() => clickRight(p.id)}
            >
              <span>{p.en}</span>
              <Ur className="ar-opt-sub">{p.ur}</Ur>
            </button>
          ))}
        </div>
      </div>
      <p className="ar-hint">Pehle Arabic chuno, phir uska matlab.</p>
    </>
  );
}

// ---------- Arrange ----------
function ArrangeQ({ q, locked, onResolve }) {
  const [placed, setPlaced] = useState([]);
  const byId = (id) => q.words.find((w) => w.id === id);
  const bank = q.words.filter((w) => !placed.includes(w.id));

  const check = () => {
    const attempt = placed.map((id) => byId(id).text);
    onResolve(attempt.join("|") === q.answer.join("|"));
  };

  return (
    <>
      <p className="ar-prompt">{q.prompt}</p>
      <div className="ar-promptbox">
        <div className="ar-en-big">{q.hint}</div>
        <Ur>{q.hintUr}</Ur>
        <AudioButton text={q.audio} />
      </div>

      <div className="ar-answerline" dir="rtl">
        {placed.map((id) => (
          <button
            key={id}
            className="ar-tile"
            disabled={locked}
            onClick={() => setPlaced(placed.filter((x) => x !== id))}
          >
            <Ar>{byId(id).text}</Ar>
          </button>
        ))}
        {placed.length === 0 && <span className="ar-placeholder">Yahan alfaaz rakho</span>}
      </div>

      <div className="ar-bank" dir="rtl">
        {bank.map((w) => (
          <button
            key={w.id}
            className="ar-tile"
            disabled={locked}
            onClick={() => setPlaced([...placed, w.id])}
          >
            <Ar>{w.text}</Ar>
          </button>
        ))}
      </div>

      {!locked && (
        <button
          className="ar-btn primary"
          disabled={placed.length !== q.words.length}
          onClick={check}
        >
          Check
        </button>
      )}
    </>
  );
}

// ---------- Recall (bina hint ke yaad karo, phir khud batao) ----------
function RecallQ({ q, locked, onResolve }) {
  const [shown, setShown] = useState(false);

  return (
    <>
      <p className="ar-prompt">{q.prompt}</p>
      <div className="ar-promptbox">
        <Ar className="ar-big">{q.promptAr}</Ar>
        {q.audio && <AudioButton text={q.audio} />}
      </div>

      {!shown ? (
        <button className="ar-btn primary" onClick={() => setShown(true)}>
          Jawab dikhao
        </button>
      ) : (
        <>
          <Explain item={q.explain} />
          {!locked && (
            <div className="ar-selfgrade">
              <button className="ar-btn" onClick={() => onResolve(false)}>
                Bhool gaya
              </button>
              <button className="ar-btn primary" onClick={() => onResolve(true)}>
                Yaad tha
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

// ---------- Quiz (level quiz / practice / daily / vocabulary) ----------
// onAnswer(question, ok, meta) har jawab pe bulaya jata hai (vocabulary revision ke liye)
export default function Quiz({
  title,
  questions,
  hearts: startHearts = 3,
  practice = false,
  onAnswer,
  onFinish,
  onQuit,
}) {
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(practice ? Infinity : startHearts);
  const [correct, setCorrect] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const total = questions.length;
  const q = questions[idx];

  const resolve = (ok, meta) => {
    if (feedback) return;
    setFeedback({ ok });
    if (ok) {
      setCorrect((c) => c + 1);
    } else {
      setMistakes((m) => m + 1);
      if (!practice) setHearts((h) => h - 1);
    }
    if (onAnswer) onAnswer(q, ok, meta);
  };

  const next = () => {
    if (hearts <= 0) {
      onFinish({ passed: false, correct, mistakes, total });
      return;
    }
    if (idx + 1 >= total) {
      onFinish({ passed: true, correct, mistakes, total });
      return;
    }
    setIdx(idx + 1);
    setFeedback(null);
  };

  const lastOne = idx + 1 >= total || hearts <= 0;

  return (
    <div className="ar-card ar-quiz">
      <div className="ar-quiz-top">
        <button className="ar-icon" onClick={onQuit} aria-label="Band karo">
          <X size={18} />
        </button>
        <div className="ar-bar">
          <span style={{ width: `${((idx + (feedback ? 1 : 0)) / total) * 100}%` }} />
        </div>
        {!practice && (
          <div className="ar-hearts">
            {Array.from({ length: startHearts }).map((_, i) => (
              <Heart key={i} size={18} className={i < hearts ? "on" : ""} fill={i < hearts ? "currentColor" : "none"} />
            ))}
          </div>
        )}
      </div>

      <p className="ar-quiz-title">
        {title} · {idx + 1}/{total}
      </p>

      <div className="ar-q">
        {q.type === "mcq" && <McqQ key={q.id} q={q} locked={Boolean(feedback)} onResolve={resolve} />}
        {q.type === "match" && <MatchQ key={q.id} q={q} locked={Boolean(feedback)} onResolve={resolve} />}
        {q.type === "arrange" && <ArrangeQ key={q.id} q={q} locked={Boolean(feedback)} onResolve={resolve} />}
        {q.type === "recall" && <RecallQ key={q.id} q={q} locked={Boolean(feedback)} onResolve={resolve} />}
      </div>

      {feedback && (
        <div className={`ar-feedback ${feedback.ok ? "good" : "bad"}`}>
          <b>{feedback.ok ? CHEERS[idx % CHEERS.length] : "Ghalat"}</b>
          {!feedback.ok && q.explain && q.type !== "recall" && (
            <>
              <span className="ar-muted">Sahi jawab:</span>
              <Explain item={q.explain} />
            </>
          )}
          {!feedback.ok && q.type === "recall" && (
            <span className="ar-muted">Is lafz ko jaldi dobara review mein dikhaya jayega.</span>
          )}
          {!feedback.ok && q.type === "match" && (
            <span className="ar-muted">Pehli koshish mein kuch jore ghalat the.</span>
          )}
          <button className="ar-btn primary" onClick={next}>
            {lastOne ? "Khatam" : "Continue"}
          </button>
        </div>
      )}
    </div>
  );
}