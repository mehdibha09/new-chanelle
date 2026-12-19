DRAW[3] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const x0 = 220, x1 = 1700, axisY = 566;
  const sag = lerp(0, 42, eOut(seg(L, q(0) + 0.3, q(0) + 1.5))) * (1 - 0.6 * smooth(seg(L, q(13), q(13) + 0.8)));
  const dep = 130 + 48 * eOut(seg(L, q(15), q(15) + 0.7)) + 44 * eOut(seg(L, q(16), q(16) + 0.7)) + 42 * eOut(seg(L, q(17), q(17) + 0.6));
  const tf = lerp(Math.min(56, dep * .44), Math.min(30, dep * .15), at(13, .8));
  const webB = at(9, .5);
  const curve = x => sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0));
  const topY = x => axisY - dep / 2 + curve(x), botY = x => axisY + dep / 2 + curve(x);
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
  const bandA = (x, yA, yB, col, a) => {
    const g = c.createLinearGradient(0, Math.min(yA, yB), 0, Math.max(yA, yB) + 1);
    g.addColorStop(0, rgba(col, a)); return g;
  };
  if (sT > 0.01) {
    c.save(); c.globalAlpha = sT;
    ribbon(c, x0 + 4, x1 - 4, x => topY(x) + 4, x => topY(x) + tf, 'rgba(239,68,68,.52)', null, 0, 40);
    ribbon(c, x0 + 4, x1 - 4, x => botY(x) - tf, x => botY(x) - 4, 'rgba(20,184,166,.50)', null, 0, 40);
    // flanges
    ribbon(c, x0, x1, x => topY(x), x => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, x => botY(x) - tf, x => botY(x), '#5B6470', C.ink, 4, 40);
    if (tf >= 30) {
      ribbon(c, x0 + 8, x1 - 8, x => topY(x) + 7, x => topY(x) + tf - 6, rgba(C.red, .8), null, 0, 40);
      ribbon(c, x0 + 8, x1 - 8, x => botY(x) - tf + 6, x => botY(x) - 7, rgba(C.teal, .85), null, 0, 40);
    }
    c.restore();
  } else if (webB > 0) {
    ribbon(c, x0, x1, x => topY(x), x => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, x => botY(x) - tf, x => botY(x), '#5B6470', C.ink, 4, 40);
  }
  // chunk relocations
  for (const [k, dir] of [[7, -1], [9, 1]]) {
    const p = seg(L, q(k), q(k) + 0.95), a = at(k, .2) * off(k + 1, .12);
    if (p <= 0 || p >= 1) continue;
    const e = eIO(p), w = lerp(900, x1 - x0, e);
    const cy = dir < 0 ? lerp(axisY, topY(960) + tf / 2, e) : lerp(axisY, botY(960) - tf / 2, e);
    const col = p < .82 ? C.orange : '#5B6470';
    fillRR(c, 960 - w / 2, cy - Math.max(tf / 2, 20), w, Math.max(tf, 40), 6, col, C.ink, 4);
    if (p < .82) { c.save(); c.globalAlpha = .8; c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 9]); c.strokeRect(960 - w / 2 + 8, cy - Math.max(tf / 2, 20) + 8, w - 16, Math.max(tf, 40) - 16); c.restore(); }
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
    ribbon(c, x0 + 26, x1 - 26, x => axisY + curve(x) - 22, x => axisY + curve(x) + 22, 'rgba(255,138,0,.17)', C.orange, 3, 36);
    c.restore();
    const iy = topY(470) - 46;
    tagPill(c, 'فولاذ شبه عاطل', 470, iy, { s: 25, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: midA });
    c.save(); c.globalAlpha = midA; line(c, 470, iy + 22, 470, axisY + curve(470) - 22, C.orange, 3); c.fillStyle = C.orange; c.beginPath(); c.arc(470, axisY + curve(470) - 22, 6, 0, 7); c.fill(); c.restore();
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
  // success pop
  const mub = win(10, 11, .3);
  if (mub > 0.02) {
    c.save(); c.globalAlpha = mub;
    for (let i = 0; i < 14; i++) { const a = i * .449 + L; const r1 = 150 + 30 * Math.sin(L * 5 + i), r2 = r1 + 36; line(c, 960 + Math.cos(a) * r1, 200 + Math.sin(a) * r1 * .6, 960 + Math.cos(a) * r2, 200 + Math.sin(a) * r2 * .6, i % 2 ? C.orange : C.teal, 5); }
    c.restore();
    tagPill(c, 'مبروك!', 960, 200, { s: 52, bg: C.orange, col: '#fff', a: mub, h: 92, w: 260 });
  }
  // I-Beam title
  const ibA = at(11, .4) * off(15, .35);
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
    tagPill(c, 'أوه... الجدار ينبعج!', 960, 236, { s: 38, bg: C.red, col: '#fff', a: bkA, h: 70, w: 420 });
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
