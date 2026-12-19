---
name: builder-visual-dna
description: Enforce the channel's permanent visual identity across every shot and asset.
---

# Builder Visual DNA

Use before writing any visual prompt, storyboard or scene code.

Full reference: `docs/VISUAL_IDENTITY.md`.

## Palette with meaning

| Hex | Meaning |
|---|---|
| `#F4F3EF` | background |
| `#CACDD2` | existing components |
| `#20242A` | structure, outlines, text |
| `#FF8A00` | newly added component only |
| `#EF4444` | failure, stress, danger |
| `#14B8A6` | success |
| `#A5A9B0` | guides, grids, annotations |

Orange is not decoration. Red is not decoration.

## Scene checklist

- [ ] Warm off-white seamless background
- [ ] Matte simplified geometry, soft bevels
- [ ] One primary subject, generous negative space
- [ ] Orthographic or three-quarter isometric camera
- [ ] Soft studio lighting, subtle contact shadow
- [ ] Palette used only with its meaning
- [ ] Arabic text added as overlay, never baked into an image
- [ ] Composition leaves room for captions

## Camera vocabulary

Side orthographic, three-quarter isometric, top-down technical, controlled macro, cross-section.
No handheld, no Dutch angle, no unmotivated dolly.

## Signature gestures

Red highlight on the failing part; orange component slides in; teal success flash; attention shift
to the next problem; prototype becomes its real-world form.

## Style lock

Append the style lock paragraph from `docs/VISUAL_IDENTITY.md` to every image or video prompt.
Use its negative prompt list to reject drift.

## Rejection criteria

Inconsistent geometry, random palette, decorative particles, busy environment, dramatic lighting,
photoreal scenery, text inside generated images, changed materials between shots.
