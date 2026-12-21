import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, seg, eOut, eIO, rgba, fillRR, line, txt, truck, glow,
} from "../../../engine/canvas/index.ts";

/* Scene 2 — القناة / مقدمة القناة */
export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const e1 = eOut(seg(L, q(0), q(0) + 0.5));
  // main title: مهدي -> من الصفر
  const t0 = e1 * off(2, 0.25);
  const t2 = eOut(seg(L, q(2), q(2) + 0.45));
  if (t0 > 0.01) {
    c.save(); c.globalAlpha = t0; c.translate(960, 360 + (1 - e1) * 24);
    txt(c, 'مهدي', 0, 0, 164, C.ink, { w: 800 });
    c.fillStyle = C.orange; c.beginPath(); c.arc(254, 44, 20, 0, 7); c.fill();
    c.restore();
    const s1 = at(1, 0.5) * off(2, 0.25);
    if (s1 > 0.01) { c.save(); c.globalAlpha = s1; txt(c, 'نبني، نجرّب، ونفهم شلون يشتغل العالم — من الصفر.', 960, 526, 39, C.muted, { w: 700 }); c.restore(); }
  }
  if (t2 > 0.01) {
    c.save(); c.globalAlpha = t2; c.translate(960, 360); c.scale(0.9 + 0.1 * t2, 0.9 + 0.1 * t2);
    txt(c, 'من الصفر', 0, 0, 166, C.ink, { w: 800 });
    fillRR(c, -240, 142, 480 * t2, 14, 7, C.orange);
    c.restore();
  }
  // accordion paper bridge
  const x0 = 450, x1 = 1470, n = 14, baseY = 660, A = 24 + 4 * Math.sin(L * 3.2);
  const fold = eOut(seg(L, q(1), q(1) + 1.2));
  const xa = lerp(560, x0, fold), xb = lerp(1360, x1, fold);
  const zig = (lw: any, col: any) => {
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const x = lerp(xa, xb, i / n), y = baseY + ((i % 2) ? -A : A) * fold + 14 * 4 * (i / n) * (1 - i / n) * (0.4 + 0.2 * Math.sin(L * 4));
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
  };
  // supports
  for (const sx of [x0 - 34, x1 + 34]) {
    fillRR(c, sx - 26, baseY - 6, 52, 110, 8, '#3A4350', C.ink, 4);
    fillRR(c, sx - 38, baseY - 16, 76, 16, 5, '#20242A');
  }
  c.save(); c.fillStyle = 'rgba(32,36,42,.10)'; c.beginPath(); c.ellipse(960, baseY + 108, 560, 18, 0, 0, 7); c.fill(); c.restore();
  zig(22, C.ink); zig(14, '#FFFDF7');
  // orange crease ticks
  c.save(); c.globalAlpha = fold * 0.8;
  for (let i = 1; i < n; i++) { const x = lerp(xa, xb, i / n), y = baseY + ((i % 2) ? -A : A) * fold; line(c, x - 5, y, x + 5, y, C.orange, 3); }
  c.restore();
  // truck across
  const tp = eIO(seg(L, q(1) + 0.5, q(2) + 0.85));
  const tx = lerp(xa - 120, xb + 120, tp);
  if (tp > 0.01 && tp < 0.99) {
    const u = clamp((tx - xa) / (xb - xa), 0, 1);
    truck(c, tx, baseY - 12 + 16 * 4 * u * (1 - u), 0.56, { spin: tx / 22 });
  }
  // beat 2 sparkle
  const sp = win(2, 3, 0.3);
  if (sp > 0.01) for (let i = 0; i < 8; i++) { const a = i * 0.8 + L; glow(c, 960 + Math.cos(a) * 520 * (0.4 + 0.6 * sp), 420 + Math.sin(a * 1.7) * 150, 36, C.orange, 0.35 * sp); }
};
