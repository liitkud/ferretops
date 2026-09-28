---
name: FerretOPS
description: Policy operations from intake through a recorded verdict.
colors:
  paper: "#f3f3ef"
  surface: "#fbfbf8"
  surface-muted: "#e9eae4"
  ink: "#182327"
  ink-soft: "#405156"
  muted: "#667579"
  line: "#d3d8d3"
  line-strong: "#aeb9b5"
  signal: "#b7562b"
  signal-pressed: "#92401f"
  signal-wash: "#f5e6dc"
  pass: "#356452"
  pass-wash: "#e4eee8"
  review: "#8a5a1e"
  review-wash: "#f3ead7"
  block: "#8f3934"
  block-wash: "#f4e6e3"
typography:
  display:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.125rem)"
    fontWeight: 620
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 620
    lineHeight: 1.3
  data:
    fontFamily: "Geist Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  panel: "12px"
  control: "7px"
  status: "5px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    height: "39px"
    padding: "0 13px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "39px"
    padding: "0 13px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "19px"
  field:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "42px"
    padding: "10px 12px"
---

# Design System: FerretOPS

## Overview

**Creative North Star: “The Quality Traveler.”**

FerretOPS carries policy through a sequence of real operations: intake, extraction, checks, review, and a recorded verdict. Its visual language borrows from an industrial quality traveler: a compact work record that follows an item through clearly named stations. The FerretOPS mark is a clean, elongated ferret profile with a pointed nose and whiskers. A fine checkpoint line repeats the mark’s inspecting path across the product.

The workspace should feel like a capable tool used in a normally lit operations room. Pale stock, dark ink, restrained clay signal, quiet green and amber states, and measured dividers keep dense rule content readable. The interface gives actual decisions and evidence the strongest weight. It does not simulate activity when the backend has none.

**Key Characteristics:**

- A distinct ferret profile paired with a clear inspection path.
- Light, low-glare work surfaces and a deep ink navigation rail.
- A clay accent reserved for the primary action and active station.
- Status always includes a word as well as a color.
- Counts and records come from the API; demo data stays visibly labeled.

## Colors

The palette uses low-chroma paper and ink, with clay for direction and separate muted colors for verdict state.

### Primary

- **Kiln Signal** (`#b7562b`): Primary action, active route marker, and the next step in a workflow.
- **Deep Kiln** (`#92401f`): Pressed or emphasized state for the primary action.

### Secondary

- **Quiet Pass** (`#356452`): Successful or approved state. Pair with an explicit label.
- **Review Ochre** (`#8a5a1e`): Pending operator review. Pair with an explicit label.
- **Stop Oxide** (`#8f3934`): Rejected or high-risk outcome. Pair with an explicit label.

### Neutral

- **Field Paper** (`#f3f3ef`): Global page ground.
- **Record Stock** (`#fbfbf8`): Panels and content surfaces.
- **Fold Gray** (`#e9eae4`): Selected or muted surface treatment.
- **Carbon Ink** (`#182327`): Primary text and desktop navigation rail.
- **Soft Ink** (`#405156`): Body copy and secondary information.
- **Pencil** (`#667579`): Supporting labels and dates.
- **Rule Line** (`#d3d8d3`): Dividers, quiet borders, and table rules.
- **Press Line** (`#aeb9b5`): Control borders and stronger separators.

### Named Rules

**The Evidence Label Rule.** If the backend cannot provide live data, label every fallback response as sample data. Keep review actions disabled while that mode is active.

**The Signal Rule.** Clay identifies the next action or current station. It is not a decorative highlight for unrelated values.

## Typography

**Display Font:** Inter (Arial, sans-serif fallback)
**Body Font:** Inter (Arial, sans-serif fallback)
**Label/Mono Font:** Geist Mono (monospace fallback)

**Character:** Inter keeps task copy direct and compact. Geist Mono is reserved for identifiers, code, percentages, and values whose exact characters matter.

### Hierarchy

- **Display** (620, `clamp(2rem, 3vw, 2.125rem)`, 1.12): Page titles; use negative tracking sparingly.
- **Headline** (640, 17px, 1.3): Section titles and prominent workflow stage names.
- **Title** (620, 13–15px, 1.4): Record names, controls, and card headings.
- **Body** (400, 14px, 1.55): Explanations and operator-facing descriptions; keep lines near 65–75ch.
- **Label** (620, 10–12px, 1.3): Table headings, control labels, statuses, and supporting details.

### Named Rules

**The Data Mono Rule.** Use Geist Mono for IDs, code, and measured values. Do not use it to make ordinary prose look technical.

## Layout

The desktop workspace pairs a sticky 246px ink rail with a flexible content field. Pages use a readable maximum width of 1360px and a consistent left-to-right sequence: page title and action, returned counts or metadata, then the task content. Rule buckets form a two-column grid; record tables retain their relationship to their column labels.

