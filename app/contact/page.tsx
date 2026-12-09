"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Copy,
  Check,
  Send,
  CheckCircle2,
  Film,
  Users,
  Calendar,
} from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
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

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function BehanceIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
    </svg>
  );
}

function YouTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "lintothomas94@gmail.com",
    copyValue: "lintothomas94@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6238727822",
    copyValue: "+91 6238727822",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pathanamthitta, Kerala, India",
    copyValue: "Pathanamthitta, Kerala, India",
  },
  {
    icon: Clock,
    label: "Availability",
    value: "Full Time Work & Freelance",
    copyValue: "Full Time Work & Freelance",
  },
];

const WHY_WORK = [
  "Creative & Professional Approach",
  "High Quality & Attention to Detail",
  "On-Time Delivery",
  "Clear Communication",
  "Client Satisfaction is My Priority",
];

const SOCIAL_LINKS = [
  {
    key: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/cutby_lin?igsh=ZTUyY3hlanJqeW5v",
    renderIcon: () => <InstagramIcon className="h-4 w-4" />,
    cardHover: "hover:border-[#E4405F]/50 hover:text-white",
    iconHover: "group-hover:text-[#E4405F]",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/linto-thomas3180/",
    renderIcon: () => <LinkedInIcon className="h-4 w-4" />,
    cardHover: "hover:border-[#0A66C2]/50 hover:text-white",
    iconHover: "group-hover:text-[#0A66C2]",
  },
  {
    key: "behance",
    name: "Behance",
    href: "https://www.behance.net/lintothomas8",
    renderIcon: () => <BehanceIcon className="h-4 w-4" />,
    cardHover: "hover:border-[#1769FF]/50 hover:text-white",
    iconHover: "group-hover:text-[#1769FF]",
  },
  {
    key: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/@UnshieldWithCutByLin",
    renderIcon: () => <YouTubeIcon className="h-4 w-4" />,
    cardHover: "hover:border-[#FF0000]/50 hover:text-white",
    iconHover: "group-hover:text-[#FF0000]",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copied, setCopied] = useState<string | null>(null);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });
  const [sending, setSending] = useState(false);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3500);
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      showToast(`${label} copied!`);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      showToast("Failed to copy");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        showToast("Message sent successfully!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        showToast(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      showToast("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Toast */}
      {toast.show && (
        <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-red/40 bg-black/95 px-6 py-3 font-body text-sm text-white shadow-2xl backdrop-blur-md">
          {toast.message}
        </div>
      )}

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,34,44,0.12),transparent_55%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.1fr] lg:gap-8">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
                GET IN TOUCH
              </span>
              <span className="h-px w-12 bg-gradient-to-r from-gold to-transparent" />
            </div>

            <h1 className="font-display text-5xl leading-[0.92] tracking-wide sm:text-6xl lg:text-[4.5rem]">
              <span className="text-white">LET&apos;S CREATE</span>
              <br />
              <span className="text-white">SOMETHING </span>
              <span className="text-red">AMAZING.</span>
            </h1>

            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-white/70">
              Have a project in mind or just want to say hello?
              <br />
              I&apos;m always open to new ideas, collaborations and creative
              opportunities.
            </p>
          </div>

          <div className="group relative mx-auto w-full max-w-md sm:max-w-lg lg:ml-auto lg:max-w-[520px]">
            <div className="pointer-events-none absolute -inset-8 -z-10 opacity-75 transition-opacity duration-700 group-hover:opacity-100 sm:-inset-12">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,34,44,0.24),transparent_68%)]" />
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060505] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9),0_0_45px_-12px_rgba(232,34,44,0.22)] ring-1 ring-inset ring-white/10 transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-red/30 group-hover:shadow-[0_30px_75px_-15px_rgba(0,0,0,0.95),0_0_60px_-10px_rgba(232,34,44,0.32)]">
              <Image
                src="/linto-steps.jpeg"
                alt="Linto Thomas"
                fill
                priority
                sizes="(min-width: 1024px) 520px, (min-width: 640px) 512px, 100vw"
                className="object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#060505]/70 via-transparent to-[rgba(232,34,44,0.12)] transition-opacity duration-500 group-hover:opacity-80" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060505] via-[#060505]/25 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060505]/60 via-transparent to-transparent" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 85% at 52% 38%, transparent 44%, rgba(6,5,5,0.82) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT INFO + FORM ─── */}
      <section id="about" className="px-4 pb-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="mb-6 font-body text-sm font-semibold tracking-wider text-white">
              CONTACT <span className="text-red">INFO</span>
              <span className="ml-2 inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent align-middle" />
            </h2>

            <div className="space-y-4">
              {CONTACT_INFO.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-black/40 px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-red/40 text-red">
                      <item.icon size={16} strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="font-body text-xs text-white/50">
                        {item.label}
                      </p>
                      <p className="font-body text-sm text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(item.copyValue, item.label)}
                    className="rounded p-2 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copied === item.label ? (
                      <Check size={16} className="text-green-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="mb-6 font-body text-sm font-semibold tracking-wider text-white">
              SEND A <span className="text-red">MESSAGE</span>
              <span className="ml-2 inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent align-middle" />
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-body text-sm text-white placeholder:text-white/40 focus:border-red/50 focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-body text-sm text-white placeholder:text-white/40 focus:border-red/50 focus:outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-body text-sm text-white placeholder:text-white/40 focus:border-red/50 focus:outline-none"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-lg border border-white/10 bg-black/40 px-4 py-3 font-body text-sm text-white placeholder:text-white/40 focus:border-red/50 focus:outline-none"
              />

              <button
                type="submit"
                disabled={sending}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-red py-3.5 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep disabled:opacity-60"
              >
                <Send size={16} />
                {sending ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ─── WHY WORK WITH ME ─── */}
      <section className="px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
            <div className="p-6 sm:p-8">
              <h2 className="mb-6 font-body text-sm font-semibold tracking-wider text-white">
                WHY WORK <span className="text-red">WITH ME?</span>
                <span className="ml-2 inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent align-middle" />
              </h2>

              <ul className="mb-8 space-y-3">
                {WHY_WORK.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-body text-sm text-white/80"
                  >
                    <CheckCircle2 size={18} className="shrink-0 text-red" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div className="text-center">
                  <Film className="mx-auto mb-2 text-red" size={20} />
                  <p className="font-display text-2xl text-white">25+</p>
                  <p className="font-body text-[11px] tracking-wider text-white/50">
                    Projects Completed
                  </p>
                </div>
                <div className="text-center">
                  <Users className="mx-auto mb-2 text-red" size={20} />
                  <p className="font-display text-2xl text-white">100%</p>
                  <p className="font-body text-[11px] tracking-wider text-white/50">
                    Client Satisfaction
                  </p>
                </div>
                <div className="text-center">
                  <Calendar className="mx-auto mb-2 text-red" size={20} />
                  <p className="font-display text-2xl text-white">1+</p>
                  <p className="font-body text-[11px] tracking-wider text-white/50">
                    Year Journey (2025-2026)
                  </p>
                </div>
              </div>
            </div>

            <div className="relative min-h-[260px] bg-black/40">
              {/* Optional decorative image – can be removed */}
            </div>
          </div>
        </div>
      </section>

      {/* ─── MAP + SOCIAL ─── */}
      <section className="px-4 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
            <div className="p-5">
              <h2 className="font-body text-sm font-semibold tracking-wider text-white">
                FIND ME ON <span className="text-red">MAP</span>
              </h2>
            </div>
            <div className="relative h-56 w-full">
              <iframe
                src="https://maps.google.com/maps?q=Pathanamthitta,Kerala,India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0 grayscale opacity-80"
                loading="lazy"
              />
              <a
                href="https://maps.google.com/?q=Pathanamthitta,Kerala,India"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 rounded bg-black/80 px-3 py-1.5 font-body text-xs text-white"
              >
                View on Google Maps
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <div>
              <h2 className="mb-3 font-body text-sm font-semibold tracking-wider text-white">
                LET&apos;S <span className="text-red">CONNECT</span>
                <span className="ml-2 inline-block h-px w-8 bg-gradient-to-r from-gold to-transparent align-middle" />
              </h2>
              <p className="mb-6 font-body text-sm text-white/60">
                Let&apos;s connect and stay updated with my latest work.
              </p>

              <div className="flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-4 py-2.5 font-body text-xs font-medium text-white/75 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/[0.05] ${social.cardHover}`}
                  >
                    <span
                      className={`transition-transform duration-300 group-hover:scale-110 ${social.iconHover}`}
                    >
                      {social.renderIcon()}
                    </span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}