# Builder Studio

Reusable Canvas 2D film engine, one episode module per film, and a Next.js editing Studio. EP001 — “How to Build a Bridge from Scratch” — is the shipped reference episode.

## Quick start

```bash
npm install
npm run dev
```

`npm run dev` builds the standalone films first, then starts Next.js. Open:

- Studio: `http://localhost:3000/`
- Standalone EP001: `http://localhost:3000/episodes/EP001-bridge-from-scratch/index.html`
- Legacy pilot: `http://localhost:3000/?episode=EP000`

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Build films and start Next.js in development |
| `npm run films:build` | Generate `public/episodes/<slug>/index.html` |
| `npm test` | Run Node tests (`tests/*.test.mjs`) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint |
| `npm run build` | Build films and the production Next.js app |

The standalone artifact is deterministic: the same sources produce the same bytes.

## Layout

| Path | Contents |
| --- | --- |
| `src/engine/` | Timeline, canvas kit, captions, renderer, narration URL helper and standalone player. |
| `src/episodes/EP001-bridge-from-scratch/` | Episode metadata, canonical narration JSON, assets, scenes, styles and standalone entry. |
| `src/episodes/registry.ts` | Episode registry and default episode. |
| `src/studio/` | Studio app, components, dialogs, hooks, audio modules and CSS Modules. |
| `src/app/` | Next.js layout and thin root page. |
| `scripts/build-films.mjs` | Deterministic esbuild-based standalone film builder. |
| `public/audio/EP001-native/parts/` | Local narration WAV parts (not tracked). |
| `episodes/EP001-bridge-from-scratch/` | Scripts, QA tools, exports and archived EP001 records (closed). |

## How it works

`narration.json` is the single timing source. `createTimeline` converts beats into cues; the renderer draws any timestamp deterministically. Studio uses the canonical MSA narration and IndexedDB audio clips. The standalone player bundles the same engine plus Web Audio narration, chapter UI, SRT/TXT downloads and in-browser export.

See [docs/architecture.md](docs/architecture.md) and [docs/adding-an-episode.md](docs/adding-an-episode.md).

## Notes

- `public/episodes/EP001-bridge-from-scratch/index.html` is generated; edit episode sources, not the artifact.
- The original dialect script and timings are archived under `episodes/EP001-bridge-from-scratch/02_script/legacy/`.
- No build step or network connection is required to play a generated standalone film.
- Do not commit narration WAVs or exported videos.
