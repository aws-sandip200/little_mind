# Deployment Guide

## Current layout

- Angular 17 frontend: Vercel project `little-mind`
- Spring Boot 3 / Java 21 API: Docker service described by the root `render.yaml`
- PostgreSQL: Supabase

Vercel hosts the Angular static frontend. The Spring Boot process must run as a separate web service; do not try to run the Java server as a Vercel static deployment.

## Deploy the Spring Boot API

1. Sign in to Render and create a new Blueprint from this repository's `main` branch.
2. Render reads the root `render.yaml` and creates the `littlemind-api` Docker web service in Singapore.
3. Enter these secret environment values in the Render service:
   - `SUPABASE_DB_URL`: Supabase JDBC URL with `sslmode=require`
   - `SUPABASE_DB_USER`: application database username
   - `SUPABASE_DB_PASSWORD`: application database password
   - `LITTLEMIND_JWT_SECRET`: Base64-encoded random secret containing at least 32 bytes
4. Keep `LITTLEMIND_CORS_ALLOWED_ORIGINS` set to the Vercel production origins listed in `render.yaml`.
5. Wait for the service to become healthy, then verify `https://<render-service-host>/api/v1/health` returns JSON with `status: UP`.

Do not put Supabase credentials or the JWT signing secret in the Angular frontend, Git repository, or chat.

## Connect Vercel to the API

In Vercel Project Settings > Environment Variables, create:

- Name: `LITTLEMIND_API_URL`
- Value: the backend's public HTTPS origin, for example `https://<render-service-host>` (no trailing slash)
- Environment: Production (add Preview too when needed)

Redeploy the Vercel frontend after adding or changing this variable. The Angular build generates `src/assets/runtime-config.js` from this setting and calls `/api/v1/health` on the Spring Boot API.

## Local development

Copy `.env.example` to `.env`, provide local Supabase values and a 32-byte-or-longer Base64 JWT secret, then run:

```bash
docker compose up --build
```

Open `http://localhost:4200`. The Nginx container proxies `/api` to the Spring Boot service at `api:8080`.

## API scope today

The API currently exposes the health endpoint only. Login/token issuance, classroom CRUD, child records, observations, parent access and reporting endpoints are still listed as unfinished in `docs/implementation-status.md`; a successful health check does not mean those modules are available.
