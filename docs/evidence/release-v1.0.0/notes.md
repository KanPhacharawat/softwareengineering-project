# Release v1.0.0 (final release)

FD-06 #128. Drafted 5 Dec 2026 on `release/128-v1.0.0` (cut from `staging` `d6d9c4e`); deployed 5 Dec 2026 18:31
(Bangkok time); post-deploy checks 18:33-18:40, RS-01 restart 18:41-18:43, load test 18:48 (all Bangkok time, 5 Dec).

## Release identity

| Item | Value |
|---|---|
| Tag | `v1.0.0` on `8dbafcc` (created by Kan in the GitHub UI) |
| Merge commit on `main` | `8dbafcc20eb084f011b2355d152366b11fdada84` (release PR #139, merged by KanPhacharawat 5 Dec 11:27 UTC, approved by maneejames) |
| Deployed image tag (`cpms:<sha>`) | `8dbafcc20eb084f011b2355d152366b11fdada84` = merge commit; digest `sha256:c0777a6e75fc90a44325dce784402a0fbbc611f80dd4dc8918c7445943e0e45f` |
| CI run (`test-and-docker`, release PR #139 head `62327b5`) | https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/47513945621 (green) |
| Deploy run ("Deploy demo" #7) | https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/47514568109 (success, 4m 21s; smoke PASS `/api/health`, `/api/ready`, `/`, login + `/api/auth/me`, logout: D3-06 closed) |
| Cloud Run revision (`cpms`) | `cpms-00009-l8b`, 100% traffic (4 vCPU, 2Gi, max 2 instances); after the RS-01 restart `cpms-00010-zxr` (same image) |
| `cpms-migrate` execution | `cpms-migrate-c4l7l`, completed (no new migration; the job's seed re-hashes the 8 demo accounts at cost 10) |
| Cloud SQL backup before release | `cpms-pg` on-demand backup `1796467016789` (window start 2026-12-05T10:36:56Z, SUCCESSFUL, taken by Kan in Cloud Shell) |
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

## Post-deploy checks (production, 5 Dec 2026)

Run in the built-in browser against the live URL; the tester typed the passwords. New data: milestone
`v1.0.0 check 2026-12-05` in team Alpha. All PASS.

| # | Check | Result | Evidence |
|---|---|---|---|
| r01 | Deploy demo run #7 green (test-and-docker 1m 52s + deploy 2m 22s) on `8dbafcc` | PASS | [r01](r01-deploy-run-green.jpg) |
| r02 | Deploy job: image pushed with digest, `cpms-migrate-c4l7l` completed, revision `cpms-00009-l8b` 100%, smoke PASS incl. login (job log excerpt; GitHub shows step logs only when signed in) | PASS | [r02](r02-deploy-job-log.txt) |
| r05 | sup1 creates milestone (Sprint 1 flow) | PASS, status OPEN | [r05](r05-milestone-created.jpg) |
| r06 | s1 submits title + link; API `canEdit` true for s1 before submitting (#126) | PASS, SUBMITTED, Version 1 | [r06](r06-submission-saved.jpg) |
| r07 | sup1 records feedback; API `canEdit` false for the supervisor, no submission form | PASS, FEEDBACK_GIVEN | [r07](r07-feedback-saved.jpg) |
| r08 | s1 sees "Locked after feedback", feedback and grade; `canEdit` false; `PUT /submission` after feedback -> 409 `SUBMISSION_LOCKED` (rule rejection) | PASS | [r08a](r08a-student-locked.jpg), [r08b](r08b-student-sees-feedback-grade.jpg) |
| r09 | sup1 grades 92 (F-08) | PASS, Grade 92 / 100 | [r09](r09-graded.jpg) |
| r10 | F-09 board as s1: 10 milestones, graded 3 / 10, average 89 ((90+85+92)/3), new milestone in Feedback given with score 92 | PASS | [r10](r10-board-student.jpg) |
| r11 | F-09 board as sup1 shows the same data | PASS | [r11](r11-board-supervisor.jpg) |
| r12 | F-10 report as sup1: Alpha row matches the board (10 milestones, 7 submitted, 1 late, 3 missing, graded 3 / 10, average 89) | PASS | [r12](r12-report-supervisor.jpg) |
| r13 | F-10 report as s1: "You do not have permission to do this" | PASS | [r13](r13-report-student-forbidden.jpg) |
| r14 | F-11 field errors on empty milestone form, `aria-invalid` + `aria-describedby` (`milestone-title-error`, `milestone-due-error`) | PASS | [r14](r14-field-error.jpg) |
| r15 | Persistence: after log out / log in as s1 and reload: FEEDBACK_GIVEN, Version 1, feedback kept, grade 92 | PASS | [r15](r15-persisted-after-relogin.jpg) |
| r16 | Forbidden API as s1: report 403, Beta board 404, Beta milestones 404, own board 200; `PUT /grade`, `POST /feedback`, `POST /revision-request`, `PATCH /milestones/:id`, `POST /close`, `POST /teams/:id/milestones` all 403. Anonymous: `/api/auth/me`, `/api/teams`, milestone, board, report, history all 401 | PASS | [r16](r16-forbidden-api.jpg) |

Cloud Run console screenshots (r03/r04) are replaced by the deploy job log (r02) and the RS-01 `gcloud` output.

## RS-01 restart persistence

PASS. Record noted before restart (r15). Kan ran `gcloud run services update cpms --update-labels restart=2026-12-05` in
Cloud Shell: new revision `cpms-00010-zxr` (100%, same image digest, 4 vCPU / 2Gi / max 2). The s1 session from before
the restart was still valid, and after log out / log in again the same milestone showed FEEDBACK_GIVEN, Version 1, the
same feedback and Grade 92 / 100. Output and timeline: [rs-01-restart.txt](rs-01-restart.txt); screenshots
[before](rs01-a-before-restart.jpg), [after, session kept](rs01-b-after-restart-session-kept.jpg),
[after, logged in again](rs01-c-after-restart-relogin.jpg).

## TEST-NFR-06 on v1.0.0

**FAIL** (5 of 7 endpoints), [load-test-v1.0.0.txt](../F-11/load-test-v1.0.0.txt), same client and network as the rc.1
run. All non-2xx responses and errors are gone and login p97.5 dropped from 9319 ms to 745 ms, but login and the four
DB-heavy GETs (milestones list 2253 ms, milestone detail 1484, board 1995, supervisor summary 1746) still miss the
500 ms target. D3-01 and D3-11 stay open as known limitations of v1.0.0 (change register v1.8). Expected next step: a
larger Cloud SQL tier than `db-f1-micro` (not proven as the cause).
