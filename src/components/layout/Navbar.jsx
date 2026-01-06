const items = [
  { id: "home", label: "Home" },
  { id: "studio", label: "Studio" },
  { id: "about", label: "About" },
  { id: "brands", label: "Marchi" },
  { id: "team", label: "Team" },
  { id: "gallery", label: "Gallery" },
  { id: "products", label: "Prodotti" },
  { id: "contact", label: "Contatti" },
];


export default function Navbar({ scrollerRef }) {
const go = (id) => {
  const scroller = scrollerRef.current;
  const panel = document.querySelector(`section[data-panel="${id}"]`);
  if (!scroller || !panel) return;

  const target = panel.offsetLeft;
  const start = scroller.scrollLeft;

  const duration = 420;
  const t0 = performance.now();
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const step = (t) => {
    const p = Math.min(1, (t - t0) / duration);
    const eased = easeOutCubic(p);
    scroller.scrollLeft = start + (target - start) * eased;
    if (p < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};


  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 999 }}>
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid rgba(0,0,0,.10)",
          background: "rgba(255,255,255,.45)",
          backdropFilter: "blur(14px)",
        }}
      >
        <div
          className="container-page"
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button onClick={() => go("home")} style={{ fontWeight: 600, letterSpacing: "-0.02em" }}>
            Grooming Studio
          </button>

          <nav className="hidden md:flex" style={{ gap: 6 }}>
            {items.map((x) => (
              <button
                key={x.id}
                onClick={() => go(x.id)}
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  color: "rgba(0,0,0,.70)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {x.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => go("contact")}
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid rgba(0,0,0,.10)",
              background: "rgba(255,255,255,.70)",
              fontWeight: 600,
            }}
          >
            Prenota
          </button>
        </div>
      </div>
    </header>
  );
}
