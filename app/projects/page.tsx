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
  Smartphone,
} from "lucide-react";
import GalaxyField from "../components/GalaxyField";
import CountUp from "../components/CountUp";

const STATS = [
  { icon: Film, end: 30, suffix: "+", label: "PROJECTS COMPLETED" },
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
      return parsed.pathname.slice(1).split("/")[0];
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname === "/watch") return parsed.searchParams.get("v");
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

const VIDEO_ID = getYouTubeId(VIDEO_URL);

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

// isVideo: true  → thumbnail plays the YouTube video inline on click
// isVideo: false → thumbnail opens driveLink in a new tab on click
const PROJECTS = [
  {
    id: 2,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1P8eFDR74rQg4ieJ3iWRK4rm0MmS5Z-Sa/view?usp=sharing",
    title: "CONTENT REEL",
    category: "CONTENT CREATION",
    duration: "04.04",
    description: "Creative Long-form video content featuring engaging storytelling, dynamic editing, smooth transitions, sound design, and professional visuals optimized for social media platforms. ",
    image: "/long form video thubnail.PNG",
  },
  {
    id: 3,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1GI_krSq5WtEcBCwQrZy9EeYsiDNtoGxS/view?usp=share_link",
    title: "LONG FORM CONTENT VIDEOS",
    category: "CONTENT CREATION",
    duration: "01:24",
    description: "Short-form content creation featuring engaging storytelling, professional video editing, cinematic visuals, dynamic transitions, sound design, and audience-focused content presentation. ",
    image: "/insta reel video thubnail.png",
  },
  {
    id: 4,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1y1gRUeaEsp2DotmKipGW0_plYaP1eI_Y/view?usp=sharing",
    title: "SOUND DESIGNING CONTENT REEL",
    category: "CONTENT CREATION",
    duration: "02:14",
    description:
      "A creative showcase of Content creation ,motion graphics, animation, visual effects, typography, transitions, compositing, videography and video editing. Created using After Effects, Premiere Pro, Photoshop,DaVinci Resolve, and AI-powered creative tools.",
    image: "/Sound Design reel Thubnail.png",
  },
  {
    id: 5,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1kzqY4CtBcAzOi6-1xXGQM7QnTxtO9Era/view?usp=sharing",
    title: "DROPSHIPPING CONTENT REEL",
    category: "CONTENT CREATION",
    duration: "01:07",
    description:
      "A curated Content creation reel showcasing my skills in video editing, animation, kinetic typography, visual effects, compositing, transitions, and creative storytelling. Every sequence was designed to demonstrate my approach to creating clean, engaging, and visually impactful content.",
    image: "/Dropshipping Motion Graphics video.jpeg",
  },
  {
    id: 6,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1XuaT47hYKAIXw5YKXA7DM60UbKlLFADO/view?usp=sharing",
    title: "SAAS ANIMATION",
    category: "MOTION GRAPHICS",
    duration: "00:24",
    description:
      "A modern SaaS product animation showcasing UI/UX animation, dashboard interactions, data visualization, kinetic typography, transitions, and polished motion design. The project focuses on clean visual storytelling and engaging interface animations designed for a modern SaaS brand.",
    image: "/Saas Animation Thubnail.png",
  },
  {
    id: 7,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/13gDmw8PWMoWQ9C6cYIPLC-JEemuLMBqL/view?usp=sharing",
    title: "MOTION GRAPHICS TYPOGRAPHY ANIMATION",
    category: "MOTION GRAPHICS",
    duration: "00:30",
    description:
      "A dynamic motion graphics animation combining kinetic typography, smooth transitions, visual effects, and engaging animated elements. The project focuses on creating a polished visual experience through timing, movement, and modern motion design.",
    image: "/Motion graphics Animation id 5.png",
  },
  {
    id: 8,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1lMHAOkqfnsGMopUvdQ4uiWRRiry2m91b/view?usp=sharing",
    title: "APPLE LIQUID GLASS UI ANIMATION",
    category: "MOTION GRAPHICS",
    duration: "00:10",
    description:
      "A sleek motion graphics showcase inspired by Apple’s Liquid Glass UI, featuring glassmorphism, smooth UI animations, kinetic typography, transitions, and visual effects. Crafted to deliver a modern, premium, and futuristic digital experience.",
    image: "/Apple Liquid glass Animation thubnail.png",
  },
  {
    id: 9,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1P49GK7X9RQUOtZYxrE2ogPrJjxZrNrZk/view?usp=sharing",
    title: "MOTION GRAPHICS PRODUCT ANIMATION",
    category: "MOTION GRAPHICS",
    duration: "00:30",
    description:
      "A creative product animation showcasing motion graphics, 2D-style product presentation, typography, transitions, and visual effects. The video features multiple tech products including headphones, a smartwatch, and wireless earbuds, presented with dynamic compositions, bold colors, and smooth animation.Created to demonstrate product-focused visual storytelling, animation, compositing, timing, and professional editing using creative production tools.",
    image: "/Product animation.png",
  },
  {
    id: 10,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/17QfuBZ5sM4VO-4C9d9CEWghucR0Wx1Ts/view?usp=sharing",
    title: "CINEMATIC SOCIAL MEDIA VIDEO EDIT",
    category: "VIDEO EDITING",
    duration: "00:18",
    description:
      "A cinematic social media video edit combining talking-head footage, dynamic subtitles, creative cutout visuals, graphic overlays, smooth transitions, sound design, and cinematic color grading to create an engaging short-form video.",
    image: "/reel 1 video thubnail.png",
  },
  {
    id: 11,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1OJ9MjzozKp3zGaBeefn3Nhw-rsvMupc6/view?usp=sharing",
    title: "CAR SPEED RAMP EDIT",
    category: "VIDEO EDITING",
    duration: "00:16",
    description:
      "A dynamic car edit showcasing smooth speed ramping, cinematic transitions, motion effects, and rhythmic editing to create a fast-paced automotive visual.",
    image: "/CAR Speed Ramp Thubnail.png",
  },
  {
    id: 12,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1KQ4Ebijwg_vsAmJ6ck8AnHFEDJcCLxiP/view?usp=sharing",
    title: "RELIANCE RETAIL INFOGRAPHIC ANIMATION EDIT",
    category: "VIDEO EDITING",
    duration: "00:00",
    description:
      "A cinematic edit showcasing Reliance Retail through dynamic visuals, smooth transitions, impactful pacing, cinematic color grading, and engaging storytelling.",
    image: "/RELIANCE RETAIL INFOGRAPHIC ANIMATION EDIT.png",
  },
  {
    id: 13,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1JWtrrN04oimQ3rT1kt4KIHp8mHzDipR_/view?usp=sharing",
    title: "MARCO TEASER-EDITED VERSION",
    category: "VIDEO EDITING",
    duration: "01:00",
    description:
      "A cinematic teaser edit created with impactful visuals, dramatic pacing, and engaging storytelling.",
    image: "/Marco teaser Thubnail.png",
  },
  {
    id: 14,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1m2QroOaSHXk1oh8THfegcfZ5DsQ2Icu4/view?usp=sharing",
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
    driveLink:
      "https://drive.google.com/file/d/15hiEyoSe99ORluVSsEnQxste7ny95fPF/view?usp=sharing",
    title: "CAFFÈ ELAN — AI COFFEE BRAND ADVERTISEMENT",
    category: "AI VIDEO",
    duration: "01:00",
    description:
      "A cinematic AI-generated coffee brand advertisement for Caffè ELAN, showcasing premium coffee preparation, rich espresso visuals, product storytelling, and a sophisticated luxury aesthetic.",
    image: "/Caffe Elan Thubnail.png",
  },
  {
    id: 16,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1IECWtXmkkYlljyZXY117UCHvwI4AsNdR/view?usp=sharing",
    title: "ICE AGE - 3D TITLE ANIMATION",
    category: "3D & PRODUCT",
    duration: "00:13",
    description:
      "A cinematic 3D title animation inspired by the icy world of Ice Age, featuring realistic 3D typography, snow particles, environmental lighting, and a detailed frozen landscape.",
    image: "/Ice age 3d Blender.png",
  },
  {
    id: 17,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/18QX6HwKad_60638AfEXehCUO36xVZyfQ/view?usp=sharing",
    title: "REAL ESTATE SOCIAL MEDIA POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A premium real estate social media poster designed to showcase a modern luxury home with elegant typography, property imagery, and a strong call-to-action layout.",
    image: "/Real estate Postor Thubnail.png",
  },
  {
    id: 18,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/10aSJzY0SCk7vPquBAR-F7MVApfowk_cu/view?usp=sharing",
    title: "FASHION SALE SOCIAL MEDIA POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A premium fashion sale social media poster designed with an elegant editorial layout, luxury typography,warm neutral tones, and a strong promotional visual hierarchy.",
    image: "/fashion Sales Thubnail.png",
  },
  {
    id: 19,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1dxrW8UCyGWiKridcv7FhIdFJQW7uMJNn/view?usp=sharing",
    title: "TRAVEL AGENCY PROMOTIONAL POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A vibrant travel agency promotional poster designed to showcase holiday destinations, flight and travel services, special offers, and a strong booking call-to-action.",
    image: "/Travel agency thubnail.png",
  },
  {
    id: 20,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1pbJDtxxrpQpdDj_EUZOMfrIyxBuIOk3M/view?usp=sharing",
    title: "PARTY EVENT FLYER DESIGN POSTER",
    category: "GRAPHIC DESIGN",
    description:
      "A bold and energetic event flyer designed for a New Year party, featuring vibrant typography, high-impact portrait composition, event details, special guest promotion, and a strong nightlife aesthetic.",
    image: "/Party Event thubnail.png",
  },
  {
    id: 21,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1aVzhuWSJSWIwKJMbeukqPQayDNh_t75O/view?usp=sharing",
    title: "FITNESS GYM PROMOTIONAL POSTER DESIGN",
    category: "GRAPHIC DESIGN",
    description:
      "A bold and high-impact fitness gym promotional poster designed with a strong red, black, and white visual style, featuring fitness motivation, membership offers, training benefits, and a clear call to action.",
    image: "/Gym postor thubnail.png",
  },
  {
    id: 22,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/18vJN1EWrEN2vY35cfHGGnaqxvV-2pnZt/view?usp=sharing",
    title: "",
    category: "GRAPHIC DESIGN",
    description:
      "A vibrant restaurant promotional poster designed to showcase authentic kerala flavors, featuring food photography, special offers, weekend combo promotion, and a strong order now call to action.",
    image: "/SPICE GARDEN RESTAURANT PROMOTIONAL POSTER.png",
  },
  {
    id: 23,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1q5yRCI9Yxm_kORqglUJaj1mZ3x4Jz1zP/view?usp=sharing",
    title: "CONSULT'END LOGO & BRAND IDENTITYDESIGN",
    category: "BRANDING & LOGO",
    description:
      "A professional consultancy brand identity logo combining an upward growth symbol with elegant typography to communicate business growth, progress, trust, and strategic guidance.",
    image: "/ConsultEnd .png",
  },
  {
    id: 24,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1wfmMUvnCd4KmOprEVP9_1GX5Dh-wf2m7/view?usp=sharing",
    title: "RUBAS LUXURY PERFUME BRAND LOGO",
    category: "BRANDING & LOGO",
    description:
      "A sophisticated luxury perfume brand logo designed for RUBAS, featuring an elegant monogram with a crown-inspired symbol, refined serif typography, and the tagline 'Elegance in Every Drop' to create a premium fragrance identity.",
    image: "/Perfume Brand Logo.jpg",
  },
  {
    id: 25,
    isVideo: false,
    driveLink:
      "https://drive.google.com/file/d/1SkwRQNfdnfNqTPQnr8wN_AaKT6x3TbTW/view?usp=sharing",
    title: "HERITAGE BREW COFFEE BRAND LOGO",
    category: "BRANDING & LOGO",
    description:
      "A coffee brand logo designed for Heritage Brew, combining a steaming coffee cup, coffee bean, and natural leaf elements to create a warm, organic, and heritage-inspired visual identity.",
    image: "/Heritage Brew.png",
  },
];

