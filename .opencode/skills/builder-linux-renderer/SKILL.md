---
name: builder-linux-renderer
description: Operate the Linux rendering pipeline: environment checks, headless Chromium, frame capture and FFmpeg export.
---

# Builder Linux Renderer

Use when setting up, capturing, exporting or diagnosing renders on the creator's machine.

## Environment

- Kali GNU/Linux Rolling, Ryzen 7 4800H, 23 GiB RAM, GTX 1650 4 GB VRAM
- Node 22, FFmpeg 8, Chromium present, Playwright browsers cached
- Root disk ~80% full: keep caches small, clean render temp files

## Doctor checks

Before rendering verify:

1. Node and FFmpeg versions
2. WebGL renderer string inside Chromium (not just `nvidia-smi`)
3. `h264_nvenc` availability and a short test encode
4. Free disk space
5. Font availability for Arabic overlays

Report actual values. Never assume hardware acceleration.

## Quality profiles

| Profile | Size | FPS | Shadows |
|---|---|---|---|
| draft | 960×540 | 15 | 512 |
| preview | 1280×720 | 30 | 1024 |
| final | 1920×1080 | 30 | 2048 |

`pixelRatio = 1`. One browser, one worker by default.

## Export pipeline

- Seek frame `i` to `t = i / fps`; wait for scene readiness; capture PNG.
- Stream frames to FFmpeg stdin with backpressure; do not buffer all frames.
- Prefer NVENC; fall back to `libx264` (`-preset medium -crf 18 -pix_fmt yuv420p`).
- Verify output with FFprobe: codec, resolution, fps, duration, audio stream.
- Write into `renders/` (gitignored); never commit media.

## Troubleshooting

- Software rendering: check Chromium flags for GPU; test `--use-gl=egl` or `--use-angle=gl`.
- Black frames: wait for `document.fonts.ready` and scene readiness before capture.
- Slow capture: benchmark `page.screenshot` vs CDP `Page.captureScreenshot`.
- Disk full: clear `renders/cache`, keep only final outputs.

## Rules

- Never report a render as successful without inspecting a frame and probing the file.
