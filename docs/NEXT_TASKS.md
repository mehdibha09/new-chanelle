# Next Tasks

Ordered backlog. Only the first unchecked task should be `IN_PROGRESS` at any time.

## Now — v0.1.0 rendering foundation

- [ ] Install dependencies: `three`, `typescript`, `vite`, `playwright`, `@types/node`, `ffmpeg-static`.
- [ ] `src/core/Renderer.ts` — WebGL2 renderer, 1920×1080, shadow map, pixel ratio 1.
- [ ] `src/core/CameraManager.ts` — orthographic camera with named presets.
- [ ] `src/core/LightingManager.ts` — hemisphere + directional light, soft shadows.
- [ ] `src/core/MaterialLibrary.ts` — cached materials for the visual DNA palette.
- [ ] `src/core/TimelineManager.ts` — scene time, frame conversion, easing helpers.
- [ ] `src/objects/` — bridge deck, support, truck, wheel, force arrow.
- [ ] `src/scenes/demo.ts` — 6-second bridge load test.
- [ ] `src/main.ts` — preview UI (play, pause, restart, step, scrub, quality).
- [ ] `scripts/doctor.mjs` — environment, GPU, WebGL renderer, NVENC detection.
- [ ] `scripts/capture.mjs` — screenshots at given timestamps.
- [ ] `scripts/render.mjs` — deterministic frame capture → FFmpeg stream.
- [ ] `scripts/benchmark.mjs` — measured FPS and encode throughput.
- [ ] `scripts/validate.mjs` — schema and asset validation.
- [ ] `npm run` scripts for every implemented command.
- [ ] Render `renders/previews/EP000-preview.mp4` and `renders/final/EP000-final.mp4`.
- [ ] Capture and inspect frames at 0.0, 1.5, 3.0, 4.0, 5.0 and the last valid frame.
- [ ] Update `docs/PROJECT_STATUS.md`, `docs/KNOWN_ISSUES.md`, `CHANGELOG.md`.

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
