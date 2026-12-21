# Reusable Film Engine — Design

## Intent

Turn the current EP001-specific build into a small reusable film engine plus
per-episode modules so future episodes are added by writing an episode folder,
not by editing engine or build scripts. Keep the existing Next.js 16 / React 19
/ TypeScript stack, and remove the duplicate EP001 source/mirror copies.

EP001's rendered look, canonical timing (1190.91 s, 19 scenes, 127 parts /
125 speech), standalone offline HTML, Studio audio/export, and QA capture API
must stay intact. Studio captions, timeline and SRT intentionally move from
the char-estimated 310-line dialect script to the real 366 narration beats
(MSA, real timestamps) used by the standalone film, so both surfaces show the
same captions at the same film times. This changes Studio's default track from
~1069 s to 1190.91 s.

## Goals

- One shared engine for both surfaces:
  - the standalone browser film (`/episodes/<slug>/index.html`), and
  - Builder Studio (React preview, timeline, captions, audio and export).
- One canonical timing model built from the real narration manifest (scenes,
  beats, parts), used by both Studio and the standalone player. Remove the
  char-count `timeline(pace)` estimate from `src/app/film.ts`. Studio caption
  overlay, timeline thumbnails, active-line panel and SRT use the same
  narration beats.
- Organize code so a new episode is only:
  - `src/episodes/<slug>/` with manifest metadata, script/narration data,
    scene draw modules, assets and episode styles, plus one registry entry.
- Split the monoliths into focused files:
  - `src/app/page.tsx` (694 lines), `Timeline.tsx`, `AudioPanel.tsx`,
    `globals.css` (1357 lines), the 19 scene globals and build scripts.
- Make the build reproducible and one-way:
  - `scripts/build-films.mjs` builds each episode's standalone HTML into
    `public/episodes/<slug>/index.html`.
  - No manual copy to `public/`, no `prepare.mjs`, no `public/film.js`, no
    mirrored `_build/` folder.
- Keep the public standalone QA API (`window.__film.renderAt(t)`, duration)
  and the `QA_AUDIO=1` 125-part verification working.
- Add architecture and "add an episode" documentation.

## Non-goals

- No redesign of EP001 scenes, narration, timing, palette, or visual content.
- No new episode content (EP002 is undecided).
- No new Studio user-facing features, accounts, backend, or cloud storage.
- No built-in narration playback or mixing in Studio preview/export. Studio
  keeps recording only user-added audio clips, exactly as today; the 125
  narration WAVs remain standalone-only. `narration.ts` is shared engine code
  consumed by the standalone player, not mixed into Studio.
- No Studio episode picker, per-episode Studio routes, or per-episode storage
  schema migration in this phase. Studio renders EP001 from the registry;
  existing `?episode=EP000` legacy iframe behavior is preserved.
- No Tailwind rewrite or visual design refresh; keep native CSS, split by
  responsibility.
- No change to the EP000 legacy pilot (`?episode=EP000` iframe).
- No new media renderer (FFmpeg/export pipeline stays; only script entry paths
  may be updated).
- Do not delete or touch `.cache/` (including `.cache/improve-me/`); it is
  gitignored session data, not part of this build.

## Constraints

- Next.js 16.4, React 19.2, TypeScript 5.9, ESLint 9, Node 22.
- Existing `tests/audioModel.test.mjs` imports `src/app/audioModel.ts` directly
  under `node --test`; keep unit tests runnable the same way (update paths if
  files move).
- 125 narration WAVs live in ignored `public/audio/EP001-native/parts/` and
  must not be deleted or committed. The standalone player must keep supporting:
  - HTTP (`/audio/EP001-native/parts/...`), and
  - local `file://` relative audio paths.
- `episodes/EP001-bridge-from-scratch/{02_script,_qa,export,REMAINING.md}`
  remains the production material/QA location; only `_build` runtime source and
  mirrors are migrated. Legacy dialect draft data from `_build/script.json`,
  `_build/timings.json` and `_build/data.js` is preserved under
  `episodes/EP001-bridge-from-scratch/02_script/legacy/` as source reference
  and is not loaded at runtime.
