# Final UAT Handoff — Course Project Management System (CPMS v1.0.0)

2026-12-05 · Product Team Theme 6 (CPMS) · Issue #129 (FD-07)

## 1. Release under test

Please test release **v1.0.0** at the URL below. This is the complete integrated product across Sprints 1–3 (F-00 to F-11, including Lab 7 CR-01).
Product Team: Phacharawat Eakgawatphokhin (67070503426, `@KanPhacharawat`) and Chaiyaphoom Chenchirotphiphat (67070503410, `@maneejames`), Theme 6.

| Item | Value |
| --- | --- |
| Application URL | https://cpms-wpsgfzameq-as.a.run.app |
| Release tag | `v1.0.0` (on `main` `8dbafcc`) |
| Commit on `main` | `8dbafcc20eb084f011b2355d152366b11fdada84` (Release PR #139, `Deploy demo` run `47514568109`) |
| Cloud Run revision | `cpms-00010-zxr` (100% traffic, post RS-01 restart; same image digest `sha256:c0777a6e75fc90a44325dce784402a0fbbc611f80dd4dc8918c7445943e0e45f` as initial deploy `cpms-00009-l8b`) |
| Repository | https://github.com/KanPhacharawat/softwareengineering-project |
| Contracts | `docs/sprints/sprint-1/`, `docs/sprints/sprint-2/`, `docs/sprints/sprint-3/` |

**What changed since Lab 6 (`v0.1.0 + Lab 5`, `a11fdc0`):**

- **F-06 (Revision & History):** Original submitter (`Submitted by ... · Last updated by ...`, resolving Lab 6 UF-03), supervisor revision requests, student resubmission (`Version 2`), per-version feedback locking, and full **History** section.
- **F-07 (Milestone Management):** Supervisor can edit milestone title/description/due date and close milestones (`Closed` badge; closed milestones block submit/edit/resubmit/revision-request with `409 MILESTONE_CLOSED`, while feedback and grading remain allowed).
- **F-08 (Grading):** Supervisor records and updates a 0–100 integer score after feedback; students view their grade (or `Not graded yet`).
- **Lab 7 CR-01 (BR-06 v2):** Version 1 accepts late submissions for **24 hours** after `dueAt`, showing a `Late` badge and `"Submitted late at <time> (Bangkok time)"`; `MISSED` starts after `dueAt + 24 h`.
- **F-09 (Team Progress Board):** `/teams/:teamId/board` with 5 status columns (`OPEN`, `SUBMITTED`, `REVISION_REQUESTED`, `FEEDBACK_GIVEN`, `MISSED`) and summary counts/average score.
- **F-10 (Supervisor Summary Report):** `/reports` (top bar **Reports** link for supervisors only) showing per-team counts and weighted overall summary across assigned teams; students receive `403`.
- **F-11 & Final fixes:** Consistent loading/empty/error states (`Try again` on network/5xx only, not 403/404), native `bcrypt` cost 10 + 4 vCPU Cloud Run (#124), and server-computed `canEdit` on `GET /api/milestones/:id` (#126).

**In scope:** F-00 to F-11 (all Sprints 1–3 features and Lab 7 CR-01).
**Out of scope:** File uploads (deliverables are `http://`/`https://` URLs), self-registration (accounts are seeded), email notifications, PDF/CSV export, milestone deletion or reopen. Please do not report their absence.

**Freeze rule:** `main` and the Cloud Run deployment are frozen for the duration of the agreed UAT window. If a critical defect requires a fix, we will message you with the new tag (`v1.0.1`), commit SHA, Cloud Run revision, and the exact cases to re-run.

## 2. Test accounts & browser setup

All accounts are synthetic and seeded in PostgreSQL. **The shared demo password is sent separately via private DM (never stored in Git).**

| Label | Email | Role | Team / Scope |
| --- | --- | --- | --- |
| Sup1 | `sup1@cpms.test` | `SUPERVISOR` | Assigned to **Team Alpha** and **Team Beta** |
| Sup2 | `sup2@cpms.test` | `SUPERVISOR` | Assigned to **Team Gamma** only |
| S1, S2 | `s1@cpms.test`, `s2@cpms.test` | `STUDENT` | Members of **Team Alpha** (`00000000-0000-4000-8000-0000000000a1`) |
| S3, S4 | `s3@cpms.test`, `s4@cpms.test` | `STUDENT` | Members of **Team Beta** (`00000000-0000-4000-8000-0000000000b1`) |
| S5, S6 | `s5@cpms.test`, `s6@cpms.test` | `STUDENT` | Members of **Team Gamma** (`00000000-0000-4000-8000-0000000000c1`) |

**Browser:** Desktop Chrome or Edge. Use separate profiles or Incognito windows when testing two users side by side (CPMS uses same-origin `httpOnly` session cookies, so tabs in the same browser profile share one session).

## 3. Running API checks from the browser console

Because CPMS uses same-origin session cookies, `fetch()` from DevTools Console automatically carries the signed-in user's cookie:

```javascript
const api = async (method, path, body) => {
  const r = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  console.log(r.status, text || '(empty)');
  return { status: r.status, body: text };
};
```

Capture screenshots showing both the browser address bar and the Console output for API-level checks (`401` / `403` / `404` / `canEdit`).

## 4. UAT case index (UAT-01 to UAT-08 + re-tests)

| Case | File | Category | Main scope & changes covered |
| --- | --- | --- | --- |
| `UAT-01` | [UAT-01-normal-journey.md](UAT-01-normal-journey.md) | Normal journey (updated) | Sprint 1–2 full lifecycle: create → submit → feedback → revision request → v2 resubmit → feedback → grade → close |
| `UAT-02` | [UAT-02-business-rule-boundary-validation.md](UAT-02-business-rule-boundary-validation.md) | Business rule / boundary (updated) | Input validation, Lab 7 24 h grace window (`BR-06 v2`), and **#126 server `canEdit`** check |
| `UAT-03` | [UAT-03-business-rule-submission-lifecycle.md](UAT-03-business-rule-submission-lifecycle.md) | Business rule / lifecycle (updated) | Single submission, teammate edit (`Submitted by` + `Last updated by`, **Lab 6 UF-03**), feedback lock (**Lab 6 UF-EX-01** teammate lock), single feedback |
| `UAT-04` | [UAT-04-forbidden-role-ownership.md](UAT-04-forbidden-role-ownership.md) | Forbidden role / ownership (updated) | Cross-team 404 (team, milestone, **board**), supervisor isolation, role 403 (submit, feedback, **grade**, **report**) |
| `UAT-05` | [UAT-05-state-persistence-multitenancy.md](UAT-05-state-persistence-multitenancy.md) | State / history / persistence (updated) | Hard reload & re-login persistence, multi-user consistency, attribution preserved *(History versions verified in `UAT-01` step 30)* |
| `UAT-06` | [UAT-06-auth-session-lifecycle.md](UAT-06-auth-session-lifecycle.md) | Auth & session (updated) | Route guards (`/`, `/teams/...`, `/reports`), generic login error, header identity (**Lab 6 UF-01**), logout invalidation |
| `UAT-07` | [UAT-07-progress-board.md](UAT-07-progress-board.md) | Sprint 3 feature (new) | **F-09** Team Progress Board: 5 status columns, summary counts & average score match graded data, student sees own team only (other team 404) |
| `UAT-08` | [UAT-08-supervisor-report.md](UAT-08-supervisor-report.md) | Sprint 3 feature (new) | **F-10** Supervisor Summary Report: assigned teams only (Alpha/Beta, no Gamma), weighted overall average & counts, student gets 403, read-only |

### Re-test mapping for Lab 6 findings & recent changes

| Prior finding / change | What changed | Where verified |
| --- | --- | --- |
| Lab 6 `UF-01` (header identity) | Confirmed by contract (name + role in header; email in `/api/auth/me` and team page) | `UAT-06` step 15 |
| Lab 6 `UF-02` / `UF-03` (original submitter) | Sprint 2 F-06 p1 added `createdBy` (`Submitted by S1 ... · Last updated by S2 ...`) | `UAT-03` step 13, `UAT-05` step 11 |
| Lab 6 `UF-EX-01` (teammate lock after feedback) | Lock enforced for all team members (S1 and S2) on API and UI | `UAT-03` step 24 |
| `#124` (D3-01 / D3-11 login & GETs under load) | Native `bcrypt` cost 10, DB pools 7+3, Cloud Run 4 vCPU | `docs/evidence/F-11/load-test-v1.0.0.txt` (automated NFR-06 re-test) |
| `#126` (D3-07 D-1 server `canEdit`) | `GET /api/milestones/:id` returns server-computed `canEdit`; UI uses `canEdit` | `UAT-02` Test 2.3 (grace, expired, supervisor `canEdit`); `UAT-03` step 24 (feedback lock `canEdit: false`); `UAT-01` step 30 (closed milestone) |

## 5. Recording results & reporting findings

Please record one row per case in the table below (saved into `docs/uat/final-retest-v1.0.0.md` once received). For any failure, log a finding row (`F-01`, `F-02`, …) with steps to reproduce, expected vs actual, proposed severity, and screenshot(s).

**Severity scale:**
- **Critical (blocks acceptance):** wrong access/data leak across teams or roles, broken auth/lock/grading/status business rule, data loss on reload.
- **Major (blocks acceptance):** an in-scope journey cannot be completed with no workaround.
- **Minor (non-blocking if disclosed/accepted):** layout/copy/feedback message issue with correct stored data and a workaround.
- **Enhancement:** behaviour outside the contracts / out of scope.

### Results table (filled in by PMELS UAT Team)

| Case | Tester | Date/time (UTC+7) | Version (tag · commit · revision) | Actual result | Result (PASS/FAIL/BLOCKED) | Evidence | Finding |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `UAT-01` | | | | | | | |
| `UAT-02` | | | | | | | |
| `UAT-03` | | | | | | | |
| `UAT-04` | | | | | | | |
| `UAT-05` | | | | | | | |
| `UAT-06` | | | | | | | |
| `UAT-07` | | | | | | | |
| `UAT-08` | | | | | | | |

## 6. Final acceptance decision (completed by PMELS UAT Team)

| Field | Entry |
| --- | --- |
| UAT Team | Tana Udompornkul · 67070503418<br>Thanaphon Ratchatakulpong · 67070503417<br>Theme 7, PMELS (EN-008 Jommy) |
| Release tested | `v1.0.0` (or `v1.0.1` after re-test) · commit · Cloud Run revision |
| Cases run | `UAT-01`–`UAT-08`: PASS / FAIL / BLOCKED counts |
| Findings re-tested | Finding IDs and re-tested version (or `none`) |
| Decision | Accepted / Accepted with documented minor limitations / Not Accepted |
| Accepted minor limitations | Finding IDs + one-line note, or `none` |
| Signed | Name, date |
