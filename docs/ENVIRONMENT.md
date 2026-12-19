# Environment

Detected on the creator's machine on 2026-12-19. Re-run `npm run doctor` once it exists to refresh.

## System

| Item | Value |
|---|---|
| Distribution | Kali GNU/Linux Rolling |
| Kernel / platform | Linux x86_64 |
| CPU | AMD Ryzen 7 4800H (8 cores / 16 threads) |
| RAM | 23 GiB total, ~15 GiB available |
| Disk | 349 GB root, 68 GB free (80% used) |
| Coding agent | OpenCode |
| Model | DeepSeek V4.1 Flash Free |

## Graphics

| Item | Value |
|---|---|
| GPU | NVIDIA GeForce GTX 1650 |
| VRAM | 4096 MiB |
| Driver | 550.163.01 |
| Backend | WebGL2 via ANGLE + SwiftShader in this sandbox (software rendering); target-machine GPU path not checked |

This sandbox verifies WebGL2 through SwiftShader software rendering. Hardware acceleration on the
creator's GTX 1650 remains **not checked**; `nvidia-smi` alone does not prove Chromium uses the GPU.

## Toolchain

| Tool | Version / source |
|---|---|
| Node.js | v22.22.3 |
| npm | 10.9.8 |
| Chromium | `@sparticuz/chromium` bundled with npm dependencies |
| WebGL2 | ANGLE / SwiftShader; verified by `npm run doctor` |
| FFmpeg | `@ffmpeg-installer/ffmpeg`, static Linux x64; H.264/libx264 export verified |
| FFprobe | `@ffprobe-installer/ffprobe`, static Linux x64; final metadata verified |
| Playwright | npm dependency controlling bundled Chromium |
| GitHub CLI | authenticated as `mehdibha09` (keyring, https) |

## Not yet verified

- WebGL rendering on the creator's NVIDIA GTX 1650 (this sandbox uses SwiftShader).
- `h264_nvenc` availability and performance on the target GPU.
- Peak VRAM usage during a 1080p render.

The 1080p software-render/export path completed in about 46 seconds in this sandbox; this is not a
performance estimate for the target GPU.
