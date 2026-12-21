import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eOut, eIO, rgba, mixHex, fillRR, line, arrow, ribbon, txt, card, bg, truck, tagPill,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const x0 = 220, x1 = 1700, axisY = 566;
  const sag = lerp(0, 42, eOut(seg(L, q(0) + 0.3, q(0) + 1.5))) * (1 - 0.6 * smooth(seg(L, q(13), q(13) + 0.8)));
  const dep = 130 + 48 * eOut(seg(L, q(15), q(15) + 0.7)) + 44 * eOut(seg(L, q(16), q(16) + 0.7)) + 42 * eOut(seg(L, q(17), q(17) + 0.6));
  const tf = lerp(Math.min(56, dep * .44), Math.min(30, dep * .15), at(13, .8));
  const webB = at('web', .5);
  const curve = (x: any) => sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0));
  const topY = (x: any) => axisY - dep / 2 + curve(x), botY = (x: any) => axisY + dep / 2 + curve(x);
  // beam body
  const webCol = mixHex('#6C7683', '#AEB6BF', webB);
  ribbon(c, x0, x1, topY, botY, webCol, C.ink, 4.5, 40);
  if (webB > 0.02) {
    // web shading lines
    c.save(); c.globalAlpha = webB * .5;
    for (let x = x0 + 60; x < x1; x += 90) line(c, x, topY(x) + 44, x, botY(x) - 44, 'rgba(255,255,255,.35)', 2);
    c.restore();
  }
  // stress bands
  const sT = at(1, .5), sB = at(2, .5);
  const bandA = (x: any, yA: any, yB: any, col: any, a: any) => {
    const g = c.createLinearGradient(0, Math.min(yA, yB), 0, Math.max(yA, yB) + 1);
    g.addColorStop(0, rgba(col, a)); return g;
  };
  if (sT > 0.01) {
    c.save(); c.globalAlpha = sT;
    ribbon(c, x0 + 4, x1 - 4, (x: any) => topY(x) + 4, (x: any) => topY(x) + tf, 'rgba(239,68,68,.52)', null, 0, 40);
    ribbon(c, x0 + 4, x1 - 4, (x: any) => botY(x) - tf, (x: any) => botY(x) - 4, 'rgba(20,184,166,.50)', null, 0, 40);
    // flanges
    ribbon(c, x0, x1, (x: any) => topY(x), (x: any) => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, (x: any) => botY(x) - tf, (x: any) => botY(x), '#5B6470', C.ink, 4, 40);
    if (tf >= 30) {
      ribbon(c, x0 + 8, x1 - 8, (x: any) => topY(x) + 7, (x: any) => topY(x) + tf - 6, rgba(C.red, .8), null, 0, 40);
      ribbon(c, x0 + 8, x1 - 8, (x: any) => botY(x) - tf + 6, (x: any) => botY(x) - 7, rgba(C.teal, .85), null, 0, 40);
    }
    c.restore();
  } else if (webB > 0) {
    ribbon(c, x0, x1, (x: any) => topY(x), (x: any) => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, (x: any) => botY(x) - tf, (x: any) => botY(x), '#5B6470', C.ink, 4, 40);
  }
  // chunk relocations (beats 9–10): move a small piece of web steel to the flanges
  for (const [k, dir] of [[7, -1], [9, 1]]) {
    const pRaw = seg(L, q(k), q(k) + 0.95);
    if (pRaw <= 0) continue;
    const p = clamp(pRaw, 0, 1), e = eIO(p);
    const a = at(k, .08) * (1 - smooth(seg(L, q(k) + 1.25, q(k) + 1.55)));
    if (a <= .01) continue;
    const w = 320, h = 38;
    const startY = dir < 0 ? axisY - h / 2 : axisY + h / 2;
    const targetY = dir < 0 ? topY(960) - h / 2 : botY(960) + h / 2;
    const cy = lerp(startY, targetY, e);
    const col = pRaw < .82 ? C.orange : '#5B6470';
    // dotted travel guide
    c.save(); c.globalAlpha = a * .4;
    line(c, 960, dir < 0 ? axisY - 18 : axisY + 18, 960, targetY, dir < 0 ? C.orange : C.teal, 3, [10, 9]);
    c.restore();
    // motion trail
    if (pRaw < 1) {
      const cy2 = lerp(startY, targetY, eIO(Math.max(0, pRaw - .22)));
      c.save(); c.globalAlpha = a * .22;
      fillRR(c, 960 - w / 2, cy2 - h / 2, w, h, 8, col, null, 0);
      c.restore();
    }
    c.save(); c.globalAlpha = a;
    fillRR(c, 960 - w / 2, cy - h / 2, w, h, 8, col, C.ink, 4);
    if (pRaw < .82) {
      c.globalAlpha = a * .8; c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 9]);
      c.strokeRect(960 - w / 2 + 8, cy - h / 2 + 8, w - 16, h - 16);
    }
    c.restore();
  }
  // thin remaining web (beat 11)
  const thinA = at('web', .3) * off(10, .3);
  if (thinA > .02) {
    c.save(); c.globalAlpha = thinA;
    ribbon(c, x0 + 26, x1 - 26, (x: any) => axisY + curve(x) - 9, (x: any) => axisY + curve(x) + 9, '#F6F7F8', C.ink, 3, 30);
    c.restore();
    tagPill(c, 'الجدار الرفيع', 1470, 690, { s: 27, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: thinA });
    c.save(); c.globalAlpha = thinA; line(c, 1470, 662, 1470, axisY + curve(1470) + 14, C.orange, 3); c.restore();
  }
  // neutral axis
  if (at(3, .5) > 0.01) {
    c.save(); c.globalAlpha = at(3, .5);
    c.strokeStyle = C.orange; c.lineWidth = 4; c.setLineDash([16, 11]); c.lineCap = 'butt';
    c.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(x0, x1, i / 40), y = axisY + curve(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    tagPill(c, 'المحور المحايد', 1470, topY(1470) - 44, { s: 26, bg: '#FFFFFF', col: '#B35F00', bd: C.orange, a: at(4, .4) });
  }
  // middle steel idle band
  const midA = win(5, 7, .45);
  if (midA > 0.02) {
    c.save(); c.globalAlpha = midA;
    ribbon(c, x0 + 26, x1 - 26, (x: any) => axisY + curve(x) - 22, (x: any) => axisY + curve(x) + 22, 'rgba(255,138,0,.17)', C.orange, 3, 36);
    c.restore();
    const iy = topY(470) - 108;
    tagPill(c, 'فولاذ شبه عاطل', 470, iy, { s: 25, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: midA });
    c.save(); c.globalAlpha = midA; line(c, 470, iy + 24, 470, axisY + curve(470) - 22, C.orange, 3); c.fillStyle = C.orange; c.beginPath(); c.arc(470, axisY + curve(470) - 22, 6, 0, 7); c.fill(); c.restore();
  }
  // compression / tension arrows + labels
  const arrA = at(1, .5) * off(7, .4);
  if (arrA > 0.02) {
    c.save(); c.globalAlpha = arrA;
    const wob = 6 * Math.sin(L * 3);
    const ty = topY(960) - 40, by = botY(960) + 40;
    arrow(c, 800, ty, 900 - wob, ty, C.red, 6, 18); arrow(c, 1120, ty, 1020 + wob, ty, C.red, 6, 18);
    arrow(c, 805, by, 900 + wob, by, C.teal, 6, 18); arrow(c, 1115, by, 1020 - wob, by, C.teal, 6, 18);
    tagPill(c, 'ضغط', 960, ty - 44, { s: 26, bg: C.red, col: '#fff' });
    tagPill(c, 'شد', 960, by + 44, { s: 26, bg: C.teal, col: '#fff' });
    c.restore();
  }
  // direct compression / tension labels on the beam (beats 1–6)
  const sideLabA = at(1, .4) * off(7, .4);
  if (sideLabA > .02) {
    tagPill(c, 'ينضغط', 320, topY(320) - 38, { s: 23, bg: C.red, col: '#fff', a: sideLabA, h: 46 });
    tagPill(c, 'يتمدد', 320, botY(320) + 38, { s: 23, bg: C.teal, col: '#fff', a: sideLabA, h: 46 });
  }
  // stress distribution explainer (beats 1–6)
  const stressA = at(1, .4) * off(7, .35);
  if (stressA > .02) {
    c.save(); c.globalAlpha = stressA;
    card(c, 1450, 128, 390, 252, { r: 24, fill: 'rgba(255,255,255,.95)' });
    txt(c, 'كيف يتوزع الإجهاد؟', 1812, 164, 23, C.ink, { align: 'right', w: 800 });
    const sx = 1490, sy = 198, sw = 112, sh = 132;
    const sg = c.createLinearGradient(0, sy, 0, sy + sh);
    sg.addColorStop(0, 'rgba(239,68,68,.92)');
    sg.addColorStop(.48, 'rgba(244,243,239,.18)');
    sg.addColorStop(1, 'rgba(20,184,166,.92)');
    fillRR(c, sx, sy, sw, sh, 9, sg, C.ink, 3.5);
    line(c, sx - 12, sy + sh / 2, sx + sw + 8, sy + sh / 2, C.orange, 3, [9, 7]);
    txt(c, 'ضغط', 1616, sy + 25, 25, C.red, { align: 'left', w: 800 });
    txt(c, 'محور محايد', 1616, sy + sh / 2 + 17, 20, '#B35F00', { align: 'left', w: 800 });
    txt(c, 'شد', 1616, sy + sh - 23, 25, C.teal, { align: 'left', w: 800 });
    arrow(c, sx - 24, sy + 12, sx - 24, sy + 50, C.red, 4, 12);
    arrow(c, sx - 24, sy + sh - 12, sx - 24, sy + sh - 50, C.teal, 4, 12);
    c.restore();
  }
  // success pop
  const mub = smooth(seg(L, q(10), q(10) + .45)) * (1 - smooth(seg(L, q(11) + 4.1, q(11) + 4.5)));
  if (mub > 0.02) {
    c.save(); c.globalAlpha = mub;
    for (let i = 0; i < 14; i++) { const a = i * .449 + L; const r1 = 150 + 30 * Math.sin(L * 5 + i), r2 = r1 + 36; line(c, 960 + Math.cos(a) * r1, 200 + Math.sin(a) * r1 * .6, 960 + Math.cos(a) * r2, 200 + Math.sin(a) * r2 * .6, i % 2 ? C.orange : C.teal, 5); }
    c.restore();
    tagPill(c, 'مبروك!', 960, 200, { s: 52, bg: C.orange, col: '#fff', a: mub, h: 92, w: 260 });
  }
  // I-Beam title
  const ibA = smooth(seg(L, q(11) + 4.7, q(11) + 5.2)) * off(14, .35);
  if (ibA > 0.02) {
    c.save(); c.globalAlpha = ibA;
    txt(c, 'I-Beam', 960, 196, 104, C.ink, { w: 800, dir: 'ltr' });
    fillRR(c, 960 - 150, 254, 300, 9, 4.5, C.orange, null);
    c.restore();
    tagPill(c, 'نفس كمية الفولاذ · مقاومة أعلى للانحناء', 960, 304, { s: 26, bg: '#FFFFFF', col: C.ink, bd: 'rgba(32,36,42,.15)', a: ibA });
  }
  // sag meter top-left
  const mA = at(13, .5) * off(15, .3);
  if (mA > 0.02) {
    card(c, 70, 132, 360, 104, { r: 22 }); c.save(); c.globalAlpha = mA;
    // redraw content clipped by alpha via simple fills
    txt(c, 'الانحناء', 400, 162, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 96, 186, 308, 22, 11, 'rgba(32,36,42,.12)', null);
    fillRR(c, 96, 186, Math.max(22, 308 * clamp(sag / 46)), 22, 11, C.teal, null);
    c.restore();
  }
  // depth growth arrows
  const dA = at(15, .4);
  if (dA > 0.02) {
    c.save(); c.globalAlpha = dA;
    const yT = topY(400), yB = botY(400), xx = 132;
    arrow(c, xx, (yT + yB) / 2, xx, yT - 8, C.orange, 5, 18); arrow(c, xx, (yT + yB) / 2, xx, yB + 8, C.orange, 5, 18);
    line(c, xx - 24, yT, xx + 24, yT, C.orange, 4); line(c, xx - 24, yB, xx + 24, yB, C.orange, 4);
    c.restore();
    tagPill(c, 'أعمق...', 410, topY(410) - 46, { s: 30, bg: C.orange, col: '#fff', a: at(15, .4) * off(18, .2) });
  }
  // web buckling
  const bkA = at(18, .3);
  if (bkA > 0.02) {
    c.save(); c.globalAlpha = bkA;
    const t1 = Math.sin(L * 11) * (1 + .3 * Math.sin(L * 3));
    for (let k = 0; k < 5; k++) {
      const bx = 800 + k * 80;
      c.strokeStyle = k % 2 ? C.red : '#B35F00'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      for (let j = 0; j <= 14; j++) {
        const yy = lerp(topY(bx) + tf + 12, botY(bx) - tf - 12, j / 14);
        const xx2 = bx + Math.sin(j * .9 + L * 6 + k) * 24 * t1;
        j ? c.lineTo(xx2, yy) : c.moveTo(xx2, yy);
      }
      c.stroke();
    }
    c.restore();
    tagPill(c, 'الجدار ينبعج!', 960, 236, { s: 38, bg: C.red, col: '#fff', a: bkA, h: 70, w: 420 });
  }
  // truck
  let tx = 960;
  const p0 = seg(L, q(0), q(0) + 1.35);
  tx = lerp(430, 700, eIO(p0));
  const tS = 0.8;
  const ty0 = topY(tx);
  const slope = sag * 4 * (1 - 2 * ((tx - x0) / (x1 - x0))) / (x1 - x0);
  truck(c, tx, ty0, tS, { rot: Math.atan(slope), spin: (tx - 430) * 0.03 });
  tagPill(c, '٣٠ طن', tx, ty0 - 112 * tS - 34, { s: 24, bg: C.ink, col: '#fff', h: 44 });
};
