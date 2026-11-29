# Project Memory

## Decisions
- Modular monolith rather than microservices.
- Java 21 / Spring Boot API, Angular 17 frontend, Supabase PostgreSQL and Storage.
- Spring Security JWT is the application identity boundary.
- Deterministic scoring and nutrient heuristics; no LLM-generated child scores.
- Preference-based nutrient diversity rather than calorie/gram tracking.
- Supportive developmental bands: Seedling, Sprout, Blooming, Shining.
- Offline append-only events use UUIDv4 client_event_id; preference edits resolve last-write-wins.
- India-first food catalogue with global staples.

## Current implementation state
Initial repository scaffold, database schema, starter UI, API health endpoint and pure calculation/safety utilities are committed. Authentication issuance, full CRUD, tenant context wiring, consent, sync, reports and complete product screens remain roadmap work.

## Important cautions
Do not represent this scaffold as production-ready or DPDP-certified. Validate legal basis, guardian consent, retention, security architecture and food/allergen catalogue with qualified reviewers before pilot.
