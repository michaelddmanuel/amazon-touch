# Amazon Touch — NFC Tap-to-Refill

Walk up to an NFC zone in your home, tap, and reorder household essentials in under 10 seconds. No wake word, no barcode scanning.

This monorepo implements the blueprint in [06 — Amazon Touch (NFC Tap-to-Refill).md](06%20%E2%80%94%20Amazon%20Touch%20(NFC%20Tap-to-Refill).md).

## Workspace layout

```
apps/
  mobile/    Expo SDK 54 app (Expo Router, RN). Rebuilt Amazon home + tap-to-refill.
  web/       Next.js (App Router) marketing site + interactive tap-to-refill demo.
packages/
  tokens/    Untitled UI-style design tokens (colors, spacing, radii, type, shadows).
  core/      Framework-agnostic domain: zones, catalog, refill intelligence, guardrails.
supabase/    Postgres schema, RLS policies, and seed data.
```

`tokens` and `core` are plain-TypeScript packages shared by **both** the mobile app and
the website, so the design system and the "refill brain" stay identical across surfaces.

## Prerequisites

- Node 20+
- pnpm 9 (`corepack enable` or `npm i -g pnpm`)
- Supabase CLI (for the backend) + Docker Desktop
- For the mobile app on a device: Expo Go (managed) — NFC uses a simulation fallback so
  the demo runs on web and simulators too.

## Install

```bash
pnpm install
```

## Run

```bash
# Website (Next.js) — marketing + interactive demo at /demo
pnpm web

# Mobile app (Expo) — press w for web, i for iOS, a for Android
pnpm mobile
pnpm mobile:web

# Backend (Supabase local stack)
pnpm db:start      # boots Postgres + Studio + Auth (Docker)
pnpm db:reset      # applies migrations + seed.sql
pnpm db:status     # prints local URLs + anon/service keys
```

## Typecheck everything

```bash
pnpm typecheck
```

## NFC note

A real tap opens the deep link `amazontouch://zone/<zoneId>`, which Expo Router maps to
the zone refill sheet. On web/simulators (and Expo Go) we simulate the tap from the Touch
Refill strip. To ship real tag reads, add `react-native-nfc-manager` + its config plugin
and build a dev client — the `useNfc` hook in [apps/mobile/src/nfc.ts](apps/mobile/src/nfc.ts)
is the single swap-in point.

## Environment

Copy the example env for the website and fill in your local Supabase keys
(`pnpm db:status`):

```bash
cp apps/web/.env.example apps/web/.env.local
```
