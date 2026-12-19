---
name: builder-sound-designer
description: Design sound effects and mix targets for Builder Studio episodes.
---

# Builder Sound Designer

Use when adding sound effects and mixing audio.

## Palette

- Mechanical: servo slides, ratchets, clicks, bolts
- Structural: metal creaks, low thuds, stress groans, cracks
- Material: concrete, wood, glass, water, air
- Confirmation: short clean tone for success
- Failure: low impact with short decay
- UI-like ticks only for diagrams and counters

Keep it minimal and informative. Sound explains action; it does not decorate.

## Rules

- Every sound effect must correspond to a visible action or a meaningful beat.
- No copyrighted music or samples without a licence.
- Prefer generated or CC0 sources; record licences in the manifest.
- Keep dialogue dominant: narration around −16 LUFS, effects 6–12 dB below narration.
- Avoid harsh high frequencies and sub-bass that small speakers cannot reproduce.

## Mix targets

- Integrated loudness: −14 to −16 LUFS
- True peak: ≤ −1 dBTP
- Stereo, 48 kHz, AAC 192 kbps in final export

## Output

`08_sound/sfx_manifest.csv`, `08_sound/sound_timeline.json`, `08_sound/mix_notes.md`
with measured loudness values.

## Verification

Measure loudness with FFmpeg (`loudnorm` or `ebur128`). Report real numbers.
