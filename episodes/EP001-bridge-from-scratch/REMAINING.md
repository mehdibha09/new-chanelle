# EP001 — remaining work (handoff)

Standalone Arabic browser film: `episodes/EP001-bridge-from-scratch/index.html`
Mirror served at `http://localhost:3001/episodes/EP001-bridge-from-scratch/index.html`
Total runtime **1190.91 s**, 19 scenes, **125 separate narration WAVs** in `public/audio/EP001-native/parts/`.

---

## 1. Build / QA workflow (do not skip)

```bash
# 1. syntax check the file you touched
node --check episodes/EP001-bridge-from-scratch/_build/scene_NN.js

# 2. build the standalone film
node episodes/EP001-bridge-from-scratch/_build/build.mjs

# 3. syntax check the bundle (NEVER run it with plain node — it needs the DOM)
node --check episodes/EP001-bridge-from-scratch/_build/_check.js

# 4. mirror to the dev server + verify byte equality
cp episodes/EP001-bridge-from-scratch/index.html public/episodes/EP001-bridge-from-scratch/index.html
cp episodes/EP001-bridge-from-scratch/_build/{_check.js,scene_NN.js} public/episodes/EP001-bridge-from-scratch/_build/
cmp episodes/EP001-bridge-from-scratch/index.html public/episodes/EP001-bridge-from-scratch/index.html && echo MIRROR_OK

# 5. capture frames (project-local headless Chromium, CDP 9333, cache disabled)
node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 282 347 361 405 525 545 557 585
```

- Screenshots land in `episodes/EP001-bridge-from-scratch/_qa/shots/` as `t-<t>.png` (canvas) and `page-<t>.png` (full page incl. captions/chrome).
- Every run prints `health {"ready":0,"failed":0,"dur":1190.91}`. `ready:0` on a cold load is normal.
- Real narration check: `QA_AUDIO=1 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 1190`
  → prints `audio {"ready":125,"parts":125,"failed":0}`. **This passed.**
- **All QA scripts and screenshots stay inside the project folder. Never use `/tmp/opencode`.**
- Crop helper for close inspection:
  `magick episodes/EP001-bridge-from-scratch/_qa/shots/page-<t>.png -crop WxH+X+Y +repage -resize 200% episodes/EP001-bridge-from-scratch/_qa/crops/x.png`

Latest successful build: **504857 bytes, 27 parts, MIRROR_OK**.

Do not touch concurrent Studio files: `src/app/page.tsx`, `Timeline.tsx`, `globals.css`, `audioModel.ts`, `audio.ts`, `AudioPanel.tsx`, `public/film.js`, tests/docs.

---

## 2. New issues reported by the user (to fix)

Timestamps are film time (`mm:ss`). Scene/DRAW resolved from `_build/narration.js` timings.

| # | User's words | Film time | Scene | File |
|---|---|---|---|---|
| 1 | `جدار مستقر` move it more on top or left or right | **4:42 → 282 s** | 5 (233.18–298.72) | `_build/scene_05.js` |
| 2 | make the caption more below — `الطريق` touch in `شد` | **5:47 → 347 s** | 6 (298.72–382.52) | `_build/scene_06.js` + `_build/film.css` |
| 3 | improve in small image | **6:01 → 361 s** | 6 (298.72–382.52) | `_build/scene_06.js` |
| 4 | `12 meter` make it in center | **6:45 → 405 s** | 7 (382.52–416.86) | `_build/scene_07.js` |
| 5 | `بعض القضبان تشد` need to move | **8:45 → 525 s** | 9 (475.37–559.08) | `_build/scene_09.js` |
| 6 | when narration says "plan bridge" there must be an image representing it | **9:05 → 545 s** | 9 (475.37–559.08) | `_build/scene_09.js` |
| 7 | need to fix (unspecified — inspect the frame first) | **9:17 → 557 s** | 9 (475.37–559.08) | `_build/scene_09.js` |
| 8 | the status of the bridge must change, not keep it in the air | **9:45 → 585 s** | 10 (559.08–631.97) | `_build/scene_10.js` |

### Notes per item

1. **4:42 — `جدار مستقر`**: a pill/label in scene 5 that currently collides with geometry. Move it to clear space (above the wall, or to the left/right edge). Capture 282 first and pick the free area.
2. **5:47 — caption vs `الطريق` / `شد`**: the caption baseline collides with two scene labels. Either move those two labels up or add a scene-local offset. Global caption rule is `.caption{bottom:clamp(92px,11.2vh,124px);...}` in `_build/film.css` — change only if the collision is global, not per-scene.
3. **6:01 — small inset**: the inset drawn in scene 6 is too small/illegible. Enlarge it, add one clear caption inside it, and thin the strokes relative to the new size.
4. **6:45 — `١٢ متر` (12 m)**: the dimension text is off-centre. Centre it on its dimension line (`dimH(...)` supports `mx`; see `_build/core_c.js` — `const mx = o.mx ?? (x1 + x2) / 2;`).
5. **8:45 — `بعض القضبان تشد`**: label overlaps the truss / another card. Reposition it into empty canvas.
6. **9:05 — "plan the bridge"**: narration at this point is about planning the bridge, but the visuals still show the finished truss. Add a plan/sketch beat (top-view or elevation drawing on paper/grid: dashed outline, dimension lines, a small legend) so the image matches the words.
7. **9:17 — unspecified**: the user only said "need to fix". Capture 557, compare with 554/556, and correct whatever is mid-transition (likely the zoom-out at `q(18)` or the teal `الجسر الشبكي` pill entering).
8. **9:45 — bridge "in the air"**: the bridge has no supports/piers at this moment. The scene must show the bridge's status changing (e.g. piers descending into the river, deck settling onto them, or the truss being replaced), instead of the deck floating.

