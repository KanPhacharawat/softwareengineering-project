## X.1 Sprint 3 status record and final closure

The Sprint 3 status document, closed on `v1.0.0` (section 7 lists what happened to every D2 open item).

{{include docs/sprints/sprint-3/status.md|section=7}}

## X.2 UAT case definitions (UAT-01 to UAT-08)

The cases the partner team executed on `v1.0.0` (results in D.6). Written by the product team in Lab 6 (UAT-01..06)
and for the final delivery (UAT-07, UAT-08).

{{include docs/uat/UAT-01-normal-journey.md}}

{{include docs/uat/UAT-02-business-rule-boundary-validation.md}}

{{include docs/uat/UAT-03-business-rule-submission-lifecycle.md}}

{{include docs/uat/UAT-04-forbidden-role-ownership.md}}

{{include docs/uat/UAT-05-state-persistence-multitenancy.md}}

{{include docs/uat/UAT-06-auth-session-lifecycle.md}}

{{include docs/uat/UAT-07-progress-board.md}}

{{include docs/uat/UAT-08-supervisor-report.md}}

## X.3 How this PDF was built

Source: `docs/reports/final/` (`part-a.md` … `part-e.md`, `appendix.md`, `build.py`, `render.cjs`, `pages.py`,
`style.css`), the same pipeline as the Deliverable 1, Lab 7 and Deliverable 2 reports. `build.py` embeds the repository
documents, evidence files, test code (from git at tag `v1.0.0`) and screenshots directly, renders Mermaid diagrams and
prints with Chromium; the page numbers in the contents come from an earlier pass. Command:
`python3 docs/reports/final/build.py`. Video stills `v01`..`v10` are frames taken with `ffmpeg` from
`docs/video/cpms-final-demo-v1.0.0.mp4` at the stated times.
