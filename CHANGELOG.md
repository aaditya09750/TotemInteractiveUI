# Changelog

All notable changes to the **Totem Tech (`totem-tech-web`)** project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2026-12-04

### Added

- Full **Totem Tech (Totem Interactive)** corporate platform experience serving **Custom Software Services** and **Velocity AI (SaaS)**
- Edge-to-edge video intro preloader powered by `totem-interactive.video.loop.Woblo.mp4` with obsidian scrim, progress bar, skip action, and session skip persistence
- Scroll-morphing floating glass header (`HeaderBehavior.tsx`) with live full-document scroll progress hairline (`ScrollAnimations.tsx` + `ResizeObserver`) and mobile drawer with Lenis scroll locking
- Dual-funnel Hero section (`HeroSection.tsx`, `HeroDualCTA.tsx`) pairing parallax `TotemAssets` backdrops with an infinite-glowing circular Hero Orb
- 5-chapter GSAP `ScrollTrigger` pinned diamond showcase (`ScrollShowcase.tsx`) across Business Automation, Legacy Digitization, High-Converting Websites, Velocity AI SaaS, and Gaming Heritage (`TotemAssets` WebP chapters)
- Dedicated `VelocitySection` & `VelocitySpotlight` comparing AI Without Velocity vs. With Velocity AI alongside verified traction metrics (`~10,000` users, `32+` companies, `1,000s` hours saved)
- Tabbed proof section (`AboutSection`): **Our Story** (with 3D WebGL Globe), **Who We Help** (4 interactive partner segments), and **Track Record** (5 symmetric metric cards)
- Anti-agency **How We Work** operating ethos bento (`TestimonialSection`) and balanced **Dual-Track Contact Hub** (`ContactSection`, `ContactForm`, `ContactMap`, `ContactList`)
- Cross-section funnel routing (`lib/funnel-bus.ts`) and Vercel conversion telemetry (`lib/analytics.ts`)
- Corporate JSON-LD schemas (`Organization`, `WebSite`, `SoftwareApplication`, `Service`, `BreadcrumbList` in `lib/schema.ts`), `public/llms.txt`, and emerald geometric SVG favicon
- Rebranded project documentation (`README.md`, `ARCHITECTURE.md`, `CONTEXT.md`, `DOCKER.md`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`)

### Changed

- Rebalanced global **Poppins** font weights (`300`/`400`/`500`) wired via `--font-poppins` CSS variable with dark-mode font smoothing, while keeping **Recoleta** display headings locked at `400`
- Upgraded dependencies to React `19.3.1`, GSAP `3.15.1`, Lenis `1.3.30`, Lucide React `1.86.0`, Tailwind CSS `4.3.5`, and pnpm `12.3.4`
- Standardized UI iconography on `lucide-react` and design tokens on Obsidian + Totem Emerald (`--accent-emerald`)
- Replaced starter package identifiers, container service names, canonical domain fallbacks (`https://totem-interactive.vercel.app`), and `404` / `/maintenance` graphics cleanly with Totem Tech equivalents

### Removed

- Legacy starter brand assets, unmounted assignment notes drawer (`StrategyDrawer`), and superseded section drafts

## [2.0.0] - 2026-08-03

### Added

- Production `next.config.mjs` with security headers (HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- AVIF/WebP image optimization with 1-year immutable caching
- ESLint 9 flat config with TypeScript, React Hooks, JSX A11y, and Prettier integration
- Prettier, Husky v9 pre-commit hooks, lint-staged, and Commitlint configuration
- Dynamic `robots.txt` and `sitemap.xml` generation plus structured JSON-LD helpers
- Custom `404` and `/maintenance` pages backed by `proxy.ts` (`MAINTENANCE_MODE` toggle)
- Global `<Cursor />`, root-relative navigation anchors, Vercel Analytics, Speed Insights, and `cn()` helper (`lib/utils.ts`)
- Documentation architecture (`AGENTS.md`, `ARCHITECTURE.md`, `CONTEXT.md`, `DOCKER.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`)

## [1.0.0] - 2026-08-02

### Added

- Initial Next.js App Router foundation with Server-First RSC architecture and Server-Shell + Client-Behavior split
- Interactive 3D WebGL Globe with Three.js custom GLSL shaders
- Lenis smooth inertia scrolling, typewriter loop, Web3Forms contact integration, self-hosted Recoleta fonts, and Netlify deployment configuration
