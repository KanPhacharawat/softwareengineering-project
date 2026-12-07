# Sprint 3 status, readiness review and plan to 13 December

Version 1.2, 2026-12-07 (FD-08 #130: new section 7, final status on `v1.0.0`; sections 1 to 6 are kept unchanged as the D2 snapshot of 29 Nov 2026, so their "Open" and "Planned" words are the state at D2, not now). Version 1.1, 2026-11-29 (S3-06 #111: D3-10 row). Version 1.0, 2026-11-29 (S3-05 #110, D2 Part C and Part E). Status at the D2 checkpoint, release candidate
`v0.3.0-rc.1`. Sources: Sprint 3 contracts in this folder, merged PRs #112 to #120, the RC regression
([../../evidence/release-v0.3.0-rc.1/regression.txt](../../evidence/release-v0.3.0-rc.1/regression.txt)) and the RC
release notes with post-deploy checks r01..r16
([../../evidence/release-v0.3.0-rc.1/notes.md](../../evidence/release-v0.3.0-rc.1/notes.md)).

Owners: **Kan** = Phacharawat Eakgawatphokhin (67070503426, `KanPhacharawat`); **James** = Chaiyaphoom
Chenchirotphiphat (67070503410, `maneejames`).

## 1. Candidate identity

| Item | Value |
|---|---|
| Release candidate | tag `v0.3.0-rc.1` (pre-release) on `main` `8fd20e5` (release PR #119, merged 28 Nov 2026) |
| Tested commit | `release/109-v0.3.0-rc.1` `ab469db` (staging `f7fef7e` + version bump); the later commits up to `8fd20e5` change docs only |
| Local regression | typecheck + build ok; `npm test` 18 files / 149 tests passed; Playwright 29 passed; 0 failed, 0 skipped |
| CI | `test-and-docker` green on release PR head `29e6def` (run 46157259823) and again inside the deploy run on `8fd20e5` |
| Deployment | Deploy run 46157822479, Cloud Run revision `cpms-00008-wlm` (image tag = `8fd20e5…`), migrate job `cpms-migrate-84gvv`, no new migration |
| Post-deploy checks | r01, r02, r05..r16 PASS on 29 Nov 2026 (critical journey, F-09, F-10, F-11, persistence, forbidden API) |
| Previous releases | `v0.1.0` = `3da07d0` (Sprint 1), `v0.2.0` = `4b4b7e0` (Sprint 2); both tags unchanged |

## 2. Status words

Same words as the traceability matrix ([../../traceability.md](../../traceability.md)):

| Word | Meaning |
|---|---|
| Planned | contract and AC exist, no code |
| In progress | some code or tooling merged, part of the AC not yet verified |
| Implemented | code merged to `staging`, its test or measurement has not run yet |
| Tested | its tests passed on the given commit |
| Accepted | in a release or release-candidate tag on `main`, its tests passed on that commit, deployed, and a post-deploy check passed where the AC has a UI or API journey |
| Not passed | test or measurement ran and failed, or was skipped (reason given) |

## 3. Feature status (D2 Part C table)

| Feature or defect | Current status (achieved AC, tested commit) | Remaining action | Owner and target |
|---|---|---|---|
| F-09 Team progress board | **Accepted v0.3.0-rc.1.** AC-53..AC-57 (5 / 5) pass on `ab469db`: TEST-U09, TEST-57..TEST-61, TEST-E2E-09. Post-deploy r10, r11, r16 PASS. Contract v0.2 #103 / PR #112; code #106 / PR #115 (`e4fa0d5`), TDD red `2687893`, green `65ebcb8` | None for the AC. Re-run in final regression (AC-67) and UAT re-test | Kan; verified again 12 Dec 2026 |
| F-10 Supervisor summary report | **Accepted v0.3.0-rc.1.** AC-58..AC-62 (5 / 5) pass on `ab469db`: TEST-U10, TEST-62..TEST-66, TEST-E2E-10. Post-deploy r12, r13, r16 PASS. Contract v0.2 #104 / PR #113; code #107 / PR #116 (`6670258`, reviewed in two rounds by Kan) | None for the AC. Re-run in final regression (AC-67) and UAT re-test | James; verified again 12 Dec 2026 |
| F-11 Product hardening | **In progress.** AC-64, AC-65 Accepted v0.3.0-rc.1 (TEST-67, TEST-68, TEST-69, TEST-70 pass on `ab469db`; r13, r14 PASS). AC-63 Implemented (script `npm run load-test`, not yet measured on the deployment). AC-66 Tested (red run 47367688828 and green run 47367890850 in CI, 4 Dec 2026, #125). AC-67 Planned (final candidate). Contract v0.2 #105 / PR #114; code #108 / PR #117 (`f7fef7e`) | AC-63: run TEST-NFR-06 on the deployed candidate and save `docs/evidence/F-11/load-test-v0.3.0-rc.1.txt`. AC-67: TEST-REG-01 on the final candidate | Kan; AC-63 and AC-66 by 30 Nov 2026, AC-67 by 12 Dec 2026 |
| D3-01 Login slow under 20 concurrent users (possible NFR-06 defect) | **Open.** Local dry run only (not evidence): all GET endpoints pass, `POST /api/auth/login` p97.5 8.6 s with 40 timeouts (bcrypt cost 12, shared CPU) | Measure on Cloud Run with TEST-NFR-06. If login fails there: record it as a defect with the measured numbers, then fix it without weakening NFR-01 or the test (F-11 decision 3: a failing result is recorded as a defect, not re-defined), e.g. more CPU or a minimum instance on Cloud Run; re-run TEST-NFR-06 | Kan; measurement 30 Nov 2026, fix and re-test by 12 Dec 2026 |
| D3-06 Deploy smoke test skips login | **Settings done 4 Dec 2026 (#125); proof pending in the v1.0.0 deploy (#128).** Was: `deploy/smoke_test.py` checks `/api/health`, `/api/ready`, `/`; login is skipped because `SMOKE_EMAIL` / `SMOKE_PASSWORD` are not set in the `demo` environment | Add both values to the GitHub `demo` environment (password as a secret, never in Git) so the next deploy also checks login | Kan (repository settings); 30 Nov 2026 |
| D3-07 Lab 7 debt D-1 (UI repeats the deadline check) | **Open (debt, no data risk).** Server decides (422); `milestone-page.tsx` still compares `now` with `editableUntil` to hide the form | Return a server-computed `canEdit` in `GET /api/milestones/:id` and use it in the UI; existing E2E stays green | Kan; 12 Dec 2026 (drop if time is short, no AC depends on it) |
| D3-07 Lab 7 debt D-4 (`npm audit` high findings in Prisma CLI) | **Accepted debt.** Build and migrate tooling only, not in the request path | Re-check at the Prisma 7 upgrade; no action before 13 Dec | James; review 12 Dec 2026 |
| D3-10 Dependency audit (`vitest` critical, `@vitest/mocker` moderate; dev-only) | **Open (found 29 Nov in the D2 report check).** Runtime audit (`--omit=dev`) unchanged: only D-4 | Update Vitest to the patched 4.1.x; server suite must stay green | Kan; final candidate 12 Dec 2026 |

All Sprint 1 and Sprint 2 features stay **Accepted** (v0.1.0, v0.2.0) and their tests passed again on `ab469db`
(see [traceability](../../traceability.md#per-ac-status)). No required Sprint 3 feature was moved or dropped.

## 4. Per-AC status for Sprint 3

| AC | Feature | Implemented | Verification | Run and passed? | Status |
|---|---|---|---|---|---|
| AC-53 | F-09 | yes (#106, PR #115) | TEST-U09, TEST-57 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r10) |
| AC-54 | F-09 | yes | TEST-U09, TEST-58 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r10: graded 2 / 9, average 87.5) |
| AC-55 | F-09 | yes | TEST-59 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r10: score 85 on the new card) |
| AC-56 | F-09 | yes | TEST-60, TEST-61 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r16: other team's board 404, own board 200) |
| AC-57 | F-09 | yes | TEST-E2E-09 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r10, r11) |
| AC-58 | F-10 | yes (#107, PR #116) | TEST-U10, TEST-62 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r12) |
| AC-59 | F-10 | yes | TEST-U10, TEST-63 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r12) |
| AC-60 | F-10 | yes | TEST-64 | yes, `ab469db` | Accepted v0.3.0-rc.1 |
| AC-61 | F-10 | yes | TEST-65, TEST-66 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r13, r16: report 403 for a student) |
| AC-62 | F-10 | yes | TEST-E2E-10 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r12, r13) |
| AC-63 | F-11 | yes, script only (#108, PR #117) | TEST-NFR-06 | **no**: deployed run not done; local dry run is not evidence | Implemented |
| AC-64 | F-11 | yes | TEST-67, TEST-68 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r14) |
| AC-65 | F-11 | yes | TEST-69, TEST-70 | yes, `ab469db` | Accepted v0.3.0-rc.1 (r13: 403 without Try again) |
| AC-66 | F-11 | yes (CI step) | TEST-SEC-01 | yes: red run 47367688828 (planted fake key, scratch branch, never merged) and green run 47367890850, 4 Dec 2026 (`docs/evidence/F-11/secret-scan-ci.md`) | Tested |
| AC-67 | F-11 | n/a (record) | TEST-REG-01 | **no**: runs on the final candidate | Planned |

Summary: 15 Sprint 3 AC, 12 Accepted, 1 Tested (AC-66, red + green in CI), 1 Implemented, 1 Planned. No Sprint 3 test failed or was skipped.

## 5. Readiness review (29 November 2026)

| Question | Answer |
|---|---|
| Is the candidate on `main`, tagged and deployed? | Yes. `v0.3.0-rc.1` = `8fd20e5` = image tag of revision `cpms-00008-wlm` (deploy run 46157822479, CI run 46157259823). |
| Do Sprint 1 and Sprint 2 still work? | Yes. Unchanged Sprint 1 tests and journeys TEST-E2E-01/02, Sprint 2 TEST-51, TEST-E2E-06/07 and Lab 7 TEST-E2E-08 pass on `ab469db`; production checks r05..r09 and r15 repeat the Sprint 1 + F-08 journey and persistence after re-login. |
| Are authentication, permissions and ownership intact with the new screens? | Yes. TEST-04 and the 401 cases of TEST-60 and TEST-65 (no session), TEST-60 (board 404 outside the team), TEST-65 (report 403 for students, supervisors see only assigned teams), and r16 on the live API. |
| Is at least one Sprint 3 workflow implemented and tested? | Yes, two: F-09 board and F-10 report, both with unit, API/DB and E2E tests, cross-feature checks (TEST-E2E-09/10 build their data through the Sprint 1/2 flows) and post-deploy checks. |
| Are migrations, Docker and configuration current? | Yes. No schema change since `v0.2.0` (9 migrations); CI builds the Docker image on every PR; environment variables unchanged (see README). |
| Open defects or risks? | D3-01 (login under load, not yet measured on Cloud Run), D3-06 (smoke test skips login), debt D-1 and D-4. None blocks the D2 journeys. |
| Failed or skipped tests? | None. |
| **Decision** | **Ready as the D2 integrated candidate. Not yet ready as the final release**: AC-63, AC-66 (red half) and AC-67 remain, plus the UAT re-test and the final video. |

## 6. Plan to 13 December 2026

The product workflows are complete at this checkpoint. The final examination period (1 to 11 December) is kept free
of feature work; the remaining items are measurement, debt and final verification.

| Date | Item | IDs | Owner | Done when |
|---|---|---|---|---|
| 29 Nov | D2 docs merged, D2 PDF submitted to LEB2 | #110, #111 | Kan | PR merged to `staging`, PDF uploaded by 23:59 |
| 30 Nov | Deployed load test on `cpms-00008-wlm` | AC-63, TEST-NFR-06, D3-01 | Kan | `docs/evidence/F-11/load-test-v0.3.0-rc.1.txt` saved; result PASS or D3-01 updated with measured numbers |
| 30 Nov | Secret scan red run on a scratch branch (never merged, deleted after) | AC-66, TEST-SEC-01 | Kan | red run link + green PR run link in `docs/evidence/F-11/` |
| 30 Nov | Smoke login values in the `demo` environment | D3-06 | Kan | next deploy summary shows login PASS |
| 1 to 11 Dec | Final examination period: no feature work, only fixes for defects found above | D3-01 | Kan | fix PR (if needed) reviewed by James |
| 12 Dec | Debt D-1 `canEdit` from the API (optional); Vitest update | Lab 7 D-1, D3-10 | Kan | E2E green, PR reviewed |
| 12 Dec | Final candidate: release branch, version `1.0.0`, release PR `staging` → `main`, Cloud SQL backup, deploy | F-11, all | Kan (release), James (backup, review) | deploy run green, revision recorded |
| 12 Dec | Final regression on the final commit | AC-67, TEST-REG-01 | Kan | `docs/evidence/release-v1.0.0/regression.txt`: 0 failed, skipped listed; journeys TEST-E2E-01/02, 06/07, 08, 09/10 pass |
| 12 Dec | UAT re-tests on the deployed final candidate: UAT-01..UAT-06, plus board and report cases | UAT, F-09, F-10 | James | each case PASS or a new register row |
| 12 Dec | Post-deploy checks and final demo video | all | James (video), Kan (checks) | checks recorded, video recorded on the tagged version |
| 13 Dec | Tag `v1.0.0` on `main`, final report submitted | all | Kan and James | tag matches deployed image and CI run |

Dependencies: AC-67 and the UAT re-test need the final candidate deployed; the video needs the tag; a D3-01 fix
(if any) must be merged before the final candidate is cut.

## 7. Final status on `v1.0.0` (7 December 2026)

Sections 1 to 6 above are the D2 snapshot. This section closes them. Final release: tag `v1.0.0` = `main` `8dbafcc`
(release PR #139), revisions `cpms-00009-l8b` and `cpms-00010-zxr`
([../../evidence/release-v1.0.0/notes.md](../../evidence/release-v1.0.0/notes.md),
[../../final/release-history.md](../../final/release-history.md)).

Rows of section 3 that were open at D2:

| Item (section 3) | Final status | Evidence |
|---|---|---|
| F-09 Team progress board | **PASS on `v1.0.0`**: AC-53..AC-57, post-deploy r10, r11, r16 on 5 Dec, Final UAT UAT-07 PASS 6 Dec | TEST-REG-01 on `8dbafcc`; `docs/uat/final-retest-v1.0.0.md` |
| F-10 Supervisor summary report | **PASS on `v1.0.0`**: AC-58..AC-62, post-deploy r12, r13, r16, Final UAT UAT-08 PASS | as above |
| F-11 Product hardening | **Done, one target missed**: AC-64..AC-67 PASS; AC-63 (NFR-06) **FAIL** 5 of 7 endpoints, known limitation | `docs/evidence/F-11/load-test-v1.0.0.txt`, `regression-8dbafcc.txt` |
| D3-01 Login slow under load | **Open, improved** (#124): login p97.5 745 ms (rc.1 9.3 s), 0 errors; still over 500 ms | change register D3-01 |
| D3-06 Smoke test skips login | **Closed** (#125 settings, proof in deploy run 47514568109 on `8dbafcc`) | release notes v1.0.0 |
| D3-07 D-1 UI deadline check | **Closed** (#126, PR #136, TEST-72, decision D-21) | `docs/evidence/final/tdd-*-test-72.txt` |
| D3-07 D-4 Prisma CLI audit | **Accepted debt**, re-checked 5 Dec (#127); upgrade to Prisma 7 after the course | `docs/evidence/final/audit-2026-12-05.txt` |
| D3-10 Vitest audit | **Closed** (#127, PR #137, Vitest 4.1.12) | `docs/evidence/final/audit-2026-12-05.txt` |
| D3-11 Slow GET endpoints | **Open, improved** (#124): 0 non-2xx; 4 GETs still over 500 ms | change register D3-11 |
| D3-12 History label (new) | **Open, minor**, found by Final UAT F-01 | change register D3-12 |

Plan of section 6, as it happened (the Final Delivery issues FD-01..FD-10 = #123..#132 replaced the dates):

| Planned (section 6) | What happened | Issue / PR | Done by |
|---|---|---|---|
| 30 Nov deployed load test | Ran 4 Dec on `cpms-00008-wlm`: FAIL 5 / 7; re-run on `v1.0.0` 5 Dec: FAIL 5 / 7 | #123 PR #133; #128 PR #140 | Kan |
| 30 Nov secret scan red run | Red run 47367688828, green 47367890850, 4 Dec | #125 PR #135 | Kan |
| 30 Nov smoke login values | Set 4 Dec; login PASS in the `v1.0.0` deploy, 5 Dec | #125, #128 | Kan |
| 1 to 11 Dec fixes for D3-01 | Native bcrypt cost 10, DB pools, 4 vCPU / max 2, 4 Dec | #124 PR #134 | Kan |
| 12 Dec D-1 `canEdit`, Vitest update | Done early, 5 Dec | #126 PR #136, #127 PR #137 | James |
| 12 Dec final candidate, backup, deploy | Done 5 Dec: backup by Kan, release PR #139, deploy run 47514568109, RS-01 restart check PASS | #128 PRs #138, #139, #140 | Kan (James reviewed) |
| 12 Dec final regression (AC-67) | 155 / 155 + 29 / 29 on `2ab600e` (5 Dec) and on the tag `8dbafcc` (7 Dec) | #128, #130 | Kan |
| 12 Dec UAT re-tests | Final UAT UAT-01..UAT-08 on `v1.0.0`, 6 Dec, run by partner team PMELS (tester Tana Udompornkul decided PASS / FAIL), handoff and triage by James in PR #141: 8 / 8 PASS, F-01 = D3-12 | #129 PR #141 | PMELS, James |
| 12 Dec post-deploy checks | r01, r02, r05..r16 PASS on 5 Dec (see release notes for r03 / r04) | #128 | Kan |
| 12 Dec demo video | Planned, max 4 minutes, on `v1.0.0` | #131 (open) | James, Kan |
| 13 Dec tag `v1.0.0`, final report | Tag and GitHub Release published 5 Dec on `8dbafcc`; final docs #130; PDF report planned | #128, #130, #132 (open) | Kan |

Readiness at the end: every FR and BR passes on `v1.0.0`; NFR-06 is the only unmet requirement and is recorded as a
known limitation. Final DoD review: [../../final/dod-review.md](../../final/dod-review.md).
