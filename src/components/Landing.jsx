import { useState } from "react";

export default function Landing({ connected, notice, onJoined }) {
  const [mode, setMode] = useState("create"); // "create" | "open"
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // naya room
  const [name, setName] = useState("");
  const [partner, setPartner] = useState("");
  const [pin, setPin] = useState("");

  // purana room kholna
  const [code, setCode] = useState("");
  const [openPin, setOpenPin] = useState("");
  const [players, setPlayers] = useState(null); // {X, O} jab code + PIN sahi ho

  const digits = (v) => v.replace(/\D/g, "").slice(0, 8);

  const switchMode = (m) => {
    setMode(m);
    setError("");
    setPlayers(null);
  };

  const create = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await request("create-couple", { name, partner, pin });
    setBusy(false);
    if (res.ok) onJoined({ code: res.code, pin, slot: res.slot });
    else setError(res.error);
  };

  const check = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await request("check-couple", { code, pin: openPin });
    setBusy(false);
    if (res.ok) setPlayers(res.players);
    else setError(res.error);
  };

  const pick = async (slot) => {
    setError("");
    setBusy(true);
    const res = await request("join-couple", { code, pin: openPin, slot });
    setBusy(false);
    if (res.ok) onJoined({ code: res.code, pin: openPin, slot: res.slot });
    else setError(res.error);
  };

  return (
    <div className="card">
      <div className="tabs">
        <button
          className={`tab ${mode === "create" ? "active" : ""}`}
          onClick={() => switchMode("create")}
        >
          Naya Room
        </button>
        <button
          className={`tab ${mode === "open" ? "active" : ""}`}
          onClick={() => switchMode("open")}
        >
          Room Kholo
        </button>
      </div>

      {notice && <p className="notice">{notice}</p>}

      {mode === "create" && (
        <form className="form" onSubmit={create}>
          <div className="field">
            <label>Tumhara naam</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              placeholder="e.g. Fuzail"
            />
          </div>
          <div className="field">
            <label>Partner ka naam</label>
            <input
              value={partner}
              onChange={(e) => setPartner(e.target.value)}
              maxLength={20}
              placeholder="e.g. Ayesha"
            />
          </div>
          <div className="field">
            <label>PIN (4 se 8 digits)</label>
            <input
              className="mono"
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(digits(e.target.value))}
              placeholder="••••"
            />
          </div>
          <p className="hint">
            Ye room hamesha ke liye save hoga. Code aur PIN partner ko bhi bata dena.
          </p>
          <button
            className="btn primary"
            type="submit"
            disabled={!connected || busy || !name.trim() || !partner.trim() || pin.length < 4}
          >
            {busy ? "Ban raha hai..." : "Room Banao"}
          </button>
        </form>
      )}

      {mode === "open" && !players && (
        <form className="form" onSubmit={check}>
          <div className="field">
            <label>Room code</label>
            <input
              className="mono"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 5))}
              placeholder="CODE"
            />
          </div>
          <div className="field">
            <label>PIN</label>
            <input
              className="mono"
              type="password"
              inputMode="numeric"
              value={openPin}
              onChange={(e) => setOpenPin(digits(e.target.value))}
              placeholder="••••"
            />
          </div>
          <button
            className="btn primary"
            type="submit"
            disabled={!connected || busy || code.length < 5 || openPin.length < 4}
          >
            {busy ? "Check ho raha hai..." : "Aage"}
          </button>
        </form>
      )}

      {mode === "open" && players && (
        <div className="form">
          <p className="hint center">Tum kaun ho?</p>
          <div className="pick-grid">
            <button className="btn pick x" onClick={() => pick("X")} disabled={busy}>
              {players.X}
            </button>
            <button className="btn pick o" onClick={() => pick("O")} disabled={busy}>
              {players.O}
            </button>
          </div>
          <button className="btn link" onClick={() => setPlayers(null)}>
            ← Wapas
          </button>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}