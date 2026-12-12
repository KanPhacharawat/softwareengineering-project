# Contribution table and AI-use declaration

Version 1.1, 2026-12-12 (FD-10 #132: counts refreshed after FD-09, demo video and its AI use added). Version 1.0,
2026-12-07 (FD-08 #130, Final Part B). Counts come from the GitHub API on 12 Dec 2026 for
`KanPhacharawat/softwareengineering-project` (all Issues and PRs, any state) and from `git log` on `staging` `24ea3bd`.

| Student | ID | GitHub |
|---|---|---|
| Student A: Phacharawat Eakgawatphokhin (Kan) | 67070503426 | `KanPhacharawat` |
| Student B: Chaiyaphoom Chenchirotphiphat (James) | 67070503410 | `maneejames` |

## Counts by GitHub account

| Item | Kan | James | Notes |
|---|---|---|---|
| Issues created | 62 | 8 | Kan wrote most sprint issue sets (S2, S3, Lab 7, FD-01..FD-10) after the pair planning |
| Issues assigned | 48 | 24 | 2 issues assigned to both |
| PRs opened | 56 (52 merged) | 17 (15 merged) | includes release PRs `staging` → `main` (all opened by Kan) |
| PRs reviewed (distinct PRs) | 15 | 52 | each PR is reviewed by the other student; nobody approved their own PR |
| Review rounds: changes requested / approved / comment | 12 / 11 / 2 | 9 / 53 / 1 | Kan's reviews were longer with several rounds (for example PR #78, #89, #92, #116); James reviewed almost every PR Kan opened |
| Non-merge commits on `staging` | 4 as `KanPhacharawat`, 104 as `Claude` | 35 as `maneejames` | Commits authored as `Claude` were made in Kan's sessions with Claude Code and pushed from Kan's account (see the AI-use declaration) |

## Work by area

| Area | Kan (author) | James (author) | Review |
|---|---|---|---|
| Docs baseline (SRS, features, SDS, plan, DoD, STS) | pair | pair | pair |
| Sprint 1 features | F-00 (PR #15), F-01 (PR #16), F-02 (PR #17) | F-03 (PR #18), F-04 (PR #19), F-05 (PR #20) | other student |
| Lab 5 delivery | Docker, CI, deploy workflow, release PRs #35, #38, #40 | GCP project owner (Cloud Run, Cloud SQL, WIF) | James / Kan |
| Lab 6 UAT | triage and fixes: UAT text (PR #57), original submitter #55 (PR #58), controlled defect exercise and fix UF-EX-01 (PRs #60, #62, #65) | UAT defect template and cases UAT-01..06 (PRs #50, #51), handoff package | other student |
| Sprint 2 | F-06 contract and parts 1..4 (PRs #58, #76, #79, #80, #81); TEST-27 port, S2-07 regression; release v0.2.0 | F-07 contract and code (PRs #77, #89); F-08 contract and code (PRs #78, #92) | other student |
| Lab 7 | CR-01 change request, impact, TDD fix (#82..#84), deploy evidence, readiness, report | metrics L7-05 (PR #101) | other student |
| Sprint 3 | F-09 contract and code (PRs #112, #115); F-11 contract and code (PRs #114, #117); release candidate v0.3.0-rc.1; D2 docs and report | F-10 contract and code (PRs #113, #116) | other student |
| Final delivery | FD-01 load test, FD-02 fix, FD-03 secret-scan evidence, FD-06 release v1.0.0 + RS-01, FD-08 final docs, FD-10 final report | FD-04 server `canEdit` (PR #136), FD-05 Vitest + audit (PR #137), FD-07 Final UAT coordination with PMELS (PR #141) | other student |
| Demo video (FD-09) | shoot plan and script, screen clips recorded with the Playwright script (PR #144), co-presenter | recording and editing, co-presenter, YouTube upload | both on camera; James approved PR #144 |

## AI-use declaration

| Who | Tool | Used for | Human control |
|---|---|---|---|
| Kan | Claude (Anthropic) through Claude Code | Reading the code base, drafting contracts and documents, writing code and tests (TDD red then green), running test suites and load tests, drafting PR reviews of James's PRs, release checklists. Commits it wrote are authored `Claude <noreply@anthropic.com>` and pushed from Kan's account | Kan assigned each task, answered design questions before work started, decided every scope and acceptance question, typed every password and ran every production command (backup, restart, tag) himself, and posted reviews under his own name after reading them |
| Kan (demo video) | Claude through Claude Code | Drafting the video shoot plan and script; writing the Playwright script `web/demo-video/record-demo.mjs` that recorded the screen clips of the demo on the live site | Kan ran the script on his own computer and typed the password himself; both students presented on camera |
| James | Antigravity (Google) | Coding help for his features, labs and documents; help preparing and editing the demo video (FD-09) | James reviewed and committed his own changes |
| PMELS UAT (Tana Udompornkul) | Claude, as a note-taker in the browser | Carrying out and recording the written UAT steps while Tana watched and signed in | Tana typed every sign-in, decided PASS / FAIL for every case and signed the acceptance (Section 6 of [final-retest-v1.0.0.md](../uat/final-retest-v1.0.0.md)); the result is the partner team's decision, not the product team's |

No AI output was accepted without a passing test run, a teammate review on GitHub, or both. No secret or real
personal data was given to an AI tool; all accounts and data are synthetic.
