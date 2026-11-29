# IzaVet

Management system for a veterinary clinic: owners, pets, medical records,
appointment scheduling, vaccination tracking, and basic medication stock
control, with role-based authentication (admin, veterinarian, reception).

This is also a learning project — the backend is being built with NestJS
from scratch, as practice.

## Tech stack

- **Backend**: NestJS + TypeScript
- **Database**: PostgreSQL + TypeORM
- **Auth**: JWT (planned)
- **Containers**: Docker / Docker Compose

## Prerequisites

- [Node.js](https://nodejs.org/) 24+
- npm
- [Docker](https://www.docker.com/) with Compose v2 (or [Rancher
  Desktop](https://rancherdesktop.io/) as a Docker Desktop alternative)

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and fill in local values:

   ```bash
   cp .env.example .env
   ```

3. _(Optional, for local tools like DBeaver/pgAdmin)_ copy the Docker
   Compose override template, which publishes Postgres' port to your host.
   Without it, the database is only reachable from inside the Compose
   network — see [Environment variables](#environment-variables) and
   [Docker](#docker) below for why this is split into its own file:

   ```bash
   cp docker-compose.override.yml.example docker-compose.override.yml
   ```

4. Start the database:

   ```bash
   docker compose up -d db
   ```

5. Run the API:

   ```bash
   npm run start:dev
   ```

## Environment variables

All variables live in `.env` (gitignored — never commit real secrets). See
`.env.example` for the full template.

| Variable       | Used by              | Notes                                                                 |
| -------------- | --------------------- | ---------------------------------------------------------------------- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | `docker-compose.yml` (`db` service) | Credentials the official Postgres image uses to initialize the database. |
| `POSTGRES_PORT` | `docker-compose.override.yml` | Host port Postgres is published on, for local dev only. |
| `API_PORT`     | `docker-compose.yml` (`api` service) | Host port the containerized API is published on. |
| `NODE_ENV`     | the app | Switches `TypeOrmModule` behavior: `synchronize`/`logging` are enabled only outside `production`. |
| `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` | the app (`src/config/database.config.ts`) | Database connection, read via `@nestjs/config` and validated on startup. Use `DB_HOST=localhost` when running the API with `npm` outside Docker; the `api` service in `docker-compose.yml` overrides it to `DB_HOST=db` to reach the database over the internal Compose network. |

Missing or invalid required variables make the app fail fast on startup,
with a clear validation error, instead of silently misconnecting.

## Docker

Two services are defined in `docker-compose.yml`:

- `db` — PostgreSQL. This is the one you'll run day to day, alongside the
  API running locally via `npm run start:dev`.
- `api` — the NestJS app, built from the production `Dockerfile`
  (multi-stage build, runs as a non-root user). Useful to validate the
  production build, or for deployment; not needed for everyday development.

```bash
# start just the database (everyday dev)
docker compose up -d db

# start the full stack (api + db)
docker compose up -d

# rebuild the api image after dependency changes
docker compose build api

# stop everything
docker compose down
```

By design, `docker-compose.yml` does **not** publish Postgres' port — only
the internal Compose network can reach it, which is all the `api` service
needs. `docker-compose.override.yml` (gitignored, created from
`docker-compose.override.yml.example`) is what opens port 5432 to your host
for local tools; Compose loads it automatically whenever it's present next
to `docker-compose.yml`, so a production deployment that never creates that
file stays safe by default.

## Available scripts

```bash
npm run start        # start the app
npm run start:dev     # start in watch mode (hot reload)
npm run start:prod    # run the compiled build (dist/main.js)
npm run build         # compile TypeScript to dist/

npm run test           # unit tests
npm run test:e2e       # end-to-end tests
npm run test:cov       # test coverage

npm run lint           # lint + autofix
npm run format         # format with Prettier
```

## License

[MIT](LICENSE)
