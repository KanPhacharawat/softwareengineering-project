# Product Definition of Done review (final release v1.0.0)

Version 1.0, 2026-12-07 (FD-08 #130, Final Part D). Reviewed against the Product Definition of Done
([sprints/sprint-1/dod.md](../sprints/sprint-1/dod.md), 11 criteria) and the Final Delivery list (behaviour, tests,
review and integration, independent acceptance, deployment, documents, configuration).

Assessed release: tag `v1.0.0` = `main` `8dbafcc`, image `cpms:8dbafcc…` (digest `sha256:c0777a6e…`), Cloud Run
revision `cpms-00010-zxr`, https://cpms-wpsgfzameq-as.a.run.app.

Verdict words: **Met** = evidence exists on `v1.0.0`; **Met with exception** = met except the named item;
**Not met** = the criterion fails (reason and next action given).

## 1. DoD criteria

| # | Criterion | Evidence on v1.0.0 | Verdict |
|---|---|---|---|
| 1 | Contract and STS committed before implementation | Every feature F-00..F-11 has a contract in `docs/sprints/` whose first commit is older than its first code commit (chains in [process-evidence.md](process-evidence.md); contracts list "Written before any F-xx code"). Changes to contracts are new version rows (F-03 1.1, F-04 1.1/1.2, F-06 0.1..0.3, F-07 0.2, F-09/F-10/F-11 0.2) | Met |
| 2 | Behaviour through UI, API and database | 19 FR / 13 BR implemented ([traceability.md](../traceability.md)); post-deploy r05..r16 and Final UAT-01..08 run the journeys in the browser on the live site | Met |
| 3 | Every AC has its planned tests, including negative, boundary and permission cases | 67 AC: 65 with automated tests that pass, AC-13 superseded (Lab 7 CR-01), AC-63 measured (FAIL). Negative/boundary: TEST-08, TEST-17, TEST-29, TEST-40, TEST-46, TEST-U08 (D − 1 ms / D / G − 1 ms / G); permission: TEST-04, TEST-18, TEST-31, TEST-38, TEST-43, TEST-49, TEST-60, TEST-65 | Met |
| 4 | Rule work followed TDD | Red/green logs with commits for F-01..F-11, Lab 7 CR-01, Lab 6 UF-EX-01, FD-04 TEST-72 (`docs/evidence/F-*/tdd-red*.txt`, `tdd-green*.txt`, `docs/evidence/final/`) | Met |
| 5 | All automated tests pass on the release commit; nothing weakened or disabled | `8dbafcc`: 155 / 155 server tests, 29 / 29 Playwright, 0 failed, 0 skipped ([regression-8dbafcc.txt](../evidence/release-v1.0.0/regression-8dbafcc.txt)); CI green in deploy run 47514568109. No `.skip`, `.only` or `todo` in `server/tests` or `web/e2e` | Met |
| 6 | Backend enforces authentication, role and ownership | `requireAuth` on every `/api` route except health/ready/auth; `requireRole` before lookups; scope check in each service returns 404. Tests above plus live r16 (student 403/404, anonymous 401 on every Sprint 2/3 endpoint) and UAT-04 by PMELS | Met |
| 7 | No real secrets in Git or the web bundle; configuration by environment | gitleaks over full history on every PR and in the deploy run (TEST-SEC-01 red 47367688828 / green 47367890850); MC-01 on v0.2.0; secrets only in Secret Manager; `server/.env.example` has placeholders | Met |
| 8 | PR reviewed by the teammate with a specific finding; no self-approval | 65 merged PRs, every one reviewed by the other student and none approved by its author ([contributions.md](contributions.md)); multi-round reviews on PRs #78, #89, #92, #113, #116, #141. Exception in form only: on 4 early PRs the reviewer's approval is a PR comment instead of a GitHub "Approve" (#18 "Everything is fine now, approve for merge", #50, #51 "LGTM. Approve for merge") or the merge after a resolved change request (#20, merged by the reviewer Kan) | Met (4 approvals by comment, disclosed) |
| 9 | Integrated on staging, full suite and acceptance checks, release PR merged to main and tagged | Release PR #139 (James approved), tag `v1.0.0` on the merge commit, deployed by the workflow ([release-history.md](release-history.md)) | Met |
| 10 | README, migrations, seed and commands current; SRS and traceability updated | README updated in #130 to v1.0.0; 9 migrations, no new ones since v0.2.0; SRS 2.0, SDS 2.0, features 2.0, traceability 4.0 describe the released behaviour | Met |
| 11 | Incomplete work and known limitations listed | Section 3 below and the [change register](../change-register.md) | Met |

## 2. Final Delivery checklist (spec 3.4)

| Item | Evidence | Verdict |
|---|---|---|
| Required behaviour | All FR-01..FR-19 and BR-01..BR-13 PASS on `v1.0.0` (traceability 4.0) | Met |
| Final tests on the final commit | regression on `8dbafcc` (above); journeys TEST-E2E-01/02 (S1), 06/07 (S2), 08 (Lab 7), 09/10 (S3) | Met |
| Review and integration | Section 1, #8 and #9 | Met |
| Independent acceptance | Final UAT on `v1.0.0` by partner team PMELS: tester **Tana Udompornkul**, who typed every sign-in and decided PASS/FAIL; 8 / 8 PASS, signed "Accepted with documented minor limitations" (D3-12) on 6 Dec 2026 ([final-retest-v1.0.0.md](../uat/final-retest-v1.0.0.md)). The steps were recorded with an AI assistant while Tana watched (disclosed in [contributions.md](contributions.md)) | Met |
| Deployment through the pipeline, post-deploy checks | Deploy run 47514568109, r01..r16 PASS ([notes.md](../evidence/release-v1.0.0/notes.md)) | Met |
| Durable data after restart / redeploy | RS-01: new revision `cpms-00010-zxr`, session and record kept ([rs-01-restart.txt](../evidence/release-v1.0.0/rs-01-restart.txt)); v0.2.0 redeploy kept Sprint 1 data (r05a/b) | Met |
| Reproducible setup | README: prerequisites, env names with examples, Docker Compose, migrate/seed, build, test, deploy and rollback | Met |
| Non-functional targets | NFR-01..NFR-05, NFR-07..NFR-09 PASS. **NFR-06 FAIL**: 5 of 7 endpoints miss p97.5 < 500 ms with 20 users ([load-test-v1.0.0.txt](../evidence/F-11/load-test-v1.0.0.txt)) | **Met with exception (NFR-06)** |

## 3. Known defects, limitations and technical debt

Full rows with severity, fix and re-test version: [change register](../change-register.md) v2.0.

### Open defects

| ID | Severity | Affected behaviour | Status and next action |
|---|---|---|---|
| D3-01 | Major | NFR-06: `POST /api/auth/login` p97.5 745 ms with 20 concurrent logins (target 500 ms); no errors since #124 | Open, known limitation of v1.0.0. Next: larger Cloud SQL tier / more CPU, then re-run TEST-NFR-06; bcrypt cost stays ≥ 10 (NFR-01) |
| D3-11 | Major | NFR-06: milestones list 2253 ms, milestone detail 1484, board 1995, supervisor summary 1746 ms p97.5 (0 errors) | Open, known limitation. Next: larger Cloud SQL tier than `db-f1-micro`, then fewer queries per request (board/report load all milestones with includes) |
| D3-12 | Minor | History shows the last editor (`submittedBy`) as the Version 1 submitter; stored data and the top card are right | Open, documented limitation accepted by PMELS. Next: show `createdBy` for Version 1 in `submission-history.tsx` |
| D3-13 | Cosmetic | A revision reason ending with "." shows two full stops (UAT observation O-01, first noted in v0.2.0) | Open enhancement |

No open defect is critical. **Blocker statement:** nothing blocks using the released product; the one unmet
requirement is **NFR-06 (performance)**, recorded as FAIL in traceability, not re-defined, and accepted by the team
as a known limitation of `v1.0.0` (Kan, 5 Dec 2026).

### Technical debt (design or implementation compromises)

| ID | Debt | Impact | Next action |
|---|---|---|---|
| D-4 (D3-07) | `npm audit`: 4 high findings in Prisma CLI tooling (`@prisma/config` → `deepmerge-ts`, `effect`); fix needs breaking `prisma@7` | Build/migrate tooling only, not in the request path | Upgrade to Prisma 7 (also removes D3-16) |
| D3-14 | The student's grace-window notice ("Late submissions accepted until …") uses the browser clock (`Date.now()` in `milestone-page.tsx`), although the form itself follows the server's `canEdit` | A wrong device clock shows or hides the notice at the wrong time; the server still decides | Return `inGrace` from the API next to `canEdit` |
| D3-15 | The `DATABASE_URL` secret made by `deploy/deploy.sh` pins `connection_limit=3`, and `server/src/db.ts` overrides it to 7 in code | Two places define the pool size; changing only one misleads | Remove the parameter from the secret and keep the pool in config |
| D3-16 | Prisma seed config in `package.json#prisma` is deprecated (warning in every build) | Breaks on the Prisma 7 upgrade | Move to `prisma.config.ts` with the Prisma 7 upgrade |
| D3-17 | Client forms repeat part of the server validation (milestone title/due date, feedback length) for fast feedback | Rules can drift; the server stays the authority (server field errors are shown) | Share validation constants from one module, or rely only on server `fields` |

Missing features are not listed as debt: there are none. Every required feature F-00..F-11 is released in `v1.0.0`.
