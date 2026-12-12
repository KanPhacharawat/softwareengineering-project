# CPMS Final Demo v1.0.0 — Timestamps (FD-09 #131, PDF Part E)

| Item | Value |
|---|---|
| Title | `CPMS Final Demo v1.0.0 — CPE 334 Theme 6 (Phacharawat & Chaiyaphoom)` |
| YouTube (Unlisted) | https://www.youtube.com/watch?v=N6OKDgfBA_M |
| Assessed release | `v1.0.0` (commit `8dbafcc` on `main`), Cloud Run service `cpms` |
| Live URL | https://cpms-wpsgfzameq-as.a.run.app |
| Repository | https://github.com/KanPhacharawat/softwareengineering-project |
| Duration | 2:48 (168.5 s, limit 4:00) |
| File | [cpms-final-demo-v1.0.0.mp4](cpms-final-demo-v1.0.0.mp4) (1280x720, H.264 + AAC, 7.6 MB) |
| Presenters | Phacharawat Eakgawatphokhin (67070503426) and Chaiyaphoom Chenchirotphiphat (67070503410), together on camera |
| Edited in | invideo ([project](https://invideo.io/@chaiyaphooms-workspa/cpms-final-demo-v1-0-0-cpe-334-theme-6)) |
| Screen clips | recorded with [`web/demo-video/record-demo.mjs`](../../web/demo-video/record-demo.mjs) on the live app |

## Timestamp index (also YouTube chapters)

```text
0:00 Introduction: team, theme, release v1.0.0
0:22 Deployed version (GitHub release v1.0.0, Cloud Run)
0:33 Sprint 1 journey: milestone, submission, feedback, lock (BR-07)
0:57 Sprint 2 journey: revision request, resubmission v2, history, grade (BR-12)
1:20 Sprint 3: progress board and supervisor report
1:35 Business rule BR-06 grace window (marked late)
1:44 Rule rejection: 422 DEADLINE_PASSED
1:52 Access control: student 403 / 404
2:03 Persistence after re-login (Cloud SQL PostgreSQL)
2:14 Closing: completion summary and known limitations
```

## Part E requirements → where in the video

| Requirement (final spec 3.5) | Time | Evidence on screen |
|---|---|---|
| Both students present together | 0:03–0:22, 2:14–2:48, camera inset throughout | same room, same frame |
| Deployed version identified | 0:22–0:33 | GitHub Release `v1.0.0` page (commit `8dbafcc`, Cloud Run revision and image named in the release text), then the live URL |
| Major workflows across 3 sprints | 0:33–1:35 | F-03/F-04/F-05, F-06/F-08, F-09/F-10 |
| Important business rule | 0:50, 1:35–1:44 | BR-07 lock, BR-06 grace window ("Submitted late at") |
| Rejected / failure case | 1:44–2:03 | API `422 DEADLINE_PASSED`, `403 FORBIDDEN`, `404 NOT_FOUND` from the student's session |
| Persisted result | 2:03–2:14 | log out, log in, versions 1–2, feedback and grade 88 still shown |
| Completion and known limitations | 2:14–2:48 | F-01..F-11 complete; NFR-06 load test FAIL 5/7 (D3-01, D3-11) |

Timestamps checked against the video file on 12 Dec 2026: each one is the first second where the segment's on-screen
label appears (labels change at 22, 33, 57, 80, 95, 104, 112, 123 s; closing camera shot from 134 s).
