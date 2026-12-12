## A.1 Product completion table

Every baseline feature of the three sprints, including the approved changes (Lab 7 CR-01, FD-04 `canEdit`), is in the
final release `v1.0.0` (`8dbafcc`, revision `cpms-00010-zxr`). "Verified by" names the evidence on the final version:
automated tests in the regression run on the tag (D.2), the post-deploy checks r01..r16 on the live site (D.9) and the
independent Final UAT by the partner team PMELS (D.6).

| Feature | Sprint | Requirements | AC | Final status | Verified by (on `v1.0.0`) |
|---|---|---|---|---|---|
| F-00 Project setup | 1 | NFR-05, NFR-08 | TEST-00a/b | **Accepted** | regression, CI, Docker build |
| F-01 Authentication and session | 1 | FR-01..FR-03, NFR-01, NFR-02, NFR-04 | AC-01..AC-05, AC-22 | **Accepted** | TEST-01..06, TEST-E2E-02; r16 (401); UAT-06 |
| F-02 Role and team authorization | 1 | FR-04, BR-01..BR-03, NFR-03 | AC-10 (+ permission AC of every feature) | **Accepted** | TEST-11, TEST-12, authorization tests; r16; UAT-04 |
| F-03 Milestone creation | 1 (status v2 Lab 7) | FR-05, FR-06, BR-04 | AC-06..AC-09, AC-51 | **Accepted** | TEST-07..10, TEST-54; r05, r14; UAT-01/02 |
| F-04 Team submission | 1 (BR-06 v2 Lab 7, `canEdit` FD-04) | FR-07..FR-09, BR-05, BR-06, BR-09, NFR-09 | AC-11, AC-12, AC-14..AC-16, AC-49, AC-50, AC-52 | **Accepted** (AC-13 superseded by AC-49) | TEST-13..20, TEST-52..56, TEST-72; r06; video 1:35 |
| F-05 Supervisor feedback | 1 | FR-09, FR-10, BR-07, BR-08 | AC-17..AC-21 | **Accepted** | TEST-21..25, TEST-27, TEST-E2E-01; r07, r08; UAT-03 |
| F-06 Revision and history | 2 | FR-11..FR-13, BR-07, BR-08, BR-10, BR-11 | AC-23..AC-35 | **Accepted**; minor UI label defect D3-12 open | TEST-26, TEST-28..38, TEST-E2E-03/06; video 0:57 |
| F-07 Milestone management | 2 | FR-14, BR-13 | AC-36..AC-42 | **Accepted** | TEST-39..44, TEST-E2E-04/07 |
| F-08 Grading | 2 | FR-15, FR-16, BR-12 | AC-43..AC-48 | **Accepted** | TEST-45..50, TEST-E2E-05; r09; video 1:12 |
| F-09 Team progress board | 3 | FR-17, FR-19 | AC-53..AC-57 | **Accepted** | TEST-57..61, TEST-E2E-09; r10, r11; UAT-07 |
| F-10 Supervisor summary report | 3 | FR-18 | AC-58..AC-62 | **Accepted** | TEST-62..66, TEST-E2E-10; r12, r13; UAT-08 |
| F-11 Product hardening | 3 | NFR-06..NFR-08 | AC-63..AC-67 | **Accepted except AC-63**: AC-64..AC-67 PASS; **AC-63 / NFR-06 FAIL** (known limitation) | TEST-67..70, TEST-SEC-01, TEST-REG-01; TEST-NFR-06 (D.5) |
| R-01 Persistence and delivery | 1, Lab 5 | NFR-05, NFR-08 | RS-01 | **Accepted** | Cloud SQL, deploy pipeline, RS-01 restart (A.5) |

