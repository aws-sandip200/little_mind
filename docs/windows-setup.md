# Windows 10/11 Setup

## Prerequisites
Install Git, Docker Desktop with WSL2 backend, Java 21 (Temurin recommended), Node.js 20 LTS and Maven 3.9+ if running services outside Docker.

## Configure
1. Clone: git clone https://github.com/aws-sandip200/little_mind.git
2. Open PowerShell in the repository root.
3. Copy environment template: Copy-Item .env.example .env
4. Edit .env and set Supabase PostgreSQL URL/user/password.
5. Generate a strong JWT secret and base64-encode at least 32 random bytes. Put the base64 value in LITTLEMIND_JWT_SECRET. Never commit .env.

## Run with Docker
```powershell
docker compose up --build
```
Open Angular at http://localhost:4200 and API health at http://localhost:8080/api/v1/health.
Stop: docker compose down. Follow logs: docker compose logs -f api.

## Run locally
Backend:
```powershell
cd backend
mvn spring-boot:run
```
Frontend (second terminal):
```powershell
cd frontend
npm install
npm start
```

## Supabase notes
Set SUPABASE_DB_URL to a JDBC URL using SSL. Apply Flyway migrations at API startup. Before enabling tenant data, provision a restricted DB role that does not own tables and does not have BYPASSRLS. The current scaffold has no seed admin account or password-reset flow; do not expose child data until identity and role provisioning is implemented.
