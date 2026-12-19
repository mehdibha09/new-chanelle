# BUILDER STUDIO

## Project Identity

This repository is a local, code-driven educational YouTube video production studio.

It is **not** a website, landing page, dashboard product, streaming platform, or SaaS application.
The browser is only a preview and rendering environment. The final product is an exported MP4 video.

Core philosophy:

```
VIDEO AS CODE.
```

The viewer is the engineer. The subject is the hero. The problem is the antagonist.

Every episode follows a design challenge:

```
MISSION
→ BUILD
→ TEST
→ FAILURE
→ DISCOVERY
→ IMPROVEMENT
→ NEW PROBLEM
→ FINAL REVEAL
→ REFLECTION
```

## Communication Rules

- Always respond to the creator in **Arabic**.
- Write source code, identifiers, code comments and technical documentation in **English**.
- Write narration in **conversational light Iraqi Arabic** unless instructed otherwise.
- Accept English instructions and still answer in Arabic.

## Technology Stack

Required:

- TypeScript
- Three.js
- Node.js
- Vite
- WebGL2
- Playwright
- System FFmpeg / FFprobe
- JSON configuration
- HTML/CSS overlays (RTL Arabic)
- SVG technical graphics

Optional later: GSAP, Rapier.js, Blender, Whisper.cpp, local TTS.

Do not add unnecessary frameworks. No React, Electron, Docker or cloud services in the initial versions.
No mandatory paid APIs. No remote CDN dependencies.

## Video Specifications

- Resolution: 1920x1080 (final), 1280x720 (preview), 960x540 (draft)
- Frame rate: 30 fps (draft may use 15 fps)
- Aspect ratio: 16:9 landscape
- Audio: 48 kHz, AAC
- Delivery: H.264 MP4
- Pixel ratio: 1
- Default render workers: 1

## Permanent Visual Identity

Style name: **MINIMALIST ENGINEERING SIMULATION**

| Role | Color |
|---|---|
| Background | `#F4F3EF` |
| Primary objects | `#CACDD2` |
| Dark details | `#20242A` |
| New component | `#FF8A00` |
| Failure / stress | `#EF4444` |
| Success | `#14B8A6` |
| Secondary lines | `#A5A9B0` |

Visual principles:

- Simplified geometric 3D prototypes, matte materials, soft bevels
- Warm off-white seamless studio background
- Soft studio lighting, subtle contact shadows
- Orthographic or three-quarter isometric camera
- Generous negative space, one primary subject per shot
- Arabic typography: IBM Plex Sans Arabic (fallback Tajawal), added in overlays, never baked into generated images
- Every movement must communicate information

Forbidden:

- Random color palettes, neon, busy backgrounds, decorative particles
- Unmotivated camera movement or cinematic effects
- Random scene-to-scene style changes
- Unverified technical diagrams presented as measurements

## Hardware

- OS: Linux
- GPU: NVIDIA GTX 1650, 4 GB VRAM
- RAM: 24 GB
- Coding agent: OpenCode

Use WebGL2. Keep GPU memory conservative: reuse geometry/materials, dispose unused resources,
one browser instance, one render worker, no heavy post-processing.

## Deterministic Rendering

Every frame must be reproducible from its timestamp:

```ts
renderFrame(timeInSeconds)
```

- Never depend on `performance.now()`, `Date.now()`, `setTimeout` or incremental state
  (`obj.rotation.x += 0.01`) during export.
- Support arbitrary frame seeking.
- Use seeded randomness when procedural randomness is required.
- Preview playback and export must produce the same visual state at the same time.

## Scientific Accuracy

- Never invent facts, numbers, sources or references.
- Never fabricate research URLs or studies.
- Distinguish clearly between:
  1. illustrative animation,
  2. kinematic demonstration,
  3. rigid-body simulation,
  4. numerically validated engineering simulation.
- A visually plausible deformation is **not** a verified structural simulation.
- For animals and natural systems, frame the design exercise as a way to understand existing
  functions, not as established evolutionary history.
- Keep scientific explanation separate from religious reflection.

## Development Rules

- Inspect existing files before editing; never regenerate the whole project per episode.
- Build reusable components; separate engine code from episode content.
- Prefer JSON-driven scenes and procedural geometry.
- Make small, testable, independently verifiable changes.
- Do not rewrite working modules without reason.
- Do not delete unrelated files or other projects.
- Do not install system-wide software or use `sudo` without approval.
- Do not spend money or publish content without explicit approval.
- Create real files when implementation is requested; do not stop at a plan.
- Do not claim a render, test or export succeeded unless the output was verified.

## Git Workflow

- Official repository: `https://github.com/mehdibha09/new-chanelle.git`
- `main` holds stable versions; `develop` holds integration work; `feature/*` for changes.
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `perf:`, `refactor:`.
- Never force push. Never commit secrets, `node_modules`, rendered media or caches.
- Inspect staged files before committing.

## Project Memory

Keep these files current after meaningful changes:

```
docs/PROJECT_STATUS.md
docs/ARCHITECTURE.md
docs/ENVIRONMENT.md
docs/VISUAL_IDENTITY.md
docs/COMPONENT_CATALOG.md
docs/ANIMATION_CATALOG.md
docs/PRODUCTION_WORKFLOW.md
docs/DECISIONS.md
docs/NEXT_TASKS.md
docs/KNOWN_ISSUES.md
```

Status vocabulary: `PENDING`, `IN_PROGRESS`, `IMPLEMENTED`, `TESTED`, `BLOCKED`.
Never mark future features as implemented.

## Episode Layout

```
episodes/EPXXX-name/
  00_project/       project manifest, production status, budget
  01_research/      research report, claim registry, sources
  02_script/        script, clean narration, retention report
  03_storyboard/    storyboard, shot list, continuity
  04_references/    visual identity, reference sheets
  05_images/        asset manifest, prompts, generated stills
  06_animations/    motion plan, animation prompts, clips
  07_voiceover/     narration audio, timing, subtitles
  08_sound/         effects, ambience, sound timeline
  09_editing/       timeline JSON, editing guide
  10_exports/       preview and final renders
  11_youtube/       titles, description, chapters, thumbnails
```

Naming: `EP001`, `EP001_CH01`, `EP001_SC001`, `EP001_SC001_SH01`, `EP001_ASSET_001`,
`EP001_VO_001`, `EP001_SFX_001`.

## Quality Assurance

Before declaring a video ready:

- Validate scene JSON and episode schema.
- Check for missing assets.
- Inspect browser console errors.
- Render representative frames (0%, 25%, 50%, 75%, final).
- Check object continuity, geometry, colors, Arabic RTL text and audio sync.
- Verify exported metadata with FFprobe.

Visual review may only be reported when actual frames were inspected.
Otherwise report `NOT CHECKED`.

## Priority Order

1. Correctness
2. Reproducibility
3. Visual clarity
4. Stability
5. Performance
6. Additional features

Do not prioritize an impressive interface over a working video renderer.
