---
version: 1
slug: "frontend-app-dashboard-page-tsx"
primary_target: "frontend/app/dashboard/page.tsx"
related_targets: ["frontend/components/ui/Sidebar.tsx","frontend/app/policy/page.tsx","frontend/app/validate/page.tsx","frontend/app/upload/page.tsx"]
---

## Surface

Operate. Compliance and security operators need a quick read on returned records and decisions that need their judgment.

## Outcome

Show what is waiting for review and let an operator approve or reject a live pending case. Make recent validation outcomes traceable to their returned identifiers, reasons, status, timestamp, and logging state.

## Direction

The Quality Traveler: a restrained six-station checkpoint route shows policy intake, extraction, local pre-push scan, backend validation, optional human review, and verdict record. HIGH findings block the local push; MID findings can wait for operator review. The overview leads with actual counts, then the named workflow, the pending review queue, and recent validation records.

## Scope and constraints

Preserve the existing API-backed approve/reject path and the upload, policy, and manual validation routes. Never invent counts or live state. Clearly mark generated fallback data and disable decisions while that mode is active.

## States and layout

Represent loading, unavailable, empty, pending, returned, and sample-data states in plain language. Keep six stations evenly spaced in the wide layout and stack them in process order on narrow screens. Convert validation records into labeled rows on narrow screens.
