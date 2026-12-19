# Architecture

## Purpose

Builder Engine turns structured episode data into deterministic Three.js frames and exports them as
an MP4 with audio. It is a production tool, not a web application.

## Data flow

```
episode.json + scenes/*.json
        │
        ▼
 SceneManager ── ObjectRegistry ── MaterialLibrary
        │
        ▼
 TimelineManager (time → state)
        │
        ▼
 Renderer.renderFrame(t)  ── CameraManager
        │                   └ LightingManager
        ▼
 Playwright frame capture (PNG)
        │
        ▼
 FFmpeg (H.264 + AAC) ──► renders/final/EP000-final.mp4
```

The narration is the master timing reference in later phases. For v0.1.0 the timeline is authored
directly in seconds.

## Layers

| Layer | Responsibility | Location |
|---|---|---|
| Core | Renderer, camera, lighting, materials, timeline | `src/core/` |
| Objects | Procedural object factories | `src/objects/` |
| Animations | Reusable animation functions | `src/animations/` |
| Overlays | Arabic text, arrows, measurements, highlights | `src/overlays/` |
| Scenes | Episode scene assembly | `src/scenes/` |
| Types | Shared TypeScript types and schemas | `src/types/` |
| Utils | Math, easing, hashing, timing | `src/utils/` |
| Scripts | CLI: doctor, capture, render, benchmark, validate | `scripts/` |
| Config | Hardware, visual style, rendering, audio | `config/` |
| Schemas | JSON Schema for episodes, scenes, animations | `schemas/` |

## Core contracts

```ts
interface RenderTarget {
  renderFrame(timeSeconds: number): void;
  readonly durationSeconds: number;
  dispose(): void;
}

interface QualityProfile {
  name: "draft" | "preview" | "final";
  width: number;
  height: number;
  fps: number;
  shadowMapSize: number;
  antialias: boolean;
}
```

Rules:

- `renderFrame(t)` is pure with respect to `t`: no accumulation, no wall clock.
- Object factories return a `THREE.Group` with named children; they do not animate.
- Animations are functions `(target, t, params) => void` applied by the timeline.
- Materials and geometries are registered and reused; disposal is explicit.
- Scene JSON validation is planned for v0.2.0. The initial v0.1.0 bridge demo is assembled in TypeScript; invalid timeline windows fail loudly.

## Preview vs export

- The preview page adds development controls (play, pause, restart, frame step, scrub, quality).
- In export mode (`?export=1`) all UI is hidden and only the canvas is rendered.
- The exporter seeks frame by frame: `t = frame / fps`, captures, streams to FFmpeg stdin, and muxes generated 48 kHz stereo AAC effects.
- `scripts/generate-audio.mjs` creates deterministic 16-bit WAV sound cues (truck roll, load impact, bridge strain); playback follows the preview play/pause state. Narration and mix/master controls remain future work.

## Quality profiles

| Profile | Size | FPS | Shadow map | AA |
|---|---|---|---|---|
| draft | 960×540 | 15 | 512 | off |
| preview | 1280×720 | 30 | 1024 | on |
| final | 1920×1080 | 30 | 2048 | on |

Pixel ratio is always 1 so exported dimensions are exact.

## Determinism

- Fixed timestep for any physics: `1 / fps`, precomputed or cached.
- Seeded PRNG for procedural variation.
- No `Date.now()`, `performance.now()` or `setTimeout` in exported animation.
- Frame count = `round(duration * fps)`; frame `i` is at `i / fps`.

## Memory strategy (4 GB VRAM)

- One browser instance, one render worker.
- Reuse geometry and materials; dispose per-scene resources.
- Avoid render targets and post-processing in v0.1.0.
- Stream frames to FFmpeg; never accumulate the full sequence in RAM or on disk.

## Future phases

- v0.2.0 JSON scene engine and schema validation.
- v0.6.0 Arabic overlay and subtitle pipeline.
- v0.7.0 audio engine and narration sync.
- v0.8.0 automatic montage.
- v1.3.0 Rapier physics with fixed timesteps.
- v1.4.0 screenshot review loop with a vision model.
