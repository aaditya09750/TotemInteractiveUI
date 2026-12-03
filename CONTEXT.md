## CONTEXT.md — Totem Tech Technical Context & Architecture

> **Repository Name:** `totem-tech-web`  
> **Organization:** Totem Tech (Totem Interactive — Mumbai, India)  
> **Framework:** Next.js 16.2.12 (App Router — Server Components by Default)  
> **UI Runtime:** React 19.3.1  
> **Language:** TypeScript 6.0.3 (`strict: true`)  
> **Styling Engine:** Tailwind CSS 4.3.5 (`@tailwindcss/postcss`) + Obsidian-Emerald CSS Design System  
> **Animation & 3D Engine:** GSAP 3.15.1 (`ScrollTrigger`) + Three.js 0.183.2 + Custom GLSL Shaders  
> **Smooth Scroll Engine:** Lenis 1.3.30  
> **Package Manager:** pnpm 12.3.4

---

## 1. Executive Summary

**Totem Tech (`totem-tech-web`)** is the corporate web application for **Totem Tech** (evolving from **Totem Interactive**, based in Andheri West, Mumbai). Built on Next.js 16 App Router, React 19, TypeScript 6, and Tailwind CSS v4, the platform communicates two distinct business segments:

1. **Custom Software & Transformation Services:** Business Automation, Legacy Business Digitization, High-Converting Websites, Custom Software & Applications, and Product Development Partnerships.
2. **Velocity AI (SaaS):** An enterprise-ready AI productivity product serving nearly **10,000 users across 32+ companies**, saving thousands of cumulative workflow hours without prompt-engineering friction.

### Core Engineering Principles

- **Static-First Speed, Dual-Funnel Interactive Routing:** Zero backend database queries; static RSC HTML pairs with client event routing (`lib/funnel-bus.ts`) and Vercel Analytics telemetry (`lib/analytics.ts`) to guide prospects smoothly to the contact form (`Services` vs. `Velocity`).
- **Immersive Brand Motion & 3D WebGL:** Combines an edge-to-edge video opener (`totem-interactive.video.loop.Woblo.mp4`), circular infinite-glowing Hero Orb (`footerlogo.Woblo.png`), 5-chapter pinned GSAP `ScrollTrigger` showcase, full-document scroll hairline tracker (`ResizeObserver` + RAF), and a real-time Three.js WebGL Dot Globe with custom Fresnel rim lighting and hover extrusion.
- **Enterprise Security & Discovery:** Strict HSTS/frame/MIME security headers (`next.config.mjs`), dynamic `robots.txt` and `sitemap.xml`, `public/llms.txt`, and multi-entity JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `Service`, `BreadcrumbList`).

---

## 2. Complete Workspace Directory Structure

