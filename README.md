<div align="center">

# SwasthoLink

**Your Health, Connected. Your Care, Simplified.**

A unified personal health platform for medical records, prescriptions, lab
reports, medications, appointments, and AI-assisted understanding.

</div>

---

## Overview

SwasthoLink brings a patient's scattered health information — discharge
summaries, prescriptions, lab reports, medication schedules, appointments,
family history — into **one calm, organized place**, with an AI assistant
that helps them understand it and never diagnoses.

> **Phase 1 — Frontend only.** All data is realistic fictional demo data held
> in local state / `localStorage`. No backend, no database, no AI service.
> API integration points are abstracted and ready for a later phase.

## Project structure

```
swastholink/
└── apps/
    └── web/          # Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui
        ├── public/
        └── src/
            ├── app/
            │   ├── (public)/      # / · /about · /contact · /faq
            │   ├── (auth)/        # /login · /register · /forgot-password
            │   ├── (patient)/     # 13 authenticated patient screens
            │   └── api/health/    # frontend-only healthcheck
            ├── components/
            │   ├── ui/            # shadcn/ui primitives (base-vega)
            │   ├── layout/        # app shell, headers, footers
            │   ├── marketing/     # landing-page sections
            │   └── logo.tsx, mode-toggle.tsx, theme-provider.tsx
            ├── data/mock.ts       # fictional patient dataset
            ├── lib/api.ts         # abstracted data layer (swap for real APIs)
            ├── types/             # shared domain types
            ├── config/            # navigation config
            └── hooks/
```

## Screens

| Area | Routes |
|---|---|
| Public | `/`, `/about`, `/contact`, `/faq` |
| Auth | `/login`, `/register`, `/forgot-password` |
| Patient | `/dashboard`, `/health-profile`, `/medical-records`, `/prescriptions`, `/lab-reports`, `/appointments`, `/medications`, `/health-timeline`, `/family-health`, `/ai-assistant`, `/health-insights`, `/emergency`, `/settings` |

## Getting started

```bash
cd swastholink/apps/web
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Demo access

| | |
|---|---|
| Email | `demo@swastholink.com` |
| Password | `demo1234` |

All patient screens are also reachable without signing in — no login redirect.

## Tech stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** — oklch healthcare-green design tokens
- **shadcn/ui** (base-vega preset, Base UI primitives) — 32 components
- **Lucide** icons
- **next-themes** — light / dark / system

## Design notes

- **Tokens, not hex codes.** Every surface uses semantic color tokens
  (`bg-background`, `text-muted-foreground`, `bg-primary`), so light/dark
  theming works app-wide from one place.
- **Data-centric layouts.** Tables, timelines, item lists, and dialogs —
  cards are used only where they earn their place.
- **Ripple press feedback** app-wide (no scale-on-active), via one delegated
  listener; respects `prefers-reduced-motion`.
- **AI safety.** Source data is always visually separated from AI
  interpretation; every AI response cites its sources and carries a
  "not a diagnosis" disclaimer.
- **Accessibility.** Keyboard-visible focus, `aria-*` on interactive
  controls, labelled form fields via `Field`/`FieldLabel`, semantic tables.

## Data integration contract

`src/lib/api.ts` exposes an async function per resource
(`getRecords()`, `addRecord()`, `getDashboard()`, …). UI components never
fetch directly — replacing the internals with real `fetch()` calls to a
future backend requires no component changes.

## License

Demo project built for a university hackathon. Not a medical device —
not for clinical use.
