import Image from "next/image";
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

        {/* right column — full photo visible, soft vignette instead of a hard-cropping mask */}
        <div className="relative">
          {/* ambient glow behind the photo */}
          <div className="pointer-events-none absolute -inset-10 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.25),transparent_65%)]" />
          </div>

          <div className="relative mx-auto aspect-[16/11] w-full">
            <Image
              src="/editor_photo.jpeg"
              alt="Editor working on a color-graded cut in a red-lit studio"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-contain"
            />

            {/* soft vignette — darkens edges without cropping or fading out any pixels */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 68%, rgba(6,5,5,0.85) 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
