import { useEffect, useRef, useState } from "react";
import { Droplets, Scissors, Sparkles, ShieldCheck, PawPrint, Bone } from "lucide-react";
import DecorOverlay from "./DecorOverlay.jsx";

const items = [
  { Icon: Droplets, title: "Bagno", sub: "delicato", tone: "mint" },
  { Icon: Scissors, title: "Taglio", sub: "pulito", tone: "sky" },
  { Icon: Sparkles, title: "Finish", sub: "ordinato", tone: "blush" },
  { Icon: ShieldCheck, title: "Igiene", sub: "top", tone: "peach" },
  { Icon: PawPrint, title: "Zampe", sub: "cura", tone: "mint" },
  { Icon: Bone, title: "Coccole", sub: "calma", tone: "blush" },
];

export default function Studio() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.25 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <DecorOverlay />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className={`k-badge ${inView ? "fade-in" : ""}`}>
          <span className="sticker sticker-paw dog" style={{ width: 26, height: 26, borderRadius: 10 }} />
          Lorem ipsum
        </div>

        <div
          className={`studio-title ${inView ? "fade-in" : ""}`}
          style={{ marginTop: 12, fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em" }}
        >
          Lorem ipsum dolor
        </div>

        <div style={{ marginTop: 14 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(({ Icon, title, sub, tone }, i) => (
            <div
              key={title}
              className={`k-card-v2 studio-card tone-${tone} ${inView ? "in" : ""}`}
              style={{ padding: 16, animationDelay: `${i * 90}ms` }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div className="studio-icon">
                  <Icon size={20} />
                </div>
            
              </div>

              <div style={{ marginTop: 10, fontWeight: 900 }}>{title}</div>
              <div style={{ marginTop: 2, color: "var(--inkSoft)" }}>{sub}</div>

              <div className="studio-meter">
                <span />
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
