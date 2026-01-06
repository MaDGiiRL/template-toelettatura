import SleepingPetsBox from "../hero/SleepingPetsBox.jsx";
import { Droplets, Scissors, Heart } from "lucide-react";

export default function Hero() {
  return (
    
    <div style={{ position: "relative" }}>
      <div style={{ position: "relative", zIndex: 1 }} className="grid lg:grid-cols-2 gap-8 items-center">
        
        <div>
          <div className="k-badge">
            <span className="sticker sticker-paw dog" style={{ width: 26, height: 26, borderRadius: 10 }} />
            Lorem ipsum
          </div>

          <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: "-0.05em", lineHeight: 1.02, marginTop: 14 }}>
            Lorem ipsum dolor
            <span style={{ display: "block", color: "rgba(0,0,0,.55)" }}>sit amet consectetur.</span>
          </h1>

          <p style={{ marginTop: 10, color: "rgba(0,0,0,.62)", maxWidth: 440 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="k-btn" onClick={() => document.querySelector('section[data-panel="contact"]')?.scrollIntoView()}>
              Lorem
            </button>
            <button className="k-btn soft" onClick={() => document.querySelector('section[data-panel="gallery"]')?.scrollIntoView()}>
              Ipsum
            </button>
          </div>

          <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <span className="k-badge">
              <Droplets size={14} className="lucide-soft" /> Lorem
            </span>
            <span className="k-badge">
              <Scissors size={14} className="lucide-soft" /> Ipsum
            </span>
            <span className="k-badge">
              <Heart size={14} className="lucide-soft" /> Dolor
            </span>
          </div>
        </div>

        {/* Card con SVG kawaii */}
        <div className="k-card" style={{ padding: 14, position: "relative" }}>
          <SleepingPetsBox />
        </div>
      </div>
    </div>
  );
}
