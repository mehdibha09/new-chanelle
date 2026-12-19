# Next Tasks

Ordered backlog. Only the first unchecked task should be `IN_PROGRESS` at any time.

## Now — complete EP001 YouTube-quality cut

- [x] Expand animation into narration-matched visual beats; fix book drop state reset; align fold geometry and infographic.
- [x] Remove burned-in narration sentences; retain concise Arabic scene labels/question cue and optional SRT sidecar.
- [x] Improve book/page model, contact-sheet QA, and synchronized SFX positions.
- [x] Test narration/effects-only mix levels and metadata.
- [ ] Recheck all representative frames after final motion revisions and revise if needed.
- [ ] Run end-to-end listening and subtitle/audio synchronization checks on the muxed file.
- [ ] When the creator allows rendering again, produce draft → review → final 1920×1080 30 fps export and verify with FFprobe.
- [ ] Create final thumbnail asset, attach YouTube chapters/captions, and receive creator approval before any upload/publication.

## Backlog — v0.1.0 rendering foundation

- [x] Install dependencies: `three`, `typescript`, `vite`, `playwright`, `@sparticuz/chromium`, bundled FFmpeg/FFprobe, and type packages.
- [x] `src/core/Renderer.ts` — WebGL renderer, quality profiles, shadow map, pixel ratio 1.
- [x] `src/core/CameraManager.ts` — orthographic camera with named presets.
- [x] `src/core/LightingManager.ts` — hemisphere + directional light, soft shadows.
- [x] `src/core/MaterialLibrary.ts` — cached materials for the visual DNA palette.
- [x] `src/core/TimelineManager.ts` — deterministic scene time, frame conversion, tracks.
- [x] `src/objects/` — bridge deck, support, truck, wheel, force arrow, ground, grid.
- [x] `src/scenes/demo.ts` — 6-second illustrative bridge load test.
- [x] `src/main.ts` — preview UI (play, pause, restart, step, scrub, quality).
- [x] `scripts/doctor.mjs` — Node, FFmpeg, FFprobe, Chromium WebGL2 checks.
- [x] `scripts/capture.mjs` — screenshots at default or supplied timestamps.
- [x] `scripts/render.mjs` — deterministic frame capture → H.264 + AAC mux, profile-aware export and FFprobe validation.
- [x] `scripts/generate-audio.mjs` — deterministic truck-roll, load-impact and bridge-strain SFX for preview and export.
- [ ] `scripts/benchmark.mjs` — measured FPS and encode throughput.
- [ ] `scripts/validate.mjs` — schema and asset validation.
- [x] npm scripts for implemented commands, including browser-based render determinism test.
- [x] Render preview/final MP4 (final verified at 1920×1080, 30 fps, H.264).
- [x] Capture frames at 0.0, 1.5, 3.0, 4.0, 5.0 and the last valid frame; visually inspect beginning/end and load contact.
- [x] Update project status and changelog.

## Next — v0.2.0 JSON scene engine

- [ ] `schemas/episode.schema.json`, `scene.schema.json`, `animation.schema.json`.
- [ ] `SceneManager` loads scenes from JSON; validation errors are descriptive.
- [ ] `episodes/EP000-demo-bridge/episode.json` drives the demo.
- [ ] Scene-by-scene render with cache manifest.

## Later

- [ ] v0.3.0 component library expansion.
- [ ] v0.4.0 animation library expansion.
- [ ] v0.5.0 educational graphics (arrows, measurements, stress maps).
- [x] v0.6.0 Arabic RTL overlays and subtitles (EP001 implementation; reusable toolkit remains future work).
- [x] v0.7.0 audio preview/export integration for EP001 (final-mux verification remains pending).
- [ ] v0.8.0 automatic montage.
- [ ] v0.9.0 episode director.
- [ ] v1.0.0 first complete episode.

## Blocked

- Updated EP001 full-video render is paused because the creator requested rendering stop. Resume only after creator approval.