- No `/tmp` artifacts; repo-local scratch only. No force push/reset hard.

## Approaches considered

1. **Modular engine on the existing Next/React stack (chosen).**
   TypeScript engine modules in `src/engine/`, episode modules in
   `src/episodes/`, React Studio split into components, shared CSS split into
   tokens/components/player files, standalone HTML built by an esbuild bundle.
   Best balance: one source of truth, type safety, reuse in Studio and
   standalone, EP001 scenes preserved mostly mechanically.
2. **Pure JS/ESM Canvas engine, React kept only as Studio wrapper.**
   Lowest migration risk and no TS conversion of scene code, but two programming
   models and weaker reuse/type safety inside Studio. Leaves long-term
   duplication risk.
3. **Full React/Vite rewrite with route per episode, TS and CSS Modules/Tailwind.**
   Cleanest long-term app shape, but rewrites a proven film/export pipeline and
   puts EP001 parity at risk. Too much unrelated churn now.

## Architecture

### Target tree

```text
src/
  engine/
    types.ts              Episode/scene/beat/narration/timeline contracts
    timeline.ts           canonical timeline, pace mapping, sceneAt/beatAt, cues()
    canvas/
      theme.ts            W/H/C/FONT design tokens shared by scenes
      math.ts             clamp/lerp/easing/rgba/ar/fmt helpers
      primitives.ts       rr/fillRR/line/curveQ/arrow/ribbon/poly/txt/label/tagPill/glow/card...
      scenery.ts          dimH/dimV/valley/water/truck/beamI/deckSide/gauge/sun/...
      index.ts            public kit barrel
    renderer.ts           createFilmRenderer(episode): draw frame, transitions,
                          renderTo(canvas, sourceTime), drawCaptionOverlay
    captions.ts           cue lookup, wrapping, caption state, SRT formatting
    narration.ts          standalone narration part scheduling/URL resolution,
                          importer/recorder hooks, speaker mute/solo controls
    player/
      StandalonePlayer.ts player state, narration sync, chapter/speed menus,
                          recording export, keyboard, resize
      standalone.ts       mounts a player into a DOM root
      player.css          shared standalone chrome/captions/cover styles
  episodes/
    registry.ts           id/slug -> EpisodeDefinition, default Episode (EP001)
    EP001-bridge-from-scratch/
      index.ts            episode definition (metadata, assets, studio copy, scenes)
      narration.json      generated canonical narration manifest (scenes/beats/parts/cues)
      assets/             cairo.woff2 + Cairo-LICENSE.txt, canyon.jpg, cover.jpg
      scenes/
        index.ts          ordered SceneDraw[] (19)
        scene_01.ts ... scene_19.ts
      styles.css          episode font-face + episode-specific styles
      standalone.ts       standalone entry importing player + styles + episode
  studio/
    StudioApp.tsx         orchestrator (playback/audio/export state), takes episode prop
    components/
      StudioHeader.tsx
      FilmStage.tsx       canvas + poster + transport controls
      CaptionsPanel.tsx
      AudioPanel.tsx      existing audio UI split from page/AudioPanel
      timeline/           Timeline.tsx split (frames, ruler, tracks, clips)
      dialogs/            ExportDialog, NotesDialog, RenameDialog
    audio/
      audioModel.ts       pure model (existing)
      audio.ts            storage/WebAudio helpers (existing)
    hooks/
      usePlayback.ts
      useRecorder.ts
      useAudioClips.ts
    styles/
      tokens.css          app + Studio CSS custom properties
      base.css            reset, typography, shared layout/base classes
      *.module.css        per React component/panel
  app/
    layout.tsx            imports tokens/base/engine styles; metadata from default episode
    page.tsx              thin wrapper rendering <StudioApp episode={defaultEpisode} />
    globals.css           imports tokens/base only
scripts/
  build-films.mjs         bundles standalone HTML per episode
  build-ep001-narration.mjs  (kept, reads/writes new paths)
  generate-ep000-effects.mjs (kept)
tests/
  audioModel.test.mjs     (updated import path)
  timeline.test.mjs
  captions.test.mjs
docs/
  architecture.md
  adding-an-episode.md
```

