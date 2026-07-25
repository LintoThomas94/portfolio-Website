"use client";

import { Play } from "lucide-react";

const TAGS_ROW_1 = ["COMMERCIAL", "REAL ESTATE", "FASHION"];
const TAGS_ROW_2 = ["CORPORATE", "REELS", "MOTION GRAPHICS"];

export default function Showreel() {
  return (
    <section className="border-t border-line px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="font-display text-3xl tracking-wide text-red">
            2026
          </span>
          <h2 className="mt-1 font-display text-6xl tracking-wide text-white sm:text-7xl">
            SHOWREEL
          </h2>
          <span className="mt-4 block h-px w-24 bg-gradient-to-r from-gold to-transparent" />

          <div className="mt-6 flex flex-col gap-1.5 font-body text-sm font-medium tracking-wide text-white/75">
            <p>
              {TAGS_ROW_1.join("  \u00A0|\u00A0  ")}
            </p>
            <p>
              {TAGS_ROW_2.join("  \u00A0|\u00A0  ")}
            </p>
          </div>

          <button className="group mt-8 flex items-center gap-3 font-body text-sm font-semibold tracking-wide text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-red text-red transition-colors group-hover:bg-red group-hover:text-white">
              <Play size={14} fill="currentColor" />
            </span>
            PLAY SHOWREEL
          </button>
        </div>

        {/* dummy showreel thumbnail — CSS/SVG placeholder, swap for a real still or <video poster> */}
        <button
          type="button"
          aria-label="Play showreel"
          className="group relative aspect-video w-full overflow-hidden rounded-lg border border-line"
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,#1a0505_0%,#050303_45%,#1a0505_100%)]" />

          {/* vertical light streaks */}
          {[8, 22, 78, 92].map((left, i) => (
            <span
              key={left}
              className="absolute top-0 h-full w-[3px] bg-gradient-to-b from-transparent via-red/70 to-transparent opacity-70"
              style={{ left: `${left}%`, filter: "blur(1px)" }}
            />
          ))}
          <span
            className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-3xl"
            aria-hidden
          />

          {/* silhouette figure */}
          <svg
            viewBox="0 0 200 200"
            className="absolute bottom-0 left-1/2 h-[70%] -translate-x-1/2 opacity-90"
            aria-hidden
          >
            <ellipse cx="100" cy="185" rx="26" ry="6" fill="#000" opacity="0.5" />
            <path
              d="M100 60c9 0 16 8 16 18s-7 18-16 18-16-8-16-18 7-18 16-18z"
              fill="#0a0a0a"
            />
            <path
              d="M78 100c0-9 10-16 22-16s22 7 22 16v55c0 6-5 10-10 10H88c-5 0-10-4-10-10v-55z"
              fill="#0a0a0a"
            />
          </svg>

          <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40" />

          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-black/40 backdrop-blur transition-transform group-hover:scale-110 group-hover:border-red">
            <Play size={22} className="ml-1 text-white" fill="currentColor" />
          </span>

          <span className="absolute bottom-3 right-4 font-body text-[11px] tracking-widest text-white/60">
            02:14
          </span>
        </button>
      </div>
    </section>
  );
}
