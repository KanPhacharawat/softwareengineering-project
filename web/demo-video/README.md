# Demo video screen clips (FD-09 #131)

`record-demo.mjs` records the screen clips of the final demo video against the deployed `v1.0.0`, one `.webm`
file per clip in `web/demo-video/out/` (not committed). It uses the Playwright already installed for the E2E tests.
People on camera, the voice-over and the Cloud Run console clip (S01b) are recorded by the team.

```powershell
cd web
npx playwright install chromium          # only if Playwright's Chromium is not installed yet
$s = Read-Host -AsSecureString 'Seed password'
$env:CPMS_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))
node demo-video/record-demo.mjs
Remove-Item Env:CPMS_PASSWORD
```

Optional: `$env:RUN_TAG=' (take 2)'` for a retake (new milestone titles), `$env:HEADLESS='1'`, `$env:SLOWMO='200'`.

What it does on the live app (synthetic seed accounts `sup1` and `s1`, Team Alpha):

| Clip | Role | Shows |
|---|---|---|
| S01a | none | GitHub Release `v1.0.0` page, then the live login page |
| S02 | sup1 | create `Final demo milestone` |
| S03 | s1 | submit version 1 |
| S04 | sup1 | feedback |
| S05 | s1 | feedback visible, "Locked after feedback" (BR-07) |
| S06 | sup1 | request revision |
| S07 | s1 | resubmit version 2, history v1 + v2 |
| S08 | sup1 | feedback on v2, grade 88 |
| S09 | s1 | progress board |
| S10 | sup1 | supervisor report |
| S11 | s1 | submit after the due time inside the 24 h grace window: "Late" (BR-06 v2) |
| S12 | s1 | missed milestone: "Submission closed" + real API response `422 DEADLINE_PASSED` (falls back to a closed milestone, `409 MILESTONE_CLOSED`, if Alpha has no missed milestone) |
| S13 | s1 | `/reports` forbidden + API `403` (supervisor report) and `404` (other team's board) |
| S14 | s1 | log out, log in again, version 1/2, feedback and grade still there |

Before the clips it creates (not recorded) `Grace window demo`, due a few minutes later, and waits for that due time
before S11. Tested end to end on a local stack (dev server + seeded PostgreSQL) on 12 Dec 2026.