`episodes/EP001-bridge-from-scratch/` keeps `02_script/`, `_qa/`, `export/`,
and `REMAINING.md` (paths updated). Legacy dialect source data moves to
`episodes/EP001-bridge-from-scratch/02_script/legacy/` (`script_dialect.json`,
`timings_dialect.json`). The `_build/` runtime source moves to
`src/episodes/EP001-bridge-from-scratch/`; its mirrors are deleted after
migration. `public/episodes/EP001-bridge-from-scratch/index.html` remains the
generated tracked standalone artifact. `public/cover.jpg` moves into the EP001
episode assets and is removed from `public/`.

### Episode contract

```ts
export type Beat = {
  text: string;
  start: number;
  end: number;
  partId?: string;
  silent?: boolean;
};

export type NarrationPart = {
  id: string;
  kind: "speech" | "silence";
  start: number;
  end: number;
  dur: number;
  pauseAfter?: number;
  file?: string;
  silent?: boolean;
};

export type Scene = {
  i: number;
  tag: string;
  title: string;
  start: number;
  end: number;
  beats: Beat[];
  parts: NarrationPart[];
  cues: Record<string, number>;
};

export type NarrationManifest = {
  version: 1;
  lead: number;
  total: number;
  speechParts: number;
  silenceParts: number;
  scenes: Scene[];
};

export type SceneDraw = (
  ctx: CanvasRenderingContext2D,
  local: number,
  duration: number,
  scene: Scene,
  kit: SceneKit,
) => void;

export type EpisodeDefinition = {
  id: string;                 // "EP001"
  slug: string;               // "EP001-bridge-from-scratch"
  title: string;
  lang: "ar";
  dir: "rtl";
  narration: NarrationManifest;
  scenes: SceneDraw[];
  assets: {
    font: string;             // woff2 used by Studio + standalone (Cairo)
    coverArt: string;         // standalone cover background (canyon.jpg)
    poster: string;           // Studio poster background (cover.jpg)
  };
  audio: {
    dir: string;              // "/audio/EP001-native/parts" HTTP base
    fileBase?: string;        // relative base for file://
  };
  cover: {
    kicker: string;
    titleHtml: string;
    ariaLabel: string;
  };
  studio: {
    documentTitle: string;      // "Bridge from Scratch · Builder Studio"
    documentDescription: string;
    projectName: string;        // default name in rename field
    notesSubtitle: string;      // "Bridge from Scratch · Arabic edition"
    notesBody: string;
    standaloneLabel: string;    // "Open standalone film"
    exportName: string;         // export/SRT filename prefix
  };
  disclaimer?: string;
  theme?: Partial<typeof C>;
};
```

- Scene modules export a typed draw function:
  `export const draw: SceneDraw = (c, L, S, sc, kit) => { ... }`.
  Shared helpers are imported from `@/engine/canvas`; no `DRAW[]` global and
  no implicit globals. The scene bodies stay visually identical; only the
  wrapper/imports change.
- Episode styles are imported by its standalone entry; the engine owns the
  player/caption chrome CSS and tokens.
- Episode assets are referenced through the episode module/stylesheet (bundler
  static imports or relative CSS URLs), not hardcoded `_build` or `/cover.jpg`
  paths. Next resolves them for Studio; `build-films.mjs` inlines them into the
  single standalone HTML. Episode-specific Studio copy, poster and page
  metadata come from `episode.assets` and `episode.studio`, with generic
  fallbacks for future episodes.

### Canonical timeline and Studio captions

