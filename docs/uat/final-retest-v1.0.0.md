# Final UAT Results — Course Project Management System (CPMS `v1.0.0`)

- **UAT Team:** Tana Udompornkul (67070503418) and Thanaphon Ratchatakulpong (67070503417), Theme 7, PMELS (EN-008 Jommy)
- **Tester on 6 Dec:** Tana Udompornkul. Tana typed every sign-in and every password. The other steps were carried out in the browser and recorded with an AI assistant (Claude) while Tana watched and signed in.
- **Tested release:** `v1.0.0` · commit `8dbafcc20eb084f011b2355d152366b11fdada84` · Cloud Run revision `cpms-00010-zxr` (as stated in your handoff)
- **What we verified ourselves:**
  - Tag `v1.0.0` = `8dbafcc` = head of `main`.
  - `Deploy demo` run `47514568109` on `8dbafcc` succeeded.
  - The only later PR (#140) went to `staging`, so `main` was unchanged during testing.
  - The live page loads `/assets/index-Eg1HD7yy.js`, which we used as our version marker.
  - `/api/health` and `/api/ready` returned 200, with the database up.
  - We could not see the revision name `cpms-00010-zxr` from the public side (it came from your manual RS-01 restart), so it is taken from your handoff.
- **URL:** https://cpms-wpsgfzameq-as.a.run.app
- **Test date:** 2026-12-06, 00:09–00:40 (UTC+7)
- **Attached:**
  - `evidence/`: 47 screenshots, named `EV-<case>-<step>_8dbafcc_<HHMM>[_E-Bxxx].png`. Each has a strip at the top with the URL, the save time, the signed-in user and a caption. The full captions are in `evidence/README.md`.
  - `logs/step-log.md`: every step with its expected and actual result.
  - `logs/console.log`: every API call with its status and response body.

---

## Section 5 — Results table

| Case | Tester | Date/time (UTC+7) | Version (tag · commit · revision) | Actual result | Result | Evidence | Finding |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `UAT-01` | Tana Udompornkul (PMELS) | 2026-12-06 00:09–00:16 | `v1.0.0` · `8dbafcc` · `cpms-00010-zxr` · `index-Eg1HD7yy.js` | `sup1` created "UAT-Alpha-01 Sprint 1 Deliverable [PMELS final 06 Dec]" (a Lab 6 milestone already uses the plain title) → `OPEN`. `s1` submitted → `SUBMITTED`, Version 1, "Submitted by Student One at 00:11", external link. `sup1` feedback → `FEEDBACK_GIVEN`, feedback form gone. `s1` saw "Locked after feedback", no Edit button, `canEdit:false`. `sup1` requested revision → `REVISION_REQUESTED`. `s1` resubmitted Version 2 → `SUBMITTED`. `sup1` gave V2 feedback, grade 88, closed (inline confirm) → `Closed` badge, only Edit grade left. `s1` after reload: "Grade: 88 / 100", `Closed` + "This milestone is closed.", no form or button, History V1 and V2 each with its feedback. | PASS | `EV-UAT01-03…30b` (E-B01a, E-B01b, E-B01c) | — (observation O-01) |
| `UAT-02` | Tana Udompornkul (PMELS) | 2026-12-06 00:19–00:30 | same | Milestone title `AB` → "Title must be between 3 and 120 characters". Past due 2026-01-01 → "Due date must be in the future". Nothing created; direct API POSTs also 400. Sandbox milestone created `OPEN`. Submission title `No` → title error. `ftp://…` → "Link must be an http or https URL". Plain text → "Link must be a valid URL". Server: all four (plus `javascript:alert(1)`) → 400 with the same messages; status stays `OPEN`, no submission. Milestone more than 24 h past due → `MISSED`, "Submission closed: deadline passed", no form, `canEdit:false`; direct POST → 422 `DEADLINE_PASSED`. Grace window (milestone due 00:26, opened 00:26:30): `OPEN`, "Due date passed. Late submissions accepted until 7 Dec 2026, 00:26 (Bangkok time).", `canEdit:true` for `s1`; after submitting → `SUBMITTED` + `Late` badge, "Submitted late at 6 Dec 2026, 00:26 (Bangkok time)". `canEdit:false` for `sup1`. | PASS | `EV-UAT02-05…20b` (E-B02a–d) | — |
| `UAT-03` | Tana Udompornkul (PMELS) | 2026-12-06 00:23–00:34 | same | `s1` submitted → `SUBMITTED`; Submit form replaced by Edit; a second POST → 409 `SUBMISSION_EXISTS`. `s2` saw and edited it; card shows "Submitted by Student One at 00:23 · Last updated by Student Two at 00:27" (matches step 13). **But the History section on the same page says "Version 1 · Submitted by Student Two at 00:23" (F-01).** `sup1` feedback → `FEEDBACK_GIVEN`; feedback form gone; a second feedback POST → 409 `FEEDBACK_EXISTS`. `s1` **and** `s2`: feedback visible, "Locked after feedback", no Edit button, `canEdit:false`; direct PUT → 409 `SUBMISSION_LOCKED` for both (Lab 6 UF-EX-01 confirmed fixed). | PASS (with minor finding F-01) | `EV-UAT03-05…24b` (E-B03a–c) | `F-01` |
| `UAT-04` | Tana Udompornkul (PMELS) | 2026-12-06 00:17–00:36 | same | `s3` Home shows only Beta. Alpha team page and Alpha milestone page → "Not found or you do not have access"; no Alpha names, emails, titles, links or feedback anywhere in the page HTML; API 404. Beta page has no milestone form; direct create → 403. `sup2` Home shows only Gamma; Alpha team and milestone → "Not found…" / 404. Open Gamma milestone (created for this step, see note) shows no Submit form for the supervisor; direct POST → 403. `s1`: `GET /api/reports/supervisor-summary` → 403; `PUT /api/submissions/<id>/grade {95}` → 403, score still 88. `s3`: `GET /api/teams/<alpha>/board` → 404. | PASS | `EV-UAT04-02…16` (E-B04a–c) | — |
| `UAT-05` | Tana Udompornkul (PMELS) | 2026-12-06 00:24–00:33 | same | `s1` submitted → `SUBMITTED`; after a Ctrl+F5 hard refresh the page text was identical. `s2` saw identical fields and "Submitted by Student One at 00:24 · Last updated by Student One at 00:24". `sup1` feedback → `FEEDBACK_GIVEN`. Logged out, closed the tab, opened a new one, `s1` signed in again: submission, feedback and "Locked after feedback" all present, `canEdit:false`. | PASS | `EV-UAT05-07, -11, -20` (E-B05a–c) | — |
| `UAT-06` | Tana Udompornkul (PMELS) | 2026-12-06 00:36–00:40 | same | Signed out (`/api/auth/me` 401): `/`, `/teams/<alpha>` and `/reports` each redirect to `/login`, keeping the requested path. Empty submit → "Enter your email" / "Enter your password". `nobody@cpms.test` and `s1@cpms.test` with a wrong password both → "Invalid email or password" (identical). Valid `s1` login returned to the requested `/teams/<alpha>`; header shows "Student One · Student · Log out" with no email; `/api/auth/me` gives email, name and role; Home card "Alpha". Log out → `/login`, 401; Back, F5 and a private URL all → `/login` with no private data in the page; team and milestone APIs 401. | PASS | `EV-UAT06-05…20` (E-B06a–d) | — |
| `UAT-07` | Tana Udompornkul (PMELS) | 2026-12-06 00:17–00:35 | same | `s1` board: 5 columns; summary checked by hand against the team page and grades (11 milestones = 8 feedback given + 3 missed, 2 closed, 4 graded: 90/85/92/88 → 88.75, shown 88.8); badges for Late, Closed, version and score; card opens its milestone. `sup1` board compared with an `s1` snapshot taken at the same state (00:26:51 vs 00:30, no Alpha status changes between): identical columns, cards, flags and summary (15 / 4 graded / 88.8 / 2 closed). `s3` and `sup2`: UI "Not found or you do not have access" without Try again; API 404. | PASS | `EV-UAT07-03, -08, -08b, -11` (E-B07a, E-B07b) | — |
| `UAT-08` | Tana Udompornkul (PMELS) | 2026-12-06 00:18–00:36 | same | `sup1` report shows Alpha and Beta only, no Gamma; Alpha row matches Alpha's board; team and Board links work. **Weighting:** Beta had no grades, so we added one graded Beta milestone (60). Overall then showed **83** = (90+85+92+88+60)/5, i.e. weighted; an unweighted mean of team averages would be 74.4. All overall tiles equal Alpha + Beta (16, 12, 1, 2, 3, 5). Grade bounds: 101, −1 and 87.5 → 400 "Score must be a whole number from 0 to 100". `sup2` sees only Gamma. `s1`: no Reports link; `/reports` shows "You do not have permission to do this" with no Try again and no data; API 403. | PASS | `EV-UAT08-03, -03b, -07, -11` (E-B08a, E-B08b) | — |

**Summary:** 8 cases run on `v1.0.0`: **8 PASS, 0 FAIL, 0 BLOCKED**. There is 1 minor finding (`F-01`, in UAT-03) and 1 cosmetic observation (`O-01`, in UAT-01).

---

## Findings

| Finding ID | Reporter | Tested version | Case & step | Preconditions & data | Steps to reproduce | Expected | Actual | Proposed severity | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `F-01` | Tana Udompornkul (PMELS) | `v1.0.0` · `8dbafcc` · `cpms-00010-zxr` | `UAT-03` step 13 (History section of the same page) | Milestone "UAT-Alpha-03 Submission Lifecycle [PMELS 06 Dec]" (`2bec96fb-3cf2-4f8c-a3b0-576a60f45801`). `s1` submitted at 00:23; teammate `s2` edited at 00:27 (no resubmission, still Version 1). | 1. As `s1`, submit work. 2. As `s2`, Edit submission and Save changes. 3. Look at the History section on the milestone page. | History "Version 1" credits the person who submitted that version: "Submitted by Student One at 6 Dec 2026, 00:23" (as the top card does, F-06 part 1 / Lab 6 UF-03). | History shows **"Version 1 · Submitted by Student Two at 6 Dec 2026, 00:23"**: the last editor's name with the original submit time. Student Two did not submit at 00:23. The top card on the same screen is correct, and the API data is correct (`createdBy: Student One`, `submittedBy: Student Two`, `submittedAt: 17:23:52Z`), so History seems to label `submittedBy` (the last editor) as the submitter. Visible to all roles. | **Minor** (wrong attribution text; stored data correct; the correct information is on the same page) | `EV-UAT03-13_8dbafcc_0028_E-B03a_F-01.png` (card and History in one shot); `logs/console.log` UAT-03 step 13 |

### Observations (not defects against the contract; for your information)

| ID | Where | Observation | Suggested label |
| --- | --- | --- | --- |
| `O-01` | `UAT-01` step 26; also the student's notice and History | A revision reason that ends with a full stop is shown with two: "Please add test evidence section.. Due 9 Dec 2026, 12:00". The template adds its own "." after the reason. | Enhancement / cosmetic |

---

## Test data we created (all synthetic)

Every milestone title we added ends in `[PMELS …]`, so you can tell our data apart from yours.

| Item | Team | Purpose |
| --- | --- | --- |
| UAT-Alpha-01 Sprint 1 Deliverable [PMELS final 06 Dec] — `ecaa45e9…` | Alpha | UAT-01 (now closed, graded 88) |
| UAT-Alpha-02 Boundary Sandbox [PMELS 06 Dec] — `597a48e3…` | Alpha | UAT-02 Test 2.2 (still `OPEN`, no submission) |
| UAT-Alpha-02 Grace Check [PMELS 06 Dec] — `591772cc…` | Alpha | UAT-02 step 20. Due 00:26 on 6 Dec, so it entered the 24 h grace window during testing (your handoff did not supply one). |
| UAT-Alpha-03 Submission Lifecycle [PMELS 06 Dec] — `2bec96fb…` | Alpha | UAT-03 |
| UAT-Alpha-05 Persistence Milestone [PMELS 06 Dec] — `6bfef431…` | Alpha | UAT-05 |
| UAT-Beta-08 Report Weighting Check [PMELS 06 Dec] — `4f9344b3…` | Beta | UAT-08 step 3. Gives Beta one graded milestone (60) so the weighted average can be checked. |
| UAT-Gamma-04 Role Check [PMELS 06 Dec] — `f5396766…` | Gamma | UAT-04 step 15. Your Lab 6 Gamma milestone is now `MISSED`, so it can no longer serve as an open milestone. |

Note for your report: these milestones change the counts on the Alpha, Beta and Gamma boards and in the supervisor report.

**Other deviations from the written steps:**
- **UAT-05 step 17:** the built-in browser keeps one profile, so instead of a fresh window we closed the tab and opened a new one after Log out. The server session had already ended (401).
- **UAT-06 Test 6.1:** we started signed out (`/api/auth/me` 401) instead of in a new incognito window.
- **UAT-07 step 8:** we compared at the same data state rather than the same minute, because the test milestones were added in between.
- **Extra checks:** we also tried some invalid inputs and forbidden actions directly on the API, beyond the UI steps. These are marked "x" in `logs/console.log`. All were refused as expected and changed no data.

---

## Section 6 — Final acceptance decision (PMELS UAT Team)

CPMS triage, received 6 Dec 2026: `F-01` was accepted as a defect (Minor), logged as `D3-12`, and kept as a documented minor limitation of `v1.0.0`, to be fixed in post-v1.0.0 maintenance (no `v1.0.1`). `O-01` was noted as a cosmetic enhancement. Before signing, we checked on 6 Dec 2026 at 19:15 (UTC+7) that the release under acceptance is still the tested one: `main` and tag `v1.0.0` = `8dbafcc`, with no deploy since `Deploy demo` run `47514568109`, and the live page still loads `/assets/index-Eg1HD7yy.js`.

| Field | Entry |
| --- | --- |
| UAT Team | Tana Udompornkul · 67070503418<br>Thanaphon Ratchatakulpong · 67070503417<br>Theme 7, PMELS (EN-008 Jommy) |
| Release tested | `v1.0.0` · `8dbafcc20eb084f011b2355d152366b11fdada84` · `cpms-00010-zxr` |
| Cases run | `UAT-01`–`UAT-08`: 8 PASS, 0 FAIL, 0 BLOCKED |
| Findings re-tested | None (`F-01` / `D3-12` accepted as a documented minor limitation; `O-01` cosmetic) |
| Decision | **Accepted with documented minor limitations** |
| Accepted minor limitations | `F-01` (`D3-12`): the History section shows the last editor (`submittedBy`) as the Version 1 submitter next to the original submit time; the stored data and the top submission card are correct. |
| Signed | Tana Udompornkul, 2026-12-06 |

---

## Product Team Triage (CPMS, 2026-12-06)

- **`F-01` → Accepted defect (Minor), logged as `D3-12`** in `docs/change-register.md` (v1.9): stored data (`createdBy`, `submittedBy`) and the top submission card are accurate; kept as a documented minor limitation of `v1.0.0` (no `v1.0.1` redeploy needed). Next action: fix Version 1 History attribution label in post-v1.0.0 maintenance.
- **`O-01` → Cosmetic / Enhancement** (not a defect against the contract): noted for future polish.
- PMELS UAT Team signed Section 6 above on 6 Dec 2026 as **`Accepted with documented minor limitations`** on `v1.0.0` (`8dbafcc` / `cpms-00010-zxr`).
