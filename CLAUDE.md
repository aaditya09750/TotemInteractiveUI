# CLAUDE.md — AI Execution & Command Guide

This file provides project context and command workflows for AI coding assistants working in `totem-tech-web` (**Totem Tech / Totem Interactive**).

## Core Project Architecture

- **Framework**: Next.js 16.2.12 (App Router with Turbopack)
- **UI Engine**: React 19.3.1
- **Type Checking**: TypeScript 6.0.3 (`strict: true`)
- **Styling**: Tailwind CSS 4.3.5 + Obsidian-Emerald CSS Design System (`styles/legacy.css`)
- **Motion & 3D**: GSAP 3.15.1 (`ScrollTrigger`), Lenis 1.3.30, Three.js 0.183.2
- **Icons**: Lucide React 1.86.0
- **Package Manager**: `pnpm` (`12.3.4`)

## Common Development Commands

```bash
# Start local development server with Turbopack
pnpm dev:turbo

# Typecheck codebase without emitting JS
pnpm typecheck

# Execute ESLint 9 flat config check
pnpm lint

# Format codebase with Prettier
pnpm format

# Run lint and typecheck together
pnpm check

# Run complete verification (format, lint, typecheck, build)
pnpm verify

# Verify production build compilation
pnpm build
```

## Architectural Guidelines & Code Rules

1. **Server Components First**: Keep route entrypoints (`app/page.tsx`, `app/not-found.tsx`, `app/maintenance/page.tsx`) and static section shells server-rendered. Keep client interactivity scoped to focused leaves and `*Behavior.tsx` listeners.
2. **Single Source of Truth**: Update company copy, showcase chapters, Velocity SaaS comparisons, ICP segments, track record metrics, and contact channels in `data/constants.tsx`.
3. **Path Aliases**: Always use `@/` path aliases for root imports (e.g., `@/components/layout`, `@/lib/funnel-bus`, `@/data/constants`).
4. **No Unrequested Refactoring**: Modify only the code needed for the user's request and keep changes scoped to `TotemAssets`, `Recoleta` (`400`), and `Poppins` (`300`/`400`/`500`) visual tokens.