---

## 3. Known open defect from this session

**Scene 18 (minute 18) — ground arrows render pale/translucent.**
At `9:45`+ / `18:22` the three red arrows per tower into the riverbed look ~35 % opaque even though they are drawn with `C.red` and `lw 7`, while the adjacent cables (lw 5) are fully solid.

Current code in `_build/scene_18.js` (step 7):

```js
}else if(step===7){
  for(const t of [625,1295])for(const dx of [-30,0,30]){
    line(c,t+dx,760,t+dx,890,C.red,7);
    arrow(c,t+dx,846,t+dx,886,C.red,7,20);
  }
}
```

Investigate, in this order:
1. a leaked `globalAlpha` from an earlier `c.save()` without a matching `c.restore()` in `DRAW[17]` (the chip loop, `stayed()`, `riverStage()`, `ribbon()`),
2. `arrow()` in `_build/core_b.js` — whether it multiplies or replaces `globalAlpha`,
3. the riverbed gradient block added at the top of `DRAW[17]` (`c.createLinearGradient(0,753,0,1030)` + `fillRect`) — confirm it is inside `save/restore` and drawn before the arrows.

Reproduce with `node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 1102 1108` and crop the bed area.

---

## 4. Already verified this session (do not regress)

- **Scene 9 / 8:41** — truss with 3/4 top face, dashed road centre-line, gusset plates doubling, weight card at top-right, teal `الجسر الشبكي` pill far right with a dashed leader, reduced zoom-out (`1 - 0.28 * eIO(...)`). Caption sits low and clear.
- **Scene 9 / 9:14** — ghost centre pier `دعامة في المنتصف؟` (starts at cue 20 ≈ 554 s).
- **Scene 11 / 10:36 → 12:08** — fully rewritten:
  straight girder bridge (cue 0) → wooden centering frame → stone voussoirs growing (cue 1–2) → compression arrows through the stones (cue 3–7) → outward thrust at the springings (cue 7–10) → deck folds into a V + crown hinge crack + `ينفتح القوس وينهار` (cue 8–10) → `ليس مناسبًا لكل موقع` (cue 9–11) → flip to tension: towers on stone piers, orange cable fan ending exactly at the deck top `y=372`, `٣٠ طن` load block on the road (cue 12–13).
- **Scene 12 / 12:08–12:16** — anchor blocks with hatched stone, `مرساة` pills, red arrow pointing **down into the ground**, white `مقطع الكابل` card (one solid bar + red X vs thousands of wires).
- **Scene 14 / 13:58** — top-view construction inset (shifted −40 px), alternating segments, gap/closure labels.
- **Scene 16 / 16:08** — Tacoma Narrows collapse, twisting deck, falling halves, splash, map card `واشنطن / الولايات المتحدة / ١٩٤٠`, aero-fix card re-keyed to `q(5)/q(7)/q(11)/q(12)`.
- **Scene 17 / 17:23–17:57** — magnified joint card, microcracks, cyclic loading, corrosion/water/salt, coating + drainage, sensors/inspection, replaceable part, life-cycle timeline; girder now rests on bearing pads + piers with a ground line.
- **Scene 18 / minute 18** — RTL load-path chips (`الإطارات` right → `الأرض` left), sequential arrows (two-sided for girders and cables), truck fades after the first trip and returns for the second, steel compression/tension bands inset into the girder with leaders, riverbed gradient so the foundations sit on ground.
- **Caption position** — `.caption{bottom:clamp(92px,11.2vh,124px);left:0;right:0;margin-inline:auto;width:fit-content;max-width:min(900px,88vw);text-align:center;text-shadow:0 1px 4px white}`.

---

## 5. Scene timing reference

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

Cue helper inside a scene: `const {at, q, win} = cues(sc, L);`
`q(k)` = start time of cue `k` (from `sc.cues`), `at(k, dur)` = smooth ramp starting at that cue, `win(a, b, dur)` = window between two cues.

---

## 6. Order of work

1. Fix the open defect (`scene_18` pale ground arrows) — smallest, already diagnosed.
2. Capture the 8 new timestamps and inspect each before editing.
3. Fix in this order: 4:42 → 5:47 → 6:01 → 6:45 → 8:45 → 9:05 → 9:17 → 9:45.
4. Rebuild + mirror after every scene, re-capture the same timestamp to confirm.
5. Final pass: `QA_AUDIO=1 node episodes/EP001-bridge-from-scratch/_qa/capture.mjs 1190` must still report `ready:125, failed:0`.
