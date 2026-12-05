<div align="center">

# SwasthoLink

**Your Health, Connected. Your Care, Simplified.**

A unified personal health platform for medical records, prescriptions, lab
reports, medications, appointments, and AI-assisted understanding.
Patients can browse clinician suggestions, while hospital teams use a
separate workspace for appointment queues and clinician rosters.

`Aethermind 2026` · UN SDG 3 — Good Health & Well-Being

</div>

---

## The Problem

In Bangladesh, a patient's health record lives **everywhere except in one place**.

A single patient managing a chronic condition typically holds:

- a **paper prescription** from their physician,
- **lab reports** as printed sheets or camera-roll photos,
- **discharge summaries** buried in email or lost after discharge,
- **medication schedules** memorised — and therefore forgotten,
- and **no emergency card** when it matters most.

The consequences are not cosmetic. Patients repeat tests they have already
done. Doctors make decisions without history. Doses get missed. Follow-ups
slip. And in an emergency, no one can find the patient's blood group,
allergies, or current medications in seconds.

> Most patients manage their care across inboxes, camera rolls, paper
> folders, and memory — and the cost is measured in worse health outcomes.

## The Solution

**SwasthoLink is one calm, organised place for a patient's entire health life.**

A patient-facing personal health platform that centralises:

| | | |
|---|---|---|
| **Medical records** — searchable library with preview & metadata | **Prescriptions** — doctor, dosage, frequency | **Lab reports** — results with reference ranges |
| **Medications** — schedules, reminders, adherence tracking | **Appointments** — upcoming & past, with booking | **Health timeline** — one chronological story |
| **Family health** — hereditary history by relationship | **Emergency card** — blood group, allergies, contacts | **AI assistant** — understands your records, cites sources |

### What makes it different

1. **AI that knows its limits.** Every AI answer cites the records it used and
   carries an explicit "not a diagnosis" disclaimer. Source data from the lab
   is always visually separated from AI interpretation. No fabricated results.
2. **Emergency-ready by design.** Blood group, allergies, conditions, and
   current medications are one tap away on any phone — sized for a first
   responder, not for a filing cabinet.
3. **Patient-first, not hospital-first.** Built around the patient's journey —
   from building a profile, to tracking care, to walking into an appointment
   with everything a doctor needs.

## Target Audience & Market

**Primary user.** The **chronic-condition patient and their caregiver** in
urban and semi-urban Bangladesh — typically managing 2+ conditions,
3+ medications, and multiple providers (BIRDEM, Square, Evercare, Popular,
local diagnostic centres). This is the segment with the highest record
fragmentation and the highest cost of that fragmentation.

**Secondary user.** Family caregivers (often an adult child) coordinating
care for a parent — a rapidly growing group as Bangladesh's elderly
population rises.

**Tertiary.** GPs and specialists who receive a patient with an organised,
shareable record instead of a stack of paper.

**Why now.** Smartphone penetration and digital-lab adoption in Bangladesh
have crossed the threshold where a patient-side health record is finally
usable at scale — while the care system itself remains fragmented.

## Business Model

| Stream | Description |
|---|---|
| **Free core** | Records, profile, emergency card, 1 family member — free forever. This drives adoption and is the trust-builder. |
| **SwasthoLink Plus** (BDT ~300/mo) | Unlimited family members, document OCR upload, AI report explanations, trends & insights, appointment reminders. |
| **Provider plans** | Clinics and diagnostic centres pay for a read-side dashboard — patients share their record with the clinic via granular consent. |
| **B2B2C integrations** | Labs and telehealth platforms integrate record delivery, paying per active linked patient. |

**Scalability.** The architecture is deliberately patient-side and
consent-based, so it scales horizontally across any number of providers
without requiring them to change systems first. Phase 2 roadmap: backend
services, OCR document ingestion, lab integrations, and provider dashboards.

## UN SDG Alignment

**SDG 3 — Good Health and Well-Being**, targets 3.4 (reduce burden of
non-communicable diseases through better management) and 3.8 (access to
safe, effective, quality healthcare):