```
totem-tech-web/
├── .dockerignore                        # Excludes build outputs, lockfiles where unnecessary, and node_modules
├── .editorconfig                       # UTF-8, LF endings, 2-space indentation
├── .env.example                        # Template for MAINTENANCE_MODE, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_WEB3FORMS_KEY
├── .gitattributes                      # LF line-ending enforcement across text/code & binary asset types
├── .github/workflows/ci.yml            # GitHub Actions CI pipeline (typecheck, lint, build)
├── .gitignore                          # Excludes node_modules, .next, .env*.local, *.tsbuildinfo
├── .husky/pre-commit                   # Pre-commit hook invoking lint-staged
├── .nvmrc                              # Pinned Node.js runtime version (22)
├── .prettierignore                     # Excludes build directories and binary assets from formatting
├── .prettierrc.json                    # Prettier standards (no semicolons, single quotes, 2 spaces, printWidth 100)
├── .vscode/settings.json               # Workspace editor settings
├── AGENTS.md                           # AI agent governance rules & coding constraints
├── ARCHITECTURE.md                     # High-level technical system architecture overview
├── CHANGELOG.md                        # Semantic release notes ([3.0.0], [2.0.0], [1.0.0])
├── CLAUDE.md                           # Quick execution guide for AI coding assistants
├── CODE_OF_CONDUCT.md                  # Contributor Covenant Code of Conduct
├── CONTEXT.md                          # Complete technical specification (this document)
├── CONTRIBUTING.md                     # Contribution standards and Conventional Commits guide
├── DOCKER.md                           # Multi-stage Docker & Docker Compose deployment manual
├── Dockerfile                          # Multi-stage standalone image build (deps -> builder -> runner)
├── README.md                           # Primary project overview, features, stack, and setup
├── SECURITY.md                         # Security disclosure policy & HTTP header matrix
├── commitlint.config.cjs               # Conventional Commits enforcement
├── docker-compose.yml                  # Container orchestration (`totem-tech` service on port 3000)
├── eslint.config.js                    # ESLint 9 flat config (Next Web Vitals + Prettier)
├── license                             # MIT License (Copyright 2026 Totem Tech / Totem Interactive)
├── lint-staged.config.cjs              # Staged ESLint + Prettier automation
├── netlify.toml                        # Netlify build configuration (@netlify/plugin-nextjs)
├── next-env.d.ts                       # Next.js ambient TypeScript references
├── next.config.mjs                     # AVIF/WebP optimization, 1-year static caching, security headers
├── package.json                        # Manifest (`totem-tech-web` v3.0.0, `pnpm@12.3.4`)
├── pnpm-lock.yaml                      # Deterministic pnpm dependency lockfile
├── pnpm-workspace.yaml                 # Build approvals (`sharp`, `unrs-resolver`)
├── postcss.config.mjs                  # `@tailwindcss/postcss` setup
├── proxy.ts                            # `MAINTENANCE_MODE` rewrite middleware proxy
├── tailwind.config.js                  # Tailwind v4 extensions (`totem-*`, `Recoleta`, `Poppins`)
├── tsconfig.json                       # Strict TypeScript config (`strict: true`, `@/*` alias)
│
├── app/
│   ├── globals.css                     # Entry stylesheet (Tailwind + Recoleta + styles/legacy.css)
│   ├── layout.tsx                      # Root HTML shell, Next Poppins variable, JSON-LD, Lenis, Analytics
│   ├── page.tsx                        # Composes Preloader, Header, Tilt, ScrollAnimations & landing sections
│   ├── not-found.tsx                   # Custom 404 route (<NotFoundUI />)
│   ├── robots.ts                       # Dynamic robots.txt route handler
│   ├── sitemap.ts                      # Dynamic sitemap.xml route handler
│   └── maintenance/page.tsx            # Maintenance fallback route (<MaintenanceUI />)
│
├── components/
│   ├── index.ts
│   ├── layout/
│   │   ├── Cursor/                     # Dual-layer cursor overlay (Cursor.tsx + CursorBehavior.tsx)
│   │   ├── Header/                     # Scroll-morphing floating glass navbar + progress bar
│   │   ├── Preloader/                  # Video opener overlay (Preloader.tsx + PreloaderBehavior.tsx)
│   │   ├── Footer.tsx                  # Brand footer + root-relative anchor navigation
│   │   ├── HeroParallax.tsx            # RAF parallax transform updater for hero ambient layers
│   │   ├── MaintenanceUI.tsx           # Branded maintenance status fallback UI
│   │   ├── NotFoundUI.tsx              # Branded 404 fallback UI
│   │   ├── ScrollAnimations.tsx        # GSAP ScrollTrigger reveals, counters & full-page progress hairline
│   │   ├── SmoothScroll.tsx            # Lenis client provider wrapper
│   │   ├── Tilt.tsx                    # Interactive perspective tilt initializer ([data-tilt])
│   │   └── index.ts
│   ├── sections/
│   │   ├── hero/HeroDualCTA.tsx        # Primary/secondary funnel triggers + analytics
│   │   ├── showcase/ScrollShowcase.tsx # 5-chapter pinned desktop showcase + mobile card stack
│   │   ├── velocity/VelocitySpotlight.tsx # AI comparison tabs + Velocity SaaS traction stats
│   │   ├── about/
│   │   │   ├── AboutMeTab.tsx          # Company Story + interactive 3D WebGL Globe
│   │   │   ├── AboutSection.tsx        # Section shell wrapping <Tabs />
│   │   │   ├── AchievementsTab.tsx     # Track Record verified KPI cards (3+2 layout)
│   │   │   ├── SkillsTab.tsx           # Who We Help (4 ICP partner segments selector)
│   │   │   └── index.ts
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx         # Dual-track Web3Forms form subscribed to funnel-bus
│   │   │   ├── ContactList.tsx         # Studio address, official channels & talent desk
│   │   │   ├── ContactMap.tsx          # Dark-mode Andheri West Google Maps iframe
│   │   │   ├── ContactSection.tsx      # Balanced 2-column conversion hub
│   │   │   └── index.ts
│   │   ├── cta/CTAAction.tsx           # Closing CTA action buttons routed to #contact
│   │   ├── CTASection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServiceSection.tsx
│   │   ├── TestimonialSection.tsx      # How We Work / 4-pillar Operating Philosophy Bento
│   │   ├── VelocitySection.tsx
│   │   └── index.ts
│   ├── shared/
│   │   ├── TotemLogo.tsx               # Reusable logo + crest component (`header` / `footer` variants)
│   │   ├── structured-data.tsx         # Safe `<script type="application/ld+json">` renderer
│   │   └── index.ts
│   └── ui/
│       ├── Globe.tsx                   # Three.js WebGL instanced dot globe + GLSL shaders
│       ├── Tabs.tsx                    # Tab switcher emitting `totem:layout-change`
│       ├── Typewriter.tsx              # StrictMode-safe hero headline cycling typewriter
│       └── index.ts
│
├── data/
│   └── constants.tsx                   # Typed data source (nav, hero, chapters, Velocity, story, ICPs, metrics, ethos, contact)
├── hooks/
│   └── useLenis.ts                     # Initializes Lenis (`window.__lenis`), synced to GSAP ticker & reduced motion
├── lib/
│   ├── analytics.ts                    # Typed Vercel Analytics event dispatchers
│   ├── funnel-bus.ts                   # Custom pub/sub bridging hero/showcase/CTA actions to contact form
│   ├── schema.ts                       # Structured data generators (`Organization`, `WebSite`, `Velocity`, `Service`)
│   └── utils.ts                        # `cn()` (`clsx` + `tailwind-merge`)
├── public/
│   ├── llms.txt                        # LLM-readable summary of Totem Tech segments & contacts
│   └── assets/
│       ├── TotemAssets/                # Official Totem visuals (`Woblo` PNG/WebP) + intro video MP4
│       ├── font/
│       │   ├── font.css                # Recoleta `@font-face` declarations (`400`, `500`)
│       │   └── recoleta/               # `recoleta-regular.woff2`, `recoleta-medium.woff2`
│       └── images/
│           ├── favicon.svg             # Geometric green Totem emblem favicon
│           └── world_alpha_mini.jpg    # Equirectangular dot map sampled by `Globe.tsx`
├── styles/
│   └── legacy.css                      # Obsidian-Emerald CSS tokens, component rules & breakpoints
└── types/
    └── global.d.ts                     # `window.__lenis` global typing + module declarations
```

---

## 3. Complete Technology & Dependency Matrix (`package.json`)

### Production Dependencies

1. **`next` (`16.2.12`)** — App Router framework with SSR/SSG, metadata routes, and standalone build output.
2. **`react` (`19.3.1`)** & **`react-dom` (`19.3.1`)** — React 19 UI runtime with Server Components by default.
3. **`three` (`^0.183.2`)** — WebGL engine powering the interactive 3D Globe (`components/ui/Globe.tsx`).
4. **`gsap` (`^3.15.1`)** — ScrollTrigger pinned showcase choreography, reveal timelines, counters, and globe camera tweening.
5. **`lenis` (`^1.3.30`)** — Smooth inertia scrolling synchronized with `ScrollTrigger.update` via `hooks/useLenis.ts`.
6. **`lucide-react` (`^1.86.0`)** — Standard UI icon library across hero, showcase, Velocity, ICPs, philosophy, contact, and fallback UIs.
7. **`react-icons` (`^5.7.0`)** — Additional brand/UI icon support retained in dependencies.
8. **`class-variance-authority` (`^0.7.1`)**, **`clsx` (`^2.1.1`)**, **`tailwind-merge` (`^3.7.3`)** — Conditional class and variant utilities.
9. **`@vercel/analytics` (`^2.0.1`)** & **`@vercel/speed-insights` (`^2.1.1`)** — RUM metrics and dual-funnel conversion event tracking.

### Development Dependencies

- **`typescript` (`^6.0.3`)** with `@types/node` (`^24.19.4`), `@types/react` (`^19.3.3`), `@types/react-dom` (`^19.3.0`), `@types/three` (`^0.183.1`)
- **`tailwindcss` (`^4.3.5`)**, **`@tailwindcss/postcss` (`^4.3.5`)**, **`postcss` (`^8.5.34`)**, **`autoprefixer` (`^10.7.1`)**
- **`eslint` (`^9.39.5`)**, **`eslint-config-next` (`16.2.12`)**, **`eslint-config-prettier` (`^10.1.9`)**, **`eslint-plugin-jsx-a11y` (`^6.10.2`)**, **`eslint-plugin-react` (`^7.37.5`)**, **`eslint-plugin-react-hooks` (`^5.2.0`)**
- **`prettier` (`^3.10.1`)**, **`husky` (`^9.1.7`)**, **`lint-staged` (`^16.4.0`)**, **`@commitlint/cli` (`^20.5.3`)**, **`@commitlint/config-conventional` (`^20.5.3`)**

---

## 4. Configuration Specifications

### A. Next.js ([next.config.mjs](./next.config.mjs))

- **Image Optimization**: `["image/avif", "image/webp"]`, responsive breakpoints `[640, 750, 828, 1080, 1200, 1920, 2048]`, `minimumCacheTTL: 31536000`.
- **Global Security Headers (`/(.*)`)**: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **Static Caching**: `Cache-Control: public, max-age=31536000, immutable` on `/assets/images/:path*` and `/assets/font/:path*`.

### B. Environment Variables ([.env.example](./.env.example))

- `MAINTENANCE_MODE`: Set `"true"` to rewrite requests via [proxy.ts](./proxy.ts) to `/maintenance` (`Retry-After: 3600`).
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL (defaults to `https://totem-interactive.vercel.app`).
- `NEXT_PUBLIC_WEB3FORMS_KEY`: Access key used by [ContactForm.tsx](./components/sections/contact/ContactForm.tsx).

---

## 5. Design System & Typography ([styles/legacy.css](./styles/legacy.css))

### A. Typography

- **Recoleta (Display Serif)** — Self-hosted WOFF2 in `public/assets/font/recoleta/` (`400` Regular, `500` Medium). Headings (`.title`, `.service-card .card-title`) are pinned at `400`.
- **Poppins (Body & UI Sans)** — Loaded via `next/font/google` (`variable: '--font-poppins'`, weights `300`, `400`, `500`, `600`) and mapped to `--fontFamily-poppins: var(--font-poppins), 'Poppins', sans-serif;`. Dark-mode font smoothing (`-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility;`) is enabled on `body` alongside `--weight-regular: 300` and `--weight-medium: 400`.

### B. Core HSL Palette Tokens (`:root`)

- `--bg-black`: `hsla(0, 0%, 0%, 1)`
- `--bg-smoky-black`: `hsla(0, 0%, 6%, 1)`
- `--bg-eerie-black`: `hsla(0, 0%, 13%, 1)`
- `--bg-jet`: `hsla(0, 0%, 18%, 1)`
- `--bg-rich-black-fogra-29`: `hsla(229, 23%, 9%, 1)`
- `--accent-emerald`: `hsla(142, 82%, 56%, 1)`
- `--accent-emerald-soft`: `hsla(142, 85%, 52%, 0.12)`
- `--accent-emerald-border`: `hsla(142, 85%, 52%, 0.35)`
- `--text-white`: `hsla(0, 0%, 100%, 1)`
- `--text-light-gray`: `hsla(240, 1%, 83%, 1)`

---

## 6. Central Content Manifest ([data/constants.tsx](./data/constants.tsx))

- **`navItems`**: `Solutions` (`/#service`), `Velocity` (`/#velocity`), `Who We Help` (`/#about`), `Ethos` (`/#philosophy`), `Contact` (`/#contact`).
- **`heroData`**: Eyebrow pill, static/typewriter headline phrases, supporting statement, Services/Velocity CTAs, and micro-proof pills (`~200K Downloads`, `Top 3 Global Publishers`, `~10K Velocity Users`).
- **`showcaseChapters`** (`5` chapters mapped to `TotemAssets/*.webp`): Business Automation (`game.Woblo.webp`), Legacy Digitization (`banner.Woblo.webp`), High-Converting Websites (`webdev.Woblo.webp`), Velocity AI SaaS (`1Saas.Woblo.webp`), and Gaming Product Heritage (`designcon.Woblo.webp`).
- **`velocityData`**: Side-by-side comparison (_AI Without Velocity_ vs. _With Velocity AI_) and traction cards (`~10,000` users, `32+` companies, `1,000s` hours saved).
- **`companyStory`, `totemICPs` (4 segments), `verifiedMetrics` (5 cards), `totemPhilosophy` (4 operating pillars)**
- **`totemContact`**: Dual-funnel topic chips, studio HQ address (`1005, Shri Krishna Complex, Veera Desai Ind. Estate, Andheri West, Mumbai 400053`), public studio channels (`toteminteractive.in`, `info@toteminteractive.in`), and Talent Desk (`aakashpuri@toteminteractive.in`, `careers@toteminteractive.in`).

---

## 7. Key Client Systems

1. **Full-Page Scroll Progress Hairline ([ScrollAnimations.tsx](./components/layout/ScrollAnimations.tsx))**: Tracks `[data-scroll-progress]` using live `window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)` inside coalesced `requestAnimationFrame` listeners across `scroll`, `resize`, `totem:layout-change`, `document.fonts.ready`, and `ResizeObserver(document.body)`, staying accurate across pinned GSAP spacers and tab height changes.
2. **Server-Shell + Client-Behavior Chrome**: `Preloader` (3.8s video opener with `Skip Intro` & session cache), `Header` (60px/20px morphing hysteresis + mobile dropdown), and `Cursor` ship static server markup paired with zero-render `*Behavior.tsx` client hooks.
3. **Three.js WebGL Dot Globe ([Globe.tsx](./components/ui/Globe.tsx))**: Samples land coordinates from `world_alpha_mini.jpg` into an `InstancedMesh` rendered with custom GLSL Fresnel and hover-extrusion shaders.
4. **TypeScript & Asset Declarations ([types/global.d.ts](./types/global.d.ts))**: Declares `window.__lenis` alongside CSS/media module declarations.
