"use client";

import {
  Clapperboard,
  Wand2,
  PenTool,
  Cpu,
  ArrowRight,
  Play,
} from "lucide-react";
import { useNavigationContext } from "../context/useCurrentNavigation";
import Link from "next/link";

const ROLES = [
  { icon: Clapperboard, label: "VIDEO EDITOR" },
  { icon: Wand2, label: "MOTION GRAPHICS DESIGNER" },
  { icon: PenTool, label: "GRAPHIC DESIGNER" },
  { icon: Cpu, label: "AI CONTENT CREATOR" },
];

export default function Hero() {
  const { currentLocationId, changeNavigationId } = useNavigationContext();
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 py-16 sm:px-8 sm:py-20"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,162,60,0.08),transparent_55%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        {/* ── LEFT COLUMN (kept almost identical) ── */}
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
            <Link
              onClick={() => changeNavigationId(2)}
              href="projects"
              className="group flex items-center gap-2 bg-red px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep"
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
              className="group flex items-center gap-2 border border-gold/60 px-7 py-3.5 font-body text-sm font-semibold tracking-wide text-gold transition-colors hover:border-gold hover:bg-gold hover:text-black"
            >
              HIRE ME
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* ── RIGHT COLUMN – Creative Video Editor Visual ── */}
        <div className="relative">
          {/* strong red glow behind the composition */}
          <div className="pointer-events-none absolute -inset-16 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.28),transparent_70%)]" />
          </div>

          {/* main glass card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-[0_0_80px_-20px_rgba(232,34,44,0.45)] backdrop-blur-sm">
            {/* top bar – fake software chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-red/80" />
              <div className="h-2.5 w-2.5 rounded-full bg-gold/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
              <span className="ml-3 font-body text-[11px] tracking-widest text-white/40">
                LINTO • SEQUENCE 01
              </span>
            </div>

            {/* content area */}
            <div className="relative aspect-[16/11] p-6 sm:p-8">
              {/* abstract layered frames */}
              <div className="absolute left-8 top-8 h-28 w-44 rotate-[-6deg] rounded-lg border border-red/40 bg-gradient-to-br from-red/20 to-transparent opacity-80" />
              <div className="absolute left-16 top-14 h-32 w-52 rotate-[3deg] rounded-lg border border-gold/30 bg-gradient-to-br from-gold/15 to-transparent opacity-70" />
              <div className="absolute left-24 top-10 h-36 w-56 rounded-lg border border-white/15 bg-black/60 shadow-2xl">
                {/* fake video preview */}
                <div className="flex h-full items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-red/20 text-red backdrop-blur-md">
                    <Play size={22} fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* neon text on the right */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-right">
                <p className="font-display text-3xl leading-tight tracking-wide text-red drop-shadow-[0_0_18px_rgba(232,34,44,0.7)] sm:text-4xl">
                  Create
                </p>
                <p className="font-display text-3xl leading-tight tracking-wide text-gold drop-shadow-[0_0_18px_rgba(212,162,60,0.6)] sm:text-4xl">
                  Edit
                </p>
                <p className="font-display text-3xl leading-tight tracking-wide text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.4)] sm:text-4xl">
                  Inspire
                </p>
              </div>

              {/* bottom timeline */}
              <div className="absolute bottom-6 left-6 right-6">
                {/* waveform / timeline bars */}
                <div className="mb-3 flex h-8 items-end gap-[3px]">
                  {Array.from({ length: 42 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-sm bg-gradient-to-t from-red/80 to-red/20"
                      style={{
                        height: `${18 + Math.sin(i * 0.55) * 14 + (i % 5) * 3}px`,
                        opacity: 0.55 + (i % 7) * 0.06,
                      }}
                    />
                  ))}
                </div>

                {/* progress bar */}
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-red to-gold" />
                </div>

                <div className="mt-2 flex justify-between font-body text-[10px] tracking-widest text-white/40">
                  <span>00:12:48</span>
                  <span>COLOR • FX • AI</span>
                  <span>01:24:00</span>
                </div>
              </div>
            </div>
          </div>

          {/* floating tool badges */}
          <div className="absolute -bottom-5 left-6 flex gap-2">
            {["Pr", "Ae", "AI"].map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-white/15 bg-black/70 px-3 py-1 font-body text-xs font-semibold tracking-wider text-white/80 backdrop-blur-md"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
