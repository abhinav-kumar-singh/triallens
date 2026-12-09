# TrialLens

TrialLens is a focused React/TypeScript workspace for clinical research coordinators investigating the operational impact of a clinical trial protocol amendment.

## Problem and intended user

The primary user is a clinical coordinator reviewing Amendment 02 for the synthetic AURORA-02 study. TrialLens helps them answer what changed between V1.0 and V2.0, when the amendment applies at each site, and which participant visits need review.

## Run locally

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
```

## Product flow

Overview → Protocol comparison → Participant impact explorer → participant detail → review finding.

Overview metric cards link into filtered impact investigations. The impact explorer supports participant/site search, finding-type and status filters, participant selection, visit-timeline inspection, and saving a coordinator review with an outcome and note.

## Architecture

```text
src/
├── app/                         # Bootstrap, routing shell, global application styles
├── clinical-domain/              # Synthetic fixtures and pure protocol/finding rules
├── features/
│   ├── impact/                  # Participant explorer and review editor
│   ├── onboarding/              # First-use guide and tour styles
│   ├── overview/                # Dashboard and derived metrics
│   └── protocol/                # V1/V2 comparison
└── shared/components/           # Reusable loading and error states
```

`App.tsx` owns the small amount of cross-feature state: route, active impact filter, selected participant, and reviewed finding IDs. Feature components receive that state through props. The clinical-domain module is independent of React, so protocol comparison, applicability, visit windows, and finding generation can be tested as pure functions.

## Technical decisions

- Vite provides a fast React/TypeScript setup.
- React Router keeps the three workflows linkable and preserves the selected impact filter in the URL.
- `date-fns` handles date arithmetic; Lucide provides consistent icons.
- CSS custom properties centralize visual tokens while tour styles remain with onboarding.
- Local React state is sufficient for this assignment-sized prototype; a server cache or global store would add complexity without a backend.
- Synthetic deterministic fixtures make the workflow reproducible and safe to demonstrate.

## States and accessibility

The application includes loading, recoverable error, and empty-result states. Interactive controls have accessible labels, the tour uses a modal dialog with `aria-modal`, and responsive breakpoints support tablet and mobile widths.

## Assumptions and tradeoffs

- AURORA-02 data is synthetic and includes boundary cases: Day 25 and Day 31 are within the V2 Day 28 window; Day 32 and Day 34 are outside it.
- A site uses V2.0 on or after its effective date; applicability is evaluated using the visit date.
- A finding is a review prompt, not a clinical or regulatory determination.
- Review state is local to the prototype and resets on reload.
- A dedicated rollout screen and what-if simulator were deferred to keep the implementation within the requested 3–4 hour scope.

## Testing

Tests cover domain rules, protocol comparison, overview rendering, impact rendering, review controls, loading, and error states. Run them with `pnpm test`.

## What I would build next

Persist reviews behind an API, add keyboard/focus management for the tour and review editor, add browser-level interaction tests, and build a dedicated site rollout detail view and amendment simulator.