// ─────────────────────────────────────────────
// SELECTED CLIENT WORKS
// Add your clients and their 9:16 reels below.
// - instagramUrl: Instagram Reel / Post URL → opens the uploaded Instagram page in a new tab
// - videoUrl: Optional YouTube / Shorts URL → plays inline if instagramUrl is empty
// - thumbnail: Path in /public (leave "" for clean dark preview card)
// ─────────────────────────────────────────────
type ClientReel = {
  id: string;
  title: string;
  badge: string;
  thumbnail: string;
  instagramUrl?: string;
  videoUrl?: string;
};

type ClientWork = {
  id: string;
  eyebrow: string;
  clientName: string;
  logoPrefix?: string;
  logoSuffix?: string;
  logoSubtext?: string;
  collaborationLabel: string;
  instagramProfileUrl?: string;
  logo: string;
  quote: string;
  reels: ClientReel[];
};

const CLIENT_WORKS: ClientWork[] = [
  {
    id: "brototype",
    eyebrow: "SELECTED CLIENT WORK",
    clientName: "BROTOTYPE",
    logoPrefix: "BRO",
    logoSuffix: "TOTYPE",
    logoSubtext: "BROTOTYPE MALAYALAM",
    collaborationLabel: "Featured Client Collaboration",
    instagramProfileUrl: "https://www.instagram.com/brototype.malayalam/",
    logo: "", // e.g. "/brototype-logo.png" (leave "" to render the styled BROTOTYPE badge)
    quote:
      "Creative work, visual storytelling and digital content created through client collaboration.",
    reels: [
      {
        id: "brototype-reel-1",
        title: "Brototype Reel 01",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "/reel 1 video thubnail.png",
        instagramUrl: "https://www.instagram.com/reel/De01mrNhyst/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", // Paste specific reel URL here
        videoUrl: "",
      },
      {
        id: "brototype-reel-2",
        title: "Brototype Reel 02",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "/reel 2 video thubnail.png",
        instagramUrl: "https://www.instagram.com/reel/DfbcbgCvL22/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==", // Paste specific reel URL here
        videoUrl: "",
      },
      {
        id: "brototype-reel-3",
        title: "Brototype Reel 03",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "/brototype-reel-3.jpg",
        instagramUrl: "https://www.instagram.com/reel/DfG4gAVPbDK/?avpt=eW44dDdxajZkbGxx", // Paste specific reel URL here
        videoUrl: "",
      },
       {
        id: "brototype-reel-4",
        title: "Brototype Reel 04",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "",
        instagramUrl: "", // Paste specific reel URL here
        videoUrl: "",
      },
      {
        id: "brototype-reel-5",
        title: "Brototype Reel 05",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "",
        instagramUrl: "", // Paste specific reel URL here
        videoUrl: "",
      },
      {
        id: "brototype-reel-6",
        title: "Brototype Reel 06",
        badge: "9:16 VERTICAL REEL",
        thumbnail: "",
        instagramUrl: "", // Paste specific reel URL here
        videoUrl: "",
      },
    ],
  },
];

