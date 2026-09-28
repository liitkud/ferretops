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

The page loads validations and policy sources together. Show an em dash for validation and source counts while unavailable, zero for an empty returned list, and explicit loading, empty, or API error messages. The review queue includes only MID validations whose status is `pending`; its count is zero while records are unavailable. Successful approve/reject requests reload the records. Disable those actions in sample mode and while a decision request is in flight. Recent records show the returned verdict, workflow status, timestamp, reasoning, and activity-log state.

Keep six stations evenly spaced in the wide layout and stack them in process order below 680px. At 820px, the sticky sidebar becomes a horizontal header with scrollable navigation. Convert validation records into labeled rows below 680px.

Preserve the global skip link, named navigation and page landmarks, visible keyboard focus, text labels alongside verdict colors, and polite loading/sample announcements. Respect reduced-motion preferences for control transitions and the refresh indicator.
