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
import GalaxyField from "../components/GalaxyField";
import CountUp from "../components/CountUp";

const STATS = [
  { icon: Film, end: 25, suffix: "+", label: "PROJECTS COMPLETED" },
  { icon: Clock, end: 300, suffix: "+", label: "HOURS OF EDITING" },
  { icon: Users, end: 100, suffix: "%", label: "CLIENT SATISFACTION" },
];

const FILTERS = [
  "ALL",
  "CONTENT CREATION",
  "MOTION GRAPHICS",
  "VIDEO EDITING",
  "AI VIDEO",
  "3D & PRODUCT",
  "GRAPHIC DESIGN",
  "BRANDING & LOGO",
  
  // "VIDEOGRAPHY",
]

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
  "https://drive.google.com/file/d/1y1gRUeaEsp2DotmKipGW0_plYaP1eI_Y/view?usp=sharing";

// isVideo: true  → thumbnail plays the YouTube video inline on click
// isVideo: false → thumbnail opens driveLink in a new tab on click
const PROJECTS = [
  {
    id: 2,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1P8eFDR74rQg4ieJ3iWRK4rm0MmS5Z-Sa/view?usp=sharing",
    title: "CONTENT REEL",
    category:"CONTENT CREATION",
    duration: "",
    description:
      " ",
    image:"",
  },
  {
    id: 3,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1GI_krSq5WtEcBCwQrZy9EeYsiDNtoGxS/view?usp=share_link",
    title: "LONG FORM CONTENT VIDEOS",
    category:"CONTENT CREATION",
    duration: "",
    description:
      " ",
    image:"",
  },
  {
    id: 4,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1y1gRUeaEsp2DotmKipGW0_plYaP1eI_Y/view?usp=sharing",
    title: "SOUND DESIGNING CONTENT REEL",
    category:"CONTENT CREATION",
    duration: "02:14",
    description:
      "A creative showcase of Content creation ,motion graphics, animation, visual effects, typography, transitions, compositing, videography and video editing. Created using After Effects, Premiere Pro, Photoshop,DaVinci Resolve, and AI-powered creative tools.",
    image:"/Sound Design reel Thubnail.png",
  },
  {
    id: 5,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1kzqY4CtBcAzOi6-1xXGQM7QnTxtO9Era/view?usp=sharing",
    title: "DROPSHIPPING CONTENT REEL",
    category:"CONTENT CREATION",
    duration: "01:07",
    description:
      "A curated Content creation reel showcasing my skills in video editing, animation, kinetic typography, visual effects, compositing, transitions, and creative storytelling. Every sequence was designed to demonstrate my approach to creating clean, engaging, and visually impactful content.",
    image:"/Dropshipping Motion Graphics video.jpeg",
  },
  {
    id: 6,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1XuaT47hYKAIXw5YKXA7DM60UbKlLFADO/view?usp=sharing",
    title: "SAAS ANIMATION",
    category:"MOTION GRAPHICS",
    duration: "00:24",
    description:
      "A modern SaaS product animation showcasing UI/UX animation, dashboard interactions, data visualization, kinetic typography, transitions, and polished motion design. The project focuses on clean visual storytelling and engaging interface animations designed for a modern SaaS brand.",
    image:"/Saas Animation Thubnail.png",
  },
  {
    id: 7,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/13gDmw8PWMoWQ9C6cYIPLC-JEemuLMBqL/view?usp=sharing",
    title: "MOTION GRAPHICS TYPOGRAPHY ANIMATION",
    category:"MOTION GRAPHICS",
    duration: "00:30",
    description:
      "A dynamic motion graphics animation combining kinetic typography, smooth transitions, visual effects, and engaging animated elements. The project focuses on creating a polished visual experience through timing, movement, and modern motion design.",
    image:"/Motion graphics Animation id 5.png",
  },
  {
    id: 8,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1lMHAOkqfnsGMopUvdQ4uiWRRiry2m91b/view?usp=sharing",
    title: "APPLE LIQUID GLASS UI ANIMATION",
    category:"MOTION GRAPHICS",
    duration: "00:10",
    description:
      "A sleek motion graphics showcase inspired by Apple’s Liquid Glass UI, featuring glassmorphism, smooth UI animations, kinetic typography, transitions, and visual effects. Crafted to deliver a modern, premium, and futuristic digital experience.",
    image:"/Apple Liquid glass Animation thubnail.png",
  },
  {
    id: 9,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1P49GK7X9RQUOtZYxrE2ogPrJjxZrNrZk/view?usp=sharing",
    title: "MOTION GRAPHICS PRODUCT ANIMATION",
    category:"MOTION GRAPHICS",
    duration: "00:30",
    description:
      "A creative product animation showcasing motion graphics, 2D-style product presentation, typography, transitions, and visual effects. The video features multiple tech products including headphones, a smartwatch, and wireless earbuds, presented with dynamic compositions, bold colors, and smooth animation.Created to demonstrate product-focused visual storytelling, animation, compositing, timing, and professional editing using creative production tools.",
    image:"/Product animation.png",
  },
  {
    id: 10,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/17QfuBZ5sM4VO-4C9d9CEWghucR0Wx1Ts/view?usp=sharing",
    title: "CINEMATIC SOCIAL MEDIA VIDEO EDIT",
    category: "VIDEO EDITING",
    duration: "00:18",
    description:
      "A cinematic social media video edit combining talking-head footage, dynamic subtitles, creative cutout visuals, graphic overlays, smooth transitions, sound design, and cinematic color grading to create an engaging short-form video.",
    image:"/reel 1 video thubnail.png",
  },
  {
    id: 11,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1OJ9MjzozKp3zGaBeefn3Nhw-rsvMupc6/view?usp=sharing",
    title: "CAR SPEED RAMP EDIT",
    category: "VIDEO EDITING",
    duration: "00:16",
    description:
      "A dynamic car edit showcasing smooth speed ramping, cinematic transitions, motion effects, and rhythmic editing to create a fast-paced automotive visual.",
    image:"/CAR Speed Ramp Thubnail.png",
  },
  {
    id: 12,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1KQ4Ebijwg_vsAmJ6ck8AnHFEDJcCLxiP/view?usp=sharing",
    title: "RELIANCE RETAIL INFOGRAPHIC ANIMATION EDIT",
    category: "VIDEO EDITING",
    duration: "00:00",
    description:
      "A cinematic edit showcasing Reliance Retail through dynamic visuals, smooth transitions, impactful pacing, cinematic color grading, and engaging storytelling.",
    image:"/RELIANCE RETAIL INFOGRAPHIC ANIMATION EDIT.png",
  },
  {
    id: 13,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1JWtrrN04oimQ3rT1kt4KIHp8mHzDipR_/view?usp=sharing",
    title: "MARCO TEASER-EDITED VERSION",
    category: "VIDEO EDITING",
    duration: "01:00",
    description:
      "A cinematic teaser edit created with impactful visuals, dramatic pacing, and engaging storytelling.",
    image:"/Marco teaser Thubnail.png",
  },
  {
    id: 14,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1m2QroOaSHXk1oh8THfegcfZ5DsQ2Icu4/view?usp=sharing",
    title: "GRAVIX — AI WATCH ADVERTISEMENT",
    category: "AI VIDEO",
    duration: "01:00",
    description:
      "Cinematic AI-generated luxury watch advertisement for GRAVIX, combining precision watchmaking, futuristic visuals, and premium product cinematography.",
    image: "/Gravix Watch Ad Thubnail.png",
  },
  {
    id: 15,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/15hiEyoSe99ORluVSsEnQxste7ny95fPF/view?usp=sharing",
    title: "CAFFÈ ELAN — AI COFFEE BRAND ADVERTISEMENT",
    category: "AI VIDEO",
    duration: "01:00",
    description:
      "A cinematic AI-generated coffee brand advertisement for Caffè ELAN, showcasing premium coffee preparation, rich espresso visuals, product storytelling, and a sophisticated luxury aesthetic.",
    image:"/Caffe Elan Thubnail.png",
  },
  {
    id: 16,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1IECWtXmkkYlljyZXY117UCHvwI4AsNdR/view?usp=sharing",
    title: "ICE AGE - 3D TITLE ANIMATION",
    category: "3D & PRODUCT",
    duration: "00:13",
    description:
      "A cinematic 3D title animation inspired by the icy world of Ice Age, featuring realistic 3D typography, snow particles, environmental lighting, and a detailed frozen landscape.",
    image:"/Ice age 3d Blender.png",
  },
  {
    id: 17,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/18QX6HwKad_60638AfEXehCUO36xVZyfQ/view?usp=sharing",
    title: "REAL ESTATE SOCIAL MEDIA POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A premium real estate social media poster designed to showcase a modern luxury home with elegant typography, property imagery, and a strong call-to-action layout.",
    image:"/Real estate Postor Thubnail.png",
  },
  {
    id: 18,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/10aSJzY0SCk7vPquBAR-F7MVApfowk_cu/view?usp=sharing",
    title: "FASHION SALE SOCIAL MEDIA POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A premium fashion sale social media poster designed with an elegant editorial layout, luxury typography,warm neutral tones, and a strong promotional visual hierarchy.",
    image: "/fashion Sales Thubnail.png",
  },
  {
    id: 19,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1dxrW8UCyGWiKridcv7FhIdFJQW7uMJNn/view?usp=sharing",
    title: "TRAVEL AGENCY PROMOTIONAL POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A vibrant travel agency promotional poster designed to showcase holiday destinations, flight and travel services, special offers, and a strong booking call-to-action.",
    image:"/Travel agency thubnail.png",
  },
  {
    id: 20,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1pbJDtxxrpQpdDj_EUZOMfrIyxBuIOk3M/view?usp=sharing",
    title:"PARTY EVENT FLYER DESIGN POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A bold and energetic event flyer designed for a New Year party, featuring vibrant typography, high-impact portrait composition, event details, special guest promotion, and a strong nightlife aesthetic.",
    image:"/Party Event thubnail.png",
  },
  {
    id: 21,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1aVzhuWSJSWIwKJMbeukqPQayDNh_t75O/view?usp=sharing",
    title: "FITNESS GYM PROMOTIONAL POSTER DESIGN",
    category: "GRAPHIC DESIGN",
    description:
      "A bold and high-impact fitness gym promotional poster designed with a strong red, black, and white visual style, featuring fitness motivation, membership offers, training benefits, and a clear call to action.",
    image: "/Gym postor thubnail.png",
  },
  {
    id: 22,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/18vJN1EWrEN2vY35cfHGGnaqxvV-2pnZt/view?usp=sharing",
    title: "",
    category: "GRAPHIC DESIGN",
    description:
      "A vibrant restaurant promotional poster designed to showcase authentic kerala flavors, featuring food photography, special offers, weekend combo promotion, and a strong order now call to action.",
    image:"/SPICE GARDEN RESTAURANT PROMOTIONAL POSTER.png",
  },
  {
    id: 23,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1q5yRCI9Yxm_kORqglUJaj1mZ3x4Jz1zP/view?usp=sharing",
    title: "CONSULT'END LOGO & BRAND IDENTITYDESIGN",
    category: "BRANDING & LOGO",
    description:
      "A professional consultancy brand identity logo combining an upward growth symbol with elegant typography to communicate business growth, progress, trust, and strategic guidance.",
    image:"/ConsultEnd .png",
  },
  {
    id: 24,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1wfmMUvnCd4KmOprEVP9_1GX5Dh-wf2m7/view?usp=sharing",
    title: "RUBAS LUXURY PERFUME BRAND LOGO",
    category: "BRANDING & LOGO",
    description:
      "A sophisticated luxury perfume brand logo designed for RUBAS, featuring an elegant monogram with a crown-inspired symbol, refined serif typography, and the tagline 'Elegance in Every Drop' to create a premium fragrance identity.",
    image:"/Perfume Brand Logo.jpg",
  },
  {
    id: 25,
    isVideo: false,
    driveLink:"https://drive.google.com/file/d/1SkwRQNfdnfNqTPQnr8wN_AaKT6x3TbTW/view?usp=sharing",
    title: "HERITAGE BREW COFFEE BRAND LOGO",
    category: "BRANDING & LOGO",
    description:
      "A coffee brand logo designed for Heritage Brew, combining a steaming coffee cup, coffee bean, and natural leaf elements to create a warm, organic, and heritage-inspired visual identity.",
    image:"/Heritage Brew.png",
  },
];

