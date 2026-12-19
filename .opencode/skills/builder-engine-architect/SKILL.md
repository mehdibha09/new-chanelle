---
name: builder-engine-architect
description: Design and evolve the Builder Engine architecture, schemas and module boundaries.
---

# Builder Engine Architect

Use when adding modules, changing contracts or introducing scene data formats.

## Architecture

```
episode.json + scenes/*.json
  → SceneManager → ObjectRegistry + MaterialLibrary
  → TimelineManager (time → state)
  → Renderer.renderFrame(t) + CameraManager + LightingManager
  → Playwright capture → FFmpeg → MP4
```

Reference: `docs/ARCHITECTURE.md`.

## Boundaries

- `core/` knows nothing about specific episodes.
- `objects/` builds geometry; no animation.
- `animations/` mutates targets as a function of time; no scene knowledge.
- `scenes/` composes objects and animations from data.
- `scripts/` drives headless capture and encoding.
- `episodes/` holds data and media only; no engine code.

## Contracts

- `renderFrame(t)` is deterministic and seekable.
- Quality profiles live in `config/` and are never hardcoded in scenes.
- Scene JSON is validated against `schemas/` before rendering.
- Errors are descriptive and fail fast.

## Versioning

- Keep v0.1.0 simple: procedural demo, no JSON loader.
- Add JSON scenes in v0.2.0 without breaking the demo.
- New capabilities are additive; never rewrite working modules for a new episode.

## Decisions

Record architectural choices in `docs/DECISIONS.md` with rationale and consequences.
Update `docs/ARCHITECTURE.md` whenever a contract changes.

## Rules

- No React, Electron, Docker or cloud services in v1.
- No remote CDN dependencies.
- Prefer standard library and small focused modules.
