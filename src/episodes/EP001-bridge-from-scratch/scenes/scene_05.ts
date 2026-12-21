import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eOut, eIO, pulse, rgba, rr, fillRR, line, curveQ, arrow, ribbon, poly, txt, label, badge, card, bg, truck, tagPill, glow,
} from "../../../engine/canvas/index.ts";

export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const bx0 = 96, bx1 = 1010, bTop = 360, bBot = 728, tf = 44;
  // ---------- left: 3/4 view of the plate girder ----------
  const leftA = 1 - at(15, .9); // (no beat 15; stays 1)
  const wv = at(0, .5) * (1 - at(6, .8));
  // axonometric depth so the beam reads as a deep plate, not a flat strip
  const ddx = 58, ddy = -38;
  poly(c, [[bx0, bTop], [bx0 + ddx, bTop + ddy], [bx1 + ddx, bTop + ddy], [bx1, bTop]], '#4A5360', C.ink, 4);
  poly(c, [[bx1, bTop], [bx1 + ddx, bTop + ddy], [bx1 + ddx, bBot + ddy], [bx1, bBot]], '#303842', C.ink, 4);
  line(c, bx0 + 12, bTop + ddy + 9, bx1 + ddx - 12, bTop + ddy + 9, 'rgba(255,255,255,.18)', 3);
  ribbon(c, bx0, bx1, () => bTop, () => bBot, '#AEB6BF', C.ink, 4.5);
  ribbon(c, bx0, bx1, () => bTop, () => bTop + tf, '#5B6470', C.ink, 4);
  ribbon(c, bx0, bx1, () => bBot - tf, () => bBot, '#5B6470', C.ink, 4);
  c.save(); c.globalAlpha = .45;
  for (let x = bx0 + 70; x < bx1; x += 86) line(c, x, bTop + tf + 14, x, bBot - tf - 14, 'rgba(255,255,255,.4)', 2.5);
  c.restore();
  // tall thin web outline pulse
  c.save(); c.globalAlpha = wv * .9;
  c.strokeStyle = C.orange; c.lineWidth = 4; c.setLineDash([12, 10]); c.strokeRect(bx0 + 26, bTop + tf + 10, bx1 - bx0 - 52, bBot - bTop - 2 * tf - 20); c.restore();
  tagPill(c, 'جدار طويل ورفيع', 553, 246, { s: 28, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: wv * off(2, .3) });
  // shear arrows near supports (beat 1)
  const shA = at(1, .5) * off(3, .4);
  if (shA > .02) {
    c.save(); c.globalAlpha = shA;
    for (const xx of [210, 900]) {
      const fl = 0.5 + 0.5 * Math.sin(L * 5 + xx);
      arrow(c, xx - 22, bBot - tf - 20 - 26 * fl, xx - 22, bTop + tf + 20, C.orange, 5, 16);
      arrow(c, xx + 22, bTop + tf + 20 + 26 * (1 - fl), xx + 22, bBot - tf - 20, C.red, 5, 16);
    }
    c.restore();
    tagPill(c, 'قوى القص', 1480, 250, { s: 28, bg: C.orange, col: '#fff', a: shA });
  }
  // web buckling wave (beat 2, calms as stiffeners arrive)
  const bk = at(2, .45) * (1 - at(6, 1.1));
  if (bk > .02) {
    c.save(); c.globalAlpha = bk;
    const osc = Math.sin(L * 8) * (0.75 + 0.25 * Math.sin(L * 2.3));
    for (let k = 0; k < 4; k++) {
      const cx0 = 470 + k * 44;
      c.strokeStyle = k % 2 ? C.red : '#B35F00'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      for (let j = 0; j <= 14; j++) { const yy = lerp(bTop + tf + 16, bBot - tf - 16, j / 14); const xx = cx0 + Math.sin(j * .8 + L * 7) * 28 * osc; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
      c.stroke();
    }
    c.restore();
    c.save(); c.globalAlpha = bk; curveQ(c, 690, 548, 640, 520, 610, 440, C.red, 4, [9, 8]); c.restore();
    c.save(); c.globalAlpha = bk; line(c, 700, 760, 690, 690, C.red, 3.5, [9, 8]); arrow(c, 700, 768, 690, 700, C.red, 4, 12); c.restore();
    tagPill(c, 'انبعاج!', 700, 790, { s: 40, bg: C.red, col: '#fff', a: bk, h: 72, w: 190 });
  }
  // truck small on top (left panel)
  truck(c, 315, bTop, 0.5, { spin: L * 0.4 });

  // ---------- top view: the thin web bows sideways (beats 0–3) ----------
  const tvA = at(0, .45) * (1 - at(3, .45));
  if (tvA > .02) {
    c.save(); c.globalAlpha = tvA;
    card(c, 740, 16, 610, 300, { r: 28, fill: 'rgba(255,255,255,.95)' });
    txt(c, 'منظر من فوق', 1316, 56, 23, C.ink, { align: 'right', w: 800 });
    txt(c, 'الغطاء العلوي شفاف', 1316, 82, 18, C.muted, { align: 'right', w: 700 });
    // deck outline (transparent top flange)
    fillRR(c, 770, 108, 536, 150, 12, 'rgba(198,194,183,.22)', null);
    c.save(); c.strokeStyle = 'rgba(32,36,42,.35)'; c.lineWidth = 3; c.setLineDash([12, 9]);
    rr(c, 770, 108, 536, 150, 12); c.stroke(); c.restore();
    // supports
    fillRR(c, 762, 118, 22, 130, 5, '#20242A');
    fillRR(c, 1292, 118, 22, 130, 5, '#20242A');
    // straight ghost + bowed web
    const wx0 = 788, wx1 = 1288, wy = 183;
    line(c, wx0, wy, wx1, wy, 'rgba(32,36,42,.25)', 3, [10, 8]);
    const bow = 52 * eIO(seg(L, q(2), q(2) + .9)) * (0.85 + 0.15 * Math.sin(L * 5));
    const webPath = () => {
      c.beginPath();
      for (let i = 0; i <= 30; i++) {
        const u = i / 30, x = lerp(wx0, wx1, u), y = wy + bow * Math.sin(Math.PI * u);
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
    };
    webPath(); c.strokeStyle = C.ink; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    webPath(); c.strokeStyle = '#AEB6BF'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    // truck marker on the deck
    fillRR(c, 820, 130, 74, 28, 7, C.orange, C.ink, 3.5);
    fillRR(c, 826, 122, 28, 14, 4, '#FFF3C4', C.ink, 2.5);
    c.fillStyle = C.ink; c.beginPath(); c.arc(838, 160, 6, 0, 7); c.arc(876, 160, 6, 0, 7); c.fill();
    // labels
    const bowA = at(2, .45);
    if (bowA > .02) {
      arrow(c, 1038, wy + bow + 34, 1038, wy + bow + 2, C.orange, 5, 14);
      tagPill(c, 'الجدار يخرج عن مستواه', 1038, 288, { s: 24, bg: C.red, col: '#fff', a: bowA, h: 48 });
    } else {
      tagPill(c, 'الجدار بين الجناحين', 1038, 288, { s: 24, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .18), h: 48 });
    }
    c.restore();
  }

  // ---------- right panel: soda can (beats 3–8) ----------
  const canA = at(3, .45) * off(9, .5);
  if (canA > .02) {
    const cx = 1500, baseY = 700, cw = 150, ch = 250, cy = baseY - ch / 2;
    const crush = eOut(seg(L, q(3) + 0.7, q(3) + 1.25));
    c.save(); c.globalAlpha = canA;
    // floor shadow
    c.fillStyle = 'rgba(32,36,42,.13)'; c.beginPath(); c.ellipse(cx, baseY + 10, 95, 12, 0, 0, 7); c.fill();
    // can body path with waist
    const waist = crush * 0.52, wob = crush * 0.06 * Math.sin(L * 7);
    const hw = (yy: any) => (cw / 2) * (1 - waist * Math.exp(-Math.pow((yy - cy) / 62, 2)));
    const xs = lerp(-ch / 2, ch / 2, 1); void xs;
    c.beginPath();
    for (let j = 0; j <= 20; j++) { const yy = lerp(cy - ch / 2, cy + ch / 2, j / 20); const xx = cx - hw(yy) - wob * Math.exp(-Math.pow((yy - cy) / 60, 2)); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
    for (let j = 20; j >= 0; j--) { const yy = lerp(cy - ch / 2, cy + ch / 2, j / 20); const xx = cx + hw(yy) + wob * Math.exp(-Math.pow((yy - cy) / 60, 2)); c.lineTo(xx, yy); }
    c.closePath();
    const cg = c.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0);
    cg.addColorStop(0, '#B9C2CC'); cg.addColorStop(.3, '#F2F5F8'); cg.addColorStop(.65, '#C9D1DA'); cg.addColorStop(1, '#8E99A5');
    c.fillStyle = cg; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4.5; c.lineJoin = 'round'; c.stroke();
    // orange label band
    c.save(); c.clip(); c.fillStyle = rgba(C.orange, .85); c.fillRect(cx - cw, cy - 18, cw * 2, 58);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx, cy + 11, 24, 0, 7); c.fill(); c.restore();
    // lid
    c.fillStyle = '#C7D0D9'; c.beginPath(); c.ellipse(cx, cy - ch / 2, hw(cy - ch / 2), 16, 0, 0, 7); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    if (crush > .05) {
      c.save(); c.globalAlpha = crush;
      c.strokeStyle = C.red; c.lineWidth = 4; c.lineCap = 'round';
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) {
        c.beginPath(); c.moveTo(cx + sx * (cw * .36), cy - 34 + k * 30); c.lineTo(cx + sx * (cw * .16), cy - 14 + k * 22); c.lineTo(cx + sx * (cw * .3), cy + 6 + k * 16); c.stroke();
      }
      c.restore();
    }
    // pressing arrows
    const pr = at(3, .4) * off(4, .3);
    if (pr > .02) {
      c.save(); c.globalAlpha = pr;
      arrow(c, cx, cy - ch / 2 - 84, cx, cy - ch / 2 - 18, C.red, 6, 20);
      arrow(c, cx - cw / 2 - 74, cy, cx - cw / 2 - 14, cy, C.red, 5, 18);
      arrow(c, cx + cw / 2 + 74, cy, cx + cw / 2 + 14, cy, C.red, 5, 18);
      c.restore();
    }
    c.restore();
    tagPill(c, 'علبة فارغة', 1500, 742, { s: 24, bg: '#FFFFFF', col: C.muted, a: canA });
    tagPill(c, crush > .5 ? 'نفس المعدن... شكل غير مستقر!' : 'اضغط من الأعلى', 1500, 300, { s: 26, bg: crush > .5 ? C.red : C.ink, col: '#fff', a: canA * at(3, .4) * off(6, .45) });
  }
  // stiffener plates on beam (beat 6–9)
  const nSt = 9, stP = at(6, 1.5);
  for (let k = 0; k < nSt; k++) {
    const pk = smooth(clamp(stP * nSt - k));
    if (pk <= 0) continue;
    const px = 236 + k * 78;
    const a = pk * (1 - at(10, .8));
    c.save(); c.globalAlpha = a;
    fillRR(c, px - 10, bTop + tf - 2, 20, bBot - bTop - 2 * tf + 4 + 2 * (1 - pk), 4, '#3A4350', C.ink, 3.5);
    if (pk < 1) { c.globalAlpha = 1 - pk; glow(c, px, bBot - 120, 46, C.orange, .5); }
    c.restore();
  }
  const stLbl = at(7, .4) * off(10, .4);
  if (stLbl > .02) {
    tagPill(c, 'صفائح التقوية', 820, 246, { s: 28, bg: '#FFFFFF', col: C.ink, bd: C.teal, a: stLbl });
    c.save(); c.globalAlpha = stLbl; line(c, 872, 270, 892, 420, C.teal, 3); c.fillStyle = C.teal; c.beginPath(); c.arc(892, 420, 7, 0, 7); c.fill(); c.restore();
  }
  const okL = win(8, 9, .3);
  if (okL > .02) { badge(c, 430, 158, 34, true, okL); tagPill(c, 'جدار مستقر', 560, 158, { s: 30, bg: C.teal, col: '#fff', a: okL }); }

  // ---------- right panel: front cross-section of the road (beats 10–13) ----------
  const fa = at(10, .55);
  if (fa > .02) {
    const cx = 1440, SY = 524, halfW = 300, s = 0.62;
    const dx = 134 * eIO(seg(L, q(12), q(12) + .7));
    const rot = 0.10 * eOut(seg(L, q(12), q(12) + .65)) + 0.006 * Math.sin(L * 10) * at(12, .4);
    c.save(); c.globalAlpha = fa;
    // single girder + base
    ribbon(c, cx - 28, cx + 28, () => SY + 20, () => SY + 150, '#AEB6BF', C.ink, 4);
    fillRR(c, cx - 48, SY + 16, 96, 18, 4, '#5B6470', C.ink, 4);
    fillRR(c, cx - 48, SY + 140, 96, 20, 4, '#5B6470', C.ink, 4);
    fillRR(c, cx - 58, SY + 160, 116, 26, 5, '#20242A', C.ink, 4);
    tagPill(c, 'عارضة وحدة', 1236, SY + 92, { s: 24, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .2), h: 46 });
    line(c, 1318, SY + 92, cx - 34, SY + 92, 'rgba(32,36,42,.35)', 3, [8, 7]);
    // top captions
    tagPill(c, 'الشاحنة مو عجلة وحدة', cx, 206, { s: 30, bg: C.ink, col: '#fff', a: win(10, 11, .35), h: 58, w: 330 });
    tagPill(c, 'الحمل لازم يتوزّع', cx, 206, { s: 30, bg: C.orange, col: '#fff', a: at(11, .35) * off(12, .3), h: 58, w: 290 });
    // slab + truck (tilt together)
    c.save(); c.translate(cx, SY); c.rotate(rot);
    fillRR(c, -halfW, 0, halfW * 2, 22, 5, C.concrete, C.ink, 4.5);
    c.save(); c.globalAlpha = .5; for (let x = -halfW + 40; x < halfW; x += 52) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x + 14, 18); c.strokeStyle = 'rgba(32,36,42,.25)'; c.lineWidth = 2.5; c.stroke(); } c.restore();
    c.save(); c.translate(dx, 0);
    // wheel loads pressing into slab (beat 11+)
    const wl = at(11, .45);
    if (wl > .02) {
      c.save(); c.globalAlpha = wl;
      for (const wx of [-80 * s, 0, 80 * s]) arrow(c, wx, -34, wx, 20, C.orange, 5, 13);
      c.restore();
    }
    // truck front
    c.scale(s, s);
    for (const wx of [-80, 80]) { fillRR(c, wx - 24, -52, 48, 56, 12, '#20242A', C.ink, 4); fillRR(c, wx - 11, -36, 22, 26, 6, '#9AA3AD', null); }
    fillRR(c, -112, -70, 224, 28, 8, '#3A4350', C.ink, 4);
    fillRR(c, -104, -200, 208, 132, 18, C.orange, C.ink, 4.5);
    fillRR(c, -84, -186, 168, 54, 10, '#CDE9F0', C.ink, 3.5);
    fillRR(c, -94, -122, 26, 13, 4, '#FFF3C4', C.ink, 2.5);
    fillRR(c, 68, -122, 26, 13, 4, '#FFF3C4', C.ink, 2.5);
    fillRR(c, -46, -152, 92, 10, 4, 'rgba(32,36,42,.25)', null);
    c.restore();
    c.restore();
    // missing girder under the shifted wheel (beat 12+)
    const mA = at(12, .4);
    if (mA > .02) {
      const wx = cx + dx + 80 * s;
      c.save(); c.globalAlpha = mA * fa;
      c.fillStyle = 'rgba(239,68,68,.10)'; c.fillRect(wx - 28, SY + 34, 56, 118);
      c.strokeStyle = 'rgba(239,68,68,.55)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.strokeRect(wx - 28, SY + 34, 56, 118); c.setLineDash([]);
      c.restore();
      c.save(); c.globalAlpha = mA * fa;
      fillRR(c, wx - 46, SY + 50, 92, 92, 24, C.red, C.ink, 4);
      txt(c, '؟', wx, SY + 96, 62, '#fff', { w: 900, dir: 'rtl' });
      c.restore();
      tagPill(c, 'ماكو شي تحتها!', cx, 206, { s: 34, bg: C.red, col: '#fff', a: mA * fa, h: 62, w: 320 });
    }
    c.restore();
  }
};
