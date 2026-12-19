---
description: Render the final 1080p video with audio and verify the export.
agent: editor
---

Render the final video for: $ARGUMENTS

Steps:

1. Confirm the preview was approved by the creator.
2. Read `AGENTS.md` and `docs/PROJECT_STATUS.md`.
3. Use the final profile: 1920×1080, 30 fps, shadow map 2048, pixel ratio 1.
4. Stream frames to FFmpeg; prefer NVENC, fall back to libx264. Never buffer the full sequence.
5. Output to `renders/final/` or the episode `10_exports/` (gitignored).
6. Verify with FFprobe: codec, resolution, fps, duration, audio stream.
7. Extract and inspect frames at 0%, 25%, 50%, 75% and the final valid frame.
8. Report in Arabic: output path, measured metadata, issues, next step. If any step could not be
   performed, state it explicitly.
