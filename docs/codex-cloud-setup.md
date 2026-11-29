# LittleMind — Codex Cloud and devcontainer environment

This repository includes a repeatable development setup for Codex Cloud and devcontainer-compatible environments.

## Stack

- Angular 17.3 / Node.js 20
- Spring Boot 3.3.5 / Java 21 / Maven 3.9.9
- Supabase PostgreSQL (remote database)
- HTTP app: port 80 in Docker Compose; port 4200 in Angular development mode
- API: port 8080

## Create the reusable Codex Cloud environment

1. Open ChatGPT and choose **Work in → Cloud**.
2. Select **Create environment**, then select the GitHub repository `aws-sandip200/little_mind`.
3. Allow Codex to inspect and prepare the repository.
4. Use the following install script if Codex asks for one:

   ```bash
   bash .devcontainer/post-create.sh
   ```

5. Configure the start instructions/Start skill as:

   ```bash
   bash scripts/codex-start.sh
   ```

6. Add HTTP Preview ports `80`, `4200` and `8080` if you want browser previews. Port 80 is the Docker Compose web entry point; 4200 is the Angular dev server.
7. Run the verification command:

   ```bash
   bash scripts/codex-test.sh
   ```

8. Review the setup report and publish the environment. Start a new Cloud task using the published environment.

The checked-in `.devcontainer/devcontainer.json` describes the same Java 21, Maven, Node 20 and port setup for devcontainer-aware tools.

## Supabase and application secrets

Add these as **Codex Cloud environment variables** (not repository files):

| Variable | Purpose |
|---|---|
| `SUPABASE_DB_URL` | JDBC URL, for example `jdbc:postgresql://db.<project-ref>.supabase.co:5432/postgres?sslmode=require` |
| `SUPABASE_DB_USER` | Restricted application database user |
| `SUPABASE_DB_PASSWORD` | Password for that database user |
| `LITTLEMIND_JWT_SECRET` | Base64-encoded random secret with at least 32 bytes |

Use a restricted database role for the application. Never place database passwords, Supabase service-role keys, or JWT secrets in Git, frontend environment files, prompts, or browser code. Rotate any secret that has previously been committed or shared.

The Angular dev server can be started without Supabase secrets. The Spring Boot API is started by `scripts/codex-start.sh` only when all four required variables are present; otherwise the script leaves the frontend running and prints the missing configuration guidance. Docker Compose starts both containers and therefore requires the Supabase and JWT variables.

## Commands

From the repository root:

```bash
# Install frontend dependencies and warm Maven's dependency cache
bash .devcontainer/post-create.sh

# Build Angular and run Maven tests
bash scripts/codex-test.sh

# Start Angular dev server (4200) and, when configured, the Spring Boot API (8080)
bash scripts/codex-start.sh

# Start the containerized web app on port 80 and API on port 8080
docker compose up --build
```

- Containerized web app: `http://localhost:80`
- Angular dev server: `http://localhost:4200`
- API health: `http://localhost:8080/api/v1/health`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

## Current application scope

Environment preparation does not make unfinished product modules production-ready. Review `docs/implementation-status.md` for implemented functionality and remaining work. A successful Angular build and Maven test run are build checks, not an end-to-end verification against a live Supabase project.
