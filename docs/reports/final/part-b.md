## B.1 Workflow and release history across the three sprints

The same workflow was used from Sprint 1 to the final release: every change started as a GitHub Issue with a named
work branch (`<type>/<issue#>-<name>`), was merged by a pull request reviewed by the other student with CI green, was
integrated on `sprint-1` (Sprint 1) or `staging` (from Sprint 2), and reached `main` only through a release PR. Merges
to `main` run the **Deploy demo** workflow (CI again, image `cpms:<full SHA>`, migration job, Cloud Run, smoke test).
The release table below is embedded unchanged from the repository.

{{include docs/final/release-history.md|heading=Releases on}}

After `v1.0.0` only documents, test records, the demo video and this report were merged into `staging` (pull requests #140, #141, #142, #144 and this #132). The application code on `main` and the deployed image are unchanged; graders assess
tag `v1.0.0` = `8dbafcc`.

{{figs docs/evidence/github/g14-release-v1.0.0.jpg|**g14** · GitHub Release `v1.0.0` (Latest) on commit `8dbafcc` (verified), with contents, revision and image. || docs/evidence/github/g16-project-board-final.jpg|**g16** · project board on 12 Dec 2026: 66 items Done; only FD-10 #132 (this report) in review.}}

## B.2 Selected workflow evidence from each sprint

One row per issue group; PR author → reviewer; merge dates in UTC from the GitHub API. Every PR was reviewed by the other student; no PR was approved by its
own author (counts in B.5).

| Sprint | Issue(s) | Work | PR(s) | Author → reviewer | Merged (2026) |
|---|---|---|---|---|---|
| 1 | #7 | F-00 project setup | #15 | Kan → James | 6 Nov |
| 1 | #8 | F-01 authentication | #16 | Kan → James | 6 Nov |
| 1 | #9 | F-02 authorization | #17 | Kan → James | 6 Nov |
| 1 | #10 | F-03 milestones | #18 | James → Kan | 7 Nov |
| 1 | #11 | F-04 submission | #19 (2 review rounds) | James → Kan | 8 Nov |
| 1 | #12 | F-05 feedback | #20 | James → Kan | 10 Nov |
| 1 | #13 | Release `v0.1.0` | #21 `sprint-1` → `main` | Kan → James | 10 Nov |
| Lab 5–6 | #26, #55, #61, #72 | Deployment (Docker, CI, Cloud Run), UAT findings UF-03, UF-EX-01 | #35, #38, #40, #58, #62, #65 | Kan → James | 13–23 Nov |
| 2 | #63, #64, #66 | F-06, F-07, F-08 contracts | #76, #77, #78 | Kan → James; James → Kan | 21–23 Nov |
| 2 | #67, #68, #69 | F-06 revision, resubmission, history | #79, #80, #81 | Kan → James | 23 Nov |
| 2 | #70, #71 | F-07 management, F-08 grading | #89, #92 (2 rounds each) | James → Kan | 25 Nov |
| Lab 7 | #82..#88 | CR-01 24 h grace window, maintenance evidence | #90, #91, #93, #98, #99, #101, #102 | Kan ↔ James | 25–27 Nov |
| 2 | #73, #74, #75 | Regression, release `v0.2.0`, docs | #94, #95, #96 (→ `main`), #97, #100 | Kan → James | 25–26 Nov |
| 3 | #103, #104, #105 | F-09, F-10, F-11 contracts | #112, #113, #114 | Kan → James; James → Kan | 27 Nov |
| 3 | #106, #107, #108 | F-09 board, F-10 report, F-11 hardening | #115, #116 (2 rounds), #117 | Kan → James; James → Kan | 27–28 Nov |
| 3 | #109, #110, #111 | Release candidate `v0.3.0-rc.1`, D2 docs and report | #118, #119 (→ `main`), #120, #121, #122 | Kan → James | 28–29 Nov |
| Final | #123, #124, #125 | NFR-06 load test, D3-01/D3-11 fix, secret-scan red/green | #133, #134, #135 | Kan → James | 4 Dec |
| Final | #126, #127 | Server `canEdit` (D-1), Vitest + audit | #136, #137 | James → Kan | 5 Dec |
| Final | #128 | Release `v1.0.0`, RS-01 | #138, #139 (→ `main`), #140 | Kan → James | 5 Dec |
| Final | #129, #130, #131 | Final UAT, final docs, demo video | #141, #142, #144 | James → Kan; Kan → James | 7–12 Dec |

{{fig docs/evidence/github/g09-project-board.jpg|**g09** · project board during Sprint 3 (29 Nov 2026): issues move Backlog → Started → PR Review → Done.}}

## B.3 Issue / PR chain 1 (Sprint 2): F-08 Grading

{{include docs/final/process-evidence.md|heading=Chain 1}}

Review excerpts (verbatim from GitHub, PR #92):

> **Review 1 (Kan, changes requested):** "If the state changes in another tab, the forms show the error but the page
> doesn't refresh, so the supervisor keeps seeing a form that can never succeed … Suggested fix: in
> `GradeForm.handleSubmit` (and in `RevisionRequestForm`), call `onSaved()` / `onReload()` when
> `err instanceof ApiError && err.status === 409`."

> **Review 2 (Kan, approved):** "`GradeForm` and `RevisionRequestForm` now call `onSaved()` on any `409` … ✅ Added as
> TEST-47 (e) … `npm test` gives 14 files, 131/131 passed."

{{figs docs/evidence/github/g01-issue-71.jpg|**g01** · issue #71 S2-05: assignee James, Branch section `feature/71-grading`, linked PR #92 and release. || docs/evidence/github/g02b-pr-92-merged.jpg|**g02b** · PR #92 merged into `staging` with the check passing.}}

{{fig docs/evidence/github/g02a-pr-92-changes-requested.jpg|**g02a** · PR #92 review round 1 by Kan: changes requested against the F-08 contract.}}

## B.4 Issue / PR chain 2 (Sprint 3): F-10 Supervisor summary report

{{include docs/final/process-evidence.md|heading=Chain 2}}

Screenshots of the chain on GitHub (taken 12 Dec 2026 by Kan; "2 weeks ago" is GitHub's relative time for 27–28 Nov):

{{figs docs/evidence/github/g10-issue-104.jpg|**g10** · issue #104 S3-C2 F-10 contract: assignee James, reviewer Kan, Branch section `docs/104-f10-contract`, status Done, linked PR #113. || docs/evidence/github/g12-issue-107.jpg|**g12** · issue #107 S3-02 F-10 code: assignee James, branch `feature/107-supervisor-report` cut after #104, linked PR #116, release `v1.0.0`.}}

{{figs docs/evidence/github/g11a-pr-113-review-round1.jpg|**g11a** · PR #113 round 1 (Kan, commit `306fa29`): request changes, 3 should-fix items (403 message, clean-slate fixtures, AC-60 untested). || docs/evidence/github/g11b-pr-113-approved-merged.jpg|**g11b** · PR #113 round 2 (Kan, `711afc0`): approve, every round-1 point fixed; merged into `staging` as `9e72d4b`.}}

{{figs docs/evidence/github/g13a-pr-116-changes-requested.jpg|**g13a** · PR #116 round 1 (Kan, head `0d96d3e`): changes requested; supervisor header overflows at 375/390 px and hides **Log out** (D3-08). || docs/evidence/github/g13b-pr-116-approved.jpg|**g13b** · PR #116 round 2 (Kan, head `eb3973e`): approve; both should-fix items done, shared `toBoardCard`.}}

## B.5 Contributions of both students and AI-use declaration

The contribution table and the AI-use declaration are stated once here; other sections refer to this page. The known
limitations are stated once in D.7 and D.8.

{{include docs/final/contributions.md}}
