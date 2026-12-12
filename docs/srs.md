# Software Requirements Specification (SRS)

Product: Course Project Management System (CPMS)
Theme: 6, Course Project Management System
Version: 2.0, 2026-12-07 (final baseline for release `v1.0.0`, FD-08 #130: final status section 9, decisions D-20 and D-21; no requirement added, removed or reworded). Version 1.3, 2026-11-29 (D2 baseline, S3-05 #110: Sprint 3 decisions D-16 to D-19, NFR-06 verification rule). Version 1.2, 2026-11-26 (Sprint 2 baseline revision, S2-09 #75). Version 1.1, 2026-11-25 (Lab 7 CR-01: BR-06 grace window). Baseline 1.0, 2026-11-05

| Version | Date | Change | Reason |
|---|---|---|---|
| 1.0 | 2026-11-05 | Initial baseline for Deliverable 1 | Project launch |
| 1.1 | 2026-11-25 | BR-06 v2: 24-hour late submission grace window, late time stored (D-10) | Lab 7 CR-01 (#82, #83), approved by the team in PR #90 |
| 1.2 | 2026-11-26 | Sprint 2 baseline revision: BR-07, BR-08, BR-10, BR-11, BR-12, BR-13 reworded to the contracts; decisions D-11 to D-15 | F-06/F-07/F-08 contract decisions (#63, #64, #66), released in v0.2.0 (S2-09 #75) |
| 1.3 | 2026-11-29 | Sprint 3 baseline revision: decisions D-16 to D-19 (board, report, failure handling, NFR-06 measurement); FR-17 to FR-19 and NFR-06 to NFR-08 wording unchanged | F-09/F-10/F-11 contracts (#103, #104, #105), in release candidate v0.3.0-rc.1 (S3-05 #110) |
| 2.0 | 2026-12-07 | Final baseline: every FR, BR and NFR kept with its ID and wording; section 9 gives the final status on `v1.0.0`; D-20 (NFR-06 not met, kept as a known limitation, target unchanged) and D-21 (server-computed `canEdit`) | Final Delivery (FD-06 #128, FD-04 #126, FD-08 #130) |

## 1. Stakeholder problem and context

A university course runs a supervised team project. Each student team (two to four students) is assigned one
supervisor (a lecturer or TA). During the semester the supervisor sets milestones (for example "Requirements
draft", "Sprint 1 demo"), the team submits its work for each milestone as a title, a short description and a link
(repository, document or video), and the supervisor gives written feedback.

Today this is done over chat and email. Submissions are scattered, it is unclear which version the supervisor
reviewed, late submissions are argued about afterwards, and students can accidentally see other teams' work.

CPMS gives each team and its supervisor one place for milestones, submissions and feedback, with deadlines
enforced by the server and strict per-team privacy.

Chosen context: one course offering (CPE 334, Semester 1/2026). Teams, memberships and supervisor
assignments are prepared by course staff before the semester and loaded as seed data.

## 2. Actors and responsibilities

| Actor | Responsibilities | Access scope |
|---|---|---|
| Student | Member of exactly one team. Views the team's milestones, submits and edits the team's work before the deadline, reads the supervisor's feedback and grades, resubmits after a revision request (Sprint 2), views the team's progress board and summary (Sprint 3). | Own team only |
| Supervisor | Assigned to one or more teams. Creates milestones for assigned teams, reviews submissions, records feedback, requests revisions, closes milestones and grades (Sprint 2), views the progress board of each assigned team and the summary report (Sprint 3). | Assigned teams only |
| Course staff (offline) | Prepares accounts, teams, membership and supervisor assignment as seed data. Not a system user in this product. | n/a |

## 3. Scope

In scope (whole product):

- Login, logout and current-user identity for seeded Student and Supervisor accounts.
- Supervisor-created milestones with due dates for assigned teams.
- One team submission per milestone (title, description, link), editable until the deadline.
- Written supervisor feedback linked to a specific submission.
- Revision requests, resubmission and revision history (Sprint 2).
- Milestone editing and closing (Sprint 2).
- Grading of submissions (Sprint 2).
- Team progress board and supervisor summary report (Sprint 3).

Explicit exclusions:

- Self-registration, password recovery, email verification, account administration.
- Creating or editing teams, memberships or supervisor assignments in the UI (seed data only).
- A separate Instructor/Admin role.
- File upload; work is submitted as a link.
- Email, chat or push notifications; external integrations (LMS, GitHub API).
- Multiple courses or semesters in one deployment.
- Multiple roles per account.

## 4. Functional requirements

| ID | Requirement | Sprint |
|---|---|---|
| FR-01 | A user can log in with email and password and receives an authenticated session. | 1 |
| FR-02 | A logged-in user can log out; the session is invalidated on the server. | 1 |
| FR-03 | A logged-in user can retrieve their identity (id, name, email, role). | 1 |
| FR-04 | A user can list the teams visible to them (Student: own team; Supervisor: assigned teams) with members. | 1 |
| FR-05 | A supervisor can create a milestone (title, optional description, due date/time) for an assigned team. | 1 |
| FR-06 | A user can list a visible team's milestones with each milestone's submission status. | 1 |
| FR-07 | A student can submit the team's work for a milestone with title, description and link. | 1 |
| FR-08 | A student can edit the team's submission (title, description, link). | 1 |
| FR-09 | Team members and the assigned supervisor can view a milestone with its submission and feedback. | 1 |
| FR-10 | A supervisor can record written feedback on a submission of an assigned team. | 1 |
| FR-11 | A supervisor can request a revision of a submission that has feedback, with a reason and a revision due date. | 2 |
| FR-12 | A student can resubmit after a revision request; the resubmission becomes a new version. | 2 |
| FR-13 | Team members and the supervisor can view the revision history: every version with its feedback. | 2 |
| FR-14 | A supervisor can edit a milestone's title, description and due date, or close it. | 2 |
| FR-15 | A supervisor can record a grade for a submission. | 2 |
| FR-16 | Team members can view the grade of their submissions. | 2 |
| FR-17 | Team members and the supervisor can view a progress board of the team's milestones by status. | 3 |
| FR-18 | A supervisor can view a summary report across assigned teams (submitted, late/missing, feedback pending, grades). | 3 |
| FR-19 | A student can view a progress summary of the own team. | 3 |

## 5. Business rules

| ID | Rule | Sprint |
|---|---|---|
| BR-01 | A student can read and change only data of the team they belong to. Other teams' data is never returned. | 1 |
| BR-02 | A supervisor can read and act only on teams assigned to them. | 1 |
| BR-03 | Only supervisors create milestones and record feedback; students cannot. Only students create or edit submissions; supervisors cannot. | 1 |
| BR-04 | A milestone needs a title of 3 to 120 characters and a due date/time in the future at the moment of creation. Description is at most 2000 characters. | 1 |
| BR-05 | A team has at most one submission per milestone. A second submit attempt is rejected; changes go through edit. | 1 |
| BR-06 | **v2 (Lab 7 CR-01):** The first version of a submission can be created or edited until 24 hours after the milestone due date/time (exclusive), judged by server time. A save at or after the due date/time marks the submission late: its late time (`lateAt`) is set once and never cleared. Resubmissions (BR-11) have no grace period. *(v1, Sprint 1: "only before the milestone due date/time".)* | 1 (v2 in Lab 7) |
| BR-07 | **v2 (Sprint 2):** Once feedback is recorded on the current version of a submission, that version is locked and cannot be edited. A revision request lets the team add a new version (BR-10); locked versions never change. *(v1, Sprint 1: "the submission is locked and cannot be edited (until a revision request in Sprint 2)".)* | 1 (v2 in 2) |
| BR-08 | Feedback is 1 to 2000 characters, is recorded once per submission version, and stays linked to that version. *(Sprint 1 had one version per submission, so "once per version" meant once per submission; Sprint 2 stores the link as `Feedback.versionId`.)* | 1 (per version in 2) |
| BR-09 | A submission needs a title of 3 to 120 characters, a description of at most 2000 characters and a link that is an absolute http or https URL of at most 500 characters. | 1 |
| BR-10 | A revision request needs feedback on the current version, a reason (1 to 1000 characters) and a revision due date in the future; at most one request per version. Resubmission creates a new version; earlier versions and their feedback are kept unchanged. | 2 |
| BR-11 | After a revision request, one resubmission is accepted only before the revision due date. For version 2 and later the revision due date replaces the milestone due date as the edit deadline, even when the milestone due date has passed; there is no grace period (BR-06 applies to version 1 only). A request whose due date passes unanswered expires. | 2 |
| BR-12 | A grade is an integer 0 to 100, can be recorded only on a submission whose current version has feedback, and only by the assigned supervisor. No grade while a revision request is open; no revision request after a grade exists. The supervisor may change the grade. | 2 |
| BR-13 | A closed milestone accepts no new submissions, edits or resubmissions, and no revision request or milestone edit. Close is final (no reopen). Feedback and grading are still allowed after close. A due date can only be changed to a future date. | 2 |

## 6. Non-functional requirements

| ID | Requirement and measurable target | Verification | Sprint |
|---|---|---|---|
| NFR-01 | Passwords are stored only as bcrypt hashes with cost factor at least 10; no plaintext password is stored or returned by any endpoint. | DB integration test reads stored hash; API test checks responses | 1 |
| NFR-02 | Every protected endpoint rejects an unauthenticated request with 401 and returns no private data. | API tests on each protected route | 1 |
| NFR-03 | Authorization is enforced on the backend: a forbidden role operation returns 403; a resource of another team returns 404 without its data. | API tests for each role/ownership restriction | 1 |
| NFR-04 | Sessions use an httpOnly, SameSite=Lax cookie (Secure in production), expire after 8 hours of inactivity, and are destroyed on logout so the old cookie is rejected. | API test reuses cookie after logout; config review | 1 |
| NFR-05 | All domain data is stored in PostgreSQL through versioned migrations and survives an application restart or redeployment. | Integration tests on real DB; restart check in Lab 5 | 1 (design), 2 (Lab 5 deploy check) |
| NFR-06 | With 20 concurrent users on the seed dataset, 95% of API requests complete in under 500 ms on the deployed instance. | Load test script (autocannon, `npm run load-test`) against the deployment; autocannon reports p97.5, so the pass rule is p97.5 < 500 ms per endpoint with 0 non-2xx (stricter than p95, D-18) | 3 |
| NFR-07 | Every data screen shows explicit loading, empty and error states, and form errors appear next to the field. | E2E checks (TEST-67, TEST-68, TEST-70) + screen inventory + UAT checklist | 1 (core screens), 3 (all) |
| NFR-08 | All configuration (database URL, session secret, port) comes from environment variables; no secret is committed to Git or shipped to the browser. | Repo secret scan (CI gitleaks step since F-11, manual MC-01 at release) + review checklist; Docker run in Lab 5 | 1 (CI gate in 3) |
| NFR-09 | Concurrent submit requests for the same team and milestone never store more than one submission (database unique constraint). | Integration test with parallel requests | 1 |

## 7. Assumptions

| ID | Assumption |
|---|---|
| AS-01 | Each student belongs to exactly one team in this course; each team has exactly one supervisor. |
| AS-02 | All times are stored in UTC; the UI shows them in Asia/Bangkok time. |
| AS-03 | Any member of a team may submit or edit the team's submission; the system records who did it last and, since v0.2.0, who submitted first (D-14). |
| AS-04 | Seeded demo accounts with synthetic data are sufficient for all assessments. |

## 8. Decisions, questions and resolutions

| ID | Question | Decision | Date |
|---|---|---|---|
| D-01 | Which Sprint 1 slice? A proposal approve/reject flow was considered. | Follow the theme's Sprint 1 example: milestone, submission, feedback. An alternative would need TA approval. | 2026-11-05 |
| D-02 | Deadline rule or revision rule for Sprint 1? | Deadline rule: submit/edit only before the due date; feedback locks the submission. Revision flow moves to Sprint 2. | 2026-11-05 |
| D-03 | How are teams and supervisor assignments created? | Seed data only; team management UI is excluded. | 2026-11-05 |
| D-04 | Is an Instructor role needed? | No. Student and Supervisor only, to keep scope feasible alongside Labs 5 to 7. | 2026-11-05 |
| D-05 | What does a student see for another team's resource? | 404 Not Found, so the existence of other teams' data is not revealed. A wrong-role operation returns 403. | 2026-11-05 |
| D-06 | Session or token? | Server-side session stored in PostgreSQL with an httpOnly cookie, so logout truly revokes access. | 2026-11-05 |
| D-07 | What does the submission contain? | Title, description and link. File upload is excluded. | 2026-11-05 |
| D-08 | Can a supervisor see feedback/grades of other teams? | No; only assigned teams (BR-02). Students see feedback and grades of their own team only. | 2026-11-05 |
| D-09 | Where does Sprint 1 start? | From an empty repository: F-00 Project setup is the first Sprint 1 feature, then F-01 to F-05. | 2026-11-05 |
| D-10 | How are late submissions handled? (Lab 7) | 24-hour grace window after the due date for the first version; late saves are accepted and stored with `lateAt`; a milestone with no submission becomes `MISSED` only after the grace window. Replaces the strict deadline of D-02 for version 1. | 2026-11-25 |
| D-11 | Is a grade per version or per submission? (F-08) | One grade per submission. It stores the version number that was graded. The supervisor can change it; no grade history. | 2026-11-23 |
| D-12 | Can a closed milestone be reopened? (F-07) | No. Close is final in Sprint 2; there is no reopen or delete endpoint. Feedback and grading still work so the supervisor can finish marking. | 2026-11-22 |
| D-13 | How does a revision request show in the milestone status? (F-06) | New status `REVISION_REQUESTED`. After the resubmission the status is `SUBMITTED` again; after an expired request it returns to `FEEDBACK_GIVEN`. Closed is a separate flag, not a status. | 2026-11-21 |
| D-14 | Who is "the submitter" when a teammate edits? (#55, Lab 6 UAT UF-03) | `createdBy` = original submitter, never changes. `submittedBy` = last saved by (AC-16 unchanged). Each resubmitted version stores its own submitter. | 2026-11-19 |
| D-15 | How many revision rounds? (F-06) | Not limited: each version can get one feedback and one revision request, until the submission is graded or the milestone is closed. | 2026-11-21 |
| D-16 | What does the progress board show, and to whom? (F-09, FR-17, FR-19) | Read-only view of the team's milestones in five fixed status columns (`OPEN`, `SUBMITTED`, `REVISION_REQUESTED`, `FEEDBACK_GIVEN`, `MISSED`) from the existing status rule, plus a summary (counts, closed, graded, average score to 1 decimal). Closed is a badge, not a column. Team students and the assigned supervisor see the same board; anyone else gets 404. No new table. | 2026-11-27 |
| D-17 | Who sees the summary report, and how is the average computed? (F-10, FR-18) | Supervisor only: a student gets 403, a supervisor sees only assigned teams. One row per team (submitted, late, missing, feedback pending, revision requested, closed, graded, average) and an overall row whose average is weighted over all graded milestones, not an average of team averages. Read-only. | 2026-11-27 |
| D-18 | How is NFR-06 measured? (F-11) | `npm run load-test` (autocannon, 20 connections) on the deployed candidate, GET endpoints and login only, no domain data written. Pass = p97.5 < 500 ms, 0 non-2xx, 0 errors per endpoint. A failing result is recorded as a defect, not re-defined; bcrypt cost is not lowered below NFR-01 to pass. | 2026-11-27 |
| D-19 | What does the user see on a failure? (F-11, NFR-07) | Unexpected errors return a fixed generic 500 body with no stack or internal message. A failed data screen shows **Try again** only for a network error or a 5xx; 403 and 404 keep their message without retry. Server field errors appear under the input and are linked with `aria-describedby`. | 2026-11-27 |
| D-20 | NFR-06 still fails on the final release (FD-06 #128). Lower the target, change the test, or keep it as a known limitation? | Keep NFR-06 and TEST-NFR-06 unchanged and report **FAIL** honestly: after the #124 fix (native bcrypt cost 10, DB pools 7 + 3, Cloud Run 4 vCPU / max 2 instances) all errors are gone but 5 of 7 endpoints still miss 500 ms. Recorded as defects D3-01 and D3-11; next step a larger Cloud SQL tier. Does not block the release. | 2026-12-05 |
| D-21 | Who decides whether the student sees the submission form? (Lab 7 debt D-1, FD-04 #126) | The server. `GET /api/milestones/:milestoneId` returns `canEdit`, computed with the same `canChangeSubmission` rule as `POST`/`PUT` (closed, deadline with grace, feedback lock) and `false` for supervisors; the UI no longer repeats the deadline comparison. | 2026-12-04 |

## 9. Final status at release `v1.0.0`

Release `v1.0.0` = tag on `main` `8dbafcc`, deployed as Cloud Run revision `cpms-00010-zxr` (5 Dec 2026). Per-requirement
results with test names and commits are in [traceability.md](traceability.md) 4.0; defects and debt in
[change-register.md](change-register.md).

| Group | Count | Final result on `v1.0.0` |
|---|---|---|
| Functional requirements FR-01..FR-19 | 19 | 19 PASS |
| Business rules BR-01..BR-13 (BR-06 v2) | 13 | 13 PASS |
| Non-functional NFR-01..NFR-05, NFR-07..NFR-09 | 8 | 8 PASS (NFR-04 Secure flag in production by configuration review) |
| NFR-06 performance | 1 | **FAIL**: login p97.5 745 ms; milestones list 2253, milestone detail 1484, board 1995, supervisor summary 1746 ms against the 500 ms target; `/api/auth/me` 80 ms and `/api/teams` 492 ms pass (D-20, D3-01, D3-11) |

No requirement was removed or moved out of scope. Approved requirement changes: BR-06 v2 grace window (Lab 7 CR-01, SRS 1.1) and the Sprint 2 rewording of BR-07, BR-08, BR-10..BR-13 to their contracts (SRS 1.2). Rows with a version (BR-06 v2, BR-07 v2) keep the earlier wording in italics.
