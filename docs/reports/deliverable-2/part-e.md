## E.1 Candidate identity: tag, commit, CI, image, deployment

One commit links every artifact of the candidate. Later commits on `staging` (docs and this report) are not part of
the candidate and do not replace it; the next release will be a new tag.

| Item | Value | How it was checked |
|---|---|---|
| Tag | `v0.3.0-rc.1` (GitHub pre-release, created 29 Nov 2026 by Kan) | `git rev-parse v0.3.0-rc.1^{commit}` = `8fd20e5acb8fdf3a4f7dee3532d5477e9e25658d` |
| Commit on `main` | `8fd20e5` = merge of release PR #119 (`staging` → `main`, approved and merged by James 28 Nov 15:03 UTC) | GitHub PR #119 |
| Application version | `0.3.0-rc.1` in `package.json`, `server/package.json`, `web/package.json` | build output in E.2 (`cpms@0.3.0-rc.1`) |
| Code tested before release | `release/109-v0.3.0-rc.1` `ab469db`; `ab469db..8fd20e5` changes only `docs/evidence/release-v0.3.0-rc.1/{notes.md,regression.txt}` | `git diff --stat ab469db 8fd20e5` (2 files, docs only) |
| CI (release PR head `29e6def`) | "CI & Docker Build" run 46157259823, job `test-and-docker` **success** (gitleaks, deploy-script tests, migrate + seed, server tests, typecheck, build, Docker build) | GitHub Actions API, job steps all `success` |
| CI on the tag commit | "Deploy demo" run 46157822479, job `test / test-and-docker` on `8fd20e5` **success** (same steps) | job 141018248572 |
| Image | `cpms:8fd20e5acb8fdf3a4f7dee3532d5477e9e25658d`, digest `sha256:44b6e08f…6c0f` | deploy job log (r02) |
| Migration job | `cpms-migrate-84gvv` completed; no new migration since `v0.2.0` (same 9 folders) | r02; `git diff v0.2.0 v0.3.0-rc.1 -- server/prisma/migrations` is empty |
| Cloud Run | service `cpms`, revision `cpms-00008-wlm`, 100 % traffic | deploy job log (r02) |
| Smoke test | `/api/health`, `/api/ready`, `/` PASS; login SKIP (no smoke credentials, D3-06) | deploy run summary |
| Backup before release | Cloud SQL `cpms-pg` backup `7f028cbf-a0a7-4e9b-b99a-9f75b1b8a594` ("pre-v0.3.0-rc.1", 28 Nov 21:45 Bangkok, by James) | RC notes |
| URL | https://cpms-wpsgfzameq-as.a.run.app | post-deploy checks E.4 |

Deploy run 46157822479 job steps (from the GitHub Actions API): `test / test-and-docker` 15:03:26–15:05:23 UTC (secret
scan, deploy scripts, `npm ci`, migrate + seed, server tests 30 s, typecheck, build, Docker build: all success), then
`deploy` 15:05:27–15:07:47 UTC (validate settings, keyless auth, build and push image, verify image + migrate + deploy,
smoke test, record deployment: all success).

{{figs docs/evidence/release-v0.3.0-rc.1/r01-deploy-run-green.jpg@0-700|**r01** · Deploy demo run 46157822479 on `main` `8fd20e5`: both jobs green. || docs/evidence/release-v0.3.0-rc.1/r02-deploy-job-steps.jpg|**r02** · deploy job steps; log lines show revision `cpms-00008-wlm` serving 100 % and `cpms-migrate-84gvv` completed.}}

