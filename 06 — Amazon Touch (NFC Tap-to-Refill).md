# 06 - Amazon Touch

### Reimagined Amazon App Home + NFC Tap-to-Refill Demo

> A fresh Amazon-style app concept focused on one thing done extremely well: walk up to an NFC zone in your home, tap, and reorder household essentials in under 10 seconds. No wake word, no barcode scanning.

Status: Scaffolded — full monorepo built (Expo + Next.js + Supabase)  
Type: Vibe-coding springboard  
Date: 2026-06-22

---

## Implementation Status (built)

The blueprint has been scaffolded into a working pnpm monorepo. See [README.md](README.md) to run it.

```
apps/mobile   Expo SDK 54 app — rebuilt Amazon home + NFC tap-to-refill flow
apps/web      Next.js (App Router) marketing site + interactive /demo
packages/tokens  Untitled UI design tokens (shared mobile + web)
packages/core    Zones, catalog, refill intelligence + guardrails (shared brain)
supabase/        Postgres schema, RLS policies, seed data
```

Verified: all packages typecheck, the Next.js production build passes, the Expo
web bundle exports (729 modules), and the Supabase stack applies migrations + seed
(22 products, 5 zones, household + members, sample order). The local stack runs on
ports `545xx` (see `supabase/config.toml`) to avoid clashing with other projects.

What's wired now:
- Tap a zone (NFC simulated on web/sim) → prefilled smart refill sheet.
- Fast / Cheap / Simple modes with live per-mode totals + ETA.
- Hybrid confirm: trusted + in-budget items place instantly; new / pricey / over-cap
  baskets require a quick confirm.
- Predicted "running low" items, Quick Bundles, household activity, auto-coupons.
- Order confirmation + receipt; in-memory store on mobile, Supabase schema for persistence.

Next to wire: real `react-native-nfc-manager` tag reads (dev build), and connecting
the apps to live Supabase reads/writes (the client is stubbed in
[apps/web/lib/supabaseClient.ts](apps/web/lib/supabaseClient.ts)).

---

## 0. Decisions Locked (from brainstorm)

- App type: New standalone app concept (we rebuild the Amazon home screen ourselves, since we are not integrating the real Amazon app).
- Scope for demo: Rebuild the home screen, then showcase the new Touch refill capability.
- Primary magic moment: Tap an NFC zone -> app surfaces the right items -> user selects what to refill -> choose fast or cheap -> confirm.
- No voice / no wake word.
- No barcode scanning.
- Speed target: under 10 seconds from tap to placed order.
- Basket style: hybrid (instant for trusted items, quick confirm for others).
- Touch surfaces: NFC zones, lock screen and home screen widgets, Apple Watch one-tap.
- Household: supports both solo and shared household modes.
- Guardrails: max basket budget alert, approved brand list, auto-apply coupons.

Locked implementation requirements:
- Design system: Untitled UI (components, icons, tokens) across app and web.
- Mobile framework: Expo SDK 54.

---

## 1. Product Vision

Most reorder friction is not search. It is the 12 taps to repurchase something you already know you want.

Amazon Touch removes that by anchoring reordering to physical home zones:
- Bathroom zone -> toilet paper, hand soap, cleaning.
- Kitchen zone -> dish soap, paper towels, trash bags, staples.
- Laundry zone -> detergent, softener.
- Pet zone -> food, litter.
- Nursery zone -> diapers, wipes.

Tap the zone, and the app already knows the likely refill set. You confirm and go.

---

## 2. The Core Magic Flow (Demo Centerpiece)

```mermaid
graph TD
  T[Tap NFC Zone] --> S[App Opens Refill Sheet for That Zone]
  S --> L[Smart Refill List Prefilled]
  L --> P[User Selects Items to Refill]
  P --> M[Choose Mode: Fast or Cheap or Simple]
  M --> R{Trusted Item?}
  R -- Yes --> X[Instant Place Order]
  R -- No --> C[Quick Confirm Then Place]
  X --> D[Confirmation + ETA + Receipt]
  C --> D
```

Flow rules:
- Under 10 seconds path: tap -> confirm -> done.
- Mode selector is simple: Fast, Cheap, Simple.
  - Fast: fastest delivery option.
  - Cheap: lowest trusted total.
  - Simple: best balance default.

---

## 3. Rebuilt Amazon Home Screen (Concept)

## 3.1 Home goals
- Familiar Amazon feel, but cleaner and refill-first.
- Surface reorder value immediately.
- Make the Touch feature discoverable.

## 3.2 Home layout blocks
1. Top bar
   - Account/household switcher
   - Address + delivery context
   - Search (secondary, not the hero)
2. Touch Refill strip (hero)
   - Zone shortcuts: Bathroom, Kitchen, Laundry, Pet, Nursery
   - "Tap a zone or scan a Touch tag"
3. Predicted Refills
   - "Running low" predicted items with confidence
   - One-tap add
4. Quick Bundles
   - Bathroom Refill, Kitchen Refill, Pet Refill
   - One-tap bundle add
5. Household Activity
   - "Sam reordered paper towels yesterday"
   - Prevent duplicate buying
6. Deals on your staples
   - Auto-coupon and savings on items you actually buy

## 3.3 Visual direction
- Untitled UI components and icons.
- Calm, high-contrast, big touch targets.
- Status and savings shown clearly.

---

## 4. NFC Zone System

## 4.1 What an NFC zone is
- A small Amazon Touch sticker placed in a home area.
- Encodes a zone id that maps to a refill profile.

