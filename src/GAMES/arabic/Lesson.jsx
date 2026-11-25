import { useMemo, useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Ar, Ur, AudioButton } from "./ui";
import { WORLDS } from "./data";

export default function Lesson({ level, onStart, onBack }) {
  const c = level.content;
  const world = WORLDS[level.world - 1];

  const steps = useMemo(() => {
    const s = [{ kind: "intro" }, ...c.items.map((it, i) => ({ kind: "item", it, i }))];
    if (c.dialogue?.length) s.push({ kind: "dialogue" });
    if (c.examples?.length) s.push({ kind: "examples" });
    s.push({ kind: "ready" });
    return s;
  }, [c]);

  const [step, setStep] = useState(0);
  const s = steps[step];
  const last = step === steps.length - 1;

  return (
    <div className="ar-card ar-lesson" style={{ "--w": world.color }}>
      <div className="ar-lesson-head">
        <button className="ar-link" onClick={onBack}>
          <ArrowLeft size={16} /> Map
        </button>
        <span className="ar-chip">Level {level.id}</span>
      </div>

      <div className="ar-dots">
        {steps.map((_, i) => (
          <i key={i} className={i <= step ? "on" : ""} />
        ))}
      </div>

      {s.kind === "intro" && (
        <div className="ar-lesson-body">
          <h2 className="ar-h">{level.title}</h2>
          <p className="ar-lead">{c.intro}</p>
          {c.tip && <p className="ar-note">{c.tip}</p>}
        </div>
      )}

      {s.kind === "item" && (
        <div className="ar-lesson-body center">
          <p className="ar-muted">
            Lafz {s.i + 1} / {c.items.length}
          </p>
          <Ar className="ar-big">{s.it.ar}</Ar>
          <div className="ar-tr">{s.it.tr}</div>
          <div className="ar-audio-row">
            {/* Yahan tr pass kiya gaya hai fallback ke liye */}
            <AudioButton text={s.it.ar} tr={s.it.tr} label="Suno" />
            <AudioButton text={s.it.ar} tr={s.it.tr} slow label="Slow" />
          </div>
          <div className="ar-meanings">
            <div>
              <span className="ar-tag">English</span>
              <p>{s.it.en}</p>
            </div>
            <div>
              <span className="ar-tag">Urdu</span>
              <p>
                <Ur>{s.it.ur}</Ur>
              </p>
            </div>
          </div>
          {s.it.note && <p className="ar-note">{s.it.note}</p>}
        </div>
      )}

      {s.kind === "dialogue" && (
        <div className="ar-lesson-body">
          <h3 className="ar-h">Baat-cheet</h3>
          {c.dialogue.map((d, i) => (
            <div key={i} className={`ar-bubble ${d.who === "A" ? "a" : "b"}`}>
              <Ar className="ar-bubble-ar">{d.ar}</Ar>
              <div className="ar-tr">{d.tr}</div>
              <div className="ar-sub">{d.en}</div>
              <Ur className="ar-sub">{d.ur}</Ur>
              <AudioButton text={d.ar} tr={d.tr} />
            </div>
          ))}
        </div>
      )}

      {s.kind === "examples" && (
        <div className="ar-lesson-body">
          <h3 className="ar-h">Example</h3>
          {c.examples.map((e, i) => (
            <div key={i} className="ar-example">
              <Ar className="ar-bubble-ar">{e.ar}</Ar>
              <div className="ar-tr">{e.tr}</div>
              <div className="ar-sub">{e.en}</div>
              <Ur className="ar-sub">{e.ur}</Ur>
              <AudioButton text={e.ar} tr={e.tr} />
            </div>
          ))}
        </div>
      )}

      {s.kind === "ready" && (
        <div className="ar-lesson-body center">
          <h3 className="ar-h">Tayyar ho?</h3>
          <p className="ar-lead">
            Pehle chhota practice (dil nahi katenge), phir final quiz. Quiz mein 3 dil hain.
          </p>
          <button className="ar-btn primary" onClick={() => onStart("practice")}>
            Practice shuru karo
          </button>
          <button className="ar-btn" onClick={() => onStart("quiz")}>
            Seedha Quiz
          </button>
        </div>
      )}

      <div className="ar-lesson-nav">
        <button className="ar-btn" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Peechay
        </button>
        {!last && (
          <button className="ar-btn primary" onClick={() => setStep(step + 1)}>
            Aage <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}