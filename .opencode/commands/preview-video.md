---
description: Render a low-cost preview video and report what was verified.
agent: editor
---

Render a preview video for: $ARGUMENTS

Steps:

1. Read `AGENTS.md`, `docs/PROJECT_STATUS.md` and `docs/KNOWN_ISSUES.md`.
2. If the render pipeline does not exist yet, say so clearly and list what is missing. Do not
   fabricate a render.
3. Use the preview profile: 1280×720, 30 fps, shadow map 1024.
4. Render into `renders/previews/` (gitignored).
5. Probe the output with FFprobe and capture 3 frames from the video.
6. Inspect frames for errors and visual identity.
7. Report in Arabic: output path, measured metadata, observed issues, next step.
