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

              <div className="flex gap-3">
                {[
                  {
                    key: "IG",
                    label: "IG",
                    link: "https://www.instagram.com/cutby_lin?igsh=ZTUyY3hlanJqeW5v",
                  },
                  {
                    key: "Be",
                    label: "Be",
                    link: "https://www.behance.net/lintothomas8", // add your Behance link here
                  },
                  {
                    key: "YT",
                    label: "YT",
                    link: "https://www.youtube.com/@CutBy_Lin",
                  },
                  {
                    key: "in",
                    label: "in",
                    link: "https://www.linkedin.com/in/linto-thomas3180/", // add your LinkedIn link here
                  },
                ].map((s) => (
                  <a
                    key={s.key}
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 font-body text-xs font-semibold text-white/70 transition-colors hover:border-red/50 hover:text-red"
                  >
                    {s.label}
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
