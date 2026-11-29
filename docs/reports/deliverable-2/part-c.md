## C.1 Sprint 3 scope, status and contract history

Sprint 3 contains the remaining baseline features: **F-09 team progress board** (FR-17, FR-19), **F-10 supervisor
summary report** (FR-18) and **F-11 product hardening** (NFR-06, NFR-07, NFR-08 and the final regression). All three
have reviewed contracts with AC and STS. Two complete workflows (F-09, F-10) and most of F-11 are implemented, tested,
released in `v0.3.0-rc.1` and deployed.

| Feature | AC | Planned | In progress | Implemented | Tested | Accepted v0.3.0-rc.1 |
|---|---|---|---|---|---|---|
| F-09 Team progress board | AC-53..AC-57 | – | – | – | – | **5 / 5** |
| F-10 Supervisor summary report | AC-58..AC-62 | – | – | – | – | **5 / 5** |
| F-11 Product hardening | AC-63..AC-67 | AC-67 (final regression) | – | AC-63 (load-test script, not yet measured on the deployment) | AC-66 in part (CI secret scan green; planted-secret red run only local) | AC-64, AC-65 |
| **Total (15 AC)** | | 1 | 0 | 1 | 1 (in part) | **12** |

No Sprint 3 test failed or was skipped. "Implemented" and "Tested in part" are used deliberately: a script that has not
been run against the deployment is not counted as passing NFR-06.

**Contract before code** (times UTC):

| Feature | Contract issue / PR (author → reviewer) | Review | Contract merged | TDD red commit | Green commit | Code issue / PR (author → reviewer) |
|---|---|---|---|---|---|---|
| F-09 | #103 / PR #112 (Kan → James) | changes requested (TEST-U08/E2E-08 ID clash with Lab 7, team name source, heading labels) → approved on `84ba03e` (v0.2) | 27 Nov 10:38 | `2687893` 27 Nov 10:42 | `65ebcb8` 10:45 | #106 / PR #115 (Kan → James), merged 27 Nov 13:56 |
| F-10 | #104 / PR #113 (James → Kan) | changes requested (3 small, docs) → approved on `711afc0` (v0.2) | 27 Nov 11:36 | `e29a4f4` 27 Nov 18:01 | `0d96d3e` 18:44; review fix `eb3973e` | #107 / PR #116 (James → Kan), 2 rounds, merged 28 Nov 09:31 |
| F-11 | #105 / PR #114 (Kan → James) | changes requested (TEST-REG-01 journey IDs, Try again scope) → approved on `3818308` (v0.2) | 27 Nov 13:56 | `08c16bc` 28 Nov 09:38 | `b39b789` 09:41 | #108 / PR #117 (Kan → James), merged 28 Nov 13:42 |

The short gap between the F-09 contract merge and its red commit is real: the contract had been reviewed in PR #112
(two rounds, 09:39–10:37) before any F-09 code existed; the red commit was cut from `staging` after the merge.

