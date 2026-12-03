# Contributing to Totem Tech Web Platform

Thank you for contributing to `totem-tech-web`! This guide covers local development, commit standards, and pull request checks.

## Prerequisites

- **Node.js**: v22+ (see `.nvmrc`)
- **pnpm**: v12.3.4 (pinned via the `packageManager` field)
- **Docker**: v20+ (optional — for containerized deployment)

## Getting Started

```bash
# Clone the repository
git clone <totem-tech-repo-url> totem-tech-web
cd totem-tech-web

# Install dependencies
pnpm install

# Start development server with Turbopack
pnpm dev:turbo
```

## Development Workflow

### Scripts

| Command          | Description                             |
| ---------------- | --------------------------------------- |
| `pnpm dev`       | Start development server                |
| `pnpm dev:turbo` | Start development server with Turbopack |
| `pnpm build`     | Production build                        |
| `pnpm start`     | Serve production build                  |
| `pnpm lint`      | Run ESLint                              |
| `pnpm typecheck` | Run TypeScript type checking            |
| `pnpm format`    | Format all files with Prettier          |
| `pnpm check`     | Run lint + typecheck                    |
| `pnpm verify`    | Run format + lint + typecheck + build   |

### Commit Messages

This project enforces [Conventional Commits](https://www.conventionalcommits.org/) via commitlint:

```
type(scope): description
```

**Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`

**Examples**:

```bash
feat(showcase): refine 5-chapter pinned rotator transitions
fix(ui): sync scroll progress bar to full document height
docs(readme): align architecture docs with Totem Tech platform
refactor(contact): streamline dual-track funnel routing
```

### Pre-commit Hooks

Husky runs `lint-staged` before every commit:

1. **ESLint** — Lints and auto-fixes staged `.ts` and `.tsx` files
2. **Prettier** — Formats staged `.ts`, `.tsx`, `.json`, `.md`, and `.css` files

### Code Style

- **TypeScript**: Strict mode enabled (`strict: true`, zero `any`)
- **Formatting**: Prettier (no semicolons, single quotes, trailing commas)
- **Linting**: ESLint 9 flat config with React Hooks, JSX A11y, and Prettier integration

## Pull Request Process

1. Create a focused branch from `main`
2. Follow the guidelines in `AGENTS.md` (Server-First RSC, `pnpm`, Obsidian-Emerald tokens)
3. Ensure `pnpm check` passes without warnings
4. Ensure `pnpm build` succeeds cleanly
5. Open a PR summarizing visual/behavioral changes clearly
