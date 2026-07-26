"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Play,
  Clock,
  Users,
  Film,
  Clapperboard,
  ArrowLeft,
  ArrowRight,
  X,
  ExternalLink,
} from "lucide-react";

const STATS = [
  { icon: Film, value: "25+", label: "PROJECTS COMPLETED" },
  { icon: Clock, value: "300+", label: "HOURS OF EDITING" },
  { icon: Users, value: "100%", label: "CLIENT SATISFACTION" },
];

const FILTERS = [
  "ALL",
  "VIDEO EDITING",
  "MOTION GRAPHICS",
  "GRAPHIC DESIGN",
  // "VIDEOGRAPHY",
];

// ─────────────────────────────────────────────
// Video source for isVideo cards — plays inline on click.
// Swap this one link and every video card updates.
// ─────────────────────────────────────────────
const VIDEO_URL = "https://youtu.be/yXM9-S4pS6M";

function getYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1];
      }
    }
    return null;
  } catch {
    return null;
  }
}

const VIDEO_ID = getYouTubeId(VIDEO_URL);

// ─────────────────────────────────────────────
// Drive link for image (isVideo: false) cards —
// clicking the image opens this in a new tab.
// Give each project its own `driveLink` instead
// if they should point to different Drive files.
// ─────────────────────────────────────────────
const DRIVE_URL =
  "https://drive.google.com/file/d/1FSbwkmtISpSRMcI9Zo7EYYx_QUuKhAaz/view?usp=sharing";

// isVideo: true  → thumbnail plays the YouTube video inline on click
// isVideo: false → thumbnail opens driveLink in a new tab on click
const PROJECTS = [
  {
    id: 2,
    isVideo: true,
    title: "REAL ESTATE PROMO",
    category: "VIDEOGRAPHY",
    duration: "00:59",
    description:
      "Shot and edited a property showcase video to highlight elegance, space and fine details.",
    image: "/projects/realestate.jpg",
  },
  {
    id: 3,
    isVideo: true,
    title: "RUBAS PERFUME – PRODUCT FILM",
    category: "VIDEOGRAPHY",
    duration: "00:45",
    description:
      "A product film crafted to create a premium feel and connect with the target audience.",
    image: "/projects/perfume.jpg",
  },
  {
    id: 4,
    isVideo: true,
    title: "HIDE OUT CAFE PROMO",
    category: "VIDEO EDITING",
    duration: "00:38",
    description:
      "Energetic promo video showing the vibe, food and ambience of the cafe.",
    image: "/projects/cafe.jpg",
  },
  {
    id: 5,
    isVideo: true,
    title: "AI AUTOMATION EXPLAINER",
    category: "MOTION GRAPHICS",
    duration: "00:50",
    description:
      "Motion graphics explainer video that simplifies a complex topic in a visual way.",
    image: "/projects/ai.jpg",
  },
  {
    id: 6,
    isVideo: false,
    driveLink: DRIVE_URL,
    title: "TRAVEL FILM – MUNNAR",
    category: "VIDEOGRAPHY",
    description:
      "A travel film capturing the beauty of Munnar – nature, people and moments.",
    image: "/projects/munnar.jpg",
  },
  {
    id: 7,
    isVideo: true,
    title: "WATCH ADVERTISEMENT",
    category: "VIDEO EDITING",
    duration: "00:30",
    description:
      "Sleek and stylish ad edit with a focus on product highlights and brand value.",
    image: "/projects/watch.jpg",
  },
  {
    id: 8,
    isVideo: false,
    driveLink: DRIVE_URL,
    title: "SOCIAL MEDIA POST DESIGNS",
    category: "GRAPHIC DESIGN",
    description:
      "Creative social media designs for different brands and campaigns.",
    image: "/projects/social.jpg",
  },
  {
    id: 9,
    isVideo: false,
    driveLink: DRIVE_URL,
    title: "BRAND IDENTITY – CONSULT'END",
    category: "GRAPHIC DESIGN",
    description:
      "Complete brand identity design including logo, stationery and brand guidelines.",
    image: "/projects/brand.jpg",
  },
];

