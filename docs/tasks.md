# Delivery Roadmap

## Phase 0 — Foundation
- [x] Repository scaffold and Docker packaging.
- [x] Java 21 / Spring Boot and Angular 17 starter.
- [x] Initial Supabase schema and RLS migration.
- [ ] CI build, lint and security scanning.
- [ ] Verify RLS with a restricted non-owner DB role.

## Phase 1 — Identity and school tenancy
- [ ] Spring Security login, refresh and logout with JWT issuance.
- [ ] School membership, RBAC and verified tenant context.
- [ ] School/classroom/child CRUD and guardian relationships.
- [ ] Guardian consent lifecycle and audit events.
- [ ] RLS integration tests.

## Phase 2 — Learning observations
- [x] Deterministic observation index calculator.
- [x] Catching Power per-trial weighted calculator.
- [ ] Rubric catalogue and latest-per-indicator rolling 90-day service.
- [ ] Last-ten exponentially weighted trial aggregation.
- [ ] Idempotent observation APIs and Angular quick-log experience.

## Phase 3 — Nutrition
- [x] Allergy/diet filtering service.
- [x] Initial food catalogue seed.
- [ ] Expand to reviewed 120+ Indian/global food catalogue.
- [ ] Nutrient source map, preference/meal APIs and watchpoint engine.
- [ ] Parent/teacher preference UI and allergy test suite.

## Phase 4 — Profiles and reporting
- [ ] Child 360 profile snapshots and dashboard.
- [ ] Term PDF report and cohort overview.

## Phase 5 — Offline and family
- [ ] IndexedDB outbox, retry, deduplication and conflict UX.
- [ ] Parent portal and guardian access checks.
- [ ] DPDP-oriented data export, retention and erasure workflows.

## Phase 6 — Pilot readiness
- [ ] Playwright end-to-end tests.
- [ ] Accessibility audit and performance checks.
- [ ] Backup/restore, incident response and deployment runbook.
- [ ] School pilot acceptance and privacy/legal review.
