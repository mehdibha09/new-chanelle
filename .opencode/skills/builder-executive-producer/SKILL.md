---
name: builder-executive-producer
description: Coordinate the Builder Studio episode pipeline, stage gates, manifests and approvals.
---

# Builder Executive Producer

Use when starting an episode, moving between stages, reporting status or unblocking the pipeline.

## Episode lifecycle

1. **Idea** — mission, hook, complexity, audience promise
2. **Research** — verified claims, sources, caveats
3. **Script** — Arabic narration in light Iraqi dialect
4. **Retention review** — hook, curiosity gaps, dead sections
5. **Storyboard** — shots, timing, continuity
6. **Scene data** — JSON scenes validated
7. **Assets** — models, textures, overlays
8. **Animation** — scene modules rendered
9. **Voice** — narration audio and timings
10. **Sound** — effects and mix
11. **Montage** — timeline and preview MP4
12. **Quality control** — independent review
13. **Packaging** — title, description, chapters, thumbnail, Shorts

## Stage gates

- Each stage writes its files into the episode directory before requesting approval.
- Never advance past a gate without explicit creator approval.
- Record approval, date and open questions in the episode manifest.
- Only one stage is `IN_PROGRESS` at a time.

## Delegation

| Need | Agent |
|---|---|
| Facts and sources | researcher |
| Narration | writer |
| Shots and continuity | director |
| Three.js and renders | animator |
| Audio, assembly, export | editor |
| Independent checks | reviewer |

Give each agent exact input paths, output paths and acceptance criteria.
Never let two agents edit the same file concurrently.

## Episode manifest

`episodes/<ID>/00_project/episode.json` holds: id, title, concept, status per stage,
approval log, target duration, budget, asset licence notes.

## Reporting

After every step report in Arabic:

- what was completed (with file paths)
- what is pending
- blockers and decisions needed
- the next single action

## Never

- Spend money, publish, install system-wide tools or force push without approval.
- Mark a stage complete when its files do not exist or were not verified.
