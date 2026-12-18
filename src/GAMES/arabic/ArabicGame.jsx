import { useEffect, useState } from "react";
import {
  ArrowLeft, Home, Map as MapIcon, CalendarDays, Award, TrendingUp, User, BookOpen, Ticket,
} from "lucide-react";
import "./arabic.css";
import "./vocab.css";
import useProgress, { todayKey } from "./useProgress";
import { LEVELS, nextLevelFor, learnedItems } from "./data";
import {
  THEMES, applyLevelResult, applyDaily, recordAttempt, grantAchievements,
  applyVocabSession, applyVocabGoals,
} from "./rewards";
import { buildLevelQuiz, buildPractice, buildDailyQuiz } from "./quiz";
import {
  buildVocabSession,
  introduceWord,
  addSpoken,
  answerWord,
  markMatched,
  dueIds,
} from "./vocabEngine";
import * as vocabData from "./vocabData";
import { warmVoices } from "./speech";
import Lesson from "./Lesson";
import Quiz from "./Quiz.jsx";
import {
  Welcome, Dashboard, WorldMap, DailyScreen, Achievements, Stats, Profile, ResultScreen,
} from "./Screens";
import { VocabHome, Flashcards, VocabResult, VocabGoals, GoalToast } from "./VocabScreens";

const NAV = [
  { id: "dashboard", label: "Home", Icon: Home },
  { id: "map", label: "Map", Icon: MapIcon },
  { id: "daily", label: "Daily", Icon: CalendarDays },
  { id: "vocab", label: "Vocab", Icon: BookOpen },
  { id: "achievements", label: "Badges", Icon: Award },
  { id: "stats", label: "Stats", Icon: TrendingUp },
  { id: "profile", label: "Profile", Icon: User },
];

// ---------- Promo codes ----------
// skipUpTo: is level number tak ke saare levels khud complete ho jate hain.
// World 1 = levels 1 se 10, is liye WORLD2 code se World 1 khatam ho jata hai.
// Naya code add karna ho to yahan ek line aur likh do.
// vocabCats: in categories ke saare alfaaz seekhe hue + master ho jate hain.
// Yahan category ke naam / id ka koi hissa likho (chhote huroof mein).
const PROMO_CODES = {
  WORLD2: {
    skipUpTo: 10,
    label: "World 1",
    vocabCats: ["everyday", "greeting", "family"],
  },
};

// vocabData.js ke andar jitne bhi alfaaz hain unhein dhoondta hai
// (chahe woh seedhi list mein hon ya category ke andar `words` mein).
function collectVocab() {
  const out = new Map();
  const catOf = (w) =>
    String(w.cat ?? w.category ?? w.categoryId ?? w.catId ?? "").toLowerCase();
  const add = (w, key) => {
    if (!w || typeof w !== "object" || w.id == null) return;
    const k = key || catOf(w);
    if (k) out.set(String(w.id), { id: w.id, key: k });
  };
  Object.values(vocabData).forEach((v) => {
    if (!Array.isArray(v)) return;
    v.forEach((item) => {
      if (item && Array.isArray(item.words)) {
        const key = [item.id, item.title, item.name, item.label]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        item.words.forEach((w) => add(w, key));
      } else {
        add(item);
      }
    });
  });
  return [...out.values()];
}

