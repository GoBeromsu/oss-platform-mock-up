# PRD Additions Demo Scope

## Purpose

This file records the demo-only scope added on top of the base JNU OSS Platform mockup. It keeps the UI refactor tied to the PRD boundaries instead of treating the new landing/persona pages as a tonal redesign.

## Source Inputs

- Final PRD digest from Notion: Korean-first GitHub-based OSS education/program operation layer.
- Existing `DESIGN.md`: dark shell, light workspace, restrained JNU green, dense SaaS operations tone.
- User clarification: preserve existing content and tone; use external sidebar references for layout only.

## Demo Scope In

- Landing-first entry at `/` with scrollable service explanation.
- Mock GitHub CTA with persona buttons below it: 학생, 교직원, 관리자, 외부인.
- Persona dashboards after entry:
  - 학생: competitions, application/team info, repo/submission status, yearly works, personal activity context.
  - 교직원: review queue, Force indicator leaderboard, repo failure follow-up, public approval, competition form CRUD.
  - 관리자: account/role/GitHub App/API/audit/public policy operations.
  - 외부인: approved project archive and public GitHub activity visibility.
- Shared left sidebar with role switcher, persona-specific nav, bottom Settings for logged-in campus roles, and Log out.
- Mock competition card grid and staff create/edit/archive/delete behavior.
- Settings pages for 학생, 교직원, 관리자, with public-boundary messaging kept in the 외부인 archive flow.

## Demo Scope Out

- Real OAuth, GitHub API calls, database persistence, file upload, and production auth.
- GitHub replacement behavior.
- Automatic FORCE calculation redesign or official evaluation automation.
- Mileage, grade, scholarship, award, or official decisioning.
- Public exposure of personal data, FORCE basis, evaluation basis, grade, mileage, scholarship, or award logic.

## Public Data Boundary

Public screens may show approved projects, repo links, commit counts, PR counts, stars, team-level activity summaries, and year/competition activity visibility. They must not show evaluation scores, private FORCE basis, personal identifiers beyond approved public project context, or decisioning logic.

## Verification Notes

- `pnpm build` should pass.
- Browser QA should verify landing persona entry, student/staff/admin/public routing, settings/logout, competition cards, and staff CRUD.
- Visual QA should include desktop landing, desktop staff CRUD, and mobile student dashboard screenshots.
