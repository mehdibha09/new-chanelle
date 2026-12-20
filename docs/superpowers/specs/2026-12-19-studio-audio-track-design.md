# Builder Studio — Audio Track Feature

## Intent

Give the user a way to add sound to the EP001 film in Builder Studio, see exactly
what was added, and change it directly. The user chose **both** kinds of sound:

- music / sound effects (uploaded audio files), and
- voiceover (uploaded files or recorded from the microphone).

They also chose the full timeline-track approach over a simple cue table or a
built-in effects-only library.

## Goals

- Add audio clips from an uploaded file (`MP3`, `WAV`, `M4A`, `OGG`, or any
  browser-decodable `audio/*` file) or by recording the microphone.
- Show every clip as a block on a third timeline row, **Audio**, and in an
  **Audio** sidebar tab with its name, kind, start/end time, duration and
  volume.
- Let the user change each clip: rename, change kind (Music / SFX /
  Voiceover), move it on the timeline, trim its start/end, change volume, and
  delete it.
- Play audio in sync with the film preview, including seek, pause and playback
  rate changes.
- Mix the audio clips into the exported video recording.
- Persist clips locally in the browser (IndexedDB) so they survive a page
  refresh, with no server or account required.

## Non-goals

- No cloud upload or sharing.
- No text-to-speech or automatically generated voiceover.
- No automatic lip-sync, transcription or timing alignment.
- No waveform editing, fades, crossfades or audio-only export.
- No new npm dependencies; use browser Web Audio / MediaRecorder APIs.

## Approaches considered

1. **Full Audio track with blocks + sidebar panel (chosen).** Upload or record,
   drag/trim blocks on the timeline, edit precise values in the sidebar. Most
   visible and editable; covers both sound types.
2. **Simple cue list only.** Add audio and edit start/end/volume with numeric
   fields, no draggable blocks. Easier but less visual.
3. **Built-in sound library only.** Pick from bundled effects, no uploads or
   microphone recording. Fast but does not cover voiceover.

## Design

### Data and persistence

```ts
type AudioKind = "music" | "sfx" | "voice";

type AudioClip = {
  id: string;
  name: string;
  kind: AudioKind;
  start: number;        // timeline seconds
  sourceStart: number;  // trim in-point inside the source audio
  duration: number;     // played length in timeline seconds
  sourceDuration: number;
  volume: number;       // 0..1
  blob: Blob;           // original audio bytes
};
```

- Store clips in IndexedDB database `builder-studio-audio`, object store
  `clips`, keyed by `id`. The `Blob` lives on the same record.
- On load, read all clips, create object URLs and decode each clip into an
  in-memory `AudioBuffer` for scheduling.
- Saving/deleting a clip updates IndexedDB immediately. If IndexedDB is
  unavailable, the feature still works for the session and shows a small
  warning.
- Clips are positioned in absolute timeline seconds. Changing reading pace
  keeps their timestamps; if the film becomes shorter, clips are clamped so
  they still fit inside the timeline.

### Adding sound

- **Add sound** button in the Audio sidebar opens a modal with two choices:
  - **Upload audio file** — file picker, kind selector (Music / SFX /
    Voiceover), name defaults to the file name.
  - **Record voiceover** — requests microphone permission, shows a live timer
    while recording, and adds the recording when stopped. Includes clear
    permission/error messages.
- New clips start at the current playhead, clamped so the clip fits within the
  film duration. A decoded clip longer than the film is trimmed to the film
  length by default.
- A short status line confirms the last action, e.g.
  `Added: bridge-theme.mp3 · Music · 00:12 – 00:38`.

### Sidebar Audio tab

The right sidebar gets two tabs: **Captions** and **Audio**. The Audio tab
contains:

- **Add sound** primary button.
- A list of all added clips ("what was added"), each showing name, kind badge,
  `start – end`, duration, and an editable card:
  - Name input
  - Kind select (Music / SFX / Voiceover)
  - Start time (seconds) and volume slider (0–100%)
  - Delete button
- Selecting a timeline block selects its card, and vice versa.

### Timeline Audio row

- Add a third row under Captions with an **Audio** label and a 36 px track.
- Each clip is a colored block positioned by `start / total` with width
  `duration / total`, labelled with its name. Colors: Music (teal), SFX
  (orange), Voiceover (violet).
- Dragging a block moves its start time (clamped to the film). Dragging its
  left/right edge trims the in/out point. Block interactions do not trigger
  the timeline seek click.
- Clips can overlap; they mix together during playback.

### Playback and export

- Use one shared `AudioContext`. On play (or rate change while playing),
  decode-cached `AudioBuffer`s are scheduled with `AudioBufferSourceNode`:
  offset accounts for playhead position and `sourceStart`, `playbackRate`
  follows the studio rate, and a `GainNode` applies clip volume.
- Pause, seek, stop, rate change and end-of-film stop all active sources and
  reschedule from the new playhead when needed.
- During video export, sources are also routed to a
  `MediaStreamAudioDestinationNode`. Its track is combined with
  `canvas.captureStream(30)` so the recorded WebM/MP4 includes the mixed audio.
  If there are no audio clips, export stays video-only as before.
- Export modal reports the number of audio clips included.

## Files expected to change

- New: `src/app/audio.ts` — clip types, IndexedDB storage, decoding,
  scheduling/playback engine.
- New: `src/app/AudioPanel.tsx` — Audio tab content, add/record modal pieces.
- Edit: `src/app/page.tsx` — wire audio state into play/pause/seek/rate/export,
  sidebar tabs.
- Edit: `src/app/Timeline.tsx` — Audio track row with movable/trim-able blocks.
- Edit: `src/app/globals.css` — audio tab, block and modal styling.

## Verification

- `npx tsc --noEmit`, `npx eslint .`, `npm run build`.
- Browser smoke test: upload an audio file, see it appear in the timeline and
  Audio list, change name/kind/start/volume, trim and delete, verify preview
  sync and that export still completes.
- No image review unless requested.
