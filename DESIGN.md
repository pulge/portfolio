# DESIGN.md — Portfolio Design System

## 1. Visual Direction & Philosophy

An architectural, editorial-technical developer dossier inspired by high-signal monochrome print and terminal specifications:

- **Structure & Typography**: Two-zone desktop shell (fixed narrow left navigation rail + centered single-column editorial reading pane) with monospace numbered section eyebrows (`// 01 — PROJECTS`), crisp hairline dividers, rectangular micro-tags, and dense, scannable hierarchy.
- **Color Scheme**: Strict **monochrome neutral gray** palette preserved from the existing site (`oklch` chroma `0` across light and dark modes). Contrast, typography weight, hairline rules, and subtle neutral surface steps carry hierarchy instead of chromatic accent colors.

---

## 2. Color Tokens (60–30–10 Monochrome + Warm Ochre Accent)

Follows the classic **60–30–10** distribution:
- **60% Dominant**: Neutral monochrome canvas (`--background`)
- **30% Secondary**: Elevated surfaces, borders, muted copy, cards (`--surface`, `--muted`, `--muted-foreground`, `--border`)
- **10% Accent**: Refined warm ochre/amber (`--accent`) reserved strictly for high-signal anchors — honors (`BEST IN CAPSTONE`, `GWA: 1.40 · President's & Dean's Lister`), active viewport indicators, current role marker, section numbers (`// 01`–`// 05`), and the CV CTA.

Defined in `src/styles/global.css`. Both light and dark themes remain supported via `[data-theme='dark']`.

| Token | Light (`:root`) | Dark (`[data-theme='dark']`) | Usage |
| --- | --- | --- | --- |
| `--background` | `oklch(0.904 0 0)` | `oklch(0.145 0 0)` | Primary page canvas (60%) |
| `--surface` | `oklch(0.875 0 0)` | `oklch(0.175 0 0)` | Elevated card / callout surface (30%) |
| `--foreground` | `oklch(0.15 0 0)` | `oklch(0.985 0 0)` | Primary headings, active states, strong emphasis |
| `--primary` | `oklch(0.25 0 0)` | `oklch(0.922 0 0)` | High-contrast labels, buttons, key markers |
| `--primary-foreground` | `oklch(0.97 0 0)` | `oklch(0.205 0 0)` | Text on primary backgrounds |
| `--muted` | `oklch(0.85 0 0)` | `oklch(0.24 0 0)` | Subtle fills, hover washes, chip fills |
| `--muted-foreground` | `oklch(0.36 0 0)` | `oklch(0.68 0 0)` | Secondary body copy, metadata, inactive nav |
| `--subtle-foreground` | `oklch(0.46 0 0)` | `oklch(0.52 0 0)` | Tertiary labels, dates, structural separators |
| `--accent` | `oklch(0.44 0.135 256)` | `oklch(0.79 0.145 78)` | Honors, section indices, active rail dot, CV CTA (10%) |
| `--accent-soft` | `oklch(0.44 0.135 256 / 9%)` | `oklch(0.79 0.145 78 / 12%)` | Subtle tint for honor badges |
| `--accent-border` | `oklch(0.44 0.135 256 / 32%)` | `oklch(0.79 0.145 78 / 38%)` | Border for honor badges |
| `--border` | `oklch(0.76 0 0)` | `oklch(1 0 0 / 10%)` | 1px hairlines, rail border, card & tag frames |
| `--ring` | `oklch(0.40 0 0)` | `oklch(0.556 0 0)` | Focus rings |

---

## 3. Typography

### Font Families
Already bundled locally as variable WOFF2 fonts in `public/fonts/`:
- **Sans (`--font-sans`)**: `Geist`, ui-sans-serif, system-ui, sans-serif — used for display name, entry titles, and body prose.
- **Mono (`--font-mono`)**: `Geist Mono`, ui-monospace, SFMono-Regular, Menlo, monospace — used for navigation, numbered section headers (`// 01 — PROJECTS`), sub-labels, dates, locations, status badges, and tech stack tags.

### Type Scale & Hierarchy