const PAGE_SIZE = 6;

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  // Tracks which single video card currently has its video playing.
  // Only one card plays at a time — starting another pauses the previous.
  const [playingId, setPlayingId] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PAGE_SIZE),
  );
  const safePage = Math.min(page, totalPages);

  const visibleProjects = filteredProjects.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function handleFilterChange(filter: string) {
    setActiveFilter(filter);
    setPage(1);
    setPlayingId(null);
  }

  function goToPage(next: number) {
    const clamped = Math.min(Math.max(next, 1), totalPages);
    setPage(clamped);
    setPlayingId(null);
    document
      .getElementById("project-grid-top")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      {/* ═══════════════════════════════════════
          HERO – SELECTED PROJECTS
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-32">
        {/* ambient glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.12),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,162,60,0.06),transparent_55%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.1fr] lg:gap-8">
          {/* Left content */}
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
                MY WORK
              </span>
              <span className="h-px w-12 bg-gradient-to-r from-gold to-transparent" />
            </div>

            <h1 className="font-display text-5xl leading-[0.9] tracking-wide sm:text-6xl lg:text-[4.8rem]">
              <span className="block text-white">SELECTED</span>
              <span className="block text-red">PROJECTS.</span>
            </h1>

            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-white/70">
              A showcase of my recent work in video editing, motion graphics,
              graphic design and videography.
            </p>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-8 sm:gap-10">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <stat.icon className="text-red" size={18} strokeWidth={1.6} />
                  <div>
                    <p className="font-display text-2xl tracking-wide text-white">
                      {stat.value}
                    </p>
                    <p className="font-body text-[11px] tracking-wider text-white/50">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right photo – larger & better framed like the desired image */}
          <div className="relative">
            <div className="pointer-events-none absolute -inset-12 -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.25),transparent_68%)]" />
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden sm:aspect-[4/5] lg:aspect-[3/4]">
              <Image
                src="/linto-steps.jpeg"
                alt="Linto Thomas"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[center_top]"
              />
              {/* softer vignette that keeps subject bright */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 95% 90% at 50% 40%, transparent 48%, rgba(6,5,5,0.6) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FILTER TABS + PROJECT GRID
      ═══════════════════════════════════════ */}
      <section className="px-4 pb-24 sm:px-8">
        <div id="project-grid-top" className="mx-auto max-w-7xl scroll-mt-28">
          {/* Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-5 py-2.5 font-body text-xs font-semibold tracking-wider transition-all ${
                  activeFilter === filter
                    ? "border-red bg-red/10 text-red"
                    : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Project cards */}
          {visibleProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => {
                const hasVideo = project.isVideo && !!VIDEO_ID;
                const isPlaying = hasVideo && playingId === project.id;

                return (
                  <article
                    key={project.id}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-all hover:border-red/40 hover:bg-white/[0.05]"
                  >
                    {/* Thumbnail / inline video */}
                    <div className="relative aspect-video overflow-hidden bg-black">
                      {isPlaying ? (
                        <>
                          <iframe
                            key={project.id}
                            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&controls=0&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&playsinline=1`}
                            title={project.title}
                            allow="autoplay; encrypted-media; picture-in-picture"
                            className="absolute inset-0 h-full w-full"
                            frameBorder={0}
                          />
                          {/* Close button — unmounting the iframe stops playback */}
                          <button
                            type="button"
                            onClick={() => setPlayingId(null)}
                            aria-label="Close video"
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white/90 backdrop-blur-sm transition-colors hover:border-red/50 hover:text-red"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : hasVideo ? (
                        <button
                          type="button"
                          onClick={() => setPlayingId(project.id)}
                          aria-label={`Play ${project.title}`}
                          className="absolute inset-0 block w-full"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                              <Play size={18} fill="currentColor" />
                            </span>
                          </div>
                          {project.duration && (
                            <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 font-body text-[11px] tracking-wider text-white/90">
                              {project.duration}
                            </span>
                          )}
                        </button>
                      ) : (
                        <a
                          href={project.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} on Google Drive`}
                          className="absolute inset-0 block"
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
                            <span className="flex items-center gap-1.5 rounded-full border border-white/30 bg-black/50 px-4 py-2 font-body text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
                              <ExternalLink size={13} />
                              VIEW ON DRIVE
                            </span>
                          </div>
                        </a>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="mb-1.5 font-body text-[11px] font-semibold tracking-wider text-red">
                        {project.category}
                      </p>
                      <h3 className="font-body text-base font-semibold tracking-wide text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-body text-sm leading-relaxed text-white/60">
                        {project.description}
                      </p>
                      {hasVideo ? (
                        <span className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-semibold tracking-wide text-gold">
                          <Play size={13} fill="currentColor" />
                          WATCH INLINE
                        </span>
                      ) : (
                        <a
                          href={project.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-semibold tracking-wide text-gold transition-colors hover:text-white"
                        >
                          <ExternalLink size={13} />
                          VIEW ON DRIVE
                          <span className="transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] py-20 text-center">
              <p className="font-body text-sm tracking-wider text-white/50">
                NO PROJECTS IN THIS CATEGORY YET.
              </p>
            </div>
          )}

          {/* Pagination — reuses the eyebrow/divider motif from the hero */}
          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-red/40 hover:text-red disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowLeft size={16} />
              </button>

              <div className="flex items-center gap-3">
                <span className="font-display text-lg tracking-wide text-white">
                  {String(safePage).padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-gradient-to-r from-gold to-transparent" />
                <span className="font-body text-xs tracking-wider text-white/40">
                  OF {String(totalPages).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-red/40 hover:text-red disabled:pointer-events-none disabled:opacity-30"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.15),transparent_65%)]" />
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <Clapperboard className="text-red" size={28} strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-3xl tracking-wide sm:text-4xl">
            HAVE A PROJECT IN MIND?
          </h2>
          <p className="mt-3 font-body text-base text-white/60">
            Let&apos;s create something amazing together.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 bg-red px-8 py-3.5 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep"
          >
            LET&apos;S WORK TOGETHER
            <span>→</span>
          </a>
        </div>
      </section>
    </>
  );
}
