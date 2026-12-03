### DOCKER CONTAINERIZATION & DEPLOYMENT GUIDE (Totem Tech)

![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker_Compose-v2-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22--alpine-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12.3.4-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16.2.12-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Alpine Linux](https://img.shields.io/badge/Alpine_Linux-3.21-0D597F?style=for-the-badge&logo=alpinedotlinux&logoColor=white)

Containerization and deployment command reference for the **Totem Tech (`totem-tech-web`)** Next.js application using Docker and Docker Compose.

**Organization:** Totem Tech (Totem Interactive — Mumbai, India)  
**Framework:** Next.js 16.2.12 (App Router — Standalone Production Output)  
**Package Manager:** pnpm 12.3.4 (Corepack Enabled)

---

## Core Container Features

**Multi-Stage Build Pipeline** — Uses the 3-stage [Dockerfile](./Dockerfile) (`deps`, `builder`, `runner`) to separate dependency installation, production compilation, and runtime serving for a compact image footprint.

**Standalone Next.js Output** — Compiles with `output: 'standalone'` (`next.config.mjs`), shipping only the runtime server and required traces without build-time dev dependencies.

**Non-Root Security Hardening** — Runs under the restricted `nextjs:nodejs` user (`UID/GID 1001`) instead of `root`.

**Automated Docker Compose Workflow** — Configured via [docker-compose.yml](./docker-compose.yml) for single-command container startup (`totem-tech`), port mapping (`3000:3000`), and `unless-stopped` restarts.

---

## Container Stack

| Technology / Layer | Version   | Purpose in Container Setup                          |
| :----------------- | :-------- | :-------------------------------------------------- |
| **Docker Engine**  | 24.x+     | Core containerization runtime                       |
| **Docker Compose** | v2.x      | Single/multi-service container orchestration        |
| **Alpine Linux**   | 3.21      | Lightweight Linux base image                        |
| **Node.js**        | 22-alpine | Production JS server runtime                        |
| **pnpm**           | 12.3.4    | Workspace package manager enabled via Corepack      |
| **Next.js**        | 16.2.12   | App Router compiled to standalone production server |

---

## Multi-Stage Docker Architecture

Defined in [Dockerfile](./Dockerfile):

```
┌─────────────────────────────────────────────────────────┐
│ Stage 1: deps (node:22-alpine)                          │
│ ├── Enable Corepack & prepare pnpm@12.3.4               │
│ └── Copy package.json, pnpm-lock.yaml -> pnpm install   │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│ Stage 2: builder (node:22-alpine)                       │
│ ├── Copy node_modules from Stage 1                      │
│ └── Copy source files -> RUN pnpm build                 │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│ Stage 3: runner (node:22-alpine) — FINAL IMAGE          │
│ ├── Create non-root system user (nextjs:1001)           │
│ ├── Copy public/, standalone server & .next/static      │
│ └── CMD ["node", "server.js"]                           │
└─────────────────────────────────────────────────────────┘
```

---

## Quick Start Guide

### Using Docker Compose (Recommended)

```bash
# Build and start in detached mode
docker compose up -d --build

# Follow live logs
docker compose logs -f

# Stop and remove containers
docker compose down
```

Open **[http://localhost:3000](http://localhost:3000)** once running.

### Manual Docker CLI Workflow

```bash
# 1. Build production image
docker build -t totem-tech-web .

# 2. Run container on port 3000
docker run -d -p 3000:3000 --name totem-tech-container totem-tech-web

# 3. Tail logs
docker logs -f totem-tech-container

# 4. Stop and remove container
docker rm -f totem-tech-container
```

---

## Command Reference

### Container Operations

| Command                             | Description                                       |
| :---------------------------------- | :------------------------------------------------ |
| `docker compose up -d`              | Starts `totem-tech` service in background mode    |
| `docker compose up -d --build`      | Rebuilds image and recreates container            |
| `docker compose down`               | Stops and removes Compose containers and networks |
| `docker compose restart`            | Restarts running `totem-tech` container           |
| `docker compose ps`                 | Lists Compose container status                    |
| `docker stop totem-tech-container`  | Gracefully stops the named container              |
| `docker start totem-tech-container` | Starts a stopped container                        |
| `docker rm -f totem-tech-container` | Force-stops and removes the container             |

### Image & Diagnostics

| Command                                   | Description                                     |
| :---------------------------------------- | :---------------------------------------------- |
| `docker build -t totem-tech-web .`        | Builds production image tagged `totem-tech-web` |
| `docker rmi totem-tech-web`               | Removes local `totem-tech-web` image            |
| `docker image inspect totem-tech-web`     | Inspects layers and metadata                    |
| `docker logs -f totem-tech-container`     | Streams stdout/stderr logs                      |
| `docker exec -it totem-tech-container sh` | Opens an interactive shell inside the container |
| `docker stats`                            | Live CPU, memory, and network telemetry         |

---

## Environment Variables

Configure via [docker-compose.yml](./docker-compose.yml) or `-e` flags during `docker run`:

| Variable               | Default / Example                      | Description                                         |
| :--------------------- | :------------------------------------- | :-------------------------------------------------- |
| `NODE_ENV`             | `production`                           | Sets Next.js production runtime mode                |
| `PORT`                 | `3000`                                 | Server listening port inside container              |
| `HOSTNAME`             | `0.0.0.0`                              | Binds server to all network interfaces              |
| `MAINTENANCE_MODE`     | `false`                                | Set `true` to rewrite site routes to `/maintenance` |
| `NEXT_PUBLIC_SITE_URL` | `https://totem-interactive.vercel.app` | Canonical origin used in metadata, sitemap & schema |

### Maintenance Preview Example

```bash
docker run -d \
  -p 8080:3000 \
  -e NODE_ENV=production \
  -e MAINTENANCE_MODE=true \
  --name totem-tech-maintenance \
  totem-tech-web
```

---

## Troubleshooting & Verification

### Alternate Host Port (`8080`)

```bash
docker run -d -p 8080:3000 --name totem-tech-container totem-tech-web
```

### Health Checks

```bash
curl -I http://localhost:3000
docker ps --filter "name=totem-tech"
docker logs totem-tech-container
```
