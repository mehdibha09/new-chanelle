---
name: builder-quality-control
description: Independent verification of facts, visuals, sync and export metadata before publishing.
---

# Builder Quality Control

Use before approving an episode and after any significant change.

## Status vocabulary

`PASS`, `FAIL`, `NOT CHECKED`, `NOT APPLICABLE`.

Never write `PASS` without evidence from the actual artifact.

## Checklist

### Facts

- [ ] Every claim maps to a registry entry
- [ ] Units and conversions verified
- [ ] No invented sources, numbers or causality
- [ ] Illustrative animations labelled as illustrative

### Script and voice

- [ ] Hook in the first 15 seconds
- [ ] No dead sections; open loops closed
- [ ] Narration clear, light Iraqi, consistent terms
- [ ] Audio peaks and loudness measured

### Visuals

- [ ] Scene JSON valid; no missing assets
- [ ] Browser console clean
- [ ] Frames at 0%, 25%, 50%, 75%, final inspected
- [ ] Object continuity, counts, geometry, palette meanings
- [ ] Arabic RTL text correct and inside safe margins
- [ ] No forbidden visual styles

### Technical

- [ ] FFprobe: resolution, fps, codec, duration, audio stream
- [ ] Audio-video sync checked at two points
- [ ] File plays and is not truncated

## Issue tracker

`quality_report.md` and `issue_tracker.csv`: id, timestamp, category, severity, description,
responsible file, suggested fix, status.

## Rules

- Reviewer does not edit production files unless asked.
- If visual inspection is impossible, mark visuals `NOT CHECKED` and say so.
- Report in Arabic with evidence.