Requirement status on `v1.0.0` (full matrix in C.8): **FR-01..FR-19 all PASS**, **BR-01..BR-13 all PASS**,
**NFR-01..NFR-05 and NFR-07..NFR-09 PASS**, **NFR-06 FAIL** (5 of 7 endpoints over the 500 ms p97.5 target with
20 users; D3-01, D3-11, decision D-20). Acceptance criteria: 67 in total, **65 PASS**, 1 FAIL (AC-63), 1 superseded
(AC-13, replaced by AC-49 through the approved Lab 7 change).

How the product meets the Theme 6 brief: supervisors plan milestones only for the teams they supervise; students of
a team submit one shared submission per milestone (with a 24-hour late window); feedback locks the version; a revision
request opens a new version with its own due date; the supervisor grades; the team board and the supervisor report
summarise the same stored records. Each step below is shown on the deployed final version.

## A.2 Demonstration 1: cross-sprint journey (Sprint 1 → Sprint 2 → Sprint 3)

| Item | Value |
|---|---|
| Features / AC | F-03 AC-06, F-04 AC-11, F-05 AC-17/AC-18 (BR-07), F-06 AC-24/AC-28/AC-34, F-08 AC-43 (BR-12), F-09 AC-53/AC-54, F-10 AC-58 |
| Version | `v1.0.0` (`8dbafcc`), https://cpms-wpsgfzameq-as.a.run.app, revision `cpms-00010-zxr` |
| Roles | `sup1@cpms.test` (Supervisor One, supervises Alpha and Beta); `s1@cpms.test` (Student One, team Alpha) |
| Starting condition | Seeded synthetic accounts; earlier synthetic milestones in Alpha. Post-deploy run 5 Dec (milestone `v1.0.0 check 2026-12-05`); video run 12 Dec (milestone `Final demo milestone`) |

| Step | Role | Action | Expected | Actual |
|---|---|---|---|---|
| 1 | sup1 | Team Alpha → create milestone (title, future due date) | 201, milestone listed with status OPEN | PASS (r05) |
| 2 | s1 | Open the milestone → submit title + deliverable link | Submission saved as Version 1, status SUBMITTED | PASS (r06) |
| 3 | sup1 | Record feedback on Version 1 | Feedback saved, status FEEDBACK_GIVEN, no submission form for the supervisor | PASS (r07) |
| 4 | s1 | Reload the milestone | Feedback visible, "Locked after feedback", no edit form (BR-07); direct `PUT /submission` → 409 `SUBMISSION_LOCKED` | PASS (r08a, r08b) |
| 5 | sup1 | Request revision with reason and revision due date | Revision requested, shown in History | PASS (video 0:57, v03) |
| 6 | s1 | Resubmit | Version 2 created; History keeps Version 1 with its feedback (BR-10) | PASS (video 1:05, v04) |
| 7 | sup1 | Feedback on Version 2, then grade | Grade stored only after feedback on the current version (BR-12) | PASS (r09: 92 / 100; video: 88 / 100, v05) |
| 8 | s1, sup1 | Team Alpha → Progress board; sup1 → Reports | Board columns and summary include the new milestone; report row for Alpha equals the board | PASS (r10, r11, r12) |

{{figs docs/evidence/release-v1.0.0/r05-milestone-created.jpg|**r05** · step 1, sup1 creates the milestone on the deployed `v1.0.0`; status OPEN. || docs/evidence/release-v1.0.0/r06-submission-saved.jpg|**r06** · step 2, s1 submits; Version 1, status SUBMITTED.}}

{{figs docs/evidence/release-v1.0.0/r07-feedback-saved.jpg|**r07** · step 3, sup1 records feedback; FEEDBACK_GIVEN. || docs/evidence/release-v1.0.0/r08a-student-locked.jpg|**r08a** · step 4, s1 sees the feedback and "Locked after feedback" (BR-07).}}

{{figs docs/evidence/final/video/v03-revision-requested.jpg|**v03** · step 5 (video 1:01), sup1 requests a revision with a reason and a revision due date (F-06, BR-10). || docs/evidence/final/video/v04-resubmitted-history.jpg|**v04** · step 6 (video 1:09), s1 has resubmitted; History keeps Version 1, its feedback and the revision request.}}

