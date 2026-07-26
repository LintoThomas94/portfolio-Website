"use client";

import { Play } from "lucide-react";

const TAGS_ROW_1 = ["COMMERCIAL", "REAL ESTATE", "FASHION"];
const TAGS_ROW_2 = ["CORPORATE", "REELS", "MOTION GRAPHICS"];

const YOUTUBE_VIDEO_ID = "yXM9-S4pS6M";

export default function Showreel() {
  const youtubeEmbedUrl =
    `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}` +
    `?autoplay=1` +
    `&mute=1` +
    `&loop=1` +
    `&playlist=${YOUTUBE_VIDEO_ID}` +
    `&controls=0` +
    `&rel=0` +
    `&playsinline=1`;

  return (
    <section className="border-t border-line px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {/* LEFT CONTENT */}
        <div>
          {/* YEAR */}
          <span className="font-display text-3xl tracking-wide text-red">
            2026
          </span>

          {/* TITLE */}
          <h2 className="mt-1 font-display text-6xl tracking-wide text-white sm:text-7xl">
            SHOWREEL
          </h2>

          {/* GOLD LINE */}
          <span className="mt-4 block h-px w-24 bg-gradient-to-r from-gold to-transparent" />

          {/* TAGS */}
          <div className="mt-6 flex flex-col gap-1.5 font-body text-sm font-medium tracking-wide text-white/75">
            <p>{TAGS_ROW_1.join("  \u00A0|\u00A0  ")}</p>

            <p>{TAGS_ROW_2.join("  \u00A0|\u00A0  ")}</p>
          </div>

          {/* SHOWREEL LABEL */}
          <div className="group mt-8 flex items-center gap-3 font-body text-sm font-semibold tracking-wide text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-red text-red transition-colors group-hover:bg-red group-hover:text-white">
              <Play size={14} fill="currentColor" />
            </span>
            SHOWREEL
          </div>
        </div>

        {/* VIDEO CONTAINER */}
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-black">
          {/* YOUTUBE VIDEO */}
          <iframe
            className="absolute inset-0 h-full w-full"
            src={youtubeEmbedUrl}
            title="2026 Showreel"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
