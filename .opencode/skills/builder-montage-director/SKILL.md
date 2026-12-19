---
name: builder-montage-director
description: Assemble scenes, narration, overlays and sound into the final timeline and export.
---

# Builder Montage Director

Use when scenes and audio exist and the episode must be assembled.

## Inputs

- Rendered scene clips or live scene renders
- `07_voiceover/narration.wav` + `timing.json`
- `08_sound/sound_timeline.json`
- Overlays and subtitles

## Timeline

Write `09_editing/timeline.json`:

```json
{
  "episode": "EP001",
  "fps": 30,
  "resolution": [1920, 1080],
  "tracks": {
    "video": [{ "clip": "EP001_SC001", "start": 0, "duration": 6.0 }],
    "voice": [{ "file": "narration.wav", "start": 0 }],
    "sfx": [{ "file": "EP001_SFX_001.wav", "start": 3.2 }],
    "overlays": [{ "id": "EP001_TXT_001", "start": 0.5, "end": 3.0 }]
  }
}
```

## Assembly rules

- Narration is the master clock.
- Hard cuts by default; transitions only when motivated by the idea.
- Keep the visual DNA constant across joins.
- Do not re-render unchanged scenes; use the scene cache.
- Export preview first, review, then final.

## Export

- Preview: 1280×720, 30 fps, H.264 + AAC.
- Final: 1920×1080, 30 fps, H.264 + AAC 48 kHz.
- Verify with FFprobe: streams, duration, fps, resolution, audio.
- Inspect frames at the start, middle and end.

## Output

`09_editing/timeline.json`, `09_editing/editing_guide.md`, `10_exports/EPXXX-preview.mp4`,
`10_exports/EPXXX-final.mp4`, `10_exports/export_report.md` with measured metadata.

## Rules

- Never overwrite source assets.
- Never claim an export exists without probing the file.
