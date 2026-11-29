## X.1 Sprint 1 test design (STS 1.1) and project Definition of Done

Sprint 1 test IDs (TEST-00a..TEST-27, TEST-U01..TEST-U03, TEST-E2E-01/02) are used by the continuity evidence in Part
A and by the traceability matrix. STS 1.1 also holds the Lab 7 CR-01 tests (TEST-U08, TEST-52..TEST-56,
TEST-E2E-08) that maintain F-03/F-04. The project-wide Definition of Done applies to every feature in addition to the
feature-specific DoD inside each contract.

{{include docs/sprints/sprint-1/sts.md}}

{{include docs/sprints/sprint-1/dod.md}}

## X.2 Sprint 2 and Sprint 3 issue and pull-request index

All work after `v0.1.0` went through an Issue, a work branch cut from `staging`, a PR into `staging` reviewed by the
other student with CI green, and a release PR `staging` → `main`. Assignee = the student responsible for the work.

| Issue | Title (short) | Assignee | PR(s) → `staging` | PR author → reviewer | Merged (UTC) |
|---|---|---|---|---|---|
| #55 | F-06 part 1 original submitter (Lab 6 UF-03) | Kan | #58 | Kan → James | 19 Nov |
| #61 / #72 | UF-EX-01 teammate lock; TEST-27 port | Kan / James | #62 (`lab6-exercise`), #65 | Kan → James | 20 Nov, 23 Nov |
| #63 | S2-C1 F-06 contract v0.2 | Kan | #76 | Kan → James | 21 Nov |
| #64 | S2-C2 F-07 contract | James | #77 | James → Kan | 22 Nov |
| #66 | S2-C3 F-08 contract | James | #78 | James → Kan | 23 Nov |
| #67 | S2-01 F-06a revision request | Kan | #79 | Kan → James | 23 Nov |
| #68 | S2-02 F-06b resubmission | Kan | #80 | Kan → James | 23 Nov |
| #69 | S2-03 F-06c history | Kan | #81 | Kan → James | 23 Nov |
| #70 | S2-04 F-07 milestone edit/close | James | #89 | James → Kan | 25 Nov |
| #71 | S2-05 F-08 grading | James | #92 | James → Kan | 25 Nov |
| #82–#84 | Lab 7 CR-01 request, contract, implementation | Kan | #90, #91, #93 | Kan → James | 25 Nov |
| #73 | S2-07 Sprint 2 regression | Kan | #94 | Kan → James | 25 Nov |
| #74 | S2-08 release v0.2.0 | Kan | #95, #96 (→ `main`), #97 | Kan → James | 25–26 Nov |
| #75 | S2-09 Sprint 2 docs | Kan | #100 | Kan → James | 26 Nov |
| #85–#88 | Lab 7 deploy evidence, metrics, readiness, report | Kan / James (#86) | #98, #101, #99, #102 | Kan ↔ James | 26–27 Nov |
| #103 | S3-C1 F-09 contract | Kan | #112 | Kan → James | 27 Nov |
| #104 | S3-C2 F-10 contract | James | #113 | James → Kan | 27 Nov |
| #105 | S3-C3 F-11 contract | Kan | #114 | Kan → James | 27 Nov |
| #106 | S3-01 F-09 progress board | Kan | #115 | Kan → James | 27 Nov |
| #107 | S3-02 F-10 supervisor report | James | #116 | James → Kan | 28 Nov |
| #108 | S3-03 F-11 hardening | Kan | #117 | Kan → James | 28 Nov |
| #109 | S3-04 release candidate v0.3.0-rc.1 | Kan | #118, #119 (→ `main`), #120 | Kan → James | 28–29 Nov |
| #110 | S3-05 D2 docs | Kan | #121 | Kan → James | 29 Nov |
| #111 | S3-06 this report | Kan | report PR | Kan → James | 29 Nov |

Release PRs into `main`: #21 (`v0.1.0`), #35/#38/#40 (Lab 5), #96 (`v0.2.0`), #119 (`v0.3.0-rc.1`).

## X.3 Team contributions

| Area | Phacharawat (Kan, Student A) | Chaiyaphoom (James, Student B) |
|---|---|---|
| Sprint 2 contracts | F-06 v0.2 (#63); reviewed F-07 and F-08 contracts (2 rounds each) | F-07 (#64), F-08 (#66); reviewed F-06 contract |
| Sprint 2 code | F-06 parts 1–4 (#55, #67, #68, #69); Lab 7 CR-01 (#84); regression (#73) | F-07 (#70), F-08 (#71), TEST-27 port issue (#72); reviewed every Kan PR |
| Sprint 2 release | release branch, notes, Cloud SQL backup, post-deploy checks, tag `v0.2.0` | release review, approved and merged release PR #96 (triggered the deploy) |
| Sprint 3 contracts | F-09 (#103), F-11 (#105); reviewed F-10 (2 rounds) | F-10 (#104); reviewed F-09 and F-11 (changes requested, then approved) |
| Sprint 3 code | F-09 (#106), F-11 (#108); reviewed F-10 code (2 rounds, D3-08) | F-10 (#107); reviewed F-09 and F-11 code |
| Release candidate | RC branch, regression, post-deploy checks r01..r16, tag `v0.3.0-rc.1` | review and merge of #118/#119/#120, Cloud SQL backup before release, owns the GCP project |
| Docs and report | SRS/SDS/features/traceability/status (#75, #110), this report (#111) | Lab 7 metrics (#86); reviews the D2 PDF before submission; UAT re-test and video owner for 12 Dec |

Commits authored as "Claude" in the history were made by Kan's coding agent (Claude Code) and pushed with Kan's GitHub
account; Kan is responsible for them and every one of them went through a PR reviewed by James.

## X.4 AI-use declaration

Both students used AI coding assistants under their own direction, in every step of the process (contracts, tests,
code, reviews, evidence, documents). The two tools use different models.

| Student | Tool | Used for |
|---|---|---|
| Phacharawat (Kan) | **Claude Code** (Anthropic) | drafting contracts, SRS/SDS/traceability updates and this report; writing tests and implementation for Kan's issues; running test suites and collecting evidence files; drafting review comments that Kan then checked and posted; driving the browser for post-deploy checks while Kan typed the passwords |
| Chaiyaphoom (James) | **Antigravity** (Google) | the same kinds of work for James's issues: F-07, F-08, F-10 contracts and code, tests and evidence, Lab 7 metrics, and James's reviews of Kan's pull requests |

- **Not delegated:** scope and design decisions (each contract's "Design decisions" section records who agreed),
  approving and merging pull requests, production releases and backups, and typing passwords for live checks.
- **How AI output was checked:** every change went through a pull request with CI and a review by the other student
  (Part B.1, C.1, X.2); tests were run on the recorded commits; the critical journeys were observed in the browser on
  the deployed revision by a student.
- No real personal data, real passwords, tokens or production secrets were given to either assistant or included in
  this PDF. All data shown is synthetic (seed users `s1`..`s6`, `sup1`, `sup2`; example links).

## X.5 How this PDF was built

Source: `docs/reports/deliverable-2/` (`part-a.md` … `part-e.md`, `appendix.md`, `build.py`, `render.cjs`,
`pages.py`, `style.css`). `build.py` embeds the repository documents, evidence files, test code and diffs directly from
the working tree and from git at the commits named in each caption, renders Mermaid diagrams, and prints with
Chromium; page numbers in the contents come from a first pass. Command: `python3 docs/reports/deliverable-2/build.py`.