function PromoBox({ onApply, message }) {
  const [code, setCode] = useState("");
  const submit = () => {
    if (!code.trim()) return;
    onApply(code);
    setCode("");
  };
  return (
    <div
      style={{
        margin: "12px auto",
        maxWidth: 560,
        padding: "12px 14px",
        borderRadius: 14,
        border: "1px dashed var(--ar)",
        background: "rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <Ticket size={18} />
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Promo code likho"
          autoCapitalize="characters"
          spellCheck={false}
          style={{
            flex: 1,
            minWidth: 140,
            padding: "9px 12px",
            borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(0,0,0,0.25)",
            color: "inherit",
            fontSize: 14,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        />
        <button
          onClick={submit}
          style={{
            padding: "9px 16px",
            borderRadius: 10,
            border: "none",
            background: "var(--ar)",
            color: "var(--ar-ink)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Apply
        </button>
      </div>
      {message && (
        <div
          style={{
            marginTop: 8,
            fontSize: 13,
            color: message.ok ? "#4ade80" : "#f87171",
          }}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}

export default function ArabicGame({ storageKey, playerName, onExit }) {
  const { progress, setProgress, reset } = useProgress(storageKey);
  const [screen, setScreen] = useState(progress.started ? "dashboard" : "welcome");
  const [flow, setFlow] = useState(null); // { levelId, phase: lesson|practice|quiz, qs }
  const [dailyQs, setDailyQs] = useState(null);
  const [result, setResult] = useState(null);
  const [vocabSession, setVocabSession] = useState(null); // { mode, cat, kind, title, words|questions, review, known }
  const [vocabMsg, setVocabMsg] = useState("");
  const [toast, setToast] = useState(null);
  const [promoMsg, setPromoMsg] = useState(null); // { ok, text }

  useEffect(() => {
    warmVoices();
  }, []);

  // Vocabulary daily goals poore hote hi reward khud mil jata hai
  useEffect(() => {
    const { goals } = applyVocabGoals(progress);
    if (!goals.length) return;
    setProgress((p) => applyVocabGoals(p).next);
    setToast(goals);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.vocab.daily]);

  const theme = THEMES.find((t) => t.id === progress.theme) || THEMES[0];

  const go = (s) => {
    setScreen(s);
    setFlow(null);
    setDailyQs(null);
    setResult(null);
    setVocabSession(null);
  };

  // ---------- Promo code ----------
  const applyPromo = (raw) => {
    const code = String(raw).trim().toUpperCase();
    const promo = PROMO_CODES[code];

    if (!promo) {
      setPromoMsg({ ok: false, text: "Yeh promo code galat hai." });
      return;
    }

    const used = progress.promosUsed || [];
    if (used.includes(code)) {
      setPromoMsg({ ok: false, text: "Yeh promo code pehle hi use ho chuka hai." });
      return;
    }

    // Jo levels baaqi hain unhein ek ek kar ke pass karwao (game ka apna reward logic chalta hai)
    let p = progress;
    let last = null;
    for (let i = 0; i < promo.skipUpTo; i++) {
      const id = nextLevelFor(p);
      if (!id || id > promo.skipUpTo || id === last) break;
      p = applyLevelResult(p, id, { correct: 10, mistakes: [] }).next;
      last = id;
    }

    // Vocabulary categories: alfaaz introduce karo aur sahi jawab de kar master bana do
    let vocabCount = 0;
    if (promo.vocabCats && promo.vocabCats.length) {
      const words = collectVocab().filter((w) =>
        promo.vocabCats.some((c) => w.key.includes(c))
      );
      if (words.length) {
        let v = p.vocab;
        words.forEach(({ id }) => {
          v = introduceWord(v, id);
          for (let i = 0; i < 6; i++) v = answerWord(v, id, true, { review: false });
        });
        p = { ...p, vocab: v };
        vocabCount = words.length;
      } else {
        console.warn("Promo: vocabData.js mein in categories ke alfaaz nahi mile", promo.vocabCats);
      }
    }

    const g = grantAchievements({ ...p, promosUsed: [...used, code] });
    setProgress(g.next);

    const nextId = nextLevelFor(g.next);
    const vocabNote = vocabCount ? ` ${vocabCount} vocabulary alfaaz bhi master ho gaye.` : "";
    setPromoMsg({
      ok: true,
      text:
        (nextId && nextId > promo.skipUpTo
          ? `${promo.label} complete! Ab World 2 (Level ${nextId}) se shuru karo.`
          : `${promo.label} complete ho gaya!`) + vocabNote,
    });
    setScreen("map");
    setFlow(null);
    setResult(null);
  };

  // ---------- Levels ----------
  const openLevel = (id) => {
    setResult(null);
    setFlow({ levelId: id, phase: "lesson", qs: null });
    setScreen("level");
  };

  const startPhase = (phase, levelId = flow.levelId) => {
    const qs = phase === "practice" ? buildPractice(levelId) : buildLevelQuiz(levelId);
    setResult(null);
    setFlow({ levelId, phase, qs });
    setScreen("level");
  };

  const finishQuiz = ({ passed, correct, mistakes }) => {
    const levelId = flow.levelId;
    if (!passed) {
      setProgress((p) => recordAttempt(p, { correct, mistakes }));
      setResult({ kind: "level", passed: false, levelId });
    } else {
      const { next, reward } = applyLevelResult(progress, levelId, { correct, mistakes });
      const g = grantAchievements(next);
      setProgress(g.next);
      setResult({
        kind: "level",
        passed: true,
        levelId,
        reward,
        unlocked: g.unlocked,
        nextId: nextLevelFor(g.next),
      });
    }
    setFlow(null);
    setScreen("result");
  };

  // ---------- Daily challenge ----------
  const startDaily = () => {
    const qs = buildDailyQuiz(todayKey(), learnedItems(progress));
    if (!qs.length) return;
    setDailyQs(qs);
    setScreen("daily-quiz");
  };

  const finishDaily = ({ passed, correct, mistakes }) => {
    if (passed) {
      const { next, reward } = applyDaily(progress, { correct, mistakes });
      const g = grantAchievements(next);
      setProgress(g.next);
      setResult({ kind: "daily", passed: true, reward, unlocked: g.unlocked });
    } else {
      setProgress((p) => recordAttempt(p, { correct, mistakes }));
      setResult({ kind: "daily", passed: false });
    }
    setDailyQs(null);
    setScreen("result");
  };

  // ---------- Vocabulary ----------
  const startVocab = (mode, cat) => {
    const s = buildVocabSession(mode, progress.vocab, cat);
    if (s.error) {
      setVocabMsg(s.error);
      return;
    }
    setVocabMsg("");
    setResult(null);
    setVocabSession({
      mode,
      cat,
      known: new Set(Object.keys(progress.vocab.words)),
      ...s,
    });
    setScreen(s.kind === "cards" ? "vocab-cards" : "vocab-quiz");
  };

  // Har jawab pe lafz ki spaced-repetition progress update hoti hai
  const onVocabAnswer = (q, ok, meta) => {
    const review = Boolean(vocabSession && vocabSession.review);
    setProgress((p) => {
      let v = p.vocab;
      if (q.type === "match") {
        const missed = new Set((meta && meta.missed) || []);
        q.pairs.forEach((pr) => {
          v = answerWord(v, pr.wordId, !missed.has(pr.id), { review });
        });
        v = markMatched(v);
      } else if (q.wordId) {
        v = answerWord(v, q.wordId, ok, { review });
      }
      return { ...p, vocab: v };
    });
  };

  const finishVocabQuiz = ({ correct, total }) => {
    const { next, reward } = applyVocabSession(progress, { correct, total });
    const g = grantAchievements(next);
    setProgress(g.next);
    setResult({
      kind: "quiz",
      mode: vocabSession.mode,
      cat: vocabSession.cat,
      title: vocabSession.title,
      total,
      correct,
      xp: reward.xp,
      coins: reward.coins,
      unlocked: g.unlocked,
    });
    setVocabSession(null);
    setScreen("vocab-result");
  };

  const finishVocabCards = ({ viewed, newWords }) => {
    const { next } = applyVocabSession(progress, { correct: 0, total: 0 });
    const g = grantAchievements(next);
    setProgress(g.next);
    setResult({
      kind: "cards",
      mode: vocabSession.mode,
      cat: vocabSession.cat,
      title: vocabSession.title,
      viewed,
      newWords,
      total: 0,
      correct: 0,
      xp: 0,
      coins: 0,
      unlocked: g.unlocked,
    });
    setVocabSession(null);
    setScreen("vocab-result");
  };

  // ---------- Profile ----------
  const buyTheme = (id) => {
    const t = THEMES.find((x) => x.id === id);
    if (!t || progress.ownedThemes.includes(id) || progress.coins < t.price) return;
    const g = grantAchievements({
      ...progress,
      coins: progress.coins - t.price,
      ownedThemes: [...progress.ownedThemes, id],
      theme: id,
    });
    setProgress(g.next);
  };

  const equipTheme = (id) => setProgress((p) => ({ ...p, theme: id }));

  const resetAll = () => {
    if (window.confirm("Saari Arabic progress (lessons aur vocabulary) delete ho jayegi. Pakka?")) {
      reset();
      go("welcome");
    }
  };

  const inQuiz =
    (screen === "level" && flow && flow.phase !== "lesson") ||
    screen === "daily-quiz" ||
    screen === "vocab-quiz" ||
    screen === "vocab-cards";

  let navActive = screen;
  if (screen === "level" || screen === "result") navActive = "map";
  if (screen.startsWith("vocab")) navActive = "vocab";

  return (
    <div className="ar-root stage wide" style={{ "--ar": theme.color, "--ar-ink": theme.ink }}>
      {toast && <GoalToast goals={toast} onClose={() => setToast(null)} />}

      {!inQuiz && screen !== "welcome" && (
        <div className="ar-top">
          <button className="ar-back" onClick={onExit} aria-label="Hub pe wapas" title="Hub pe wapas">
            <ArrowLeft size={18} />
          </button>
          <nav className="ar-nav">
            {NAV.map(({ id, label, Icon: NavIcon }) => (
              <button
                key={id}
                className={navActive === id ? "active" : ""}
                onClick={() => go(id)}
                aria-label={label}
              >
                <NavIcon size={16} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      )}

      {screen === "welcome" && (
        <Welcome
          playerName={playerName}
          onExit={onExit}
          onStart={() => {
            setProgress((p) => ({ ...p, started: true }));
            go("dashboard");
          }}
        />
      )}

      {screen === "dashboard" && (
        <>
          <Dashboard
            progress={progress}
            playerName={playerName}
            onContinue={openLevel}
            onDaily={() => go("daily")}
            onMap={() => go("map")}
          />
          <PromoBox onApply={applyPromo} message={promoMsg} />
        </>
      )}

      {screen === "map" && (
        <>
          <PromoBox onApply={applyPromo} message={promoMsg} />
          <WorldMap progress={progress} onStart={openLevel} />
        </>
      )}

      {screen === "level" && flow && flow.phase === "lesson" && (
        <Lesson
          key={flow.levelId}
          level={LEVELS[flow.levelId - 1]}
          onStart={(phase) => startPhase(phase)}
          onBack={() => go("map")}
        />
      )}

      {screen === "level" && flow && flow.phase === "practice" && (
        <Quiz
          key={`p-${flow.qs[0]?.id}`}
          practice
          title="Practice"
          questions={flow.qs}
          onFinish={() => startPhase("quiz")}
          onQuit={() => go("map")}
        />
      )}

      {screen === "level" && flow && flow.phase === "quiz" && (
        <Quiz
          key={`q-${flow.qs[0]?.id}`}
          title={`Level ${flow.levelId} Quiz`}
          questions={flow.qs}
          onFinish={finishQuiz}
          onQuit={() => go("map")}
        />
      )}

      {screen === "daily" && (
        <>
          <DailyScreen progress={progress} onStart={startDaily} />
          <VocabGoals progress={progress} />
        </>
      )}

      {screen === "daily-quiz" && dailyQs && (
        <Quiz
          key={`d-${dailyQs[0]?.id}`}
          title="Daily Challenge"
          questions={dailyQs}
          onFinish={finishDaily}
          onQuit={() => go("daily")}
        />
      )}

      {screen === "result" && result && (
        <ResultScreen
          result={result}
          onNext={() => result.nextId && openLevel(result.nextId)}
          onRetry={() => result.levelId && startPhase("quiz", result.levelId)}
          onReview={() => result.levelId && openLevel(result.levelId)}
          onMap={() => go("map")}
          onHome={() => go("dashboard")}
        />
      )}

      {/* Vocabulary */}
      {screen === "vocab" && (
        <VocabHome
          progress={progress}
          message={vocabMsg}
          onStart={startVocab}
          onReview={() => startVocab("review", null)}
        />
      )}

      {screen === "vocab-cards" && vocabSession && (
        <Flashcards
          key={`vc-${vocabSession.words[0]?.id}-${vocabSession.mode}`}
          title={vocabSession.title}
          words={vocabSession.words}
          knownIds={vocabSession.known}
          onIntroduce={(id) => setProgress((p) => ({ ...p, vocab: introduceWord(p.vocab, id) }))}
          onSpoke={() => setProgress((p) => ({ ...p, vocab: addSpoken(p.vocab) }))}
          onFinish={finishVocabCards}
          onQuit={() => go("vocab")}
        />
      )}

      {screen === "vocab-quiz" && vocabSession && (
        <Quiz
          key={`vq-${vocabSession.questions[0]?.id}`}
          practice
          title={vocabSession.title}
          questions={vocabSession.questions}
          onAnswer={onVocabAnswer}
          onFinish={finishVocabQuiz}
          onQuit={() => go("vocab")}
        />
      )}

      {screen === "vocab-result" && result && (
        <VocabResult
          result={result}
          dueCount={dueIds(progress.vocab).length}
          onAgain={() => startVocab(result.mode, result.cat)}
          onReview={() => startVocab("review", null)}
          onHome={() => go("vocab")}
        />
      )}

      {screen === "achievements" && <Achievements progress={progress} />}
      {screen === "stats" && <Stats progress={progress} />}
      {screen === "profile" && (
        <Profile
          progress={progress}
          playerName={playerName}
          onBuy={buyTheme}
          onEquip={equipTheme}
          onReset={resetAll}
        />
      )}
    </div>
  );
}