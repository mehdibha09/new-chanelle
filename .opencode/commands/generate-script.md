---
description: Generate the Arabic narration script and retention report for an episode.
agent: writer
---

Generate the script for episode: $ARGUMENTS

Steps:

1. Read `AGENTS.md`, `01_research/claim_registry.csv` and `research_report.md`.
2. Load `builder-scriptwriter` and follow its structure and voice.
3. Write `02_script/script_arabic.md`, `script_clean.txt`, `chapter_breakdown.md` and `hooks.md`.
4. Reference a claim ID for every factual statement.
5. Apply `builder-retention-editor` and write `02_script/retention_report.md`.
6. Do not add facts that are not in the registry.
7. Report in Arabic: estimated duration, hook options, open questions, next step.
