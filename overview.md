# Workspace

Created and maintained by Mirza Aslam Baig.

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- `artifacts/portfolio`: Mirza Aslam Baig's public portfolio plus the `/admin` panel (react-vite, single page, dark "Aurora" colours by default, with Emerald and Sunset palettes and a light theme to choose). Public content lives in `src/data/` (personalInfo, fields, caseStudies, channels, experience, courses, documents, testimonials, resume, group, tones, socialLinks); sections live in `src/components/site/`, effects in `src/components/fx/`. Documents and testimonials added in `/admin` are kept in that browser's storage and merged into the page; the testimonials section stays hidden while there are none. The résumé PDF is generated in the browser by `src/lib/generateResume.ts`. The chat popup uses fixed answers unless `VITE_N8N_WEBHOOK_URL` is set. **Content rule**: no invented numbers, certificates, testimonials or titles. **Privacy rule**: everything in `src/` ships in the public bundle, so no phone number, birth date or home address belongs there; the email address is shown only on request.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
