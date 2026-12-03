# AGENTS.md — AI Coding Agent Guidelines & Governance

> **Repository Name:** `totem-tech-web`  
> **Organization:** Totem Tech (Totem Interactive — Mumbai, India)  
> **Framework:** Next.js 16.2.12 (App Router — Server Components by Default)  
> **UI Runtime:** React 19.3.1  
> **Language:** TypeScript 6.0.3 (`strict: true`)  
> **Package Manager:** pnpm 12.3.4

---

## 1. Master Operational Directives

1. **No Code Churn & Architectural Preservation**:
   - Never perform unsolicited refactoring of working components, styles, or single sources of truth (`data/constants.tsx`).
   - Maintain the existing **Server-Shell + Client-Behavior** component split architecture (`PreloaderBehavior`, `HeaderBehavior`, `CursorBehavior`, `ScrollAnimations`, `ScrollShowcase`).
   - Do not replace GSAP (`ScrollTrigger`), Lenis, or Three.js animations with unverified custom implementations unless explicitly requested by the user.

2. **Package Manager Mandate**:
   - Always use **pnpm** (`pnpm install`, `pnpm dev:turbo`, `pnpm build`, `pnpm typecheck`).
   - Do NOT run `npm` or `yarn` commands, which corrupt `pnpm-lock.yaml`.

3. **Strict Type Safety**:
   - TypeScript is configured with `strict: true`.
   - Never introduce `any` types or disable ESLint/TypeScript checks (`@ts-ignore`) to bypass type errors.

4. **Styling & Design Token Integrity**:
   - Design system tokens reside in `styles/legacy.css`, `tailwind.config.js`, and `app/globals.css`.
   - Palette centers on Obsidian (`--bg-black`), Smoky Black (`--bg-smoky-black`), and Totem Emerald (`--accent-emerald`).
   - Typography uses **Recoleta** (`var(--fontFamily-recoleta)`, `400`) for display titles and **Poppins** (`var(--fontFamily-poppins)`, `300`/`400`/`500` via Next.js `--font-poppins`) for body and UI text.
   - Standardize iconography on `lucide-react`.

5. **Navigation & Anchor Routing**:
   - Header and footer navigation links must use root-relative anchors (`/#service`, `/#velocity`, `/#about`, `/#philosophy`, `/#contact`) so navigation works seamlessly from any route, including `404` and `/maintenance`.
   - Cross-section interactive routing (Services/Velocity funnel switching and chapter jumps) flows through `lib/funnel-bus.ts`.

---

## 2. Component Creation & Lifecycle Rules

- **Server Components by Default**: All layout shells, static sections, footers, and page wrappers must remain pure Server Components.
- **Client Boundaries (`"use client"`)**: Push client boundaries as deep as possible down the DOM tree (`PreloaderBehavior`, `HeaderBehavior`, `CursorBehavior`, `HeroDualCTA`, `ScrollShowcase`, `VelocitySpotlight`, `ContactForm`, `Globe`, `Typewriter`).
- **Asset Hygiene**: Brand graphics and intro video live under `/public/assets/TotemAssets/`, self-hosted display fonts under `/public/assets/font/`, and the 3D Globe texture at `/public/assets/images/world_alpha_mini.jpg`.
- **Verification Protocol**: Verify changes with `pnpm typecheck` and `pnpm build` (unless the user instructs otherwise).
