# Reusable Film Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the EP001-specific build with a reusable engine (`src/engine/`), per-episode modules (`src/episodes/`), a split Studio (`src/studio/`), and one deterministic standalone build script, keeping EP001 visuals, timing, audio, export, and QA hooks intact.

**Architecture:** A pure TypeScript canvas/timeline/captions/renderer engine is shared by the Next.js Studio and a standalone offline player. Each episode owns its metadata JSON, narration JSON, assets, styles, scenes, and standalone entry; `scripts/build-films.mjs` bundles each episode into one inlined HTML file. Studio is split into focused React components, hooks, audio modules, and CSS Modules.

**Tech Stack:** Next.js 16.4.6, React 19.2.6, TypeScript 5.9.3, ESLint 9, Node 22, native CSS/CSS Modules, esbuild (new devDependency).

**Spec:** `docs/superpowers/specs/2026-12-21-reusable-film-engine-design.md`

## Global Constraints

- Keep Next.js 16.4.6, React 19.2.6, TypeScript 5.9.3, Node 22; no Tailwind rewrite.
- EP001 canonical facts: 19 scenes, 366 beats, 127 parts (125 speech + 2 silence), total `1190.91` s; scene code stays visually identical.
- Studio captions, timeline active line, and SRT use canonical MSA narration beats with real timestamps (not the old 310-line dialect `script.json` estimate). Legacy dialect data is archived only.
- Studio does not play or mix built-in narration; standalone player does. Studio audio clips/IndexedDB (`builder-studio-audio`) and `localStorage.bridgeTitle` behavior stays unchanged.
- Preserve standalone public API `window.__film` in `public/episodes/EP001-bridge-from-scratch/index.html` with `durationSeconds`, `time`, `renderAt(t)`, `frame(t)`, `narrationReady`, `narrationParts`, `narrationFailed`; preserve `QA_AUDIO=1` reporting `ready:125` / `failed:0`.
- Keep ignored local WAVs `public/audio/EP001-native/parts/*.wav` untouched; never commit them.
- Keep production material in `episodes/EP001-bridge-from-scratch/{02_script,_qa,export,REMAINING.md}`; archive dialect data under `02_script/legacy/`.
- Code and docs in English; user replies in Arabic. Never write in `/tmp`; repo-local ignored `.cache/` only. Do not touch `.cache/improve-me/`. Never open images unless asked. No `git reset --hard` or force push. Treat unexpected files as user work. Keep working tree clean after each commit.

## Review Focus

Spec-implied failure modes, each pinned by a test in the owning task:

1. Pace change while clips/recording/captions exist: track times scale, preview source time is `trackTime / pace`, source time clamps at `narration.total - 0.001`, audio clips clamp and persist without drift (Task 1 + Task 6/8 smoke).
2. Silent/interstitial beats (`silent: true` or text starting `[`): never rendered in DOM captions, canvas overlay, Studio cue list, or SRT, while timing stays aligned (Task 3).
3. `file://` vs HTTP narration URLs: `partUrl` resolves `../../audio/...` from `public/episodes/<slug>/index.html`, `../../public/audio/...` from repo-level episodes, and `/audio/...` over HTTP; failed parts count rather than hang (Task 5).
4. Renderer edges: t=0/end normalization, scene fade boundaries, 16:9 fit/letterbox transform at non-16:9 targets, caption wrap/box geometry (Task 3 + Task 5 pixel parity).
5. Episode metadata/assets: missing required JSON keys fail the standalone build loudly; optional fields (disclaimer) omit clean DOM; poster/font resolve in both Next Studio and inlined standalone; `?episode=EP000` legacy iframe stays (Task 4, 5, 6, 10).

---

## Task 1: Engine contracts, theme/math, canonical timeline

**Files:**
- Create: `src/engine/types.ts`
- Create: `src/engine/canvas/theme.ts`
- Create: `src/engine/canvas/math.ts`
- Create: `src/engine/timeline.ts`
- Create: `tests/timeline.test.mjs`

**Interfaces:**
- Consumes: nothing.
- Produces: types `Beat`, `NarrationPart`, `Scene`, `NarrationManifest`, `Cue`, `Timeline`, `SceneDraw`, `SceneKit`, `AssetRef`, `EpisodeMeta`, `EpisodeDefinition`; constants `W=1920`, `H=1080`, `CX=960`, `C`, `FONT`; math `clamp`, `lerp`, `lin`, `smooth`, `seg`, `eOut`, `eIn`, `eIO`, `pulse`, `rnd`, `hexRGB`, `rgba`, `mixHex`, `ar`, `fmt`; timeline `createTimeline(narration, pace=1)`, `sourceTime(track, time)`, `sceneIndexAt(narration, sourceT)`, `beatAt(narration, sourceT)`, `activeBeatAt(narration, sourceT)`, `cues(scene, localTime)`.

- [ ] **Step 1: Write failing tests** in `tests/timeline.test.mjs` importing from `../src/engine/timeline.ts`. Use a tiny 2-scene fixture (total 10, scene 0 `[0,5]` beats `one [0.5,2]`, `two [2.5,4.5]`, `[pause] [4.6,5] silent`, cues `{break:2}`; scene 1 `[5,10]` beat `three [6,9.5]`, cues `{end:9}`). Assert:
  - `createTimeline(fixture)` returns `total=10`, 4 cues; first cue equals `{scene:0,i:0,start:0.5,end:2,sourceStart:0.5,sourceEnd:2,text:"one",silent:false,partId:"p1"}`; silent beat has `silent:true`.
  - `createTimeline(fixture, 1.5)` has `total=15`, first cue `start=0.75,end=3`; `sourceTime(track, 3)` is `2`; negative clamps to `0`; large clamps to `9.999`.
  - paces `0`, `-1`, `NaN`, `Infinity` throw `RangeError`.
  - `activeBeatAt` at `0.4` gives `pre=true, sceneIndex=0`; at `1` gives beat `one`; at `4.7` gives silent beat; at `5.2` gives `sceneIndex=1, pre=true`; at `12` clamps to last beat of scene 1.
  - `cues(scene0, 2.5)`: `q("break") === 2`, `q("missing")` falls back to beat or end; `at("break",1)` is `smooth(seg(2.5,2,3))`; `off`/`win` follow the old core_d formulas.

