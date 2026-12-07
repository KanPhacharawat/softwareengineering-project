# Course Project Management System (CPMS)

CPE 334 group project, Semester 1/2026, Theme 6: Course Project Management System.

Teams submit milestone work and receive feedback from their assigned supervisor.

| Item | Value |
|---|---|
| Final release | `v1.0.0` on `main` `8dbafcc` (5 Dec 2026, release PR #139), Cloud Run revision `cpms-00010-zxr` (4 vCPU, 2 GiB, max 2 instances) |
| Earlier releases | `v0.1.0` = `3da07d0` (Sprint 1), `v0.2.0` = `4b4b7e0` (Sprint 2), `v0.3.0-rc.1` = `8fd20e5` (D2); all in [`docs/final/release-history.md`](docs/final/release-history.md) |
| Known limitation | NFR-06: 5 of 7 endpoints miss p97.5 < 500 ms under 20 connections (defects D3-01, D3-11 in [`docs/change-register.md`](docs/change-register.md)) |
| Live demo | https://cpms-wpsgfzameq-as.a.run.app (synthetic seed data; accounts through the course handoff) |
| Final documents | [`docs/final/`](docs/final/): DoD review, release history, process evidence, contributions; traceability in [`docs/traceability.md`](docs/traceability.md) |

Product and engineering documents are in [`docs/`](docs/) (SRS, SDS, sprint plans, feature contracts,
UI direction in [`docs/design.md`](docs/design.md)).

## Stack

| Part | Technology |
|---|---|
| `server/` | Node.js 22, Express 5, TypeScript, Prisma 6, PostgreSQL 16 |
| `web/` | React 19, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react |
| Tests | Vitest + Supertest (server, real test database), Playwright (web E2E) |

npm workspaces: run every command below from the repository root.

## Prerequisites

- Node.js 22 or newer (npm 10+)
- Docker with Docker Compose (Docker Desktop on macOS/Windows). PostgreSQL itself runs in a container, so no local
  install is needed.

## Database (Docker)

[`docker-compose.yml`](docker-compose.yml) runs PostgreSQL 16 on host port **5433** with user `app` / password `app`
and two databases: `cpms_dev` (development) and `cpms_test` (used by `npm test`). Data is kept in the Docker volume
`cpms-db-data`.

```bash
npm run db:up      # start the database and wait until it is healthy
npm run db:down    # stop it (data is kept)
docker compose down -v   # stop and delete all database data
```

## Setup

```bash
npm install
npm run db:up                           # start PostgreSQL in Docker
cp server/.env.example server/.env     # then set SESSION_SECRET (e.g. openssl rand -hex 32)
npm run db:migrate                      # apply Prisma migrations to cpms_dev
npm run db:seed                         # load demo data (2 supervisors, 3 teams, 6 students)
npx playwright install chromium         # once, only for E2E tests
```

Configuration is only through environment variables in `server/.env` (git-ignored). See
[`server/.env.example`](server/.env.example) for every variable:

| Variable | Local example | Production |
|---|---|---|
| `DATABASE_URL` | `postgresql://app:app@localhost:5433/cpms_dev` | Cloud SQL connection string (Secret Manager) |
| `TEST_DATABASE_URL` | `postgresql://app:app@localhost:5433/cpms_test` | not used (local and CI only) |
| `SESSION_SECRET` | random 32+ characters | Secret Manager |
| `SEED_PASSWORD` | empty (uses the local demo password) | required, not the default (Secret Manager) |
| `PORT` | `3000` | `8080` (set by Cloud Run) |
| `NODE_ENV` | `development` | `production` (Secure cookie) |

The load test (`npm run load-test`) reads `LOAD_TEST_URL`, `LOAD_TEST_EMAIL`, `LOAD_TEST_PASSWORD` and
`LOAD_TEST_VERSION` from the shell; never write them into a file in Git.

## Run

```bash
npm run db:up   # if the database is not running yet
npm run dev
```

- Web app: http://localhost:5173 (Vite proxies `/api` to the API). Without a session it opens `/login`; use a demo
  account below.
- API: http://localhost:3000, health check `GET /api/health` returns `{ "ok": true }`
- Auth API (F-01): `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`. Sessions are stored in the
  `session` table of PostgreSQL and sent as the httpOnly cookie `cpms.sid` (8 hours of inactivity). Every other
  `/api` route needs a session and answers 401 without one.
- Teams API (F-02): `GET /api/teams` (student: own team, supervisor: assigned teams), `GET /api/teams/:teamId`
  (404 for a team outside the user's scope). Wrong-role operations answer 403.
- Milestones API (F-03): `GET /api/teams/:teamId/milestones` (sorted by due date with status `OPEN`, `SUBMITTED`,
  `FEEDBACK_GIVEN`, `MISSED`), `POST /api/teams/:teamId/milestones` (supervisor only, validated with BR-04).
- Submissions API (F-04): `GET /api/milestones/:milestoneId` (milestone detail with submission), `POST /api/milestones/:milestoneId/submission` (student only, single submission, BR-05, BR-06, BR-09), `PUT /api/milestones/:milestoneId/submission` (edit before deadline while no feedback, BR-06, BR-07, BR-09).
- Feedback API (F-05): `POST /api/submissions/:submissionId/feedback` (supervisor only, one feedback per version, locks that version from student edits, BR-02, BR-03, BR-07, BR-08).
- Sprint 2 (v0.2.0): revision request `POST /api/submissions/:submissionId/revision-request`, resubmit
  `POST /api/submissions/:submissionId/versions`, history `GET /api/submissions/:submissionId/history` (F-06); edit
  `PATCH /api/milestones/:milestoneId` and close `POST /api/milestones/:milestoneId/close` (F-07); grade
  `PUT /api/submissions/:submissionId/grade` (F-08).
- Sprint 3 (v0.3.0-rc.1, final in v1.0.0): progress board `GET /api/teams/:teamId/board`, page `/teams/:teamId/board` (F-09, team
  students and the assigned supervisor); supervisor report `GET /api/reports/supervisor-summary`, page `/reports`
  (F-10, supervisors only, students 403). `GET /api/milestones/:milestoneId` also returns `canEdit`, computed by the
  server; the page shows the submission form only when it is true.
- Full endpoint, error-code and permission tables: [`docs/system-sds.md`](docs/system-sds.md).

## Test

```bash
npm test            # server tests (Vitest + Supertest) against cpms_test
npm run test:e2e    # Playwright browser tests (starts the dev servers if not running)
npm run typecheck   # TypeScript checks for server and web
```

`npm test` applies migrations to the `cpms_test` database (`TEST_DATABASE_URL`) and replaces its data with the seed
before running. It never touches `cpms_dev`. On the final release `v1.0.0` (`8dbafcc`): 18 files / 155 server tests and 29
Playwright tests pass, 0 skipped ([regression](docs/evidence/release-v1.0.0/regression-8dbafcc.txt)). The Setup step `npm run db:migrate` also
generates the Prisma client; without it the tests and the seed fail on a fresh clone.

Load test (NFR-06, F-11), against a deployed instance only:

```bash
LOAD_TEST_URL=https://<service-url> LOAD_TEST_EMAIL=<seeded supervisor> LOAD_TEST_PASSWORD=<from handoff> \
LOAD_TEST_VERSION=<tag>-<revision> npm run load-test   # writes docs/evidence/F-11/load-test-<version>.txt
```

## Demo accounts (seed, synthetic)

Locally all accounts use the password `password123` (the default when `SEED_PASSWORD` is unset).
In production the seed refuses to run unless `SEED_PASSWORD` is set to a non-default value,
and it only upserts the demo rows, so rerunning it keeps app data.

| Email | Role | Team |
|---|---|---|
| sup1@cpms.test | Supervisor | Alpha, Beta |
| sup2@cpms.test | Supervisor | Gamma |
| s1@cpms.test, s2@cpms.test | Student | Alpha |
| s3@cpms.test, s4@cpms.test | Student | Beta |
| s5@cpms.test, s6@cpms.test | Student | Gamma |

## Other scripts

| Command | What it does |
|---|---|
| `npm run db:reset` | Drop and recreate `cpms_dev` from migrations, then seed (destroys local dev data) |
| `npm run build` | Build server (`server/dist`) and web (`web/dist`) |
| `npm run load-test` | NFR-06 load test with autocannon (20 connections), see above |

## Docker

```bash
docker compose up --build -d --wait     # db + migrate/seed job + app on http://localhost:8080
docker compose run --rm migrate         # migrate + seed again (seed upserts, safe to rerun)
docker build -t cpms-app .              # the image Cloud Run runs (node dist/index.js on port 8080)
```

Compose needs no `.env` (local-only defaults). Details: [`docs/labs/lab-05/deployment.md`](docs/labs/lab-05/deployment.md).

## Deployment (GCP)

- Every PR to `staging` or `main` runs **CI & Docker Build** (`test-and-docker`): gitleaks secret scan, deploy-script
  tests, migrate + seed a throw-away PostgreSQL, server tests, typecheck, build, Docker build.
- A merge to `main` runs **Deploy demo** (`.github/workflows/deploy.yml`): CI again, keyless login (Workload Identity
  Federation), image `cpms:<full commit SHA>` to Artifact Registry, Cloud Run job `cpms-migrate`
  (`prisma migrate deploy` + seed), then the Cloud Run service `cpms`, then a smoke test (`/api/health`, `/api/ready`, `/`, and login + `/api/auth/me`
  + logout when the `demo` environment has variable `SMOKE_EMAIL` and secret `SMOKE_PASSWORD`).
- Production releases use `deploy/release.sh` sizing: 4 vCPU, 2 GiB, max 2 instances (so 2 x 10 database connections
  stay under the 25 of Cloud SQL `db-f1-micro`).
- Before a release with migrations, take a Cloud SQL backup of `cpms-pg`. Rollback: run **Deploy demo** manually with
  the full SHA of an earlier image (no migration).
- Secrets (`DATABASE_URL`, `SESSION_SECRET`, `SEED_PASSWORD`) live in Secret Manager; GCP settings are variables of the
  GitHub environment `demo`. One-time GCP setup: `deploy/deploy.sh`, see the Lab 5 guide.

## Repository conventions

- Branches: `main` (releases, tagged, deployed), `staging` (integration, since Sprint 2; Sprint 1 used `sprint-1`),
  and one work branch per issue cut from `staging`: `<type>/<issue#>-<short-name>` with type `feature`, `docs`,
  `test`, `fix` or `release` (e.g. `feature/106-progress-board`).
- One GitHub Issue per piece of work, with a Branch section; commits say `Refs #<issue>`, the PR says `Closes #<issue>`.
- Pull request from the work branch into `staging`, reviewed by the teammate (authors do not approve their own PR),
  CI green before merge. A release branch bumps the version, then a release PR merges `staging` into `main`, the
  deploy runs, post-deploy checks are recorded, and the release is tagged (`v0.1.0`, `v0.2.0`, `v0.3.0-rc.1`, `v1.0.0`).
- Feature contracts and tests are written in `docs/sprints/` before implementation (see the Definition of Done).