const PAGE_SIZE = 15;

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
          HERO – SELECTED PROJECTS (full width)
      ═══════════════════════════════════════ */}
      <section className="relative w-full min-h-[70svh] overflow-hidden bg-[#050308] lg:min-h-[78svh]">
        <div className="pointer-events-none absolute inset-0 z-0">
          <GalaxyField />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-transparent to-black/80" />

        <div className="relative z-10 flex min-h-[70svh] w-full flex-col justify-center px-4 py-20 sm:px-8 sm:py-24 lg:min-h-[78svh] lg:px-12 lg:py-28 xl:px-20">
          <div className="hero-reveal mb-3 flex items-center gap-3">
            <span className="font-body text-[10px] font-semibold tracking-[0.3em] text-red sm:text-xs">
              MY WORK
            </span>
            <span className="h-px w-16 bg-gradient-to-r from-gold to-transparent sm:w-24" />
          </div>

          <h1 className="hero-reveal hero-reveal-delay-1 flex w-full flex-col gap-[0.06em] font-display text-[clamp(3.25rem,11vw,8.5rem)] font-normal uppercase leading-none tracking-[0.02em]">
            <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.16)]">
              SELECTED
            </span>
            <span className="text-red drop-shadow-[0_0_28px_rgba(232,34,44,0.45)]">
              PROJECTS.
            </span>
          </h1>

          <p className="hero-reveal hero-reveal-delay-2 mt-5 max-w-xl font-body text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base">
            A showcase of my recent work in video editing, motion graphics,
            graphic design and videography.
          </p>

          {/* Full-width animated stats */}
          <div className="hero-reveal hero-reveal-delay-3 mt-10 grid w-full grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-3 sm:gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden border border-white/10 bg-black/35 px-5 py-5 backdrop-blur-sm transition-colors hover:border-red/40 sm:px-6 sm:py-6"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.16),transparent_60%)] opacity-70" />
                <div className="relative flex items-start gap-3">
                  <stat.icon
                    className="mt-1 shrink-0 text-red"
                    size={20}
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="font-display text-3xl tracking-wide text-white sm:text-4xl lg:text-5xl">
                      <CountUp end={stat.end} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 font-body text-[10px] tracking-[0.18em] text-white/50 sm:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FILTER TABS + PROJECT GRID
      ═══════════════════════════════════════ */}
      <section className="relative w-full px-4 pb-24 pt-4 sm:px-8 lg:px-12 xl:px-20">
        <div id="project-grid-top" className="w-full scroll-mt-28">
          {/* Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                aria-pressed={activeFilter === filter}
                className={`border px-5 py-2.5 font-body text-xs font-semibold tracking-wider transition-all ${
                  activeFilter === filter
                    ? "border-red bg-red/10 text-red shadow-[0_0_24px_-8px_rgba(232,34,44,0.7)]"
                    : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Project cards */}
          {visibleProjects.length > 0 ? (
            <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {visibleProjects.map((project) => {
              const hasVideo = project.isVideo && !!VIDEO_ID;
                const isPlaying = hasVideo && playingId === project.id;

                return (
                  <article
                    key={project.id}
                    className="group overflow-hidden border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-red/40 hover:bg-white/[0.05] hover:shadow-[0_20px_40px_-24px_rgba(232,34,44,0.45)]"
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
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
          <GalaxyField />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.12),transparent_65%)]" />

        <div className="relative mx-auto max-w-3xl text-center">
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
