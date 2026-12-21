# Architecture

The repository is a reusable film engine with one episode module per film. EP001 is the reference episode and EP002 is the first migrated follow-up; the Studio and the standalone player consume the same engine and the same canonical narration data.

## Module map

| Path | Responsibility |
| --- | --- |
| `src/engine/` | Episode-agnostic contracts, timeline, component runtime, layout model, canvas kit, captions, renderer and narration URL resolution. |
| `src/engine/player/` | Standalone browser player shell, styles and typed player controller. |
| `src/episodes/` | One folder per episode, plus the episode registry. |
| `src/studio/` | Builder Studio UI: app shell, components, dialogs, hooks, audio model and CSS modules. |
| `src/app/` | Thin Next.js entry points: layout, root page and global token/base CSS imports. |
| `scripts/` | Deterministic build tools, including `build-films.mjs` and the EP001 narration generator. |
| `public/episodes/<slug>/index.html` | Generated standalone film artifact. |
| `public/audio/<slug>/parts/` | Local narration WAV parts (ignored by Git). |

## Data flow

1. `src/episodes/<slug>/narration.json` stores the canonical scene/beat/part manifest with real timestamps.
2. `createTimeline(narration, pace)` converts beats into timed cues and applies a reading pace.
3. The Studio converts Studio time to source time with `sourceTime`, then calls `createRenderer(episode).renderTo`.
4. `src/engine/runtime.ts` gives every kit primitive and named group a stable component id; `src/engine/layout.ts` stores per-scene camera and per-component offsets. The renderer applies them on every frame. The Studio uses the same runtime for its ID-colour picking pass and scene tree.
5. The standalone player uses the same renderer at source time and adds the DOM caption overlay and Web Audio narration scheduler.
6. `scripts/build-films.mjs` bundles each episode's `standalone.ts` with esbuild, inlines CSS, fonts and images, and writes a single offline HTML file.

The film is always drawn deterministically from a timestamp. There is no frame-by-frame asset sequence and no network dependency in the generated artifact.

## Studio vs standalone

- Studio: Next.js page at `/`, selects a native episode from the header switcher (or `?episode=<slug>`), keeps audio clips in IndexedDB (`builder-studio-audio`), keeps caption/layout drafts in `localStorage`, and exports via `MediaRecorder`.
- Legacy episode entries can still point at an external studio route; `/ep002` remains available as a framed standalone route.
- Studio saves: `POST /api/episodes/<slug>` patches caption text by `scene:beat`, normalizes the layout, copies the old files into `episodes/<slug>/02_script/backups/<timestamp>/`, then runs `node scripts/build-films.mjs`.
- Standalone: one generated HTML file under `public/episodes/<slug>/index.html`, with bundled narration parts resolved by `resolvePartUrl`, chapter UI, SRT/TXT downloads and in-browser export.
- Legacy pilot: `/?episode=EP000` embeds the old pilot player at `/episodes/EP000-bridge-load-test/player.html`.

## Commands

```bash
npm install
npm run dev              # builds films, then starts Next.js
npm run films:build      # rebuild public/episodes/<slug>/index.html
npm test                 # node --test tests/*.test.mjs
npm run typecheck        # tsc --noEmit
npm run lint             # eslint .
npm run build            # builds films, then next build
```

`build-films.mjs` is deterministic: it discovers episodes in sorted order, resolves every template token, escapes inlined `</script`/`</style`, writes through a temporary file and produces byte-identical output for identical sources.

## Migration notes

- `src/app/film.ts`, `public/film.js`, `prepare.mjs` and the old `_build` directories were removed. The generated `public/episodes/EP001-bridge-from-scratch/index.html` is the only standalone artifact.
- The original dialect script and timings are archived in `episodes/EP001-bridge-from-scratch/02_script/legacy/`. Studio captions use the canonical MSA narration in `src/episodes/EP001-bridge-from-scratch/narration.json`.
- Episode assets live in `src/episodes/<slug>/assets/`; episode-specific CSS lives in `src/episodes/<slug>/styles.css`.
- Studio CSS is split into `src/studio/styles/{tokens,base}.css` (global) and component CSS Modules. No Studio component depends on a global class name.
