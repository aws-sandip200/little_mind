# LittleMind — frontend mock and development setup

This repository includes a frontend-only mock mode that runs without Spring Boot, Supabase, JWT secrets, or a database.

## Start the mock frontend on port 80

With Docker available:

```bash
docker compose -f docker-compose.mock.yml up --build -d
```

Open `http://localhost:80`. The Dockerfile builds the Angular application and serves it through Nginx. The mock dashboard does not call the API. Metrics and observations are illustrative, fictional values.

Stop the demo:

```bash
docker compose -f docker-compose.mock.yml down
```

## Start Angular development server

```bash
bash .devcontainer/post-create.sh
bash scripts/codex-start.sh
```

This starts only the Angular dev server on port 4200. Forward port 4200 in the development environment. The application remains in mock mode.

## Deploy the frontend only on Vercel

The `frontend/vercel.json` file configures the Angular build output and SPA fallback. To deploy:

1. Import the GitHub repository `aws-sandip200/little_mind` into Vercel.
2. Set the Vercel project Root Directory to `frontend`.
3. Keep the build command as `npm run build` and output directory as `dist/littlemind/browser` (already defined in `vercel.json`).
4. Deploy. No backend or database environment variables are required for the mock frontend.

## Full-stack setup (optional, not needed for the mock)

The regular `docker-compose.yml` includes the Spring Boot API and requires the four server-side variables in `.env.example`: `SUPABASE_DB_URL`, `SUPABASE_DB_USER`, `SUPABASE_DB_PASSWORD`, and `LITTLEMIND_JWT_SECRET`. Do not add real credentials to Git or the browser.

## Current application scope

The demo is a static frontend preview. Form submissions, authentication, database reads/writes, and other backend-dependent workflows are not connected in mock mode. See `docs/implementation-status.md` for the product's implementation status.
