# EP001 sound design and mix

Narration is five selected-voice clips, joined in sequence. The total measured source duration is 299.712 s. Effects are generated deterministically by `scripts/generate-episode-sfx.mjs` at 48 kHz mono and synchronized to the story timeline; the render graph resamples and centers them into stereo beneath the voice.

| Absolute time | Cue | Mix intent |
|---|---|---|
| 00:51.2 | Light paper movement | First materials setup, subtle |
| 01:24.2 | Soft book-on-span thump | Flat-sheet first contact, not an exaggerated crash |
| 01:47.5 | Quiet paper strain | Failure explanation |
| 02:35.0 | Paper rustle/fold 1 | Start of accordion folds |
| 02:41.2 | Paper rustle/fold 2 | Continue repeated creases |
| 02:47.8 | Paper rustle/fold 3 | Set the redesigned span |
| 03:42.8 | Soft reposition rustle | Prepare the retest |
| 04:06.2 | Soft book contact | Same-book repeat test |
| 04:08.0 | Short low strain texture | Illustrative response, restrained |

No music by design. A five-minute audio-only FFmpeg check measured about −16.8 dBFS aggregate RMS and −1.0 dBFS sample peak with the limiter set to `limit=0.89:level=false`. These are technical levels, not a final loudness or listening approval. The completed mux still needs end-to-end listening, event timing confirmation and a check on phone speakers/headphones.
