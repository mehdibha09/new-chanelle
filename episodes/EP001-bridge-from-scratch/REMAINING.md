# EP001 — remaining work (handoff)

Standalone Arabic browser film: `public/episodes/EP001-bridge-from-scratch/index.html` (generated).
Source: `src/episodes/EP001-bridge-from-scratch/`.
Total runtime **1190.91 s**, 19 scenes, **125 narration WAVs** in `public/audio/EP001-native/parts/`.

## Build / QA workflow

```bash
# 1. rebuild the standalone film
npm run films:build

# 2. typecheck and test
npm run typecheck
npm test

# 3. serve public/ and capture frames
python3 -m http.server 3010 --directory public
QA_PORT=3010 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 282 347 361 405 525 545 557 585
```

- Screenshots land in `episodes/EP001-bridge-from-scratch/_qa/shots/` as `t-<t>.png` (canvas) and `page-<t>.png`.
- Every run prints `health {"ready":0,"failed":0,"dur":1190.91}`. `ready:0` on a cold load is normal.
- Real narration check: `QA_AUDIO=1 QA_PORT=3010 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 1190`
  → prints `audio {"ready":125,"parts":125,"failed":0}`.
- QA scripts and screenshots stay inside the project folder. Never use `/tmp/opencode`.
- Narration manifest: `src/episodes/EP001-bridge-from-scratch/narration.json`.
- Legacy dialect archive: `episodes/EP001-bridge-from-scratch/02_script/legacy/`.

## New issues reported by the user (to fix)

Timestamps are film time (`mm:ss`). Scene files are under `src/episodes/EP001-bridge-from-scratch/scenes/`.

| # | User's words | Film time | Scene | File |
|---|---|---|---|---|
| 1 | `جدار مستقر` move it more on top or left or right | **4:42 → 282 s** | 5 (233.18–298.72) | `scene_05.ts` |
| 2 | make the caption more below — `الطريق` touch in `شد` | **5:47 → 347 s** | 6 (298.72–382.52) | `scene_06.ts` + episode `styles.css` |
| 3 | improve in small image | **6:01 → 361 s** | 6 (298.72–382.52) | `scene_06.ts` |
| 4 | `12 meter` make it in center | **6:45 → 405 s** | 7 (382.52–416.86) | `scene_07.ts` |
| 5 | `بعض القضبان تشد` need to move | **8:45 → 525 s** | 9 (475.37–559.08) | `scene_09.ts` |
| 6 | when narration says "plan bridge" there must be an image representing it | **9:05 → 545 s** | 9 (475.37–559.08) | `scene_09.ts` |
| 7 | need to fix (unspecified — inspect the frame first) | **9:17 → 557 s** | 9 (475.37–559.08) | `scene_09.ts` |
| 8 | the status of the bridge must change, not keep it in the air | **9:45 → 585 s** | 10 (559.08–631.97) | `scene_10.ts` |

### Notes per item

1. **4:42 — `جدار مستقر`**: a pill/label in scene 5 that collides with geometry. Move it to clear space (above the wall, or to the left/right edge). Capture 282 first.
2. **5:47 — caption vs `الطريق` / `شد`**: move the two scene labels up or add a scene-local offset. Caption rules live in `src/engine/player/player.css` (standalone) and the Studio canvas overlay.
3. **6:01 — small inset**: enlarge it, add one clear caption inside, and thin the strokes relative to the new size.
4. **6:45 — `١٢ متر`**: centre it on its dimension line (`dimH` supports `mx`).
5. **8:45 — `بعض القضبان تشد`**: label overlaps the truss / another card. Reposition it into empty canvas.
6. **9:05 — "plan the bridge"**: add a plan/sketch beat (top-view or elevation drawing, dashed outline, dimensions, small legend) so the image matches the words.
7. **9:17 — unspecified**: capture 557, compare with 554/556, and correct whatever is mid-transition.
8. **9:45 — bridge "in the air"**: show the bridge status changing (piers descending, deck settling, or truss replaced) instead of a floating deck.

## Known open defect

**Scene 18 — ground arrows render pale/translucent.** The three red arrows per tower into the riverbed look ~35 % opaque even though they use `C.red` and `lw 7`.

Investigate in `src/episodes/EP001-bridge-from-scratch/scenes/scene_18.ts`:

1. a leaked `globalAlpha` from an earlier `save()` without a matching `restore()`,
2. `arrow()` in `src/engine/canvas/primitives.ts` — whether it multiplies or replaces `globalAlpha`,
3. the riverbed gradient block at the top of the scene — confirm it is inside `save/restore` and drawn before the arrows.

Reproduce with `QA_PORT=3010 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 1102 1108`.

## Scene timing reference

| # | Scene | Start | End |
|---|---|---|---|
| 1 | لدينا مشكلة | 0.00 | 79.32 |
| 2 | مقدمة القناة | 79.32 | 94.62 |
| 3 | كيف نصنع القوة… | 94.62 | 154.46 |
| 4 | ماذا يحدث داخل الفولاذ | 154.46 | 233.18 |
| 5 | حتى الفولاذ يمكن أن ينطوي… | 233.18 | 298.72 |
| 6 | كيف نبني الطريق فوق الجسر | 298.72 | 382.52 |
| 7 | لقد نجحنا تقريبًا | 382.52 | 416.86 |
| 8 | عندما يتغير الحجم… | 416.86 | 475.37 |
| 9 | ما سر المثلثات | 475.37 | 559.08 |
| 10 | المشكلة التي تختبئ تحت الماء | 559.08 | 631.97 |
| 11 | اكتشاف القوس | 631.97 | 687.50 |
| 12 | لماذا لا نعلّق الجسر | 687.50 | 766.79 |
| 13 | لماذا ترتفع أبراج الجسور… | 766.79 | 829.34 |
| 14 | كيف نبني جسرًا من دون جسر | 829.34 | 882.39 |
| 15 | الجسر يكبر في الصيف | 882.39 | 939.73 |
| 16 | كيف يستطيع الهواء إسقاط جسر | 939.73 | 1007.26 |
| 17 | حتى الجسور تتعب | 1007.26 | 1078.07 |
| 18 | الاختبار النهائي | 1078.07 | 1140.68 |
| 19 | النهاية المميزة للقناة | 1140.68 | 1190.91 |

Cue helper inside a scene: `const { at, q, win } = cues(sc, L);`
`q(k)` = start time of cue `k`; `at(k, dur)` = smooth ramp starting at that cue; `win(a, b, dur)` = window between two cues.
