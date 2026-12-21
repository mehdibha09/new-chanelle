# Builder Studio

Reusable Canvas 2D film engine, one episode module per film, and a Next.js editing Studio. EP001 — “How to Build a Bridge from Scratch” — is the shipped reference episode; EP002 — “Tunnel Through the Earth” — is the migrated second episode.

## Quick start

```bash
npm install
npm run dev
```

`npm run dev` builds the standalone films first, then starts Next.js. Open:

- Studio: `http://localhost:3000/`
- Studio EP002: `http://localhost:3000/?episode=EP002-tunnel-through-earth`
- Standalone EP001: `http://localhost:3000/episodes/EP001-bridge-from-scratch/index.html`
- Standalone EP002: `http://localhost:3000/episodes/EP002-tunnel-through-earth/index.html`
- EP002 framed route: `http://localhost:3000/ep002`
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
| `src/engine/` | Timeline, component runtime, layout model, canvas kit, captions, renderer, narration URL helper and standalone player. |
| `src/episodes/EP001-bridge-from-scratch/` | Episode metadata, canonical narration JSON, assets, scenes, styles and standalone entry. |
| `src/episodes/EP002-tunnel-through-earth/` | EP002 metadata, narration JSON, migrated frame renderer, assets, layout and standalone entry. |
| `src/episodes/registry.ts` | Episode registry, header switcher entries and default episode. |
| `src/studio/` | Studio app, caption/layout editors, components, dialogs, hooks, audio modules and CSS Modules. |
| `src/app/` | Next.js layout and thin root page. |
| `scripts/build-films.mjs` | Deterministic esbuild-based standalone film builder. |
| `public/audio/EP001-native/parts/` | Local narration WAV parts (not tracked). |
| `episodes/EP001-bridge-from-scratch/` | Scripts, QA tools, exports and archived EP001 records (closed). |
| `episodes/EP002-tunnel-through-earth/` | EP002 source script, timings, manifest and original Vite studio, kept as reference for the migrated engine module. |

## Editing in Studio

- **Captions** — search the cue list, pick a line, edit it in the box, then press **Save**. Edits stay as a local draft until saved. Saving writes the text into the episode's `narration.json`, backs up the previous file under `episodes/<slug>/02_script/backups/`, and rebuilds the standalone film.
- **Layout** — switch to **Layout**, press the pointer button on the film, then click any drawing on the canvas or any row in the component tree. Drag it, or edit X/Y/scale/rotation/pivot in the panel. Camera X/Y/zoom can be set for the whole film or the current scene. Undo/redo works with the panel buttons or Ctrl/Cmd+Z.
- **Drafts** — caption and layout drafts persist in `localStorage` per episode. **Discard** removes the local draft; **Save** commits both drafts to the episode source and rebuilds the film.
- Saves run through `POST /api/episodes/<slug>` and only work in the local Next.js Studio (it writes project files).

## How it works

`narration.json` is the single timing source. `createTimeline` converts beats into cues; the renderer draws any timestamp deterministically. Studio uses the canonical MSA narration and IndexedDB audio clips. The standalone player bundles the same engine plus Web Audio narration, chapter UI, SRT/TXT downloads and in-browser export.

See [docs/architecture.md](docs/architecture.md) and [docs/adding-an-episode.md](docs/adding-an-episode.md).

## Notes

- `public/episodes/EP001-bridge-from-scratch/index.html` is generated; edit episode sources, not the artifact.
- The original dialect script and timings are archived under `episodes/EP001-bridge-from-scratch/02_script/legacy/`.
- No build step or network connection is required to play a generated standalone film.
- Do not commit narration WAVs or exported videos.
