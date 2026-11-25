import { useEffect, useState } from "react";
import { ArrowLeft, Home, Map as MapIcon, CalendarDays, Award, TrendingUp, User } from "lucide-react";
import "./arabic.css";
import useProgress, { todayKey } from "./useProgress";
import { LEVELS, nextLevelFor, learnedItems } from "./data";
import {
  THEMES, applyLevelResult, applyDaily, recordAttempt, grantAchievements,
} from "./rewards";
import { buildLevelQuiz, buildPractice, buildDailyQuiz } from "./quiz";
import { warmVoices } from "./speech";
import Lesson from "./Lesson";
import Quiz from "./Quiz.jsx";
import {
  Welcome, Dashboard, WorldMap, DailyScreen, Achievements, Stats, Profile, ResultScreen,
} from "./Screens";

const NAV = [
  { id: "dashboard", label: "Home", Icon: Home },
  { id: "map", label: "Map", Icon: MapIcon },
  { id: "daily", label: "Daily", Icon: CalendarDays },
  { id: "achievements", label: "Badges", Icon: Award },
  { id: "stats", label: "Stats", Icon: TrendingUp },
  { id: "profile", label: "Profile", Icon: User },
];

export default function ArabicGame({ storageKey, playerName, onExit }) {
  const { progress, setProgress, reset } = useProgress(storageKey);
  const [screen, setScreen] = useState(progress.started ? "dashboard" : "welcome");
  const [flow, setFlow] = useState(null); // { levelId, phase: lesson|practice|quiz, qs }
  const [dailyQs, setDailyQs] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    warmVoices();
  }, []);

  const theme = THEMES.find((t) => t.id === progress.theme) || THEMES[0];

  const go = (s) => {
    setScreen(s);
    setFlow(null);
    setDailyQs(null);
    setResult(null);
  };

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
    if (window.confirm("Saari Arabic progress delete ho jayegi. Pakka?")) {
      reset();
      go("welcome");
    }
  };

  const inQuiz =
    (screen === "level" && flow && flow.phase !== "lesson") || screen === "daily-quiz";
  const navActive = screen === "level" || screen === "result" ? "map" : screen;

  return (
    <div className="ar-root stage wide" style={{ "--ar": theme.color, "--ar-ink": theme.ink }}>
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
        <Dashboard
          progress={progress}
          playerName={playerName}
          onContinue={openLevel}
          onDaily={() => go("daily")}
          onMap={() => go("map")}
        />
      )}

      {screen === "map" && <WorldMap progress={progress} onStart={openLevel} />}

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

      {screen === "daily" && <DailyScreen progress={progress} onStart={startDaily} />}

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