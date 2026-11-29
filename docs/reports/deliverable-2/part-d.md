## D.1 Baseline versions and what changed since Deliverable 1

All four baseline documents are embedded in full below, at the versions merged for this checkpoint (#110, PR #121).

| Document | D1 version | D2 version | Main changes | Where the history is kept |
|---|---|---|---|---|
| SRS (`docs/srs.md`) | 1.0 | **1.3** | FR-11..FR-19 and BR-10..BR-13 detailed by the Sprint 2/3 contracts; BR-06 v2 (Lab 7 CR-01); BR-07/BR-08 per version; decisions D-10..D-19; NFR-06 measured as p97.5 | version table in the document + Git |
| Feature inventory (`docs/features.md`) | 1.0 | **1.2** | Status column per release; F-06 split into parts 1–4; F-09..F-11 status from `v0.3.0-rc.1` | change log in the document |
| System-Level SDS (`docs/system-sds.md`) | 1.0 | **1.3** | Lab 5 single-container delivery, data model for versions / revision requests / grades / close, new endpoints and error codes, board and report read models | version table in the document |
| Traceability (`docs/traceability.md`) | 1.0 | **3.0** | New layout (2.0), per-AC table AC-01..AC-67, test index with the actual test names, coverage gaps, approved changes | Git (`git show 4b4b7e0:docs/traceability.md` for the 1.x layout) |

Since the matrix was written, the same 149 server tests and 29 Playwright tests were run again on the tag commit
`8fd20e5` itself (E.2), with 0 failed and 0 skipped, so every row marked "pass on `ab469db`" also holds on the
submitted commit.

## D.2 Software Requirements Specification (SRS 1.3)

{{include docs/srs.md}}

## D.3 Feature inventory (1.2)

{{include docs/features.md}}

## D.4 Requirements traceability matrix (3.0) and coverage gaps

One matrix for every FR, BR and important NFR: requirement → feature/responsibility → sprint → AC or NFR verification
→ planned test → actual test file and name or measurement → result and version. It is followed by the explicit
coverage gaps (not measured, tested in part, final verification not run, UAT re-test, manual only, superseded), the
per-AC status for AC-01..AC-67 (implemented? verification run and passed?), the test index with the exact test names
in code, and the log of approved changes. "Done" is never used for an unexecuted test.

{{include docs/traceability.md}}

## D.5 System-Level Software Design Specification (SDS 1.3)

{{include docs/system-sds.md}}

## D.6 Three-sprint plan

The original allocation from Deliverable 1, unchanged in scope: Sprint 1 F-00..F-05, Sprint 2 F-06..F-08, Sprint 3
F-09..F-11. No required feature was moved between sprints.

{{include docs/sprints/plan.md}}
