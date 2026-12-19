# Project Status

Authoritative state of Builder Studio. Update after every meaningful change.
Status vocabulary: `PENDING`, `IN_PROGRESS`, `IMPLEMENTED`, `TESTED`, `BLOCKED`.

Last updated: 2026-12-19

## Milestone

**v0.1.0 — Rendering foundation** — `IN_PROGRESS` (initial engine implemented; rendered outputs remain unverified)

Scaffolding and the initial Three.js rendering foundation are implemented. TypeScript/Vite build and nine unit tests pass. Browser capture and MP4 export still need verification on a machine with Playwright Chromium and FFmpeg.

## Repository

| Item | Status | Notes |
|---|---|---|
| Git repository | IMPLEMENTED | Initialized locally, `main`, remote `origin` → `mehdibha09/new-chanelle` |
| Directory structure | IMPLEMENTED | `src/`, `docs/`, `.opencode/`, `episodes/`, `assets/`, `scripts/`, `tests/`, `renders/` |
| Root configuration | IMPLEMENTED | `AGENTS.md`, `README.md`, `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `opencode.json`, `.gitignore`, `.editorconfig` |
| TypeScript project | IMPLEMENTED | `tsconfig.json` strict, `vite.config.ts`, `index.html` |
| npm dependencies | IMPLEMENTED | `three`, `vite`, `typescript`, `playwright`, `@types/three`, `@types/node`; `ffmpeg-static` omitted because FFmpeg is a system dependency |
| npm scripts | IMPLEMENTED | `dev`, `build`, `preview`, `doctor`, `capture`, `render`, `test` |

## Production System

| Item | Status | Notes |
|---|---|---|
| Agents | IMPLEMENTED | producer, researcher, writer, director, animator, editor, reviewer |
| Skills | IMPLEMENTED | 19 skills under `.opencode/skills/` |
| Commands | IMPLEMENTED | 9 commands under `.opencode/commands/` |
| Documentation | IMPLEMENTED | `docs/` set complete |

## Engine

| Module | Status |
|---|---|
| `src/core/Renderer.ts` | IMPLEMENTED |
| `src/core/CameraManager.ts` | IMPLEMENTED |
| `src/core/LightingManager.ts` | IMPLEMENTED |
| `src/core/MaterialLibrary.ts` | IMPLEMENTED |
| `src/core/TimelineManager.ts` | IMPLEMENTED |
| Object factories (bridge, support, truck, wheel, arrow, ground, grid) | IMPLEMENTED |
| Deterministic `renderFrame(time)` | IMPLEMENTED |
| Preview UI (play, pause, scrub, step, quality) | IMPLEMENTED |

## Episode 000 — Bridge Load Test

| Item | Status |
|---|---|
| Episode metadata | PENDING |
| Scene definition | PENDING |
| Procedural geometry | PENDING |
| Animation timeline | PENDING |
| Screenshot capture | PENDING |
| Draft / preview / final MP4 | PENDING |

## Tooling

| Script | Status |
|---|---|
| `scripts/doctor.mjs` | IMPLEMENTED |
| `scripts/capture.mjs` | IMPLEMENTED (Chromium unavailable in sandbox) |
| `scripts/render.mjs` | IMPLEMENTED (FFmpeg unavailable in sandbox) |
| `scripts/benchmark.mjs` | PENDING |
| `scripts/validate.mjs` | PENDING |

## Verification

TypeScript check + Vite production build passed. Nine utility/timeline tests passed. Dev server starts on port 5173. Browser screenshot capture and MP4 export are NOT CHECKED: Playwright's managed Chromium is not installed in this sandbox and FFmpeg/FFprobe are absent here. The creator's target machine may have these tools; run `npm run doctor` there.
