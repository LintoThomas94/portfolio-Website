import {
  Clapperboard,
  Sparkles,
  Cpu,
  PenTool,
  Smartphone,
  CameraIcon,
} from "lucide-react";

const SERVICES = [
  {
    icon: Clapperboard,
    title: "VIDEO EDITING",
    desc: "Cinematic edits that tell powerful stories with emotion.",
  },
  {
    icon: Sparkles,
    title: "MOTION GRAPHICS",
    desc: "Stunning motion graphics that bring ideas to life.",
  },
  {
    icon: Cpu,
    title: "AI VIDEO EDITING",
    desc: "AI integrated workflow for faster, smarter and high-quality content.",
  },
  {
    icon: PenTool,
    title: "GRAPHIC DESIGN",
    desc: "Creating visual identities that build strong brands.",
  },
  {
    icon: CameraIcon,
    title: "VIDEO GRAPHY and PHOTOGRAPHY",
    desc: "Capturing stunning visuals that tell compelling stories.",
  },
  {
    icon: Smartphone,
    title: "CONTENT CREATION",
    desc: "Engaging content for social media that gets results.",
  },
];

export default function Services() {
  return (
    <section
      id="about"
      className="border-t border-line px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
            WHAT I DO
          </span>
          <h2 className="mt-2 font-display text-4xl tracking-wide sm:text-5xl">
            CREATIVE SERVICES
          </h2>
          <span className="mx-auto mt-4 block h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden border border-line bg-panel/60 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-red/60 hover:shadow-[0_18px_40px_-15px_rgba(232,34,44,0.45)]"
            >
              {/* glow that fades in behind the card on hover */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(232,34,44,0.16),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-red/50 text-red transition-all duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-red group-hover:text-white group-hover:shadow-[0_0_20px_rgba(232,34,44,0.5)]">
                <s.icon size={24} strokeWidth={1.5} />
              </span>

              <h3 className="font-body text-sm font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-gold">
                {s.title}
              </h3>

              <p className="mt-3 font-body text-xs leading-relaxed text-gray transition-colors duration-300 group-hover:text-white/70">
                {s.desc}
              </p>

              {/* accent line that draws in from the left on hover */}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-red via-gold to-red transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
