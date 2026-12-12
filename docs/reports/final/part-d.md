## D.1 Assessed version identity: tag, commit, CI, image, deployment

One commit links every artifact of the final release. Later commits on `staging` (documents, test records, the demo
video and this report) do not change the application; they reach `main` in a docs-only release PR whose merge commit
skips the deploy workflow, so the deployed image stays `cpms:8dbafcc…`.

| Item | Value | How it was checked |
|---|---|---|
| Tag | `v1.0.0` (GitHub Release "v1.0.0 (final release)", Latest, created 5 Dec 2026 by Kan) | `git rev-parse v1.0.0^{commit}` = `8dbafcc20eb084f011b2355d152366b11fdada84`; g14 |
| Commit on `main` | `8dbafcc` = merge of release PR #139 (`staging` → `main`, approved by James, 5 Dec) | GitHub PR #139 |
| Application version | `1.0.0` in `package.json`, `server/package.json`, `web/package.json` | build output in D.2 (`cpms@1.0.0`) |
| CI on the release PR | "CI & Docker Build" run 47513945621, job `test-and-docker` **success**: 18 files / 155 tests | g15 |
| CI inside the deploy run on `8dbafcc` | "Deploy demo" #7, run 47514568109, job `test / test-and-docker` **success** (gitleaks, deploy-script tests, migrate + seed, server tests, typecheck, build, Docker build) | r01 |
| Image | `cpms:8dbafcc20eb084f011b2355d152366b11fdada84`, digest `sha256:c0777a6e75fc…0e45f` | r02 job log |
| Migration job | `cpms-migrate-c4l7l` completed; no new migration since `v0.2.0` (9 folders) | r02; `git diff v0.2.0 v1.0.0 -- server/prisma/migrations` is empty |
| Cloud Run | service `cpms`, revision `cpms-00009-l8b` (deploy), then `cpms-00010-zxr` after the RS-01 restart (same digest), 100 % traffic, 4 vCPU / 2 GiB / max 2 instances | r02; rs-01-restart.txt |
| Smoke test | `/api/health`, `/api/ready`, `/`, login + `/api/auth/me`, logout: all PASS (D3-06 closed) | r02 |
| Backup before release | Cloud SQL `cpms-pg` on-demand backup `1796467016789` (5 Dec, SUCCESSFUL, taken by Kan) | release notes |
| URL | https://cpms-wpsgfzameq-as.a.run.app | A.2..A.6, video |

{{text docs/evidence/release-v1.0.0/r02-deploy-job-log.txt}}

