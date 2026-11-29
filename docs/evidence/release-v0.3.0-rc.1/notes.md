# Release v0.3.0-rc.1 (D2 integrated candidate)

S3-04 #109. Drafted 27 Nov 2026, updated 28 Nov after F-10 #107 and F-11 #108 merged; deployed 28 Nov 2026 22:07
(Bangkok time); post-deploy checks 29 Nov 2026 12:44-12:52 (Bangkok time).

## Release identity

| Item | Value |
|---|---|
| Tag | `v0.3.0-rc.1` on `8fd20e5` (created by Kan in the GitHub UI) |
| Merge commit on `main` | `8fd20e5acb8fdf3a4f7dee3532d5477e9e25658d` (release PR #119, merged by maneejames 28 Nov 15:03 UTC) |
| Deployed image tag (`cpms:<sha>`) | `8fd20e5acb8fdf3a4f7dee3532d5477e9e25658d` = merge commit; digest `sha256:44b6e08f3dc84e73e41c15dec92a06f630d0d6f8945cc68c48c5f94fb7cb6c0f` |
| CI run (`test-and-docker`, release PR head `29e6def`) | https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/46157259823 (green) |
| Deploy run ("Deploy demo" #6) | https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/46157822479 (success, 4m 25s; smoke PASS `/api/health`, `/api/ready`, `/`; login SKIP, no smoke credentials) |
| Cloud Run revision (`cpms`) | `cpms-00008-wlm`, 100% traffic |
| `cpms-migrate` execution | `cpms-migrate-84gvv`, completed (no new migration in this release) |
| Cloud SQL backup before release | `cpms-pg` backup `7f028cbf-a0a7-4e9b-b99a-9f75b1b8a594` ("pre-v0.3.0-rc.1", 28 Nov 2026 21:45 Bangkok, SUCCESSFUL, taken by James). The v0.2.0 backup shows as `075b1e66-a109-4877-8e10-f922cafd38a0` in the Console (the v0.2.0 notes recorded `1795628796635` from the gcloud list) and is kept |
| Previous release | `v0.2.0` = `4b4b7e0` (Sprint 2 release, stays identifiable) |
| Live URL | https://cpms-wpsgfzameq-as.a.run.app |

## Contents since v0.2.0

| Item | What | Issues / PRs |
|---|---|---|
| F-09 Team progress board | `GET /api/teams/:teamId/board` + `/teams/:teamId/board`: summary (counts per status, graded, average score, closed) and five status columns; same view for team students and the assigned supervisor | #103 (PR #112), #106 (PR #115) |
| Sprint 3 contracts | F-09 v0.2, F-10 v0.2, F-11 v0.2 (`docs/sprints/sprint-3/`) | #103 (PR #112), #104 (PR #113), #105 (PR #114) |
| Sprint 2 docs | SRS 1.2, SDS 1.2, features 1.1, traceability 2.0, completion table, change register | #75 (PR #100) |
| F-10 Supervisor summary report | `GET /api/reports/supervisor-summary` + `/reports` page: per-team milestone status counts, graded and average score for the supervisor's teams; students 403 | #104 (PR #113), #107 (PR #116) |
| F-11 Hardening | **Try again** on network/5xx errors, `aria-busy` on milestones skeleton, field errors linked with `aria-describedby`, `npm run load-test` (NFR-06), CI secret scan with pinned gitleaks (NFR-08) | #105 (PR #114), #108 (PR #117) |
| Lab 7 docs | deploy evidence, metrics, readiness, Lab 7 report | #85 (PR #98), #86 (PR #101), #87 (PR #99), #88 (PR #102) |

Not in this candidate (before 13 Dec): deployed load-test run (NFR-06; local dry run: login p97.5 ~8.6 s with bcrypt cost 12, expected to be recorded as a defect), TEST-SEC-01 red-run CI evidence, AC-67 final regression on `v1.0.0`.

## New API endpoints

| Method | Path | Role |
|---|---|---|
| GET | `/api/teams/:teamId/board` | Team member or assigned supervisor (others 404, anonymous 401) |
| GET | `/api/reports/supervisor-summary` | Supervisor only (student 403, anonymous 401) |

## Database migrations

None. `server/prisma/migrations` is unchanged since `v0.2.0` (same 9 migration folders; `git diff origin/main -- server/prisma/migrations` is empty); F-09, F-10 and F-11 add no schema change.

## Test results (before release PR)

On `release/109-v0.3.0-rc.1` (staging `f7fef7e` merged + version bump): typecheck and build ok, `npm test` 18 files /
149 tests passed, Playwright 29 passed, 0 failed, 0 skipped. Full output: [regression.txt](regression.txt).
Cross-feature checks: TEST-E2E-09 creates and submits a milestone through the Sprint 1/2 flows, then reads it on the F-09
board as student and supervisor; TEST-E2E-10 reads the same data on the F-10 supervisor report (student 403). Sprint 1
journeys TEST-E2E-01/02, Sprint 2 journeys TEST-E2E-06/07 and Lab 7 TEST-E2E-08 pass unchanged.

## Post-deploy checks (production, 29 Nov 2026)

Run in a browser against the live URL; the tester typed the passwords. New data: milestone `v0.3.0-rc.1 check 2026-11-29`
in team Alpha. All PASS.

| # | Check | Result | Evidence |
|---|---|---|---|
| r01 | Deploy demo run green (test-and-docker + deploy) | PASS | [r01](r01-deploy-run-green.jpg) |
| r02 | Deploy job steps: build + push, migrate, deploy, smoke test all green; revision `cpms-00008-wlm` 100%, `cpms-migrate-84gvv` completed (from job log) | PASS | [r02](r02-deploy-job-steps.jpg) |
| r05 | sup1 creates milestone (Sprint 1 flow) | PASS, status OPEN | [r05](r05-milestone-created.jpg) |
| r06 | s1 submits title + link | PASS, SUBMITTED, Version 1 | [r06](r06-submission-saved.jpg) |
| r07 | sup1 records feedback | PASS, FEEDBACK_GIVEN | [r07](r07-feedback-saved.jpg) |
| r08 | s1 sees feedback, grade and "Locked after feedback" | PASS | [r08](r08-student-sees-feedback-grade.jpg) |
| r09 | sup1 grades 85 (Sprint 2 F-08) | PASS, Grade 85 / 100 | [r09](r09-graded.jpg) |
| r10 | F-09 board as s1: 9 milestones, graded 2 / 9, average 87.5 ((90+85)/2), new milestone in Feedback given with score 85 | PASS | [r10](r10-board-student.jpg) |
| r11 | F-09 board as sup1 shows the same data | PASS | [r11](r11-board-supervisor.jpg) |
| r12 | F-10 report as sup1: Alpha row matches the board (9 milestones, graded 2 / 9, average 87.5) | PASS | [r12](r12-report-supervisor.jpg) |
| r13 | F-10 report as s1: "You do not have permission to do this", no Try again | PASS | [r13](r13-report-student-forbidden.jpg) |
| r14 | F-11 field errors on empty milestone form, linked with `aria-describedby` (`milestone-title-error`, `milestone-due-error`) | PASS | [r14](r14-field-error.jpg) |
| r15 | Persistence: after log out / log in as s1 and reload, status FEEDBACK_GIVEN, Version 1, feedback kept, grade 85 | PASS | [r15](r15-persisted-after-relogin.jpg) |
| r16 | Forbidden API as s1: report 403, other team's board 404, own board 200, `PUT /grade` 403 (grade stays 85) | PASS | [r16](r16-forbidden-api.png) |

Cloud Run and `cpms-migrate` console screenshots (r03/r04) are replaced by the deploy job log lines above (GCP project
is owned by James).
