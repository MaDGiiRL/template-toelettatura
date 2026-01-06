import CuteDecor from "./CuteDecor.jsx";

const BRANDS = ["Artero", "Yuup!", "Wahl", "K9", "IVSB", "CC", "Crown"];

export default function Brands() {
  return (
    <div style={{ position: "relative" }}>
      <CuteDecor />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="k-badge">
          <span className="sticker" style={{ width: 24, height: 24, borderRadius: 10 }}>🧴</span>
          Marchi
        </div>

        <div style={{ marginTop: 12 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANDS.map((b) => (
            <div key={b} className="k-card" style={{ padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 900 }}>{b}</div>
                <div className="sticker" style={{ width: 40, height: 40 }}>🌸</div>
              </div>
              <div style={{ marginTop: 10, height: 10, borderRadius: 999, border: "1px solid rgba(0,0,0,.10)", background: "rgba(0,0,0,.04)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
