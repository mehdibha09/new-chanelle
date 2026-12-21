import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  W, H, C, clamp, lerp, seg, eOut, eIO, rgba, fillRR, line, curveQ, arrow, ribbon, txt, label, card, bg, dimH, dimV, valley, truck, sheet, tagPill, glow,
} from "../../../engine/canvas/index.ts";
import { weight } from "./shared.ts";

/* Scene 1 — التحدي / عندك مشكلة */
export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const brkAt = q('break');
  const rim = 566, xL = 700, xR = 1180, mid = (xL + xR) / 2;
  const ease = (a: any, b: any) => eIO(clamp((L - a) / (b - a)));
  valley(c, xL, xR, { rim });
  // span + depth dimensions
  dimH(c, xL, xR, rim + 74, '١٢ م', C.ink, { a: at(1, 0.6) * off(4, 0.4), s: 28 });
  dimV(c, 1260, rim, 784, '≈ ٥٠ م', C.ink, { a: at(1, 0.6) * off(4, 0.4), dx: 118, s: 26 });

  if(L<q(4)){
    const a=off(4,.45);c.save();c.globalAlpha=a;
    line(c,1420,rim-14,1420,364,C.dark,7);
    c.beginPath();c.moveTo(1424,368);c.lineTo(1540,404);c.lineTo(1424,441);c.fillStyle=C.red;c.fill();
    curveQ(c,735,440,960,195,1320,420,C.orange,6,[15,20]);
    arrow(c,1290,402,1320,420,C.orange,6,24);c.restore();
  }
  // ---- bridge state ----
  const steel = at(6, 0.45);
  const wood = at(4, 0.5) * (1 - at(6, 0.3));
  const th3 = eIO(seg(L, q(11) + 1.84, q(11) + 2.44));
  const th = lerp(lerp(lerp(16, 30, at(9, 0.6)), 38, at(11, 0.6)), 46, th3);
  let sag = 0;
  if (L >= q(8)) {
    sag = 46 * eIO(seg(L, q(8), q(8) + 1.7));
    sag = lerp(sag, 26, eIO(seg(L, q(9), q(9) + 0.8)));
    sag = lerp(sag, 17, eIO(seg(L, q(11), q(11) + 0.8)));
    sag = lerp(sag, 13, th3);
    sag = lerp(sag, 34, eIO(seg(L, q(12), q(12) + 1.6)));
    sag = lerp(sag, 42, eIO(seg(L, q(13), q(13) + 1.0)));
  }
  const yc = (x: any) => { const u = clamp((x - xL) / (xR - xL), 0, 1); return rim + sag * 4 * u * (1 - u); };

  // ---- wood plank (beat 4–5) ----
  const brk = eIO(seg(L, brkAt, brkAt + 0.5));
  if (wood > 0.01) {
    c.save(); c.globalAlpha = wood;
    const drawHalf = (px: any, dir: any, len: any) => {
      c.save(); c.translate(px, rim); c.rotate(dir * brk * 0.55);
      const g = c.createLinearGradient(0, 0, 0, 20); g.addColorStop(0, '#D2A26B'); g.addColorStop(1, '#A9763F');
      fillRR(c, dir > 0 ? -4 : -len + 4, -2, len, 20, 3, g, C.ink, 3.5);
      for (let k = 0; k < 3; k++) line(c, dir > 0 ? 14 + k * 36 : -len + 18 + k * 36, 5 + k * 3, dir > 0 ? 14 + k * 36 + 22 : -len + 40 + k * 36, 6 + k * 3, 'rgba(32,36,42,.22)', 2.2);
      c.restore();
    };
    const grow = eOut(seg(L, q(4), q(4) + 0.55));
    drawHalf(xL - 14, 1, (xR - xL + 28) * grow / 2);
    drawHalf(xR + 14, -1, (xR - xL + 28) * grow / 2);
    if (brk > 0.15) {
      // splinter star at break
      c.save(); c.translate(mid, rim + 6); c.strokeStyle = C.red; c.lineWidth = 4; c.lineCap = 'round';
      for (let i = 0; i < 7; i++) { const a = -2.4 + i * 0.8; c.beginPath(); c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); c.lineTo(Math.cos(a) * (26 + i % 2 * 10), Math.sin(a) * (26 + i % 2 * 10)); c.stroke(); }
      c.restore();
    }
    c.restore();
  }
  // break pill
  const brkL = win('break', 6, 0.25) * eOut(seg(L, brkAt + 0.05, brkAt + 0.35));
  if (brkL > 0.01) tagPill(c, 'انكسر الخشب!', 960, 328, { bg: C.red, s: 34, a: brkL });

  // ---- steel plate (beat 6+) ----
  if (steel > 0.01) {
    c.save(); c.globalAlpha = steel;
    const grow = eOut(seg(L, q(6), q(6) + 0.6));
    const sx0 = xL - 14, sx1 = lerp(xL - 14, xR + 14, grow);
    const gr = c.createLinearGradient(0, rim - 10, 0, rim + 60);
    gr.addColorStop(0, '#7C8794'); gr.addColorStop(1, '#5A6470');
    ribbon(c, sx0, sx1, yc, (x: any) => yc(x) + th, gr, C.ink, 4.2, 36);
    // road surface line + top/bottom stress hint
    ribbon(c, sx0, sx1, (x: any) => yc(x) - 4, yc, '#3A3F47', null, 0, 36);
    if (sag > 18) {
      const a = clamp((sag - 18) / 16);
      ribbon(c, sx0, sx1, yc, (x: any) => yc(x) + 4, rgba(C.red, .8 * a), null, 0, 36);
      ribbon(c, sx0, sx1, (x: any) => yc(x) + th - 4, (x: any) => yc(x) + th, rgba(C.teal, .85 * a), null, 0, 36);
    }
    c.restore();
  }
  // thickness callout
  const thA = win(9, 14, 0.4);
  if (thA > 0.01) {
    const cx = xR + 36, y1 = rim + 4, y2 = rim + 4 + th;
    c.save(); c.globalAlpha = thA;
    line(c, xR + 8, y1, cx + 16, y1, C.ink, 2.5); line(c, xR + 8, y2, cx + 16, y2, C.ink, 2.5);
    line(c, cx, y1, cx, y2, C.orange, 5);
    line(c, cx - 10, y1, cx + 10, y1, C.ink, 3); line(c, cx - 10, y2, cx + 10, y2, C.ink, 3);
    label(c, 'السماكة', cx + 6, rim - 44, { s: 22, bd: rgba(C.orange, .6) });
    c.restore();
  }
  // ---- self-weight arrows + meter (beat 12–13) ----
  const sw = at(12, 0.6);
  if (sw > 0.01) {
    c.save(); c.globalAlpha = sw;
    const n = 15;
    for (let i = 0; i < n; i++) {
      const x = lerp(xL + 34, xR - 34, i / (n - 1)), yy = yc(x);
      const wv = 0.55 + 0.45 * Math.sin(L * 4 - i * 0.5) ** 2;
      arrow(c, x, yy - 26 - 10 * wv, x, yy + 26 + 16 * wv, rgba(C.orange, .9), 4, 12);
    }
    c.restore();
    const wO = sw;
    c.save(); c.globalAlpha = wO;
    card(c, 84, 128, 384, 112, { r: 24 });
    txt(c, 'الوزن الذاتي للجسر', 276, 160, 23, C.ink, { w: 800 });
    fillRR(c, 112, 186, 328, 24, 12, 'rgba(32,36,42,.10)');
    const wv = clamp(0.28 + 0.72 * (0.62 * at(12, 1.7) + 0.38 * at(13, 1.0)));
    fillRR(c, 112 + 328 * (1 - wv), 186, 328 * wv, 24, 12, wv > 0.82 ? C.red : C.orange);
    c.restore();
  }
  // ---- truck ----
  let tX = 566, tY = rim, rot = 0, onDeck = false;
  if (L < q(2)) tX = 566;
  else if (L < q(3)) { const p = eOut(seg(L, q(2), q(2) + 0.6)); tX = lerp(566, 670, p); rot = 0.24 * p; tY = rim + 12 * p * p; }
  else if (L < q(4)) { const p = eIO(seg(L, q(3) + 0.05, q(3) + 0.55)); tX = lerp(670, 590, p); rot = 0.24 * (1 - p); tY = rim + 12 * (1 - p) * (1 - p); }
  else if (L < q(5)) tX = 590;
  else if (L < q(6)) {
    const p = eIO(seg(L, q(5), Math.max(q(5) + 0.05, brkAt))); tX = lerp(590, 772, p);
    const dip = eIO(seg(L, q(5), q(5) + 0.8));
    if (brk <= 0) { tY = rim + 8 * dip * 4 * ((tX - xL) / (xR - xL)) * (1 - (tX - xL) / (xR - xL)); rot = 0.05 * dip; }
    else { tY = rim + (tX - xL) * Math.tan(0.55 * brk) + 4; rot = 0.55 * brk; }
    onDeck = brk <= 0;
  } else {
    const back = eIO(seg(L, q(6), q(6) + 0.4));
    const go = eIO(seg(L, q(8) + 0.1, q(8) + 1.8));
    tX = lerp(lerp(772, 598, back), 960, go);
    if (tX >= xL - 6 && steel > 0.6) {
      tY = yc(tX); rot = Math.atan2(sag * 4 * (1 - 2 * (tX - xL) / (xR - xL)), xR - xL) * 0.9; onDeck = true;
    } else if (tX < xL - 6) { tY = rim; rot = 0; }
    else { tY = rim; rot = 0; }
  }
  if (L >= q(14)) { rot *= 0.2; }
  truck(c, tX, tY, 0.92, { rot, spin: tX / 30 });
  // weight tag
  const wTag = 0.0; // drawn via DOM/caption
  label(c, '٣٠ طن', tX - 12, tY - 138, { s: 26, bg: C.ink, col: '#fff' });

  // sag arrow at centre (beat 8+)
  const sagA = at(8, 0.6) * off(9, 0.3);
  if (sagA > 0.01) {
    c.save(); c.globalAlpha = sagA;
    line(c, mid, rim, mid, yc(mid) - 12, rgba(C.ink, .35), 2.5, [8, 9]);
    arrow(c, mid, rim + 4, mid, yc(mid) - 10, C.orange, 5, 14);
    label(c, 'الانحناء', mid + 96, rim + 30, { s: 22, bd: rgba(C.orange, .6) });
    c.restore();
  }

  // ---- beat 14: smarter way card ----
  const d14 = at(14, 0.5) * (1 - 0.72 * at(15, 0.5));
  if (d14 > 0.01) {
    c.fillStyle = rgba(C.bg, 0.46 * d14); c.fillRect(0, 0, W, H);
    const p = eOut(seg(L, q(14), q(14) + 0.45)), sca = 0.86 + 0.14 * p;
    c.save(); c.globalAlpha = d14; c.translate(960, 270); c.scale(sca, sca);
    tagPill(c, 'لازم طريقة أذكى!', 0, 0, { bg: C.orange, s: 46, h: 92, r: 46 });
    c.restore();
  }
  // ---- beat 15: the paper flies in ----
  if (L >= q(15) - 0.1) {
    const p = eOut(seg(L, q(15), q(15) + 0.85));
    const px = lerp(1560, 960, p), py = lerp(30, 296, p) + Math.sin(L * 2.2) * 6;
    const r = lerp(-0.9, -0.07, p) + Math.sin(L * 2.6) * 0.02, sca = lerp(0.7, 1.28, p);
    glow(c, px, py, 260, C.orange, 0.18 * p);
    c.save(); c.translate(px, py); c.rotate(r); c.scale(sca, sca);
    sheet(c, 0, 0, 330, 226, 0, {});
    c.restore();
    const la = seg(L, q(15) + 0.55, q(15) + 0.95);
    if (la > 0) tagPill(c, 'الحل الأول؟', 1270, 258, { bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .18), s: 28, a: la });
  }
};
