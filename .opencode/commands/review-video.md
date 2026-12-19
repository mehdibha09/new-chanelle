---
description: Run independent quality control on an episode or exported video.
agent: reviewer
---

Review: $ARGUMENTS

Steps:

1. Read `AGENTS.md` and load `builder-quality-control`.
2. Inspect facts, script, scene data, console errors, frames, typography, audio and export metadata.
3. Extract frames from the video at 0%, 25%, 50%, 75% and the final valid frame.
4. Use `PASS`, `FAIL`, `NOT CHECKED`, `NOT APPLICABLE` for each check.
5. Write `quality_report.md` and `issue_tracker.csv` in the episode folder.
6. Do not modify production files.
7. Report in Arabic: overall verdict, confirmed defects with severity, risks, next step.
