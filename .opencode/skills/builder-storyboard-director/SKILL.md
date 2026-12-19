---
name: builder-storyboard-director
description: Convert an approved script into a shot-by-shot storyboard with timing and continuity.
---

# Builder Storyboard Director

Use after the script and retention review are approved.

## Per-shot fields

```json
{
  "shot_id": "EP001_SC003_SH02",
  "scene_id": "EP001_SC003",
  "start": 12.5,
  "duration": 4.0,
  "purpose": "show the beam bending under load",
  "camera": "side-orthographic",
  "objects": ["bridge-deck", "truck"],
  "action": "truck reaches center; deck sags",
  "animation": "A006 bendBeam",
  "text": null,
  "sfx": ["metal-creak-01"],
  "transition_out": "hard-cut",
  "continuity": "deck still intact; 2 supports; truck orange"
}
```

## Method

1. Split narration into beats.
2. For each beat ask: what changes visually, and what does the viewer learn?
3. Choose the cheapest shot that communicates it: still, diagram, simple motion, simulation.
4. Assign camera and animation from the catalogs.
5. Check continuity across shots: dimensions, counts, orientation, damage, materials.
6. Time the shot to the narration, not to a fixed grid.

## Rules

- Never illustrate a spoken noun when the sentence is about an action or cause.
- One dominant action per shot.
- Avoid shots the engine cannot produce; file an implementation request instead.
- Keep on-screen Arabic to two short lines.
- Prefer hard cuts; transitions must carry meaning.

## Output

`03_storyboard/storyboard.md`, `shot_list.json`, `visual_continuity.md`,
`asset_requirements.csv` (component, variant, quantity, notes).
