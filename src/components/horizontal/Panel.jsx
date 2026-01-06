export default function Panel({ id, children, className = "" }) {
  return (
    <section
      id={id}
      data-panel={id}
      className={[
        "w-screen h-full flex-none snap-start",
        "flex items-center",
        className,
      ].join(" ")}
      style={{ scrollSnapAlign: "start" }}
    >
      <div className="container-page w-full">{children}</div>
    </section>
  );
}