- `createTimeline(narration, pace = 1)` in `src/engine/timeline.ts`:
  - Builds cues from the real `narration.scenes[].beats` (366 beats for EP001,
    real start/end timestamps) instead of char-count estimates.
  - `track.total = narration.total * pace`; cue track times are
    `beat.start * pace` and `beat.end * pace`.
  - Cue shape:
    `{ scene, i, start, end, sourceStart, sourceEnd, text, silent, partId }`
    where `start/end` are track times and `sourceStart/sourceEnd` are canonical
    film times.
  - `sourceTime(trackTime) = trackTime / pace` maps Studio track time to
    canonical film time; this keeps the Studio "Reading pace" control
    consistent for visuals, captions, SRT and audio-clip clamping. All scene
    lookup/caption/SRT timing scales linearly with `pace`.
  - Default `pace = 1` reports 1190.91 s (the real film), replacing the old
    char-estimated ~1068.96 s.
- Studio caption overlay/timeline/SRT now use the MSA narration beats (366
  lines, real timestamps) and match the standalone film; the old 310 dialect
  lines from `script.json` are no longer loaded at runtime (preserved as
  legacy production reference).
- `sceneAt(t)`, `beatAt(t)`, `cues(sc, L)` live in `timeline.ts`; the scene
  helper `cues(sc, L)` returns `{ q, at, off, win }` identical to the current
  helper.
- `renderer.ts` draws scene transitions/fade and background exactly as
  `engine.js` does today, calling `episode.scenes[idx]`. Studio calls:
  - `renderer.renderTo(canvas, track.sourceTime(trackTime))`, and
  - shared caption lookup/overlay for the active narration beat when captions
    are on.
  Standalone uses the same caption lookup/state to drive its DOM caption
  overlay.
- `captions.ts` owns active-beat lookup, Arabic line wrapping, caption
  text/animation state and SRT formatting so Studio and standalone cannot drift.

### Narration and audio

- `narration.ts` receives an episode's manifest and asset base and owns
  standalone built-in narration playback:
  - parsing/scheduling narration parts against canonical time,
  - resolving `/audio/...` vs `file://` relative URLs,
  - playback speed sync, seek/reset, mute/stop,
  - imported recording playback (standalone only).
- Studio does **not** play or mix built-in narration in preview or export.
  Its preview/export audio remains the existing user-added clip model only
  (`src/studio/audio/audioModel.ts` / `audio.ts`, behavior unchanged except
  imports and canonical timeline total). Built-in narration playback in Studio
  is explicitly future work.
- Standalone recording/export stays in `StandalonePlayer.ts` using
  MediaRecorder + WebAudio exactly like current `player.js`.

### Standalone build

- Add dev dependency `esbuild`. `scripts/build-films.mjs`:
  1. Discovers episode folders under `src/episodes/*/` (each has
     `standalone.ts` + `styles.css` + manifest).
  2. Bundles `standalone.ts` (`format: "iife"`, `platform: "browser"`,
     `target: ["chrome100"]`, deterministic readable output) and CSS (imports
     `player.css` + episode `styles.css`; loaders inline `.woff2` and cover
     images as data URLs) with esbuild.
  3. Inlines JS + CSS into one shared HTML template owned by the engine.
     Episode cover text, title, lang/dir, disclaimer and captions come from
     its definition/template data, not build-time search/replace hacks.
  4. Writes `public/episodes/<slug>/index.html` atomically.
  5. Prints per-episode byte size, scene count, duration and part counts.
- The generated file keeps the `window.__film` QA API:
  `{ renderAt, durationSeconds }`, plus any existing fields capture scripts
  need.
- `window.bridgeFilm` and `/film.js` are removed. Studio imports the episode
  registry/engine modules directly via Next.
- npm scripts:
  - `films:build`: `node scripts/build-films.mjs`
  - `dev`: `npm run films:build && next dev` (or `predev`)
  - `build`: `npm run films:build && next build` (or `prebuild`)
  - `test`: `node --test tests/*.test.mjs`
- Build must be deterministic (sort directories; no timestamps in output).
- Keep `public/episodes/EP001-bridge-from-scratch/index.html` committed;
  `public/episodes/EP001-bridge-from-scratch/_build/` and
  `episodes/EP001-bridge-from-scratch/_build/` are removed after parity
  verification.

