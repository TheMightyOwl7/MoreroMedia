# Morero Media — Agent Instructions

## What this is

The portfolio website for **Morero Media** — photography by **Juvane Moonsami**. Production
domain: **moreromedia.co.za**. Built and maintained by Vertere Labs.

It is a marketing/portfolio site: work galleries, lifestyle work, about and contact. There is
no backend, no database, no auth. Content lives in `src/lib/data.ts`; galleries render from
it and from assets in `public/` and `zPictures/`.

**This is live client-facing work for a working photographer.** The site is the portfolio a
prospective client judges them by. Visual regressions are business damage, not cosmetic bugs.

## Repository naming — read this before touching anything

Three names refer to the same thing, and confusing them is the most likely way to break
something:

- The **GitHub repo** is `VertereLabs/MoreroMedia`
- The **local folder** is `JuvaneMoonsami` (the photographer's name)
- The **npm package name is `temp_next_app`** — a leftover from `create-next-app` that was
  never changed. It is not meaningful; do not use it to infer anything, and do not "fix" it
  without checking nothing depends on it.

`README.md` is still the untouched `create-next-app` boilerplate. It documents nothing about
this project. Ignore it; this file and `DEPLOYMENT_SOP.md` are the real documentation.

## Branch state

Active work is on **`seo/durban-foundation`**, not `main`. That branch carries the Durban
geo-targeting, structured data, and sitemap/robots work. If you are on `main` you are missing
it — check which branch you are on before concluding a feature is absent and rebuilding it.

## Stack

- Next.js 16 App Router, `output: 'standalone'`, React Compiler enabled
- React 19 + TypeScript
- Tailwind CSS 4 (`@tailwindcss/postcss`), shadcn-style primitives under `src/components/ui`
- framer-motion for animation, lucide-react for icons
- Security headers set in `next.config.ts` (X-Frame-Options DENY, nosniff, HSTS, referrer
  policy)

```
src/
  app/            # routes: /, /about, /contact, /work, /work/[slug], /lifestyle
                  # plus robots.ts and sitemap.ts (SEO — see guardrails)
  components/
    layout/ pages/ seo/ ui/
  lib/
    data.ts       # site content: galleries, projects, copy
    utils.js
```

## Running and verifying

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # must pass before any PR
npm run lint
```

There is **no test suite**. `npm run build` plus looking at the rendered pages is the whole
verification story, so visual checks matter more here than in a repo with tests. If you
change a gallery, a layout, or anything in `src/lib/data.ts`, view the affected pages before
opening a PR.

## Deployment

Per `DEPLOYMENT_SOP.md`: Coolify, **Dockerfile** build pack (not Nixpacks), multi-stage
`node:20-alpine`, non-root `nextjs` user, port 3000, Dockerfile at repo root. The Dockerfile
owns the whole flow — no build or start command overrides in Coolify. Build-time env vars
must be marked "Available at Buildtime" or they never reach the builder stage.

Keep `output: 'standalone'`. The Dockerfile's runner stage copies from it; removing it breaks
the deploy.

## Guardrails

- **Never commit to `main`.** Branch from `seo/durban-foundation` unless told otherwise, then
  open a PR.
- **SEO is the point of the current work.** `robots.ts`, `sitemap.ts`, structured data and
  metadata are deliberate. Do not regenerate, reformat or "clean up" them as a side effect of
  another change.
- **Do not replace or re-compress images** without instruction. They are a photographer's
  work; quality decisions are theirs.
- **Do not weaken the security headers** in `next.config.ts`.
- **Do not swap the styling approach.** Tailwind 4 + the existing primitives.
- **Contact details are real.** Do not alter contact routes, addresses or links without
  explicit instruction.

## House rules inherited from Vertere Labs

- Native `fetch()`, never axios.
- Never export non-component values from a `"use client"` module for a Server Component to
  import — the import silently becomes `undefined` at runtime.
