"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/60 bg-black/85 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            onClick={() => changeNavigationId(0)}
            className="min-w-0 pr-3"
          >
            <span className="font-display text-[1.55rem] leading-none tracking-[0.04em] sm:text-[1.85rem]">
              <span className="text-white">LINTO</span>{" "}
              <span className="text-red">THOMAS</span>
            </span>
          </Link>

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
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="text-white lg:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile sidebar — outside header so fixed positioning works */}
      <div
        className={`fixed inset-0 z-[80] lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute inset-y-0 left-0 flex h-dvh w-[min(20rem,86vw)] flex-col bg-black px-6 pb-8 pt-6 transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{ backgroundColor: "#000000" }}
        >
          <div className="mb-10 flex items-start justify-between gap-4">
            <span className="font-display text-3xl leading-none tracking-[0.04em]">
              <span className="text-white">LINTO</span>{" "}
              <span className="text-red">THOMAS</span>
            </span>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="shrink-0 text-white"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-6 font-body text-sm font-medium tracking-wide">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => {
                  changeNavigationId(l.id);
                  setOpen(false);
                }}
                className={`transition-colors hover:text-red ${
                  currentLocationId === l.id ? "text-red" : "text-white/90"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="contact"
            onClick={() => {
              changeNavigationId(3);
              setOpen(false);
            }}
            className="mt-auto flex w-fit items-center gap-2 border border-gold/60 px-5 py-2.5 font-body text-xs font-semibold tracking-widest text-gold"
          >
            LET&apos;S WORK TOGETHER <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
    </>
  );
}
