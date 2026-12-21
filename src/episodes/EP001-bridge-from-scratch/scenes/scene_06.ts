import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eIO, rgba, mixHex, fillRR, line, arrow, poly, txt, label, badge, card, bg, valley, truck, beamI, tagPill,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const xL = 430, xR = 1490, DTop = 632, OBL = 17, OBY = 11, SL = 26, GD = 34;
  valley(c, xL, xR, { rim: DTop });
  const sagV = (15 * at(4, 1.0) + 9 * at(7, .8)) * (1 - at(20, 1.1));
  const defl = (x: any) => { const u = clamp((x - xL) / (xR - xL)); return sagV * 4 * u * (1 - u); };
  const slabA = at(7, .65), studA = at(16, .6), rebarA = at(18, .5);
  const slip = 30 * (at(15, .5) - at(16, .5));
  // ---------- girders ----------
  for (let j = 3; j >= 0; j--) {
    const ga = j === 0 ? 1 : at(j - 1, .55);
    if (ga <= 0.01) continue;
    c.save(); c.globalAlpha = ga;
    const slide = (1 - ga) * -70;
    const loaded = j === 0 ? at(4, .6) * (1 - at(7, .4)) : 0;
    beamI(c, xL - OBL * j + slide, xR - OBL * j + slide, DTop + SL - OBY * j, GD, { sag: sagV, flange: mixHex('#5E6876', '#B4443F', loaded * .7), web: mixHex('#7C8794', '#D9B8B2', loaded * .6) });
    c.restore();
  }
  // truck position
  const tx = 330 + 460 * eIO(seg(L, q(4), q(4) + 1.6)) + 910 * eIO(seg(L, q(20), q(20) + 2.1));
  // ---------- slab (may slip) ----------
  if (slabA > 0.01) {
    const N = 26, F = [], B = [], FB = [];
    for (let i = 0; i <= N; i++) { const u = i / N, s = sagV * 4 * u * (1 - u), xf = lerp(xL, xR, u) + slip; F.push([xf, DTop + s]); B.push([xf - OBL * 4, DTop + s - OBY * 4]); FB.push([xf, DTop + SL + s]); }
    c.save(); c.globalAlpha = slabA * (rebarA > .01 ? .72 : 1);
    // side end faces
    for (const [E, dx] of [[0, 0], [N, -OBL * 4]]) {
      poly(c, [F[E], B[E], [B[E][0], B[E][1] + SL], [F[E][0], F[E][1] + SL]], '#A9A59A');
    }
    // front face
    c.beginPath(); F.forEach((p: any, i: any) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) c.lineTo(FB[i][0], FB[i][1]); c.closePath();
    c.fillStyle = '#BDB8AC'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke();
    // top surface
    c.beginPath(); F.forEach((p: any, i: any) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) c.lineTo(B[i][0], B[i][1]); c.closePath();
    c.fillStyle = C.concrete; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    // speckle
    c.globalAlpha = slabA * .45;
    for (let i = 0; i < 26; i++) { const u = (i * .137 + .05) % 1, row = (i * .41) % 1, x = lerp(xL, xR, u) - OBL * 4 * row + slip, s = sagV * 4 * u * (1 - u), y = DTop + s - OBY * 4 * row; c.fillStyle = i % 2 ? 'rgba(255,255,255,.6)' : 'rgba(32,36,42,.22)'; c.beginPath(); c.arc(x, y, 2 + (i % 3), 0, 7); c.fill(); }
    c.restore();
  }
  // ---------- studs & rebar ----------
  if (studA > 0.01) {
    c.save();
    for (let i = 0; i < 10; i++) {
      const u = (i + .5) / 10, x = lerp(xL, xR, u) + slip, s = sagV * 4 * u * (1 - u);
      const pa = smooth(clamp(studA * 10 - i));
      c.globalAlpha = pa;
      line(c, x, DTop + SL + s + 10, x, DTop + 8 + s, C.ink, 9); line(c, x, DTop + SL + s + 10, x, DTop + 8 + s, '#C6CCD4', 4.5);
      c.fillStyle = C.ink; c.beginPath(); c.arc(x, DTop + 8 + s, 7.5, 0, 7); c.fill();
    }
    c.restore();
  }
  if (rebarA > 0.01) {
    c.save(); c.globalAlpha = rebarA;
    c.strokeStyle = C.teal; c.lineWidth = 4; c.setLineDash([20, 10]);
    for (const yy of [10, 19]) { c.beginPath(); for (let i = 0; i <= 26; i++) { const u = i / 26, s = sagV * 4 * u * (1 - u), x = lerp(xL, xR, u) + slip; i ? c.lineTo(x, DTop + yy + s) : c.moveTo(x, DTop + yy + s); } c.stroke(); }
    c.setLineDash([]);
    for (let i = 1; i < 12; i++) { const u = i / 12, s = sagV * 4 * u * (1 - u), x = lerp(xL, xR, u) + slip; c.fillStyle = '#0F8F84'; c.beginPath(); c.arc(x, DTop + 14.5 + s, 4.2, 0, 7); c.fill(); }
    c.restore();
  }
  // ---------- truck ----------
  const tX = tx, tS = 0.74;
  const tyy = DTop + defl(tX) + (tX > xL && tX < xR ? 0 : 0);
  truck(c, tX, tyy, tS, { spin: (tX - 330) * 0.045 });
  // ---------- top-view inset: four parallel girders ----------
  const insA = at(0, .45) * off(8, .35);
  if (insA > .02) {
    card(c, 76, 112, 540, 276, { r: 24, fill: 'rgba(255,255,255,.94)' });
    c.save(); c.globalAlpha = insA;
    txt(c, 'منظر من فوق', 588, 146, 23, C.ink, { align: 'right', w: 800 });
    txt(c, slabA > .02 ? 'بلاطة خرسانية فوق ٤ عوارض' : '٤ عوارض متوازية', 588, 176, 20, C.muted, { align: 'right', w: 700 });
    const gy = [214, 254, 294, 334];
    for (let j = 0; j < 4; j++) {
      const yy = gy[j], hi = j === 0 ? at(4, .5) : 0;
      line(c, 142, yy, 566, yy, hi > .02 ? mixHex('#20242A', C.orange, hi) : '#20242A', hi > .02 ? 10 : 7);
      line(c, 142, yy - 10, 142, yy + 10, '#5B6470', 4);
      line(c, 566, yy - 10, 566, yy + 10, '#5B6470', 4);
      txt(c, ['١', '٢', '٣', '٤'][j], 120, yy + 1, 20, j === 0 ? C.orange : C.muted, { align: 'right', w: 800 });
    }
    // cross braces
    const brA = at(6, .7);
    if (brA > .02) {
      c.save(); c.globalAlpha = brA; c.strokeStyle = C.teal; c.lineWidth = 4; c.lineCap = 'round';
      for (const bx of [196, 334, 470]) for (let j = 0; j < 3; j++) { const y0 = gy[j], y1 = gy[j + 1]; c.beginPath(); c.moveTo(bx - 26, y1); c.lineTo(bx + 26, y0); c.moveTo(bx - 26, y0); c.lineTo(bx + 26, y1); c.stroke(); }
      c.restore();
    }
    if (slabA > .02) {
      c.save(); c.globalAlpha = slabA * .9;
      fillRR(c, 132, 198, 444, 154, 10, 'rgba(198,194,183,.62)', C.ink, 3.5);
      fillRR(c, 132, 198, 444, 16, 4, '#A9A496', C.ink, 2.5);
      fillRR(c, 132, 336, 444, 16, 4, '#A9A496', C.ink, 2.5);
      c.save(); c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 4; c.setLineDash([18, 14]); line(c, 150, 275, 558, 275, 'rgba(255,255,255,.92)', 4, [18, 14]); c.restore();
      c.restore();
    }
    // truck marker (on the slab once it exists)
    const ma = at(4, .5);
    if (ma > .02) {
      const mx = 180 + clamp((tX - 330) / 800, 0, 1) * 260;
      const my = slabA > .02 ? 275 : gy[0];
      if (slabA > .02) {
        c.save(); c.globalAlpha = insA * slabA * .85;
        for (const dx of [-18, 18]) arrow(c, mx + dx, my + 12, mx + dx, my + 46, C.orange, 4, 11);
        c.restore();
      }
      fillRR(c, mx - 30, my - 25, 60, 20, 6, C.orange, C.ink, 3.5);
      c.fillStyle = C.ink; c.beginPath(); c.arc(mx - 16, my - 3, 5, 0, 7); c.arc(mx + 16, my - 3, 5, 0, 7); c.fill();
    }
    if (at(4, .5) < .6) txt(c, 'الأكثر تحميلاً', 566, 370, 18, C.orange, { align: 'right', w: 800 });
    c.restore();
  }
  // ---------- sky labels ----------
  tagPill(c, '٤ عوارض متوازية', 940, 430, { s: 32, bg: C.ink, col: '#fff', a: win(2, 4, .35), h: 64, w: 320 });
  tagPill(c, 'العارضة الأقرب للشاحنة تتحمّل أكثر', 900, 430, { s: 27, bg: C.orange, col: '#fff', a: win(4, 6, .4), h: 58, w: 500 });
  // torsion icon
  if (win(5, 7, .35) > .02) {
    const ta = win(5, 7, .35), ang = 0.32 * Math.sin(L * 4.2);
    c.save(); c.globalAlpha = ta; c.translate(1210, 420);
    c.save(); c.rotate(ang); fillRR(c, -34, -34, 68, 68, 8, '#7C8794', C.ink, 4); line(c, -34, -34, 34, 34, 'rgba(255,255,255,.4)', 3); c.restore();
    c.strokeStyle = C.orange; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 62, -0.9 + ang, 1.1 + ang); c.stroke();
    c.restore();
    tagPill(c, 'التواء جانبي', 1210, 510, { s: 27, bg: C.orange, col: '#fff', a: ta, h: 54, w: 230 });
  }
  tagPill(c, 'روابط وعوارض عرضية', 980, 430, { s: 30, bg: C.teal, col: '#fff', a: at(6, .35) * off(7, .3), h: 60, w: 360 });
  tagPill(c, 'بلاطة خرسانية توزّع الحمل', 980, 430, { s: 30, bg: C.ink, col: '#fff', a: win(7, 8, .35), h: 60, w: 400 });
  // slip arrows + label
  const slA = win(15, 16, .3);
  if (slA > .02) {
    c.save(); c.globalAlpha = slA;
    const yA = DTop + SL + 22;
    arrow(c, 800 + slip, yA, 880 + slip, yA, C.red, 6, 18); arrow(c, 880, yA + 16, 800, yA + 16, C.teal, 6, 18);
    arrow(c, 1040 + slip, yA, 1120 + slip, yA, C.red, 6, 18); arrow(c, 1120, yA + 16, 1040, yA + 16, C.teal, 6, 18);
    c.restore();
    tagPill(c, 'انزلاق بين الخرسانة والفولاذ!', 1350, 380, { s: 32, bg: C.red, col: '#fff', a: slA, h: 64, w: 500 });
  }
    tagPill(c, 'مسامير القص تنقل القص بينهما', 1350, 380, { s: 29, bg: C.teal, col: '#fff', a: win(16, 18, .35), h: 60, w: 480 });
  // ---------- top-left info cards ----------
  const hx = 92, hy = 126;
  const wa = win(8, 10, .35);
  if (wa > .02) {
    card(c, hx, hy, 420, 130, { r: 22, fill: 'rgba(255,255,255,.92)' });
    c.save(); c.globalAlpha = wa;
    txt(c, 'لحظة... نضيف خرسانة؟', hx + 396, hy + 38, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, hx + 24, hy + 62, 372, 26, 13, 'rgba(32,36,42,.12)', null);
    const v = 0.42 + 0.5 * at(8, .8);
    fillRR(c, hx + 24, hy + 62, 372 * v, 26, 13, C.orange, null);
    txt(c, 'الوزن', hx + 396, hy + 112, 22, C.muted, { align: 'right', w: 700 });
    c.restore();
  }
  const ca = win(10, 12, .35);
  if (ca > .02) {
    card(c, hx, hy, 420, 220, { r: 22, fill: 'rgba(255,255,255,.92)' });
    c.save(); c.globalAlpha = ca;
    const sq = 5 * Math.sin(L * 5), cx0 = hx + 210, cy0 = hy + 100;
    fillRR(c, cx0 - 62 + sq, cy0 - 62, 124, 124, 10, C.concrete, C.ink, 4.5);
    c.save(); c.globalAlpha = ca * .5; for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(32,36,42,.35)'; c.beginPath(); c.arc(cx0 - 40 + (i * 37) % 84 + sq, cy0 - 36 + (i * 53) % 76, 3.5, 0, 7); c.fill(); } c.restore();
    arrow(c, cx0 - 150, cy0, cx0 - 74 + sq, cy0, C.red, 7, 20); arrow(c, cx0 + 150, cy0, cx0 + 74 + sq, cy0, C.red, 7, 20);
    badge(c, cx0 + 150, cy0 - 76, 26, true, ca);
    txt(c, 'الخرسانة تتحمّل الضغط', cx0, hy + 196, 26, C.ink, { w: 800 });
    c.restore();
  }
  // ---------- composite interface inset (beats 15–18) ----------
  const compA = at(15, .45) * (1 - at(18, .55));
  if (compA > .02) {
    c.save(); c.globalAlpha = compA;
    card(c, 76, 96, 800, 450, { r: 28, fill: 'rgba(255,255,255,.96)' });
    txt(c, 'مقطع مركّب', 842, 140, 30, C.ink, { align: 'right', w: 800 });
    txt(c, 'الخرسانة فوق · الفولاذ تحت', 842, 176, 21, C.muted, { align: 'right', w: 700 });
    const insSlip = 34 * (at(15, .5) - at(16, .5));
    // concrete slab
    c.save(); c.translate(insSlip, 0);
    fillRR(c, 126, 208, 700, 98, 10, C.concrete, C.ink, 5);
    c.fillStyle = 'rgba(32,36,42,.22)';
    for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(154 + (i * 83) % 640, 226 + (i * 47) % 62, 3.2, 0, 7); c.fill(); }
    c.restore();
    // steel girder top flange + web
    fillRR(c, 164, 320, 624, 36, 6, '#5B6470', C.ink, 5);
    fillRR(c, 448, 356, 56, 68, 4, '#AEB6BF', C.ink, 4.5);
    fillRR(c, 164, 424, 624, 28, 6, '#5B6470', C.ink, 5);
    // shear studs
    const stA = at(16, .55);
    if (stA > .02) {
      c.save(); c.globalAlpha = stA;
      for (let i = 0; i < 8; i++) {
        const x = 194 + i * 82;
        line(c, x, 320, x, 290, C.ink, 13); line(c, x, 320, x, 290, '#C6CCD4', 6.5);
        c.fillStyle = C.ink; c.beginPath(); c.arc(x, 286, 10, 0, 7); c.fill();
      }
      c.restore();
    }
    // slip arrows at the interface
    const slipA = at(15, .5) * (1 - at(16, .55));
    if (slipA > .02 && stA < .05) {
      c.save(); c.globalAlpha = slipA;
      arrow(c, 290 + insSlip, 310, 400 + insSlip, 310, C.red, 7, 18);
      arrow(c, 690 + insSlip, 315, 580 + insSlip, 315, C.teal, 7, 18);
      c.restore();
      tagPill(c, 'انزلاق بين المادتين', 476, 498, { s: 26, bg: C.red, col: '#fff', a: slipA, h: 48, w: 330 });
    } else if (stA > .02) {
      tagPill(c, 'المسامير تمنع الانزلاق', 476, 498, { s: 26, bg: C.teal, col: '#fff', a: stA, h: 48, w: 330 });
    }
    c.restore();
  }

  // ---------- stress arrows (beats 12–14) ----------
  const stA = win(12, 15, .35);
  if (stA > .02) {
    c.save(); c.globalAlpha = stA;
    const yT = DTop - 34, yB = DTop + SL + GD + 34, wob = 7 * Math.sin(L * 3.4);
    for (const cx0 of [720, 960, 1200]) {
      arrow(c, cx0 - 70, yT, cx0 - 10 + wob, yT, C.red, 5, 16); arrow(c, cx0 + 70, yT, cx0 + 10 + wob, yT, C.red, 5, 16);
      arrow(c, cx0 - 70, yB, cx0 - 10 + wob, yB, C.teal, 5, 16); arrow(c, cx0 + 70, yB, cx0 + 10 + wob, yB, C.teal, 5, 16);
    }
    c.restore();
    tagPill(c, 'ضغط', 960, DTop - 74, { s: 28, bg: C.red, col: '#fff', a: stA, h: 52, w: 130 });
    tagPill(c, 'شد', 960, DTop + SL + GD + 72, { s: 28, bg: C.teal, col: '#fff', a: stA, h: 52, w: 130 });
    if (at(14, .4) > .02) tagPill(c, 'خرسانة بالأعلى · فولاذ بالأسفل', 960, 392, { s: 30, bg: C.ink, col: '#fff', a: stA * at(14, .4), h: 58, w: 460 });
  }
  // ---------- success/composite ----------
  const okA = at(19, .45);
  if (okA > .02) {
    badge(c, 820, 404, 34, true, okA);
    tagPill(c, 'مقطع مركّب حقيقي', 1010, 404, { s: 32, bg: '#FFFFFF', col: C.ink, bd: C.teal, a: okA * off(20, .3), h: 62, w: 350 });
  }
  tagPill(c, 'خلّينا نجرّب الشاحنة!', 1040, 404, { s: 32, bg: C.orange, col: '#fff', a: at(20, .35), h: 62, w: 350 });
};
