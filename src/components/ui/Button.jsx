export default function Button({
  as: Comp = "button",
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium " +
    "transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-black/10";

  const v = {
    primary: "bg-white/70 backdrop-blur border border-black/10 hover:bg-white/90 shadow-sm",
    soft: "bg-black/5 border border-black/10 hover:bg-black/10",
  };

  return <Comp className={[base, v[variant], className].join(" ")} {...props} />;
}