{{figs docs/evidence/final/video/v05-feedback-v2-grade.jpg|**v05** · step 7 (video 1:18), feedback on Version 2 and grade 88 / 100 (BR-12). || docs/evidence/release-v1.0.0/r09-graded.jpg|**r09** · step 7 in the post-deploy run, grade 92 / 100 on `v1.0.0`.}}

## A.3 Demonstration 2: progress board and supervisor report (Sprint 3)

| Item | Value |
|---|---|
| Features / AC | F-09 AC-53..AC-56, F-10 AC-58, AC-59, AC-61 |
| Role / start | s1 and sup1 after the journey in A.2 (post-deploy run, 5 Dec 2026) |
| Expected | The board is the same for the team's students and its supervisor; the report's Alpha row equals the board summary (10 milestones, 7 submitted, 1 late, 3 missing, graded 3 / 10, average 89 = (90 + 85 + 92) / 3) |
| Actual | PASS: r10 (student), r11 (supervisor, same data), r12 (report row matches) |

{{figs docs/evidence/release-v1.0.0/r10-board-student.jpg|**r10** · F-09 board as s1: five status columns and the summary (graded 3 / 10, average 89). || docs/evidence/release-v1.0.0/r11-board-supervisor.jpg|**r11** · the same board as sup1 shows the same data (AC-56).}}

{{fig docs/evidence/release-v1.0.0/r12-report-supervisor.jpg|**r12** · F-10 supervisor report: the Alpha row matches the board above (one shared calculation, `toBoardCard`).}}

## A.4 Demonstration 3: business rules and rejected operations

| Case | Rule / AC | Role | Steps | Expected | Actual |
|---|---|---|---|---|---|
| Late submission inside the grace window | BR-06 v2 (Lab 7 CR-01), AC-49, AC-50 | s1 | Milestone `Grace window demo` due a few minutes earlier; s1 submits | Accepted, marked "Submitted late at …" (`lateAt` set once) | PASS (video 1:35, v06) |
| Submission after the grace window | BR-06 v2, AC-50, AC-51 | s1 | Milestone `Milestone test` due 16 Nov (status MISSED); page shows "Submission closed: deadline passed"; the same request is sent to the API with s1's session | **422 `DEADLINE_PASSED`**, nothing stored | PASS (video 1:44, v07) |
| Edit after feedback | BR-07, AC-18 | s1 | `PUT /api/milestones/:id/submission` after feedback | **409 `SUBMISSION_LOCKED`** | PASS (r08) |
| Invalid milestone form | BR-04, NFR-07, AC-07, AC-64 | sup1 | Submit the milestone form empty | Field errors under Title and Due date, `aria-invalid`, nothing stored | PASS (r14) |
| Grade without feedback / during an open revision | BR-12, AC-45 | sup1 | API grade before feedback, and while a revision request is open | 409 `FEEDBACK_REQUIRED` / `REVISION_PENDING` | PASS (TEST-47, excerpt in D.3) |