{{fig docs/evidence/github/g09-project-board.jpg|**g09** · GitHub Project "Software Engineering Final Project Sprint", 29 Nov 2026: Sprint 2/3 issues in Done with their PRs (#66/#78, #106/#115, #107/#116, #108/#117, #109, #110); this report (#111) Started.}}

## C.2 F-09 Team progress board: contract

{{include docs/sprints/sprint-3/F-09-progress-board.md}}

## C.3 F-10 Supervisor summary report: contract

{{include docs/sprints/sprint-3/F-10-supervisor-report.md}}

## C.4 F-11 Product hardening: contract

{{include docs/sprints/sprint-3/F-11-hardening.md}}

## C.5 Implemented progress: TDD red / green and verification

**F-09 (Kan, #106).** Red commit `2687893` adds `server/tests/board.test.ts` (TEST-U09, TEST-57..TEST-61) and
`web/e2e/progress-board.spec.ts` (TEST-E2E-09) with a type-only `domain/board.ts` and no route. All 8 server tests and
the E2E fail on the missing behavior (`not implemented`, `404`, missing **Progress board** link). Green `65ebcb8` adds
the pure domain functions, `board-service.ts` (reuses `computeMilestoneStatus`, no duplicated status rule), the route
under the existing team-scope middleware and the page.

{{text docs/evidence/F-09/tdd-red.txt|1-3,17-30,169-170}}

{{text docs/evidence/F-09/tdd-red-e2e.txt|1-2,6,13-15,29}}

{{text docs/evidence/F-09/tdd-green.txt|1-3,23,39-40}}

**F-10 (James, #107).** Red `e29a4f4`: 8 of 8 new tests fail (`Not implemented`; route missing → 404 instead of
200/403). Green `0d96d3e`: 148 passed; E2E 26 passed. Review fix `eb3973e` (D3-08: phone header overflow, stronger
TEST-E2E-10).

{{text docs/evidence/F-10/tdd-red.txt|1-2,10-18,44-50}}

**F-11 (Kan, #108).** Red `08c16bc`: TEST-67, TEST-68, TEST-70 fail (no **Try again**, missing `aria-busy` and
`aria-describedby`); green `b39b789`: 149 server, 29 E2E. TEST-SEC-01 local check: gitleaks finds the planted fake
token (exit 1) and no leak in the repository history (exit 0).

{{text docs/evidence/F-11/tdd-red-e2e.txt|1-2,7-9,70}}

{{text docs/evidence/F-11/secret-scan-local.txt|1-10,24-27}}

| Feature | Unit (pure domain) | API / DB integration | E2E | Cross-feature | Deployed check |
|---|---|---|---|---|---|
| F-09 | TEST-U09 (columns, order, half-up average, empty team) | TEST-57 columns, TEST-58 summary, TEST-59 versions/grades/late/expired, TEST-60 permissions, TEST-61 read-only | TEST-E2E-09 | TEST-E2E-09 builds data through F-03/F-04/F-05 flows; TEST-59 uses F-06/F-07/F-08/Lab 7 data | r10, r11, r16 |
| F-10 | TEST-U10 (sort, weighted average, 0 teams) | TEST-62..TEST-66 (counts, average, late/feedback pending, permissions, read-only) | TEST-E2E-10 | report row equals board summary (r12 vs r10) | r12, r13, r16 |
| F-11 | – | TEST-69 (safe 500 payload) | TEST-67, TEST-68, TEST-70 | all screens of F-01..F-10 | r13, r14 |

## C.6 Program demonstration: F-09 progress board (+ F-10, F-11)

Tested version: `v0.3.0-rc.1` (`8fd20e5`), revision `cpms-00008-wlm`, 29 Nov 2026 12:44–12:52 Bangkok. Starting
condition: team Alpha with 8 earlier milestones (Sprint 1 UAT data, Lab 7 grace check, v0.2.0 check graded 90) plus
the new milestone `v0.3.0-rc.1 check 2026-11-29` created, submitted, reviewed and graded 85 in A.2.

| Step | Role | Action | Expected (AC) | Actual |
|---|---|---|---|---|
| 1 | s1 | team page → **Progress board** | 9 milestones, Graded 2 / 9, Average score 87.5 = (90 + 85) / 2, Closed 1; five columns; new milestone under Feedback given with Score 85 (AC-53..AC-55) | as expected (r10) |
| 2 | sup1 | same board | identical data for the assigned supervisor (AC-56) | as expected (r11) |
| 3 | sup1 | header → **Reports** | Alpha row = board summary (9, graded 2 / 9, 87.5) (AC-58, AC-59) | as expected (r12) |
| 4 | s1 | open `/reports` | "You do not have permission to do this", no **Try again** (AC-61, AC-65) | as expected (r13) |
| 5 | s1 | API calls from the browser console | report 403, other team's board **404**, own board 200, grade PUT 403 (AC-56, AC-61) | as expected (r16) |
| 6 | sup1 | submit an empty milestone form | field errors under each input, linked with `aria-describedby` (AC-64) | as expected (r14) |

{{figs docs/evidence/release-v0.3.0-rc.1/r10-board-student.jpg@0-1250|**r10** · F-09 AC-53..AC-55 · s1 · progress board read from stored data: summary tiles and status columns. || docs/evidence/release-v0.3.0-rc.1/r11-board-supervisor.jpg@0-1250|**r11** · F-09 AC-56 · sup1 · the assigned supervisor sees the same board.}}

{{figs docs/evidence/release-v0.3.0-rc.1/r12-report-supervisor.jpg|**r12** · F-10 AC-58, AC-59 · sup1 · summary report; the Alpha row matches the board. || docs/evidence/release-v0.3.0-rc.1/r13-report-student-forbidden.jpg|**r13** · F-10 AC-61, F-11 AC-65 · s1 · the report page refuses a student (403) without a retry button.}}

{{figs docs/evidence/release-v0.3.0-rc.1/r16-forbidden-api.png|**r16** · backend protection (AC-56, AC-61, AC-47) · s1 calls the live API: report 403, Beta board 404 (not a member), Alpha board 200, grade PUT 403. || docs/evidence/release-v0.3.0-rc.1/r14-field-error.jpg@1080-1700|**r14** · F-11 AC-64, rule rejection · sup1 submits an empty milestone form; the server's 400 field errors appear under each input.}}

## C.7 Test excerpt 2: access restriction (TEST-60)

**What it proves.** The board API answers only to the team's students and its assigned supervisor, with identical
bodies; a student of another team and an unassigned supervisor get **404** (no existence leak, NFR-03), a request
without a session gets **401**, and malformed or unknown ids get 404 (AC-56, BR-01, BR-02, NFR-02). The check is done
on the server by the shared team-scope middleware, before the board route runs:

{{code v0.3.0-rc.1:server/src/routes/teams.ts|26-31,44-48}}

Setup (seed: S1, S2 in Alpha; S3 in Beta; Sup1 supervises Alpha; Sup2 does not) and assertions:

{{code v0.3.0-rc.1:server/tests/board.test.ts|11-26,209-229}}

**Execution result** on the D2 candidate (tag `v0.3.0-rc.1`, commit `8fd20e5`), from the full run in E.2:

{{text docs/evidence/release-v0.3.0-rc.1/regression-8fd20e5.txt|1,147-148,183-190,311-312}}

## C.8 Issue / PR chain 2 (Sprint 3): F-09 progress board

| Step | ID | Branch | Author | Reviewer | Date (UTC) | Result |
|---|---|---|---|---|---|---|
| Issues | #103 S3-C1, #106 S3-01 | – | Kan (assignee) | – | 27 Nov 09:31–09:32 | contract and code tasks on the project board (label `sprint-3`) |
| Contract PR | PR #112 | `docs/103-f09-contract` → `staging` | Kan | James | review 1 **changes requested** 10:19 (ID clash TEST-U08/E2E-08 with Lab 7, team name source, labels, half-up tie case); fix `84ba03e` (v0.2); review 2 **approved** 10:37; merged 10:38 | contract v0.2 on `staging` `3b6822d` |
| TDD | `2687893` red → `65ebcb8` green | `feature/106-progress-board` | Kan | – | 10:42 / 10:45 | 8 failed → 140 passed; E2E 1 failed → 25 passed |
| Code PR | PR #115 | `feature/106-progress-board` → `staging` | Kan | James | merged `staging` (F-10 contract) into the branch `e8c4d9e`; review **approved** 13:55 ("single source of truth … delegates status calculation directly to `computeMilestoneStatus`", permission matrix, read-only, NFR-07 states, TDD evidence) | merged 13:56 → `staging` `e4fa0d5`, CI green |
| Sprint integration | F-10 PR #116, F-11 PR #117 | → `staging` | James / Kan | Kan / James | 28 Nov 09:31, 13:42 | `staging` `f7fef7e` |
| RC prep | PR #118 (#109) | `release/109-v0.3.0-rc.1` → `staging` | Kan | James | approved, merged 28 Nov 14:36 | version 0.3.0-rc.1, regression 149 + 29 passed on `ab469db` |
| Release | PR #119 | `staging` → `main` | Kan | James | approved, merged by James 15:03, merge commit `8fd20e5` | CI run 46157259823 green; Cloud SQL backup taken first |
| Deploy + tag | `v0.3.0-rc.1` | `main` | Kan (tag), workflow (deploy) | – | deploy 28 Nov 15:07; tag 29 Nov 07:40 | deploy run 46157822479, revision `cpms-00008-wlm`; r10, r11, r16 PASS |
| Evidence | PR #120 (Closes #109) | `release/109-v0.3.0-rc.1` → `staging` | Kan | James | 29 Nov 07:28 | post-deploy notes and screenshots |

Review excerpts (verbatim from GitHub):

> **PR #112, James, changes requested:** "`TEST-U08` and `TEST-E2E-08` are already used by Lab 7 CR-01 … Keeping
> duplicate IDs will break the Deliverable 2 Part D traceability matrix. **Fix:** Rename `TEST-U08` → `TEST-U09` …
> and `TEST-E2E-08` → `TEST-E2E-09`."

> **PR #112, James, approved:** "`TEST-U09` and `TEST-E2E-09` replace the clashing IDs consistently … Version history
> records v0.2 cleanly before any F-09 implementation."

Screenshots of the chain on GitHub (taken 29 Nov 2026 by Kan):

{{figs docs/evidence/github/g06a-pr-112-changes-requested.jpg|**g06a** · contract PR #112 (#103): James requests changes (blocking test ID clash with Lab 7). || docs/evidence/github/g06b-pr-112-approved.jpg|**g06b** · PR #112: James approves v0.2 (`84ba03e`), merges into `staging` (`3b6822d`); later referenced by #115 and release PR #119.}}

{{figs docs/evidence/github/g04-issue-106.jpg|**g04** · issue #106 S3-01: assignee Kan, label `sprint-3`, Branch section, board status Done, linked PR #115 and pre-release `v0.3.0-rc.1`. || docs/evidence/github/g05-pr-115-approved-merged.jpg|**g05** · code PR #115 `feature/106-progress-board` → `staging`: James approves after checking the contract, merges `e4fa0d5` with the check passing.}}

## C.9 Status table and remaining-work plan

The Sprint 3 status document is embedded unchanged: candidate identity, status words, the D2 Part C feature/defect
table (current status with achieved AC and tested commit, remaining action, owner and target date), per-AC status,
the readiness review and the dated plan to 13 December.

{{include docs/sprints/sprint-3/status.md}}
