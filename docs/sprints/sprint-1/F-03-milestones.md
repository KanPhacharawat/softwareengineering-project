# F-03 Milestone creation: feature contract

Version history

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-11-05 | Contract written before implementation |
| 1.1 | 2026-11-25 | Lab 7 CR-01 (#82, #83): `MISSED` only after the 24 h grace window (BR-06 v2); `graceEndsAt` in milestone responses; `Late` badge in the list; AC-51 |
| Final | 2026-12-07 | Final status for release `v1.0.0` (FD-08 #130): AC results on the tag commit `8dbafcc`, see "Final status (v1.0.0)" at the end. No change since 1.1. |

Linked requirements: FR-05, FR-06, BR-02, BR-03, BR-04, BR-06 (v2, status only). Depends on: F-01, F-02.

## Behaviour and workflow

1. Supervisor opens `/teams/:teamId` of an assigned team and fills "New milestone": title, description, due date/time.
2. API checks role SUPERVISOR (else 403), team in scope (else 404), validates input and BR-04, stores the milestone.
3. The milestone appears in the team list for the supervisor and all team members, sorted by due date,
   each with a status: `OPEN` (no submission, before the grace end `dueAt + 24 h`; v1.0: "before due"), `SUBMITTED`, `FEEDBACK_GIVEN`, `MISSED` (no submission, at or after the grace end `dueAt + 24 h`; before that the milestone stays `OPEN`, BR-06 v2).
   *(v1.0: "`MISSED` (no submission, past due)".)*

Validation: title trimmed 3..120 chars; description optional, max 2000; `dueAt` ISO 8601 date-time and later than
server time now.

## UI

Team page shows member list and milestone table (title, due date in Bangkok time, status badge).
Supervisor sees a form under the table; field errors from the API show under each input; on success the form
clears and the list reloads. Empty state "No milestones yet".
A milestone whose submission is late (`lateAt` not null) shows a `Late` badge next to the status badge (students of the
team and the supervisor see the same).

## API

| Method and path | Request | Success | Errors |
|---|---|---|---|
| GET /api/teams/:teamId/milestones | none | 200 `{ "milestones": [ { "id", "title", "description", "dueAt", "graceEndsAt", "status", "lateAt" } ] }` (`graceEndsAt` = `dueAt + 24 h`; `lateAt` of the submission or `null`, v1.1) | 401, 404 |
| POST /api/teams/:teamId/milestones | `{ "title", "description"?, "dueAt" }` | 201 `{ "milestone": { ... } }` | 400 VALIDATION_ERROR, 401, 403 FORBIDDEN (student), 404 (team not assigned) |

## Data

Table `Milestone(id, teamId FK, title, description, dueAt timestamptz, createdById FK, createdAt)`, index on teamId.
Migration `init`.

## Acceptance criteria

| ID | Criterion |
|---|---|
| AC-06 | Given supervisor Sup1 assigned to Team Alpha, when Sup1 posts a valid milestone with a future due date, then 201 is returned, the milestone is stored, and a member of Team Alpha sees it in the milestone list with status OPEN. |
| AC-07 | Given a due date in the past, or a title shorter than 3 or longer than 120 characters, the request returns 400 `VALIDATION_ERROR` with the failing field in `fields`, and no milestone is stored. |
| AC-08 | Given Sup1 is not assigned to Team Gamma, a milestone post for Team Gamma returns 404 and nothing is stored. |
| AC-09 | Wrong-role operations are rejected with 403: a student posting a milestone (nothing stored), and a supervisor posting a submission (F-04). |
| AC-51 | *(Lab 7, v1.1)* Given an Alpha milestone with no submission and due `D`, the team list returns status `OPEN` with `graceEndsAt = D + 24 h` while `now < D + 24 h` (including exactly `now = D`), and `MISSED` when `now >= D + 24 h`. |

## Final status (v1.0.0)

Release `v1.0.0` = `main` `8dbafcc`, Cloud Run `cpms-00010-zxr`. Test run: `docs/evidence/release-v1.0.0/regression-8dbafcc.txt`
(155 / 155 server tests, 29 / 29 Playwright, 0 failed, 0 skipped). Full matrix: `docs/traceability.md` 4.0.

| AC | Verification on the final version | Result |
|---|---|---|
| AC-06 | TEST-07 on `8dbafcc` | PASS |
| AC-07 | TEST-08, TEST-U01 on `8dbafcc` | PASS |
| AC-08 | TEST-09 on `8dbafcc` | PASS |
| AC-09 | TEST-10, TEST-20 on `8dbafcc` | PASS |
| AC-51 | TEST-U08, TEST-54, TEST-E2E-08 on `8dbafcc` | PASS |

No change since 1.1.
