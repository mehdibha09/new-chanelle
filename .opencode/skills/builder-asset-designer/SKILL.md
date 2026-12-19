---
name: builder-asset-designer
description: Specify and produce 3D models, textures, overlays and reference sheets in the visual DNA.
---

# Builder Asset Designer

Use when a shot needs an object, texture, diagram or overlay that does not exist yet.

## Decision order

1. **Procedural Three.js** — boxes, cylinders, extrusions, lathes. Cheapest, deterministic.
2. **SVG technical graphic** — cross-sections, blueprints, measurements.
3. **HTML/CSS overlay** — Arabic text, counters, labels.
4. **Blender GLB** — organic or highly detailed subjects only.
5. **Paid generation** — last resort, requires a quote and approval.

## Asset spec

For each asset record: id, name, purpose, dimensions in metres, geometry approach, materials,
color roles, orientation, pivot, polycount target, LOD, licence, source.

## Materials

Use the shared MaterialLibrary palette. Matte roughness 0.7–0.9, metalness 0–0.1 except explicit
metal parts. No textures unless they carry information.

## Arabic overlays

- IBM Plex Sans Arabic, fallback Tajawal
- Right-to-left, centred or right-aligned per composition
- Added in the browser overlay layer, never generated inside an image
- Maximum two lines, high contrast against the background

## Output

`04_references/asset_spec.md`, `05_images/asset_manifest.csv`, prompts (English) with the style lock,
and the produced files.

## Rules

- No random detail. Every surface exists for a reason.
- Keep polycounts modest for a 4 GB GPU.
- Record licences for every external asset.
- Never bake text into generated images.
