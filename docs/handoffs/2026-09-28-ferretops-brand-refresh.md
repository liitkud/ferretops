# HANDOFF — FerretOPS brand refresh and frontend redesign

**Status:** In progress
**Branch:** `feat/ferretops-brand-refresh`
**Issue(s):** None linked
**Owner / next reader:** Frontend lane / project owner
**Last updated:** 2026-09-28

## Bottom line

This workstream replaces the mismatched frontend with a coherent policy operations interface. The phase is done when the dashboard, policy, upload, validation, regulation detail, and ingest routes share the new design system, preserve their API behavior, and label intentional fallback responses as sample data.

## Current state

- Frontend routes use the FerretOPS identity, restrained paper and ink palette, compact status language, and a static five-stage policy workflow.
- `frontend/PRODUCT.md` and `frontend/DESIGN.md` are authoritative for frontend product context and design rules.
- API-backed actions remain available, including upload, manual validation, ingestion polling, and medium-risk review.
- Demo fallback responses carry `x-ferretops-data-mode: demo`; the interface labels sample data and disables review actions in demo mode.
- Live backend responses continue through the existing proxy path.

## What shipped

| PR / commit | Delivers |
|-------------|---------|
| Local branch commit | Frontend redesign, brand system, route continuity, and demo labeling. |

## Hook points (files to touch)

- `frontend/app/globals.css` — shared tokens, responsive styles, and component treatments.
- `frontend/components/ui/Sidebar.tsx` — app shell navigation and FerretOPS mark.
- `frontend/components/ui/DemoModeNotice.tsx` — sample-data notice.
- `frontend/services/api.ts` — API and demo-mode propagation.
- `frontend/app/api/[...path]/route.ts` — live API proxy and labeled fallback response.
- `frontend/DESIGN.md` — visual system contract.
- `frontend/PRODUCT.md` — app product context.

## Open follow-ups

- [ ] Have the project owner run the fresh Impeccable finish review against the attached render screenshots.
- [ ] Review any finish-review feedback before merging this branch.

## How to verify

- `cd frontend && pnpm lint`
- `cd frontend && pnpm exec tsc --noEmit`
- `cd frontend && pnpm build`
- No tests were run.
- Render review screenshots: `/tmp/ferretops-dashboard-desktop-final.png` and `/tmp/ferretops-dashboard-mobile-final.png`.

## Done means

- [x] Main working routes and primary actions remain reachable.
- [x] UI has a documented, consistent design system and product context.
- [x] Sample fallback records are visibly labeled and cannot be mistaken for live evidence.
- [ ] Owner finish review completed.