- [ ] **Step 2: Run test** `node --test tests/timeline.test.mjs` — expect import/module failure.

- [ ] **Step 3: Implement modules**:
  - `types.ts`: `SceneKit = typeof import("./canvas")`; `SceneDraw = (ctx: CanvasRenderingContext2D, L: number, S: number, sc: Scene, kit: SceneKit) => void`; `NarrationManifest` fields `version:1, lead, total, speechParts, silenceParts, scenes`; `Timeline` fields `{pace,total,cues}`; `EpisodeMeta` fields from episode JSON (`id, slug, title, lang:"ar", dir:"rtl", audio:{dir}`, `cover:{kicker,titleHtml,ariaLabel}`, `standalone:{documentTitle, filmAriaLabel, brand, epLabel, initialTag, initialTitle, voicesCopy, disclaimer?, exportName}`, `studio:{documentTitle, documentDescription, projectName, notesSubtitle, notesBody, standaloneLabel, exportName, srtName}`); `EpisodeDefinition = EpisodeMeta & { narration, scenes, assets:{font,coverArt,poster} }`; `AssetRef = string | {src:string}`.
  - `theme.ts`: copy exact `W,H,CX,C,FONT` and palette hex values from `episodes/EP001-bridge-from-scratch/_build/core_a.js`.
  - `math.ts`: copy exact bodies of core_a math helpers and `ARD/ar/fmt`; default parameter values must match (`clamp(v,a=0,b=1)` etc).
  - `timeline.ts`: port core_a scene/beat lookup with canonical normalization `clamp(sourceT,0,narration.total-0.001)`; port core_d `cues(sc,L)` unchanged semantics (`has`/`q`/`at`/`off`/`win`), where `seg(t,a,b)=smooth(clamp((t-a)/(b-a)))`; `createTimeline` builds cues from narration beats with scaled track times.

- [ ] **Step 4: Run tests** `node --test tests/timeline.test.mjs` — PASS. Run `npx tsc --noEmit` — PASS.

- [ ] **Step 5: Commit** `git add src/engine tests/timeline.test.mjs && git commit -m "feat(engine): add canonical timeline and math contracts"` (single-line message).

---

## Task 2: Canvas kit extraction

**Files:**
- Create: `src/engine/canvas/primitives.ts`
- Create: `src/engine/canvas/scenery.ts`
- Create: `src/engine/canvas/index.ts`
- Create: `tests/canvas.test.mjs`

**Interfaces:**
- Consumes: `theme.ts`, `math.ts` from Task 1.
- Produces: all old core_b/core_c/core_d drawing helpers (except `cues`, now in timeline): `rr, fillRR, line, curveQ, arrow, ribbon, poly, txt, label, tickMark, xmark, badge, card, bg, dimH, dimV, valley, water, truck, drawTruckWings, beamI, deckSide, gauge, sun, clockFace, backdrop, sheet, book, pylon, tagPill, glow`; barrel `index.ts` re-exports theme, math, primitives, scenery.

- [ ] **Step 1: Write failing test** `tests/canvas.test.mjs` importing `* as kit from "../src/engine/canvas/index.ts"`: assert every helper name above is a function, `W/H/CX` values, `rgba("#FF8A00",.5)` matches core_a output, `mixHex` midpoint, `clamp/lerp/smooth/seg/eIO` fixture values, `ar(123)` maps digits to Arabic-Indic, `fmt(65)` is `"01:05"`.

- [ ] **Step 2: Run test** `node --test tests/canvas.test.mjs` — expect failure.

- [ ] **Step 3: Port helpers verbatim** from `episodes/EP001-bridge-from-scratch/_build/core_b.js`, `core_c.js`, and `core_d.js` (excluding `cues`) into typed TS. Preserve every default, condition, color, alpha, and draw call; add option-object types from actual usage (optional fields, not `any`). Export each helper by name. `index.ts` re-exports everything; nowhere export globals.

- [ ] **Step 4: Run test + typecheck** `node --test tests/canvas.test.mjs && npx tsc --noEmit` — PASS.

- [ ] **Step 5: Commit** `git add src/engine/canvas tests/canvas.test.mjs && git commit -m "feat(engine): extract typed canvas drawing kit"`.

---

## Task 3: Captions and renderer

**Files:**
- Create: `src/engine/captions.ts`
- Create: `src/engine/renderer.ts`
- Create: `tests/captions.test.mjs`
- Create: `tests/renderer.test.mjs`

**Interfaces:**
- Consumes: Tasks 1-2 (`types`, `timeline`, `canvas`).
- Produces:
  - `captionStateAt(narration, sourceT): CaptionState` where `CaptionState = {scene, beat, sceneIndex, beatIndex, pre, silent, tag, title, sub, opacity, offsetY}`.
  - `wrapCaptionLines(measure, text, maxWidth=1640): string[]`.
  - `drawCaptionOverlay(ctx, narration, sourceT, size): void`.
  - `formatSrt(timeline): string` (BOM + numbered cues), `buildSrtBlob(timeline): Blob`.
  - `createRenderer(episode): FilmRenderer` with `drawFrame(ctx, sourceT)`, `renderTo(target, sourceT)`; target is `{width:number; height:number; getContext(id:"2d"): CanvasRenderingContext2D|null}`.

- [ ] **Step 1: Write failing caption tests** `tests/captions.test.mjs`:
  - `captionStateAt(fixture, 0.4)` → `pre=true, sub="", opacity=0`; `sourceT=1` → `sub="one"`, `opacity` between 0 and 1; `sourceT=1.5` → opacity approaches 1; silent beat at `4.7` → `silent=true, sub="", opacity=0`; scene 1 at `6` → `tag="B", title="Second"`.
  - `wrapCaptionLines` with `{measureText:(s)=>({width:s.length*10})}`: `("one two three", 80)` → `["one two","three"]`; long single word stays on one line; empty text → `[]`.
  - `formatSrt(createTimeline(fixture))`: starts with `\uFEFF`, numbers cues, formats `0.5` → `00:00:00,500`, `2` → `00:00:02,000`, `61.5` → `00:01:01,500`, includes `one`, excludes `silent` and empty cues.
  - `drawCaptionOverlay` with recording fake ctx: active beat draws `fillText` with white fill and rounded dark box; silent/opacity 0 draws nothing.

