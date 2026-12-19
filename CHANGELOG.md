# Changelog

All notable changes to Builder Studio are recorded here.
Format follows Keep a Changelog; versions follow Semantic Versioning.

## [Unreleased]

### Added

- Repository scaffolding: directories, `.gitignore`, editor configuration, OpenCode configuration.
- `AGENTS.md` with permanent project rules, visual DNA, hardware constraints and workflow.
- Documentation set: architecture, environment, visual identity, component and animation catalogs,
  production workflow, decisions, next tasks and known issues.
- OpenCode agents: producer, researcher, writer, director, animator, editor, reviewer.
- OpenCode skills for the full production pipeline.
- OpenCode commands for episode creation, research, script, storyboard, animation, preview,
  render, review and project status.

### Added

- Initial Three.js/Vite rendering foundation: quality profiles, orthographic camera presets, studio lighting, cached visual-DNA materials and deterministic timeline tracks.
- Procedural bridge deck/support, truck/wheels, force arrow, ground and engineering grid factories.
- Six-second illustrative bridge load-test preview with play/pause, restart, frame stepping, scrubber and quality selection.
- Browser screenshot and FFmpeg MP4 export scripts, environment doctor, math utilities and tests.
- Bundled Playwright-compatible Chromium/SwiftShader and static FFmpeg/FFprobe runtimes, removing system-wide browser/encoder requirements.
- Profile-aware capture and export (`draft`, `preview`, `final`) with final 1080p/30 fps output.
- Browser-level deterministic-seek check using repeat-frame PNG hashes at arbitrary timestamps, plus preview audio play/pause verification.
- Deterministic 48 kHz stereo effects: truck rolling, load impact, and bridge strain; final video muxes AAC audio.
- Fixed truck/deck contact during bridge deformation and reset scene baseline on every deterministic seek.

### Verification

- `npm test` — 9 tests passed.
- `npm run build` — TypeScript check and Vite production build passed.
- `npm run doctor` — bundled Chromium WebGL2, FFmpeg and FFprobe passed; renderer identified as SwiftShader.
- Captured and visually inspected review frames at 1920×1080.
- Final MP4 verified: H.264, 1920×1080, 30 fps, 180 frames, 6 seconds.

### Added

- EP008 single-file Arabic RTL player `episodes/EP008-habitable-planet/player.html`: 12-minute
  canvas film with 30 chapters, narration beats, chapter/speed/voice popups, SRT and TXT export,
  imported narration track, and 1080p MediaRecorder video export.
- EP008 player improvements: chunked procedural generation behind a progress screen (synchronous
  in `?export=1` mode for harness readiness), baked star-glow sprite, twinkling background stars,
  chapter title cards, magnetosphere bow shock, polar aurora and impact shockwave overlays,
  per-chapter ambient chord, keyboard shortcuts with help overlay, volume HUD, end-of-film replay,
  export progress readout, saved playback preferences, embedded IBM Plex Sans Arabic (no system
  font dependency), and safe-area/mobile polish.
- `scripts/check-ep008.mjs` smoke check: boot, canvas render, shortcuts, export-mode readiness
  and scene screenshots.

### Verification

- `node scripts/check-ep008.mjs` — passed (loader progress, six scene screenshots, N/h/arrow
  shortcuts, export `renderFrame` non-black at 1920×1080).
- Interaction pass — chapter jump (360.46 s), speed popup highlight/change, mute, 75 % scrub,
  Escape close: all passed. Arabic canvas titles verified visually with the embedded font.