| Role | Font | Size | Weight | Line Height | Tracking | Case / Treatment |
| --- | --- | --- | --- | --- | --- | --- |
| Hero Eyebrow | Mono | `11px` (`0.6875rem`) | 500 | `1.4` | `0.14em` | `UPPERCASE`, `// NAME` |
| Hero Name (`h1`) | Sans | `24px–28px` (`1.5rem–1.75rem`) | 600 | `1.2` | `-0.025em` | Sentence case |
| Hero Headline | Mono | `12px–13px` (`0.75rem–0.8125rem`) | 500 | `1.5` | `0.02em` | Mixed case, dot-separated |
| Hero Lead Copy | Sans | `15px` (`0.9375rem`) | 400 | `1.7` | `-0.01em` | `text-foreground/85` |
| Section Header (`h2`) | Mono | `11px` (`0.6875rem`) | 500 | `1.4` | `0.16em` | `UPPERCASE`, `// 01 — SECTION` |
| Sub-section Eyebrow | Mono | `10.5px` (`0.65625rem`) | 500 | `1.4` | `0.14em` | `UPPERCASE`, `// SUBSECTION` |
| Entry Title (`h3`) | Sans | `14px–15px` (`0.875rem–0.9375rem`) | 600 | `1.35` | `-0.015em` | Sentence case |
| Body Description | Sans | `13.5px` (`0.84375rem`) | 400 | `1.65` | `-0.005em` | `text-muted-foreground` |
| Metadata / Dates | Mono | `10.5px` (`0.65625rem`) | 400 | `1.4` | `0.08em` | `UPPERCASE`, `tabular-nums` |
| Tech / Status Tags | Mono | `10px` (`0.625rem`) | 500 | `1.2` | `0.08em` | `UPPERCASE`, rectangular `2px` radius |
| Sidebar Brand | Sans | `14px` (`0.875rem`) | 600 | `1.2` | `-0.02em` | Sentence case |
| Sidebar Links | Mono | `11.5px` (`0.71875rem`) | 400–500 | `1.5` | `0.02em` | `lowercase` |

---

## 4. Layout & Structural Architecture

### Desktop Shell (`lg:` >= 1024px)
- **Fixed Left Navigation Rail** (`w-[224px]`):
  - Anchored to the left edge, full viewport height (`h-screen sticky/fixed`), bounded by a `1px` right hairline (`border-r border-border`).
  - Top: Brand name (`Mark Fulguerinas`) + subtle status/location line.
  - Middle: Numbered section anchors (`01 projects`, `02 presales & events`, `03 experience`, `04 certifications`, `05 skills`) with live `IntersectionObserver` scroll-spy highlighting.
  - Hairline divider (`border-t border-border`).
  - External links with crisp `13px` Lucide icons (`github`, `linkedin`, `email`, `cv pdf`).
  - Footer of rail: Theme toggle (light/dark monochrome switch) and secondary site links (`articles`, `media`).
- **Main Content Area**:
  - Offset by the sidebar width (`lg:pl-[224px]`), housing a centered reading column (`max-w-[720px] mx-auto px-6 sm:px-10`).
  - **Architectural Hero Hairlines**: Subtle full-bleed `1px` horizontal grid lines (`border-border/50`) intersecting the hero area, echoing technical blueprint framing without clutter.
  - **Section Cadence**: Consistent vertical spacing (`space-y-20` / `80px` between major numbered sections, `space-y-6` between items inside a section).

### Mobile & Tablet (`< 1024px`)
- Sticky top header (`h-13`, `backdrop-blur-md bg-background/85 border-b border-border`) showing brand name, compact horizontal scrollable section jump bar (or menu), and theme toggle.
- Main column retains comfortable `px-5` padding and full readability.

---

## 5. Component Patterns

1. **Numbered Section Header**:
   - Format: `// 01` (`text-foreground`) + `—` (`text-border`) + `PROJECTS` (`text-muted-foreground`), accompanied by an optional right-aligned count or subtle rule.
2. **Project Case Study Card**:
   - Sharp-edged container (`rounded-[3px] border border-border bg-surface/50`) with optional `16:9` preview image header (subtle monochrome hover clarity, hairline bottom divider).
   - Structured body: Title + Role/Date metadata + concise **Problem** & **Approach / Outcome** summary + uppercase mono stack tags + footer action links (`Live Demo ↗`, `Repository ↗`).
   - Confidential enterprise case studies omit screenshots/repos and display an explicit monochrome `INTERNAL · CONFIDENTIAL` status tag.
3. **Timeline / Career Entry**:
   - Left vertical marker dot (`size-1.5 rounded-full bg-foreground` for current role, `bg-muted-foreground/50` for prior roles).
   - Inline header: Role (`font-semibold text-foreground`) + Company (`font-mono text-[11px] uppercase`) + framed mono scope badge.
   - Sub-line: `DATE · LOCATION` in uppercase mono `tabular-nums`.
   - Concise description or bullet highlights below.
4. **Events & Talks List**:
   - Clean vertical stack separated by `border-b border-border/60`, each with mono event/context eyebrow (`PARTNER BOOTCAMP · 2026`), semibold title, concise summary, and rectangular mono tags.
5. **Certifications Row**:
   - Single-row scannable list separated by `border-b border-border/60`: Left column with certification name (semibold sans) + issuer (mono muted), right column with date (`AUG 2026`) or framed status badge (`IN PROGRESS`).
6. **Grouped Skills Matrix**:
   - Four CV-aligned groups (`Languages & Frameworks`, `Data & Infrastructure`, `Testing`, `AI & Tools`) laid out in a clean structured grid with mono group headers and sharp rectangular skill items (echoing the reference `// TECH STACK` grid).
