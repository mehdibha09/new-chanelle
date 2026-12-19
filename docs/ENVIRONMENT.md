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
| Backend | WebGL2 (to be verified inside Chromium) |

Hardware acceleration inside headless Chromium is **not yet verified**. `nvidia-smi` alone does not
prove that Chromium renders on the GPU.

## Toolchain

| Tool | Version |
|---|---|
| Node.js | v22.22.0 |
| npm | 10.9.4 |
| FFmpeg | 8.0.1 (Debian build) |
| FFprobe | 8.0.1 |
| Chromium | `/usr/bin/chromium`, `/usr/bin/google-chrome` |
| Playwright browsers | cached (`chromium-1255`, `chromium_headless_shell-1255`) |
| GitHub CLI | authenticated as `mehdibha09` (keyring, https) |

## Not yet verified

- WebGL renderer string inside Chromium (`WEBGL_debug_renderer_info`).
- `h264_nvenc` availability and a successful 3-second encode test.
- Frame capture throughput and encoder throughput on this machine.
- Peak VRAM usage during a 1080p render.

These are `NOT CHECKED` until the doctor and benchmark scripts exist and are executed.
