# TEST-SEC-01 in CI (AC-66, NFR-08), FD-03 #125

Date: 2026-12-04. Workflow: `CI & Docker Build` (`.github/workflows/ci-docker.yml`), job `test-and-docker`,
step "Secret scan (gitleaks)", gitleaks 8.28.0 (SHA-256 pinned). Both runs started with `workflow_dispatch`.

| Half | Branch / commit | Run | Secret scan step | Result |
|---|---|---|---|---|
| Red | `scratch/125-planted-secret` @ `f0ff7c4` (staging `edf5b0f` + file `planted-fake-secret.env` with a synthetic `FAKE_TEST_ONLY_api_key`) | [47367688828](https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/47367688828) | failure, exit 1: `RuleID: generic-api-key`, `File: planted-fake-secret.env`, `Commit: f0ff7c4`, "125 commits scanned", "leaks found: 1"; later steps skipped | PASS (scan blocks the job) |
| Green | `test/125-secret-scan-ci` @ `edf5b0f` (= staging), after the planted commit was removed from the remote | [47367890850](https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/47367890850) | success | PASS (no leaks on the repository) |

The value was synthetic (not a real credential, not a provider key format) and the secret was redacted in the log (`--redact`).

## Finding: the scan covers every branch

gitleaks `git` mode scans `git log --all`, and the checkout uses `fetch-depth: 0`, so the planted commit was
seen by every CI run while the scratch branch held it. Run [47367709170](https://github.com/KanPhacharawat/softwareengineering-project/actions/runs/47367709170) on the clean branch
`test/125-secret-scan-ci` (started 7 s after the red run) also failed on the same finding in `f0ff7c4`.
This is the intended behaviour (a leaked secret anywhere in the pushed history blocks CI), and it means a planted
secret must be removed from the remote right after the red run. No other PR ran CI in that window (15:41:57 to 15:43:30 UTC).

## Clean-up

- 15:43 UTC: `scratch/125-planted-secret` force-moved back to `edf5b0f` (staging), so `f0ff7c4` is no longer
  reachable from any branch. Green run 47367890850 above confirms the scan is clean again.
- Branch deletion is done by Kan in the GitHub UI (Branches page); the branch was never merged and has no PR.
