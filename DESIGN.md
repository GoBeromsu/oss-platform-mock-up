# JNU OSS Platform Mockup Design System

## 1. Product Read

This artifact is a clickable React mockup for `JNU OSS Platform PRD v0.2`. It is a SaaS operations dashboard, not a marketing landing page. The UI must help a presenter explain the full service flow in one place: GitHub login, role routing, program intake, repo provisioning, student submission, staff review, public archive, and admin operations.

Visual direction: Linear-inspired precision and density, adapted to a university OSS operations context. Use a dark neutral application shell, light work surfaces, restrained JNU green accents, and clear status colors. The result should feel like a real internal product demo, not a decorative hero page.

## 2. PRD Boundaries

- GitHub is the source system. The platform is the school operations, collection, review, and public visibility layer.
- The mockup uses mock data only. No OAuth, API calls, file upload, or GitHub integration is performed.
- Public views may show approved projects, repo links, commit counts, PR counts, stars, and team-level activity summaries.
- Public views must not expose 개인정보, evaluation, grades, FORCE basis, mileage basis, scholarship or award decisioning.
- Staff/Admin views may show operational status, failure reasons, review actions, public policy, and audit logs.

## 3. Color Tokens

- `--canvas`: #f4f6f8, application background.
- `--shell`: #0d1117, dark app frame.
- `--shell-raised`: #151b23, sidebar/topbar surface.
- `--surface`: #ffffff, main panel surface.
- `--surface-muted`: #f6f8fa, quiet data areas.
- `--surface-tint`: #ecfdf4, success/accent tint.
- `--text`: #17212b, primary body text.
- `--text-soft`: #546172, secondary text.
- `--text-muted`: #7a8492, metadata.
- `--line`: #d8dee8, default border.
- `--line-strong`: #aeb8c6, stronger divider.
- `--accent`: #0a7c4b, JNU OSS primary action.
- `--accent-hover`: #075f3a, primary action hover.
- `--blue`: #2563eb, information and GitHub/system signals.
- `--amber`: #b7791f, pending/review.
- `--rose`: #c2415a, failure/privacy risk.
- `--violet`: #5e6ad2, Linear-inspired active route marker.

## 4. Typography

Use Pretendard, Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, and system UI fallbacks. Letter spacing stays at `0`. Korean copy uses `word-break: keep-all` and `overflow-wrap: anywhere` only where long IDs/URLs may appear.

Type scale:
- Display: 34px desktop, 28px tablet, 24px mobile, weight 760.
- Page title: 28px desktop, 24px tablet/mobile, weight 760.
- Panel title: 18px, weight 740.
- Body: 15px, weight 400.
- Caption: 13px, weight 600.
- Mono: 12px, ui-monospace/SFMono-Regular/Consolas.

## 5. Spacing, Radius, Depth

- Base spacing: 4px. Common steps: 8, 12, 16, 20, 24, 32.
- Cards and panels: 8px radius. Buttons: 8px radius, except segmented controls and pills at 999px.
- Shell depth: one broad shadow on the app frame only. Internal hierarchy uses borders, tint, and spacing.
- Fixed-format controls such as nav buttons, step tiles, tables, and metrics have stable min dimensions to avoid layout shift.

## 6. Components

- Auth gate: before login, render a standalone dark GitHub login screen only. Do not show the dashboard sidebar, role switcher, or route navigation until the mock login button is clicked.
- App shell: after mock login, render the dark sidebar/topbar plus light workspace. Sidebar persists on desktop and collapses above content on mobile.
- Role switch: selecting 학생, 교직원, 관리자, or 외부 must immediately navigate to the matching screen below.
- Route nav button: icon-less text with group label only; avoid unclear numeric badges such as `7단계`, `2역할`, `3건`, or `3개`.
- Panel: repeated information container with header, optional action area, and body.
- Metric: compact number plus label, used only for real mock data.
- Data row/table: readable team-level operational state, never decorative filler.
- Timeline/step: ordered user journey with active and complete states.
- Form mock: labeled controls that demonstrate intake and policy fields without submitting.
- GitHub login panel: pre-app entry screen with mock OAuth button. The button does not call a real OAuth/API; it only transitions into the student dashboard for prototype review.
- Toast: confirms state changes such as approval, filter selection, or policy save.

## 7. Motion and Accessibility

- Motion is limited to route transitions, button press feedback, and toast entry. It must communicate navigation/state change.
- Respect `prefers-reduced-motion`.
- Every clickable control is a real `<button>` with visible focus state.
- Screens use landmarks, headings, and `aria-live` route status.
- The app must remain usable at 375px, 768px, and 1280px viewport widths.
