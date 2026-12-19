# Known Issues

Open problems, limitations and unverified assumptions. Nothing here is a defect report unless the
status says `CONFIRMED`.

| ID | Area | Description | Severity | Status |
|---|---|---|---|---|
| K001 | Verification | TypeScript/Vite build and four unit tests pass; browser screenshot and video export not verified in this sandbox because Chromium and FFmpeg are absent. | Info | OPEN |
| K002 | Graphics | Chromium hardware acceleration on Linux with NVIDIA is unverified. Headless may fall back to software rendering. | High | NOT CHECKED |
| K003 | Encoding | `h264_nvenc` availability and a successful test encode are unverified. | Medium | NOT CHECKED |
| K004 | Performance | Frame-capture throughput on the GTX 1650 is unknown; render-time estimates cannot be given yet. | Medium | NOT CHECKED |
| K005 | Storage | Root filesystem is 80% full (68 GB free). Long episode renders and caches could exhaust it. | Medium | OPEN |
| K006 | Determinism | Screenshot capture via Playwright may be affected by font loading and async texture decode; readiness gates are required. | Medium | MITIGATION PLANNED |
| K007 | Arabic | IBM Plex Sans Arabic is not yet bundled; RTL shaping in canvas overlays is untested. | Medium | PENDING |
| K008 | Physics | No physics engine is integrated; all deformation is illustrative and must be labelled as such. | Low | BY DESIGN |
| K009 | Assets | No GLB models exist; animals and anatomy episodes are not producible yet. | Low | PENDING |
| K010 | Scripts | Doctor/capture/render scripts exist; benchmark and scene validation scripts are still pending. | Info | OPEN |

## Rules

- `NOT CHECKED` means no evidence was collected. It never means "probably fine".
- When an issue is fixed, keep the row and mark it `RESOLVED` with the date and commit.
