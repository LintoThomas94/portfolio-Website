const TOOLS = [
  { name: "Pr", label: "Premiere Pro", bg: "#00005B", fg: "#9999FF" },
  { name: "Ae", label: "After Effects", bg: "#00005B", fg: "#B7A6FF" },
  { name: "Ps", label: "Photoshop", bg: "#001E36", fg: "#31A8FF" },
  { name: "Ai", label: "Illustrator", bg: "#330000", fg: "#FF9A00" },
  { name: "Bl", label: "Blender", bg: "#12100E", fg: "#F5792A" },
  { name: "DR", label: "DaVinci Resolve", bg: "#101010", fg: "#F5F5F5" },
  { name: "R", label: "Runway ML", bg: "#0E0E0E", fg: "#F5F5F5" },
  { name: "Cv", label: "Canva", bg: "#00C4CC", fg: "#0A0A0A" },
  { name: "Pk", label: "Pika Labs", bg: "#111111", fg: "#F5F5F5" },
  { name: "11", label: "Eleven Labs", bg: "#0A0A0A", fg: "#F5F5F5" },
  { name: "De", label: "Descript", bg: "#1746D9", fg: "#F5F5F5" },
  { name: "V3", label: "Veo3", bg: "#0A0A0A", fg: "#F5F5F5" },
  { name: "Sw", label: "Swishi", bg: "#0A0A0A", fg: "#F5F5F5" },
  { name: "Fi", label: "Adobe Firefly", bg: "#E1442A", fg: "#F5F5F5" },
];

export default function Tools() {
  return (
    <section className="border-t border-line bg-panel px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl text-center">
        <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
          TOOLS I USE
        </span>
        <h2 className="mt-2 font-display text-4xl tracking-wide sm:text-5xl">
          SOFTWARE &amp; AI TOOLS
        </h2>
        <span className="mx-auto mt-4 block h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <div className="mt-14 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-5 lg:grid-cols-7">
          {TOOLS.map((t) => (
            <div key={t.label} className="flex flex-col items-center gap-3">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-xl font-display text-lg tracking-wide shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-transform hover:-translate-y-1"
                style={{ background: t.bg, color: t.fg }}
              >
                {t.name}
              </span>
              <span className="font-body text-[11px] tracking-wide text-gray">
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
