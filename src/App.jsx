import { useEffect, useState } from "react";
import ArabicGame from "./GAMES/arabic/ArabicGame";
import "./App.css";
import "./AppHome.css";

const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.8 14.1A8.7 8.7 0 0 1 9.9 3.2 8.9 8.9 0 1 0 20.8 14.1Z" />
  </svg>
);

const SparkleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
    <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
  </svg>
);

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const [isLearning, setIsLearning] = useState(false);
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem("offline-player-name") || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Ignore storage errors.
    }
  }, [theme]);

  const updatePlayerName = (value) => {
    setPlayerName(value);
    try {
      localStorage.setItem("offline-player-name", value);
    } catch {
      // Ignore storage errors.
    }
  };

  if (isLearning) {
    return (
      <ArabicGame
        key="arabic-offline"
        storageKey="arabic:offline:player"
        playerName={playerName.trim() || "Learner"}
        onExit={() => setIsLearning(false)}
      />
    );
  }

  return (
    <div className={`home-shell ${theme}`}>
      <div className="home-glow home-glow-one" />
      <div className="home-glow home-glow-two" />

      <header className="home-header">
        <a className="home-brand" href="#" onClick={(event) => event.preventDefault()}>
          <span className="home-brand-mark">
            <i /><i /><i /><i />
          </span>
          <span>Learn Arabic</span>
        </a>

        <div className="home-header-actions">
          <div className="offline-pill">
            <span className="online-dot" />
            <span>Offline mode</span>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title="Change theme"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      <main className="home-main">
        <section className="welcome-card">
          <div className="welcome-topline">
            <span className="welcome-icon"><SparkleIcon /></span>
            <span className="welcome-kicker">FOR ANYONE WHO WANTS TO LEARN ARABIC</span>
          </div>

          <h1>Learn Arabic, <span>one step at a time.</span></h1>
          <p className="welcome-description">
            Start with a simple salam and move on to letters, words, grammar and
            conversations. Learn at your own pace. Your progress stays on this device.
          </p>

          <div className="player-section">
            <label htmlFor="offline-player-name">YOUR NAME</label>
            <div className="player-input-wrap">
              <span className="player-avatar">
                {(playerName.trim() || "L").charAt(0).toUpperCase()}
              </span>
              <input
                id="offline-player-name"
                type="text"
                value={playerName}
                onChange={(event) => updatePlayerName(event.target.value)}
                placeholder="Enter your name"
                maxLength={30}
              />
              <span className="edit-hint">✎</span>
            </div>
          </div>

          <div className="games-heading">
            <div>
              <span className="section-eyebrow">YOUR ARABIC COURSE</span>
              <h2>Ready to learn?</h2>
            </div>
          </div>

          <button
            className="arabic-game-card"
            onClick={() => setIsLearning(true)}
          >
            <span className="arabic-game-icon">ع</span>
            <span className="arabic-game-copy">
              <span className="arabic-game-title">Arabic Course</span>
              <span className="arabic-game-description">
                100 levels <b>·</b> Vocabulary <b>·</b> Revision
              </span>
              <span className="game-tag"><span /> BEGINNER TO ADVANCED</span>
            </span>
            <span className="play-button">
              Start learning
              <span aria-hidden="true">↗</span>
            </span>
          </button>

          <div className="welcome-footer">
            <span><span className="footer-check">✓</span> Progress saved locally</span>
            <span>No account needed</span>
          </div>
        </section>

        <p className="home-footnote">MADE FOR ARABIC LEARNERS <span>✦</span></p>
      </main>
    </div>
  );
}