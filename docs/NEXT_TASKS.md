# Next Tasks

Ordered backlog. Only the first unchecked task should be `IN_PROGRESS` at any time.

## Now — v0.1.0 rendering foundation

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
- [ ] v0.6.0 Arabic RTL overlays and subtitles.
- [ ] v0.7.0 audio engine and narration sync.
- [ ] v0.8.0 automatic montage.
- [ ] v0.9.0 episode director.
- [ ] v1.0.0 first complete episode.

## Blocked

Nothing is blocked. The engine has simply not been started.
