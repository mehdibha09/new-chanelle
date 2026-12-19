---
name: builder-research-engine
description: Build a verified claim registry and source list for an episode.
---

# Builder Research Engine

Use before the script is written. Facts come first; the script serves the facts.

## Workflow

1. Restate the episode question and the physical system involved.
2. List the sub-questions that must be answered (loads, forces, materials, dimensions, limits).
3. Search for authoritative sources: textbooks, universities, standards, government bodies,
   manufacturers, peer-reviewed papers.
4. Extract claims one by one with exact values and units.
5. Check every calculation independently.
6. Record misconceptions the audience likely holds.
7. Mark confidence: `HIGH`, `MEDIUM`, `LOW`, `UNVERIFIED`.

## Claim registry format

`claim_registry.csv`:

```
claim_id, claim, value, unit, source_title, source_url, confidence, notes
C001, ...
```

Every factual sentence in the script must reference a `claim_id`.

## Rules

- Never invent a source, URL, DOI, author, study or measurement.
- If web access is unavailable, state it and mark external claims `UNVERIFIED`.
- Convert units carefully and show the conversion.
- Separate illustrative numbers from measured ones.
- Distinguish mass vs weight, force vs pressure, energy vs power.
- Flag when a simplification changes the conclusion.

## Output

In `episodes/<ID>/01_research/`:

- `research_report.md` — structured findings
- `claim_registry.csv`
- `sources.md` — full references
- `misconceptions.md`
- `visual_research_notes.md` — what the mechanism looks like and how to show it