{{figs docs/evidence/release-v1.0.0/r01-deploy-run-green.jpg|**r01** · Deploy demo #7 on `main` `8dbafcc`: `test-and-docker` and `deploy` green. || docs/evidence/github/g15-ci-run-release-pr-139.jpg|**g15** · CI run for release PR #139: `test-and-docker` success, Vitest report 18 files / 155 tests passed.}}

## D.2 Build, automated suite and regression on the final commit

TEST-REG-01 (AC-67) run on a clean worktree of tag `v1.0.0` (7 Dec 2026, Node 22.23.5, PostgreSQL 16, Playwright
1.63.0, fresh `npm ci`, empty databases). Nothing was skipped, filtered or retried. The same counts were recorded on the
release branch `2ab600e` (identical code) on 5 Dec and in CI.

| Step | Command | Passed | Failed | Skipped | Result |
|---|---|---|---|---|---|
| Migrate + seed | `prisma generate`, `prisma migrate deploy`, `prisma db seed` | – | – | – | 9 migrations, 8 users, 3 teams |
| Type check | `npm run typecheck` (server `tsc --noEmit`, web `tsc -b`) | – | 0 errors | – | exit 0 |
| Build | `npm run build` (Prisma generate, server `tsc`, web `vite build`) | – | – | – | exit 0 |
| Unit + API/DB integration | `npm test` (Vitest + Supertest, real `cpms_test` database) | **155** (18 files) | **0** | **0** | exit 0 |
| Browser E2E | `npm run test:e2e` (Playwright, Chromium) | **29** | **0** | **0** | exit 0 |
| Same server suite, verbose names | `cd server && npx vitest run --reporter=verbose` | 155 | 0 | 0 | exit 0 |

Test growth: `v0.1.0` 77 + 18 → `v0.2.0` 132 + 24 → `v0.3.0-rc.1` 149 + 29 → `v1.0.0` 155 + 29. No run in this history
has a failed or skipped test; `.skip`, `.only` and `todo` do not occur in `server/tests` or `web/e2e`. The CI job runs the
server suite, not the Playwright suite (limitation recorded since Lab 7); Playwright runs on the recorded commits.

The complete output (ANSI colour codes removed, nothing else changed; committed as
`docs/evidence/release-v1.0.0/regression-8dbafcc.txt`):

{{text docs/evidence/release-v1.0.0/regression-8dbafcc.txt}}

## D.3 Test excerpts: one domain rule and one access restriction

**Excerpt 1, cross-feature domain rule (TEST-47, F-08 × F-06, BR-12, AC-45).** Grading and revision requests block
each other through one server rule, also under concurrent requests: (a) no feedback → `409 FEEDBACK_REQUIRED`;
(b) open revision request on an open milestone → `409 REVISION_PENDING`; (c) graded → revision request
`409 SUBMISSION_GRADED`; (d) a parallel grade and revision request never both succeed; (e) a grade never lands on a
version that a parallel resubmission replaces. Setup: seed users (Sup1 supervises Alpha; S1, S2 are Alpha students),
real PostgreSQL test database, requests through the Express app with real session cookies (Supertest).

{{code v1.0.0:server/tests/grading.test.ts|13-37,190-246}}

Execution result on `v1.0.0` (`8dbafcc`), from the run in D.2:

{{text docs/evidence/release-v1.0.0/regression-8dbafcc.txt|1,7-9,152-159,307-308}}

**Excerpt 2, access restriction (TEST-60, F-09, AC-56, BR-01, BR-02, NFR-02, NFR-03).** The board API answers only to
the team's students and its assigned supervisor, with identical bodies; a student of another team and an unassigned
supervisor get **404** (no existence leak), a request without a session gets **401**, malformed or unknown ids get 404.
The check is made on the server by the shared team-scope middleware before the board route runs:

{{code v1.0.0:server/src/routes/teams.ts|26-31,44-48}}

Setup (seed: S1, S2 in Alpha; S3 in Beta; Sup1 supervises Alpha; Sup2 does not) and assertions:

{{code v1.0.0:server/tests/board.test.ts|11-26,209-229}}

Execution result on `v1.0.0` (`8dbafcc`), from the run in D.2:

{{text docs/evidence/release-v1.0.0/regression-8dbafcc.txt|1,7-9,210-217,307-308}}

## D.4 TDD red / green evidence

Every rule-bearing feature was written test-first: the red run is recorded on the commit that adds the tests (with
stubs), the green run on the implementation. The two chains in B.3 and B.4 show the commits in context.

| Work | Red (tests first) | Green (implementation) | Evidence files |
|---|---|---|---|
| F-01 authentication | `04f3cf1`, 6 Nov | `9408a6c`, 6 Nov | `docs/evidence/F-01/tdd-red*.txt`, `tdd-green*.txt` |
| F-02 authorization | 6 Nov 08:17 UTC, base `deeaf69` + tests | 6 Nov 08:21 UTC | `docs/evidence/F-02/` |
| F-03 milestones | 6 Nov 16:56 UTC | 6 Nov 17:21 UTC | `docs/evidence/F-03/` |
| F-04 submission | 7 Nov 09:24 UTC | 8 Nov 12:56 UTC | `docs/evidence/F-04/` |
| F-05 feedback | 9 Nov 21:31 (+07) | 10 Nov 14:12 (+07) | `docs/evidence/F-05/` |
| F-06 revision request / resubmission / history | `3c5512b` (F-06a), 23 Nov | `f0725a1` (F-06a), 23 Nov; #68 and #69 the same way | `docs/evidence/F-06/tdd-red-*.txt`, `tdd-green-*.txt` |
| F-07 milestone management | `7c44c29`, 24 Nov | `8c0f9cf`, 24 Nov | `docs/evidence/F-07/` |
| F-08 grading (chain 1) | `000c970`, 25 Nov | `801fa7b`, 25 Nov | `docs/evidence/F-08/` |
| F-09 progress board | `2687893`, 27 Nov | `65ebcb8`, 27 Nov | `docs/evidence/F-09/` |
| F-10 supervisor report (chain 2) | `e29a4f4`, 8 / 8 new tests failed | `0d96d3e`, 148 / 148 | `docs/evidence/F-10/` |
| F-11 hardening | `08c16bc`, 28 Nov | `b39b789`, 28 Nov | `docs/evidence/F-11/tdd-*.txt` |
| Lab 7 CR-01 grace window, Lab 6 UF-EX-01, FD-04 `canEdit` | see the table below | | |

{{include docs/final/process-evidence.md|heading=TDD evidence}}

Final-release example, FD-04 TEST-72 (server-computed `canEdit`, Lab 7 debt D-1). Red on `9458d93` (test added, no
implementation; the API returns no `canEdit` field):

{{text docs/evidence/final/tdd-red-test-72.txt|1-2,11-36}}

Green on `e42f62d` (full server suite after the implementation):

{{text docs/evidence/final/tdd-green-test-72.txt}}

## D.5 Non-functional results against their targets

| NFR | Target (SRS) | Final measurement on `v1.0.0` | Result |
|---|---|---|---|
| NFR-01 password storage | bcrypt cost ≥ 10, no plaintext | every stored hash `$2b$10$…` (native bcrypt, cost 10), none equals the password, no endpoint returns `passwordHash` (TEST-06, TEST-01, TEST-11) | PASS |
| NFR-02 authentication | 401 and no data on every protected endpoint | TEST-04 + 401 cases of TEST-31/38/43/49/60/65; live r16: anonymous `/api/auth/me`, teams, milestone, board, report, history all 401; UAT-06 | PASS |
| NFR-03 authorization | 403 wrong role, 404 other team | tests listed in C.8; live r16 (report 403, other team 404, 6 supervisor writes 403); UAT-04 | PASS |
| NFR-04 session cookie | httpOnly, SameSite=Lax, rolling 8 h, Secure in production | TEST-05; Secure flag by configuration review (`NODE_ENV=production` in the image) | PASS (Secure: review only) |
| NFR-05 durable data | data survives restart / redeploy | TEST-13, TEST-36; RS-01 restart (new revision kept session and record); r15; UAT-05 | PASS |
| **NFR-06 performance** | p97.5 < 500 ms, 0 non-2xx, 20 connections | `/api/auth/me` 80 ms, `/api/teams` 492 ms PASS; milestones list 2253, milestone detail 1484, board 1995, supervisor summary 1746, login 745 ms FAIL; 0 non-2xx, 0 errors | **FAIL** (D3-01, D3-11; known limitation) |
| NFR-07 usable states and errors | loading / empty / error states, field errors, no stack traces | TEST-67..70, TEST-E2E-01..05; live r13, r14 | PASS |
| NFR-08 no secrets, config by env | no secret in Git or bundle | gitleaks on every PR and in deploy run 47514568109; TEST-SEC-01 red 47367688828 / green 47367890850 | PASS |
| NFR-09 one submission under concurrency | parallel submit → one 201 + one 409 | TEST-15; same pattern TEST-30, TEST-34, TEST-48 | PASS |

TEST-NFR-06 output on the final revision (5 Dec 2026, client on home internet in Thailand, so latencies include the
network round trip; the target and the test were not changed after the failure, decision D-20):

{{text docs/evidence/F-11/load-test-v1.0.0.txt}}

## D.6 Independent UAT and re-test records

The final acceptance test was run on the deployed `v1.0.0` on 6 Dec 2026 by the partner team PMELS (Lab 6 partner):
tester Tana Udompornkul typed every sign-in and decided PASS / FAIL for each case; James coordinated the handoff and the
product-team triage (PR #141, reviewed by Kan). Result: **8 / 8 PASS**, signed "Accepted with documented minor
limitations" (finding F-01 = defect D3-12, minor History label). The record is embedded unchanged; the case
definitions UAT-01..UAT-08 are in the appendix (X.2).

{{include docs/uat/final-retest-v1.0.0.md}}

## D.7 Defect, change and technical-debt register

All findings from deployment, UAT, maintenance, the release candidate and the final work, with status and re-test. Open
at the end: D3-01 and D3-11 (NFR-06, known limitation), D3-12 (minor UI label), accepted debt D-4 and D3-14..D3-17.

{{include docs/change-register.md}}

## D.8 Product Definition of Done review

{{include docs/final/dod-review.md}}

## D.9 Deployment evidence and restart check (RS-01)

The release notes of `v1.0.0` are embedded unchanged: identity, contents, runtime change, migrations, test results,
post-deploy checks r01..r16 (all PASS; screenshots in Part A), RS-01 and the NFR-06 re-test.

{{include docs/evidence/release-v1.0.0/notes.md}}

{{text docs/evidence/release-v1.0.0/rs-01-restart.txt}}

{{figs docs/evidence/release-v1.0.0/rs01-a-before-restart.jpg|**RS-01 a** · before the restart. || docs/evidence/release-v1.0.0/rs01-b-after-restart-session-kept.jpg|**RS-01 b** · after the restart to `cpms-00010-zxr`: the existing session still works (sessions are in PostgreSQL).}}

## D.10 Setup and reproduction summary

| Topic | Summary |
|---|---|
| Dependencies | Node.js 22+ (npm 10+), Docker with Compose (PostgreSQL 16 in a container), Chromium for Playwright (`npx playwright install chromium`). Server: Express 5, TypeScript, Prisma 6, native `bcrypt`. Web: React 19, Vite, Tailwind v4. Tests: Vitest 4.1 + Supertest, Playwright |
| Environment variables (`server/.env` from `server/.env.example`, git-ignored) | `DATABASE_URL` (e.g. `postgresql://app:app@localhost:5433/cpms_dev`), `TEST_DATABASE_URL` (`…/cpms_test`), `SESSION_SECRET` (random 32+ characters), `SEED_PASSWORD` (empty locally; required and not the default in production), `PORT` (3000 local, 8080 Cloud Run), `NODE_ENV`. Load test only: `LOAD_TEST_URL`, `LOAD_TEST_EMAIL`, `LOAD_TEST_PASSWORD`, `LOAD_TEST_VERSION` |
| Local setup | `npm install` → `npm run db:up` → `cp server/.env.example server/.env` (set `SESSION_SECRET`) → `npm run db:migrate` → `npm run db:seed` → `npm run dev` (web http://localhost:5173, API http://localhost:3000) |
| Tests | `npm test` (server, uses `cpms_test` only), `npm run test:e2e`, `npm run typecheck`, `npm run build`, `npm run load-test` (NFR-06, against a URL) |
| Docker | `docker compose up --build -d --wait` (database + migrate/seed job + app on :8080); `docker build -t cpms-app .` builds the image Cloud Run runs |
| Migration and seed | 9 Prisma migrations in `server/prisma/migrations`; seed upserts 2 supervisors, 6 students, 3 teams and keeps app data; in production the Cloud Run job `cpms-migrate` runs `prisma migrate deploy` + seed before the new revision |
| Deployment | PR → CI `test-and-docker`; merge to `main` → "Deploy demo": CI again, keyless Workload Identity login, image `cpms:<full SHA>` to Artifact Registry, `cpms-migrate`, Cloud Run `cpms` (4 vCPU, 2 GiB, max 2 instances), smoke test incl. login. Secrets in Secret Manager; GCP settings in the GitHub environment `demo`. Cloud SQL backup before a release; rollback = Deploy demo with an earlier SHA |
| Test accounts | Synthetic seed accounts `sup1@cpms.test`, `sup2@cpms.test`, `s1@cpms.test` … `s6@cpms.test`. Local password: the documented local default (README). Deployed password: only through the private course handoff; not in this PDF or in Git |

Current detailed instructions: repository `README.md` (updated to `v1.0.0` in #130) and `docs/labs/lab-05/deployment.md`.
