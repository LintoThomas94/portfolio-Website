# Linto Visual Creation — Portfolio

Next.js 16 (App Router) + Tailwind CSS v4 site matching the LINTO VISUAL CREATION reference design.

## Palette
- Black `#060505`, panel `#0F0A0A`
- Red `#E8222C` / deep red `#8C0F18`
- Gold `#D4A23C` / soft gold `#E8C477`
- White `#F5F4F2`

## Type
- **Anton** — big block display headlines (LINTO / VISUAL / CREATION)
- **Caveat** — the red script accent ("Create / Edit / Inspire")
- **Inter** — body copy, nav, labels

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build for production
```bash
npm run build
npm run start
```

## What's dummy / needs swapping
- **Hero right side**: a CSS-built "editing suite" monitor mockup (no external image dependency). Swap `app/components/Hero.tsx`'s mockup `<div>` for a real photo via `next/image` if you have one.
- **Showreel thumbnail**: `app/components/Showreel.tsx` renders a CSS/SVG placeholder (gradient + silhouette + light streaks) standing in for your showreel still. Replace the `<button>` contents with an `<Image>` plus a real `<video>` embed/lightbox once you have final footage.
- **Software & AI Tools badges**: `app/components/Tools.tsx` uses colored monogram badges (Pr, Ae, Ps…) instead of real brand logos, since bundling brand marks isn't something to auto-generate. Drop in real SVG logos if you have licensed assets.
- Copy: name, email, phone, and social links are placeholders — search `hello@lintovisual.com` / `+1 (000) 000-0000` across `Footer.tsx`, `Hero.tsx`, and `Nav.tsx` to update.

## Structure
```
app/
  components/
    Nav.tsx        — sticky nav, LV logo mark, mobile menu
    Hero.tsx       — headline, role list, CTA buttons, editing mockup
    Showreel.tsx   — 2026 showreel block with dummy thumbnail
    Services.tsx   — 6-card "Creative Services" grid
    Tools.tsx      — software & AI tool badges
    Footer.tsx     — CTA, sitemap, contact, socials
  globals.css      — color tokens & fonts (@theme)
  layout.tsx       — font links, metadata
  page.tsx         — assembles all sections
```
