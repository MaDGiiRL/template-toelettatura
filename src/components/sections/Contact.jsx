import { useState } from "react";
import CuteDecor from "./CuteDecor.jsx";

export default function Contact() {
  const [ok, setOk] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <CuteDecor />

      <div className="k-card" style={{ padding: 18, position: "relative", zIndex: 1, maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="sticker">💌</div>
          <div>
            <div style={{ fontWeight: 900, letterSpacing: "-0.02em", fontSize: 22 }}>Contatti</div>
            <div style={{ color: "rgba(0,0,0,.60)" }}>Scrivici e ti rispondiamo ✨</div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOk(true);
            e.currentTarget.reset();
            setTimeout(() => setOk(false), 1200);
          }}
          style={{ marginTop: 14, display: "grid", gap: 10 }}
        >
          <input
            placeholder="Nome"
            required
            style={{
              padding: "12px 14px",
              borderRadius: 16,
              border: "1px solid rgba(18,18,22,.10)",
              background: "rgba(255,255,255,.72)",
              outline: "none",
            }}
          />
          <input
            placeholder="Telefono o email"
            style={{
              padding: "12px 14px",
              borderRadius: 16,
              border: "1px solid rgba(18,18,22,.10)",
              background: "rgba(255,255,255,.72)",
              outline: "none",
            }}
          />
          <button className="k-btn" type="submit">
            Invia 🐶
          </button>

          {ok && <div style={{ color: "rgba(0,0,0,.60)" }}>Inviato! 🎀</div>}
        </form>

        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span className="k-badge">📍 Via Esempio 12</span>
          <span className="k-badge">🕘 9–19</span>
          <span className="k-badge">🫧 su appuntamento</span>
        </div>
      </div>
    </div>
  );
}
