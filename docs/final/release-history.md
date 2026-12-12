# Release and history table

Version 1.0, 2026-12-07 (FD-08 #130, Final Part B). Sources: Git tags and merge commits on `main`, GitHub Releases,
release notes in [`docs/evidence/`](../evidence/), deploy runs and Cloud Run revisions recorded there.

Every release followed the same chain: Issue → work branch `<type>/<issue#>-<name>` → PR into the integration branch
(`sprint-1` in Sprint 1, `staging` from Sprint 2) reviewed by the teammate → release PR into `main` reviewed by the
teammate → **Deploy demo** workflow (CI again, image `cpms:<full commit SHA>`, `cpms-migrate` job, Cloud Run service,
smoke test) → post-deploy checks → tag on the merge commit.

## Releases on `main`

| Release | Commit on `main` | Date (Bangkok) | Release PR (author / approver) | Contents (Issues / PRs) | CI and deploy | Cloud Run revision | Evidence |
|---|---|---|---|---|---|---|---|
| `v0.1.0` Sprint 1 | `3da07d0` | 10 Nov 2026 | #21 `sprint-1` → `main` (Kan / James) | F-00..F-05: PRs #15..#20 (Issues #1..#13) | Local regression (77 server tests, 18 E2E); not deployed (no pipeline before Lab 5) | none at tag time | [release-v0.1.0](../evidence/release-v0.1.0/README.md) |
| `v0.1.0` + Lab 5 | `a11fdc0` (no tag) | 15 Nov 2026 | #35, #38, #40 `staging` → `main` | Lab 5 delivery: Docker, CI, Cloud Run, `/api/ready`, one container (CH-01..CH-03) | First "Deploy demo" runs | `cpms-00006-xfg` (tested by PMELS in Lab 6; CH-04) | [lab-05/deployment.md](../labs/lab-05/deployment.md) |
| `v0.2.0` Sprint 2 | `4b4b7e0` | 26 Nov 2026 | #96 `staging` → `main` (Kan / James) | F-06 (#55 PR #58, #63 PR #76, #67 PR #79, #68 PR #80, #69 PR #81), F-07 (#64 PR #77, #70 PR #89), F-08 (#66 PR #78, #71 PR #92), Lab 7 CR-01 (#82 PR #90, #83 PR #91, #84 PR #93), tests #72 PR #65, #73 PR #94; 5 migrations | CI 45671569032, deploy 45676139537, smoke PASS | `cpms-00007-7sf` | [release-v0.2.0/notes.md](../evidence/release-v0.2.0/notes.md) |
| `v0.3.0-rc.1` D2 candidate (pre-release) | `8fd20e5` | 28 Nov 2026 (post-deploy checks 29 Nov) | #119 `staging` → `main` (Kan / James) | F-09 (#103 PR #112, #106 PR #115), F-10 (#104 PR #113, #107 PR #116), F-11 (#105 PR #114, #108 PR #117); release prep #109 PR #118; no migration | CI 46157259823, deploy 46157822479 | `cpms-00008-wlm` | [release-v0.3.0-rc.1/notes.md](../evidence/release-v0.3.0-rc.1/notes.md) |
| **`v1.0.0` final** | **`8dbafcc`** | 5 Dec 2026 | #139 `staging` → `main` (Kan / James) | FD-01 load test (#123 PR #133), FD-02 D3-01/D3-11 fix (#124 PR #134), FD-03 secret-scan red/green (#125 PR #135), FD-04 server `canEdit` (#126 PR #136), FD-05 Vitest + audit (#127 PR #137), release prep (#128 PR #138); no migration | CI 47513945621, deploy 47514568109 (smoke incl. login PASS) | `cpms-00009-l8b`, then `cpms-00010-zxr` after the RS-01 restart (same image digest) | [release-v1.0.0/notes.md](../evidence/release-v1.0.0/notes.md) |

After `v1.0.0` only documents and test records were merged into `staging` (PR #140 release evidence, PR #141 Final
UAT, this #130). `main` and the deployed image are unchanged; graders assess tag `v1.0.0` = `8dbafcc`.

## Final verification on `v1.0.0`

| Check | Result | Evidence |
|---|---|---|
| TEST-REG-01 before the release PR, `release/128-v1.0.0` `2ab600e` (code identical to `8dbafcc`) | typecheck, build ok; 155 / 155 server tests (18 files); 29 / 29 Playwright; 0 failed, 0 skipped | [regression.txt](../evidence/release-v1.0.0/regression.txt) |
| TEST-REG-01 re-run on the tag `8dbafcc` itself (7 Dec 2026, FD-08) | same: 155 / 155, 29 / 29, 0 failed, 0 skipped | [regression-8dbafcc.txt](../evidence/release-v1.0.0/regression-8dbafcc.txt) |
| CI `test-and-docker` inside the deploy run on `8dbafcc` | green (gitleaks, deploy-script tests, migrate + seed, server tests, typecheck, build, Docker build) | deploy run 47514568109 |
| Post-deploy checks r01, r02, r05..r16 | all PASS | [notes.md](../evidence/release-v1.0.0/notes.md) |
| RS-01 restart persistence | PASS | [rs-01-restart.txt](../evidence/release-v1.0.0/rs-01-restart.txt) |
| TEST-NFR-06 load test | **FAIL** 5 / 7 endpoints (D3-01, D3-11) | [load-test-v1.0.0.txt](../evidence/F-11/load-test-v1.0.0.txt) |
| Independent Final UAT by PMELS (tester Tana Udompornkul) | 8 / 8 PASS, accepted with documented minor limitation D3-12 | [final-retest-v1.0.0.md](../uat/final-retest-v1.0.0.md) |

## Test growth across releases

| Release | Server tests (files) | Playwright | Migrations |
|---|---|---|---|
| `v0.1.0` | 77 (8) | 18 | 4 |
| `v0.2.0` | 132 (15) | 24 | 9 |
| `v0.3.0-rc.1` | 149 (18) | 29 | 9 |
| `v1.0.0` | 155 (18) | 29 | 9 |
