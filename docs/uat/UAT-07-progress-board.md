# UAT-07: Team Progress Board (F-09, Sprint 3)

## 1. Case Metadata
* **Case ID**: `UAT-07`
* **Category**: Sprint 3 feature (normal journey + scoping)
* **Requirements Traceability**: `FR-17`, `FR-19`, `BR-01`, `BR-02`, `NFR-02`, `NFR-03`
* **Acceptance Criteria**: `AC-53`, `AC-54`, `AC-55`, `AC-56`, `AC-57`
* **Execution Order**: **Independent** (best run after `UAT-01` so Team Alpha has at least one graded milestone)

---

## 2. Purpose
Verify the Team Progress Board (`F-09`):
1. Team students (`S1`) and the assigned supervisor (`Sup1`) see the same read-only board for Team Alpha with 5 status columns (`OPEN`, `SUBMITTED`, `REVISION_REQUESTED`, `FEEDBACK_GIVEN`, `MISSED`).
2. Progress summary counts (`total`, per-status counts, `closed`, `graded`) and `averageScore` match the team's actual milestones and grades.
3. Cross-team access is refused (`404`, zero data leaked) for both another team's student (`S3`) and an unassigned supervisor (`Sup2`).

---

## 3. Roles & Test Accounts
* **Student (Team Alpha)**: `s1@cpms.test`
* **Supervisor (Team Alpha & Beta)**: `sup1@cpms.test`
* **Out-of-scope Student (Team Beta)**: `s3@cpms.test`
* **Unassigned Supervisor (Team Gamma)**: `sup2@cpms.test`

---

## 4. Preconditions
1. Team Alpha (`00000000-0000-4000-8000-0000000000a1`) has milestones in multiple states, including at least one graded milestone (e.g., from `UAT-01` or existing seeded/UAT data).

---

## 5. Numbered User Actions

### Part 1: Student views own Team Board
1. Log in as `s1@cpms.test`.
2. Open **Team Alpha** (`/teams/00000000-0000-4000-8000-0000000000a1`) and click **Progress board** (navigates to `/teams/00000000-0000-4000-8000-0000000000a1/board`).
3. Verify the 5 status columns (`Open`, `Submitted`, `Revision requested`, `Feedback given`, `Missed`) and the summary strip (total milestones, closed count, graded count, average score).
4. Compare the cards and summary numbers against Team Alpha's milestones list and graded scores.
5. Click any milestone card on the board and confirm it navigates to `/milestones/<id>`.
6. Log out.

### Part 2: Assigned Supervisor views the same Board
7. Log in as `sup1@cpms.test` and open `/teams/00000000-0000-4000-8000-0000000000a1/board`.
8. Confirm the columns, cards, counts, and average score match what `s1@cpms.test` saw in Step 3.
9. Log out.

### Part 3: Cross-team Board Isolation (UI + API)
10. Log in as `s3@cpms.test` (Team Beta) and visit `/teams/00000000-0000-4000-8000-0000000000a1/board`.
11. In DevTools Console, run: `await api('GET', '/api/teams/00000000-0000-4000-8000-0000000000a1/board')`.
12. Log out.
13. Log in as `sup2@cpms.test` (Team Gamma) and run in DevTools Console: `await api('GET', '/api/teams/00000000-0000-4000-8000-0000000000a1/board')`.

---

## 6. Specific Expected Results
* **Step 3–4**: All 5 status columns render; card badges (`Closed`, `Late`, version, score) and summary counts/average score match Team Alpha's real data.
* **Step 5**: Clicking a card opens that milestone's detail page.
* **Step 8**: Supervisor sees the exact same board and summary values as the team student.
* **Step 10–11 & 13**: UI shows `"Not found or you do not have access"` (without a **Try again** button); API returns **`404 NOT_FOUND`** with no Team Alpha data.

---

## 7. Evidence to Capture
* **Screenshot E-B07a**: Team Alpha Progress Board as `s1@cpms.test` showing 5 columns and summary counts/average score.
* **Screenshot E-B07b**: `s3@cpms.test` receiving `"Not found or you do not have access"` on Team Alpha's board + Console `404`.
