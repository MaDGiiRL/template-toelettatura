export default function CuteDecor() {
  return (
    <div className="bubbles" aria-hidden="true">
      <div className="bubble" style={{ width: 120, height: 120, top: "12%", left: "6%", animationDuration: "12s" }} />
      <div className="bubble" style={{ width: 70, height: 70, top: "22%", left: "76%", animationDuration: "10s" }} />
      <div className="bubble" style={{ width: 92, height: 92, top: "62%", left: "82%", animationDuration: "13s" }} />
      <div className="bubble" style={{ width: 56, height: 56, top: "74%", left: "12%", animationDuration: "11s" }} />
      <div className="bubble" style={{ width: 150, height: 150, top: "44%", left: "44%", animationDuration: "15s", opacity: 0.55 }} />
    </div>
  );
}
