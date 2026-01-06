import { PawPrint, Bone, Sparkles, Heart, Star } from "lucide-react";

const floats = [
  // TOP LEFT
  { Icon: Sparkles, size: 32, top: "6%", left: "6%", dur: "18s", o: 0.35 },
  { Icon: PawPrint, size: 24, top: "14%", left: "14%", dur: "22s", o: 0.25 },
  { Icon: Heart, size: 20, top: "22%", left: "8%", dur: "26s", o: 0.18 },

  // TOP RIGHT
  { Icon: PawPrint, size: 36, top: "10%", right: "12%", dur: "20s", o: 0.32 },
  { Icon: Star, size: 22, top: "18%", right: "22%", dur: "28s", o: 0.2 },
  { Icon: Sparkles, size: 28, top: "6%", right: "36%", dur: "24s", o: 0.26 },

  // MID LEFT
  { Icon: Bone, size: 34, top: "38%", left: "6%", dur: "30s", o: 0.22 },
  { Icon: Sparkles, size: 22, top: "46%", left: "18%", dur: "22s", o: 0.2 },
  { Icon: PawPrint, size: 18, top: "54%", left: "8%", dur: "26s", o: 0.16 },

  // MID RIGHT
  { Icon: Bone, size: 40, top: "34%", right: "8%", dur: "32s", o: 0.28 },
  { Icon: Heart, size: 22, top: "44%", right: "22%", dur: "24s", o: 0.18 },
  { Icon: Star, size: 26, top: "52%", right: "12%", dur: "29s", o: 0.22 },

  // CENTER
  { Icon: Sparkles, size: 18, top: "28%", left: "46%", dur: "26s", o: 0.16 },
  { Icon: PawPrint, size: 22, top: "46%", left: "52%", dur: "32s", o: 0.18 },
  { Icon: Heart, size: 16, top: "56%", left: "48%", dur: "36s", o: 0.14 },

  // BOTTOM LEFT
  { Icon: Bone, size: 28, bottom: "18%", left: "10%", dur: "30s", o: 0.26 },
  { Icon: PawPrint, size: 22, bottom: "10%", left: "24%", dur: "22s", o: 0.2 },
  { Icon: Star, size: 18, bottom: "6%", left: "8%", dur: "28s", o: 0.16 },

  // BOTTOM RIGHT
  { Icon: Sparkles, size: 30, bottom: "12%", right: "14%", dur: "26s", o: 0.28 },
  { Icon: PawPrint, size: 22, bottom: "22%", right: "26%", dur: "34s", o: 0.18 },
  { Icon: Bone, size: 26, bottom: "8%", right: "6%", dur: "30s", o: 0.24 },
];

export default function DecorOverlay() {
  return (
    <div className="decor-layer paw-micro" aria-hidden="true">
      {floats.map(({ Icon, size, dur, o, ...pos }, i) => (
        <div
          key={i}
          className="decor-float"
          style={{
            ...pos,
            opacity: o,
            animationDuration: dur,
            animationDelay: `${i * 0.4}s`,
            filter: `blur(${size > 30 ? 0.3 : 0.6}px)`,
          }}
        >
          <Icon size={size} className="lucide-soft" />
        </div>
      ))}
    </div>
  );
}