- [ ] **Step 2: Write failing renderer test** `tests/renderer.test.mjs` with a fake 2D context (records ops) and fake episode using the fixture + two stub scenes (each calls `ctx.fillRect(1,1,1,1)`). Assert `renderTo` resets transform, fills `C.bg`, applies fit scale/center transform (test 1920x1080 and 960x1080), invokes scene draw, clamps `sourceT` at negative/end, and adds a fade overlay `fillRect(0,0,1920,1080)` near scene boundary/end where old fade math produces `fa > 0.002`.

- [ ] **Step 3: Run tests** expect failures.

- [ ] **Step 4: Implement**:
  - `captions.ts` ports old `engine.js` caption DOM math (`silent = beat.silent || beat.text.startsWith("[")`; fade in `0.24`, fade out `0.15`, translate 10px) and old `src/app/film.ts` overlay styling (`font 700 ${size}px Cairo,Arial`, rtl, center, wrap max 1640, box `roundRect(960-w/2, y-size*1.12, w, size*1.58, 16)`, `rgba(13,14,16,.9)`, white text, y formula). `buildSrtBlob` type `text/plain;charset=utf-8`.
  - `renderer.ts` ports old `engine.js` `drawFrame`/`renderTo` exactly (norm, scene lookup, backdrop, scene call, restore, fade in/out, resize/scale/center transform).

- [ ] **Step 5: Run tests + typecheck** `node --test tests/captions.test.mjs tests/renderer.test.mjs && npx tsc --noEmit` — PASS.

- [ ] **Step 6: Commit** `git add src/engine/captions.ts src/engine/renderer.ts tests/captions.test.mjs tests/renderer.test.mjs && git commit -m "feat(engine): add captions, SRT and shared renderer"`.

---

## Task 4: EP001 episode module, narration build, scenes and registry

**Files:**
- Create: `src/episodes/EP001-bridge-from-scratch/episode.json`
- Create: `src/episodes/EP001-bridge-from-scratch/narration.json` (generated)
- Create: `src/episodes/EP001-bridge-from-scratch/index.ts`
- Create: `src/episodes/EP001-bridge-from-scratch/styles.css`
- Create: `src/episodes/EP001-bridge-from-scratch/assets/{cairo.woff2,Cairo-LICENSE.txt,canyon.jpg,cover.jpg}`
- Create: `src/episodes/EP001-bridge-from-scratch/scenes/index.ts` and `scene_01.ts` … `scene_19.ts`
- Create: `src/episodes/registry.ts`
- Create: `episodes/EP001-bridge-from-scratch/02_script/legacy/{script_dialect.json,timings_dialect.json}`
- Modify: `scripts/build-ep001-narration.mjs`
- Modify: `episodes/EP001-bridge-from-scratch/_qa/export_mp4.mjs`, `episodes/EP001-bridge-from-scratch/_qa/mux_audio.mjs`
- Test: `tests/episode-data.test.mjs`

**Interfaces:**
- Consumes: engine `EpisodeDefinition`/`SceneDraw`/types from Task 1; canvas kit from Task 2.
- Produces: `episode` export implementing `EpisodeDefinition`; `episodes`, `defaultEpisode`, `getEpisodeBySlug(slug)` from `src/episodes/registry.ts`; JSON files read by the standalone build in Task 5.

- [ ] **Step 1: Write failing test `tests/episode-data.test.mjs`** using `node:fs` only (no TS episode import): read `episode.json` and `narration.json`; assert `narration.total` within 0.01 of `1190.91`, 19 scenes, sum of beats 366, parts 127, speech parts 125, silence parts 2, every beat/cue valid; `episode.json` has non-empty required `id/slug/title/lang/dir`, `cover.{kicker,titleHtml,ariaLabel}`, `studio.{documentTitle,documentDescription,projectName,notesSubtitle,notesBody,standaloneLabel,exportName,srtName}`, `standalone.{documentTitle,filmAriaLabel,brand,epLabel,initialTag,initialTitle,voicesCopy,exportName}`, `audio.dir === "/audio/EP001-native/parts"`; assets `cairo.woff2`, `canyon.jpg`, `cover.jpg` exist non-empty; legacy `script_dialect.json` and `timings_dialect.json` exist and parse; 19 files matching `scene_*.ts` and each contains `export const draw` and no `DRAW[`; `styles.css` references `./assets/cairo.woff2` and `./assets/canyon.jpg` and no `_build`.

- [ ] **Step 2: Run test** `node --test tests/episode-data.test.mjs` — expect failure (missing files).

