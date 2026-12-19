# EP000 — Bridge Load Test (browser film)

- **Concept:** A 12 m valley crossing: start from a simple steel plate on two piers, watch the midspan bend and stress in red under the truck, then improve the design through depth (I-beam), shear stiffeners, joints, a central pylon with stay cables, and finally verify the integrated bridge as the truck crosses.
- **Format:** 2:08 (128 s), 8 chapters × 4 beats × 4 s, Arabic RTL narration in conversational light Iraqi dialect.
- **Story beats:** المهمة → الانحناء → العمق → القص → الوزن الذاتي → الكابلات → الشمولية → الاختبار الأخير.
- **Deliverable:** `index.html` — a single self-contained browser film (HTML + CSS + vanilla JavaScript + Canvas 2D). It opens directly from `file://` with no npm, build step, CDN or network requests.
- **Deterministic rendering:** every animated property derives from `t` in `stateAt(t)`; `drawFrame(c, t)` / `renderTo(target, t)` paint any frame; QA stills via `?t=<seconds>&chrome=0`; test hook `window.__film`.
- **Player UX:** play/pause, restart, scrub bar, chapter menu, speed 0.5×–2×, fullscreen, ambient WebAudio pad, device TTS preview (never recorded), imported narration audio mixed into playback/export, SRT/TXT download, auto-hide chrome, keyboard shortcuts.
- **Export:** in-browser MediaRecorder at 1920×1080, 9 Mbps, ~30 fps; MP4 (H.264 + AAC) when supported, otherwise WebM. The tab must stay visible for the full 2:08.
- **Narration script:** `02_script/script_arabic.md` (formatted, with timings) and `02_script/script_clean.txt` (plain text) mirror the `script` array in `index.html` (8 rows: chapter tag, title, 4 beats; 4 s per beat).
- **Visual identity:** matte studio illustration — background `#F4F3EF`, primary `#CACDD2`, dark `#20242A`, new component `#FF8A00`, failure `#EF4444`, success `#14B8A6`, secondary lines `#A5A9B0`. Arabic text falls back to system Noto Sans Arabic when IBM Plex Sans Arabic / Tajawal are not installed.
- **Scientific caveat:** illustrative engineering animation only — bending, stress colours, buckling cue and cable behaviour are not validated structural analysis and give no measured engineering values. On-screen disclaimer: «محاكاة توضيحية · ليست تحليلًا إنشائيًا معتمدًا».
- **Verification:** JavaScript syntax checked; headless Chromium stills inspected across chapters; CDP UI smoke tests passed (playback, speed, chapters, popup, WAV voice import, export start/cancel, zero console errors).
  **NOT CHECKED:** full 2:08 export file and FFprobe metadata, listening test of the exported audio, TTS voice quality on a desktop browser.
- **Source control:** local review branch `ep000-browser-film` based on pulled `origin/main` (`f692f03`, latest GitHub main after PR #4); previous standalone EP000 commit preserved at `backup/ep000-browser-film` (`596a493`). Nothing pushed.
