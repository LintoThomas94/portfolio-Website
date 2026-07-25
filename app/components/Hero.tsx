import { Clapperboard, Wand2, PenTool, Cpu, ArrowRight } from "lucide-react";

const ROLES = [
  { icon: Clapperboard, label: "VIDEO EDITOR" },
  { icon: Wand2, label: "MOTION GRAPHICS DESIGNER" },
  { icon: PenTool, label: "GRAPHIC DESIGNER" },
  { icon: Cpu, label: "AI CONTENT CREATOR" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,162,60,0.08),transparent_55%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        {/* left column */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
              CREATIVE VISION. POWERFUL IMPACT.
            </span>
            <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-gold to-transparent" />
          </div>

          <h1 className="font-display text-[15vw] leading-[0.88] tracking-wide sm:text-[6.2vw] lg:text-[5vw]">
            <span className="block text-white">LINTO</span>
            <span className="block text-red">VISUAL</span>
            <span className="block text-gold">CREATION</span>
          </h1>

          <ul className="mt-8 flex flex-col gap-3">
            {ROLES.map((r) => (
              <li
                key={r.label}
                className="flex items-center gap-3 font-body text-sm font-semibold tracking-wide text-white/90"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-red/50 text-red">
                  <r.icon size={16} strokeWidth={1.75} />
                </span>
                {r.label}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-md font-body text-base text-white/80">
            Crafting high-impact visual stories with{" "}
            <span className="text-gold">creativity</span> and{" "}
            <span className="text-red">AI</span>.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 bg-red px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep"
            >
              VIEW PROJECTS
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="group flex items-center gap-2 border border-gold/60 px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-gold transition-colors hover:border-gold hover:bg-gold hover:text-black"
            >
              HIRE ME
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* right column — CSS-built editing-suite mockup */}
        <div className="relative">
          <span className="pointer-events-none absolute -top-6 right-2 z-10 hidden -rotate-3 font-script text-3xl leading-tight text-red/90 sm:block sm:text-4xl">
            Create
            <br />
            Edit
            <br />
            Inspire
          </span>

          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl rounded-lg border border-line bg-panel p-3 shadow-[0_0_80px_-20px_rgba(232,34,44,0.35)]">
            {/* screen */}
            <div className="relative h-[68%] overflow-hidden rounded border border-line bg-black">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(232,34,44,0.35),transparent_60%)]" />
              <div className="absolute inset-0 flex items-end justify-center">
                <div className="mb-4 h-2/3 w-10 rounded-t-full bg-gradient-to-t from-black via-black/80 to-transparent" />
              </div>
              <div className="absolute left-3 top-3 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red" />
                <span className="h-2 w-2 rounded-full bg-gold" />
                <span className="h-2 w-2 rounded-full bg-white/40" />
              </div>
              <span className="absolute right-3 top-3 font-body text-[9px] tracking-widest text-white/40">
                PREMIERE PRO
              </span>
            </div>

            {/* timeline / tracks */}
            <div className="mt-2 flex h-[22%] flex-col justify-center gap-1.5 rounded border border-line bg-black px-3">
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-1">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2.5 flex-1 rounded-[1px] ${
                        (i + row) % 5 === 0
                          ? "bg-gold/70"
                          : (i + row) % 3 === 0
                          ? "bg-red/60"
                          : "bg-panel-2"
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* speaker accents */}
          <span className="absolute -left-3 top-1/4 hidden h-24 w-6 rounded-sm border border-line bg-panel sm:block" />
          <span className="absolute -right-3 top-1/4 hidden h-24 w-6 rounded-sm border border-line bg-panel sm:block" />
        </div>
      </div>
    </section>
  );
}
