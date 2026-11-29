# LittleMind Architecture — Java / Angular migration

## System shape
A modular monolith keeps deployment and transactions simple while domain boundaries remain explicit.
- Angular 17 standalone SPA for teacher, parent and school-admin workspaces.
- Java 21 / Spring Boot API for identity, RBAC, tenant context, observation, catching-power, nutrition, profile and reporting modules.
- Supabase PostgreSQL for persistence, with Flyway migrations and row-level security.
- Supabase Storage for private child documents/photos only after guardian consent; issue short-lived signed URLs from the API.
- Docker for reproducible local development and deployment packaging.

## Security boundary
The browser never receives the Supabase service-role key or database password. All protected writes pass through Spring. The API validates JWT signature, expiry, issuer/audience where configured, role and school membership. School identity is derived from verified identity, never from request input. Every tenant-owned database operation must execute in a transaction that sets transaction-local app.current_school_id. RLS is defence in depth. Use a dedicated non-owner DB role and verify connection-pool transaction behavior.

## Modules
identity, schools, classrooms, children, consent, observations, catchingpower, nutrition, profiles, reports, sync and audit.

## Domain calculations
- Observation index: weighted sum of (score - 1) divided by weighted maximum 3, expressed as 0–100. Apply rolling 90-day window and latest observation per indicator in the query/service layer.
- Catching Power: 0.40 × AcquisitionSpeed + 0.25 × Independence + 0.35 × DelayedRecall. Aggregate the last ten trials with exponential recency weighting. The current calculator implements per-trial weighted score only; rolling aggregation remains to be implemented.
- Nutrition watchpoint: flag when positive sources for nutrient N are below 1.5 and either rejected sources are at least 2 or total logged foods are at least 8. Filter by diet type and exclude allergens before suggesting alternatives.

## Offline sync
Use IndexedDB in Angular and append-only observation/meal events with UUIDv4 client_event_id. Server uniqueness makes retries idempotent. Preference edits use last-write-wins on updated_at; conflicts must be visible in sync status UI.

## API conventions
Versioned /api/v1 routes. Errors use an envelope with error.code, error.message and error.details. Every protected route declares role and ownership checks. Never log child names, DOBs, guardian phone numbers or image URLs.

## RLS operational note
RLS policies alone are insufficient if the application connects as table owner or a bypass-RLS role. Provision a restricted application role, test policies with real role credentials, and set tenant context using transaction-local settings inside each transaction. Never trust tenant IDs supplied by clients.