At 820px and below, the rail becomes a sticky compact horizontal header with horizontally scrollable navigation; its caption and bottom note/action are hidden. At 680px and below, two-column forms, upload content, rule groups, and landing sections stack; the workflow becomes a vertical route, summary values use two columns, review actions fill their row, and the overview validation table becomes labeled records rather than forcing a wide table across the screen. Policy detail summaries also stack into two columns. Keep keyboard focus visible at every breakpoint.

## Elevation & Depth

The system is flat by default. A quiet border separates paper surfaces; there are no default card shadows. Deeper hierarchy comes from the dark navigation rail, paper tone, section spacing, and line weight. Use motion only for a control response or API-reported progress, and respect reduced-motion preferences.

## Shapes

Panels use a 12px radius, controls 7px, and small status labels 5px. Use circular checkpoints only in process diagrams. Keep buttons, inputs, and navigation controls large enough to operate comfortably; do not turn status labels into oversized pills.

## Components

### Buttons

- **Character:** Clear and quiet, with one filled primary action per task area.
- **Primary:** Kiln Signal with white text, 39px minimum height, and 7px corners.
- **Secondary:** Record Stock with a stronger line border and Carbon Ink text.
- **State:** Hover darkens or mutes the surface. Focus uses a visible clay outline. Disabled actions remain legible and explain why when needed.

### Status Labels

- **Shape:** Compact 5px radius, 25px minimum height, one state color and one text label.
- **Meaning:** Green identifies LOW risk or an approved/completed action, ochre identifies MID risk or pending review, and oxide identifies HIGH risk or a failed/rejected outcome. Gray identifies neutral metadata. Verdict and workflow status are separate values and remain separately labeled.
- **Rule:** Never rely on color alone. Do not report “online” unless a health response confirms it.

### Panels and Records

- **Shape:** Field Paper content surfaces use a 1px Rule Line and 12px corners.
- **Header:** One direct section heading with concise supporting context, then a divider.
- **Record lists:** Separate rows with Rule Line. Keep identifiers and timestamps secondary to the reason or policy name.

### Workflow Route

- **Character:** A straight checkpoint line on wide screens and a vertical line on narrow screens.
- **Stations:** Policy intake → extraction and categorization → pre-push scan → backend validation → optional human review → verdict record. HIGH findings block the local push; MID findings can wait for operator review.
- **State:** Show progress only when an API response reports it. A static overview route explains the process without pretending it is currently running.

### Sample Data Notice

- **Style:** Pale ochre strip with a flask icon and explicit “Sample data” label.
- **Behavior:** Keep the notice visible while the view contains fallback data. Disable approve/reject actions in sample mode.

### Shipped Interaction States

- **Overview:** Refresh reloads validations and policy sources. Loading, empty, and API error states replace unavailable record content. Validation and source counts show zero for an empty response and an em dash while unavailable; the review count is the filtered queue length, which is zero while records are unavailable.
- **Review:** Only MID validations with `pending` status appear in the queue. Approve and reject call the corresponding API action, then reload the overview. Both actions are disabled in sample mode and while that validation is being submitted.
- **Manual validation:** The rule selector loads from the API. Submission shows a waiting state while the page polls the returned validation every two seconds, stopping when it is no longer pending or a request fails.
- **Ingestion:** The task page polls backend status every two seconds and renders the returned percentage and stage. The static overview route describes the workflow; it is not live progress.
- **Upload:** The file chooser accepts PDF, Markdown, and plain text. The drop zone also opens the chooser, accepts a dropped file, and reports upload errors or a task link after ingestion starts.

### Accessibility

- Keep the global keyboard skip link, semantic page headings, navigation labels, and `aria-current="page"` on the selected workspace route.
- Keep visible `:focus-visible` outlines on buttons, links, and form controls. Icons that repeat adjacent text are hidden from assistive technology.
- Use live or alert regions for asynchronous results and errors. Ingestion progress exposes a labeled progressbar; manual validation announces its waiting state and returned verdict.
- Pair every status color with visible status text. Sample mode uses a polite status notice; review controls expose disabled state.
- Respect `prefers-reduced-motion`; spinners, transitions, and progress animations reduce to near-instant motion.

## Do's and Don'ts

- Do show actual counts from returned API records, including zero.
- Do keep the policy source, rule, validation, and task identifiers available where they help a user trace the work.
- Do explain an unavailable or pending state in plain language.
- Do use the ferret inspection mark and checkpoint route with restraint.
- Don't invent pass rates, customer evidence, live activity, or policy content.
- Don't show fallback records without the sample-data banner.
- Don't use neon, glow effects, decorative grid backgrounds, or mascots.
- Don't use an eyebrow above a page heading or cards as filler for ordinary text.
- Don't use color as the only way to identify a verdict.
