---
description: Implement or update scene animation code for an approved storyboard.
agent: animator
---

Animate episode scenes: $ARGUMENTS

Steps:

1. Read `AGENTS.md`, `03_storyboard/shot_list.json`, `docs/ARCHITECTURE.md`,
   `docs/COMPONENT_CATALOG.md` and `docs/ANIMATION_CATALOG.md`.
2. Load `builder-threejs-director`, `builder-engine-architect` and `builder-animation-director`.
3. Implement or reuse object factories and deterministic animation functions.
4. Keep `renderFrame(timeSeconds)` pure with respect to time.
5. Validate scene data and run the typecheck once scripts exist.
6. Capture representative frames for each new scene and inspect them.
7. Update catalogs, `docs/PROJECT_STATUS.md` and `docs/KNOWN_ISSUES.md`.
8. Report in Arabic: what changed, frames captured, issues, next step. Never claim a render
   succeeded without checking the file.
