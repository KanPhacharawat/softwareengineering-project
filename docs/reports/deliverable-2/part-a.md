## A.1 Accepted Sprint 1 release and baseline

The accepted Sprint 1 slice is the release graded in Deliverable 1. It stays identifiable: the tag was never moved,
and every later release is a new tag on a later `main` commit.

| Item | Value |
|---|---|
| Sprint 1 release | tag `v0.1.0` → `main` `3da07d05e04ff1d2887d8f0ccd640c23f1d6a661` (release PR #21 `sprint-1` → `main`, merged 10 Nov 2026 by Kan) |
| Sprint 1 scope | F-00 setup, F-01 authentication, F-02 role and team authorization, F-03 milestones, F-04 team submission with deadline rule, F-05 feedback with lock (AC-00a..AC-22) |
| Verification at release | `npm test` 77 passed, Playwright 18 passed, 0 failed, 0 skipped; MC-00/MC-01 secret checks; API rule and access checks (issue #13, `docs/evidence/release-v0.1.0/`) |
| First cloud deployment | Lab 5 made the same product cloud-ready (one container, `/api/ready`, Docker, CI, deploy workflow): `main` `a11fdc0` (PR #40), revision `cpms-00006-xfg`. This is the version the partner team PMELS tested in the Lab 6 UAT (report 17 Nov 2026) |
| Critical domain journey (Sprint 1) | Supervisor creates a milestone for a supervised team → team student submits title + link → teammate sees the same submission → supervisor records feedback → submission is locked for the team (FR-04..FR-10, BR-05..BR-08); automated as TEST-E2E-01, access journey TEST-E2E-02 |

## A.2 Sprint 1 continuity on the candidate

**Claim.** The original Sprint 1 journey still works on the D2 candidate `v0.3.0-rc.1` (`8fd20e5`), both in the
automated suite on that commit and on the deployed revision `cpms-00008-wlm`.

**Automated.** The Sprint 1 test files (`auth`, `teams`, `authorization`, `milestones`, `submissions`, `feedback`,
`health`, `seed` and the Sprint 1 Playwright specs incl. TEST-E2E-01 and TEST-E2E-02) pass on the tag commit; full
output in E.2. Since `v0.1.0` the Sprint 1 tests were changed only in these ways (no assertion was weakened):

| Change | Why | Where |
|---|---|---|
| Fixtures create `createdById` and `SubmissionVersion` v1; `feedback.findUnique` → `findFirst` | New NOT NULL column (F-06 part 1) and version model (F-06): one feedback per version | `server/tests/feedback.test.ts`, `submissions.test.ts` (PRs #58, #79) |
| `closedAt: null` added to `canChangeSubmission` inputs | F-07 adds the closed check as first branch | `submissions.test.ts` (PR #89) |
| TEST-16 / TEST-U02 boundaries moved from `dueAt` to `dueAt + 24 h` | **Approved** baseline change Lab 7 CR-01 (BR-06 v2, AC-13 superseded by AC-49) | `submissions.test.ts` (PR #93, approved CR in PR #90) |
| `.first()` on texts that History now repeats | F-06 History shows earlier versions with the same title | `web/e2e/feedback.spec.ts`, `submissions.spec.ts` (PR #81) |
| New tests added: TEST-26 (original submitter), TEST-27 (teammate lock, Lab 6 UF-EX-01) | Lab 6 findings | PRs #58, #65 |

The Playwright change is small enough to show in full:

{{diff v0.1.0 v0.3.0-rc.1 -- web/e2e/feedback.spec.ts web/e2e/submissions.spec.ts}}

**Deployed.** Post-deploy checks on `cpms-00008-wlm`, 29 Nov 2026 12:44–12:52 (Bangkok), new synthetic milestone
`v0.3.0-rc.1 check 2026-11-29` in team Alpha. Accounts `sup1` (Supervisor of Alpha) and `s1` (Student, Alpha) from the
seed; passwords are not shown.

| Step | Role | Action | Expected | Actual | Evidence |
|---|---|---|---|---|---|
| 1 | sup1 | Create milestone (title, due 6 Dec 2026 23:59) | 201, status OPEN in the team list | OPEN | r05 |
| 2 | s1 | Submit title + link | SUBMITTED, Version 1, "Last updated by Student One" | as expected | r06 |
| 3 | sup1 | Record feedback | FEEDBACK_GIVEN, feedback card | as expected | r07 |
| 4 | s1 | Open the milestone | feedback visible, "Locked after feedback", no edit form | as expected (plus grade 85 from F-08) | r08 |
| 5 | s1 | Log out, log in, reload | data read back from PostgreSQL: FEEDBACK_GIVEN, Version 1, feedback, grade 85 | as expected | r15 |

{{figs docs/evidence/release-v0.3.0-rc.1/r05-milestone-created.jpg@0-1330|**r05** · F-03 AC-08 · sup1 creates the milestone; the team list shows it OPEN. v0.3.0-rc.1, cpms-00008-wlm. || docs/evidence/release-v0.3.0-rc.1/r06-submission-saved.jpg|**r06** · F-04 AC-14, AC-16 · s1 submits; card shows SUBMITTED, Version 1 and the submitter. Same version.}}

{{figs docs/evidence/release-v0.3.0-rc.1/r07-feedback-saved.jpg@0-800|**r07** · F-05 AC-17 · sup1 records feedback; status FEEDBACK_GIVEN. || docs/evidence/release-v0.3.0-rc.1/r08-student-sees-feedback-grade.jpg|**r08** · F-05 AC-18, AC-21 · s1 sees the feedback and "Locked after feedback"; no edit form (BR-07).}}

{{fig docs/evidence/release-v0.3.0-rc.1/r15-persisted-after-relogin.jpg|**r15** · persistence (NFR-05) · after log out / log in as s1 and a reload, the same submission, feedback and grade are read back from the database. v0.3.0-rc.1, cpms-00008-wlm, 29 Nov 2026.}}

## A.3 Change and defect register

The register below is the repository document, embedded unchanged. It covers every relevant finding since `v0.1.0`:
Lab 5 deployment changes (CH-01..CH-04), Lab 6 UAT findings by the partner team PMELS (UF-01..UF-03) and the
controlled defect exercise (UF-EX-01), the Sprint 2 regression and release review (D2-01, D2-02), Lab 7 CR-01 (L7-01)
and the Sprint 3 / release-candidate findings (D3-01..D3-10). Each row gives the source, affected requirement or
feature, the decision, status, the fix or change release and the re-test outcome.

{{include docs/change-register.md}}

## A.4 Status of Lab 5, Lab 6 and Lab 7 findings

| Lab | Findings | Decision | Status at the D2 checkpoint | Released in | Re-test |
|---|---|---|---|---|---|
| Lab 5 (cloud readiness, Docker, CI, GCP) | CH-01 one container, CH-02 `/api/ready`, CH-03 seed upsert + `SEED_PASSWORD`, CH-04 Console redeploy disclosure | Changes accepted; deploy only through `deploy.yml` | All Closed | `a11fdc0` (PR #40); kept in `v0.2.0`, `v0.3.0-rc.1` | Smoke `/api/health`, `/api/ready`, `/` PASS on every deploy, last run 46157822479 |
| Lab 6 (cross-team UAT by PMELS, 17 Nov) | UF-01, UF-02 (not defects, case text corrected), UF-03 (enhancement → F-06 part 1, AC-23) | Text fix #54 (PR #57); enhancement #55 (PR #58) | All Closed | PR #57 (docs), `v0.2.0` | TEST-26 pass; UAT text re-read |
| Lab 6 controlled defect exercise | UF-EX-01 Critical: teammate edits after feedback (injected on `lab6-exercise`) | Fix #61: lock for every team student | Closed | `lab6-exercise` fix PR #62; regression TEST-27 on `staging` (PR #65), in `v0.2.0` | PMELS retest round 2 PASS 21 Nov; TEST-27 pass on `8fd20e5` |
| Lab 7 (maintenance, CR-01) | L7-01 BR-06 v2 24 h grace window | Approved CR (PR #90), contract (PR #91), code (PR #93) | Closed | `v0.2.0` | TEST-U08, TEST-52..56, TEST-E2E-08 pass; live L7-DEP-01..07 PASS |
| Lab 7 readiness debt (#87) | D-1 UI repeats deadline check; D-2 fixed 24 h constant; D-3 UAT text; D-4 `npm audit` Prisma CLI; D-5 Console revisions; D-6 `lateAt` kept on extend | D-1 planned (`canEdit` from API), D-2 accepted, D-3 resolved, D-4 accepted until Prisma 7, D-5 not present, D-6 by design | D-1 Open (optional, 12 Dec, Kan), D-4 Accepted debt (review 12 Dec, James), others Closed | – | E2E must stay green after D-1 |

Open items carried into the remaining-work plan (C.9, E.6): **D3-01** login latency under load (measure 30 Nov),
**D3-06** smoke test skips login (30 Nov), **D3-07** debt D-1 / D-4, **D3-10** Vitest update (12 Dec).

## A.5 Approved baseline revisions and rationale

Every change to the approved baseline (SRS, contracts, test design) is recorded with its date, reason and the IDs it
touches. Contracts keep their own version tables (shown at the top of each contract in Parts B and C), so earlier
decisions are not rewritten.

| Revision | Rationale | Approval |
|---|---|---|
| F-06 part 1: keep the original submitter (`createdById`), FR-13, AC-23 | Lab 6 UAT finding UF-03 showed users expect the original author to stay visible | Issue #55, PR #58 reviewed by James |
| Sprint 2 contracts F-06 v0.2/v0.3, F-07 v0.1/v0.2, F-08 v0.1 | Contract before code for every Sprint 2 feature; v0.2 of F-07 after the PR #89 review moved a helper check to TEST-E2E-04 | PRs #76, #77, #78 (review rounds in B.1) |
| BR-06 v2: 24 h late grace window; AC-13 superseded by AC-49..AC-52 | Lab 7 maintenance change request CR-01; the course allowed it without TA approval (announced 24 Nov) | CR PR #90, contract PR #91, both reviewed by James |
| SRS 1.2: BR-07, BR-08, BR-10..BR-13 reworded to match the contracts | Keep one wording between SRS and contracts | PR #100 (#75) |
| Sprint 3 contracts F-09 v0.2, F-10 v0.2, F-11 v0.2; AC-53..AC-67 | Remaining baseline features specified before code; v0.2 after review (ID clash, journey IDs, Try again scope) | PRs #112, #113, #114 |
| SRS 1.3: decisions D-16..D-19; NFR-06 measured as p97.5 | `autocannon` reports p97.5, not p95; a stricter percentile keeps NFR-06 honest | PR #121 (#110) |

The full log of approved changes is in the traceability document (Part D, section "Approved changes").