- [ ] **Step 3: Implement data, metadata and assets**:
  - Copy assets with shell `mkdir -p .../assets && cp _build/cairo.woff2 _build/canyon.jpg _build/Cairo-LICENSE.txt src/episodes/EP001-bridge-from-scratch/assets/ && cp public/cover.jpg src/episodes/EP001-bridge-from-scratch/assets/cover.jpg`. Keep `public/cover.jpg` until cleanup Task 10.
  - Write `episode.json` with exact copy: title `كيف تبني جسراً من الصفر؟`, cover kicker `تحدّي الهندسة`, titleHtml `كيف تبني <em>جسراً</em> من الصفر؟`, ariaLabel `تشغيل الفيلم`; standalone documentTitle `كيف تبني جسراً من الصفر؟ | Builder Studio · EP.001`, filmAriaLabel `فيلم تعليمي: كيف تبني جسراً من الصفر؟`, brand `Builder Studio`, epLabel `EP. 001`, initialTag `التحدي`, initialTitle `لدينا مشكلة`, voicesCopy matching old build.mjs (`التعليق الصوتي الكامل مقسّم إلى ١٢٥ مقطعاً ومسجّل داخل الفيلم ومتزامن مع الرسوم. يمكنك أيضاً استيراد تسجيل صوتي بديل.`), disclaimer `""`, exportName `EP001-How-to-Build-a-Bridge`; studio documentTitle `Bridge from Scratch · Builder Studio`, documentDescription `Preview Arabic captions and animation in Builder Studio.`, projectName `Bridge from Scratch`, notesSubtitle `Bridge from Scratch · Arabic edition`, notesBody exact old Notes paragraph (`The original canyon artwork was sharpened without generating new imagery. Captions have more reading time, and the scene counter is hidden.`), standaloneLabel `Open standalone film`, exportName `Bridge from Scratch`, srtName `bridge-ar.srt`.
  - Update `scripts/build-ep001-narration.mjs` to write pure JSON to `src/episodes/EP001-bridge-from-scratch/narration.json` (`JSON.stringify(manifest)` / pretty 2-space allowed), never `_build/narration.js`; run `node scripts/build-ep001-narration.mjs`.
  - Copy legacy dialect JSON: `mkdir -p episodes/EP001-bridge-from-scratch/02_script/legacy && cp episodes/EP001-bridge-from-scratch/_build/script.json episodes/EP001-bridge-from-scratch/02_script/legacy/script_dialect.json && cp episodes/EP001-bridge-from-scratch/_build/timings.json episodes/EP001-bridge-from-scratch/02_script/legacy/timings_dialect.json`.
  - Update `_qa/export_mp4.mjs` and `_qa/mux_audio.mjs` to read `src/episodes/EP001-bridge-from-scratch/narration.json` with `JSON.parse` instead of `_build/narration.js`; run `node --check` on both.

- [ ] **Step 4: Create `styles.css` and `index.ts`**:
  - `styles.css`: `@font-face` for Cairo using `url("./assets/cairo.woff2")` with old weights/format, plus `#cover { background-image: url("./assets/canyon.jpg"); }` (other `#cover` layout stays in engine `player.css` in Task 5).
  - `index.ts`: import metadata/narration JSON, `coverArt` from `./assets/canyon.jpg`, `poster` from `./assets/cover.jpg`, `scenes`; export `episode: EpisodeDefinition` with `assets: { font: "./assets/cairo.woff2", coverArt, poster }`, narration cast to `NarrationManifest`.
  - `registry.ts`: `episodes = [episode]`, `defaultEpisode = episode`, `getEpisodeBySlug`.

- [ ] **Step 5: Migrate scenes** with a one-shot Node inline codemod (no `/tmp` files): for each `_build/scene_NN.js`, copy body inside `DRAW[n]=(c,L,S,sc)=>{...}` into `scenes/scene_NN.ts` as `export const draw: SceneDraw = (c,L,S,sc) => {...};`; scan identifiers against engine exported names and prepend `import type { SceneDraw } from "@/engine/types";`, `import { cues } from "@/engine/timeline";`, and one import of used names from `@/engine/canvas` (`W,H,CX,C,FONT`, all math/primitives/scenery helpers). Create `scenes/index.ts` exporting ordered array of 19 draws. Do not alter scene math/colors/coordinates. Run `npx tsc --noEmit` and `grep -rn 'DRAW\[' src/episodes` (must be empty).

- [ ] **Step 6: Run test** `node --test tests/episode-data.test.mjs` — PASS. Commit `git add src/episodes scripts/build-ep001-narration.mjs episodes/EP001-bridge-from-scratch/_qa episodes/EP001-bridge-from-scratch/02_script/legacy tests/episode-data.test.mjs && git commit -m "feat(ep001): move episode data, scenes and assets into episode module"`.

---

## Task 5: Standalone player, narration helper and deterministic build

**Files:**
- Create: `src/engine/narration.ts`
- Create: `src/engine/player/player.css`
- Create: `src/engine/player/template.html`
- Create: `src/engine/player/StandalonePlayer.ts`
- Create: `src/engine/player/standalone.ts`
- Create: `src/episodes/EP001-bridge-from-scratch/standalone.ts`
- Create: `scripts/build-films.mjs`
- Modify: `package.json`, `package-lock.json`
- Test: `tests/narration.test.mjs`

**Interfaces:**
- Consumes: Task 1 `createTimeline`/`sourceTime`; Task 3 `createRenderer`/`captionStateAt`/`buildSrtBlob`; Task 4 `episode`, JSON metadata.
- Produces: `resolvePartUrl(partId, audioDir, location)`; `startStandaloneFilm(episode)`; generated `public/episodes/EP001-bridge-from-scratch/index.html` with `window.__film` contract.

- [ ] **Step 1: Capture baseline frames before changing output**. Start static server (`python3 -m http.server 3010 --directory public`, background), run `QA_PORT=3010 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 12 282 347 405 585 1102 1190`, copy `t-*.png` to `.cache/qa-baseline/`, stop server. Do not commit baseline (ignored under `.cache/`).

- [ ] **Step 2: Write failing `tests/narration.test.mjs`** importing `resolvePartUrl` from `../src/engine/narration.ts`: HTTP `https://example.test/...` → `/audio/EP001-native/parts/p1.wav`; `file:` pathname `/home/u/public/episodes/EP001-bridge-from-scratch/index.html` → `../../audio/EP001-native/parts/p1.wav`; `file:` pathname `/home/u/episodes/EP001-bridge-from-scratch/index.html` → `../../public/audio/EP001-native/parts/p1.wav`; trailing slashes normalized. Run `node --test tests/narration.test.mjs` — expect failure.

