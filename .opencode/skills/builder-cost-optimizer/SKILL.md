---
name: builder-cost-optimizer
description: Choose the cheapest reliable production method for each shot and control spending.
---

# Builder Cost Optimizer

Use when planning production or considering a paid tool.

## Default: zero marginal cost

| Need | Free method |
|---|---|
| 3D stills and motion | Three.js procedural + deterministic render |
| Diagrams | SVG and HTML overlays |
| Narration | Human recording or local TTS |
| Sound effects | Generated with FFmpeg or CC0 libraries |
| Editing | FFmpeg timeline assembly |
| Thumbnail | Three.js frame + overlay |

## Paid tools

Only when a shot cannot be produced locally with acceptable quality.
Before any paid generation:

1. State what is being generated and why local methods are insufficient.
2. Get a quote.
3. Present cost and alternatives to the creator in Arabic.
4. Wait for explicit approval.
5. Record actual cost in `00_project/budget.csv`.

## Hardware budget

- GTX 1650, 4 GB VRAM, 23 GiB RAM, ~68 GB free disk.
- Prefer preview profile while iterating; render final once.
- Cache rendered scenes; never re-render unchanged scenes.
- Clean temporary frames and caches regularly.

## Rules

- Never start a paid API call silently.
- Prefer open formats and local tools.
- Report estimated and actual cost honestly.
- A cheaper shot that communicates the idea wins over a prettier expensive one.
