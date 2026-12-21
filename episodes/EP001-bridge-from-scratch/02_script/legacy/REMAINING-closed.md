# EP001 — CLOSED

EP001 has been uploaded/published. All EP001-related work is closed; no further visual fixes, QA passes or feature changes are planned for this episode.

## Final state

- Standalone artifact: `public/episodes/EP001-bridge-from-scratch/index.html`
- Source: `src/episodes/EP001-bridge-from-scratch/`
- Runtime: 1190.91 s · 19 scenes · 125 narration parts
- Engine, Studio integration, deterministic build and docs are complete.
- The previous open visual notes and the scene 18 arrow observation are intentionally closed without action because the published film is final.

## Reproduce the shipped film (if ever needed)

```bash
npm install
npm run films:build
python3 -m http.server 3010 --directory public
```

Open `http://localhost:3010/episodes/EP001-bridge-from-scratch/index.html`.

EP002 and any future episode should start from `docs/adding-an-episode.md`, not from EP001.
