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
| Frame capture and FFmpeg export | IN_PROGRESS — scripts implemented, runtime tools not verified here |

See `docs/PROJECT_STATUS.md` for the authoritative state.

## Requirements

- Linux, Node.js 22+, npm
- FFmpeg and FFprobe
- Chromium via Playwright
- NVIDIA GTX 1650 (4 GB VRAM) or similar, WebGL2

## Quick start

```bash
npm install
npm run doctor
npm run dev          # local preview
npm run render       # export MP4
```

Open `http://localhost:5173` for the bridge preview. `npm run capture` captures default timestamps; pass timestamps as arguments to select frames. `npm run render` exports a six-second draft MP4 (requires Playwright Chromium and system FFmpeg). The bridge deformation is illustrative, not a validated structural simulation.

## Documentation

- `AGENTS.md` — permanent project rules
- `docs/ARCHITECTURE.md` — engine architecture
- `docs/VISUAL_IDENTITY.md` — channel visual DNA
- `docs/PRODUCTION_WORKFLOW.md` — idea to upload
- `ROADMAP.md` — version milestones

## Repository

`https://github.com/mehdibha09/new-chanelle.git`
