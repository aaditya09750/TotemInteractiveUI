### TOTEM TECH — MUMBAI SOFTWARE LAB & VELOCITY AI (Next.js)

![Next.js](https://img.shields.io/badge/Next.js-16.2.12-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15.1-88CE02?style=for-the-badge&logo=greensock&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-0.183.2-000000?style=for-the-badge&logo=three.dot.js&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

Official web platform for **Totem Tech** (evolving from **Totem Interactive**, Andheri West, Mumbai) built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 6**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Lenis**, and **Three.js**. Engineered around a dual-funnel corporate architecture serving both **Custom Software & Business Transformation Services** and **Velocity AI (SaaS)**.

> **Motto:** _Ruthless speed to results. Sustained value beyond initial impact._

---

## Core Architecture & Features

- **Edge-to-Edge Video Intro Preloader** — Full-viewport `totem-interactive.video.loop.Woblo.mp4` brand opener with dark obsidian gradient scrim, emerald progress bar, `Skip Intro →` action, `3.8s` auto-exit (`4.6s` failsafe), and session persistence (`totem_intro_seen_v2`).
- **Scroll-Morphing Floating Glass Header & Full-Page Progress Bar** — Fixed top bar (`Header.tsx` + `HeaderBehavior.tsx`) morphing into a floating blurred glass capsule on scroll (`> 60px` / `< 20px` hysteresis) with a live emerald reading hairline tracked against full document height (including pinned GSAP spacers via `ScrollAnimations.tsx` + `ResizeObserver`), plus mobile slide-down menu with Lenis scroll locking.
- **Dual-Funnel Hero Stage & Glowing Orb** — Full-viewport (`100dvh`) entry pairing parallax `TotemAssets` backdrops (`HeroParallax`), typewriter value proposition (`Typewriter`), Services/Velocity CTAs (`HeroDualCTA`), micro-proof metrics, and an infinite-glowing circular Hero Orb featuring `footerlogo.Woblo.png`.
- **5-Chapter Pinned Diamond Showcase (`ScrollShowcase`)** — Desktop GSAP `ScrollTrigger` pinned horizontal-storytelling showcase (`+= window.innerHeight * 3.1`) paired with responsive stacked cards below `992px`, covering Business Automation, Legacy Digitization, High-Converting Websites, Velocity AI SaaS, and Gaming Product Heritage.
- **Velocity AI Product Spotlight (`VelocitySpotlight`)** — Interactive comparison switcher (_AI Without Velocity_ vs. _With Velocity AI_) backed by verified traction metrics (`~10,000` active users, `32+` companies, `1,000s` hours saved).
- **Tabbed Proof Hub (`Our Story`, `Who We Help`, `Track Record`)** — Houses an interactive Three.js WebGL 3D Globe with custom GLSL Fresnel shaders, interactive ICP segment selector (`Growth-Stage Operators`, `Legacy & Offline Businesses`, `Founders & Product Teams`, `AI-Forward Professionals`), and animated verified metrics (`~200,000` gaming downloads, `Top 3` global publishers).
- **Anti-Agency Operating Philosophy & Dual-Track Contact Hub** — Symmetric Operating Ethos Bento (`#philosophy`), dual-funnel inquiry router (`#contact`) backed by Web3Forms + `lib/funnel-bus.ts`, dark-mode Andheri West Mumbai studio map (`ContactMap`), and studio contact channels (`ContactList`).
- **Server-First RSC Pattern** — Static shells render as React Server Components while client interactivity is pushed cleanly into leaf boundaries and `null`-returning `*Behavior.tsx` wrappers.

---

## Technology Stack

| Technology                        | Version            | Role                                                                                  |
| --------------------------------- | ------------------ | ------------------------------------------------------------------------------------- |
| Next.js                           | `16.2.12`          | App Router framework, metadata, robots/sitemap, standalone output                     |
| React                             | `19.3.1`           | Server Components by default + client interactive leaves                              |
| TypeScript                        | `6.0.3`            | Strict static typing (`strict: true`, zero `any`)                                     |
| Tailwind CSS                      | `4.3.5`            | Utility layer + CSS design token extensions (`tailwind.config.js`)                    |
| GSAP                              | `3.15.1`           | Pinned `ScrollTrigger` showcase, staggered reveals, globe transitions                 |
| Three.js                          | `0.183.2`          | Instanced WebGL 3D Globe with GLSL vertex/fragment shaders                            |
| Lenis                             | `1.3.30`           | Smooth inertia scroll synced with GSAP ticker and reduced-motion guard                |
| Lucide React                      | `1.86.0`           | Crisp UI iconography across sections, cards, and fallback pages                       |
| Google Fonts / Self-Hosted        | Poppins / Recoleta | `Poppins` (`300`/`400`/`500` via `next/font/google`) + `Recoleta` (`400`/`500` WOFF2) |
| Web3Forms                         | API                | Serverless contact submission routing (`NEXT_PUBLIC_WEB3FORMS_KEY`)                   |
| Vercel Analytics / Speed Insights | `2.0.1` / `2.1.1`  | Real User Monitoring and dual-funnel conversion event tracking                        |
| pnpm                              | `12.3.4`           | Pinned workspace package manager                                                      |

---

## Quick Start

### Local Development

```bash
# Clone the repository
git clone <totem-tech-repo-url> totem-tech-web
cd totem-tech-web

# Copy environment variables template and configure values
cp .env.example .env.local

# Install dependencies cleanly with pnpm
pnpm install

# Start development server with Turbopack
pnpm dev:turbo
```

Visit `http://localhost:3000`.

### Build & Quality Commands

```bash
pnpm typecheck   # Strict TypeScript check (--noEmit)
pnpm lint        # ESLint 9 flat config check
pnpm format      # Format codebase with Prettier
pnpm check       # Lint + Typecheck
pnpm build       # Production Next.js build
pnpm start       # Serve production build
pnpm verify      # Full format + lint + typecheck + build pipeline
```

### Docker

```bash
# Build and launch with Docker Compose
docker compose up -d --build

# Or run directly with Docker CLI
docker build -t totem-tech-web .
docker run -d -p 3000:3000 --name totem-tech-container totem-tech-web
```

See [DOCKER.md](./DOCKER.md) for the complete containerization guide.

---

## Project Structure

```
totem-tech-web/
├── app/
│   ├── globals.css                     # Tailwind v4 + Recoleta + Obsidian-Emerald CSS tokens
│   ├── layout.tsx                      # Root layout (Poppins font var, JSON-LD, Lenis, Analytics)
│   ├── page.tsx                        # Main corporate landing page + ScrollAnimations
│   ├── not-found.tsx                   # Custom branded 404 route (<NotFoundUI />)
│   ├── robots.ts                       # Dynamic robots.txt generator
│   ├── sitemap.ts                      # Dynamic XML sitemap generator
│   └── maintenance/page.tsx            # Maintenance fallback route (<MaintenanceUI />)
├── components/
│   ├── layout/                         # Site chrome & global client behaviors
│   │   ├── Preloader/                  # Video intro curtain + session skip behavior
│   │   ├── Header/                     # Scroll-morphing floating navbar + progress hairline
│   │   ├── Cursor/                     # Desktop dual-layer pointer tracker
│   │   ├── Footer.tsx                  # Brand footer + root-relative navigation anchors
│   │   ├── HeroParallax.tsx            # Ambient backdrop parallax RAF loop
│   │   ├── ScrollAnimations.tsx        # GSAP ScrollTrigger reveals + full-page progress tracking
│   │   ├── SmoothScroll.tsx            # Lenis provider wrapper
│   │   ├── Tilt.tsx                    # Perspective tilt attachment for [data-tilt] elements
│   │   ├── NotFoundUI.tsx              # 404 fallback UI
│   │   └── MaintenanceUI.tsx           # Maintenance fallback UI
│   ├── sections/                       # Landing page sections
│   │   ├── hero/HeroDualCTA.tsx        # Dual-funnel Hero actions (Services / Velocity)
│   │   ├── showcase/ScrollShowcase.tsx # 5-chapter GSAP pinned diamond showcase
│   │   ├── velocity/VelocitySpotlight.tsx # Velocity AI comparison switcher + traction metrics
│   │   ├── about/                      # Our Story (Globe), Who We Help (ICPs), Track Record
│   │   ├── cta/CTAAction.tsx           # Bottom CTA funnel router
│   │   ├── contact/                    # Dual-Track Contact Form, Studio Map, Contact List
│   │   ├── HeroSection.tsx
│   │   ├── ServiceSection.tsx
│   │   ├── VelocitySection.tsx
│   │   ├── AboutSection (via about/)
│   │   ├── CTASection.tsx
│   │   └── TestimonialSection.tsx      # Operating Philosophy & Ethos Bento
│   ├── shared/
│   │   ├── TotemLogo.tsx               # Navbar & footer brand wordmark + crest
│   │   └── structured-data.tsx         # JSON-LD injection helper
│   └── ui/                             # Globe (Three.js), Tabs, Typewriter
├── data/
│   └── constants.tsx                   # Single source of truth for copy, chapters, ICPs & contacts
├── hooks/
│   └── useLenis.ts                     # Lenis initialization synced to ScrollTrigger
├── lib/
│   ├── analytics.ts                    # Vercel Analytics dual-funnel telemetry helpers
│   ├── funnel-bus.ts                   # Cross-section Services / Velocity / Chapter pub-sub
│   ├── schema.ts                       # Organization, WebSite, Velocity & Service JSON-LD generators
│   └── utils.ts                        # Tailwind class merge helper (`cn()`)
├── public/
│   ├── llms.txt                        # AI assistant discovery specification
│   └── assets/
│       ├── TotemAssets/                # Official Totem Tech WebP/PNG visuals & loop intro MP4
│       ├── font/                       # Recoleta WOFF2 font declarations & glyphs
│       └── images/                     # SVG geometric favicon & world_alpha_mini.jpg Globe texture
├── styles/
│   └── legacy.css                      # Obsidian-Emerald CSS design tokens & section rules
├── types/
│   └── global.d.ts                     # Global window & asset module declarations
├── next.config.mjs                     # AVIF/WebP optimization, security headers, 1-year caching
├── proxy.ts                            # MAINTENANCE_MODE rewrite middleware proxy
├── tailwind.config.js                  # Tailwind tokens (`totem-*`, `Recoleta`, `Poppins`)
└── package.json                        # Manifest (`totem-tech-web`, `pnpm@12.3.4`)
```

---

## Design System

### Color Tokens (`styles/legacy.css`)

| CSS Variable        | HSL / Value                       | Usage                                       |
| ------------------- | --------------------------------- | ------------------------------------------- |
| `--bg-black`        | `hsla(0, 0%, 0%, 1)`              | Primary obsidian page ground                |
| `--bg-smoky-black`  | `hsla(0, 0%, 6%, 1)`              | Secondary dark band ground                  |
| `--bg-eerie-black`  | `hsla(0, 0%, 13%, 1)`             | Structural dividers & card strokes          |
| `--accent-emerald`  | `hsla(142, 82%, 56%, 1)`          | Brand accent, active tabs, highlights, CTAs |
| `--surface-glass`   | Subtle translucent white gradient | Card glass surface fills                    |
| `--text-white`      | `hsla(0, 0%, 100%, 1)`            | Headings & primary emphasis                 |
| `--text-light-gray` | `hsla(240, 1%, 83%, 1)`           | Editorial body copy                         |

### Typography Hierarchy

- **Display Serif (`Recoleta`)**: Self-hosted WOFF2 (`400` Regular, `500` Medium) used across headlines, chapter titles, metric figures, and brand titles (`font-weight: 400`).
- **UI & Body Sans (`Poppins`)**: Loaded via `next/font/google` (`variable: '--font-poppins'`) with crisp font smoothing (`-webkit-font-smoothing: antialiased`) scaled cleanly across `300` (body/descriptions/nav links), `400` (tabs/buttons/badges/labels), and `500` (high-contrast dark-on-emerald primary CTA).

---

## Studio Contact & Ownership

- **Studio HQ:** 1005, Shri Krishna Complex, Veera Desai Ind. Estate, Andheri West, Mumbai 400053
- **Live Deployment:** [https://totem-interactive.vercel.app/](https://totem-interactive.vercel.app/)
- **Studio Website:** [https://toteminteractive.in/](https://toteminteractive.in/)
- **Studio Email:** [info@toteminteractive.in](mailto:info@toteminteractive.in)
- **Talent Desk:** Aakash Puri — [aakashpuri@toteminteractive.in](mailto:aakashpuri@toteminteractive.in), [careers@toteminteractive.in](mailto:careers@toteminteractive.in)

---

## License

Licensed under the [MIT License](./license) — Copyright © 2026 **Totem Tech (Totem Interactive)**.
