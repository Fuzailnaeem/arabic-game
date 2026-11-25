import { useEffect, useState } from "react";

const PERIODS = [
  { id: "day", label: "Aaj" },
  { id: "week", label: "Hafta" },
  { id: "month", label: "Mahina" },
  { id: "all", label: "Total" },
];

const TITLES = {
  day: "Aaj ka score",
  week: "Is hafte ka score (Monday se)",
  month: "Is mahine ka score",
  all: "Ab tak ka total",
};

const GAME_NAMES = { tictactoe: "Tic-Tac-Toe" };
const SOLO_WORD = { win: "Jeet", loss: "Haar", draw: "Draw" };

export default function Scoreboard({ names, slot, refreshKey }) {
  const [period, setPeriod] = useState("day");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    request("get-stats", { period }).then((res) => {
      if (cancelled) return;
      if (res.ok) {
        setData(res);
        setError("");
      } else {
        setError(res.error || "Score load nahi hua.");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [period, refreshKey]);

  const all = data?.all || { X: 0, O: 0, draw: 0 };
  const solo = data?.solo || {
    X: { win: 0, loss: 0, draw: 0 },
    O: { win: 0, loss: 0, draw: 0 },
  };
  const total = all.X + all.O + all.draw;
  const soloCount = (s) => solo[s].win + solo[s].loss + solo[s].draw;
  const soloTotal = soloCount("X") + soloCount("O");
  const leader = all.X === all.O ? null : all.X > all.O ? "X" : "O";

  const fmt = (d) =>
    new Date(d).toLocaleString([], {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });

  const recentLabel = (m) => {
    const game = GAME_NAMES[m.game] || m.game;
    if (m.mode === "solo") {
      return `${game} (solo) · ${names[m.player]}: ${SOLO_WORD[m.result] || m.result}`;
    }
    return `${game}: ${m.result === "draw" ? "Draw" : `${names[m.result]} ne jeeta`}`;
  };

  return (
    <div>
      <div className="tabs small">
        {PERIODS.map((p) => (
          <button
            key={p.id}
            className={`tab ${period === p.id ? "active" : ""}`}
            onClick={() => setPeriod(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <p className="sec-title">{TITLES[period]} (2 players)</p>

      {error && <p className="error">{error}</p>}
      {!data && !error && <p className="hint center">Load ho raha hai...</p>}

      {data && (
        <>
          <div className="versus">
            {["X", "O"].map((s) => (
              <div key={s} className={`vs-box ${leader === s ? "lead" : ""}`}>
                <div className="nm">{names[s]}</div>
                <div className="num">{all[s]}</div>
                <div className="tag">
                  {leader === s ? "AAGE" : ""} {slot === s ? "(TUM)" : ""}
                </div>
              </div>
            ))}
          </div>

          <div className="vs-foot">
            <span>Draw: {all.draw}</span>
            <span>Total games: {total}</span>
          </div>

          {total === 0 && soloTotal === 0 ? (
            <p className="hint center">Is period mein abhi koi game nahi khela gaya.</p>
          ) : (
            <>
              {total > 0 && (
                <>
                  <p className="sec-title">Game ke hisaab se (2 players)</p>
                  {Object.entries(data.byGame).map(([g, s]) => (
                    <div className="row" key={g}>
                      <span>{GAME_NAMES[g] || g}</span>
                      <b>
                        {names.X} {s.X} - {s.O} {names.O}
                        {s.draw ? ` (${s.draw} draw)` : ""}
                      </b>
                    </div>
                  ))}
                </>
              )}

              {soloTotal > 0 && (
                <>
                  <p className="sec-title">Akele (vs Computer)</p>
                  {["X", "O"].map((s) =>
                    soloCount(s) > 0 ? (
                      <div className="row" key={s}>
                        <span>{names[s]}</span>
                        <b>
                          {solo[s].win} jeet · {solo[s].loss} haar · {solo[s].draw} draw
                        </b>
                      </div>
                    ) : null
                  )}
                </>
              )}

              <p className="sec-title">Aakhri matches</p>
              {data.recent.map((m, i) => (
                <div className="row" key={i}>
                  <span>{recentLabel(m)}</span>
                  <span className="muted">{fmt(m.playedAt)}</span>
                </div>
              ))}
            </>
          )}
        </>
      )}
    </div>
  );
}