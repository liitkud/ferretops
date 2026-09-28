# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Compliance and security operators turn internal policies and regulations into rules, review policy ingestion, and decide uncertain findings.
- Developers use the `pg` pre-push CLI to check staged changes and resolve findings during delivery work.

## Product Purpose

FerretOPS turns policy documents into categorized governance rules, checks code changes locally and through a backend, and records verdicts for review. Success means operators can ingest a policy, developers can act on its checks before pushing, and operators can resolve pending decisions.

## Positioning

FerretOPS connects policy ingestion, local pre-push checks, backend validation, human review, and structured verdict logging in one continuous compliance workflow.

## Operating Context

Operators work with policy files, rule manifests, ingestion progress, validation results, and approval decisions. Developers work in Git and encounter the `pg` CLI at pre-push time. The web dashboard supports operators and a manual validation workflow.

## Capabilities and Constraints

- The backend ingests PDF, Markdown, and text policy documents and exposes categorized A1, A2, B, and C rule buckets.
- The Go CLI scans staged changes locally and submits uncertain cases to the backend for validation.
- Medium-risk validations can wait for human approval; high-risk findings can block pushes.
- The dashboard supports policy upload, rule browsing, validation, ingestion progress, and approval or rejection.
- Product docs record the MVP as complete. Load testing, RAG tuning, and a regulatory change simulator are listed as deferred work.
- Do not imply that the web dashboard has live data or that a service is online unless its API confirms that state.
- Do not fabricate compliance scores, scan totals, customer evidence, or policy content.
- Keep the existing product name FerretOPS. The CLI executable is named `pg`.

## Evidence on Hand

- Product workflow and MVP definition: `docs/mvp/README.md` and `docs/ROADMAP.md`.
- API contracts and client types: `frontend/services/api.ts`.
- Existing policy fixtures are commented-out preview data and are not evidence of actual customer policies.

## Product Principles

- Put policy enforcement inside the delivery workflow.
- Keep local checks fast and send uncertain decisions to backend review.
- Make the source and status of compliance information visible.
- Let a person resolve decisions that require judgment.
- Treat audit records as part of the workflow.
