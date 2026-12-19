# EP001 production QA review

**Status:** `IN_PROGRESS` — visual passes and audio mix tests completed; the new five-minute MP4 has intentionally not been rendered because rendering was stopped by the creator. Do not publish the earlier draft as this revision.

## Visual review method

Rendered and visually inspected 16 deterministic draft-resolution frames from `renderFrame(t)` at 00:00, 00:04, 00:40, 01:22, 01:30, 01:45, 02:15, 02:25, 02:40, 03:00, 03:10, 03:28, 03:55, 04:06, 04:45 and 04:59. Contact sheet: `renders/screenshots/EP001-review-contact-sheet.png` (local, ignored render output).

### Issues found and corrections

- The first composition let the information panel cover the hero book during the hook and loading explanation. Moved the panel to the upper-right and introduced a fast book reveal in the opening seconds.
- A shared paper-update helper reset the book's vertical position after every animation track. This unintentionally cancelled the actual loading/drop motion. Removed that side effect; the timeline now owns all book motion.
- The failed flat-sheet test held too long without a readable change. The book now descends, makes contact, the span visibly sags, and the load drops; failure is followed by a lifted-book/reset beat.
- The folded-paper section previously kept the book in shot during the fold and started corrugation late. The book now lifts away, the sheet recovers, the same sheet folds progressively, and the book returns for the repeat test.
- Fold geometry had twice as many ridges as the diagram. Both now use ten repeated corrugations; orange highlights emphasize creases while the paper remains light neutral.
- The book looked like a plain grey block. Added warm page faces, page-edge lines, a cover stripe and spine marker.
- The subtitle bar was clipped at tighter camera framing and overlapped the test supports. Its vertical position now follows the orthographic framing; inspect again at final 1080p export.
- Small diagram artwork overlapped its label. Compressed the diagram into the left portion of the card and moved the card away from the main test object.

## Visual timeline under review

| Approx. time | Narration / action | Intended visual |
|---|---|---|
| 00:00–00:06 | Challenge hook | Title, two supports, paper span; book pops into view |
| 00:13–00:61 | Flat sheet setup | Card identifies materials; book moves toward the center; downward load cue |
| 01:12–01:47 | First test and failure | Book contact, restrained sag/stress color, visible drop between supports |
| 02:15–02:35 | Reset and folding | Book clears frame; paper recovers then morphs into a ten-crease profile |
| 02:40–03:27 | Folded-sheet explanation | Close framing and crease callouts; same paper and supports remain visible |
| 03:28–04:27 | Repeat test | Book lifts then lowers onto the folded profile; restrained deflection and teal result cue |
| 04:40–04:59 | Challenge / caveat | Teal observed result and next-design question; no structural safety claim |

The deformation is deliberately illustrative and is not a validated material or structural simulation.

## Audio review

Five narration MP3s are concatenated in order; measured input durations are 62.184, 72.816, 73.128, 71.448 and 20.136 seconds (299.712 seconds total). On-screen Arabic captions and the SFX map are keyed to those clip boundaries and the planned action cues. Subtitle timing is currently hand-aligned to the script/beat map, not waveform-forced-aligned; verify and fine-tune it against the complete mux before publishing.

- SFX timeline (absolute): paper rustle 51.2; flat-test book impact 84.2; failure paper strain 107.5; fold handling 155.0, 161.2 and 167.8; retest setup rustle 222.8; folded-test contact 246.2; brief follow-on paper strain 248.0 seconds.
- Deterministic mix uses selected narration plus restrained generated effects; no music was added.
- Audio-only FFmpeg mix test completed with 48 kHz stereo processing and limiter set to `limit=0.89:level=false`; measured aggregate PCM RMS was about −16.8 dBFS and sample peak about −1.0 dBFS. This is a technical mix check, not a listening sign-off on the final muxed MP4.
- Browser seek/play check at 02:40 selected narration clip 3 at about 25 s and the EP001 effect bed at about 160 s; both audio elements advanced and no browser console errors appeared. All five clip handoffs and final mux sync still require end-to-end review.

## Automated checks

- `npm test`: 11/11 passed, including narration-duration and SRT order/coverage checks.
- `npm run build`: passed (Vite reports the existing large-chunk advisory).
- Representative screenshots: captured from the production scene renderer at draft settings; 16 frames inspected.
- **Full revised MP4 encode / FFprobe:** not run in this pass, per creator's stop-render instruction. Final export, end-to-end listening, final-resolution subtitle check and YouTube upload remain pending.
