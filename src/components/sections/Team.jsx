import CuteDecor from "./CuteDecor.jsx";

const TEAM = [
  { name: "Martina", emoji: "🎀", role: "Groomer" },
  { name: "Luca", emoji: "🫧", role: "Groomer" },
  { name: "Giulia", emoji: "💖", role: "Accoglienza" },
];

export default function Team() {
  return (
    <div style={{ position: "relative" }}>
      <CuteDecor />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="k-badge">
          <span className="sticker" style={{ width: 24, height: 24, borderRadius: 10 }}>🐶</span>
          Team
        </div>

        <div style={{ marginTop: 12 }} className="grid md:grid-cols-3 gap-4">
          {TEAM.map((m) => (
            <div key={m.name} className="k-card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div className="sticker">{m.emoji}</div>
                <div className="sticker" style={{ opacity: 0.9 }}>🐾</div>
              </div>
              <div style={{ marginTop: 10, fontWeight: 900 }}>{m.name}</div>
              <div style={{ color: "rgba(0,0,0,.60)" }}>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
