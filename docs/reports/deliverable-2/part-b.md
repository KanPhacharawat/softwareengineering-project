## B.1 Sprint 2 scope, contract history and review

Sprint 2 was planned in Deliverable 1 (three-sprint plan, Part D) as **F-06 revision and history**, **F-07 milestone
management** and **F-08 grading**. All three are complete, reviewed, integrated and accepted in `v0.2.0`; none was
moved to Sprint 3. Lab 7 CR-01 (BR-06 v2) is maintenance of Sprint 1 features F-03/F-04 and shipped in the same
release.

**Contract before code.** Each contract was written, reviewed by the other student and merged into `staging` before
the first test (TDD red) commit of its implementation. Times are UTC from git and GitHub.

| Feature | Contract issue / PR (author → reviewer) | Review rounds | Contract merged | TDD red commit (first code) | Green commit | Code issue / PR (author → reviewer) |
|---|---|---|---|---|---|---|
| F-06 part 1 (original submitter) | #55 / PR #58 (Kan → James) | 1 | contract v0.1 and code in the same commit `309d946`, 19 Nov 14:58 | same commit (no separate red) | `309d946` | #55 / PR #58 |
| F-06 parts 2–4 | #63 / PR #76 (Kan → James) | 2: comment (3 points + 2 nits) → approve | 21 Nov 18:04 | `3c5512b` 23 Nov 17:25 (#67) | `f0725a1` | #67 / PR #79, #68 / PR #80, #69 / PR #81 (Kan → James) |
| F-07 milestone management | #64 / PR #77 (James → Kan) | 2: request changes (2 blocking, 3 should-fix) → approve | 22 Nov 17:21 | `7c44c29` 24 Nov 07:06 | `8c0f9cf` | #70 / PR #89 (James → Kan) |
| F-08 grading | #66 / PR #78 (James → Kan) | 2: approve-with-changes (3 should-fix) → approve | 23 Nov 13:40 | `000c970` 25 Nov 09:48 | `801fa7b` | #71 / PR #92 (James → Kan) |
| Lab 7 CR-01 (BR-06 v2) | #82 / PR #90 (CR), #83 / PR #91 (contract) (Kan → James) | 1 each | 25 Nov 09:22 / 12:26 | `081f8a6` 25 Nov 12:31 | `668a349` | #84 / PR #93 (Kan → James) |

Disclosed exception: **F-06 part 1** was a one-AC enhancement from the Lab 6 UAT (UF-03); its contract section
(v0.1) and code were committed together in `309d946`, so it has no separate red commit. TEST-26 was written in the
same commit and passes on every later run.

**Implementation code reviews** (substantive points only; every PR also had CI `test-and-docker` green before merge):

| PR | Author → reviewer | Rounds | Main review findings and outcome |
|---|---|---|---|
| #79 F-06a revision request | Kan → James | approve | migration backfill checked (v1 from `submittedById`), check order 403→404→400→409, lock + `P2002` → `REVISION_EXISTS`; 3 follow-up notes for #68/#69, all done |
| #80 F-06b resubmission | Kan → James | approve | W2 order, lock, `effectiveDueAt` for v ≥ 2; notes for #75 and F-07 hand-off |
| #81 F-06c history | Kan → James | request changes → approve | TEST-E2E-03 lacked loading/error/Retry states; screenshots written on every E2E run; fixed in `e77f604` |
| #89 F-07 edit/close | James → Kan | request changes → approve | `closedAt` taken before the lock (could break "never `submittedAt > closedAt`"), untested Bangkok-time helper, UTF-16 evidence files; fixed in `46b5fa4` (DB clock after `FOR UPDATE`) |
| #92 F-08 grading | James → Kan | request changes → approve | stale page after a 409 from another tab, unrelated re-indent, duplicated grade mapping, untested grade-vs-resubmit race; fixed in `ef9abdc` (see chain 1, B.10) |
| #93 Lab 7 grace window | Kan → James | approve | see Lab 7 report; TEST-U08, TEST-52..56 |
| #94 Sprint 2 regression | Kan → James | approve | TEST-51, TEST-E2E-06, TEST-E2E-07 |

Commits authored as "Claude" were made by Kan's coding agent (Claude Code) and pushed with Kan's GitHub account; the
student responsible for them is Kan (see Appendix X.3).

