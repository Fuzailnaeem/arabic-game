import { useEffect, useState } from "react";
import ArabicGame from "./GAMES/arabic/ArabicGame";
import "./App.css";
const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
// ... SunIcon, MoonIcon same rahenge ...

const NAME_KEY = "arabic:playerName";

function NamePrompt({ onSubmit }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const name = value.trim();
    if (name) onSubmit(name);
  };

  return (
    <div className="name-overlay">
      <form className="name-box" onSubmit={submit}>
        <h2>Assalam o Alaikum! 👋</h2>
        <p>Apna naam batao taake hum shuru kar saken.</p>
        <input
          autoFocus
          type="text"
          maxLength={30}
          placeholder="Aapka naam"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" disabled={!value.trim()}>
          Start
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const saveName = (name) => {
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      /* ignore */
    }
    setPlayerName(name);
  };

  return (
    <div className="shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          Arabic Adventure
        </div>

        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Theme badlo">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      {!playerName ? (
        <NamePrompt onSubmit={saveName} />
      ) : (
        <ArabicGame
          storageKey="arabic:solo"
          playerName={playerName}
          onExit={() => {}}
        />
      )}
    </div>
    
  );
  
}