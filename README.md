# Builder Studio

A local, code-driven video production studio for an Arabic educational YouTube channel about
building things from scratch — bridges, skyscrapers, animals, engines, everyday objects.

The channel's narrative is always a design challenge:

```
MISSION → BUILD → TEST → FAILURE → DISCOVERY → IMPROVEMENT → NEW PROBLEM → FINAL REVEAL
```

The viewer is the engineer. The subject is the hero. The problem is the antagonist.

## What this repository is

- A **rendering engine** (`Builder Engine`) that turns scene data into deterministic Three.js frames.
- A **production system** of OpenCode skills, agents and commands that turn an idea into a finished video.
- A **library** of reusable objects, animations and visual identity rules.

It is not a website, dashboard product or streaming service. The output is an MP4.

## Status

| Area | Status |
|---|---|
| Repository scaffolding | IMPLEMENTED |
| OpenCode agents, skills, commands | IMPLEMENTED |
| Documentation and project memory | IMPLEMENTED |
| Rendering engine (Three.js) | IN_PROGRESS — initial core implemented |
| Episode 000 bridge demo | IN_PROGRESS — illustrative preview implemented |
| Frame capture and FFmpeg export | TESTED — screenshots and 1080p/30 H.264 export verified |

See `docs/PROJECT_STATUS.md` for the authoritative state.

## Requirements

- Linux, Node.js 22+, npm
- Chromium and FFmpeg/FFprobe are bundled through npm dev dependencies
- WebGL2; SwiftShader fallback is enabled for systems without working GPU-backed headless Chromium
- NVIDIA GTX 1650 (4 GB VRAM) recommended for faster final renders

## Quick start

```bash
npm install
npm run doctor
npm run test:render  # browser/WebGL deterministic seek check
npm run dev          # local preview
npm run render       # draft MP4
npm run render -- --quality=final   # 1080p / 30 fps MP4
```

Open `http://localhost:5173` for the bridge preview. `npm run capture` captures standard review timestamps; add `-- --quality=final` for 1920×1080 screenshots or pass timestamps as arguments. `npm run render -- --quality=final` exports the six-second 1080p/30 fps H.264 video. Chromium, FFmpeg, and FFprobe are installed as npm dependencies. The six-second example includes generated truck-roll, load-impact, and bridge-strain sound effects. The bridge deformation is illustrative, not a validated structural simulation.

This checkout is configured to auto-push commits on `arena/c73bbc92-new-chanelle` to the matching `origin` branch through `.githooks/post-commit`. Uncommitted edits are not pushed. To enable the same hook in another checkout, run `git config core.hooksPath .githooks`.

## Documentation

- `AGENTS.md` — permanent project rules
- `docs/ARCHITECTURE.md` — engine architecture
- `docs/VISUAL_IDENTITY.md` — channel visual DNA
- `docs/PRODUCTION_WORKFLOW.md` — idea to upload
- `ROADMAP.md` — version milestones

## Repository

`https://github.com/mehdibha09/new-chanelle.git`
