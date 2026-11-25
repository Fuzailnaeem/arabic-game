import { useEffect, useState } from "react";

export default function Dashboard({ names, slot, games }) {
  const [period, setPeriod] = useState("all"); // "day" | "all"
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
        setError(res.error || "Stats load nahi hue.");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [period]);

  const duo = data?.all || { X: 0, O: 0, draw: 0 };
  const solo = data?.solo || {
    X: { win: 0, loss: 0, draw: 0 },
    O: { win: 0, loss: 0, draw: 0 },
  };

  const duoTotal = duo.X + duo.O + duo.draw;
  const soloTotal = ["X", "O"].reduce(
    (sum, s) => sum + solo[s].win + solo[s].loss + solo[s].draw,
    0
  );
  const decisive = duo.X + duo.O; // draw ke bina
  const leader = duo.X === duo.O ? null : duo.X > duo.O ? "X" : "O";
  const sharePct = decisive > 0 ? Math.round((duo.X / decisive) * 100) : 50;

  return (
    <div className="dash">
      <div className="panel-head">
        <div>
          <h2 className="panel-title">Overview</h2>
          <p className="panel-sub">{period === "day" ? "Aaj ka score" : "Ab tak ka total"}</p>
        </div>
        <div className="mini-tabs">
          <button className={period === "day" ? "active" : ""} onClick={() => setPeriod("day")}>
            Aaj
          </button>
          <button className={period === "all" ? "active" : ""} onClick={() => setPeriod("all")}>
            Total
          </button>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {!data && !error && <p className="hint center">Load ho raha hai...</p>}

      {data && (
        <>
          <div className="stat-grid">
            {["X", "O"].map((s) => (
              <div key={s} className={`stat ${leader === s ? "lead" : ""}`}>
                {leader === s && <span className="lead-tag">AAGE</span>}

                <div className="stat-top">
                  <span className={`avatar sm ${s}`}>{names[s].charAt(0).toUpperCase()}</span>
                  <span className="stat-name">
                    {names[s]}
                    {slot === s ? " (tum)" : ""}
                  </span>
                </div>

                <div className="stat-num">{duo[s]}</div>
                <div className="stat-cap">2-player jeet</div>

                <div className="stat-solo-cap">Akele (vs Computer)</div>
                <div className="stat-solo">
                  <div>
                    <b>{solo[s].win}</b>
                    <span>Jeet</span>
                  </div>
                  <div>
                    <b>{solo[s].loss}</b>
                    <span>Haar</span>
                  </div>
                  <div>
                    <b>{solo[s].draw}</b>
                    <span>Draw</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="share-bar">
            {decisive > 0 && (
              <>
                <span className="x" style={{ width: `${sharePct}%` }} />
                <span className="o" style={{ width: `${100 - sharePct}%` }} />
              </>
            )}
          </div>
          <div className="share-legend">
            {decisive > 0 ? (
              <>
                <span>
                  {names.X} {sharePct}%
                </span>
                <span>
                  {100 - sharePct}% {names.O}
                </span>
              </>
            ) : (
              <span>Abhi koi 2-player jeet nahi</span>
            )}
          </div>

          <div className="kpis">
            <div className="kpi">
              <b>{duoTotal + soloTotal}</b>
              <span>Total</span>
            </div>
            <div className="kpi">
              <b>{duoTotal}</b>
              <span>2 players</span>
            </div>
            <div className="kpi">
              <b>{soloTotal}</b>
              <span>Akele</span>
            </div>
            <div className="kpi">
              <b>{duo.draw}</b>
              <span>Draw</span>
            </div>
          </div>

          <p className="sec-title">Game ke hisaab se</p>
          {games.map((g) => {
            const s = data.byGame[g.id] || { X: 0, O: 0, draw: 0 };
            const n = s.X + s.O + s.draw;
            return (
              <div className="game-row" key={g.id}>
                <div>
                  <div className="game-row-name">{g.name}</div>
                  <div className="game-row-sub">
                    {n} matches{s.draw ? ` · ${s.draw} draw` : ""}
                  </div>
                </div>
                <div className="score-pills">
                  <span className="pill x">
                    {names.X} <b>{s.X}</b>
                  </span>
                  <span className="pill o">
                    {names.O} <b>{s.O}</b>
                  </span>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}