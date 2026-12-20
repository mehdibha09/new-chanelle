# Studio Audio Track Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add editable music/SFX/voiceover clips to Builder Studio with a visible Audio timeline row, sidebar list, synced preview, local persistence and mixed video export.

**Architecture:** Split pure clip math (`audioModel.ts`), browser audio/storage (`audio.ts`), sidebar + add/record dialog (`AudioPanel.tsx`), and timeline blocks (`Timeline.tsx`). `page.tsx` owns clip state and coordinates Web Audio scheduling with the existing rAF playhead and MediaRecorder export.

**Tech Stack:** Next.js 16 client components, React 19, TypeScript, Web Audio API, MediaRecorder, IndexedDB, lucide-react; no new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-19-studio-audio-track-design.md`

## Global Constraints

- No new npm dependencies.
- No cloud upload; clips persist in IndexedDB locally.
- Existing `outputPath` untouched; do not write to `/tmp`.
- Do not read screenshots/images unless the user asks.
- Keep `public/episodes/` mirror in sync only when film build changes (not touched here).

## Review Focus

- Trim handles cannot create clips shorter than 0.1 s or exceeding source/timeline bounds.
- Decoding an invalid or corrupted file shows an error and adds nothing.
- Microphone permission denial stops recording cleanly with an error and releases tracks.
- Starting/stopping/seek/rate changes stop all old audio sources so no delayed or overlapping playback leaks.
- Storage failure (IndexedDB unavailable) still allows session editing and shows a warning.

---

### Task 1: Pure clip math + tests

**Files:**
- Create: `src/app/audioModel.ts`
- Create: `tests/audioModel.test.mjs`

**Interfaces:**
- Produces: `AudioKind`, `AudioClipData`, `AudioClip`, `MIN_AUDIO_SECONDS`, `clampClip`, `moveClip`, `trimClipLeft`, `trimClipRight`, `formatAudioTime`? (use existing `clock` in UI).

- [ ] Write Node test asserting `moveClip` clamps to timeline, left trim clamps to source start 0 / timeline start 0, right trim clamps to source end / timeline end, min duration 0.1 s.
- [ ] Run `node --test tests/audioModel.test.mjs` → fails (module missing).
- [ ] Implement pure helpers in `src/app/audioModel.ts`.
- [ ] Re-run tests → pass.

### Task 2: Audio storage and playback engine

**Files:**
- Create: `src/app/audio.ts`

**Interfaces:**
- Consumes: types from `audioModel.ts`.
- Produces: `loadAudioClips()`, `saveAudioClip(clip)`, `deleteAudioClip(id)`, `decodeAudio(blob)`, `cacheAudioBuffer(id, buffer)`, `ensureAudioBuffer(clip)`, `forgetAudioBuffer(id)`, `getAudioContext()`, `createRecordingDestination()`, `startAudio(clips, fromTime, rate, total, extraDest)`, `stopAudio()`.

- [ ] Implement IndexedDB open/load/save/delete with database `builder-studio-audio`, store `clips`.
- [ ] Implement AudioContext singleton, decode + cache, `startAudio` scheduling with buffered sources/gains and generation token, `stopAudio` stops all sources.
- [ ] Run `npx tsc --noEmit`.

### Task 3: Audio sidebar panel + add/record dialog

**Files:**
- Create: `src/app/AudioPanel.tsx`

**Interfaces:**
- Props: `AudioPanel({ clips, total, selected, notice, warning, onSelect, onUpdate, onDelete, onAddClick })`
- Props: `AddSoundDialog({ onClose, onAdd })` where `onAdd(blob, name, kind): Promise<void>`.

- [ ] Audio list shows each clip with name, kind badge, start–end, duration, editable name/kind/start/volume, delete button, selected highlight.
- [ ] Add dialog has Upload tab (file input, kind, name) and Record tab (getUserMedia + MediaRecorder, timer, stop, audio preview, retry) with cleanup on unmount/close and error display.
- [ ] Run `npx tsc --noEmit`.

### Task 4: Wire page state/playback/export + timeline row + styles

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/Timeline.tsx`
- Modify: `src/app/globals.css`

**Interfaces:**
- `Timeline` new props: `clips`, `selectedClip`, `onSelectClip`, `onUpdateClip`.
- `page.tsx` loads clips on mount, clamps on pace change, schedules audio on play/seek/rate/clips change, mixes exported stream with `MediaStreamAudioDestinationNode`.

- [ ] Add sidebar tabs Captions/Audio, Add sound modal branch, clip CRUD handlers with persistence + status notice, storage warning.
- [ ] Add Audio row with colored blocks, drag move, edge trim, selection; labels row matches.
- [ ] Add CSS for audio panel, blocks/handles, dialog controls, recording state, responsive layout.
- [ ] Run `npx tsc --noEmit`, `npx eslint .`, `npm run build`, `node --test tests/audioModel.test.mjs`.
- [ ] Final report with untested (real microphone permission / full export playback) noted.