## 4.2 Tap behavior
- Tap with phone -> deep link opens app to that zone refill sheet.
- Sheet shows:
  - zone name,
  - predicted refill items,
  - last ordered date,
  - quantity controls,
  - mode selector (Fast/Cheap/Simple),
  - place button.

## 4.3 Zone setup flow
- Add zone -> name it -> assign categories -> assign default items.
- Optional: link zone to a household member or shared.

## 4.4 Fallback if no NFC
- Same sheet reachable from Touch Refill strip on home screen.
- Apple Watch and widgets can trigger same zone sheet.

---

## 5. Touch Surfaces

1. NFC zones
- Primary physical trigger.

2. Lock screen widget
- "Refill Kitchen" quick action.

3. Home screen widget
- Top zones + predicted low items.

4. Apple Watch app
- One-tap refill for top zone or last basket.
- Confirm on wrist for trusted items.

5. Optional smart button (future)
- Dedicated press for a single zone bundle.

---

## 6. Smart Refill Intelligence

Signals used (no scanning needed):
- Purchase history.
- Usage-rate prediction (estimate run-out date).
- Manual favorites and presets.
- Calendar/routine context (weekends, guests, holidays).

Outputs:
- Predicted low items with confidence score.
- Zone-specific recommended refill list.
- Duplicate prevention across household.

---

## 7. Guardrails and Trust

Spend controls:
- Max basket budget alert before placing.
- Approved brand list (only buy trusted brands).
- Auto-apply coupons and deals.

Confirmation logic (hybrid):
- Trusted, low-cost, frequent item -> instant buy allowed.
- New, high-cost, or unusual quantity -> quick confirm required.

Household control:
- Shared mode shows who ordered what.
- Optional approval for high-cost orders (configurable).

---

## 8. Roles and Household Model

1. Household Owner
- Manages members, budgets, approved brands, zones.

2. Adult Member
- Can order, can be required to confirm high-cost items.

3. Limited Member (teen/roommate)
- Can request or order within limits.

4. Guest (temporary)
- Time-bound access, restricted ordering.

Account modes:
- Solo mode (single user).
- Household mode (shared graph + duplicate prevention).

---

## 9. User Stories

Primary user:
- As a busy user, I want to tap a zone and reorder in seconds so I never run out of essentials.
- As a budget-aware user, I want spend caps and approved brands so reorders stay controlled.
- As a household member, I want to see if someone already reordered so we avoid duplicates.

Household owner:
- As an owner, I want to set zones and budgets so the home runs on autopilot.
- As an owner, I want approval on expensive orders so spending stays safe.

Watch/widget user:
- As a watch user, I want a one-tap refill for my top zone so I can order hands-free without voice.

---

## 10. Tech Stack

Mobile app:
- Expo SDK 54
- Expo Router
- TypeScript
- Expo NFC handling via supported native module / config plugin
- TanStack Query + Zustand
- Untitled UI design system adapted for React Native

Companion web (concept/demo + marketing):
- Next.js (App Router)
- Untitled UI component and token system
- Interactive demo of tap-to-refill

Backend:
- Supabase (Postgres, Auth, Realtime, Storage, Edge Functions)
- RLS for household and member scoping
- Edge functions for reorder logic, guardrail checks, coupon application

Delivery/release:
- GitHub source + CI
- Vercel for web
- EAS Build + EAS Update for app

---

## 11. Supabase Data Blueprint

Core tables:
- users
- households
- household_members
- nfc_zones
- zone_items
- products
- purchase_history
- usage_predictions
- refill_presets
- orders
- order_items
- budgets
- approved_brands
- coupons_applied
- audit_events

Important statuses:
- order_status: draft, confirmed, placed, fulfilled, cancelled
- member_role: owner, adult, limited, guest
- confirmation_mode: instant, quick_confirm

---

## 12. Demo Build Plan (What We Actually Show First)

Phase 1 - Home + Tap Demo:
1. Rebuilt Amazon-style home screen (Untitled UI, Expo SDK 54).
2. Touch Refill strip with zones.
3. NFC tap opens zone refill sheet (with simulation fallback).
4. Mode selector: Fast / Cheap / Simple.
5. Hybrid confirm logic and order confirmation screen.

Phase 2 - Intelligence + Guardrails:
1. Predicted low items and usage prediction.
2. Budget cap + approved brands + auto-coupons.
3. Household duplicate prevention.

Phase 3 - Surfaces + Scale:
1. Lock/home widgets.
2. Apple Watch one-tap refill.
3. Optional smart button concept.
4. Household roles and approvals.

---

## 13. CLI Workflow (Supabase CLI + Git CLI + Vercel CLI)

Bootstrap:
- `git init`
- `supabase init`
- `supabase start`
- `vercel link`

Backend loop:
- `supabase migration new create_amazon_touch_core`
- `supabase db reset`
- `supabase db push`

Ship loop:
- `git checkout -b feat/amazon-touch-home-demo`
- `git add . && git commit -m "phase1: amazon touch home + nfc refill demo"`
- `git push origin feat/amazon-touch-home-demo`
- `vercel --prod`
- `supabase db push --linked`

---

## 14. Open Decisions to Finalize

1. NFC in v1: stickers only, or include the optional smart button now?
2. Confirmation default: instant, quick confirm, or hybrid by category (current pick: hybrid).
3. Delivery default mode: Fast, Cheap, or Simple as system default.
4. Household control: open ordering vs approval for high-cost orders.
5. Demo data: use mock catalog or seed a realistic essentials catalog.

---

## 15. Next Step If You Want Me To Continue

I can next produce:
- the home screen wireframe spec (section by section),
- the NFC zone refill sheet interaction spec,
- the exact Supabase schema + RLS,
- and the Apple Watch one-tap flow design.
