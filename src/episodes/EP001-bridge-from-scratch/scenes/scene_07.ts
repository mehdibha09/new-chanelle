import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eIO, ar, fillRR, line, arrow, badge, bg, dimH, valley, truck, deckSide, tagPill, glow,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const RIM = 640, xL = 520, MSG = 268;
  const sp = (a: any, b: any, from: any, to: any) => lerp(from, to, eIO(seg(L, a, b)));
  const lw = (a: any, b: any, f: any = .35) => smooth(clamp((L - a) / f)) * (1 - smooth(clamp((L - b) / f)));
  let span = 12; span = sp(q(10), q(10) + .55, 12, 24); span = sp(q(11), q(11) + .55, span, 48); span = sp(q(12), q(12) + .55, span, 100);
  // Keep the bridge large: extend the far side of the valley instead of shrinking the deck.
  const grow = 1 - Math.exp(-(span - 12) / 35);
  const width = 800 + 470 * grow;
  const xR = xL + width;
  const f = width / 800;
  valley(c, xL, xR, { rim: RIM });
  const cx0 = xL, cx1 = xR;
  const depth = 58, slab = 22;
  const sagS = clamp(9 * Math.pow(span / 12, 1.65), 0, 168) * (at(10, .6) > 0 ? 1 : 0.92) + 3 * Math.sin(L * 2.2) * (span > 20 ? 1 : 0);
  // supports
  for (const px of [cx0, cx1]) {
    const sw = 54;
    fillRR(c, px - sw / 2, RIM + depth, sw, 22, 4, '#20242A', C.ink, 3.5);
  }
  // deck
  const curve = deckSide(c, cx0, cx1, RIM, depth, sagS, { slab, flange: '#5E6876', web: '#7C8794', lw: Math.max(2, 3.6 * Math.sqrt(f)), road: true });
  // load path cues (only at 12 m)
  if (span < 13) {
    const tx = lerp(330, 1490, eIO(seg(L, q(0), q(4) + 0.55)));
    // 1 wheels press slab
    const w1 = win(1, 2, .3);
    if (w1 > .02) { for (const wx of [tx - 42, tx + 44]) { glow(c, wx, RIM + 2, 62, C.orange, .55 * w1); arrow(c, wx, RIM - 86, wx, RIM - 14, C.orange, 6, 18); } }
    // 2 slab spreads to girders
    const w2 = win(2, 3, .3);
    if (w2 > .02) {
      c.save(); c.globalAlpha = w2;
      for (let i = 0; i < 7; i++) { const x = lerp(xL + 90, xR - 90, i / 6); const yy = RIM + curve(x); arrow(c, x, yy + 6, x, yy + slab + 16, C.orange, 5, 14); }
      c.restore();
      tagPill(c, 'البلاطة توزّع على ٤ عوارض', 920, MSG, { s: 30, bg: C.orange, col: '#fff', a: w2, h: 58, w: 400 });
    }
    // 3 to supports
    const w3 = win(3, 4, .3);
    if (w3 > .02) {
      c.save(); c.globalAlpha = w3;
      for (const px of [xL, xR]) { arrow(c, px, RIM + depth + 26, px, RIM + depth + 150, C.teal, 7, 20); glow(c, px, RIM + depth + 12, 60, C.teal, .6); }
      c.restore();
      tagPill(c, 'إلى الدعامات... إلى الأرض', 920, MSG, { s: 30, bg: C.teal, col: '#fff', a: w3, h: 58, w: 380 });
    }
    // 4 arrives
    const w4 = lw(11.45, 14.35, .35);
    badge(c, 836, MSG, 42, true, w4);
    tagPill(c, 'وصلت!', 984, MSG, { s: 44, bg: C.teal, col: '#fff', a: w4, h: 78, w: 190 });
    // 5 excellent
    const w5 = lw(14.45, 15.68, .3);
    if (w5 > .02) {
      tagPill(c, 'ممتاز!', 960, MSG, { s: 52, bg: C.teal, col: '#fff', a: w5, h: 86, w: 240 });
      c.save(); c.globalAlpha = w5; for (let i = 0; i < 10; i++) { const a = i * .628 + L * 2; line(c, 960 + Math.cos(a) * 170, MSG + Math.sin(a) * 60, 960 + Math.cos(a) * 200, MSG + Math.sin(a) * 74, C.teal, 5); } c.restore();
    }
  }
  // truck (kept legible while the span grows)
  let tx;
  if (L < q(10)) tx = lerp(330, 1380, eIO(seg(L, q(0), q(4) + 0.55)));
  else tx = cx1 + 44;
  const ts = 0.66;
  const tScale = ts;
  const sagAtTx = tx > cx0 && tx < cx1 ? sagS * 4 * ((tx - cx0) / (cx1 - cx0)) * (1 - (tx - cx0) / (cx1 - cx0)) : 0;
  truck(c, tx, RIM + sagAtTx, tScale, { spin: (L < q(4) + 1 ? (tx - 330) * 0.05 : 0) });
  // pause cards
  const w6 = lw(15.53, 16.73, .3);
  if (w6 > .02) tagPill(c, 'خلص الفيديو؟', 960, MSG, { s: 40, bg: C.ink, col: '#fff', a: w6, h: 76, w: 290 });
  const w7 = lw(16.63, 18.1, .3);
  if (w7 > .02) tagPill(c, 'لا.', 960, 350, { s: 54, bg: C.red, col: '#fff', a: w7, h: 92, w: 150 });
  const w8 = lw(16.9, 21.4, .35);
  if (w8 > .02) tagPill(c, 'الجسر يعبر ١٢ متر فقط!', 960, MSG, { s: 36, bg: C.red, col: '#fff', a: w8, h: 68, w: 370 });
  const w9 = lw(21.43, 26.1, .35);
  if (w9 > .02) tagPill(c, 'نحرّك الجهة الثانية...', 960, MSG + 72, { s: 30, bg: C.ink, col: '#fff', a: w9, h: 58, w: 320 });
  // span dim + counter
  const anySpan = at(3, .4);
  if (anySpan > .02) {
    dimH(c, xL, xR, RIM + 96, '', C.ink, { a: anySpan * .9 });
    tagPill(c, ar(Math.round(span)) + ' متر', 960, 150, { s: 46, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: anySpan * (L > q(9) ? 1 : .5) * off(13, .3), h: 78, w: 230 });
  }
  // failure question at 100 m
  const failA = at(13, .35);
  if (failA > .02) {
    c.save(); c.globalAlpha = failA;
    badge(c, 1100, 250, 44, false, 1, '#FFFFFF');
    c.restore();
    tagPill(c, 'هل يصمد التصميم؟', 880, 250, { s: 34, bg: C.red, col: '#fff', a: failA, h: 66, w: 340 });
  }
};
