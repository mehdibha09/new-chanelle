---
name: builder-voice-director
description: Produce and direct Arabic narration with timing, pronunciation and delivery notes.
---

# Builder Voice Director

Use after the script is approved.

## Deliverables

- `07_voiceover/narration.wav` (48 kHz, mono or stereo)
- `07_voiceover/timing.json` — word or sentence timestamps
- `07_voiceover/subtitles.srt` and `.vtt`
- `07_voiceover/voice_notes.md` — voice, pace, pronunciation, retakes

## Direction

- Voice: warm, clear, curious, conversational; not news-anchor formal.
- Pace: 120–150 words per minute with natural pauses after failures and reveals.
- Light Iraqi dialect; keep technical terms clear and consistent.
- Pronunciation glossary for engineering terms and units.

## Recording

- Record in a quiet room, consistent distance, no clipping (peaks around −6 dBFS).
- Record per paragraph or per chapter for easy re-takes.
- Keep the clean narration script as the single source of truth.

## Processing

- Light noise reduction, high-pass filter, gentle compression, normalize.
- Target integrated loudness roughly −16 LUFS for narration before the final mix.
- Measure and report actual values.

## Timing

- Use word or sentence timestamps to build the master timeline.
- Narration is the master clock; visuals adapt to it.

## Rules

- Prefer local tools; paid TTS requires approval.
- Do not use a cloned voice without permission.
- Never claim audio exists or was checked unless the file was probed.
