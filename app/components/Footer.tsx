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
    <footer id="contact" className="border-t border-line px-4 pt-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 border-b border-line pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-body text-xs font-semibold tracking-[0.3em] text-red">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="mt-2 max-w-xl font-display text-4xl leading-[0.95] tracking-wide sm:text-5xl">
              GOT A STORY THAT NEEDS{" "}
              <span className="text-gold">VISUALS?</span>
            </h2>
          </div>
          <a
            href="mailto:hello@lintovisual.com"
            className="group flex w-fit items-center gap-3 bg-red px-7 py-4 font-body text-sm font-semibold tracking-wide text-white transition-colors hover:bg-red-deep"
          >
            HELLO@LINTOVISUAL.COM
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-gold-soft via-gold to-red-deep font-display text-lg text-black">
                LV
              </span>
              <span className="font-display text-lg tracking-wide text-red">
                LINTO
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-gray">
              Crafting high-impact visual stories with creativity and AI —
              video editing, motion graphics, and brand content that gets
              results.
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] text-white">
              QUICK LINKS
            </h3>
            <ul className="mt-5 flex flex-col gap-3 font-body text-sm text-gray">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-red">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] text-white">
              SERVICES
            </h3>
            <ul className="mt-5 flex flex-col gap-3 font-body text-sm text-gray">
              {SERVICES.map((s) => (
                <li key={s} className="transition-colors hover:text-red">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold tracking-[0.2em] text-white">
              GET IN TOUCH
            </h3>
            <ul className="mt-5 flex flex-col gap-4 font-body text-sm text-gray">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-red" /> hello@lintovisual.com
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-red" /> +1 (000) 000-0000
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-red" /> Available worldwide,
                remote
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {["IG", "YT", "IN"].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center border border-line font-body text-[10px] font-semibold tracking-wide text-gray transition-colors hover:border-red hover:text-red"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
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
