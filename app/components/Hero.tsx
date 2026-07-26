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
      className="relative min-h-[100svh] overflow-hidden bg-[#050308]"
    >
      {/* galaxy layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <GalaxyField />
      </div>

      {/* hero image — soft-masked so it blends into the galaxy */}
      <div className="hero-image-blend pointer-events-none absolute inset-y-0 right-0 z-[1] w-full lg:w-[62%]">
        <Image
          src="/hero.jpeg"
          alt="Linto Visual Creation — cinematic video editing workspace"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover object-[center_28%] opacity-95 lg:object-center"
        />
        {/* light color grade so image sits in the same night palette */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/20 mix-blend-multiply lg:to-black/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,3,8,0.35)_100%)]" />
      </div>

      {/* left readability veil — keeps galaxy visible behind type */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-full bg-gradient-to-r from-[#050308] via-[#050308]/80 to-transparent lg:w-[52%]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#050308] to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-4 py-24 sm:px-8 sm:py-28">
        <div className="w-full max-w-xl lg:max-w-lg xl:max-w-xl">
          <div className="hero-reveal mb-2.5 flex items-center gap-3 sm:mb-3">
            <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
              CREATIVE VISION. POWERFUL IMPACT.
            </span>
            <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-gold to-transparent" />
          </div>

          <h1 className="hero-reveal hero-reveal-delay-1 flex flex-col gap-[0.08em] font-display text-[clamp(3.25rem,12vw,5.75rem)] font-normal uppercase leading-none tracking-[0.02em]">
            <span className="text-white drop-shadow-[0_0_28px_rgba(255,255,255,0.18)]">
              LINTO
            </span>
            <span className="text-red drop-shadow-[0_0_24px_rgba(232,34,44,0.45)]">
              VISUAL
            </span>
            <span className="text-gold drop-shadow-[0_0_22px_rgba(212,162,60,0.35)]">
              CREATION
            </span>
          </h1>

          <ul className="hero-reveal hero-reveal-delay-2 mt-8 flex flex-col gap-3">
            {ROLES.map((r) => (
              <li
                key={r.label}
                className="flex items-center gap-3 font-body text-sm font-semibold tracking-wide text-white/90"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-red/50 bg-black/35 text-red backdrop-blur-sm">
                  <r.icon size={16} strokeWidth={1.75} />
                </span>
                {r.label}
              </li>
            ))}
          </ul>

          <p className="hero-reveal hero-reveal-delay-2 mt-8 max-w-md font-body text-base text-white/80">
            Crafting high-impact visual stories with{" "}
            <span className="text-gold">creativity</span> and{" "}
            <span className="text-red">AI</span>.
          </p>

          <div className="hero-reveal hero-reveal-delay-3 mt-9 flex flex-wrap gap-4">
            <Link
              onClick={() => changeNavigationId(2)}
              href="projects"
              className="group flex items-center gap-2 bg-red px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-white shadow-[0_0_28px_-6px_rgba(232,34,44,0.75)] transition-colors hover:bg-red-deep"
            >
              VIEW PROJECTS
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              onClick={() => changeNavigationId(3)}
              href="contact"
              className="group flex items-center gap-2 border border-gold/60 bg-black/30 px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-gold backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-black"
            >
              HIRE ME
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
