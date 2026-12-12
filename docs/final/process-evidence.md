# Engineering process: two Issue/PR chains

Version 1.0, 2026-12-07 (FD-08 #130, Final Part B). Two chains from different sprints, each from contract to the
final release. Dates are 2026 (UTC from GitHub). Review texts are on the PRs; copies of Kan's reviews are kept in the
course handoff.

Both chains follow the rule in the [Definition of Done](../sprints/sprint-1/dod.md): contract and STS committed before
code (DoD 1), TDD red before green (DoD 4), teammate review with findings (DoD 8), integration on `staging` and a
release PR to `main` (DoD 9).

## Chain 1, Sprint 2: F-08 Grading (FR-15, FR-16, BR-12)

| Step | ID | Branch | Author | Reviewer and outcome | Commit / date |
|---|---|---|---|---|---|
| Contract issue | #66 S2-C3 (created 21 Nov) | | Kan (issue), James (assignee) | | closed 23 Nov |
| Contract v0.1 | PR #78 | `docs/66-f08-contract` | James | Kan: **changes requested** 23 Nov 01:22 on `1232c5f`: Decision 3 rule (grade blocked by an open revision) not tested, empty score input could save 0, "Graded by" ambiguous after an edit; **approved** 23 Nov 13:40 on `4bbc960` | merged 23 Nov, `69351e5` |
| Code issue | #71 S2-05 | | James | | closed 25 Nov |
| TDD red | `000c970` "failing tests for grading" | `feature/71-grading` | James | | 8 failed / 115 passed ([tdd-red.txt](../evidence/F-08/tdd-red.txt)) |
| TDD green | `801fa7b` | same | James | | 123 / 123 ([tdd-green.txt](../evidence/F-08/tdd-green.txt)); E2E ([tdd-green-e2e.txt](../evidence/F-08/tdd-green-e2e.txt)) |
| Review round 1 | PR #92 | same | | Kan: **changes requested** 25 Nov 12:27 on `74eb938`: page stays stale after a 409 from another tab; unrelated re-indent; duplicated grade mapping; ANSI codes in evidence; grade vs resubmit race untested; supervisor lost the revision notice on a closed milestone | |
| Fix | `ef9abdc` "address PR #92 review comments" | same | James | Kan: **approved** 25 Nov 15:41 on `a8af40d` after checking a local merge with Lab 7 #93 (no conflict, migration order kept) | |
| Integration | merge into `staging` | | | merged by Kan | 25 Nov, `7bb4d03` |
| Regression | S2-07 #73 PR #94: TEST-51, TEST-E2E-06 cross-feature journey incl. grading | `test/73-sprint-2-regression` | Kan | James approved | 132 tests + 24 E2E pass on `c066576` |
| Release | PR #96 `staging` → `main` | | Kan | James approved | `v0.2.0` = `4b4b7e0`, revision `cpms-00007-7sf`, post-deploy r10 "graded 90" |
| Final | still passing in `v1.0.0` | | | | TEST-U07, TEST-45..50, TEST-E2E-05 pass on `8dbafcc` ([regression-8dbafcc.txt](../evidence/release-v1.0.0/regression-8dbafcc.txt)); UAT-01 grade 88, UAT-08 grade bounds 101 / −1 / 87.5 → 400 |

Why it matters: the review found a real cross-tab state bug in two actions that block each other (grade vs revision
request); the fix reloads the page on any 409 and stayed covered by TEST-47.

## Chain 2, Sprint 3: F-10 Supervisor summary report (FR-18)

| Step | ID | Branch | Author | Reviewer and outcome | Commit / date |
|---|---|---|---|---|---|
| Contract issue | #104 S3-C2 (created 27 Nov) | | Kan (issue), James (assignee) | | closed 27 Nov |
| Contract v0.1 → v0.2 | PR #113 | `docs/104-f10-contract` | James (`306fa29`, `711afc0`) | Kan: round 1 review comment 27 Nov 10:51 (403 message must match `require-role.ts`, clean-slate fixtures, F-07 due-date extension step in TEST-64, AC-60 wording); round 2 **approved** 27 Nov 11:36 on `711afc0` | merged 27 Nov, `9e72d4b` |
| Code issue | #107 S3-02 | | James | | closed 28 Nov |
| TDD red | `e29a4f4` "red tests TEST-U10, TEST-62..66, TEST-E2E-10" | `feature/107-supervisor-report` | James | | 8 / 8 failed ([tdd-red.txt](../evidence/F-10/tdd-red.txt), [tdd-red-e2e.txt](../evidence/F-10/tdd-red-e2e.txt)) |
| TDD green | `0d96d3e` | same | James | | 148 / 148 ([tdd-green.txt](../evidence/F-10/tdd-green.txt), [tdd-green-e2e.txt](../evidence/F-10/tdd-green-e2e.txt)) |
| Review round 1 | PR #116 | same | | Kan: **changes requested** 28 Nov 06:01 on `0d96d3e`: supervisor top bar 398 px wide at 375/390 px, **Log out** cut off (defect D3-08); TEST-E2E-10 did not check the tiles; copied card mapping between board and report | |
| Fix | `eb3973e` "mobile header, E2E checks, shared toBoardCard" | same | James | Kan: **approved** 28 Nov 09:31 on `eb3973e` | |
| Integration | merge into `staging` | | | merged by Kan | 28 Nov, `6670258` |
| Release candidate | #109, PR #118, PR #119 `staging` → `main` | `release/109-v0.3.0-rc.1` | Kan | James approved | `v0.3.0-rc.1` = `8fd20e5`, revision `cpms-00008-wlm`, post-deploy r12, r13, r16 PASS |
| Final release | #128, PR #139 | | Kan | James approved | `v1.0.0` = `8dbafcc`; r12 (report matches board), r13 (student 403) PASS; Final UAT-08 by PMELS PASS (weighted average 83 checked by hand) |

Why it matters: the review found a mobile layout defect on every supervisor page (D3-08) before merge, and the shared
`toBoardCard()` from the fix is why the report and the board cannot disagree (one source of truth, F-10 DoD).

## TDD evidence for defect and change work (outside the two chains)

| Work | Red | Green | Evidence |
|---|---|---|---|
| Lab 7 CR-01 grace window (#84) | `081f8a6` | `668a349` | [lab-07/tdd-red.txt](../evidence/lab-07/tdd-red.txt), [tdd-green.txt](../evidence/lab-07/tdd-green.txt) |
| Lab 6 UF-EX-01 teammate lock (#61, `lab6-exercise`) | `54fbee9` | `61e59c3` | change register UF-EX-01 |
| FD-04 server `canEdit` (#126, D-1) | `9458d93` | `e42f62d` | [final/tdd-red-test-72.txt](../evidence/final/tdd-red-test-72.txt), [tdd-green-test-72.txt](../evidence/final/tdd-green-test-72.txt) |
