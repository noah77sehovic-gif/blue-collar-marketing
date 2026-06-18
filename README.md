# Blue Collar Marketing — Cinematic Landing Page

Marketing built for the trades. Aesthetic: **Brutalist Signal** (Paper · Signal Red · Black, Space Grotesk / DM Serif Display / Space Mono).

## Run it

```bash
cd blue-collar-marketing
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production: `npm run build` then `npm run preview`.

## Stack
React 19 · Tailwind CSS 3.4.17 · GSAP 3 + ScrollTrigger · Lucide React · Vite 6.

## Sections
1. **Navbar** — floating pill, morphs to solid on scroll past hero.
2. **Hero** — full-bleed image, "Fill the / Schedule.", GSAP stagger fade-up.
3. **Ticker** — scrolling service marquee.
4. **Features** — Lead Engine (shuffler), Conversion Sites (live typewriter feed), Always-On Social (animated cursor scheduler).
5. **Proof** — animated stat cards.
6. **Philosophy** — parallax manifesto: vanity metrics vs. booked jobs.
7. **Protocol** — sticky stacking Audit / Build / Scale with SVG/canvas motifs.
8. **Pricing** — Starter / Growth (elevated) / Market Leader.
9. **CTA + Footer** — Book a consultation, System Operational badge.

> Hero & philosophy images load from Unsplash at runtime — an internet connection is required on first paint.