### Studio organization

- `src/app/page.tsx` becomes a thin wrapper around
  `<StudioApp episode={defaultEpisode} />`; `layout.tsx` metadata comes from
  the default episode's `studio.documentTitle`/`documentDescription`.
- Studio renders the default registered episode (EP001) in this phase. No
  Studio episode selector or query-param selection is added; only the existing
  `?episode=EP000` legacy pilot iframe is preserved. `StudioApp` accepts an
  `episode: EpisodeDefinition` prop so adding multi-episode selection later is
  localized; note that future selection will need per-episode scoping of the
  audio IndexedDB and `localStorage.bridgeTitle` keys (not migrated now).
- `StudioApp` owns UI state (time/playing/rate/pace/cc/size/tab/dialogs/error/
  clips) and derives `track = createTimeline(episode.narration, pace)`.
- Split into focused components:
  - `StudioHeader` (brand, project rename, notes, export button)
  - `FilmStage` (canvas, poster, range input, transport buttons, fullscreen)
  - `CaptionsPanel` (toggle, pace, size, SRT)
  - `AudioPanel` + timeline audio track (existing add/record/trim/move/volume/
    persistence behavior)
  - `timeline/` (frame thumbnails, film strip, ruler, audio clips, zoom/scroll)
  - `dialogs/` (Export, Notes, Rename).
- All episode-specific UI copy comes from `episode.studio`/`episode.cover`:
  project default name, notes dialog copy and standalone link, export filename,
  metadata. Shared components contain generic fallbacks only.
- Playback/recording hooks preserve existing keyboard, rate, MediaRecorder
  (`canvas.captureStream(30)` + `createRecordingDestination`), SRT download,
  and `?episode=EP000` legacy iframe behavior.
- `Timeline.tsx` thumbnail frames call the shared renderer directly with
  canonical beat source times (`track.sourceTime(...)`), not `window.bridgeFilm`.

### CSS organization

- `src/studio/styles/tokens.css`: colors, spacing, radii, shadows, typography
  vars (shared by app and standalone where applicable).
- `src/studio/styles/base.css`: reset, body/font, shared layout utility classes.
- Component CSS Modules per reusable Studio component/panel, replacing the
  monolith `globals.css` and class collisions. No Tailwind conversion.
- Engine player CSS in `src/engine/player/player.css`: cover, captions overlay,
  controls, popups, responsive rules shared by every episode; generic
  font-family custom property.
- Episode CSS in `src/episodes/<slug>/styles.css`: `@font-face` + episode-only
  tweaks, referencing episode assets relatively. The same episode styling
  assets load in standalone and in Studio (so Cairo and the poster match);
  no `/cover.jpg` or `_build` URLs remain in shared CSS. Implementation may
  load episode CSS through the episode module or app shell as Next requires.
- No global rules in component CSS modules; tokens only via custom properties.

### Migration sequence

1. Extract engine pure modules (`types`, `timeline`, `canvas/*`, `captions`,
   `renderer`) from `core_a-d.js`, `engine.js`; add unit tests.
2. Migrate EP001 scenes/data/assets/styles into
   `src/episodes/EP001-bridge-from-scratch/`; replace globals with imports/
   `kit`; keep drawing code identical. Move `script.json`/`timings.json`/
   `data.js` dialect data to `episodes/.../02_script/legacy/` and `cover.jpg`
   into episode assets.
3. Add standalone player extraction + `scripts/build-films.mjs` + template;
   verify EP001 standalone HTML parity (frames + audio + QA API).
4. Replace Studio global `film.js` with registry/engine imports; unify timeline
   and pace; switch Studio captions/SRT to canonical narration beats; extract
   `StudioApp`, components, hooks, audio modules, dialogs, episode copy/assets.
