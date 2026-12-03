# Architecture — Totem Tech Web Platform

> Technical system design and architectural specifications for the **Totem Tech (Totem Interactive)** corporate platform covering Custom Software Services and Velocity AI (SaaS).

## Technology Stack

| Layer           | Technology                                   | Version |
| --------------- | -------------------------------------------- | ------- |
| Framework       | Next.js (App Router)                         | 16.2.12 |
| UI Runtime      | React                                        | 19.3.1  |
| Language        | TypeScript                                   | 6.0.3   |
| Styling         | Tailwind CSS 4 + Obsidian-Emerald CSS System | 4.3.5   |
| Animation       | GSAP (`ScrollTrigger`)                       | 3.15.1  |
| 3D Engine       | Three.js                                     | 0.183.2 |
| Smooth Scroll   | Lenis                                        | 1.3.30  |
| Icons           | Lucide React                                 | 1.86.0  |
| Package Manager | pnpm                                         | 12.3.4  |
| Container       | Docker                                       | 20+     |

## Architecture Pattern: Server-First RSC

The application uses a **Server-Shell + Client-Behavior** split pattern:

- **Server Components** render static HTML markup (`Preloader`, `Header`, `Footer`, `HeroSection`, `ServiceSection`, `VelocitySection`, `AboutSection`, `CTASection`, `TestimonialSection`, `ContactSection`).
- **Client Behaviors** attach imperative DOM listeners via `useEffect` and return `null` (`PreloaderBehavior`, `HeaderBehavior`, `CursorBehavior`, `HeroParallax`, `ScrollAnimations`, `Tilt`).
- **Interactive Leaves** isolate stateful UI to small boundaries (`HeroDualCTA`, `ScrollShowcase`, `VelocitySpotlight`, `Tabs`, `Typewriter`, `Globe`, `ContactForm`).

This preserves small hydration bundles, fast initial HTML delivery, and smooth GSAP ScrollTrigger pinning across desktop viewports.

## Component Architecture

```
app/layout.tsx          → Root layout (Poppins font variable, JSON-LD, Lenis, Vercel Analytics)
app/page.tsx            → Home page composing all sections & ScrollAnimations
│
├── components/layout/  → Site chrome (Video Preloader, Morphing Header, Footer, Cursor, ScrollAnimations)
├── components/sections/→ Page sections (Hero, Pinned ScrollShowcase, Velocity, About/Tabs, Ethos, Contact)
├── components/ui/      → Interactive primitives (Three.js Globe, Tabs, Typewriter)
└── components/shared/  → Shared utilities (TotemLogo, StructuredData)
```

## Client Event Routing & Analytics

- **Dual-Funnel Bus (`lib/funnel-bus.ts`)**: Typed pub/sub coordinating transitions between **Services Lab** and **Velocity AI** funnels across sections and jumping directly to pinned chapters in `ScrollShowcase`.
- **Conversion Analytics (`lib/analytics.ts`)**: Emits structured events (`funnel_cta_click`, `velocity_comparison_toggle`, `icp_segment_select`, `contact_funnel_submit`) via `@vercel/analytics`.

## Data Architecture

All corporate messaging, showcase chapters, Velocity SaaS proof points, ICP segments, track record metrics, operating pillars, and studio contacts live in `data/constants.tsx` — zero database queries, making pages statically pre-renderable at build time. Contact form submissions post client-side to Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`).

## Security

Production security headers are configured in `next.config.mjs`:

- HSTS with 2-year max-age and preload
- Content type sniffing prevention (`X-Content-Type-Options: nosniff`)
- Clickjacking protection (`SAMEORIGIN`)
- Strict referrer policy (`strict-origin-when-cross-origin`)
- Camera/microphone/geolocation permissions denied

## SEO & AI Discovery

- Dynamic `robots.txt` (`app/robots.ts`) and `sitemap.xml` (`app/sitemap.ts`)
- Machine-readable brand overview at `public/llms.txt`
- JSON-LD structured data (`Organization`, `WebSite`, `SoftwareApplication`, `Service`, `BreadcrumbList` in `lib/schema.ts`)
- OpenGraph and Twitter Card metadata backed by `TotemAssets`

## Deployment

- **Vercel**: Auto-deploys Next.js App Router with Analytics & Speed Insights
- **Netlify**: Configured via `netlify.toml` with `@netlify/plugin-nextjs`
- **Docker**: Multi-stage `Dockerfile` + `docker-compose.yml` using `output: 'standalone'`

For detailed file-level documentation, see [CONTEXT.md](./CONTEXT.md).
