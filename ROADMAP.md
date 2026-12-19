# Roadmap

Versions are milestones, not promises. A milestone is complete only when its acceptance criteria
are implemented **and** verified.

| Version | Milestone | Acceptance |
|---|---|---|
| v0.1.0 | Rendering foundation | 6-second procedural bridge video exported as MP4; deterministic frames; screenshots captured |
| v0.2.0 | JSON scene engine | Episodes and scenes described by JSON; schema validation; scene-by-scene rendering |
| v0.3.0 | Component library | Reusable object factories registered in `docs/COMPONENT_CATALOG.md` |
| v0.4.0 | Animation library | Reusable animation types registered in `docs/ANIMATION_CATALOG.md` |
| v0.5.0 | Educational graphics | Arrows, measurements, stress maps, numbers, cross-sections |
| v0.6.0 | Arabic typography | RTL overlays with IBM Plex Sans Arabic, subtitle export |
| v0.7.0 | Audio engine | Narration sync, sound effects, mixing targets |
| v0.8.0 | Automatic montage | Timeline assembly and final export with audio |
| v0.9.0 | Episode director | Script → storyboard → scene JSON without engine rewrites |
| v1.0.0 | Production studio | A complete 8–12 minute episode produced through the pipeline |
| v1.1.0 | Advanced camera | Controlled cinematic camera moves within the visual DNA |
| v1.2.0 | Anatomy and GLB | Blender-authored models for animals and organs |
| v1.3.0 | Physics | Rapier-based rigid body tests with fixed timesteps |
| v1.4.0 | Visual feedback | Screenshot review loop with a vision-capable model |
| v2.0.0 | Studio UI | Local production interface over the engine |

## Guiding constraint

Every new feature must serve the video production workflow. Nothing is added because it looks
impressive in a demo.
