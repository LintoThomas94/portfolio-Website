import Image from "next/image";
import {
  Lightbulb,
  Target,
  Rocket,
  Clock,
  Handshake,
  Star,
  GraduationCap,
  Award,
  Download,
  Clapperboard,
  PenTool,
  Wand2,
  Cpu,
  Crown,
} from "lucide-react";

const VALUES = [
  {
    icon: Lightbulb,
    title: "CREATIVITY",
    desc: "Every project is crafted with fresh ideas and a unique approach.",
  },
  {
    icon: Target,
    title: "STRATEGY",
    desc: "I create content that is aligned with your goals and audience.",
  },
  {
    icon: Rocket,
    title: "QUALITY",
    desc: "High-quality visuals that leave a lasting impression.",
  },
  {
    icon: Clock,
    title: "EFFICIENCY",
    desc: "Smart workflow with AI tools to deliver faster without compromising quality.",
  },
  {
    icon: Handshake,
    title: "RELIABILITY",
    desc: "Clear communication, on-time delivery and dedicated support.",
  },
  {
    icon: Star,
    title: "PASSION",
    desc: "I love what I do and put my heart into every project.",
  },
];

const JOURNEY = [
  {
    icon: PenTool,
    year: "2025",
    title: "GRAPHIC DESIGNER",
    desc: "Started my creative journey with design and visual communication.",
  },
  {
    icon: Clapperboard,
    year: "2025",
    title: "VIDEO EDITOR",
    desc: "Discovered my passion for storytelling through video editing.",
  },
  {
    icon: Wand2,
    year: "2025",
    title: "MOTION DESIGNER",
    desc: "Expanded into motion graphics and animation to bring ideas to life.",
  },
  {
    icon: Cpu,
    year: "2026",
    title: "AI WORKFLOW",
    desc: "Integrated AI tools into my workflow to create smarter and faster.",
  },
  {
    icon: Crown,
    year: "2026",
    title: "CREATIVE CREATOR",
    desc: "Today I help brands grow with powerful visual content that makes an impact.",
  },
];

const SKILLS = [
  { name: "Video Editing", level: 95 },
  { name: "Motion Graphics", level: 90 },
  { name: "Graphic Design", level: 90 },
  { name: "AI Integrated Workflow", level: 85 },
  { name: "Color Grading", level: 90 },
  { name: "Content Creation", level: 90 },
];