{{figs docs/evidence/github/g07-release-v0.3.0-rc.1.jpg|**g07** · GitHub pre-release `v0.3.0-rc.1` on commit `8fd20e5` (verified), with contents, deploy run, revision and test counts. || docs/evidence/github/g08-ci-run-release-pr-119.jpg|**g08** · CI run for release PR #119 (`staging` → `main`): `test-and-docker` success.}}

## E.2 Build, automated suite and regression on the candidate commit

Run for this report on **29 Nov 2026 08:09–08:14 UTC** on a clean checkout of tag `v0.3.0-rc.1` (`git worktree add
… v0.3.0-rc.1`, fresh `npm ci`, empty PostgreSQL 16 databases, Node 22.23.5, Playwright 1.63.0 Chromium). Nothing was
skipped, filtered or retried.

| Step | Command | Passed | Failed | Skipped | Result |
|---|---|---|---|---|---|
| Install | `npm ci` | – | – | – | 318 packages |
| Type check | `npm run typecheck` (server `tsc --noEmit`, web `tsc -b`) | – | 0 errors | – | exit 0 |
| Build | `npm run build` (Prisma generate, server `tsc`, web `vite build`) | – | – | – | exit 0 |
| Unit + API/DB integration | `npm test` (Vitest + Supertest, real `cpms_test` DB, 9 migrations present and applied) | **149** (18 files) | **0** | **0** | exit 0 |
| Browser E2E | `cd web && npx playwright test --trace off` (dev DB migrated + seeded) | **29** | **0** | **0** | exit 0 |
| Same suite, verbose names | `cd server && npx vitest run --reporter=verbose` | 149 | 0 | 0 | exit 0 |

Earlier runs of the same code, for comparison: `ab469db` (release branch, 28 Nov 14:09 UTC) 149 + 29 passed; CI run
46157259823 and deploy run 46157822479 green. Sprint 2 baseline (`c066576`, 26 Nov) 132 + 24 passed; Sprint 1 release
(`v0.1.0`) 77 + 18 passed. No run in this history has a failed or skipped test.

The complete output follows (ANSI colour codes removed, nothing else changed; the file is committed as
`docs/evidence/release-v0.3.0-rc.1/regression-8fd20e5.txt`):

{{text docs/evidence/release-v0.3.0-rc.1/regression-8fd20e5.txt|1-146}}

## E.3 Cross-feature and regression checks

New work changes shared data (versions, grades, `lateAt`, `closedAt`) that older screens and rules read, so the suite
contains checks that cross feature boundaries. All pass on `8fd20e5`.

| Check | Features crossed | What it proves | Test |
|---|---|---|---|
| Sprint 1 journey unchanged | F-01..F-05 | create → submit → teammate view → feedback → lock still works after F-06/F-07/F-08/Lab 7 | TEST-E2E-01, TEST-E2E-02 |
| Full Sprint 2 journey | F-03, F-04, F-05, F-06, F-08 | create → submit → feedback → revision → resubmit → feedback → grade; student sees grade and history | TEST-E2E-06, TEST-51 |
| Closed milestone everywhere | F-07 × F-04, F-06 | closed blocks submit, edit, resubmit and revision request (409), allows feedback | TEST-42, TEST-E2E-07 |
| Grading vs revisions | F-08 × F-06 | `REVISION_PENDING`, `SUBMISSION_GRADED`, parallel requests | TEST-47 (B.9) |
| Grace window vs edit/close | Lab 7 × F-07, F-05, F-06 | `lateAt` kept on extend, lock and closed rules inside grace | TEST-53, TEST-55, TEST-E2E-08 |
| Teammate lock | F-05 × F-02 | lock applies to every team student (Lab 6 UF-EX-01) | TEST-27 |
| Board from all earlier data | F-09 × F-04..F-08, Lab 7 | resubmitted + graded, late, expired-revision cards in the right columns | TEST-59, TEST-E2E-09 |
| Report equals board | F-10 × F-09 | the report uses the same `toBoardCard` and status function; Alpha row = board summary | TEST-62, r12 vs r10 |
| Screen states on all pages | F-11 × F-01..F-10 | loading, empty, error, **Try again** only for network/5xx | TEST-67, TEST-68, TEST-70 |
| Migration keeps old data | F-06 × Sprint 1 data | every submission becomes version 1, feedback linked | TEST-36, v0.2.0 r05a/r05b |

## E.4 Post-deployment checks of the candidate

The release-candidate notes are embedded unchanged: identity, contents since `v0.2.0`, endpoints, migrations, test
results and the 14 post-deploy checks r01, r02, r05..r16 (all PASS). The critical journey (r05..r09), persistence after
re-login (r15) and the forbidden API calls (r16) are shown as screenshots in A.2 and C.6.

{{include docs/evidence/release-v0.3.0-rc.1/notes.md}}

{{figs docs/evidence/release-v0.3.0-rc.1/r09-graded.jpg|**r09** · F-08 AC-43 on the candidate · sup1 grades the new submission 85 (Sprint 2 feature on the Sprint 3 candidate). || docs/evidence/release-v0.3.0-rc.1/r12-report-supervisor.jpg|**r12** · F-10 on the candidate · the report reads the same stored data as the board (C.6).}}

## E.5 Failed / skipped tests, unresolved defects and debt

| Kind | Item | Status |
|---|---|---|
| Failed tests | none in E.2, in the RC regression, or in CI runs 46157259823 / 46157822479 | – |
| Skipped tests | none (`it.skip`, `test.skip`, `.only` do not occur in `server/tests` or `web/e2e`) | – |
| CI scope | CI (`test-and-docker`) runs gitleaks, deploy-script tests, the server suite, typecheck, build and Docker build, but **not** the 29 Playwright tests; they run locally on the recorded commits (E.2, RC regression). Unchanged since Lab 7 (limitation 2) | Accepted; E2E runs again on the final commit (AC-67) |
| Not yet run | TEST-NFR-06 on the deployment (AC-63); TEST-SEC-01 red half in CI (AC-66); TEST-REG-01 final regression (AC-67) | Planned, dates in E.6 |
| Possible defect | D3-01: `POST /api/auth/login` slow under 20 concurrent logins in the local dry run (p97.5 8.6 s) | Open; measure on Cloud Run 30 Nov |
| Debt | D3-06 smoke test skips login; D3-07 Lab 7 debt D-1 (UI repeats deadline check), D-4 (`npm audit` high findings in Prisma CLI, build-time only) | Open / accepted, see C.9 |
| Dependency audit | The Docker build stage `npm ci` reports 6 findings (1 moderate, 4 high, 1 critical) over **all** dependencies including dev tools. `npm audit --omit=dev` (what the runtime image installs) reports only the 4 high Prisma CLI findings (D-4). The critical one is `vitest` (test runner, advisory about its UI server, which the project does not run); the moderate one is `@vitest/mocker`. Not in the deployed request path. Recorded as D3-10 in the change register; plan: update Vitest to the patched 4.1.x before the final candidate | Open, 12 Dec, Kan |
| Cosmetic | A revision reason that ends with "." shows two periods in the revision line (noted in the v0.2.0 notes) | Open, low; fix with D-1 on 12 Dec if time allows |

No test was weakened, skipped or deleted to get a green run; changes to Sprint 1 tests are listed in A.2.

## E.6 Readiness review and plan to 13 December

Decision (from the Sprint 3 status, C.9 section 5): **ready as the D2 integrated candidate; not yet ready as the final
release.** The candidate is on `main`, tagged, deployed and verified; Sprint 1 and Sprint 2 behaviour, authentication,
backend permissions and record ownership still work (E.2, E.3, E.4). Remaining before the final release: AC-63
(deployed load test), AC-66 red half, AC-67 final regression, UAT re-tests and the final video.

| Date | Item | IDs | Owner | Done when |
|---|---|---|---|---|
| 29 Nov | D2 report submitted to LEB2 | #111 | Kan | PDF uploaded by 23:59 |
| 30 Nov | Deployed load test on `cpms-00008-wlm` | AC-63, TEST-NFR-06, D3-01 | Kan | `docs/evidence/F-11/load-test-v0.3.0-rc.1.txt` saved; PASS, or D3-01 updated with measured numbers |
| 30 Nov | Secret-scan red run on a scratch branch | AC-66, TEST-SEC-01 | Kan | red and green run links saved |
| 30 Nov | Smoke login values in the `demo` environment | D3-06 | Kan | next deploy summary shows login PASS |
| 1–11 Dec | Final examination period: no feature work; only a fix for D3-01 if the measurement fails | D3-01 | Kan (fix), James (review) | fix PR reviewed and merged |
| 12 Dec | Debt D-1 `canEdit` (optional), Vitest update (D3-10) | D-1, D3-10 | Kan | E2E green, PR reviewed |
| 12 Dec | Final candidate `1.0.0`: release branch, Cloud SQL backup, release PR, deploy | F-11, all | Kan (release), James (backup, review) | deploy run green, revision recorded |
| 12 Dec | Final regression on the final commit | AC-67, TEST-REG-01 | Kan | 0 failed, journeys TEST-E2E-01/02, 06/07, 08, 09/10 pass |
| 12 Dec | UAT re-tests UAT-01..UAT-06 + board and report cases on the deployed final candidate | UAT, F-09, F-10 | James | each case PASS or a new register row |
| 12 Dec | Post-deploy checks and final demo video on the tagged version | all | Kan (checks), James (video) | checks recorded, video recorded |
| 13 Dec | Tag `v1.0.0` on `main`; final report submitted | all | Kan and James | tag = deployed image = CI run |

## E.7 Setup and reproduction summary

| Topic | Summary |
|---|---|
| Dependencies | Node.js 22+ (npm 10+), Docker with Compose (PostgreSQL 16 runs in a container), Chromium for Playwright (`npx playwright install chromium`). Server: Express 5, TypeScript, Prisma 6. Web: React 19, Vite, Tailwind v4. Tests: Vitest + Supertest, Playwright |
| Environment variables (`server/.env`, from `server/.env.example`; git-ignored) | `DATABASE_URL` (e.g. `postgresql://app:app@localhost:5433/cpms_dev`), `TEST_DATABASE_URL` (`…/cpms_test`), `SESSION_SECRET` (random 32+ chars), `SEED_PASSWORD` (empty locally; required and non-default in production), `PORT` (3000 local, 8080 Cloud Run), `NODE_ENV`. Load test only, from the shell: `LOAD_TEST_URL`, `LOAD_TEST_EMAIL`, `LOAD_TEST_PASSWORD`, `LOAD_TEST_VERSION` |
| Local setup | `npm install` → `npm run db:up` → `cp server/.env.example server/.env` (set `SESSION_SECRET`) → `npm run db:migrate` → `npm run db:seed` → `npm run dev` (web http://localhost:5173, API http://localhost:3000) |
| Tests | `npm test` (server, uses `cpms_test`, never `cpms_dev`), `npm run test:e2e`, `npm run typecheck`, `npm run build` |
| Docker | `docker compose up --build -d --wait` (db + migrate/seed job + app on :8080); `docker build -t cpms-app .` builds the image Cloud Run runs |
| Migration and seed | Prisma migrations in `server/prisma/migrations` (9 folders); `npm run db:deploy` / `db:migrate`; seed upserts 2 supervisors, 6 students, 3 teams and keeps app data; in production the Cloud Run job `cpms-migrate` runs `prisma migrate deploy` + seed |
| Deployment | PR → CI `test-and-docker`; merge to `main` → "Deploy demo": CI again, keyless Workload Identity login, image `cpms:<full SHA>` to Artifact Registry, `cpms-migrate`, Cloud Run `cpms`, smoke test. Secrets in Secret Manager; GCP settings in the GitHub environment `demo`. Cloud SQL backup before a release; rollback = Deploy demo with an earlier SHA |
| Test accounts | Synthetic seed accounts `sup1@cpms.test`, `sup2@cpms.test`, `s1@cpms.test` … `s6@cpms.test`. Local password: the documented local default (README). Deployed password: given only through the private course handoff; it is not in this PDF or in Git |

The detailed, current instructions are in the repository `README.md` (updated in #110, PR #121) and the Lab 5
deployment guide `docs/labs/lab-05/deployment.md`.
