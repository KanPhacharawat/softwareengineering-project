# Feature Inventory

Version 2.0, 2026-12-07 (final, FD-08 #130: status of every feature in release `v1.0.0`; F-06 part 4 wording corrected to the released behaviour; final change-log rows). Version 1.2, 2026-11-29 (D2 baseline, S3-05 #110: F-09, F-10, F-11 status from release candidate `v0.3.0-rc.1`, change-log rows). Version 1.1, 2026-11-26 (Sprint 2: Status column, F-06 parts 1 to 4, change-log rows, S2-09 #75). Version 1.0, 2026-11-05. Requirement IDs refer to [srs.md](srs.md).

| ID | Feature | Description | Requirements | Depends on | Sprint | Status |
|---|---|---|---|---|---|---|
| F-00 | Project setup | Monorepo (server + web), TypeScript, Express and React skeletons, PostgreSQL + Prisma with first migration and seed, test runners (Vitest, Supertest, Playwright), env config, README, branch/issue/PR conventions. | NFR-05, NFR-08 | none | 1 | Accepted v1.0.0 (first in v0.1.0) |
| F-01 | Authentication and session | Login with email/password, logout, current user, session lifecycle, password hashing. | FR-01, FR-02, FR-03, NFR-01, NFR-02, NFR-04 | F-00 | 1 | Accepted v1.0.0 (first in v0.1.0; native bcrypt cost 10 since v1.0.0, D3-01) |
| F-02 | Role and team authorization | Cross-cutting backend responsibility: role checks and team ownership checks on every protected route; visible-team listing. | FR-04, BR-01, BR-02, BR-03, NFR-03 | F-01 | 1 | Accepted v1.0.0 (first in v0.1.0) |
| F-03 | Milestone creation | Supervisor creates a milestone for an assigned team; members list team milestones with status. | FR-05, FR-06, BR-04 | F-01, F-02 | 1 | Accepted v1.0.0 (first in v0.1.0; status rule v2 in v0.2.0) |
| F-04 | Team submission | Student submits and edits the team's work before the deadline; members and supervisor view it. | FR-07, FR-08, FR-09, BR-05, BR-06, BR-09, NFR-09 | F-03 | 1 | Accepted v1.0.0 (first in v0.1.0; BR-06 v2 in v0.2.0; server `canEdit` in v1.0.0, D-21) |
| F-05 | Supervisor feedback | Supervisor records feedback on a submission; feedback locks the submission and is visible to the team. | FR-09, FR-10, BR-07, BR-08 | F-04 | 1 | Accepted v1.0.0 (first in v0.1.0; lock per version in v0.2.0) |
| F-06 | Revision and history | Part 1: original submitter kept (`createdBy`, #55). Part 2: revision request with reason and revision due date. Part 3: resubmission as a new version. Part 4: version history with feedback and revision request per version (read-only). The grade is not part of the history; it is shown with the current submission on the milestone page (F-08). | FR-11, FR-12, FR-13, BR-07, BR-08, BR-10, BR-11 | F-05 | 2 | Accepted v1.0.0 (first in v0.2.0); minor UI defect D3-12 open (History label for Version 1) |
| F-07 | Milestone management | Edit milestone details and due date; close a milestone. | FR-14, BR-13 | F-03 | 2 | Accepted v1.0.0 (first in v0.2.0) |
| F-08 | Grading | Supervisor grades a submission with feedback; team views grades. | FR-15, FR-16, BR-12 | F-05 | 2 | Accepted v1.0.0 (first in v0.2.0) |
| F-09 | Team progress board | Read-only board of the team's milestones in five status columns (open, submitted, revision requested, feedback given, missed) with a progress summary (counts, closed, graded, average score); same view for team students and the assigned supervisor (contract v0.2, #103). | FR-17, FR-19 | F-06, F-07, F-08 | 3 | Accepted v1.0.0 (first in v0.3.0-rc.1; AC-53..AC-57) |
| F-10 | Supervisor summary report | Supervisor-only summary across assigned teams: per-team submitted, late, missing, feedback pending, revision requested, closed, graded, average score, and a weighted overall row (contract v0.2, #104). | FR-18 | F-06, F-07, F-08, F-09 | 3 | Accepted v1.0.0 (first in v0.3.0-rc.1; AC-58..AC-62) |
| F-11 | Product hardening | Performance target (load-test script), consistent loading/empty/error states, failure handling (**Try again**, generic 500), CI secret scan and final regression suite (contract v0.2, #105). | NFR-06, NFR-07, NFR-08 | all | 3 | Accepted v1.0.0 except AC-63: AC-64..AC-67 PASS; **AC-63 / NFR-06 FAIL** (5 of 7 endpoints over 500 ms, D3-01, D3-11, D-20) |
| R-01 | Persistence and delivery readiness | System responsibility: established by F-00 locally; Docker/CI/GCP added in Lab 5. | NFR-05, NFR-08 | F-00 | 1 (local), 2 (Lab 5 deploy) | Accepted v1.0.0 (Docker, CI and Cloud Run since Lab 5 `a11fdc0`; RS-01 restart persistence PASS on v1.0.0) |

## Change log

| Date | Change | Reason | Approved by |
|---|---|---|---|
| 2026-11-05 | Proposal approve/reject feature removed before baseline | Theme 6 Sprint 1 example requires milestone, submission and feedback | Team (D-01) |
| 2026-11-05 | Instructor role features removed before baseline | Scope decision D-04 | Team |
| 2026-11-05 | F-00 Project setup added as first Sprint 1 feature | Sprint 1 starts from an empty repository | Kan |
| 2026-11-19 | F-06 part 1 (original submitter `createdBy`) moved into Sprint 2 scope early | Lab 6 UAT finding UF-03: an edit replaced the submitter (#55, PR #58) | Team (PR #58 review) |
| 2026-11-21 | F-06 contract v0.2: parts 2 to 4; feedback moves to versions (BR-07, BR-08 per version) | Sprint 2 contract (S2-C1 #63, PR #76) | Team (PR #76 review) |
| 2026-11-23 | TEST-27 (teammate edit after feedback) ported from `lab6-exercise` to `staging` | Lab 6 controlled defect UF-EX-01 must stay covered (S2-06 #72, PR #65) | Team (PR #65 review) |
| 2026-11-25 | F-03 status and F-04 window changed by BR-06 v2 (24 h grace) | Lab 7 CR-01 (#82, PR #90) | Team (PR #90) |
| 2026-11-26 | F-06, F-07, F-08 released | Release v0.2.0 (`4b4b7e0`, #74) | Team (PR #96) |
| 2026-11-27 | F-09, F-10, F-11 contracts v0.2; F-10 now also depends on F-09 (reuses its summary rules); F-11 adds NFR-08 (CI secret scan) | Sprint 3 contracts (#103 PR #112, #104 PR #113, #105 PR #114) | Team (PR reviews) |
| 2026-11-28 | F-09, F-10 and F-11 (part) in release candidate | v0.3.0-rc.1 (`8fd20e5`, #109) deployed as `cpms-00008-wlm` | Team (PRs #118, #119) |
| 2026-12-04 | F-04: `GET /api/milestones/:id` returns server-computed `canEdit` (D-21); contract v1.2 | Lab 7 debt D-1 (FD-04 #126, PR #136) | Team (PR #136 review) |
| 2026-12-05 | All features released in `v1.0.0` (`8dbafcc`, revision `cpms-00010-zxr`); NFR-06 kept as FAIL (D-20) | Final release FD-06 #128 (PR #139) | Team (PR #139 review) |
| 2026-12-07 | F-06 part 4 description corrected: the history has no grade (the code and the F-06 contract never had one) | Final docs check against the code (FD-08 #130) | Team (#130 review) |