## B.2 F-06 Revision and history: contract

Linked FR/BR/NFR, design decisions, workflow (Mermaid), validation and boundaries, data, API, permission matrix, UI,
AC-23..AC-35, STS, layers with no change and Definition of Done. The version table at the top preserves v0.1 → v0.3.

{{include docs/sprints/sprint-2/F-06-revision-history.md}}

## B.3 F-07 Milestone management: contract

{{include docs/sprints/sprint-2/F-07-milestone-management.md}}

## B.4 F-08 Grading: contract

{{include docs/sprints/sprint-2/F-08-grading.md}}

## B.5 Sprint 2 completion table

Embedded unchanged. Every Sprint 2 AC maps to an executed test with its file and ID; all passed on `c066576`
(Sprint 2 regression) and again on the D2 candidate `8fd20e5` (E.2). Accepted release: `v0.2.0`.

{{include docs/sprints/sprint-2/completion.md}}

## B.6 TDD red / green evidence (Sprint 2)

**F-08 grading (James, issue #71).** Red commit `000c970` (25 Nov 2026 16:48 Bangkok) adds `server/tests/grading.test.ts`
(TEST-U07, TEST-45..TEST-50) and `web/e2e/grading.spec.ts` with a throwing stub in `server/src/domain/grade.ts`, so
the file compiles and every new test fails for the right reason. Green commit `801fa7b` (17:14) implements the domain,
migration `20261125164000_grade`, service, route and UI. No existing test was changed.

| Run | Commit | Command | Passed | Failed | Skipped |
|---|---|---|---|---|---|
| Red, server | `000c970` | `npm test` (Vitest + Supertest) | 115 | **8** (all 8 new F-08 tests) | 0 |
| Green, server | `801fa7b` | `npm test` | 123 | 0 | 0 |
| Green, E2E | `801fa7b` | `npm run test:e2e` | 21 | 0 | 0 |

{{text docs/evidence/F-08/tdd-red.txt|39-47,60-104,221-222}}

{{text docs/evidence/F-08/tdd-green.txt|38-40,56-57}}

**F-06a revision request (Kan, issue #67).** Red `3c5512b` → green `f0725a1`, 23 Nov 2026.

| Run | Commit | Passed | Failed | Skipped |
|---|---|---|---|---|
| Red, server | `3c5512b` | 85 | **9** (new TEST-U04, TEST-28..TEST-31, TEST-36) | 0 |
| Green, server | `f0725a1` | 94 | 0 | 0 |

{{text docs/evidence/F-06/tdd-red-revision-request.txt|1-2}}

The same red → green pattern exists for every Sprint 2 implementation issue; files in `docs/evidence/`:
F-06b `d23d9f9` → `5d5ba5e` (`tdd-red-resubmission.txt`, 104 passed green), F-06c `b54d500` → `7ba2820`
(`tdd-red-history.txt`, 106 passed + E2E 19), F-07 `7c44c29` → `8c0f9cf` (9 failed / 106 passed → 115 passed + E2E 20).

## B.7 Program demonstration: F-06 revision request, resubmission and history

Tested version: `v0.2.0` (`4b4b7e0`), revision `cpms-00007-7sf`, 26 Nov 2026, live URL. New synthetic milestone
`v0.2.0 check 2026-11-26` in team Alpha; Sprint 1 data from 17 Nov already in the database.

| Step | Role | Action | Expected (AC) | Actual |
|---|---|---|---|---|
| 1 | s1 | open a Sprint 1 submission made before the release | shown as Version 1 with its feedback; migration kept old data (AC-35) | as expected (r05a, r05b) |
| 2 | sup1 | feedback on v1, then **Request revision** with reason and due date | status REVISION_REQUESTED, badge on the team list (AC-24) | as expected (r08a, r08b) |
| 3 | s2 (teammate) | **Resubmit** with new title | Version 2 created, v1 unchanged (AC-28) | as expected (r09a) |
| 4 | s2 | open **History** | v1 and v2 with feedback per version (AC-32) | as expected (r09b) |

{{figs docs/evidence/release-v0.2.0/r05a-sprint1-data-as-version-1.jpg|**r05a** · F-06 AC-35 · s1 · a submission saved on 17 Nov under v0.1.0 is read back after migration 6 as Version 1. || docs/evidence/release-v0.2.0/r08b-revision-requested.jpg|**r08b** · F-06 AC-24 · sup1 · revision requested with reason and due date; status REVISION_REQUESTED.}}

{{figs docs/evidence/release-v0.2.0/r09a-resubmitted-v2.jpg|**r09a** · F-06 AC-28 · s2 · resubmission saved as Version 2. || docs/evidence/release-v0.2.0/r09b-history-v1-v2.jpg|**r09b** · F-06 AC-32 · s2 · History lists v1 (with its feedback and the revision request) and v2.}}

Persistence: after log out and log in again as s1, the same versions [1, 2], feedback and grade are read back (r13,
B.8). Backend checks for this workflow are automated: TEST-31 (revision request by a student 403, other supervisor 404,
anonymous 401) and TEST-38 (history of another team 404), both passing on `8fd20e5`.

## B.8 Program demonstration: F-08 grading, rule rejection and backend 403

Same version, data and session as B.7.

| Step | Role | Action | Expected (AC) | Actual |
|---|---|---|---|---|
| 1 | sup1 | feedback on v2, **Grade** 90 | grade stored, "Grade 90 / 100" (AC-43) | as expected (r10) |
| 2 | sup1 | **Close milestone** (F-07) | Closed badge; no student form (AC-38, AC-39) | as expected (r11) |
| 3 | s1 | open the milestone | Closed, "This milestone is closed.", Grade 90 / 100, History v1 + v2 (AC-48) | as expected (r12a, r12b) |
| 4 | s1 | log out, log in, reload | `closedAt`, grade 90, versions [1, 2] read back from PostgreSQL | as expected (r13) |
| 5 | s1 | `PUT /api/submissions/:id/grade {"score":100}` from the browser console | **403 FORBIDDEN**, grade still 90 (AC-47) | as expected (r14) |

{{figs docs/evidence/release-v0.2.0/r10-graded-90.jpg|**r10** · F-08 AC-43 · sup1 · grade 90 saved on Version 2. || docs/evidence/release-v0.2.0/r12b-student-grade-history.jpg|**r12b** · F-08 AC-48 · s1 · student sees the grade and the version history on the closed milestone.}}

{{figs docs/evidence/release-v0.2.0/r13-persisted-after-relogin.jpg|**r13** · persistence · s1 after re-login: closed, grade 90, versions 1 and 2 are read back. || docs/evidence/release-v0.2.0/r14-student-grade-forbidden-403.jpg|**r14** · F-08 AC-47, NFR-02 · s1 calls the grade API directly: 403 `FORBIDDEN`; the stored grade stays 90.}}

**Meaningful rule rejection (F-08 × F-06).** A supervisor cannot grade while a revision is pending, cannot request a
revision after grading, and cannot grade without feedback. These are server rules (`canGrade`, check inside the
`Submission FOR UPDATE` transaction), not UI hiding:

{{code v0.3.0-rc.1:server/src/domain/grade.ts|33-42}}

The rejection is shown with the API responses in the test excerpt B.9 (409 `FEEDBACK_REQUIRED`, `REVISION_PENDING`,
`SUBMISSION_GRADED`). A UI rule rejection on the deployed candidate (empty milestone form → 400 field errors) is r14 in
E.4.

## B.9 Test excerpt 1: cross-feature rule (TEST-47)

**What it proves.** F-08 grading and F-06 revision requests block each other through one server rule, also under
concurrent requests: (a) no feedback → `409 FEEDBACK_REQUIRED`; (b) open revision request on an open milestone →
`409 REVISION_PENDING`; (c) graded → revision request `409 SUBMISSION_GRADED`; (d) a parallel grade and revision
request never both succeed; (e) a grade never lands on a version that a parallel resubmission replaces.
Setup: seed users (Sup1 supervises Alpha; S1, S2 are Alpha students), real PostgreSQL test database `cpms_test`,
requests through the Express app with real session cookies (Supertest).

{{code v0.3.0-rc.1:server/tests/grading.test.ts|13-37,190-246}}

**Execution result** on the D2 candidate (tag `v0.3.0-rc.1`, commit `8fd20e5`), from the full run in E.2:

{{text docs/evidence/release-v0.3.0-rc.1/regression-8fd20e5.txt|1,147-148,191-198,311-312}}

## B.10 Issue / PR chain 1 (Sprint 2): F-08 grading

| Step | ID | Branch | Author | Reviewer | Date (UTC) | Result |
|---|---|---|---|---|---|---|
| Contract issue | #66 S2-C3 | `docs/66-f08-contract` | James | – | 21 Nov | F-08 contract task |
| Contract PR | PR #78 | `docs/66-f08-contract` → `staging` | James | Kan | review 1: approve with changes (3 should-fix, 8 nits); round 2 approve on `4bbc960`; merged 23 Nov 13:40 | contract v0.1 on `staging` |
| Code issue | #71 S2-05 | `feature/71-grading` | James | – | 21 Nov | implementation task, `Refs #71` in every commit |
| TDD | `000c970` red → `801fa7b` green | `feature/71-grading` | James | – | 25 Nov 09:48 / 10:14 | 8 failed → 123 passed |
| Code PR | PR #92 | `feature/71-grading` → `staging` | James | Kan | review 1 **changes requested** 25 Nov 12:27 (stale page after 409, re-indent, duplicate mapping, ANSI codes, untested race); fixes `ef9abdc`; review 2 **approved** 15:41 on `a8af40d` (local merge with Lab 7 PR #93: no conflict, 131/131) | merged 25 Nov 15:52 by James, CI green |
| Sprint integration | PR #94 (#73) | `test/73-sprint-2-regression` → `staging` | Kan | James | 25 Nov 17:37 | TEST-51, TEST-E2E-06/07 on all Sprint 2 code: 132 + 24 passed |
| Release prep | PR #95 (#74) | `release/74-v0.2.0` → `staging` | Kan | James | 25 Nov 18:04 | version 0.2.0, notes, migration rehearsal |
| Release | PR #96 | `staging` → `main` | Kan | James | merged 25 Nov 18:32, merge commit `4b4b7e0` | CI run 45671569032 green |
| Tag + deploy | `v0.2.0` | `main` | Kan | – | 26 Nov | deploy run 45676139537, revision `cpms-00007-7sf`, post-deploy r01..r14 PASS |
| Candidate | `v0.3.0-rc.1` | `main` `8fd20e5` | – | – | 28 Nov | TEST-45..50, TEST-E2E-05 pass again (E.2); r09, r16 grade 403 on `cpms-00008-wlm` |

Review excerpts (verbatim from GitHub, PR #92):

> **Review 1 (Kan, changes requested):** "If the state changes in another tab, the forms show the error but the page
> doesn't refresh, so the supervisor keeps seeing a form that can never succeed … Suggested fix: in
> `GradeForm.handleSubmit` (and in `RevisionRequestForm`), call `onSaved()` / `onReload()` when
> `err instanceof ApiError && err.status === 409`."

> **Review 2 (Kan, approved):** "`GradeForm` and `RevisionRequestForm` now call `onSaved()` on any `409` … ✅ Added as
> TEST-47 (e) … I merged `origin/staging` (`69598c8`) into `ef9abdc` locally. Git merged it with no conflicts …
> `npm test` gives 14 files, 131/131 passed."

Screenshots of the chain on GitHub (taken 29 Nov 2026 by Kan; relative times such as "4 days ago" are GitHub's):

{{figs docs/evidence/github/g01-issue-71.jpg|**g01** · issue #71 S2-05: assignee James, labels `sprint-2`, Branch section (`feature/71-grading` from `staging`, `Refs #71` / `Closes #71`), board status Done, linked PR #92 and release `v0.2.0`. || docs/evidence/github/g02b-pr-92-merged.jpg|**g02b** · PR #92 `feature/71-grading` → `staging`: merged with the check passing; later referenced by release PR #96 (`v0.2.0`).}}

{{fig docs/evidence/github/g02a-pr-92-changes-requested.jpg|**g02a** · PR #92 review round 1 by Kan: "requested changes", checked against the F-08 contract (round 2 approved, quoted above).}}

## B.11 Accepted Sprint 2 release v0.2.0

The Sprint 2 release stays identifiable on `main`; the D2 candidate is a later tag, not a replacement.

{{include docs/evidence/release-v0.2.0/notes.md}}