5. Split CSS into tokens/base/components/engine player/episode CSS.
6. Delete obsolete duplicated files: root `prepare.mjs`, `public/film.js`,
   old `episodes/.../_build`, mirrored `public/episodes/.../_build`, old
   `src/app/{page,Timeline,film,globals.css,audio*,AudioPanel.tsx}` moved or
   removed, `public/cover.jpg` (moved). Keep `episodes/.../_qa`, `_build`
   legacy data moved to `02_script/legacy/`, `02_script`, `export` and
   `REMAINING.md`. Leave `.cache/` untouched.
7. Write `docs/architecture.md` and `docs/adding-an-episode.md`, update
   `README.md` and `REMAINING.md` build/QA commands.
8. Update QA scripts to read `narration.json` from its new path where needed;
   keep existing capture/mux workflows working.

## Resolved open questions

1. **Studio captions/SRT source:** canonical narration beats (366 MSA lines,
   real timestamps) replace the 310 dialect lines + char-estimated timing.
   Studio and standalone show the same captions/timing; default Studio track
   length becomes 1190.91 s. Legacy dialect script is preserved as production
   reference only.
2. **Studio built-in narration:** Studio preview/export still plays/records
   only user-added clips; narration playback stays standalone-only. No new
   Studio audio feature in this migration.
3. **Studio episode selection and storage:** Studio renders EP001 from the
   registry via an `episode` prop; no UI selector/query param or per-episode
   storage schema now. Legacy `?episode=EP000` iframe preserved.
4. **Episode Studio assets/copy:** `EpisodeDefinition` carries `assets`
   (font, cover art, poster) and `studio` copy/metadata; EP001 hardcoded
   `cover.jpg`, font path, notes, title and export text move into the episode
   definition so both surfaces render identically and future episodes only add
   a folder/entry.
5. **`.cache/improve-me`:** left untouched (gitignored session data); not part
   of migration or commit cleanup.

## Verification

- Unit tests (`npm test`): existing audio model tests + new timeline/captions/
  narration URL-resolution tests (canonical beat times, pace mapping, cue
  shape, SRT formatting).
- `npx tsc --noEmit`, `npx eslint .`, `npm run build` pass.
- `npm run films:build` produces
  `public/episodes/EP001-bridge-from-scratch/index.html` with 19 scenes, 125
  speech parts, total 1190.91 s.
- Frame parity: use existing QA capture at representative timestamps (e.g.
  282, 347, 405, 585, 1102, 1190) before/after migration and compare with the
  known-good output using an image difference metric (no need to open images
  unless user asks). QA API `window.__film.renderAt` remains present.
- `QA_AUDIO=1` narration check reports `ready:125, failed:0`.
- Studio smoke: page loads with episode metadata/poster/font, canvas renders,
  timeline thumbnails use real narration timings, captions show MSA narration
  beats and active-line panel/SRT match canonical timing, pace 1.25/1.5
  rescales total and clamps clips, audio add/trim/persist works, SRT downloads,
  export starts/stops without errors, `?episode=EP000` legacy iframe still
  opens.
- Grep for stale paths (`_build/`, `/film.js`, `/cover.jpg`,
  `/episodes/EP001-bridge-from-scratch/_build/`) returns none in source/config
  outside production `_qa`/docs/legacy references as appropriate.
- `git status` clean after commit; no generated mirror duplication.

## Key decisions left to implementation

- Exact esbuild loader/plugin config for inlining font/poster and CSS into one
  HTML file (straightforward; may use esbuild `loader` for `.woff2`/`.jpg` and
  a tiny inliner script).
- Whether scene helper names are exposed as named imports vs a `kit` object;
  default: named helper imports plus `kit` type for shared context, keeping
  scene bodies unchanged. New episodes may use either style from the barrel.
- Whether `StudioApp` uses plain `useState`/effects like today or split hooks;
  preserve behavior first, avoid adding state libraries.
- Exact Next CSS/asset loading syntax for episode font/poster in Studio, as
  long as no hardcoded build-folder URLs remain and standalone inlines assets.
- Exact handling of legacy `?episode=EP000` iframe (retain as-is; default EP001
  from registry).
