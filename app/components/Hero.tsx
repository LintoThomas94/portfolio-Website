"use client";

import {
  Clapperboard,
  Wand2,
  PenTool,
  Cpu,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import { useNavigationContext } from "../context/useCurrentNavigation";
import Link from "next/link";
import GalaxyField from "./GalaxyField";

const ROLES = [
  { icon: Clapperboard, label: "VIDEO EDITOR" },
  { icon: Wand2, label: "MOTION GRAPHICS DESIGNER" },
  { icon: PenTool, label: "GRAPHIC DESIGNER" },
  { icon: Cpu, label: "AI CONTENT CREATOR" },
];

export default function Hero() {
  const { changeNavigationId } = useNavigationContext();
  return (
    <section
      id="home"
      className="relative w-full min-h-[72svh] overflow-hidden bg-[#050308] lg:min-h-[78svh]"
    >
      {/* galaxy — full section */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <GalaxyField />
      </div>

      {/* hero image — full-bleed right half */}
      <div className="hero-image-blend pointer-events-none absolute inset-0 z-[1] lg:left-[42%] lg:right-0 lg:w-auto">
        <Image
          src="/hero.jpeg"
          alt="Linto Visual Creation — cinematic video editing workspace"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-[center_28%] opacity-95 lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/25 mix-blend-multiply lg:to-black/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,3,8,0.4)_100%)]" />
      </div>

      {/* readability veil */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-full bg-gradient-to-r from-[#050308] via-[#050308]/85 to-transparent lg:w-[50%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-[#050308] to-transparent" />

      {/* full-width content row */}
      <div className="relative z-10 grid w-full min-h-[72svh] grid-cols-1 lg:min-h-[78svh] lg:grid-cols-2">
        <div className="flex w-full items-center px-4 py-14 sm:px-8 sm:py-16 lg:px-10 xl:px-16 2xl:px-24">
          <div className="w-full max-w-xl">
            <div className="hero-reveal mb-2 flex items-center gap-3">
              <span className="font-body text-[10px] font-semibold tracking-[0.28em] text-red sm:text-xs">
                CREATIVE VISION. POWERFUL IMPACT.
              </span>
              <span className="h-px flex-1 max-w-14 bg-gradient-to-r from-gold to-transparent" />
            </div>

            <h1 className="hero-reveal hero-reveal-delay-1 flex flex-col gap-[0.06em] font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-normal uppercase leading-none tracking-[0.02em]">
              <span className="text-white drop-shadow-[0_0_22px_rgba(255,255,255,0.16)]">
                LINTO
              </span>
              <span className="text-red drop-shadow-[0_0_20px_rgba(232,34,44,0.4)]">
                VISUAL
              </span>
              <span className="text-gold drop-shadow-[0_0_18px_rgba(212,162,60,0.3)]">
                CREATION
              </span>
            </h1>

            <ul className="hero-reveal hero-reveal-delay-2 mt-5 flex flex-col gap-2 sm:mt-6 sm:gap-2.5">
              {ROLES.map((r) => (
                <li
                  key={r.label}
                  className="flex items-center gap-2.5 font-body text-xs font-semibold tracking-wide text-white/90 sm:text-sm"
                >
                  <span className="flex h-7 w-7 items-center justify-center border border-red/50 bg-black/35 text-red backdrop-blur-sm sm:h-8 sm:w-8">
                    <r.icon size={15} strokeWidth={1.75} />
                  </span>
                  {r.label}
                </li>
              ))}
            </ul>

            <p className="hero-reveal hero-reveal-delay-2 mt-5 max-w-md font-body text-sm text-white/80 sm:mt-6 sm:text-[0.95rem]">
              Crafting high-impact visual stories with{" "}
              <span className="text-gold">creativity</span> and{" "}
              <span className="text-red">AI</span>.
            </p>

            <div className="hero-reveal hero-reveal-delay-3 mt-6 flex flex-wrap gap-3 sm:mt-7 sm:gap-4">
              <Link
                onClick={() => changeNavigationId(2)}
                href="projects"
                className="group flex items-center gap-2 bg-red px-5 py-2.5 font-body text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_-6px_rgba(232,34,44,0.75)] transition-colors hover:bg-red-deep sm:px-6 sm:py-3 sm:text-sm"
              >
                VIEW PROJECTS
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1 sm:size-4"
                />
              </Link>
              <Link
                onClick={() => changeNavigationId(3)}
                href="contact"
                className="group flex items-center gap-2 border border-gold/60 bg-black/30 px-5 py-2.5 font-body text-xs font-semibold tracking-wide text-gold backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-black sm:px-6 sm:py-3 sm:text-sm"
              >
                HIRE ME
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1 sm:size-4"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* right column reserves half-width for the image */}
        <div className="hidden min-h-[78svh] lg:block" aria-hidden />
      </div>
    </section>
  );
}
