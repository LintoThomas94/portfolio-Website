const TOOLS = [
  { label: "Premiere Pro", icon: "/icons/tools/premiere.svg" },
  { label: "After Effects", icon: "/icons/tools/aftereffects.svg" },
  { label: "Photoshop", icon: "/icons/tools/photoshop.svg" },
  { label: "Illustrator", icon: "/icons/tools/illustrator.svg" },
  { label: "Blender", icon: "/icons/tools/blender.svg" },
  { label: "DaVinci Resolve", icon: "/icons/tools/davinci.svg" },
  { label: "Runway ML", icon: "/icons/tools/runway.svg" },
  { label: "Canva", icon: "/icons/tools/canva.svg" },
  { label: "Pika Labs", icon: "/icons/tools/pika.svg" },
  { label: "ElevenLabs", icon: "/icons/tools/elevenlabs.svg" },
  { label: "Descript", icon: "/icons/tools/descript.svg" },
  { label: "Veo 3", icon: "/icons/tools/veo.svg" },
  { label: "Swishy", icon: "/icons/tools/swishy.svg" },
  { label: "Adobe Firefly", icon: "/icons/tools/firefly.svg" },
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
              <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-transform hover:-translate-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.icon}
                  alt={t.label}
                  width={56}
                  height={56}
                  className="h-14 w-14 object-cover"
                />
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
