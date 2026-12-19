# Production Workflow

One episode moves through fixed gates. Each gate produces files in the episode directory and
requires creator approval before the next stage.

```
IDEA
 → RESEARCH
 → SCRIPT
 → STORYBOARD
 → SCENE DATA
 → ASSETS
 → ANIMATION
 → VOICE
 → SOUND
 → MONTAGE
 → QUALITY CONTROL
 → PACKAGING
 → PUBLISH (manual)
```

## Gates

| # | Stage | Output | Approval |
|---|---|---|---|
| 1 | Idea | Episode concept, mission, hook, complexity | Required |
| 2 | Research | `research_report.md`, `claim_registry.csv`, `sources.md` | Required |
| 3 | Script | `script_arabic.md`, `script_clean.txt`, `retention_report.md` | Required |
| 4 | Storyboard | `storyboard.md`, `shot_list.json`, continuity notes | Required |
| 5 | Scene data | `scenes/*.json` validated against schema | Review |
| 6 | Assets | `asset_manifest.csv`, prompts, generated stills | Review |
| 7 | Animation | Motion plan, scene modules, rendered clips | Review |
| 8 | Voice | `narration.wav`, timing JSON, subtitles | Review |
| 9 | Sound | `sound_timeline.json`, mix plan | Review |
| 10 | Montage | `timeline.json`, preview MP4 | Required |
| 11 | QC | `quality_report.md`, `issue_tracker.csv` | Required |
| 12 | Packaging | Titles, description, chapters, thumbnail, Shorts | Required |
| 13 | Publish | Upload | Explicit approval only |

## Roles

| Agent | Owns |
|---|---|
| producer | Manifest, stage transitions, approvals, blockers |
| researcher | Facts, claims, sources, caveats |
| writer | Arabic narration, structure, hooks |
| director | Storyboard, scene intent, camera, continuity |
| animator | Three.js code, geometry, timeline, renders |
| editor | Audio, subtitles, assembly, export |
| reviewer | Independent QC, no production edits |

## Rules

- No stage may invent facts; every claim links to a registry ID.
- No visual generation before the storyboard is approved.
- No paid generation without a quote and explicit approval.
- No publishing without explicit approval.
- A stage is complete only when its files exist and were checked.

## Episode folder

See `AGENTS.md` for the canonical episode layout and naming convention.