export default function About() {
  return (
    <>
      {/* ═══════════════════════════════════════
          1. ABOUT ME HERO
      ═══════════════════════════════════════ */}
      <section className="relative w-full min-h-[70svh] overflow-hidden lg:min-h-[76svh]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-black">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.14),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,162,60,0.07),transparent_55%)]" />
        </div>

        {/* blended photo — right side desktop, full-bleed mobile */}
        <div className="about-image-blend pointer-events-none absolute inset-0 z-0 lg:left-[38%] lg:right-0 lg:w-auto">
          <Image
            src="/linto.jpeg"
            alt="Linto Thomas – Video Editor & Creative Director"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="object-cover object-[62%_center] sm:object-[58%_center] lg:object-[48%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/30 lg:to-black/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,5,5,0.45)_100%)]" />
          <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.18),transparent_65%)]" />
        </div>

        {/* readability veil */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-black via-black/80 to-transparent lg:w-[55%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-black to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-16 bg-gradient-to-b from-black/50 to-transparent lg:hidden" />

        <div className="relative z-10 grid min-h-[70svh] w-full grid-cols-1 lg:min-h-[76svh] lg:grid-cols-2">
          <div className="flex w-full items-center px-4 py-20 sm:px-8 sm:py-24 lg:px-10 xl:px-16 2xl:px-24">
            <div className="w-full max-w-xl">
              <p className="mb-3 font-body text-[10px] font-semibold tracking-[0.3em] text-red sm:mb-4 sm:text-xs">
                ABOUT ME
              </p>

              <h1 className="flex flex-col gap-[0.08em] font-display text-[clamp(2.6rem,7vw,4.8rem)] font-normal uppercase leading-none tracking-[0.02em]">
                <span className="text-white">I&apos;M LINTO</span>
                <span className="text-red">THOMAS</span>
              </h1>

              <p className="mt-4 font-body text-xs font-semibold tracking-wide text-gold sm:mt-5 sm:text-sm">
                VIDEO EDITOR | MOTION GRAPHICS DESIGNER
                <br />
                GRAPHIC DESIGNER | AI CONTENT CREATOR
              </p>

              <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base">
                I craft powerful visual stories that connect, inspire and deliver
                results. With 1+ years of experience, I help brands and businesses
                stand out with high-impact content.
              </p>

              <div className="mt-6 sm:mt-8">
                <p
                  className="text-2xl italic tracking-wide text-gold sm:text-3xl"
                  style={{ fontFamily: "cursive, 'Brush Script MT', serif" }}
                >
                  Linto Thomas
                </p>
              </div>

              <a
                href="/Linto_Thomas_Video Editor_Resume_.pdf"
                download
                className="mt-6 inline-flex items-center gap-2 border border-gold/60 bg-black/30 px-5 py-2.5 font-body text-xs font-semibold tracking-wide text-gold backdrop-blur-sm transition-all hover:border-gold hover:bg-gold hover:text-black sm:mt-8 sm:px-6 sm:py-3.5 sm:text-sm"
              >
                <Download size={16} />
                DOWNLOAD CV
              </a>
            </div>
          </div>

          <div className="hidden min-h-[76svh] lg:block" aria-hidden />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          2. MY STORY + VALUES
      ═══════════════════════════════════════ */}
      <section className="px-4 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="mb-3 font-body text-xs font-semibold tracking-[0.3em] text-red">
              MY STORY
            </p>
            <h2 className="font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              Turning Ideas Into Impactful{" "}
              <span className="text-gold">Visual Stories.</span>
            </h2>

            <div className="mt-6 space-y-5 font-body text-base leading-relaxed text-white/75">
              <p>
                My journey began with a passion for storytelling and visuals.
                Over the past 1+ years, I&apos;ve worked with brands, businesses
                and creators to deliver videos and designs that not only look
                great but also achieve real results.
              </p>
              <p>
                I believe in blending creativity with technology. That&apos;s
                why I use AI-powered tools along with industry-standard software
                to create content that is faster, smarter and better.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-red/40 hover:bg-white/[0.05]"
              >
                <item.icon
                  className="mb-4 text-red"
                  size={22}
                  strokeWidth={1.6}
                />
                <h3 className="font-body text-sm font-semibold tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          3. MY JOURNEY
      ═══════════════════════════════════════ */}
      <section className="px-4 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 font-body text-xs font-semibold tracking-[0.3em] text-red">
            MY JOURNEY
          </p>
          <h2 className="font-display text-3xl tracking-wide sm:text-4xl">
            The Path That Shaped Me
          </h2>

          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-red/60 to-transparent lg:block" />

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {JOURNEY.map((step) => (
                <div
                  key={step.title}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-red bg-[#060505] text-red">
                    <step.icon size={20} strokeWidth={1.6} />
                  </div>

                  <h3 className="font-body text-sm font-semibold tracking-wide text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-body text-xs font-semibold text-red">
                    {step.year}
                  </p>
                  <p className="mt-3 max-w-[200px] font-body text-sm leading-relaxed text-white/60">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          4. EDUCATION + EXPERTISE + QUOTE
      ═══════════════════════════════════════ */}
      <section className="px-4 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Education */}
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-7">
            <p className="mb-6 font-body text-xs font-semibold tracking-[0.3em] text-red">
              EDUCATION
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <GraduationCap className="mt-1 shrink-0 text-red" size={22} />
                <div>
                  <h4 className="font-body text-base font-semibold text-white">
                    B.COM
                  </h4>
                  <p className="mt-1 font-body text-sm text-white/50">2017</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Award className="mt-1 shrink-0 text-red" size={22} />
                <div>
                  <h4 className="font-body text-base font-semibold text-white">
                    DIPLOMA IN NETWORK ENGINEERING
                  </h4>
                  <p className="mt-1 font-body text-sm text-white/50">
                    KELTRON · 2014
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Expertise */}
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-7">
            <p className="mb-6 font-body text-xs font-semibold tracking-[0.3em] text-red">
              EXPERTISE
            </p>

            <div className="space-y-5">
              {SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex justify-between font-body text-sm">
                    <span className="text-white/80">{skill.name}</span>
                    <span className="text-white/50">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-red to-red/70"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="relative overflow-hidden rounded-lg border border-white/10">
            <Image
              src="/linto.jpeg"
              alt=""
              fill
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
            <div className="relative flex h-full flex-col justify-end p-7">
              <span className="mb-4 font-display text-5xl leading-none text-red/80">
                “
              </span>
              <p className="font-body text-lg leading-relaxed text-white">
                I don&apos;t just edit videos,{" "}
                <span className="text-gold">I craft experiences</span> that
                leave a lasting impact.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
