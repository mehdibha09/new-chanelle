import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eOut, eIO, rgba, mixHex, rr, fillRR, line, curveQ, ribbon, poly, txt, badge, card, bg, valley, truck, pylon, tagPill, glow,
} from "../../../engine/canvas/index.ts";
import { weight } from "./shared.ts";

/* Scene 9 — المثلثات / سر المثلثات */
export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const X0 = 260, X1 = 1660, yT = 330, yB = 690, CH = 50, iT = yT + CH, iB = yB - CH;
  const STEEL = '#5B6470', WEB = '#AEB6BF';
  const tp = (t: any) => smooth(clamp((L - t) / .14));
  const insetA = at(8, .4) * (1 - at(11, .35));
  const tilesA = at(16, .3) * (1 - at(17, .35));

  /* ============ camera (zoom out at beats 18–19) ============ */
  const zoom = 1 - 0.28 * eIO(seg(L, q(18), q(18) + 1.3));
  c.save();
  c.translate(960, 540); c.scale(zoom, zoom); c.translate(-960, -540);
  c.translate(0, 120);

  /* ---------- valley ---------- */
  const valA = at(11, .45) * (1 - at(18, .55));
  if (valA > .02) { c.save(); c.globalAlpha = valA; valley(c, 250, 1670, { rim: 690 }); c.restore(); }
  const valB = at(18, .55);
  if (valB > .02) { c.save(); c.globalAlpha = valB; valley(c, -580, 2500, { rim: 690 }); c.restore(); }
  const pedA = at(11, .45) * (1 - at(18, .5));
  if (pedA > .02) {
    c.save(); c.globalAlpha = pedA;
    for (const px of [X0, X1]) fillRR(c, px - 26, yB, 52, 72, 6, '#3A4350', C.ink, 4);
    c.restore();
  }
  const pierA = at(18, .5);
  if (pierA > .02) {
    c.save(); c.globalAlpha = pierA;
    for (const px of [X0, X1]) {
      fillRR(c, px - 30, yB, 60, 980, 8, '#BDB6A6', C.ink, 4);
      fillRR(c, px - 40, yB - 4, 80, 20, 6, '#8E8779', C.ink, 4);
    }
    c.restore();
    const rise = eIO(seg(L, q(19) + .45, q(19) + 1.55));
    if (rise > .01) {
      const py = lerp(1630, 706, rise);
      pylon(c, 960, 1630, py, 156, { col: '#3A4350', col2: '#55606D', lw: 4.5 });
    }
  }

  /* ---------- truss parameters ---------- */
  const shear = 92 * eIO(seg(L, q(5) + .12, q(5) + 1.15)) * (1 - .5 * at(6, .55) - .5 * at(7, .45));
  const m = 5 + eIO(seg(L, q(11) + .05, q(11) + .85)) + eIO(seg(L, q(15), q(15) + .65));
  const nPan = Math.ceil(m - 1e-6);
  const bd = (i: any) => X0 + (X1 - X0) * Math.min(1, i / m);
  const xt = (i: any) => bd(i) + shear, xb = (i: any) => bd(i);
  const webA = 1 - at(2, .75);
  const diagP = at(6, .7) * .62 + at(7, .5) * .38;
  const tA = at(12, .45), cA = at(13, .45);
  const bz = at(14, .45) * (1 - at(15, .65));
  const fB = smooth(clamp((L - q(15) - .85) / .45));
  const fC = smooth(clamp((L - q(15) - 1.75) / .45));
  const dimT = clamp(1 - .76 * insetA - .7 * tilesA, .16, 1);

  c.save();
  /* ============ truss ============ */
  // diagonals
  for (let i = 0; i < nPan; i++) {
    const da = i < 5 ? eOut(clamp(diagP * 5.2 - i)) : at(11, .6);
    if (da <= .01) continue;
    const even = i % 2 === 0;
    const x1 = even ? xb(i) : xt(i), y1 = even ? iB : iT;
    const x2 = even ? xt(i + 1) : xb(i + 1), y2 = even ? iT : iB;
    const col = even ? mixHex('#7C8794', C.teal, tA) : mixHex('#7C8794', C.red, cA);
    c.save(); c.globalAlpha = dimT * da;
    if (i === 3 && bz > .05) {
      // buckled long compression member
      const wg = 38 * bz * (1 + .16 * Math.sin(L * 9));
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      const nx = -dy / len, ny = dx / len;
      const cx = mx - nx * 2 * wg, cy = my - ny * 2 * wg;
      glow(c, cx, cy, 130, C.red, .38);
      line(c, x1, y1, x2, y2, rgba(C.red, .35), 3, [9, 8]);
      curveQ(c, x1, y1, cx, cy, x2, y2, C.ink, 22, 'round');
      curveQ(c, x1, y1, cx, cy, x2, y2, C.red, 14, 'round');
      curveQ(c, x1, y1, cx, cy, x2, y2, 'rgba(255,255,255,.25)', 3, 'round');
    } else if (i === 3 && fB > .01) {
      // stronger boxed section
      line(c, x1, y1, x2, y2, C.ink, 30);
      line(c, x1, y1, x2, y2, mixHex('#5B6470', '#3A4350', fB), 21);
      line(c, x1, y1, x2, y2, 'rgba(255,255,255,.22)', 4);
      const mang = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
      for (const [qx, qy] of [[x1, y1], [x2, y2]]) { c.save(); c.translate(qx, qy); c.rotate(mang); fillRR(c, -22, -7, 44, 14, 4, '#20242A', C.ink, 3); c.restore(); }
    } else {
      line(c, x1, y1, x2, y2, C.ink, 18);
      line(c, x1, y1, x2, y2, col, 10);
    }
    c.restore();
  }
  // verticals
  for (let i = 0; i <= nPan; i++) {
    line(c, xt(i), iT, xb(i), iB, C.ink, 17);
    line(c, xt(i), iT, xb(i), iB, '#7C8794', 9);
  }
  // solid web (beats 0–2)
  if (webA > .02) {
    c.save(); c.globalAlpha = dimT * webA;
    rr(c, X0, iT, X1 - X0, iB - iT, 0); c.fillStyle = WEB; c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    c.restore();
  }
  // chords + a light 3/4 top surface so the truss reads as a real bridge
  c.save(); c.globalAlpha = dimT;
  const TDX = 30, TDY = -20;
  poly(c, [[X0 + shear, yT], [X1 + shear, yT], [X1 + shear + TDX, yT + TDY], [X0 + shear + TDX, yT + TDY]], '#89939F', C.ink, 4);
  poly(c, [[X1 + shear, yT], [X1 + shear, yT + CH], [X1 + shear + TDX, yT + CH + TDY], [X1 + shear + TDX, yT + TDY]], '#4A525D', C.ink, 4);
  line(c, X0 + shear + 26, yT - 10, X1 + shear - 22, yT - 10, 'rgba(255,255,255,.62)', 3, [24, 18]);
  line(c, X0 + shear + 26, yT - 4, X1 + shear - 22, yT - 4, 'rgba(32,36,42,.18)', 2);
  poly(c, [[X0, yB], [X1, yB], [X1 + TDX, yB + 12], [X0 + TDX, yB + 12]], '#4A525D', C.ink, 4);
  ribbon(c, X0 + shear, X1 + shear, () => yT, () => iT, STEEL, C.ink, 4.5, 30);
  ribbon(c, X0, X1, () => iB, () => yB, STEEL, C.ink, 4.5, 30);
  line(c, X0 + shear + 10, yT + 6, X1 + shear - 10, yT + 6, 'rgba(255,255,255,.22)', 3);
  c.restore();

  // flange highlight (beat 1)
  const hlA = at(1, .45) * off(2, .35);
  if (hlA > .02) {
    c.save(); c.globalAlpha = dimT * hlA; c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([16, 10]);
    rr(c, X0 - 8, yT - 8, X1 - X0 + 16, CH + 16, 12); c.stroke();
    rr(c, X0 - 8, yB - CH - 8, X1 - X0 + 16, CH + 16, 12); c.stroke();
    c.restore();
  }
  // rectangle outlines (beat 3)
  const rA = win(3, 4, .35);
  if (rA > .02) {
    c.save(); c.globalAlpha = dimT * rA; c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([15, 10]);
    for (let i = 0; i < nPan; i++) { rr(c, bd(i) + 8, iT + 5, bd(i + 1) - bd(i) - 16, iB - iT - 10, 12); c.stroke(); }
    c.restore();
  }
  // joints
  const jA = at(3, .45);
  if (jA > .02) {
    c.save(); c.globalAlpha = dimT * jA;
    for (let i = 0; i <= nPan; i++) for (const [jx, jy] of [[xt(i), iT], [xb(i), iB]]) {
      fillRR(c, jx - 18, jy - 18, 36, 36, 9, '#3A4350', C.ink, 3);
      fillRR(c, jx - 11, jy - 11, 22, 22, 11, '#FFFFFF', C.ink, 3.5);
    }
    c.restore();
  }
  // lateral braces (fix C)
  if (fC > .02) {
    c.save(); c.globalAlpha = dimT * fC;
    line(c, xt(1), yT - 26, xt(nPan - 1), yT - 26, rgba(C.teal, .8), 4, [10, 8]);
    for (let i = 1; i < nPan; i++) {
      const x = xt(i), y = yT - 26;
      line(c, x - 11, y - 11, x + 11, y + 11, C.teal, 5); line(c, x - 11, y + 11, x + 11, y - 11, C.teal, 5);
      line(c, x, y + 10, x, y + 4, rgba(C.teal, .8), 3);
    }
    c.restore();
  }
  // truck (beat 11)
  if (L >= q(11) - .05 && L < q(12) + 1.15) {
    const tx = lerp(408, 1520, eIO(seg(L, q(11) + .05, q(12) + 1.0)));
    c.save(); c.globalAlpha = dimT;
    truck(c, tx, yT, 0.56, { spin: tx / 24 });
    c.restore();
  }
  c.restore(); // end truss alpha group
  const netA = win(11, 14, .4);
  if (netA > .02) {
    c.save(); c.globalAlpha = netA;
    line(c, 1570, 278, 1622, 302, rgba(C.teal, .7), 3, [10, 8]);
    c.restore();
    tagPill(c, 'الجسر الشبكي', 1702, 252, { s: 32, bg: C.teal, col: '#fff', a: netA, bd: 'rgba(255,255,255,.55)' });
  }
  const riseG = eIO(seg(L, q(19) + .45, q(19) + 1.55));
  const midA = smooth(seg(L, q(19), q(19) + .45)) * (1 - riseG);
  if (midA > .01) {
    c.save(); c.globalAlpha = midA;
    fillRR(c, 928, yB + 8, 64, 460, 9, 'rgba(67,76,88,.16)', C.ink, 4);
    line(c, 960, yB + 12, 960, 1100, rgba(C.orange, .75), 5, [18, 14]);
    for (let yy = yB + 60; yy < 980; yy += 70) line(c, 944, yy, 976, yy, rgba(C.ink, .28), 3);
    c.restore();
    line(c, 1004, 770, 1078, 770, rgba(C.ink, .35), 3, [8, 6]);
    tagPill(c, 'دعامة في المنتصف؟', 1244, 770, { s: 32, bg: C.orange, col: '#fff', a: midA });
  }
  c.restore(); // end camera
  /* ============ UI: weight card ============ */
  const wA = at(2, .45) * (1 - at(18, .4));
  if (wA > .02) {
    let wv = lerp(0.86, 0.34, eIO(seg(L, q(2) + .3, q(3) + .3)));
    wv = lerp(wv, 0.24, at(17, .5));
    const popW = 1 + 0.14 * Math.sin(Math.PI * clamp((L - q(4) - .5) / .35));
    c.save(); c.globalAlpha = wA; c.translate(1675, 151); c.scale(popW, popW); c.translate(-1675, -151);
    card(c, 1500, 96, 350, 110, { r: 24 });
    txt(c, 'وزن الجسر', 1826, 124, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 1524, 152, 302, 26, 13, 'rgba(32,36,42,.10)');
    fillRR(c, 1524 + 302 * (1 - wv), 152, 302 * wv, 26, 13, mixHex(C.red, C.teal, clamp((0.86 - wv) / 0.5)));
    c.restore();
  }

  /* ============ UI: beat chips ============ */
  const chip = (text: any, x: any, y: any, a: any, bg: any, col: any = '#fff', s: any = 30) => { if (a > .01) tagPill(c, text, x, y, { s, bg, col, a, h: s * 1.95 }); };
  chip('عارضة فولاذية عميقة', 960, 170, tp(q(0)) * (1 - tp(q(1))), C.ink, '#fff', 30);
  chip('نحتفظ بالأعلى والأسفل', 960, 170, tp(q(1)) * (1 - tp(q(2))), C.orange, '#fff', 30);
  chip('نستبدل الجدار بقضبان', 960, 170, tp(q(2)) * (1 - tp(q(3))), C.ink, '#fff', 30);
  chip('مجموعة مستطيلات', 960, 170, tp(q(3)) * (1 - tp(q(4))), C.orange, '#fff', 34);
  chip('أخف بكثير!', 960, 170, tp(q(4)) * (1 - tp(q(5))), C.teal, '#fff', 38);
  chip('وصلات مفصلية', 960, 170, tp(q(5)) * (1 - tp(q(5) + .95)), C.ink, '#fff', 30);
  chip('تميل وتتغيّر أشكالها!', 960, 170, tp(q(5) + 1.0) * (1 - tp(q(6))), C.red, '#fff', 32);
  chip('نضيف قضباناً مائلة', 960, 170, tp(q(6)) * (1 - tp(q(7))), C.orange, '#fff', 32);
  chip('صار مثلثين!', 960, 170, tp(q(7)) * (1 - tp(q(8))), C.teal, '#fff', 34);
  chip('بعض القضبان تشد', 470, 170, tp(q(12)) * (1 - tp(q(14))), C.teal, '#fff', 30);
  chip('وبعضها تضغط', 1320, 170, tp(q(13)) * (1 - tp(q(14))), C.red, '#fff', 30);
  chip('خطر الانبعاج!', 960, 170, tp(q(14)) * (1 - tp(q(15))), C.red, '#fff', 38);
  const fixes: Array<[string, number, number]> = [['أطوال أقصر', 1220, 0], ['مقطع أقوى', 960, .85], ['روابط جانبية', 700, 1.75]];
  fixes.forEach(([lb, fx, dt]) => chip(lb, fx, 170, tp(q(15) + dt) * (1 - tp(q(16))), C.teal, '#fff', 27));
  chip('أخف وأكثر كفاءة', 960, 170, tp(q(17)) * (1 - tp(q(18))), C.teal, '#fff', 36);
  chip('الوادي بعده طويل!', 960, 150, tp(q(18)) * (1 - tp(q(19))), C.ink, '#fff', 36);
  chip('ليش ما نحط دعامة بالنص؟', 960, 150, tp(q(19)), C.orange, '#fff', 36);
  const removedA = at(2, .4) * off(4, .45);
  if (removedA > .02) txt(c, 'اختفى الجدار ← وزن أقل', 960, 238, 27, C.muted, { w: 800, a: removedA });

  /* ============ UI: applications blueprint (beat 16) ============ */
  if (tilesA > .02) {
    const bx = 300, by = 232, bw = 1320, bh = 506;
    c.save(); c.globalAlpha = tilesA;
    card(c, bx, by, bw, bh, { r: 34, fill: 'rgba(247,250,252,.98)', bd: rgba(C.ink, .1) });
    c.save(); rr(c, bx + 4, by + 4, bw - 8, bh - 8, 30); c.clip();
    c.strokeStyle = 'rgba(37,137,173,.13)'; c.lineWidth = 2;
    for (let gx = bx; gx <= bx + bw; gx += 40) { c.beginPath(); c.moveTo(gx, by); c.lineTo(gx, by + bh); c.stroke(); }
    for (let gy = by; gy <= by + bh; gy += 40) { c.beginPath(); c.moveTo(bx, gy); c.lineTo(bx + bw, gy); c.stroke(); }
    c.restore();
    tagPill(c, 'أين نجد المثلثات؟', 960, by + 2, { s: 30, bg: C.ink, col: '#fff', h: 56 });
    c.save(); c.strokeStyle = rgba(C.ink, .14); c.lineWidth = 3; c.setLineDash([10, 10]);
    for (const dx of [642.5, 957.5, 1272.5]) { c.beginPath(); c.moveTo(dx, by + 54); c.lineTo(dx, by + bh - 26); c.stroke(); }
    c.restore();
    const cells: Array<[string, number]> = [['جسر', 485], ['رافعة', 800], ['برج كهرباء', 1115], ['طائرة', 1430]];
    const cellsY = 498;
    cells.forEach(([lb, cx], k: any) => {
      const a = eOut(clamp((L - q(16) - .1 - k * .22) / .35));
      if (a <= .01) return;
      c.save(); c.globalAlpha = tilesA * a; c.translate(cx, cellsY); c.scale(.94 + .06 * a, .94 + .06 * a); c.translate(-cx, -cellsY);
      if (k === 0) {
        // truss bridge elevation
        line(c, cx - 118, 470, cx + 118, 470, C.ink, 10);
        line(c, cx - 110, 408, cx + 110, 408, C.ink, 6);
        for (let i = 0; i <= 4; i++) { const x = cx - 110 + i * 55; line(c, x, 408, x, 470, rgba(C.ink, .7), 4); }
        for (let i = 0; i < 4; i++) { const x0 = cx - 110 + i * 55, x1 = x0 + 55; line(c, i % 2 ? x0 : x1, 470, i % 2 ? x1 : x0, 408, i % 2 ? C.red : C.teal, 6); }
        fillRR(c, cx - 112, 474, 26, 86, 4, '#B9B2A3', C.ink, 3.5);
        fillRR(c, cx + 86, 474, 26, 86, 4, '#B9B2A3', C.ink, 3.5);
        c.save(); c.strokeStyle = '#6FAFC6'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx - 118, 584); for (let i = 0; i <= 12; i++) c.lineTo(cx - 118 + i * 20, 584 + Math.sin(i * 1.1) * 5); c.stroke(); c.restore();
      } else if (k === 1) {
        // tower crane
        const mx = cx - 46;
        line(c, mx - 14, 604, mx - 14, 356, C.ink, 6); line(c, mx + 14, 604, mx + 14, 356, C.ink, 6);
        for (let i = 0; i < 6; i++) { const y0 = 356 + i * 42; line(c, mx - 14, y0, mx + 14, y0 + 42, i % 2 ? C.teal : C.red, 5); line(c, mx + 14, y0, mx - 14, y0 + 42, i % 2 ? C.red : C.teal, 5); }
        fillRR(c, mx - 26, 604, 52, 18, 4, '#B9B2A3', C.ink, 3.5);
        line(c, cx - 118, 352, cx + 104, 352, C.ink, 6); line(c, cx - 118, 378, cx + 104, 378, C.ink, 6);
        for (let i = 0; i < 7; i++) { const x0 = cx - 118 + i * 32; line(c, x0, 378, x0 + 32, 352, i % 2 ? C.teal : C.red, 4.5); line(c, x0 + 32, 378, x0, 352, i % 2 ? C.red : C.teal, 4.5); }
        fillRR(c, cx - 126, 380, 34, 28, 4, C.orange, C.ink, 4);
        line(c, mx, 352, cx - 118, 352, rgba(C.ink, .6), 4);
        line(c, cx + 78, 378, cx + 78, 486, C.ink, 4);
        fillRR(c, cx + 62, 486, 32, 24, 4, '#5E6876', C.ink, 4);
      } else if (k === 2) {
        // transmission tower
        const lx = cx - 56, rx = cx + 56, tx = 16;
        line(c, lx, 612, cx - tx, 336, C.ink, 7); line(c, rx, 612, cx + tx, 336, C.ink, 7);
        const yy = [400, 446, 492, 540];
        for (let i = 0; i < 3; i++) {
          const w0 = lerp(24, 96, (i + 1) / 3) / 2, w1 = lerp(24, 96, i / 3) / 2;
          const y0 = yy[i], y1 = yy[i + 1];
          line(c, cx - w0, y0, cx + w1, y1, i % 2 ? C.teal : C.red, 5); line(c, cx + w0, y0, cx - w1, y1, i % 2 ? C.red : C.teal, 5);
          line(c, cx - w1, y1, cx + w1, y1, rgba(C.ink, .7), 4);
        }
        for (const [ay, aw] of [[400, 78], [446, 102], [492, 68]]) {
          line(c, cx - aw, ay, cx + aw, ay, C.ink, 5);
          for (const sx of [-aw, aw]) { line(c, sx + cx, ay, sx + cx, ay + 26, rgba(C.ink, .65), 3.5); fillRR(c, cx + sx - 5, ay + 26, 10, 12, 5, C.teal, C.ink, 2.5); }
        }
        fillRR(c, lx - 12, 610, 30, 14, 3, '#B9B2A3', C.ink, 3.5); fillRR(c, rx - 18, 610, 30, 14, 3, '#B9B2A3', C.ink, 3.5);
      } else {
        // airplane top view with triangular wing spars
        poly(c, [[cx - 13, 590], [cx - 17, 430], [cx - 13, 352], [cx, 336], [cx + 13, 352], [cx + 17, 430], [cx + 13, 590]], '#E7EBEF', C.ink, 5);
        poly(c, [[cx - 15, 446], [cx - 122, 498], [cx - 122, 516], [cx - 15, 500]], '#D5DCE3', C.ink, 5);
        poly(c, [[cx + 15, 446], [cx + 122, 498], [cx + 122, 516], [cx + 15, 500]], '#D5DCE3', C.ink, 5);
        line(c, cx - 16, 452, cx - 118, 507, C.teal, 5); line(c, cx + 16, 452, cx + 118, 507, C.teal, 5);
        line(c, cx - 118, 507, cx - 16, 500, C.red, 5); line(c, cx + 118, 507, cx + 16, 500, C.red, 5);
        poly(c, [[cx - 12, 560], [cx - 56, 588], [cx - 56, 598], [cx - 12, 584]], '#D5DCE3', C.ink, 4.5);
        poly(c, [[cx + 12, 560], [cx + 56, 588], [cx + 56, 598], [cx + 12, 584]], '#D5DCE3', C.ink, 4.5);
        line(c, cx, 356, cx, 428, rgba(C.ink, .35), 3);
        c.save(); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(cx, 372, 12, .2, Math.PI - .2); c.stroke(); c.restore();
      }
      c.restore();
      txt(c, lb, cx, by + bh - 44, 30, C.ink, { w: 800, a: tilesA * a });
    });
    c.restore();
  }

  /* ============ UI: inset triangle rigidity demo (beats 8–10) ============ */
  if (insetA > .02) {
    c.save(); c.globalAlpha = insetA;
    card(c, 520, 176, 880, 504, { r: 34, fill: 'rgba(255,255,255,.97)', bd: rgba(C.ink, .08) });
    const Bp = [724, 588], Cp = [1196, 588], Ap = [960, 318];
    const rB = Math.hypot(Ap[0] - Bp[0], Ap[1] - Bp[1]);
    const rC = Math.hypot(Ap[0] - Cp[0], Ap[1] - Cp[1]);
    const aB = Math.atan2(Ap[1] - Bp[1], Ap[0] - Bp[0]);
    const aC = Math.atan2(Ap[1] - Cp[1], Ap[0] - Cp[0]);
    c.save(); c.strokeStyle = rgba(C.orange, .8); c.lineWidth = 4; c.setLineDash([12, 10]);
    c.beginPath(); c.arc(Bp[0], Bp[1], rB, aB - .34, aB + .34); c.stroke();
    c.beginPath(); c.arc(Cp[0], Cp[1], rC, aC - .34, aC + .34); c.stroke();
    c.restore();
    // ghost attempt
    const tryA = at(8, .35) * (1 - at(9, .35));
    const phi = 0.115 * Math.sin((L - q(8)) * 3.3) * tryA;
    const A2 = [Bp[0] + rB * Math.cos(aB + phi), Bp[1] + rB * Math.sin(aB + phi)];
    const d2 = Math.hypot(A2[0] - Cp[0], A2[1] - Cp[1]);
    if (tryA > .02) {
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, Bp[0], Bp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      line(c, Cp[0], Cp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      glow(c, A2[0], A2[1], 38, C.orange, .6);
      fillRR(c, A2[0] - 12, A2[1] - 12, 24, 24, 12, C.orange, C.ink, 3.5);
      c.restore();
    }
    // fixed bars
    const bar = (P: any, Q: any) => { line(c, P[0], P[1], Q[0], Q[1], C.ink, 22); line(c, P[0], P[1], Q[0], Q[1], '#6C7683', 13); line(c, P[0], P[1], Q[0], Q[1], 'rgba(255,255,255,.2)', 3); };
    bar(Bp, Cp); bar(Bp, Ap); bar(Cp, Ap);
    if (tryA > .02 && Math.abs(d2 - rC) > 14) {
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, 1258, 470, A2[0] + 10, A2[1] + 8, rgba(C.red, .55), 3, [8, 7]);
      tagPill(c, d2 > rC ? 'الضلع يطول!' : 'الضلع يقصر!', 1290, 470, { s: 26, bg: C.red, col: '#fff', h: 50, w: 190 });
      c.restore();
    }
    const lockA = at(9, .35);
    if (lockA > .02) glow(c, Ap[0], Ap[1], 80, C.teal, .42 * lockA);
    for (const P of [Bp, Cp, Ap]) fillRR(c, P[0] - 14, P[1] - 14, 28, 28, 14, '#FFFFFF', C.ink, 4);
    // status texts
    const t8 = win(8, 9, .35);
    if (t8 > .02) txt(c, 'حاول تغيّر الشكل... بدون تطويل أو تقصير الأضلاع', 960, 644, 25, C.muted, { w: 700, a: t8 });
    const nA = at(9, .3) * (1 - at(10, .3));
    if (nA > .02) { c.save(); c.globalAlpha = insetA * nA; txt(c, 'ما تگدر!', 960, 232, 60, C.red, { w: 800 }); c.restore(); }
    const okA = at(10, .35);
    if (okA > .02) {
      c.save(); c.globalAlpha = insetA * okA;
      badge(c, 852, 236, 27, true, 1);
      tagPill(c, 'مستقر!', 986, 236, { s: 36, bg: C.teal, col: '#fff', h: 66, r: 33 });
      txt(c, 'المثلث أساس كل الهياكل', 960, 644, 28, '#0F766E', { w: 800 });
      c.restore();
    }
    c.restore();
  }
};
