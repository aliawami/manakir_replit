# Workspace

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
- **Mobile**: Expo (React Native) — Manakir beauty marketplace app

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Manakir App (artifacts/mobile)

- **Purpose**: Female-only beauty marketplace for Saudi Arabia connecting women with salons and freelance beauty artists
- **Design**: Luxury-feminine aesthetic with RTL Arabic-first layout
- **Colors**: Rose gold (#B76E79), warm cream (#FFF8F0), deep plum (#4A1942), charcoal (#2D2D2D)
- **Typography**: Tajawal Arabic font (400/500/700 weights)
- **Navigation**: 5 bottom tabs — Home, Search, Bookings, Wallet, Profile
- **State**: AsyncStorage for bookings and wallet persistence, React Context for shared state
- **Screens**: Home (hero + categories + artists + services), Search (filter + full-text), Bookings (filter by status), Wallet (balance + top-up + transactions), Profile (stats + menu), Service Detail (date/time picker + booking)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
