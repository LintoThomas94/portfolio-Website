"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useNavigationContext } from "../context/useCurrentNavigation";

const LINKS = [
  { href: "/", label: "HOME", id: 0 },
  { href: "about", label: "ABOUT", id: 1 },
  { href: "projects", label: "PROJECTS", id: 2 },
  { href: "contact", label: "CONTACT", id: 3 },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { currentLocationId, changeNavigationId } = useNavigationContext();

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-black/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-gold-soft via-gold to-red-deep font-display text-2xl text-black">
            LV
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl tracking-wide text-red">
              LINTO
            </span>
            <span className="block font-body text-[10px] font-semibold tracking-[0.25em] text-gray">
              VISUAL CREATION
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 font-body text-sm font-medium tracking-wide text-white/90 lg:flex">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => changeNavigationId(l.id)}
              className={`relative pb-1 transition-colors hover:text-red ${
                i === currentLocationId ? "text-red" : ""
              }`}
            >
              {l.label}
              {i === currentLocationId && (
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full bg-red" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            onClick={() => changeNavigationId(3)}
            href="contact/#contact"
            className="hidden items-center gap-2 border border-gold/60 px-5 py-2.5 font-body text-xs font-semibold tracking-widest text-gold transition-colors hover:border-gold hover:bg-gold hover:text-black sm:flex"
          >
            LET&apos;S WORK TOGETHER
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="text-white lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-black px-4 py-6 lg:hidden">
          <nav className="flex flex-col gap-5 font-body text-sm font-medium tracking-wide">
            {LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={i === 0 ? "text-red" : "text-white/90"}
              >
                {l.label}
              </a>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex w-fit items-center gap-2 border border-gold/60 px-5 py-2.5 font-body text-xs font-semibold tracking-widest text-gold"
            >
              LET&apos;S WORK TOGETHER <ArrowRight size={14} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
