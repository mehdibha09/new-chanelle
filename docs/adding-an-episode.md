# Adding an episode

Each film is a self-contained module under `src/episodes/<slug>/`. The engine, Studio and build script discover it through the episode registry.

## 1. Create the episode folder

```text
src/episodes/<slug>/
  episode.json
  narration.json
  layout.json        # component/camera edits saved by Studio
  index.ts
  standalone.ts
  styles.css
  assets/
    cairo.woff2
    Cairo-LICENSE.txt
    canyon.jpg
    cover.jpg
  scenes/
    index.ts
    shared.ts        # optional shared scene helpers
    scene_01.ts
    ...
```

`episode.json` must contain:

```json
{
  "id": "EP002",
  "slug": "EP002-example",
  "title": "Episode title",
  "lang": "ar",
  "dir": "rtl",
  "audio": { "dir": "/audio/EP002-native/parts" },
  "cover": { "kicker": "...", "titleHtml": "...", "ariaLabel": "..." },
  "standalone": {
    "documentTitle": "...",
    "filmAriaLabel": "...",
    "brand": "Builder Studio",
    "epLabel": "EP. 002",
    "initialTag": "...",
    "initialTitle": "...",
    "voicesCopy": "...",
    "disclaimer": "",
    "exportName": "EP002-Example"
  },
  "studio": {
    "documentTitle": "...",
    "documentDescription": "...",
    "projectName": "...",
    "notesSubtitle": "...",
    "notesBody": "...",
    "standaloneLabel": "Open standalone film",
    "exportName": "...",
    "srtName": "ep002-ar.srt"
  }
}
```

`layout.json` starts as `{"version":1,"scenes":{}}` and is written by Studio's layout editor.

`narration.json` is the canonical manifest: `version`, `lead`, `total`, `speechParts`, `silenceParts`, and `scenes[]` with `i`, `tag`, `title`, `start`, `end`, `parts`, `beats`, `cues`. Beats carry `text`, `start`, `end`, `partId` and optional `silent`. Parts carry `id`, `kind`, `start`, `end`, `dur`, `pauseAfter` and optional `file`.

## 2. Add scenes

Each `scenes/scene_NN.ts` exports a typed draw function:

```ts
import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import { C, line, txt } from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c, L, S, sc) => {
  const { q, at, win } = cues(sc, L);
  // draw with L = local scene time, S = scene duration
};
```

`scenes/index.ts` exports the ordered `scenes: SceneDraw[]` array. Add shared helpers in `scenes/shared.ts` rather than duplicating geometry.

## 3. Wire the episode

`index.ts` builds the `EpisodeDefinition`:

```ts
import meta from "./episode.json";
import narration from "./narration.json";
import layout from "./layout.json";
import { scenes } from "./scenes/index.ts";

export const episode = {
  ...meta,
  narration,
  layout,
  scenes,
  assets: { font: "./assets/cairo.woff2", coverArt, poster },
} satisfies EpisodeDefinition;
```

`standalone.ts` imports the player CSS, the episode `styles.css`, `startStandaloneFilm` and `episode`, then calls `startStandaloneFilm(episode)`.

Register it in `src/episodes/registry.ts`:

```ts
export const episodes = [EP001, EP002];
export const defaultEpisode = EP001;
```

## 4. Build and verify

```bash
npm run films:build
npm test
npm run typecheck
npm run lint
npm run build
```

`films:build` discovers `src/episodes/*/standalone.ts` in sorted order, validates the metadata, bundles with esbuild, inlines assets and writes `public/episodes/<slug>/index.html`. The output has no runtime network dependency.

Standalone QA exposes `window.__film` with `durationSeconds`, `time`, `renderAt(t)`, `frame(t)`, `narrationReady`, `narrationParts` and `narrationFailed`. Use `QA_AUDIO=1 node episodes/<slug>/_qa/capture.mjs <time>` to warm the Web Audio parts cache.

## Notes

- Studio currently uses one default episode. Audio storage uses the `builder-studio-audio` IndexedDB database; when adding multiple episodes, scope clip storage by episode id before treating them as independent projects.
- Keep episode CSS limited to fonts, cover art and episode-specific overrides. Shared Studio styling belongs in `src/studio/styles` and component CSS Modules.
- Do not commit generated WAV files. Keep local narration parts under `public/audio/<slug>/parts/`.