- **Better continuity of care** for chronic patients → fewer repeat tests,
  fewer missed medications, better adherence.
- **Emergency information access** → faster, safer triage when seconds matter.
- **Health literacy** → plain-language AI explanations of lab results, with
  clear provenance, for patients who have never had that.
- **Family health visibility** → hereditary risk becomes discussable with a
  doctor instead of invisible.

## Technical Implementation

**Phase 1 — frontend prototype** (this repository), with patient and hospital
workspaces.

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **pnpm workspace + Turborepo** — `frontend/` today; `services/*` and `packages/*` reserved for Phase 2
- **Tailwind CSS v4** — oklch healthcare-green design tokens, full light/dark
- **shadcn/ui** (base-vega, Base UI primitives) — 32 components
- **Lucide** icons · **next-themes** for light / dark / system

**Engineering choices that matter:**

- **Clean separation for Phase 2.** No UI component fetches data directly.
  All access flows through `src/lib/api.ts`, which exposes one async function
  per resource. Replacing its internals with real `fetch()` calls to a future
  backend requires **zero component changes**.
- **Design system, not pages.** Semantic colour tokens (`bg-background`,
  `text-muted-foreground`) everywhere — no hardcoded hex — so theming,
  rebranding, and dark mode are one-file changes.
- **Accessible by default.** Keyboard-visible focus, `aria-*` on interactive
  controls, labelled form fields via `Field`/`FieldLabel`, semantic tables,
  and ripple press feedback that respects `prefers-reduced-motion`.
- **Realistic interconnected data.** One fictional patient (Ayesha Rahman)
  appears consistently across the dashboard, records, prescriptions,
  medications, timeline, and insights — the demo reads as a coherent person,
  not random fixtures.

## Screens

| Area | Routes |
|---|---|
| Public | `/` · `/about` · `/contact` · `/faq` |
| Auth | `/login` · `/register` · `/forgot-password` |
| Patient | `/dashboard` · `/health-profile` · `/medical-records` · `/prescriptions` · `/lab-reports` · `/appointments` · `/find-doctor` · `/medications` · `/health-timeline` · `/family-health` · `/ai-assistant` · `/health-insights` · `/emergency` · `/settings` |
| Hospital workspace | `/hospital` · `/hospital/appointments` · `/hospital/clinicians` |

## Running locally

**Prerequisites:** Node ≥ 20 and [pnpm](https://pnpm.io) (see `packageManager`
in the root `package.json`).

```bash
pnpm install       # installs all workspace packages
pnpm dev           # runs frontend → http://localhost:3000
```

Task orchestation is handled by **Turborepo**:

```bash
pnpm build         # production build (cached)
pnpm typecheck     # tsc --noEmit across the workspace
pnpm lint          # eslint across the workspace
pnpm clean         # removes build caches + node_modules
```

Or target a single package:

```bash
pnpm turbo build --filter=swastholink-web
```

**Demo access** — `demo@swastholink.com` / `demo1234`
(all patient screens are also reachable without signing in)

## Project structure

```
swastholink/                    # pnpm workspace
├── frontend/                   # swastholink-web — Next.js frontend
│   └── src/
│       ├── app/                # public, auth, patient, hospital, API routes
│       ├── components/         # UI, marketing, reveal, portal shells
│       ├── data/               # fictional patient, clinician, and queue data
│       └── lib/api.ts          # abstracted data layer ← Phase 2 hook
├── services/                   # reserved — future backend (empty)
└── packages/                   # reserved — future shared code (empty)
```

## Safety statement

SwasthoLink is a demonstration prototype using **fictional data only**. It is
not a medical device and does not diagnose, prescribe, or replace
professional medical advice. AI output is informational and always cites its
sources.

## License

MIT — see [LICENSE](./LICENSE).

---

<div align="center">
Built for Aethermind 2026 · BRAC University Computer Club

*চিন্তা · সৃষ্টি · পরিবর্তন*
</div>
