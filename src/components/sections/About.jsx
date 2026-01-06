import CuteDecor from "./CuteDecor.jsx";

export default function About() {
  return (
    <div style={{ position: "relative" }}>
      <CuteDecor />
      <div className="k-card" style={{ padding: 18, position: "relative", zIndex: 1, maxWidth: 720 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="sticker">🧼</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: "-0.02em" }}>About</div>
            <div style={{ color: "rgba(0,0,0,.60)" }}>Pulito, semplice, super dolce.</div>
          </div>
        </div>
        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span className="k-badge">🐾 gentle</span>
          <span className="k-badge">🎀 tidy</span>
          <span className="k-badge">🫧 hygiene</span>
          <span className="k-badge">✨ fluffy</span>
        </div>
      </div>
    </div>
  );
}