const CLIENT_REEL_PAGE_SIZE = 3;
const PAGE_SIZE = 15;

function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
  labelPrefix,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (next: number) => void;
  labelPrefix: string;
}) {
  return (
    <div className="mt-14 flex justify-center">
      <div className="inline-flex items-center gap-5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 shadow-[0_12px_35px_-18px_rgba(232,34,44,0.45)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label={`Previous ${labelPrefix} page`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/75 transition-all hover:border-gold/50 hover:bg-red/15 hover:text-gold-soft disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowLeft size={16} />
        </button>

        <div className="flex items-center gap-3 px-1">
          <span className="font-display text-lg tracking-wide text-white">
            {String(currentPage).padStart(2, "0")}
          </span>
          <span className="h-px w-8 bg-gradient-to-r from-red via-gold to-transparent" />
          <span className="font-body text-xs tracking-wider text-white/45">
            OF {String(totalPages).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label={`Next ${labelPrefix} page`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/75 transition-all hover:border-gold/50 hover:bg-red/15 hover:text-gold-soft disabled:pointer-events-none disabled:opacity-30"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [clientPage, setClientPage] = useState(1);
  // Tracks which single video card currently has its video playing.
  // Only one card plays at a time — starting another pauses the previous.
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [playingClientReelId, setPlayingClientReelId] = useState<string | null>(
    null,
  );

  const clientPages = useMemo(() => {
    return CLIENT_WORKS.flatMap((client) => {
      const chunks: { client: ClientWork; reels: ClientReel[] }[] = [];
      for (let i = 0; i < client.reels.length; i += CLIENT_REEL_PAGE_SIZE) {
        chunks.push({
          client,
          reels: client.reels.slice(i, i + CLIENT_REEL_PAGE_SIZE),
        });
      }
      return chunks.length > 0 ? chunks : [{ client, reels: [] }];
    });
  }, []);

  const totalClientPages = Math.max(1, clientPages.length);
  const safeClientPage = Math.min(clientPage, totalClientPages);
  const activeClientView = clientPages[safeClientPage - 1];

  function goToClientPage(next: number) {
    const clamped = Math.min(Math.max(next, 1), totalClientPages);
    setClientPage(clamped);
    setPlayingClientReelId(null);
    document
      .getElementById("client-works-top")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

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
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_75%_55%_at_18%_25%,rgba(232,34,44,0.16),transparent_60%),radial-gradient(ellipse_55%_45%_at_85%_75%,rgba(212,162,60,0.1),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-transparent to-[#050308]" />

        <div className="relative z-10 flex min-h-[70svh] w-full flex-col justify-center px-4 py-20 sm:px-8 sm:py-24 lg:min-h-[78svh] lg:px-12 lg:py-28 xl:px-20">
          <div className="hero-reveal mb-4 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/10 px-3.5 py-1 font-body text-[10px] font-semibold tracking-[0.3em] text-gold-soft sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red shadow-[0_0_8px_#e8222c]" />
              MY WORK
            </span>
            <span className="h-px w-16 bg-gradient-to-r from-gold to-transparent sm:w-24" />
          </div>

          <h1 className="hero-reveal hero-reveal-delay-1 flex w-full flex-col gap-[0.06em] font-display text-[clamp(3.25rem,11vw,8.5rem)] font-normal uppercase leading-none tracking-[0.02em]">
            <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.16)]">
              SELECTED
            </span>
            <span className="bg-gradient-to-r from-[#ff4d57] via-red to-[#e8c477] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(232,34,44,0.45)]">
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
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.06] via-black/75 to-red/[0.08] px-5 py-5 shadow-[0_18px_45px_-22px_rgba(232,34,44,0.4)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 sm:px-6 sm:py-6"
              >
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.18),transparent_60%)] opacity-80" />
                <div className="relative flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red/35 bg-red/10 text-red shadow-[0_0_20px_-6px_rgba(232,34,44,0.6)] transition-colors group-hover:border-gold/50 group-hover:text-gold-soft">
                    <stat.icon size={20} strokeWidth={1.7} />
                  </span>
                  <div>
                    <p className="font-display text-3xl tracking-wide text-white sm:text-4xl lg:text-5xl">
                      <CountUp end={stat.end} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 font-body text-[10px] tracking-[0.18em] text-gold-soft/75 sm:text-[11px]">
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
          SELECTED CLIENT WORKS (FIRST)
      ═══════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden border-t border-white/10 bg-[#050308] px-4 py-20 sm:px-8 lg:px-12 lg:py-24 xl:px-20">
        {/* Ambient crimson + gold studio glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_18%_18%,rgba(232,34,44,0.14),transparent_60%),radial-gradient(ellipse_60%_50%_at_85%_75%,rgba(212,162,60,0.09),transparent_65%)]" />

        <div id="client-works-top" className="relative z-10 w-full scroll-mt-28">
          <div className="mb-12 flex items-center gap-3">
            <span className="h-7 w-[2px] bg-gradient-to-b from-red via-gold to-transparent" />
            <div className="font-body text-[10px] font-semibold uppercase tracking-[0.26em] text-white/60">
              <p>EXPLORE MY WORK</p>
              <p className="text-gold-soft/70">SCROLL TO EXPLORE</p>
            </div>
          </div>

          {activeClientView && (
            <div className="w-full">
              {/* Top split header: Left Title/Quote + Right Featured Client Card */}
              <div className="mb-10 flex flex-col justify-between gap-8 lg:mb-12 lg:flex-row lg:items-center">
                {/* Left */}
                <div className="max-w-xl">
                  <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-red/30 bg-red/10 px-3.5 py-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red shadow-[0_0_8px_#e8222c]" />
                    <span className="font-body text-[10px] font-semibold tracking-[0.28em] text-gold-soft sm:text-xs">
                      {activeClientView.client.eyebrow}
                    </span>
                  </div>

                  <h2 className="font-display text-5xl font-normal uppercase tracking-[0.04em] sm:text-6xl lg:text-7xl">
                    <span className="bg-gradient-to-r from-[#ff4d57] via-[#f5f4f2] to-[#e8c477] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(232,34,44,0.35)]">
                      {activeClientView.client.clientName}
                    </span>
                  </h2>

                  <p className="mt-4 font-body text-sm leading-relaxed text-white/70 sm:text-base">
                    &ldquo;{activeClientView.client.quote}&rdquo;
                  </p>
                </div>

                {/* Right: Featured Client Collaboration Card */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.06] via-black/80 to-red/[0.08] p-4 shadow-[0_20px_55px_-20px_rgba(232,34,44,0.45)] backdrop-blur-md transition-colors hover:border-gold/45 sm:p-5 lg:min-w-[460px]">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,34,44,0.22),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(212,162,60,0.16),transparent_65%)]" />
                  <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

                  <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                    {/* Client Logo Box */}
                    <div className="relative flex h-24 w-full shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-b from-[#12090d] to-black px-6 shadow-[0_0_35px_-10px_rgba(232,34,44,0.5)] sm:w-64">
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,34,44,0.2),transparent_72%)]" />
                      {activeClientView.client.logo ? (
                        <Image
                          src={activeClientView.client.logo}
                          alt={activeClientView.client.clientName}
                          fill
                          sizes="256px"
                          className="relative object-contain p-4"
                        />
                      ) : activeClientView.client.logoPrefix &&
                        activeClientView.client.logoSuffix ? (
                        <div className="relative flex flex-col items-center justify-center">
                          <div className="flex items-center gap-1.5 font-body text-xl font-extrabold tracking-tight sm:text-2xl">
                            <span className="rounded-md bg-gradient-to-br from-white to-white/90 px-2 py-0.5 leading-none text-black shadow-[0_0_18px_rgba(255,255,255,0.28)]">
                              {activeClientView.client.logoPrefix}
                            </span>
                            <span className="leading-none text-white">
                              {activeClientView.client.logoSuffix}
                            </span>
                          </div>
                          {activeClientView.client.logoSubtext && (
                            <span className="mt-2 font-body text-[9px] font-semibold tracking-[0.26em] text-gold-soft/85">
                              {activeClientView.client.logoSubtext}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="relative font-display text-2xl tracking-[0.08em] text-white">
                          {activeClientView.client.clientName}
                        </span>
                      )}
                    </div>

                    {/* Client Meta */}
                    <div>
                      <p className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white">
                        {activeClientView.client.clientName}
                      </p>
                      <p className="mt-1 font-body text-xs text-white/55">
                        {activeClientView.client.collaborationLabel}
                      </p>
                      {activeClientView.client.instagramProfileUrl && (
                        <a
                          href={activeClientView.client.instagramProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gradient-to-r from-red/20 to-gold/10 px-3.5 py-1.5 font-body text-[10px] font-semibold tracking-[0.16em] text-gold-soft transition-all hover:border-gold hover:from-red/35 hover:to-gold/25 hover:text-white"
                        >
                          <InstagramIcon className="h-3 w-3 text-red" />
                          VIEW INSTAGRAM
                          <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Column 9:16 Vertical Reel Grid */}
              <div className="mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activeClientView.reels.map((reel) => {
                  const hasInstagram = !!reel.instagramUrl;
                  const reelYouTubeId =
                    !hasInstagram && reel.videoUrl
                      ? getYouTubeId(reel.videoUrl)
                      : null;
                  const isInlinePlaying =
                    !!reelYouTubeId && playingClientReelId === reel.id;

                  return (
                    <article
                      key={reel.id}
                      className="group relative aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#140a0e] via-[#09060a] to-black shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_25px_55px_-18px_rgba(232,34,44,0.55)]"
                    >
                      {isInlinePlaying ? (
                        <>
                          <iframe
                            key={reel.id}
                            src={`https://www.youtube-nocookie.com/embed/${reelYouTubeId}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1`}
                            title={reel.title}
                            allow="autoplay; encrypted-media; picture-in-picture"
                            className="absolute inset-0 h-full w-full"
                            frameBorder={0}
                          />
                          <button
                            type="button"
                            onClick={() => setPlayingClientReelId(null)}
                            aria-label="Close reel"
                            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/90 backdrop-blur-sm transition-colors hover:border-red/50 hover:text-red"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          {/* Top Bar Overlay */}
                          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 p-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-body text-[10px] font-semibold tracking-[0.15em] text-white/85 backdrop-blur-md">
                              <Smartphone size={11} className="text-red" />
                              {reel.badge}
                            </span>
                            <span className="font-body text-[10px] font-semibold tracking-[0.22em] text-gold-soft/75">
                              {activeClientView.client.clientName}
                            </span>
                          </div>

                          {/* Thumbnail Image or Cinematic Dual-Tone Glow */}
                          {reel.thumbnail ? (
                            <Image
                              src={reel.thumbnail}
                              alt={reel.title}
                              fill
                              sizes="360px"
                              className="bg-black object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          ) : (
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,34,44,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(212,162,60,0.16),transparent_60%)]" />
                          )}

                          {/* Subtle Top Highlight + Dark Scrim */}
                          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-red/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                          {/* Click Trigger: Instagram Reel Link (opens uploaded Instagram page) OR Inline YouTube Play */}
                          {reelYouTubeId ? (
                            <button
                              type="button"
                              onClick={() => {
                                setPlayingId(null);
                                setPlayingClientReelId(reel.id);
                              }}
                              aria-label={`Play ${reel.title}`}
                              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4"
                            >
                              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white ring-4 ring-red/15 shadow-[0_0_35px_-5px_rgba(232,34,44,0.7)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gradient-to-br group-hover:from-red group-hover:to-red-deep">
                                <Play size={22} fill="currentColor" />
                              </span>
                              <span className="font-body text-[11px] font-semibold tracking-[0.22em] text-white/70 transition-colors group-hover:text-gold-soft">
                                CLICK TO PREVIEW REEL
                              </span>
                            </button>
                          ) : (
                            <a
                              href={reel.instagramUrl || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Watch ${reel.title} on Instagram`}
                              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4"
                            >
                              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white ring-4 ring-red/15 shadow-[0_0_35px_-5px_rgba(232,34,44,0.7)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gradient-to-br group-hover:from-red group-hover:to-red-deep">
                                <Play size={22} fill="currentColor" />
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 font-body text-[10px] font-semibold tracking-[0.22em] text-white/75 backdrop-blur-sm transition-all group-hover:border-gold/40 group-hover:text-gold-soft">
                                <InstagramIcon className="h-3.5 w-3.5 text-red" />
                                WATCH ON INSTAGRAM
                              </span>
                            </a>
                          )}

                          {/* Bottom Title / Instagram Badge */}
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 p-4">
                            <p className="truncate font-body text-xs font-semibold tracking-wider text-white/90">
                              {reel.title}
                            </p>
                            {!reelYouTubeId && reel.instagramUrl && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 font-body text-[10px] font-semibold tracking-wider text-gold-soft">
                                INSTAGRAM <ExternalLink size={11} />
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Client Works Pagination */}
          <PaginationBar
            currentPage={safeClientPage}
            totalPages={totalClientPages}
            onPageChange={goToClientPage}
            labelPrefix="client work"
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          A COLLECTION OF MY CREATIVE WORK
          FILTER TABS + PROJECT GRID
      ═══════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden border-t border-white/10 bg-[#050308] px-4 pb-24 pt-20 sm:px-8 lg:px-12 xl:px-20">
        {/* Matching ambient crimson + gold studio glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_80%_12%,rgba(232,34,44,0.12),transparent_60%),radial-gradient(ellipse_60%_50%_at_15%_80%,rgba(212,162,60,0.08),transparent_65%)]" />

        <div id="project-grid-top" className="relative z-10 w-full scroll-mt-28">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold sm:w-16" />
              <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/10 px-3.5 py-1 font-body text-[10px] font-semibold tracking-[0.3em] text-gold-soft sm:text-xs">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red shadow-[0_0_8px_#e8222c]" />
                PROJECTS
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold sm:w-16" />
            </div>
            <h2 className="font-display text-4xl font-normal uppercase tracking-[0.04em] text-white sm:text-5xl lg:text-6xl">
              A COLLECTION OF MY{" "}
              <span className="bg-gradient-to-r from-[#ff4d57] via-[#f5f4f2] to-[#e8c477] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(232,34,44,0.3)]">
                CREATIVE WORK
              </span>
            </h2>
          </div>

          {/* Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-5 py-2.5 font-body text-xs font-semibold tracking-wider backdrop-blur-sm transition-all ${
                  activeFilter === filter
                    ? "border-gold/60 bg-gradient-to-r from-red/25 to-gold/15 text-white shadow-[0_0_25px_-6px_rgba(232,34,44,0.65)]"
                    : "border-white/15 bg-white/[0.02] text-white/65 hover:border-gold/40 hover:bg-white/[0.05] hover:text-white"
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
                    className="group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#140a0e] via-[#09060a] to-black shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_50px_-20px_rgba(232,34,44,0.5)]"
                  >
                    <div className="pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-red/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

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
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/90 backdrop-blur-sm transition-colors hover:border-red/50 hover:text-red"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : hasVideo ? (
                        <button
                          type="button"
                          onClick={() => {
                            setPlayingClientReelId(null);
                            setPlayingId(project.id);
                          }}
                          aria-label={`Play ${project.title}`}
                          className="absolute inset-0 block w-full"
                        >
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,34,44,0.24),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(212,162,60,0.18),transparent_60%)]" />
                          )}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-black/60 text-white shadow-[0_0_25px_rgba(232,34,44,0.55)] backdrop-blur-sm transition-transform group-hover:scale-110">
                              <Play size={18} fill="currentColor" />
                            </span>
                          </div>
                          {project.duration && (
                            <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-body text-[11px] tracking-wider text-gold-soft backdrop-blur-sm">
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
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_top_left,rgba(232,34,44,0.24),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(212,162,60,0.18),transparent_60%)]">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/60 text-gold-soft shadow-[0_0_25px_-5px_rgba(232,34,44,0.6)] backdrop-blur-sm transition-transform group-hover:scale-110 group-hover:border-gold">
                                <Film size={18} />
                              </span>
                              <span className="font-body text-[10px] font-semibold tracking-[0.22em] text-white/55">
                                WATCH ON DRIVE
                              </span>
                            </div>
                          )}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100">
                            <span className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-black/65 px-4 py-2 font-body text-xs font-semibold tracking-wider text-gold-soft backdrop-blur-md">
                              <ExternalLink size={13} className="text-red" />
                              VIEW ON DRIVE
                            </span>
                          </div>
                        </a>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <span className="mb-2.5 inline-block rounded-full border border-red/30 bg-red/10 px-2.5 py-0.5 font-body text-[10px] font-semibold tracking-[0.16em] text-gold-soft">
                        {project.category}
                      </span>
                      <h3 className="font-body text-base font-semibold tracking-wide text-white transition-colors group-hover:text-gold-soft">
                        {project.title || "PROJECT SHOWCASE"}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-body text-sm leading-relaxed text-white/60">
                        {project.description}
                      </p>
                      {hasVideo ? (
                        <span className="mt-4 inline-flex items-center gap-1.5 font-body text-xs font-semibold tracking-[0.16em] text-gold-soft">
                          <Play size={13} fill="currentColor" className="text-red" />
                          WATCH INLINE
                        </span>
                      ) : (
                        <a
                          href={project.driveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 font-body text-xs font-semibold tracking-[0.16em] text-gold-soft transition-colors hover:text-white"
                        >
                          <ExternalLink size={13} className="text-red" />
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
            <div className="rounded-2xl border border-white/15 bg-white/[0.02] py-20 text-center">
              <p className="font-body text-sm tracking-wider text-white/50">
                NO PROJECTS IN THIS CATEGORY YET.
              </p>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <PaginationBar
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={goToPage}
              labelPrefix="projects"
            />
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#050308] px-4 py-24 sm:px-8">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
          <GalaxyField />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.16),transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.05] via-black/80 to-red/[0.1] px-6 py-14 text-center shadow-[0_25px_70px_-25px_rgba(232,34,44,0.5)] backdrop-blur-md sm:px-12">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          <div className="mb-5 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red/35 bg-red/10 text-red shadow-[0_0_25px_-5px_rgba(232,34,44,0.6)]">
              <Clapperboard size={26} strokeWidth={1.6} />
            </span>
          </div>
          <h2 className="font-display text-3xl uppercase tracking-wide text-white sm:text-5xl">
            HAVE A PROJECT{" "}
            <span className="bg-gradient-to-r from-[#ff4d57] via-[#f5f4f2] to-[#e8c477] bg-clip-text text-transparent">
              IN MIND?
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-md font-body text-sm text-white/65 sm:text-base">
            Let&apos;s create something amazing together.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-gradient-to-r from-red to-red-deep px-8 py-3.5 font-body text-sm font-semibold tracking-wider text-white shadow-[0_0_30px_-6px_rgba(232,34,44,0.75)] transition-all hover:scale-105 hover:border-gold"
          >
            LET&apos;S WORK TOGETHER
            <span>→</span>
          </a>
        </div>
      </section>
    </>
  );
}