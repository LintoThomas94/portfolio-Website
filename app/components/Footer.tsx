import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const SERVICES = [
  "Video Editing",
  "Motion Graphics",
  "AI Video Editing",
  "Graphic Design",
  "Content Creation",
];

export default function Footer() {
  return (
    <footer className="border-t border-line px-4 pt-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 border-b border-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="mt-3 flex max-w-xl flex-col gap-[0.1em] font-display text-4xl font-normal uppercase leading-none tracking-[0.02em] sm:text-5xl">
              <span className="text-white">GOT A STORY THAT NEEDS</span>
              <span className="text-gold">VISUALS?</span>
            </h2>
          </div>
          <a
            href="mailto:lintothomas94@gmail.com"
            className="group flex w-fit items-center gap-3 bg-red px-7 py-4 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep"
          >
            lintothomas94@gmail.com
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-line py-6 font-body text-xs tracking-wide text-gray sm:flex-row">
          <span>© 2026 Linto Visual Creation. All rights reserved.</span>
          <span className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-red">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-red">
              Terms of Service
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
