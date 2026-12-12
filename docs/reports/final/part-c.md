## C.1 Software Requirements Specification (final, SRS 2.0)

The complete final SRS, embedded from the repository. Requirement IDs (FR, BR, NFR), decisions (D-xx) and the change
history are used throughout the report. Results per requirement are in the matrix in C.8.

{{include docs/srs.md}}

## C.2 Feature inventory (final, 2.0)

{{include docs/features.md}}

## C.3 System-Level Software Design Specification (final, SDS 2.0) and UI design

{{include docs/system-sds.md}}

{{include docs/design.md}}

## C.4 Three-sprint plan

{{include docs/sprints/plan.md}}

## C.5 Feature contracts, Sprint 1 (F-00 to F-05)

Each contract holds the scope, API, rules, acceptance criteria (AC), the feature test specification (test IDs) and
the feature Definition of Done, with its version history. Contracts were committed before code (C.7 DoD 1, B.3, B.4).

{{include docs/sprints/sprint-1/F-00-project-setup.md}}

{{include docs/sprints/sprint-1/F-01-authentication.md}}

{{include docs/sprints/sprint-1/F-02-authorization.md}}

{{include docs/sprints/sprint-1/F-03-milestones.md}}

{{include docs/sprints/sprint-1/F-04-submission.md}}

{{include docs/sprints/sprint-1/F-05-feedback.md}}

## C.6 Feature contracts, Sprint 2 and Sprint 3 (F-06 to F-11)

{{include docs/sprints/sprint-2/F-06-revision-history.md}}

{{include docs/sprints/sprint-2/F-07-milestone-management.md}}

{{include docs/sprints/sprint-2/F-08-grading.md}}

{{include docs/sprints/sprint-3/F-09-progress-board.md}}

{{include docs/sprints/sprint-3/F-10-supervisor-report.md}}

{{include docs/sprints/sprint-3/F-11-hardening.md}}

## C.7 Software test specification (STS) and project Definition of Done

{{include docs/sprints/sprint-1/sts.md}}

{{include docs/sprints/sprint-1/dod.md}}

## C.8 Final requirement-to-verification results matrix (traceability 4.0)

Requirement → feature → sprint → AC → test → result → version, one row per requirement, then the per-AC status, the
coverage gaps and the index of actual test names in the code. Totals: 67 AC, 65 PASS on `v1.0.0`, 1 FAIL (AC-63,
NFR-06), 1 superseded (AC-13).

{{include docs/traceability.md}}
