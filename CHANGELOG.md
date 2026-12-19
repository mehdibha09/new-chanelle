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

### Verification

- `npm test` — 4 tests passed.
- `npm run build` — TypeScript check and Vite build passed.
- Browser capture / MP4 export not verified in this sandbox: Playwright Chromium and system FFmpeg are absent.
