---
description: Create a new episode folder with the standard structure and idea brief.
agent: producer
---

Create a new Builder Studio episode.

Input / topic: $ARGUMENTS

Steps:

1. Read `AGENTS.md` and `docs/PROJECT_STATUS.md`.
2. Determine the next episode number (`EP001`, `EP002`, ...) from `episodes/`.
3. Create `episodes/<ID>-<slug>/` with the standard subfolders: `00_project`, `01_research`,
   `02_script`, `03_storyboard`, `04_references`, `05_images`, `06_animations`, `07_voiceover`,
   `08_sound`, `09_editing`, `10_exports`, `11_youtube`.
4. Write `00_project/episode.json` with id, title, concept, target duration, stage statuses set to
   `PENDING` and an empty approval log.
5. Apply the idea framework from `builder-idea-generator` to produce `00_project/idea_brief.md`
   with mission, hero object, antagonist, constraints, likely failure, discoveries and escalation.
6. Do not start research or write a script until the idea brief is approved.
7. Report in Arabic: folder path, episode id, brief summary, next step.
