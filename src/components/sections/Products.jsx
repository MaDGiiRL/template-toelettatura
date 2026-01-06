import CuteDecor from "./CuteDecor.jsx";

export default function Products() {
  return (
    <div style={{ position: "relative" }}>
      <CuteDecor />

      <div className="k-card" style={{ padding: 18, position: "relative", zIndex: 1, maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="sticker">🧴</div>
          <div>
            <div style={{ fontWeight: 900, letterSpacing: "-0.02em", fontSize: 22 }}>Prodotti</div>
            <div style={{ color: "rgba(0,0,0,.60)" }}>Vendita su Instagram ✨</div>
          </div>
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="k-btn" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Apri Instagram 💖
          </a>
          <a className="k-btn soft" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            DM per consigli 🐾
          </a>
        </div>

        <div style={{ marginTop: 14 }} className="grid sm:grid-cols-3 gap-3">
          {["Shampoo", "Balsamo", "Profumo"].map((t, i) => (
            <div key={t} className="k-card" style={{ padding: 14, boxShadow: "none" }}>
              <div style={{ fontSize: 22 }}>{["🫧","🍑","🌸"][i]}</div>
              <div style={{ marginTop: 6, fontWeight: 800 }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
