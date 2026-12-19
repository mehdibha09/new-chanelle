# Known Issues

Open problems, limitations and unverified assumptions. Nothing here is a defect report unless the
status says `CONFIRMED`.

| ID | Area | Description | Severity | Status |
|---|---|---|---|---|
| K001 | Verification | Nine unit tests and production build pass; six final-quality frames visually reviewed; final MP4 verified by FFprobe. | Info | RESOLVED (2026-12-19) |
| K002 | Graphics | Bundled headless Chromium runs WebGL2 via ANGLE/SwiftShader. NVIDIA hardware acceleration on the creator's GTX 1650 remains unverified. | High | PARTIAL — SOFTWARE PATH TESTED |
| K003 | Encoding | Static FFmpeg `libx264` export is tested. `h264_nvenc` availability on the creator's GPU remains unverified. | Medium | PARTIAL — SOFTWARE ENCODE TESTED |
| K004 | Performance | Final 180-frame software-render test completed in about 46 seconds (~3.9 fps); throughput on the GTX 1650 is still unknown. | Medium | PARTIAL — SWIFTSHADER BASELINE |
| K005 | Storage | Root filesystem is 80% full (68 GB free). Long episode renders and caches could exhaust it. | Medium | OPEN |
| K006 | Determinism | Screenshot capture via Playwright may be affected by font loading and async texture decode; readiness gates are required. | Medium | MITIGATION PLANNED |
| K007 | Arabic | IBM Plex Sans Arabic is not yet bundled; RTL shaping in canvas overlays is untested. | Medium | PENDING |
| K008 | Physics | No physics engine is integrated; all deformation is illustrative and must be labelled as such. | Low | BY DESIGN |
| K009 | Assets | No GLB models exist; animals and anatomy episodes are not producible yet. | Low | PENDING |
| K010 | Scripts | Doctor/capture/render scripts exist; benchmark and scene validation scripts are still pending. | Info | OPEN |

## Rules

- `NOT CHECKED` means no evidence was collected. It never means "probably fine".
- When an issue is fixed, keep the row and mark it `RESOLVED` with the date and commit.