- [ ] **Step 3: Implement engine player and template**:
  - `narration.ts`: implement `resolvePartUrl(partId, audioDir, location = window.location)` using `audioDir.replace(/^\/|\/$/g,"")`; over `file:` prefix `../../` if pathname includes `/public/` else `../../public/`; otherwise `/${dir}/`; append `${partId}.wav`.
  - `player.css`: port standalone styling from old `episodes/EP000-bridge-load-test/player.html` inline `<style>`, old `_build/film.css` (except `@font-face` and cover image URL now episode `styles.css`), and `.disclaimer-sub`; keep all control/caption/mobile classes and IDs consistent with template.
  - `template.html`: engine-owned HTML with old shell IDs/markup (`film`, `cover`, header brand/save, overlay/scrim/caption, footer, popups, notice) and tokens: `%%DOCUMENT_TITLE%%`, `%%LANG%%`, `%%DIR%%`, `%%FILM_ARIA%%`, `%%BRAND%%`, `%%EP_LABEL%%`, `%%COVER_KICKER%%`, `%%COVER_TITLE_HTML%%`, `%%COVER_ARIA%%`, `%%INITIAL_TAG%%`, `%%INITIAL_TITLE%%`, `%%DISCLAIMER_BLOCK%%` (empty or disclaimer div), `%%VOICES_COPY%%`, `%%STYLE%%`, `%%SCRIPT%%`.
  - `StandalonePlayer.ts`: port `_build/player.js` (504 lines) to typed TS preserving all behaviors: icon injection, chapters ticks/popup, speed buttons `[0.5,0.75,1,1.25,1.5,2]`, narration manifest preload/fetch via `resolvePartUrl`, WebAudio schedule/seek/pause/sync, reader voice select/import recording, SRT/TXT downloads (use engine `buildSrtBlob` with timeline pace 1 and `episode.studio.srtName` or old filename behavior), cover start click, MediaRecorder export with filename `episode.standalone.exportName + .mp4/.webm`, fullscreen, resize, URL params `t`/`chrome=0`, pointer/key warm audio, pagehide/visibility cleanup, keyboard shortcuts. Use `createRenderer(episode)` for drawing and `captionStateAt` for DOM caption updates (tag/title/sub/opacity/translateY). Expose exact `window.__film = { durationSeconds, time, renderAt, frame, narrationReady, narrationParts, narrationFailed }`. `standalone.ts` exports `startStandaloneFilm(episode)`.
  - `src/episodes/EP001-bridge-from-scratch/standalone.ts`: import `../../engine/player/player.css`, `./styles.css`, `startStandaloneFilm`, `episode`; call `startStandaloneFilm(episode)`.

- [ ] **Step 4: Add build script and scripts**:
  - Run `npm install --save-dev esbuild`.
  - Create `scripts/build-films.mjs`: discover sorted `src/episodes/*/standalone.ts` with sibling `episode.json`/`narration.json`; validate required metadata keys; bundle with esbuild (`bundle:true, format:"iife", platform:"browser", target:["chrome100"], write:false, outdir: public/episodes/<slug>, loader:{".woff2":"dataurl",".jpg":"dataurl",".png":"dataurl"}, alias:{"@": src}, legalComments:"none"`); read emitted `.js` and `.css` files; replace all template tokens via function replacer (escape `</script`/`</style` in inlined contents), throw if any `%%...%%` token remains; write `<dest>.tmp` then `renameSync` to `public/episodes/<slug>/index.html`; print slug, bytes, scene count, total, speech parts. Deterministic (sorted dirs, no timestamps).
  - `package.json`: add `"films:build": "node scripts/build-films.mjs"`, `"predev": "npm run films:build"`, `"prebuild": "npm run films:build"`, `"test": "node --test tests/*.test.mjs"`; keep existing scripts.
  - Run `node scripts/build-films.mjs`; verify `public/episodes/EP001-bridge-from-scratch/index.html` generated, contains no `%%`, `window.__film` present; run twice and compare `sha256sum` identical.

- [ ] **Step 5: Verify parity/audio**. Start static server on `public` again; run `QA_PORT=3010 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 12 282 347 405 585 1102 1190`; for each timestamp run `compare -metric AE .cache/qa-baseline/t-X.png episodes/EP001-bridge-from-scratch/_qa/shots/t-X.png null:` and expect `0`; run `QA_AUDIO=1 QA_PORT=3010 node .../capture.mjs 12` and expect `{"ready":125,"parts":125,"failed":0}` in output; confirm health shows `dur:1190.91`. Stop server.

- [ ] **Step 6: Run tests** `npm test` — PASS; commit `git add package.json package-lock.json scripts/build-films.mjs src/engine/narration.ts src/engine/player src/episodes/EP001-bridge-from-scratch/standalone.ts public/episodes/EP001-bridge-from-scratch/index.html tests/narration.test.mjs && git commit -m "feat(engine): add standalone player and deterministic film build"`.

---

## Task 6: Integrate canonical engine into Studio and episode metadata

