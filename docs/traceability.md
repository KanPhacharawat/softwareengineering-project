# Requirements Traceability Matrix

Version 4.0, 2026-12-07 (final, FD-08 #130: every row re-stated with its result on the final release `v1.0.0` (`8dbafcc`); result words PASS / FAIL / SKIPPED / INCOMPLETE; NFR rows compare the measured value with the SRS target; per-AC table and coverage gaps final; TEST-72, TEST-00a/b, TEST-NFR-06, TEST-SEC-01, TEST-REG-01 in the test index). Version 3.2, 2026-12-04 (FD-03 #125: TEST-SEC-01 red + green in CI, AC-66 Tested). Version 3.1, 2026-12-04 (FD-01 #123: NFR-06 measured on the deployment, FAIL). Version 3.0, 2026-11-29 (D2 baseline, S3-05 #110: F-09, F-10, F-11 rows from release candidate `v0.3.0-rc.1`, new per-AC status table AC-01..AC-67, Sprint 3 tests in the index). Version 2.1, 2026-11-28 (F-11 hardening, S3-03 #108: NFR-06, NFR-07, NFR-08 rows). Version 2.0, 2026-11-26 (Sprint 2 baseline, S2-09 #75: new columns, actual test files, result and release per row). Version 1.7, 2026-11-25 (Lab 7 CR-01: BR-06 v2 grace window, AC-49 to AC-52 planned, #83). Version 1.6, 2026-11-19 (F-06 part 1, original submitter, #55). Version 1.5, 2026-11-10 (Sprint 1 release v0.1.0: remaining Sprint 1 rows closed after integration test run and MC-00/MC-01). Version 1.4, 2026-11-07 (F-04 rows marked Implemented). Version 1.3, 2026-11-06 (F-03 rows marked Implemented). Version 1.2, 2026-11-06 (F-02 rows updated). Version 1.1, 2026-11-06 (F-01 rows marked Implemented). Version 1.0, 2026-11-05. Requirement to feature to sprint to verification.

The 3.x matrix (results on `v0.2.0` / `v0.3.0-rc.1`) is kept in Git history (`git show 8ec7450:docs/traceability.md`), the
1.x matrix in `git show 4b4b7e0:docs/traceability.md`. No requirement, AC or test was deleted: AC-13 is superseded
(kept, marked), every other ID keeps its row. Requirement IDs are in [srs.md](srs.md) 2.0, features in
[features.md](features.md) 2.0, AC/STS in the feature contracts under [sprints/](sprints/) (each has a "Final status
(v1.0.0)" table) and [sprints/sprint-1/sts.md](sprints/sprint-1/sts.md).

Final release under test: tag `v1.0.0` = `main` `8dbafcc` (release PR #139), image `cpms:8dbafcc…`, Cloud Run
revision `cpms-00009-l8b` and, after the RS-01 restart, `cpms-00010-zxr` (same image).

| Result word | Meaning |
|---|---|
| PASS | the verification ran on the final version and met its expected result or target |
| FAIL | the verification ran on the final version and missed its expected result or target |
| SKIPPED | a test exists but did not run on the final version (none) |
| INCOMPLETE | planned verification not done, or done only in part (named in the row) |

Evidence behind "PASS, `v1.0.0` (`8dbafcc`)":

- TEST-REG-01 on the tag commit `8dbafcc` itself, 7 Dec 2026: typecheck and build ok, `npm test` 18 files / 155 tests
  passed, `npm run test:e2e` 29 passed, 0 failed, 0 skipped, with every server test name listed
  ([evidence/release-v1.0.0/regression-8dbafcc.txt](evidence/release-v1.0.0/regression-8dbafcc.txt)). The same counts on
  `release/128-v1.0.0` `2ab600e` before the release PR ([regression.txt](evidence/release-v1.0.0/regression.txt)); the
  code of `2ab600e` and `8dbafcc` is identical (only docs differ).
- CI `test-and-docker` green on release PR #139 head `62327b5` (run 47513945621) and again inside deploy run
  47514568109 on `8dbafcc`.
- Post-deploy checks r01, r02, r05..r16 and RS-01 on the live release, 5 Dec 2026
  ([evidence/release-v1.0.0/notes.md](evidence/release-v1.0.0/notes.md)).
- Independent Final UAT on `v1.0.0` by partner team PMELS, tester Tana Udompornkul (who decided PASS/FAIL): UAT-01..UAT-08
  8 / 8 PASS, 6 Dec 2026 ([uat/final-retest-v1.0.0.md](uat/final-retest-v1.0.0.md)).

## Matrix

| Requirement | Feature / responsibility | Sprint | AC or target | Planned test | Actual file :: test name or measurement | Final result + version |
|---|---|---|---|---|---|---|
| FR-01 | F-01 | 1 | AC-01, AC-02 | TEST-01, TEST-02, TEST-03 | `server/tests/auth.test.ts` :: TEST-01, TEST-02 / TEST-03 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-02 | F-01 | 1 | AC-04, AC-22 | TEST-05, TEST-E2E-02 | `server/tests/auth.test.ts` :: TEST-05<br>`web/e2e/auth.spec.ts` :: TEST-E2E-02 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-03 | F-01 | 1 | AC-01 | TEST-01 | `server/tests/auth.test.ts` :: TEST-01 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-04 | F-02 | 1 | AC-10 | TEST-11, TEST-12 | `server/tests/teams.test.ts` :: TEST-11, TEST-12 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-05 | F-03 | 1 | AC-06, AC-07 | TEST-07, TEST-08, TEST-U01 | `server/tests/milestones.test.ts` :: TEST-07, TEST-08, TEST-U01 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-06 | F-03 (status v2: Lab 7) | 1, v2 Lab 7 | AC-06, AC-10, AC-51 | TEST-07, TEST-11, TEST-12, TEST-54 | `server/tests/milestones.test.ts` :: TEST-07<br>`server/tests/teams.test.ts` :: TEST-11, TEST-12<br>`server/tests/late-grace.test.ts` :: TEST-54 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-07 | F-04 | 1 | AC-11, AC-12 | TEST-13, TEST-14, TEST-15 | `server/tests/submissions.test.ts` :: TEST-13, TEST-14, TEST-15 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-08 | F-04 | 1 | AC-16 | TEST-19 | `server/tests/submissions.test.ts` :: TEST-19 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-09 | F-04, F-05 | 1 | AC-11, AC-17 | TEST-13, TEST-21, TEST-72 | `server/tests/submissions.test.ts` :: TEST-13<br>`server/tests/feedback.test.ts` :: TEST-21<br>`server/tests/milestones.test.ts` :: TEST-72 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-10 | F-05 | 1 | AC-17 | TEST-21 | `server/tests/feedback.test.ts` :: TEST-21 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-11 | F-06 part 2 | 2 | AC-24, AC-25, AC-26, AC-27 | TEST-U04, TEST-28..TEST-31 | `server/tests/revision-request.test.ts` :: TEST-U04 (3 tests), TEST-28, TEST-29, TEST-30 (2 tests), TEST-31 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-12 | F-06 part 3 | 2 | AC-28, AC-29, AC-30, AC-31 | TEST-U05, TEST-32..TEST-35 | `server/tests/resubmission.test.ts` :: TEST-U05 (3 tests), TEST-32, TEST-33 (2), TEST-34 (3), TEST-35 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-13 | F-06 parts 1, 4 | 2 | AC-23, AC-32, AC-33, AC-34, AC-35 | TEST-26, TEST-36, TEST-37, TEST-38, TEST-E2E-03 | `server/tests/submissions.test.ts` :: TEST-26<br>`server/tests/revision-request.test.ts` :: TEST-36<br>`server/tests/history.test.ts` :: TEST-37, TEST-38<br>`web/e2e/revision-history.spec.ts` :: TEST-E2E-03 | PASS, `v1.0.0` (`8dbafcc`); History label defect D3-12 (minor, UI only) open |
| FR-14 | F-07 | 2 | AC-36..AC-42 | TEST-U06, TEST-39..TEST-44, TEST-E2E-04 | `server/tests/milestone-management.test.ts` :: TEST-U06 (3), TEST-39..TEST-44<br>`web/e2e/milestone-management.spec.ts` :: TEST-E2E-04 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-15 | F-08 | 2 | AC-43..AC-47 | TEST-U07, TEST-45..TEST-49 | `server/tests/grading.test.ts` :: TEST-U07 (2), TEST-45..TEST-49 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-16 | F-08 | 2 | AC-48 | TEST-50, TEST-E2E-05 | `server/tests/grading.test.ts` :: TEST-50<br>`web/e2e/grading.spec.ts` :: TEST-E2E-05 | PASS, `v1.0.0` (`8dbafcc`) |
| FR-17 | F-09 | 3 | AC-53, AC-55, AC-56, AC-57 | TEST-U09, TEST-57, TEST-59, TEST-60, TEST-61, TEST-E2E-09 | `server/tests/board.test.ts` :: TEST-U09 (3), TEST-57, TEST-59, TEST-60, TEST-61<br>`web/e2e/progress-board.spec.ts` :: TEST-E2E-09 | PASS, `v1.0.0` (`8dbafcc`); live r10, r11, r16 PASS; Final UAT-07 (PMELS) PASS |
| FR-18 | F-10 | 3 | AC-58..AC-62 | TEST-U10, TEST-62..TEST-66, TEST-E2E-10 | `server/tests/report.test.ts` :: TEST-U10 (3), TEST-62..TEST-66<br>`web/e2e/supervisor-report.spec.ts` :: TEST-E2E-10 | PASS, `v1.0.0` (`8dbafcc`); live r12, r13, r16 PASS; Final UAT-08 (PMELS) PASS |
| FR-19 | F-09 | 3 | AC-54, AC-57 | TEST-U09, TEST-58, TEST-E2E-09 | `server/tests/board.test.ts` :: TEST-U09, TEST-58<br>`web/e2e/progress-board.spec.ts` :: TEST-E2E-09 | PASS, `v1.0.0` (`8dbafcc`); live r10 PASS; Final UAT-07 (PMELS, summary checked by hand) PASS |
| BR-01 | F-02 | 1 | AC-10, AC-15 | TEST-11, TEST-12, TEST-18 | `server/tests/teams.test.ts` :: TEST-11, TEST-12<br>`server/tests/submissions.test.ts` :: TEST-18 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-02 | F-02, F-03, F-05 | 1 | AC-08, AC-19 | TEST-09, TEST-23 | `server/tests/milestones.test.ts` :: TEST-09<br>`server/tests/feedback.test.ts` :: TEST-23 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-03 | F-02, F-03, F-04, F-05 | 1 | AC-09, AC-19 | TEST-10, TEST-20, TEST-22 | `server/tests/milestones.test.ts` :: TEST-10<br>`server/tests/submissions.test.ts` :: TEST-20<br>`server/tests/feedback.test.ts` :: TEST-22 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-04 | F-03 | 1 | AC-07 | TEST-08, TEST-U01 | `server/tests/milestones.test.ts` :: TEST-08, TEST-U01 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-05 | F-04 | 1 | AC-12 | TEST-14, TEST-15 | `server/tests/submissions.test.ts` :: TEST-14, TEST-15 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-06 | F-04, F-03 status (v2 Lab 7 CR-01) | 1, v2 Lab 7 | AC-13 (superseded), AC-49, AC-50, AC-51, AC-52 | TEST-16, TEST-U02 (revised), TEST-U08, TEST-52..TEST-56, TEST-E2E-08 | `server/tests/submissions.test.ts` :: TEST-16, TEST-U02<br>`server/tests/late-grace.test.ts` :: TEST-U08, TEST-52..TEST-56<br>`web/e2e/late-grace.spec.ts` :: TEST-E2E-08 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-07 | F-05 (per version: F-06) | 1, v2 in 2 | AC-18, AC-31 | TEST-24, TEST-27, TEST-U02, TEST-35, TEST-U05 | `server/tests/feedback.test.ts` :: TEST-24, TEST-27<br>`server/tests/submissions.test.ts` :: TEST-U02<br>`server/tests/resubmission.test.ts` :: TEST-35, TEST-U05 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-08 | F-05 (per version: F-06) | 1, v2 in 2 | AC-20, AC-31 | TEST-25, TEST-35 | `server/tests/feedback.test.ts` :: TEST-25<br>`server/tests/resubmission.test.ts` :: TEST-35 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-09 | F-04 | 1 | AC-14 | TEST-17, TEST-U03 | `server/tests/submissions.test.ts` :: TEST-17, TEST-U03 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-10 | F-06 | 2 | AC-24, AC-25, AC-26, AC-28 | TEST-U04, TEST-28, TEST-29, TEST-30, TEST-32 | `server/tests/revision-request.test.ts` :: TEST-U04, TEST-28, TEST-29, TEST-30<br>`server/tests/resubmission.test.ts` :: TEST-32 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-11 | F-06 | 2 | AC-29, AC-30 | TEST-U05, TEST-33, TEST-34 | `server/tests/resubmission.test.ts` :: TEST-U05, TEST-33, TEST-34 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-12 | F-08 (hook in F-06) | 2 | AC-43..AC-47 | TEST-U07, TEST-45..TEST-49 | `server/tests/grading.test.ts` :: TEST-U07, TEST-45..TEST-49 | PASS, `v1.0.0` (`8dbafcc`) |
| BR-13 | F-07 | 2 | AC-37, AC-38, AC-39, AC-42 | TEST-U06, TEST-40, TEST-41, TEST-42, TEST-44, TEST-E2E-07 | `server/tests/milestone-management.test.ts` :: TEST-U06, TEST-40, TEST-41, TEST-42, TEST-44<br>`web/e2e/milestone-closed.spec.ts` :: TEST-E2E-07 | PASS, `v1.0.0` (`8dbafcc`) |
| NFR-01 | F-01 | 1 | AC-05 | TEST-06 | `server/tests/auth.test.ts` :: TEST-06 | PASS, `v1.0.0` (`8dbafcc`). Target: bcrypt cost >= 10, no plaintext. Measured: TEST-06 reads every stored hash: `$2b$10$...` (native `bcrypt`, cost 10 since #124), none equals the password; no endpoint returns `passwordHash` (TEST-01, TEST-11) |
| NFR-02 | F-01, F-02 | 1 | AC-03 (+ 401 cases in AC-27, AC-33, AC-40, AC-47) | TEST-04 | `server/tests/auth.test.ts` :: TEST-04 | PASS, `v1.0.0` (`8dbafcc`). Target: 401 and no data on every protected endpoint. TEST-04 plus the 401 cases of TEST-31, TEST-38, TEST-43, TEST-49, TEST-60, TEST-65; live r16 on `cpms-00009-l8b`: anonymous `/api/auth/me`, `/api/teams`, milestone, board, report, history all 401; Final UAT-06 (PMELS) |
| NFR-03 | F-02 | 1 | AC-08, AC-09, AC-15, AC-19 | TEST-09, TEST-10, TEST-18, TEST-20, TEST-22, TEST-23 | `server/tests/milestones.test.ts` :: TEST-09, TEST-10<br>`server/tests/submissions.test.ts` :: TEST-18, TEST-20<br>`server/tests/feedback.test.ts` :: TEST-22, TEST-23 | PASS, `v1.0.0` (`8dbafcc`). Target: 403 wrong role, 404 other team. Tests listed plus TEST-31, TEST-38, TEST-43, TEST-49, TEST-60, TEST-65; live r16 (student: report 403, other team board/milestones 404, 6 supervisor writes 403); Final UAT-04 (PMELS) on the API |
| NFR-04 | F-01 | 1 | AC-04; Secure cookie by config review | TEST-05 | `server/tests/auth.test.ts` :: TEST-05 | PASS, `v1.0.0` (`8dbafcc`) for httpOnly, SameSite=Lax, rolling 8 h and logout (TEST-05). Secure flag in production: configuration review only (`cookieOptions.secure = NODE_ENV === "production"`, image sets `NODE_ENV=production`); no automated test (gap listed) |
| NFR-05 | F-00, R-01 | 1, 2 (deploy) | AC-11, AC-35; data kept across redeploy | TEST-13, TEST-36; release check r05, r13 | `server/tests/submissions.test.ts` :: TEST-13<br>`server/tests/revision-request.test.ts` :: TEST-36 | PASS, `v1.0.0` (`8dbafcc`). Target: data survives restart/redeploy. TEST-13, TEST-36 on the real DB; RS-01 on 5 Dec 2026: new revision `cpms-00010-zxr` kept the session and the record (FEEDBACK_GIVEN, grade 92) (`docs/evidence/release-v1.0.0/rs-01-restart.txt`); r15 re-login; Final UAT-05 |
| NFR-06 | F-11 | 3 | AC-63 | TEST-NFR-06 | `scripts/load-test.mjs` (`npm run load-test`); output `docs/evidence/F-11/load-test-<version>.txt` | **FAIL**, `v1.0.0` on `cpms-00010-zxr`, 5 Dec 2026 (`docs/evidence/F-11/load-test-v1.0.0.txt`). Target: p97.5 < 500 ms, 0 non-2xx, 20 connections. Measured p97.5: `/api/auth/me` 80 ms PASS, `/api/teams` 492 ms PASS, milestones list 2253 ms FAIL, milestone detail 1484 ms FAIL, board 1995 ms FAIL, supervisor summary 1746 ms FAIL, login 745 ms FAIL; 0 non-2xx and 0 errors on all. Defects D3-01, D3-11 open; target and test unchanged (D-18, D-20) |
| NFR-07 | F-11 (core screens F-03..F-08) | 1 (core), 3 (all) | AC-21, AC-22, AC-34, AC-41, AC-48, AC-64, AC-65 | TEST-E2E-01..TEST-E2E-05, TEST-67, TEST-68, TEST-69, TEST-70 | `web/e2e/feedback.spec.ts` :: TEST-E2E-01<br>`web/e2e/auth.spec.ts` :: TEST-E2E-02<br>`web/e2e/revision-history.spec.ts` :: TEST-E2E-03 (loading/empty/error by route interception)<br>`web/e2e/milestone-management.spec.ts` :: TEST-E2E-04<br>`web/e2e/grading.spec.ts` :: TEST-E2E-05<br>`web/e2e/screen-states.spec.ts` :: TEST-67, TEST-68, TEST-70<br>`server/tests/errors.test.ts` :: TEST-69 | PASS, `v1.0.0` (`8dbafcc`). TEST-67, TEST-68, TEST-69, TEST-70 and journeys TEST-E2E-01..05; live r13 (403 without Try again), r14 (field errors linked) |
| NFR-08 | F-00, R-01, F-11 | 1, 3 (CI) | DoD review; MC-01; AC-66 | Secret scan MC-01; TEST-SEC-01 | `docs/evidence/sprint-2/mc-01-v0.2.0.txt` (manual grep + web bundle check on `4b4b7e0`)<br>`.github/workflows/ci-docker.yml` step "Secret scan (gitleaks)"<br>`docs/evidence/F-11/secret-scan-local.txt`<br>`docs/evidence/F-11/secret-scan-ci.md` | PASS, `v1.0.0`. Target: no secret in Git or bundle, config by env. gitleaks over full history green on every PR and in deploy run 47514568109 on `8dbafcc`; TEST-SEC-01 proves the gate fails on a planted key (red 47367688828, green 47367890850); MC-01 on `v0.2.0` |
| NFR-09 | F-04 | 1 | AC-12 | TEST-15 | `server/tests/submissions.test.ts` :: TEST-15 | PASS, `v1.0.0` (`8dbafcc`). TEST-15 (parallel POST, one 201 + one 409); same pattern for versions, feedback and grades in TEST-30, TEST-34, TEST-48 |

Numbers in brackets, such as "TEST-U04 (3 tests)", count separate `it` blocks that share one ID.

## Coverage gaps

| Gap | Requirement | Reason | Status / next action |
|---|---|---|---|
| Failed | NFR-06 (AC-63) | 5 of 7 endpoints miss p97.5 < 500 ms on `v1.0.0` (login, milestones list, milestone detail, board, supervisor summary) | Open defects D3-01, D3-11; known limitation of `v1.0.0` (D-20). Next: larger Cloud SQL tier, then re-run TEST-NFR-06; target and test unchanged |
| Manual only | NFR-04 Secure cookie in production | Configuration review, no automated test over HTTPS | Kept in the release checklist; behaviour confirmed by working logins over HTTPS on the live site |
| Superseded | AC-13 (BR-06 v1) | Replaced by AC-49 in Lab 7 CR-01; TEST-16 checks the v2 rule | none |
| Known defect, tests pass | FR-13 History label (D3-12) | Found by Final UAT (F-01); no automated test checks the Version 1 label text | Fix in maintenance and add an E2E assertion on the History label |

Not passed on the final version: TEST-NFR-06 only. No automated test failed or was skipped on `8dbafcc`.

## Per-AC status

One row per acceptance criterion, final status on `v1.0.0`. "Run and passed" names the commit of the executed run.
Earlier runs (`c066576`, CI `ebb177c`, `ab469db`) are in the 3.x table in Git history.

| AC | Feature | Implemented | Verification (test ID) | Run and passed? | Status |
|---|---|---|---|---|---|
| AC-01 | F-01 | yes | TEST-01 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-02 | F-01 | yes | TEST-02, TEST-03 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-03 | F-01 | yes | TEST-04 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-04 | F-01 | yes | TEST-05 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-05 | F-01 | yes | TEST-06 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-06 | F-03 | yes | TEST-07 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-07 | F-03 | yes | TEST-08, TEST-U01 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-08 | F-03 | yes | TEST-09 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-09 | F-03, F-04 | yes | TEST-10, TEST-20 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-10 | F-02 | yes | TEST-11, TEST-12 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-11 | F-04 | yes | TEST-13 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-12 | F-04 | yes | TEST-14, TEST-15 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-13 | F-04 | n/a | superseded by AC-49 (TEST-16 now checks BR-06 v2) | n/a | Superseded (Lab 7 CR-01, SRS 1.1); not counted |
| AC-14 | F-04 | yes | TEST-17, TEST-U03 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-15 | F-04 | yes | TEST-18 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-16 | F-04 | yes | TEST-19 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-17 | F-05 | yes | TEST-21 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-18 | F-05 | yes | TEST-24, TEST-27, TEST-U02 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-19 | F-05 | yes | TEST-22, TEST-23 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-20 | F-05 | yes | TEST-25 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-21 | F-05 (journey) | yes | TEST-E2E-01 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-22 | F-01 | yes | TEST-E2E-02 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.1.0) |
| AC-23 | F-06 p1 | yes | TEST-26 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-24 | F-06 p2 | yes | TEST-28 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-25 | F-06 p2 | yes | TEST-29, TEST-U04 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-26 | F-06 p2 | yes | TEST-30 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-27 | F-06 p2 | yes | TEST-31 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-28 | F-06 p3 | yes | TEST-32 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-29 | F-06 p3 | yes | TEST-33, TEST-U05 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-30 | F-06 p3 | yes | TEST-34, TEST-U05 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-31 | F-06 p3 | yes | TEST-35 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-32 | F-06 p4 | yes | TEST-37 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0); History label defect D3-12 found in Final UAT, test still passes |
| AC-33 | F-06 p4 | yes | TEST-38 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0); History label defect D3-12 found in Final UAT, test still passes |
| AC-34 | F-06 p4 | yes | TEST-E2E-03 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0); History label defect D3-12 found in Final UAT, test still passes |
| AC-35 | F-06 | yes | TEST-36 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-36 | F-07 | yes | TEST-39 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-37 | F-07 | yes | TEST-40, TEST-U06 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-38 | F-07 | yes | TEST-41 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-39 | F-07 | yes | TEST-42, TEST-U06, TEST-E2E-07 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-40 | F-07 | yes | TEST-43 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-41 | F-07 | yes | TEST-E2E-04 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-42 | F-07 | yes | TEST-44 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-43 | F-08 | yes | TEST-45 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-44 | F-08 | yes | TEST-46, TEST-U07 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-45 | F-08 | yes | TEST-47, TEST-U07 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-46 | F-08 | yes | TEST-48 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-47 | F-08 | yes | TEST-49 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-48 | F-08 | yes | TEST-50, TEST-E2E-05 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-49 | F-04 (Lab 7) | yes | TEST-U08, TEST-16, TEST-52, TEST-53 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-50 | F-04 (Lab 7) | yes | TEST-52, TEST-53, TEST-54, TEST-56, TEST-E2E-08 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-51 | F-03 (Lab 7) | yes | TEST-U08, TEST-54, TEST-E2E-08 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-52 | F-04 (Lab 7) | yes | TEST-U08, TEST-55, TEST-56 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.2.0) |
| AC-53 | F-09 | yes | TEST-U09, TEST-57 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-54 | F-09 | yes | TEST-U09, TEST-58 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-55 | F-09 | yes | TEST-59 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-56 | F-09 | yes | TEST-60, TEST-61 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-57 | F-09 | yes | TEST-E2E-09 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-58 | F-10 | yes | TEST-U10, TEST-62 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-59 | F-10 | yes | TEST-U10, TEST-63 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-60 | F-10 | yes | TEST-64 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-61 | F-10 | yes | TEST-65, TEST-66 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-62 | F-10 | yes | TEST-E2E-10 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-63 | F-11 | yes (script) | TEST-NFR-06 | ran, **FAIL**: `v1.0.0` revision `cpms-00010-zxr` 5 Dec 2026, 5 of 7 endpoints over 500 ms ([load-test-v1.0.0.txt](evidence/F-11/load-test-v1.0.0.txt)) | **FAIL** on `v1.0.0`; known limitation D-20, open defects D3-01, D3-11 |
| AC-64 | F-11 | yes | TEST-67, TEST-68 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-65 | F-11 | yes | TEST-69, TEST-70 | yes: `8dbafcc` (TEST-REG-01, 2026-12-07) | **PASS**, `v1.0.0` (first accepted v0.3.0-rc.1) |
| AC-66 | F-11 | yes | TEST-SEC-01 | yes: red run 47367688828 (planted fake key), green run 47367890850 (`edf5b0f`), 2026-12-04; step "Secret scan (gitleaks)" green in CI run 47513945621 (release PR #139) and deploy run 47514568109 (`8dbafcc`) | **PASS**, `v1.0.0` |
| AC-67 | F-11 | yes (record) | TEST-REG-01 | yes: `8dbafcc`, 155/155 + 29/29, 0 failed / skipped, 2026-12-07 ([regression-8dbafcc.txt](evidence/release-v1.0.0/regression-8dbafcc.txt)) | **PASS**, `v1.0.0` |

Totals: 67 AC. 65 **PASS** on `v1.0.0` (AC-01..AC-67 except AC-13 and AC-63), 1 **FAIL** (AC-63, NFR-06 known limitation), 1 superseded (AC-13, replaced by AC-49). 0 SKIPPED, 0 INCOMPLETE. Final review: [final/dod-review.md](final/dod-review.md).

## Test index (actual names in code)

Generated with `grep -rnoE "(it|test)\('TEST-[^']*'" server/tests web/e2e`. Tests named in a `describe` block
(TEST-01..TEST-12, TEST-U01..TEST-U03, TEST-U08, and the describe titles of TEST-U09/TEST-U10) are listed by their `describe` title.

| File | Test name |
|---|---|
| `server/tests/health.test.ts` | TEST-00a (AC-00a, AC-00b) health, readiness (200 / 503) and single-container web app (3 describe blocks, 6 tests) |
| `server/tests/seed.test.ts` | TEST-00b (AC-00b) seed data: 8 users, 3 teams, every student in one team; production-safe rerun (2 describe blocks, 4 tests) |
| `server/tests/auth.test.ts` | TEST-01 (AC-01) login with correct credentials (describe) |
| `server/tests/auth.test.ts` | TEST-02 / TEST-03 (AC-02) wrong password and unknown email (describe) |
| `server/tests/auth.test.ts` | TEST-04 (AC-03, NFR-02) protected endpoints without a session (describe) |
| `server/tests/auth.test.ts` | TEST-05 (AC-04, NFR-04) logout (describe) |
| `server/tests/auth.test.ts` | TEST-06 (AC-05, NFR-01) stored password hashes (describe) |
| `server/tests/milestones.test.ts` | TEST-U01 (AC-07, BR-04) milestone input and status unit tests (describe) |
| `server/tests/milestones.test.ts` | TEST-07 (AC-06, FR-05, FR-06) POST and GET milestones for an assigned team (describe) |
| `server/tests/milestones.test.ts` | TEST-08 (AC-07, BR-04) POST milestone validation rejects invalid inputs (describe) |
| `server/tests/milestones.test.ts` | TEST-09 (AC-08, BR-02) POST milestone to an unassigned team returns 404 (describe) |
| `server/tests/milestones.test.ts` | TEST-10 (AC-09, BR-03) student cannot create a milestone (describe) |
| `server/tests/teams.test.ts` | TEST-11 (AC-10, FR-04) GET /api/teams lists only visible teams (describe) |
| `server/tests/teams.test.ts` | TEST-12 (AC-10, BR-01, BR-02) GET /api/teams/:teamId is scoped (describe) |
| `server/tests/submissions.test.ts` | TEST-U02 (AC-49 was AC-13, AC-18) canChangeSubmission unit tests (describe) |
| `server/tests/submissions.test.ts` | TEST-U03 (AC-14, BR-09) validateSubmissionInput unit tests (describe) |
| `server/tests/late-grace.test.ts` | TEST-U08 (AC-49, AC-51, AC-52) grace window boundaries with a fixed now (describe) |
| `server/tests/submissions.test.ts` | TEST-13 (AC-11) S1 submits to Alpha milestone; S2 and Sup1 GET milestone returning submission |
| `server/tests/submissions.test.ts` | TEST-14 (AC-12, BR-05) S2 submits again to milestone with existing submission -> 409 SUBMISSION_EXISTS |
| `server/tests/submissions.test.ts` | TEST-15 (AC-12, NFR-09) simultaneous POST submissions: exactly one succeeds and one gets 409 |
| `server/tests/submissions.test.ts` | TEST-16 (AC-49 was AC-13, BR-06) dueAt more than 24 h ago returns 422 DEADLINE_PASSED on POST and PUT |
| `server/tests/submissions.test.ts` | TEST-17 (AC-14, BR-09) rejects invalid inputs (ftp, not a url, short title) with 400 VALIDATION_ERROR |
| `server/tests/submissions.test.ts` | TEST-18 (AC-15, BR-01) student S3 of Team Beta accessing Team Alpha milestone with submission gets 404 |
| `server/tests/submissions.test.ts` | TEST-19 (AC-16) S2 PUT updates existing submission before due date |
| `server/tests/submissions.test.ts` | TEST-20 (AC-09, BR-03) supervisor cannot create or edit a submission (403 FORBIDDEN) |
| `server/tests/feedback.test.ts` | TEST-21 (AC-17) Sup1 posts feedback; S1 GET milestone shows feedback linked to submission with author Sup1 and status FEEDBACK_GIVEN |
| `server/tests/feedback.test.ts` | TEST-22 (AC-19, BR-03) S1 POST feedback -> 403 FORBIDDEN, no feedback row in DB |
| `server/tests/feedback.test.ts` | TEST-23 (AC-19, BR-02) Sup2 POST feedback on Alpha submission -> 404 NOT_FOUND, no feedback row in DB |
| `server/tests/feedback.test.ts` | TEST-24 (AC-18, BR-07) Alpha submission with feedback, before due -> S1 PUT submission -> 409 SUBMISSION_LOCKED, row unchanged |
| `server/tests/feedback.test.ts` | TEST-25 (AC-20, BR-08) Sup1 POST comment "   " -> 400; then valid -> 201; then valid again -> 409 FEEDBACK_EXISTS |
| `server/tests/submissions.test.ts` | TEST-26 (AC-23) original submitter is kept after a teammate edits |
| `server/tests/feedback.test.ts` | TEST-27 (AC-18, BR-07) Alpha submission by S1 with feedback, before due -> teammate S2 PUT submission -> 409 SUBMISSION_LOCKED, row unchanged |
| `server/tests/revision-request.test.ts` | TEST-28 (AC-24) Sup1 requests a revision -> 201, stored, status REVISION_REQUESTED for S1 and Sup1 |
| `server/tests/revision-request.test.ts` | TEST-29 (AC-25) invalid bodies -> 400 VALIDATION_ERROR with fields, nothing stored; 1 and 1000 chars -> 201 |
| `server/tests/revision-request.test.ts` | TEST-30 (AC-26) no feedback -> 409 FEEDBACK_REQUIRED; second request (open or expired) -> 409 REVISION_EXISTS |
| `server/tests/revision-request.test.ts` | TEST-30 (AC-26) two parallel requests store exactly one |
| `server/tests/revision-request.test.ts` | TEST-31 (AC-27) S1 403, Sup2 404, malformed 404, unknown 404, no session 401; nothing stored |
| `server/tests/resubmission.test.ts` | TEST-32 (AC-28) S2 resubmits before revision due -> 201 v2, createdBy S1, v1 + v1 feedback unchanged |
| `server/tests/resubmission.test.ts` | TEST-33 (AC-29) at/after revision due -> 422 REVISION_DUE_PASSED, status FEEDBACK_GIVEN, request EXPIRED |
| `server/tests/resubmission.test.ts` | TEST-33 (AC-29) milestone due passed but revision due in the future -> 201 |
| `server/tests/resubmission.test.ts` | TEST-34 (AC-30) S1 PUT edits v2 only before feedback; after revision due -> 422 DEADLINE_PASSED |
| `server/tests/resubmission.test.ts` | TEST-34 (AC-30) no request 409, second 409 RESUBMISSION_EXISTS, Sup1 403, S3 404, malformed 404 |
| `server/tests/resubmission.test.ts` | TEST-34 (AC-30) two parallel resubmissions store exactly one version |
| `server/tests/resubmission.test.ts` | TEST-35 (AC-31) feedback on v2 is stored on v2 and locks it; second feedback 409; v1 feedback unchanged |
| `server/tests/revision-request.test.ts` | TEST-36 every Submission has its current version row and every Feedback points to a version |
| `server/tests/history.test.ts` | TEST-37 (AC-32) S1, S2, Sup1 get every version ascending with submitter, feedback and revision request |
| `server/tests/history.test.ts` | TEST-38 (AC-33) S3 404, Sup2 404, malformed 404, unknown 404, no session 401; error bodies carry no data |
| `server/tests/milestone-management.test.ts` | TEST-39 (AC-36) Sup1 PATCHes title, description, dueAt -> 200, DB updated, S1 GET sees new values |
| `server/tests/milestone-management.test.ts` | TEST-40 (AC-37) invalid PATCH bodies -> 400 + fields, row unchanged; valid 3/120 titles and clear description -> 200 |
| `server/tests/milestone-management.test.ts` | TEST-41 (AC-38) Sup1 closes milestone -> 200; close again -> 409; PATCH closed -> 409; parallel closes -> one 200 + one 409 |
| `server/tests/milestone-management.test.ts` | TEST-42 (AC-39) closed milestone blocks submit, edit, resubmit, revision-request (409 MILESTONE_CLOSED) but allows feedback (201) |
| `server/tests/milestone-management.test.ts` | TEST-43 (AC-40) S1 403, Sup2 404, malformed 404, no cookie 401; DB row unchanged |
| `server/tests/milestone-management.test.ts` | TEST-44 (AC-42) past-due milestone: title-only PATCH keeps MISSED; extending dueAt reopens submit window |
| `server/tests/grading.test.ts` | TEST-45 (AC-43) Sup1 PUTs grade 85 on open, closed, expired-revision, and closed+open-revision milestones -> 200 |
| `server/tests/grading.test.ts` | TEST-46 (AC-44) invalid scores -> 400 fields.score, nothing stored; 0 and 100 -> 200 |
| `server/tests/grading.test.ts` | TEST-47 (AC-45) FEEDBACK_REQUIRED, REVISION_PENDING, SUBMISSION_GRADED, and parallel grade vs revision-request |
| `server/tests/grading.test.ts` | TEST-48 (AC-46) updating grade 85 -> 90 keeps one row with later updatedAt; parallel PUTs keep one row |
| `server/tests/grading.test.ts` | TEST-49 (AC-47) S1 403, Sup2 404, malformed 404, unknown 404, no cookie 401; Grade count 0 |
| `server/tests/grading.test.ts` | TEST-50 (AC-48) S1 and S2 see grade in GET milestone, S3 gets 404, ungraded returns grade: null |
| `server/tests/regression-sprint-2.test.ts` | TEST-51 create -> submit -> feedback -> revision -> v2 -> feedback -> grade -> edit due -> close -> history |
| `server/tests/late-grace.test.ts` | TEST-52 (AC-49, AC-50) POST inside the grace window -> 201 with lateAt; after it -> 422, no row |
| `server/tests/late-grace.test.ts` | TEST-53 (AC-49, AC-50) on-time then late edit sets lateAt once; F-07 extension keeps it; after grace 422 |
| `server/tests/late-grace.test.ts` | TEST-54 (AC-51, AC-50) team list: OPEN + graceEndsAt in grace, MISSED after, lateAt for team and supervisor only |
| `server/tests/late-grace.test.ts` | TEST-55 (AC-52) unchanged rules inside the grace window |
| `server/tests/late-grace.test.ts` | TEST-56 (AC-50, AC-52) on-time row has lateAt null; parallel late PUTs set lateAt once |
| `web/e2e/feedback.spec.ts` | TEST-E2E-01 (AC-21) supervisor leaves feedback, student sees feedback card and locked notice |
| `web/e2e/auth.spec.ts` | TEST-E2E-02 unauthenticated visit redirects to /login; after logout / redirects to /login again |
| `web/e2e/revision-history.spec.ts` | TEST-E2E-03 (AC-34) supervisor requests a revision, student resubmits, both see History |
| `web/e2e/milestone-management.spec.ts` | TEST-E2E-04 (AC-41) supervisor edits and closes milestone; team page and student view show Closed and no form |
| `web/e2e/grading.spec.ts` | TEST-E2E-05 (AC-48) supervisor records and edits grade; student sees grade and Not graded yet on ungraded work |
| `web/e2e/sprint-2-journey.spec.ts` | TEST-E2E-06 create -> submit -> feedback -> revision -> resubmit -> feedback -> grade; student sees grade and history |
| `web/e2e/milestone-closed.spec.ts` | TEST-E2E-07 closed milestone: student sees Closed and no form; direct API submit -> 409 MILESTONE_CLOSED |
| `web/e2e/late-grace.spec.ts` | TEST-E2E-08 (AC-50, AC-51) student submits inside the grace window; student and supervisor see Late |
| `server/tests/revision-request.test.ts` | TEST-U04 accepts reasons of 1 and 1000 characters and dueAt now + 1 min; returns trimmed data |
| `server/tests/revision-request.test.ts` | TEST-U04 rejects bad dueAt with fields.dueAt (missing, not a date, now, now - 1s) |
| `server/tests/revision-request.test.ts` | TEST-U04 rejects bad reasons with fields.reason |
| `server/tests/resubmission.test.ts` | TEST-U05 canChangeSubmission uses the revision due for v >= 2 (BR-11) and locks on current feedback (BR-07) |
| `server/tests/resubmission.test.ts` | TEST-U05 canResubmit: no request, answered request, open, due -1 s / = / +1 s |
| `server/tests/resubmission.test.ts` | TEST-U05 computeMilestoneStatus: open request -> REVISION_REQUESTED, expired -> FEEDBACK_GIVEN |
| `server/tests/milestone-management.test.ts` | TEST-U06 canChangeSubmission returns MILESTONE_CLOSED before DEADLINE_PASSED |
| `server/tests/milestone-management.test.ts` | TEST-U06 rejects empty, unknown-only, and non-object bodies with fields.form |
| `server/tests/milestone-management.test.ts` | TEST-U06 validates partial title, description, and dueAt boundaries |
| `server/tests/grading.test.ts` | TEST-U07 canGrade checks FEEDBACK_REQUIRED first and blocks only OPEN + unclosed milestone |
| `server/tests/grading.test.ts` | TEST-U07 validates score boundaries and rejects non-integer / non-number / out-of-range values |
| `server/tests/board.test.ts` | TEST-U09 (AC-53, AC-54) buildProgressBoard & summarizeProgress (describe, 3 tests) |
| `server/tests/board.test.ts` | TEST-57 every Alpha milestone appears once in the column of its status |
| `server/tests/board.test.ts` | TEST-58 counts per status, closed, graded and average; empty Beta board |
| `server/tests/board.test.ts` | TEST-59 resubmitted + graded card, late card, expired revision request card |
| `server/tests/board.test.ts` | TEST-60 members and assigned supervisor 200 with identical bodies; others 404; anonymous 401 |
| `server/tests/board.test.ts` | TEST-61 GET board changes no rows |
| `server/tests/report.test.ts` | TEST-U10 (AC-58, AC-59) buildTeamReportRow & buildSupervisorReport (describe, 3 tests) |
| `server/tests/report.test.ts` | TEST-62 Sup1 gets Alpha and Beta only with exact counts; Gamma is excluded |
| `server/tests/report.test.ts` | TEST-63 computes weighted overall average, handles empty Beta, and handles supervisor with 0 teams |
| `server/tests/report.test.ts` | TEST-64 tracks late persistence across extension, v2 feedbackPending, grading, and expired revision |
| `server/tests/report.test.ts` | TEST-65 supervisors see only assigned teams; students get 403; anonymous gets 401 |
| `server/tests/report.test.ts` | TEST-66 GET report changes no rows |
| `web/e2e/progress-board.spec.ts` | TEST-E2E-09 (AC-57) student and supervisor use the progress board; empty and error states |
| `web/e2e/supervisor-report.spec.ts` | TEST-E2E-10 (AC-62) supervisor views summary report; student gets 403; empty and error states |
| `server/tests/errors.test.ts` | TEST-69 returns the fixed 500 body with no stack or internal message |
| `server/tests/milestones.test.ts` | TEST-72 (D3-07, FD-04 #126) GET /api/milestones/:id returns server-computed canEdit (describe, `it.each` 6 cases) |
| `web/e2e/screen-states.spec.ts` | TEST-67 (AC-64) every data screen shows loading, empty and error states |
| `web/e2e/screen-states.spec.ts` | TEST-68 (AC-64) server field errors show under each input and are linked with aria-describedby |
| `web/e2e/screen-states.spec.ts` | TEST-70 (AC-65) Try again reloads after a 500; a 404 shows no Try again |

Verifications that are not Vitest / Playwright tests:

| ID | Where | What |
|---|---|---|
| TEST-NFR-06 | `scripts/load-test.mjs`, results `docs/evidence/F-11/load-test-*.txt` | autocannon p97.5 per endpoint against the deployed service |
| TEST-SEC-01 | `.github/workflows/ci-docker.yml` job `test-and-docker`, step "Secret scan (gitleaks)" | red run with a planted fake key, green run after removal |
| TEST-REG-01 | `docs/evidence/release-v1.0.0/regression-8dbafcc.txt` | full typecheck, build, server tests and E2E on the release commit |
| UAT-01..UAT-08 | `docs/uat/final-retest-v1.0.0.md` | Final UAT on the live `v1.0.0`, run by partner team PMELS |

## Approved changes

| Date | Change | Affected IDs |
|---|---|---|
| 2026-11-05 | Baseline created | all |
| 2026-11-07 | F-04 Team submission implemented | FR-07, FR-08, FR-09, BR-05, BR-06, BR-09, NFR-09 |
| 2026-11-09 | F-05 Supervisor feedback implemented (migration 20261109145639_feedback adds Feedback table) | FR-09, FR-10, BR-07, BR-08 |
| 2026-11-19 | F-06 part 1, original submitter `createdBy` (#55, PR #58, from Lab 6 UAT UF-03); migration `submission_created_by` | FR-13, AC-23 |
| 2026-11-23 | TEST-27 ported from `lab6-exercise` to `staging` (#72, PR #65, Lab 6 UF-EX-01) | BR-07 |
| 2026-11-24 | F-06 parts 2 to 4 implemented (#67 PR #79, #68 PR #80, #69 PR #81); migration `revision_versions` | FR-11, FR-12, FR-13, BR-07, BR-08, BR-10, BR-11 |
| 2026-11-25 | Lab 7 CR-01 approved (PR #90): BR-06 v2 24 h late grace window, `Submission.lateAt` | BR-06, FR-06, FR-07, FR-08, FR-09 |
| 2026-11-25 | F-07 milestone edit and close implemented (#70, PR #89); migration `milestone_close` | FR-14, BR-13 |
| 2026-11-25 | Lab 7 CR-01 implemented (#84, PR #93); migration `submission_late_at` | BR-06, FR-06, FR-07, FR-08 |
| 2026-11-25 | F-08 grading implemented (#71, PR #92); migration `grade` | FR-15, FR-16, BR-12 |
| 2026-11-26 | Sprint 2 regression TEST-51, TEST-E2E-06, TEST-E2E-07 added (#73, PR #94) | all Sprint 1 and 2 rows |
| 2026-11-26 | Release v0.2.0 (`4b4b7e0`, PR #96, #74) deployed as `cpms-00007-7sf` | all Sprint 2 rows, BR-06 v2 |
| 2026-11-26 | SRS v1.2: BR-07, BR-08, BR-10..BR-13 reworded to the contracts; matrix v2.0 (S2-09 #75) | BR-07, BR-08, BR-10, BR-11, BR-12, BR-13 |
| 2026-11-27 | Sprint 3 contracts F-09 v0.2 (#103, PR #112), F-10 v0.2 (#104, PR #113), F-11 v0.2 (#105, PR #114); AC-53..AC-67 allocated | FR-17, FR-18, FR-19, NFR-06, NFR-07, NFR-08 |
| 2026-11-27 | F-09 progress board implemented (#106, PR #115, `e4fa0d5`); no migration | FR-17, FR-19 |
| 2026-11-28 | F-10 supervisor report implemented (#107, PR #116, `6670258`); no migration | FR-18 |
| 2026-11-28 | F-11 hardening implemented (#108, PR #117, `f7fef7e`): load-test script, Try again, screen-state E2E, linked field errors, CI secret scan | NFR-06, NFR-07, NFR-08 |
| 2026-11-28 | Release candidate `v0.3.0-rc.1` (`8fd20e5`, #109, PRs #118, #119) deployed as `cpms-00008-wlm`; post-deploy checks r01..r16 PASS on 2026-11-29 (PR #120) | all rows |
| 2026-11-29 | SRS v1.3 (decisions D-16..D-19, NFR-06 measured as p97.5), matrix v3.0 (S3-05 #110) | FR-17, FR-18, FR-19, NFR-06, NFR-07, NFR-08 |
| 2026-12-04 | TEST-NFR-06 run on the deployed candidate `cpms-00008-wlm` (FD-01 #123): FAIL, defects D3-01 confirmed and D3-11 added | NFR-06 |
| 2026-12-04 | D3-01 and D3-11 fixed (FD-02 #124): native bcrypt cost 10, DB pools 7+3, Cloud Run 4 vCPU / max 2 instances; re-test on v1.0.0 (#128) | NFR-06, NFR-01 |
| 2026-12-04 | TEST-SEC-01 red (run 47367688828) and green (run 47367890850) in CI (FD-03 #125): AC-66 Tested | NFR-08 |
| 2026-12-05 | TEST-72 server-computed `canEdit` (FD-04 #126, PR #136, decision D-21); Vitest 4 upgrade (FD-05 #127, PR #137, D3-10 closed) | FR-09, AC-11 |
| 2026-12-05 | Release `v1.0.0` (`8dbafcc`, #128, PRs #138, #139, #140) deployed as `cpms-00009-l8b`; post-deploy r01..r16 and RS-01 restart check PASS (`cpms-00010-zxr`); smoke login on (D3-06 closed) | all rows |
| 2026-12-05 | TEST-NFR-06 on `v1.0.0`: FAIL 5 of 7; accepted as known limitation (D-20), D3-01 and D3-11 stay open | NFR-06, AC-63 |
| 2026-12-06 | Final UAT UAT-01..UAT-08 on `v1.0.0` by PMELS (tester Tana Udompornkul): 8 / 8 PASS, observation F-01 recorded as D3-12 (#129, PR #141) | FR-01..FR-19 |
| 2026-12-07 | TEST-REG-01 on `8dbafcc`: 155/155, 29/29 (AC-67 PASS); SRS 2.0, features 2.0, SDS 2.0, matrix 4.0, contracts Final rows (FD-08 #130) | all rows |
