# Next.js — Learning Repository

This repository is for learning Next.js. The goal is to help you understand the framework, follow a short roadmap, and get hands-on practice with pages, routing, data fetching, API routes, styling, and deployment.

## What is Next.js?

Next.js is a React framework for building production-ready, server-rendered, and statically generated web applications. It provides routing, pre-rendering, API routes, and built-in performance optimizations out of the box.

## Why learn Next.js?

- Hybrid rendering: static generation (SSG) and server-side rendering (SSR).
- Fast developer experience with file-system routing and built-in CSS support.
- Easy deployments (Vercel, Netlify, etc.).
- API routes for building backend endpoints inside the same project.

## Prerequisites

- Basic knowledge of JavaScript and React (components, hooks, props, state).
- Node.js (LTS recommended) and npm or yarn installed.

## Quick start

Create a new Next.js app (recommended):

```powershell
npx create-next-app@latest my-next-app
cd my-next-app
npm run dev
```

This will start the development server at http://localhost:3000.

If you already have this repository cloned, you can add Next.js by running the same command inside this folder or create your app elsewhere and copy over the files.

## Common scripts (package.json)

```powershell
npm run dev      # start dev server
npm run build    # build for production
npm run start    # start built app
npm run lint     # run linter (if configured)
```

## Common folder structure

Below is a commonly used, scalable structure for a Next.js (App Router) project. Use it as a reference and keep only what you need.

```text
.
├─ .github/                 # GitHub workflows, issue templates (optional)
├─ .vscode/                 # Editor settings/tasks (optional)
├─ public/                  # Static assets served from "/"
│   └─ images/              # Images, favicons, OG images, etc.
├─ app/                     # App Router: routes, layouts, metadata
│   ├─ (marketing)/         # Route group (optional)
│   ├─ api/                 # Route handlers (serverless endpoints)
│   │   └─ hello/route.ts   # Example API route
│   ├─ layout.tsx           # Root layout
│   ├─ page.tsx             # Root page
│   ├─ error.tsx            # Error boundary for root segment (optional)
│   ├─ loading.tsx          # Loading UI for root segment (optional)
│   ├─ not-found.tsx        # 404 for root segment (optional)
│   ├─ robots.ts            # Robots.txt via code (optional)
│   └─ sitemap.ts           # Sitemap via code (optional)
├─ components/              # Reusable UI components
├─ lib/                     # Server/client utilities, data access, config
├─ styles/                  # Global/PostCSS/Tailwind styles (if not in app/)
├─ hooks/                   # Reusable React hooks (client)
├─ utils/                   # Non-React helpers (date, formatting, etc.)
├─ types/                   # TypeScript types and interfaces
├─ prisma/                  # Prisma schema & migrations (optional)
├─ scripts/                 # One-off scripts (seeding, codegen, etc.)
├─ tests/                   # Unit/integration tests (optional)
├─ e2e/                     # End-to-end tests (Playwright/Cypress) (optional)
├─ eslint.config.mjs        # ESLint flat config
├─ next.config.ts           # Next.js config
├─ postcss.config.mjs       # PostCSS/Tailwind config (if used)
├─ tsconfig.json            # TypeScript config
├─ package.json             # Dependencies and scripts
├─ .env.example             # Example env vars (never commit real .env)
└─ README.md                # Project docs
```

Notes and tips:

- App Router is under `app/`. Each folder with `page.tsx` becomes a route. Use `layout.tsx` for shared UI and metadata.
- For API endpoints, create handlers under `app/api/<route>/route.ts`.
- Co-locate segment-specific components inside their route folder when it increases clarity.
- Keep global CSS in `app/globals.css` or `styles/` depending on preference.
- Add `.env.local` for secrets (not committed) and keep a sanitized `.env.example` documented.
- If your project grows, consider `route groups` (e.g., `(marketing)`, `(app)`) to organize complex trees without affecting URLs.

Minimal variant (good for prototypes):

```text
.
├─ public/
├─ app/
│   ├─ layout.tsx
│   └─ page.tsx
├─ components/
├─ lib/
├─ next.config.ts
├─ tsconfig.json
├─ package.json
└─ README.md
```

If you use the Pages Router (older style), replace `app/` with `pages/` and use `pages/api/` for API routes.
