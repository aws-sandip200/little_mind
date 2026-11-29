# LittleMind

A multi-tenant early-years school observation and family engagement platform for children aged 18 months to 6 years.

## Technology

- Java 21 and Spring Boot 3.3.5 (modular monolith)
- Angular 17 standalone application
- Supabase PostgreSQL and Supabase Storage
- Spring Security JWT resource-server support
- Flyway database migrations
- Docker Compose for local development
- Codex Cloud / devcontainer setup (Node.js 20, Maven 3.9.9)

## Product principles

LittleMind supports educational observation and family wellness conversations. It is not a medical, developmental, or nutritional diagnostic system. Scores are deterministic and transparent; supportive developmental bands are used instead of IQ-style grades. Allergy exclusions are hard safety constraints.

## Repository status

Initial application foundation. See `docs/implementation-status.md` for implemented modules and remaining work. Never place Supabase service-role credentials in the browser. Protected data access is mediated by the Spring API.

## Quick start — frontend demo (no backend)

Run the standalone mock dashboard without Supabase, JWT secrets, or the Spring Boot API:

```bash
docker compose -f docker-compose.mock.yml up --build -d
```

Open `http://localhost:80`. All dashboard metrics and observations are fictional demo data. Stop it with:

```bash
docker compose -f docker-compose.mock.yml down
```

For Angular development mode instead, run `bash .devcontainer/post-create.sh` and then `bash scripts/codex-start.sh`; forward port `4200`.

## Full stack (when database is configured)

1. Copy `.env.example` to `.env` and set Supabase database connection values and JWT secret.
2. Start the API and frontend with `docker compose up --build`.
3. Open the web app at `http://localhost:80`; the API health endpoint is `http://localhost:8080/api/v1/health`.
4. Apply migrations through Flyway on API startup.

See `docs/windows-setup.md` for Windows instructions.

## Codex Cloud development

A reusable cloud/devcontainer setup is included:

- `.devcontainer/devcontainer.json` — Java 21, Maven 3.9.9, Node.js 20 and forwarded ports 80, 4200 and 8080.
- `.devcontainer/post-create.sh` — installs frontend dependencies and warms Maven dependencies.
- `scripts/codex-start.sh` — starts Angular and starts the API only when Supabase/JWT variables are configured.
- `scripts/codex-test.sh` — runs the Angular production build and Maven tests.
- `docs/codex-cloud-setup.md` — instructions for creating and publishing a Codex Cloud environment and configuring secrets.

The Docker Compose frontend container listens on port 80. The Angular development server listens on port 4200; the Spring Boot API listens on port 8080. Open ChatGPT **Work in → Cloud → Create environment**, select this repository, and follow the setup guide. Add database credentials only through environment variables; never commit them.

## Safety and privacy

- Every tenant-owned query must be scoped using the school identity resolved from the verified JWT.
- Child identifiers in logs must be opaque UUIDs; do not log names, dates of birth, guardian contacts, or photos.
- Allergy-safe food suggestions must exclude all allergens recorded for a child.
- Offline classroom writes must carry a UUIDv4 `client_event_id` and be idempotent.
- Parent/guardian consent and access controls are required before child data is collected or shared.

## License

Private project. Add a license only after deciding the intended distribution terms.