{{figs docs/evidence/final/video/v06-br06-late-in-grace.jpg|**v06** · BR-06 v2: submission after the due time but inside 24 h is accepted and marked late (video 1:43). || docs/evidence/final/video/v07-rule-rejection-422.jpg|**v07** · after the grace window the server rejects the submission with `422 DEADLINE_PASSED`; the panel shows the real response to s1's request (video 1:50).}}

{{figs docs/evidence/release-v1.0.0/r08b-student-sees-feedback-grade.jpg|**r08b** · after feedback the student has no edit form; the API answers 409 `SUBMISSION_LOCKED`. || docs/evidence/release-v1.0.0/r14-field-error.jpg|**r14** · F-11 field errors on the empty milestone form (BR-04, NFR-07).}}

## A.5 Demonstration 4: persisted data, restart and recovery

| Check | Steps | Expected | Actual |
|---|---|---|---|
| Retrieval after re-login (r15) | s1 logs out, logs in again, reloads the milestone | Status FEEDBACK_GIVEN, Version 1, feedback and grade 92 still shown | PASS (5 Dec) |
| Retrieval after re-login (video) | s1 logs out and in, opens `Final demo milestone` | Versions 1 and 2, both feedbacks and grade 88 still shown | PASS (video 2:03, v09) |
| Restart / new revision (RS-01) | Record noted, `gcloud run services update cpms --update-labels …` creates revision `cpms-00010-zxr`, then reload and log in again | Same record from Cloud SQL; session kept (sessions stored in PostgreSQL) | PASS (D.9) |
| Recovery from expected failures | Network / 5xx error on any page → error state with **Try again**; 4xx → message without retry; unexpected error → fixed 500 body without stack | as stated | PASS (TEST-67..70, AC-64, AC-65) |

{{figs docs/evidence/release-v1.0.0/r15-persisted-after-relogin.jpg|**r15** · after log out / log in the stored submission, feedback and grade are retrieved from the database. || docs/evidence/final/video/v09-persisted-after-relogin.jpg|**v09** · video 2:13: after re-login both versions and their feedback are still there.}}

{{figs docs/evidence/release-v1.0.0/rs01-a-before-restart.jpg|**RS-01 a** · record before the restart. || docs/evidence/release-v1.0.0/rs01-c-after-restart-relogin.jpg|**RS-01 c** · after the new revision `cpms-00010-zxr` and a new login, the same record is shown.}}

## A.6 Access restrictions: authentication, role and ownership on the backend

All protected routes check the session first (`requireAuth`), then the role (`requireRole`), then the team scope in the
service (a record outside the user's teams answers **404**, so existence is not leaked; NFR-03). The checks below were
sent to the live API with the student's own session (r16, 5 Dec 2026) and again in the video (12 Dec 2026). They cover
the endpoints added after Sprint 1.

| Request (as) | Endpoint (sprint) | Expected | Actual |
|---|---|---|---|
| s1 | `GET /api/reports/supervisor-summary` (S3, F-10) | 403 `FORBIDDEN` | 403 (r16, v08) |
| s1 | `GET /api/teams/<Beta or Gamma>/board` (S3, F-09) | 404 `NOT_FOUND` | 404 (r16, v08) |
| s1 | `GET /api/teams/<Beta>/milestones` (S1) | 404 | 404 (r16) |
| s1 | `GET /api/teams/<Alpha>/board` (own team) | 200 | 200 (r16) |
| s1 | `PUT /submissions/:id/grade` (S2, F-08), `POST …/feedback` (S1), `POST …/revision-request` (S2, F-06), `PATCH /milestones/:id` (S2, F-07), `POST /milestones/:id/close` (S2, F-07), `POST /teams/:id/milestones` (S1) | 403 each | 403 each (r16) |
| anonymous | `/api/auth/me`, `/api/teams`, milestone, board, report, history | 401 each | 401 each (r16) |
| s1 in the UI | open `/reports` | "You do not have permission to do this" | PASS (r13) |
| automated | every role / scope combination per endpoint | as contracts | TEST-04, TEST-18, TEST-31, TEST-38, TEST-43, TEST-49, TEST-60, TEST-65 PASS (D.2; TEST-60 excerpt in D.3) |

{{figs docs/evidence/release-v1.0.0/r13-report-student-forbidden.jpg|**r13** · s1 opens the supervisor report: forbidden state (F-10, AC-61). || docs/evidence/final/video/v08-student-403-404.jpg|**v08** · video 1:52: the real API responses to s1's session, 403 for the report and 404 for another team's board.}}

{{fig docs/evidence/release-v1.0.0/r16-forbidden-api.jpg|**r16** · backend checks as s1 and anonymous on the live `v1.0.0`: 403 / 404 / 401 as in the table; the UI hiding a control is not relied on.}}
