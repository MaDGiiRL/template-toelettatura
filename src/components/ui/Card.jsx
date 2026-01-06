export default function Card({ className = "", ...props }) {
  return (
    <div
      className={[
        "rounded-3xl bg-white/60 backdrop-blur border border-black/10",
        "shadow-[0_18px_60px_rgba(0,0,0,0.08)]",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
