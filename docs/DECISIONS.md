# Decisions

Architecture and production decisions with rationale. Append new decisions; do not rewrite history.

## D001 — Video as code, not AI video generation

**Decision:** Build procedural Three.js scenes rendered locally instead of generating each shot with
text-to-video or image-to-video models.

**Rationale:** Geometry, materials, camera and timing stay consistent across shots; changes are code
edits, not regenerations; cost is local compute; long episodes remain affordable.

**Consequences:** The engine and component library are the main investment. Organic subjects
(animals, anatomy) will need Blender-authored GLB models later.

## D002 — Three.js + Vite + Playwright + FFmpeg

**Decision:** Render in headless Chromium via Playwright, capture frames, stream to FFmpeg.

**Rationale:** Mature, free, local, deterministic enough, works with WebGL2 on the GTX 1650.

**Consequences:** Frame capture throughput is the main performance risk and must be benchmarked
before promising render times.

## D003 — Deterministic `renderFrame(t)`

**Decision:** All animation state is a pure function of the requested timestamp.

**Rationale:** Export must not depend on real-time playback speed; arbitrary seeking is required for
screenshots, scene re-renders and resumable renders.

## D004 — Documentation in English, communication in Arabic

**Decision:** Code, comments and technical docs in English; creator-facing reports and narration in
Arabic (light Iraqi dialect).

**Rationale:** Better model performance on technical content; the channel is Arabic.

## D005 — Scaffolding before engine

**Decision:** Build the OpenCode agents, skills, commands and documentation first, then the engine.

**Rationale:** The production system defines what the engine must support. Requested by the creator.

**Consequences:** No engine code exists yet; nothing is marked `TESTED`.

## D006 — Single repository, single channel

**Decision:** One repository (`new-chanelle`) holds engine, production system and episodes.

**Rationale:** Episodes depend on the same engine version and visual DNA; a monorepo keeps them in
sync and makes each episode reproducible.

## D007 — Pixel ratio 1 and explicit profiles

**Decision:** Render at exact target dimensions with `pixelRatio = 1` and three quality profiles
(draft, preview, final).

**Rationale:** Exact output size, predictable memory use on 4 GB VRAM, fast iteration.

## D008 — One worker, one browser

**Decision:** Default to a single browser instance and one render worker.

**Rationale:** 4 GB VRAM; parallel browsers would thrash GPU memory. Revisit after benchmarking.
