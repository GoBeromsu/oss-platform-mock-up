# Design System

## 1. Principles

- Preserve the existing JNU OSS Platform tone: dense SaaS operations UI, so we never turn the mockup into a decorative marketing page.
- Make userflows visible by persona, so compressed dashboard widgets do not hide the student, staff, admin, and public journeys.
- Keep public data boundaries explicit, so FORCE, grades, mileage, scholarship, award decisioning, and personal data never appear in public screens.
- Use the current dark shell and light work surfaces, so sidebar layout references do not replace the established palette.
- Prefer real controls and page states, so the mockup can be clicked through in a browser rather than only described.

## 2. Tokens

- `--canvas`: #f4f6f8
- `--shell`: #0d1117
- `--shell-raised`: #151b23
- `--surface`: #ffffff
- `--surface-muted`: #f6f8fa
- `--surface-tint`: #ecfdf4
- `--text`: #17212b
- `--text-soft`: #546172
- `--text-muted`: #7a8492
- `--line`: #d8dee8
- `--line-strong`: #aeb8c6
- `--accent`: #0a7c4b
- `--accent-hover`: #075f3a
- `--blue`: #2563eb
- `--amber`: #b7791f
- `--rose`: #c2415a
- `--violet`: #5e6ad2
- Spacing tokens: 4, 8, 12, 16, 20, 24, 32px.
- Radius token: 8px for cards, panels, buttons, and repeated items.

## 3. Typography

- Display: service landing and major app headings only.
- Page title: active route title in the topbar.
- Panel title: repeated dashboard panels and CRUD surfaces.
- Body: Korean-first operational copy using Pretendard, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, and system fallbacks.
- Caption: route labels, eyebrow text, card metadata, and table headings.
- Mono: repo names, handles, and technical identifiers.

## 4. Primitives Inventory

### Button

| State | Visual |
| --- | --- |
| default | Surface background, strong border, 8px radius, 38px minimum height |
| hover | Raises 1px and switches border toward `--accent` |
| active | Presses down 1px |
| focus | 3px translucent green focus ring |
| disabled | Not currently shipped; upgrade path is `aria-disabled` plus muted token treatment |
| loading | Not currently shipped; upgrade path is inline text replacement inside the same stable dimensions |

### Panel

| State | Visual |
| --- | --- |
| default | White surface, border, muted header, 8px radius |
| hover | = default |
| active | = default |
| focus | Focus stays on nested controls |
| disabled | Not applicable |
| loading | Use stable loading panel body, not layout shift |
| empty | Body copy with muted text |
| error | Use `--rose` badge/caveat treatment |

### Card

| State | Visual |
| --- | --- |
| default | White surface, border, compact grid rhythm |
| hover | Border shifts toward `--accent`; background stays quiet |
| active | Button-like cards may press 1px |
| focus | Focus ring on interactive card buttons |
| disabled | Muted card treatment for archived competitions |
| loading | Skeleton/placeholder inside fixed card dimensions if needed |
| empty | Empty grid copy inside panel body |
| error | Risk badge and caveat copy |

### DataTable

| State | Visual |
| --- | --- |
| default | Dense rows, horizontal scroll inside `.table-wrap` only |
| hover | = default |
| active | = default |
| focus | Focus on interactive cells only |
| disabled | Not applicable |
| loading | Stable rows with muted placeholder copy if needed |
| empty | One row explaining no records |
| error | Caveat panel above table |

## 5. Motion

- Route and page entry motion: 180ms ease-out opacity/translate.
- Button feedback: 120-140ms transform/background/border transitions.
- Reduced motion: `prefers-reduced-motion` disables transition and animation duration.

## 6. Responsive

- Desktop: left sidebar persists, footer controls pin to bottom, workspace remains dense.
- Tablet: app shell stacks to one column, navigation becomes a compact grid.
- Mobile 375px: persona buttons wrap, buttons become full-width, tables scroll only inside their wrappers.

## 7. Accepted Debt

- 2026-07-09: Root `DESIGN.md` remains as the longer product/readme design contract while this file satisfies the frontend skill canonical `docs/design.md` gate. Upgrade path: merge the two into this file after the current UI refactor lands.
- 2026-07-09: Button disabled/loading states are documented but not used in the mockup. Upgrade path: add the states when a real async action or disabled policy is introduced.