**Files:**
- Create: `src/studio/preview.ts`
- Create: `src/studio/utils.ts`
- Modify: `src/app/page.tsx`
- Modify: `src/app/Timeline.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `defaultEpisode` (Task 4), `createTimeline`/`sourceTime` (Task 1), `createRenderer` (Task 3), `captionStateAt`/`drawCaptionOverlay`/`buildSrtBlob` (Task 3).
- Produces: `clock(t)`, `save(blob, name)`, `assetSrc(asset)`, `drawPreview(canvas, renderer, narration, track, time, captions, size)`.

- [ ] **Step 1: Create `src/studio/utils.ts`** with exact old `clock` (MM:SS) and `save` (anchor download + revoke after 30 s), plus `assetSrc(asset): string` returning string or `asset.src`. Add a small pure-logic test in `tests/timeline.test.mjs` (or new `tests/utils.test.mjs`) if `assetSrc`/`clock` can be imported without DOM; verify `clock(65)==="01:05"` and `assetSrc({src:"x"})==="x"`.

- [ ] **Step 2: Create `src/studio/preview.ts`**:
```ts
export function drawPreview(canvas, renderer, narration, track, time, captions, size) {
  const src = sourceTime(track, time);
  renderer.renderTo(canvas, src);
  if (captions) drawCaptionOverlay(canvas.getContext("2d")!, narration, src, size);
}
```
Types: `renderer: FilmRenderer`, `narration: NarrationManifest`, `track: Timeline` from `@/engine/timeline`.

- [ ] **Step 3: Update Studio integration in `page.tsx`**:
  - Remove `import Script from "next/script"`, `./film` imports, `/film.js` loading, `window.bridgeFilm` references. Import `defaultEpisode` from `@/episodes/registry`, engine functions, and new preview/utils.
  - Replace state initial name with `defaultEpisode.studio.projectName`; keep localStorage override. Initialize ready true (canvas is ready on mount) or keep state set true in mount effect.
  - `renderer = useMemo(() => createRenderer(defaultEpisode), [])`; `track = useMemo(() => createTimeline(defaultEpisode.narration, pace), [pace])`.
  - Playback/draw/thumbnail/preview calls use `renderer` and `drawPreview`; Tone/size/captions behavior unchanged.
  - Replace SRT `srt(track)` with `buildSrtBlob(track)` and filename `defaultEpisode.studio.srtName`; notes/rename/export copy from `defaultEpisode.studio` (`notesSubtitle`, `notesBody`, `standaloneLabel`, `projectName`, links unchanged `/episodes/EP001-bridge-from-scratch/index.html` and `?episode=EP000`).
  - Captions cue list filters `c.text && !c.silent`; active cue lookup uses track cues (`c.end > time`); timeframe list uses canonical track cues.
  - Poster element uses `style={{ backgroundImage: \`url(${assetSrc(defaultEpisode.assets.poster)})\` }}` (no `/cover.jpg` dependency); keep legacy `?episode=EP000` iframe branch.

- [ ] **Step 4: Update `Timeline.tsx`** to accept `renderer: FilmRenderer`, `poster: string`; `Frames` renders first `<img src={poster} alt="" />`, finds cue from `track.cues`, calls `renderer.renderTo(frame, (cue.sourceStart + cue.sourceEnd) / 2)`, draws `(frame, 96,36,576,324,0,0,240,135)`; replace `clock` import with `@/studio/utils`. Remove old `./film`/`./audioModel` imports (audio paths updated in Task 7; for this task keep `./audioModel` until Task 7, or point to new path only after Task 7—coordinate: Task 7 moves audio; Task 6 keeps existing audio imports).

- [ ] **Step 5: Update `layout.tsx`** to import `episode.json` metadata (`import meta from "@/episodes/EP001-bridge-from-scratch/episode.json"`) and `@/episodes/EP001-bridge-from-scratch/styles.css`; export metadata title/description from `meta.studio`; `<html lang={meta.lang} dir={meta.dir}>`; keep Inter import and globals.css import. (Client wrapper requirement: `page.tsx` keeps `"use client"` because `EpisodeDefinition` carries functions.)

- [ ] **Step 6: Verify** `npx tsc --noEmit`, `npx eslint .`, `npm run build` all PASS; `grep -rn "film.js\|bridgeFilm" src/app` returns no matches. Commit `git add src/studio src/app tests && git commit -m "feat(studio): use canonical engine and episode metadata"`.

---

## Task 7: Move audio modules and split audio panel/dialog

**Files:**
- Move: `src/app/audioModel.ts` → `src/studio/audio/audioModel.ts`
- Move: `src/app/audio.ts` → `src/studio/audio/audio.ts`
- Create: `src/studio/audio/AudioPanel.tsx`
- Create: `src/studio/audio/AddSoundDialog.tsx`
- Delete: `src/app/AudioPanel.tsx`
- Modify: `src/app/page.tsx`, `src/app/Timeline.tsx`, `tests/audioModel.test.mjs`

**Interfaces:**
- Consumes: existing audio logic unchanged.
- Produces: `src/studio/audio/*` exports same functions/types (`AudioKind`, `AudioClipData`, `AudioClip`, `MIN_AUDIO_SECONDS`, `clampClip`, `moveClip`, `trimClipLeft`, `trimClipRight`, `loadAudioClips`, `saveAudioClip`, `deleteAudioClip`, `getAudioContext`, `decodeAudio`, cache/ensure/forget, `stopAudio`, `startAudio`, `createRecordingDestination`); `AudioPanel` props unchanged; `AddSoundDialog` props unchanged; `AUDIO_KIND_LABELS`.

- [ ] **Step 1: Move files and update imports** using `mkdir -p src/studio/audio`, `git mv src/app/audioModel.ts src/studio/audio/audioModel.ts`, `git mv src/app/audio.ts src/studio/audio/audio.ts`; fix relative imports inside `audio.ts` (`./audioModel` unchanged), update page/Timeline imports to `@/studio/audio/audio` etc, update test import to `../src/studio/audio/audioModel.ts`.

- [ ] **Step 2: Split `AudioPanel.tsx`** by extracting `AudioPanel` (keep exact props/markup/classNames) and `AddSoundDialog` (upload/record UI and recorder logic, props `defaultVoiceName`, `onAdd`), importing `clock` from `@/studio/utils`; keep existing behavior for kind/name/start/duration/volume edits, mic recording, validation, errors, busy state. Export `AUDIO_KIND_LABELS` from `AudioPanel.tsx`.

- [ ] **Step 3: Verify** `node --test tests/audioModel.test.mjs` (7/7), `npx tsc --noEmit`, `npx eslint .` PASS. Commit `git add ... && git commit -m "refactor(studio): move audio modules into studio folder"`.

---

## Task 8: Split Studio into components, dialogs and hooks

**Files:**
- Create: `src/studio/StudioApp.tsx`
- Create: `src/studio/components/{StudioHeader,FilmStage,CaptionsPanel,Timeline,TimelineFrames,Dialog}.tsx`
- Create: `src/studio/components/dialogs/{ExportDialog,NotesDialog,RenameDialog,RecordDialog}.tsx`
- Create: `src/studio/hooks/{usePlayback,useRecorder,useAudioClips}.ts`
- Modify: `src/app/page.tsx` (thin client wrapper `<StudioApp episode={defaultEpisode} />`)
- Delete: `src/app/Timeline.tsx`

**Interfaces:**
- Consumes: preview/utils/audio modules (Tasks 6-7), engine timeline/renderer.
- Produces:
  - `StudioApp({ episode }: { episode: EpisodeDefinition })` — owns state/wiring equivalent to old page (time, playing, rate, pace, cc, size, tab, clips, dialogs, errors, export).
  - `usePlayback(args: { total; rate; ready; recording; onDraw(t); onFinish() })` → `{ time, playing, position, seek, play, pause, toggle, reset }`.
  - `useAudioClips(args: { total; positionRef; onAdded? })` → `{ clips, selectedClip, setSelectedClip, notice, warning, addClip, updateClip, deleteClip, clampClips(nextTotal) }`.
  - `useRecorder(args: { canvasRef; durationText; exportName; onFinish; onStart })` → `{ recording, recordDestRef, startExport, cancelExport }` (uses MediaRecorder `canvas.captureStream(30)` + `createRecordingDestination()`, vp9/webm/mp4 fallback, 7 Mbps video/128 kbps audio, saves `exportName + .mp4/.webm`).
  - Presentational components receive typed props for existing UI blocks.

- [ ] **Step 1: Extract hooks** moving existing effects/handlers from `page.tsx` with no behavior change: rAF playback + keyboard (Space/±5s/Escape), draw on pause/ready (35fps throttle while playing), `startAudio`/`stopAudio` sync and cleanup, audio clip IndexedDB load/persist/clamp-on-pace, recording/export lifecycle, legacy `?episode=EP000` detection (can stay in StudioApp). Keep cleanup on pagehide/visibilitychange as today.

- [ ] **Step 2: Extract components** preserving exact DOM structure/class names/aria labels/icons/visible text:
  - `StudioHeader`: brand, rename button, notes, export button.
  - `FilmStage`: screen/card, canvas 1920x1080, poster overlay (`episode.cover.titleHtml`, `assetSrc(episode.assets.poster)`), big play, controls (range, play/restart/sound/clock/cc/rate/fullscreen), captions overlay via canvas.
  - `CaptionsPanel`: Arabic captions switch, reading pace options 1/1.25/1.5, text sizes 44/52/62, cue lines list (skip silent cues), Download captions (`buildSrtBlob` + `save`).
  - `Timeline` + `TimelineFrames`: transport, zoom, ruler, cue words, audio track drag/move/trim, needle; frames use `renderer.renderTo` and poster prop as in Task 6.
  - dialogs: `Dialog` common shell; `ExportDialog` (record real time / Arabic captions SRT); `RecordDialog` (progress + cancel); `NotesDialog` (episode.studio notes copy + two links); `RenameDialog` (localStorage `bridgeTitle`, maxLength 60); `AddSoundDialog` from Task 7.

- [ ] **Step 3: Thin `src/app/page.tsx`** (`"use client"`, import `defaultEpisode` and `StudioApp`, render `<StudioApp episode={defaultEpisode} />`); delete old `src/app/Timeline.tsx`.

- [ ] **Step 4: Verify** `node --test tests/*.test.mjs`, `npx tsc --noEmit`, `npx eslint .`, `npm run build` PASS; run quick dev smoke on root page (canvas renders, captions tab shows canonical MSA lines, play/pause works, audio tab renders, notes dialog text/links from episode). Commit `git add src/studio src/app && git commit -m "refactor(studio): split app into components, dialogs and hooks"`.

---

## Task 9: Split CSS into tokens, base, shared and component modules

**Files:**
- Create: `src/studio/styles/tokens.css`
- Create: `src/studio/styles/base.css`
- Create: `src/studio/styles/shared.module.css`
- Create: `src/studio/components/StudioHeader.module.css`
- Create: `src/studio/components/FilmStage.module.css`
- Create: `src/studio/components/CaptionsPanel.module.css`
- Create: `src/studio/components/Timeline.module.css`
- Create: `src/studio/components/Dialog.module.css`
- Create: `src/studio/audio/AudioPanel.module.css`
- Create: `src/studio/StudioApp.module.css`
- Modify: `src/app/globals.css` (replace 1357-line monolith with imports of tokens + base)
- Modify: Studio components/audio/dialog files to import CSS Modules and use module class names.

**Interfaces:**
- Consumes: existing component `className` usage from Tasks 7-8; exact selector blocks in old `src/app/globals.css`.
- Produces: no global Studio class names; only design tokens/custom properties and reset/base rules global; episode CSS owns Cairo font + standalone cover art.

- [ ] **Step 1: Extract tokens and base**: copy `:root` variables verbatim into `tokens.css`; copy reset/element rules (body, button, input, select, textarea, a, p, strong, etc.) into `base.css`; drop `@import "tailwindcss"` (native CSS only). Replace `src/app/globals.css` with only `@import "../studio/styles/tokens.css"; @import "../studio/styles/base.css";`.

- [ ] **Step 2: Map old selector blocks into CSS Modules** without changing visual declarations:
  - `StudioApp.module.css`: `.wrap`, workspace layout, fullscreen layout rules, pilot iframe.
  - `StudioHeader.module.css`: header/navbar/brand/mark/divider/project/right/notes/primary/export rules.
  - `FilmStage.module.css`: screen/card/poster/kicker/smallPlay/bigPlay/controls/buttons/rate/time/loading/error rules; remove hardcoded `/cover.jpg` background rule (poster image comes from `episode.assets.poster` inline).
  - `CaptionsPanel.module.css`: aside/tabs/settings/sectionTitle/switch/captions/lines/small controls; keep responsive behavior.
  - `Timeline.module.css`: timeline/trackHeader/transport/zoom/tracks/labels/scroll/strip/ruler/words/frames/needle/shade-for-timeline rules.
  - `AudioPanel.module.css`: audioTrack/audioBlock/trimHandle/audioPanel/audioCount/addSound/audioNotice/audioEmpty/audioList/audioItem/audioHead/kindDot/kindBadge/iconButton/audioMeta/audioField/audioRow/volumeField/addSwitch/addForm/fieldLabel/filePick/recorderBox/recTime/recDot/stopRec/recordPreview rules.
  - `Dialog.module.css`: modal/shade/close/secondary/option plus export/notes/rename/record dialog-specific rules.
  - `shared.module.css`: shared `.card` (or compose where needed) and any small shared utility declarations.
  - Keep all `@media` rules with their module selectors; keep CSS custom properties names.

- [ ] **Step 3: Update components** to import their module and replace `className="..."` strings with `styles.*` / template joins; keep DOM text, aria labels and behavior identical. Remove all global class string references not in `styles`.

- [ ] **Step 4: Verify** `npx tsc --noEmit`, `npx eslint .`, `npm run build` PASS; grep `src/app/globals.css` has no `.settings`/`.audioTrack`/`.timeline` rules; quick screenshot/visual smoke of root Studio at 1920x1080 and mobile width (no missing styles/unstyled panels). Commit `git add src/studio src/app/globals.css && git commit -m "refactor(studio): split global css into modules"`.

---

## Task 10: Cleanup old build files, docs and final verification

**Files:**
- Delete (git tracked only): `prepare.mjs`, `public/film.js`, `public/cover.jpg`, `public/episodes/EP001-bridge-from-scratch/.gitignore`, `episodes/EP001-bridge-from-scratch/index.html`, `src/app/film.ts`, `src/app/Timeline.tsx`, all files under `episodes/EP001-bridge-from-scratch/_build/`, all files under `public/episodes/EP001-bridge-from-scratch/_build/` (old mirrors).
- Keep: `public/episodes/EP001-bridge-from-scratch/index.html` (new generated), local `public/audio/EP001-native/parts/*.wav`, `episodes/EP001-bridge-from-scratch/{_qa,02_script,export,REMAINING.md}`, `src/episodes/.../assets/*`, archived dialect JSON.
- Create: `docs/architecture.md`, `docs/adding-an-episode.md`
- Modify: `README.md`, `episodes/EP001-bridge-from-scratch/REMAINING.md`

**Interfaces:**
- Consumes: all prior tasks.
- Produces: repository with one source of truth for engine/episode/studio/build and accurate docs.

- [ ] **Step 1: Remove obsolete files explicitly** with `git rm -r episodes/EP001-bridge-from-scratch/_build public/episodes/EP001-bridge-from-scratch/_build` and `git rm prepare.mjs public/film.js public/cover.jpg public/episodes/EP001-bridge-from-scratch/.gitignore episodes/EP001-bridge-from-scratch/index.html src/app/film.ts src/app/Timeline.tsx` (plus any old audio files moved in Task 7 already gone). Do not run broad `find … rm`; do not touch `.cache/improve-me/` or WAVs. Verify `public/episodes/EP001-bridge-from-scratch/index.html` still exists and is the newly built file; `git status --short` shows only intended deletions/modifications.

- [ ] **Step 2: Write docs**:
  - `docs/architecture.md`: module map (`src/engine`, `src/episodes`, `src/studio`, `src/app`), data flow (narration JSON → canonical timeline → renderer/player; Studio vs standalone), build command/output, test commands, migration notes (legacy dialect archive, old `prepare.mjs`/mirrors removed).
  - `docs/adding-an-episode.md`: step-by-step new folder `src/episodes/<slug>/` with `episode.json`, `narration.json` (or generator), `assets/`, `scenes/` (SceneDraw modules), `styles.css`, `index.ts` (`EpisodeDefinition`), `standalone.ts`; add tall/wide metadata keys; register in `src/episodes/registry.ts`; run `npm run films:build`, `npm test`, typecheck/lint/build; note standalone QA API `window.__film` and per-episode Studio storage/scoping caveat.
  - Update `README.md` with current commands (`npm install`, `npm run dev` auto-builds films, `npm run films:build`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`) and paths (standalone `public/episodes/EP001-bridge-from-scratch/index.html`, Studio root `/`, legacy pilot `?episode=EP000`). Update `REMAINING.md` build/QA commands and new narration path `src/episodes/EP001-bridge-from-scratch/narration.json`.

- [ ] **Step 3: Final verification suite** (all must pass):
  - `npx tsc --noEmit`; `npx eslint .`; `npm test` (audioModel + timeline + canvas + captions + renderer + narration + episode-data).
  - `npm run films:build` reports slug `EP001-bridge-from-scratch`, 19 scenes, 125 speech parts, total 1190.91; run twice and compare `sha256sum public/episodes/EP001-bridge-from-scratch/index.html` identical.
  - `npm run build` completes successfully.
  - Standalone QA: static server on `public` at port 3010; capture `12 282 347 405 585 1102 1190`; compare every `t-*.png` against `.cache/qa-baseline/` with `compare -metric AE` = 0; `QA_AUDIO=1` run reports `ready:125, parts:125, failed:0`, health `dur:1190.91`; `window.__film` fields present; no `/film.js`/`bridgeFilm` references (`grep -rnE "bridgeFilm|film\\.js|prepare\\.mjs|_build|cover\\.jpg" src scripts public/episodes/EP001-bridge-from-scratch/index.html` returns none).
  - Studio smoke on built/dev server with headless Chromium: `/` 200, canvas 1920x1080 renders non-blank, captions tab shows MSA lines and mute/silent beats absent, pace select updates total and clamps persisted clips, timeline 14 thumbnails non-blank, audio add/trim/persist flow works, SRT download uses `bridge-ar.srt`, export modal starts/cancels cleanly, notes/rename copy from episode, `?episode=EP000` iframe loads legacy pilot, no console errors.
  - `git status --short` clean; `git log --oneline -1` shows final commit; do not push unless user asks.

- [ ] **Step 4: Commit** `git add -A && git commit -m "chore: remove legacy ep001 build artifacts and document architecture"`.

---

## Self-Review Notes

- Spec coverage: engine contracts/timeline/canvas/captions/renderer/narration/player (Tasks 1-3, 5); episode module/assets/scenes/registry/legacy archive (Task 4); standalone build/inlining/QA API (Task 5); Studio engine integration + episode metadata + timeline frames (Task 6); audio move/panel (Task 7); Studio components/hooks/dialogs (Task 8); CSS split to tokens/base/modules (Task 9); cleanup/docs/final parity/smoke (Task 10).
- Type consistency: `createTimeline` returns `{pace,total,cues}`; `Cue.sourceStart/sourceEnd` used by Timeline and SRT; `EpisodeDefinition` carries `studio`/`standalone` metadata used by build and Studio; `resolvePartUrl(partId, audioDir, location)` used by standalone; `drawPreview` uses `sourceTime(track, t)`; all names match across tasks.
- Review Focus tests assigned: pace/clamp Task 1; silent captions/SRT Task 3; file/http URL Task 5; renderer edges Task 3; metadata validation Task 4 + build script assertion Task 5.
- Verification commands can run offline except `npm install --save-dev esbuild` in Task 5 (network available; if blocked use local package cache and report).

