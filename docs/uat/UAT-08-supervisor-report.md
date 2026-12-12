# UAT-08: Supervisor Summary Report (F-10, Sprint 3)

## 1. Case Metadata
* **Case ID**: `UAT-08`
* **Category**: Sprint 3 feature (normal journey + role enforcement)
* **Requirements Traceability**: `FR-18`, `BR-02`, `BR-03`, `NFR-02`, `NFR-03`, `NFR-07`
* **Acceptance Criteria**: `AC-58`, `AC-59`, `AC-60`, `AC-61`, `AC-62`
* **Execution Order**: **Independent** (best run after `UAT-01` / `UAT-07` so Alpha has graded milestones)

---

## 2. Purpose
Verify the Supervisor Summary Report (`F-10`):
1. A supervisor (`Sup1`) sees only their assigned teams (**Alpha** and **Beta**, never **Gamma**), with accurate per-team counts (total, submitted, late, missing, feedback pending, revision requested, closed, graded, average score) and weighted overall summary tiles.
2. Supervisor `Sup2` sees only **Gamma**.
3. Students (`S1`) have no **Reports** navigation link, see a forbidden error if visiting `/reports` directly, and receive **`403 FORBIDDEN`** from `GET /api/reports/supervisor-summary`.

---

## 3. Roles & Test Accounts
* **Supervisor 1**: `sup1@cpms.test` (assigned to Team Alpha & Team Beta)
* **Supervisor 2**: `sup2@cpms.test` (assigned to Team Gamma only)
* **Student 1**: `s1@cpms.test` (Team Alpha)

---

## 4. Numbered User Actions

### Part 1: Supervisor 1 views Summary Report
1. Log in as `sup1@cpms.test`.
2. Click **Reports** in the top navigation bar (navigates to `/reports`).
3. Inspect the overall summary tiles and per-team table:
   * Verify **Alpha** and **Beta** are listed and **Gamma** is **NOT** shown.
   * Verify Alpha's counts and average score match Alpha's Progress Board (`UAT-07`).
   * Verify the overall summary totals equal Alpha + Beta, and overall average score is weighted across all graded milestones (not an unweighted average of team averages).
4. Click the team link and board link on Alpha's row to confirm navigation works.
5. Log out.

### Part 2: Supervisor 2 scoping
6. Log in as `sup2@cpms.test` and open **Reports** (`/reports`).
7. Verify only **Gamma** appears (neither Alpha nor Beta).
8. Log out.

### Part 3: Student Forbidden (UI + API)
9. Log in as `s1@cpms.test`.
10. Verify there is **NO** **Reports** link in the top navigation bar.
11. Navigate directly to `/reports` in the address bar.
12. Open DevTools Console and run: `await api('GET', '/api/reports/supervisor-summary')`.

---

## 5. Specific Expected Results
* **Step 3**: `Sup1` sees Alpha and Beta only; Gamma is excluded; counts and weighted overall average match actual data.
* **Step 7**: `Sup2` sees Gamma only.
* **Step 10–12**: No **Reports** link for students; `/reports` shows an access-denied/forbidden state (no **Try again** button, no report data); API returns **`403 FORBIDDEN`**.

---

## 6. Evidence to Capture
* **Screenshot E-B08a**: `/reports` as `sup1@cpms.test` showing overall tiles and Alpha/Beta rows (no Gamma).
* **Screenshot E-B08b**: `/reports` as `s1@cpms.test` showing forbidden error + Console `403 FORBIDDEN`.
