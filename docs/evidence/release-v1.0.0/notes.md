# Release v1.0.0 (final release)

FD-06 #128. Drafted 5 Dec 2026 on `release/128-v1.0.0` (cut from `staging` `d6d9c4e`). Deploy, post-deploy, restart
and load-test fields are filled in after the release PR merges into `main`.

## Release identity

| Item | Value |
|---|---|
| Tag | `v1.0.0` on the release merge commit (created by Kan in the GitHub UI), after deploy |
| Merge commit on `main` | after deploy |
| Deployed image tag (`cpms:<sha>`) | after deploy (must equal the merge commit) |
| CI run (`test-and-docker`, release PR head) | after deploy |
| Deploy run ("Deploy demo") | after deploy (smoke must show login PASS, D3-06) |
| Cloud Run revision (`cpms`) | after deploy |
| `cpms-migrate` execution | after deploy (no new migration; the job's seed re-hashes the 8 demo accounts at cost 10) |
| Cloud SQL backup before release | after backup (taken by Kan) |
| Previous release | `v0.3.0-rc.1` = `8fd20e5` (D2 release candidate, stays identifiable); `v0.2.0` = `4b4b7e0`; `v0.1.0` = `3da07d0` |
| Live URL | https://cpms-wpsgfzameq-as.a.run.app |

## Contents since v0.3.0-rc.1

| Item | What | Issues / PRs |
|---|---|---|
| D2 docs and report | SRS/SDS/features/traceability D2 baseline, D2 report PDF source | #110 (PR #121), #111 (PR #122) |
| NFR-06 deployed load test | `docs/evidence/F-11/load-test-v0.3.0-rc.1.txt`: FAIL 5 of 7 endpoints; defects D3-01 (login) and D3-11 (slow GETs) | #123 (PR #133) |
| D3-01 / D3-11 fix | native `bcrypt` instead of `bcryptjs`, seed cost 12 -> 10 (NFR-01 floor), Prisma pool 7 + session pool 3 per instance (`server/src/db.ts`), Cloud Run `--cpu 4 --memory 2Gi --max-instances 2` | #124 (PR #134) |
| TEST-SEC-01 + smoke login | red and green CI runs of the secret scan (AC-66), smoke login values for D3-06 | #125 (PR #135) |
| Debt D-1 | `GET /api/milestones/:id` returns server-computed `canEdit`; the submission form uses it (TEST-72) | #126 (PR #136) |
| D3-10 / D-4 | Vitest 4.1.12, `npm audit` review | #127 (PR #137) |
| Release prep | version 1.0.0, migration rehearsal, review nits from #124 (comments in `server/vitest.config.ts`, `deploy/deploy.sh`) | #128 |

No new feature since `v0.3.0-rc.1`. No new or changed API endpoint; `GET /api/milestones/:id` adds the `canEdit` field.

## Runtime change in production

`deploy/release.sh` (#124) updates the Cloud Run service with `--cpu=4 --memory=2Gi --max-instances=2`. This deploy is
the first one that applies it (rc.1 ran on the previous settings). Max 2 instances x (7 Prisma + 3 session) = 20
database connections, under the 25 `max_connections` of `db-f1-micro`.

## Database migrations

None. `git diff origin/main -- server/prisma/migrations` is empty (same 9 migration folders as `v0.2.0` and
`v0.3.0-rc.1`). Rehearsal: [migration-rehearsal.txt](migration-rehearsal.txt) (rc.1 schema + app data, then the
release `prisma migrate deploy && prisma db seed`: no pending migration, all rows kept, demo password still valid).

## Test results (TEST-REG-01, AC-67, before release PR)

On `release/128-v1.0.0` `2ab600e` (staging `d6d9c4e` + version bump): typecheck and build ok, `npm test` 18 files /
155 tests passed, Playwright 29 passed, 0 failed, 0 skipped. Journeys TEST-E2E-01/02 (Sprint 1), 06/07 (Sprint 2),
08 (Lab 7), 09/10 (Sprint 3) pass. Full output: [regression.txt](regression.txt).

## Post-deploy checks (production)

After deploy. Same set as `v0.3.0-rc.1` (r01..r16), screenshots in this folder.

## RS-01 restart persistence

After deploy: record noted, `gcloud run services update cpms --update-labels restart=<date>` (new revision), log in
again, same record shown. Screenshot and command output in this folder.

## TEST-NFR-06 on v1.0.0

After deploy: `docs/evidence/F-11/load-test-v1.0.0.txt` (re-test of D3-01 and D3-11 after #124).
