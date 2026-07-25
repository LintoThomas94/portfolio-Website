import {
  Clapperboard,
  Sparkles,
  Cpu,
  PenTool,
  Smartphone,
  Megaphone,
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
    icon: Smartphone,
    title: "CONTENT CREATION",
    desc: "Engaging content for social media that gets results.",
  },
  {
    icon: Megaphone,
    title: "ADS & COMMERCIALS",
    desc: "High-converting ads that drive brands forward.",
  },
];

export default function Services() {
  return (
    <section id="about" className="border-t border-line px-4 py-20 sm:px-8 sm:py-28">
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
              className="group border border-line bg-panel/60 p-6 text-center transition-colors hover:border-red/60"
            >
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-red/50 text-red transition-colors group-hover:bg-red group-hover:text-white">
                <s.icon size={24} strokeWidth={1.5} />
              </span>
              <h3 className="font-body text-sm font-bold tracking-wide text-white">
                {s.title}
              </h3>
              <p className="mt-3 font-body text-xs leading-relaxed text-gray">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
