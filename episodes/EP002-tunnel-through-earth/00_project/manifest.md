# EP002 — Tunnel Through the Earth (Builder Studio film)

- **Concept:** drill a straight tunnel through the planet and fall through it: why the straight line looks shortest, why drilling is impossible in practice (heat, pressure, the liquid outer core), the idealised frictionless tunnel, the gravity arrow that shrinks while speed grows, the shell theorem, weightlessness at the centre, simple harmonic motion, and the 42:12 / 38:11 transit times.
- **Format:** 9:00 (540 s), 11 chapters / 98 narration beats, Arabic RTL narration. Scene starts: `0, 35, 70, 120, 160, 210, 280, 330, 380, 430, 495`.
- **Deliverables:**
  - `studio/` — the episode studio as a standalone Vite + React 19 + Tailwind 4 app (source of truth for script, timing and drawing).
  - `public/episodes/EP002-tunnel-through-earth/index.html` — the built single-file film (JS, CSS and the Cairo font inlined; no external requests).
  - `02_script/` — `script_clean.txt`, `script_native.md` (per-beat timings), `timings.json`, `EP002.srt`, `EP001-ending-hook.txt` (the EP.001 outro that hands over to this episode).
- **Routes:** the Next.js app exposes the built film at `/ep002` (framed, with a link back to `/`) and directly at `/episodes/EP002-tunnel-through-earth/index.html`.
- **Deterministic rendering:** every frame comes from `draw(canvas, t)` in `studio/src/film.js`; `at(t)` in `studio/src/script.js` maps a time to chapter/beat. Any frame can be redrawn identically from its timestamp.
- **Player UX:** play/pause, step, scrub, chapter list, speed, captions toggle, SRT download, audio import, in-browser video export, thumbnails, fullscreen.
- **Playback clock:** time derives from one source (`performance.now()` at start + elapsed) on a 30 fps interval clamped to `[0, total]`. An earlier version mixed `requestAnimationFrame` timestamps with `performance.now()`, so a first frame stamped before the effect pushed time below zero and `at(-x)` threw (the play button looked dead). `at()` also clamps any stray timestamp now, and runtime errors surface in a banner instead of a silent dead page.
- **Physics caveat:** positions, the clock and the gravity arrow are illustrative. The tunnel is modelled in a uniform spherical Earth (a = −g·x/R, t = π√(R/g)); the resistance model in chapter 9 is a stand-in, not an atmosphere calculation. No numerical integration of the fall is used for the animation.
- **References:** Alexander R. Klotz, *The Gravity Tunnel in a Non-Uniform Earth*, American Journal of Physics 83, 231 (2015), doi:10.1119/1.4898780 — arXiv:1308.1342. Uniform Earth ≈ 42:12, PREM ≈ 38:11.
- **Verification:** TypeScript passes (`tsc --noEmit`), production build succeeds, the single-file build has no external asset references, and the Next.js app serves `/ep002` and the static film. **NOT CHECKED:** a full 9:00 MediaRecorder export, an auditory check of an imported narration track, and on-device TTS quality.
