/* Scene 9 — المثلثات / سر المثلثات */
DRAW[8] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const X0 = 260, X1 = 1660, yT = 388, yB = 622, CH = 40, iT = yT + CH, iB = yB - CH;
  const STEEL = '#5B6470', WEB = '#AEB6BF';
  const tp = t => smooth(clamp((L - t) / .3));
  const insetA = at(8, .4) * (1 - at(11, .35));
  const tilesA = at(16, .3) * (1 - at(17, .35));

  /* ============ camera (zoom out at beats 18–19) ============ */
  const zoom = 1 - 0.38 * eIO(seg(L, q(18), q(18) + 1.3));
  c.save();
  c.translate(960, 540); c.scale(zoom, zoom); c.translate(-960, -540);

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
    for (const px of [X0, X1]) { fillRR(c, px - 24, yB, 48, 980, 8, '#434C58', C.ink, 4); fillRR(c, px - 36, yB - 4, 72, 18, 5, '#20242A'); }
    c.restore();
    const rise = eIO(seg(L, q(19) + .05, q(19) + .72));
    if (rise > .01) {
      const py = lerp(1630, 612, rise);
      pylon(c, 960, 1630, py, 156, { col: '#3A4350', col2: '#55606D', lw: 4.5 });
      fillRR(c, 960 - 58, py - 14, 116, 22, 6, '#20242A', C.ink, 4);
    }
  }

  /* ---------- truss parameters ---------- */
  const shear = 92 * eIO(seg(L, q(5) + .12, q(5) + 1.15)) * (1 - .5 * at(6, .55) - .5 * at(7, .45));
  const m = 5 + eIO(seg(L, q(11) + .05, q(11) + .85)) + eIO(seg(L, q(15), q(15) + .65));
  const nPan = Math.ceil(m - 1e-6);
  const bd = i => X0 + (X1 - X0) * Math.min(1, i / m);
  const xt = i => bd(i) + shear, xb = i => bd(i);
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
  // chords
  c.save(); c.globalAlpha = dimT;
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
    for (let i = 0; i <= nPan; i++) for (const [jx, jy] of [[xt(i), iT], [xb(i), iB]]) fillRR(c, jx - 11, jy - 11, 22, 22, 11, '#FFFFFF', C.ink, 3.5);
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
  c.restore(); // end camera
  /* ============ UI: weight card ============ */
  const wA = at(4, .45) * (1 - at(18, .4));
  if (wA > .02) {
    let wv = lerp(0.86, 0.34, eIO(seg(L, q(4), q(4) + .8)));
    wv = lerp(wv, 0.24, at(17, .5));
    const popW = 1 + 0.14 * Math.sin(Math.PI * clamp((L - q(4) - .5) / .35));
    c.save(); c.globalAlpha = wA; c.translate(264, 188); c.scale(popW, popW); c.translate(-264, -188);
    card(c, 84, 130, 360, 116, { r: 24 });
    txt(c, 'وزن الجسر', 420, 160, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 108, 188, 312, 26, 13, 'rgba(32,36,42,.10)');
    fillRR(c, 108 + 312 * (1 - wv), 188, 312 * wv, 26, 13, mixHex(C.red, C.teal, clamp((0.86 - wv) / 0.5)));
    c.restore();
  }

  /* ============ UI: beat chips ============ */
  const chip = (text, x, y, a, bg, col = '#fff', s = 30) => { if (a > .01) tagPill(c, text, x, y, { s, bg, col, a, h: s * 1.95 }); };
  chip('عارضة فولاذية عميقة', 960, 170, tp(q(0)) * (1 - tp(q(1))), C.ink, '#fff', 30);
  chip('نحتفظ بالأعلى والأسفل', 960, 170, tp(q(1)) * (1 - tp(q(2))), C.orange, '#fff', 30);
  chip('نستبدل الجدار بقضبان', 960, 170, tp(q(2)) * (1 - tp(q(3))), C.ink, '#fff', 30);
  chip('مجموعة مستطيلات', 960, 170, tp(q(3)) * (1 - tp(q(4))), C.orange, '#fff', 34);
  chip('أخف بكثير!', 960, 170, tp(q(4)) * (1 - tp(q(5))), C.teal, '#fff', 38);
  chip('وصلات مفصلية', 960, 170, tp(q(5)) * (1 - tp(q(5) + .95)), C.ink, '#fff', 30);
  chip('تميل وتتغيّر أشكالها!', 960, 170, tp(q(5) + 1.0) * (1 - tp(q(6))), C.red, '#fff', 32);
  chip('نضيف قضباناً مائلة', 960, 170, tp(q(6)) * (1 - tp(q(7))), C.orange, '#fff', 32);
  chip('صار مثلثين!', 960, 170, tp(q(7)) * (1 - tp(q(8))), C.teal, '#fff', 34);
  chip('بعض القضبان تشد', 560, 170, tp(q(12)) * (1 - tp(q(14))), C.teal, '#fff', 30);
  chip('وبعضها تضغط', 1360, 170, tp(q(13)) * (1 - tp(q(14))), C.red, '#fff', 30);
  chip('خطر الانبعاج!', 960, 170, tp(q(14)) * (1 - tp(q(15))), C.red, '#fff', 38);
  const fixes = [['أطوال أقصر', 1220, 0], ['مقطع أقوى', 960, .85], ['روابط جانبية', 700, 1.75]];
  fixes.forEach(([lb, fx, dt]) => chip(lb, fx, 170, tp(q(15) + dt) * (1 - tp(q(16))), C.teal, '#fff', 27));
  chip('أخف وأكثر كفاءة', 960, 170, tp(q(17)) * (1 - tp(q(18))), C.teal, '#fff', 36);
  chip('الوادي بعده طويل!', 960, 150, tp(q(18)) * (1 - tp(q(19))), C.ink, '#fff', 36);
  chip('ليش ما نحط دعامة بالنص؟', 960, 150, tp(q(19)), C.orange, '#fff', 36);

  /* ============ UI: applications tiles (beat 16) ============ */
  if (tilesA > .02) {
    const apps = [['جسر', 1530], ['رافعة', 1150], ['برج كهرباء', 770], ['طائرة', 390]];
    apps.forEach(([lb, ax], k) => {
      const a = tilesA * eOut(clamp((L - q(16) - .1 - k * .22) / .35));
      if (a <= .01) return;
      c.save(); c.globalAlpha = a; c.translate(ax, 336 + (1 - a) * 16);
      card(c, -150, -100, 300, 196, { r: 26, fill: 'rgba(255,255,255,.96)', bd: rgba(C.ink, .1) });
      const gx = -100, gy = -30, gw = 200, gh = 66, n = 4;
      line(c, gx, gy, gx + gw, gy, C.ink, 7); line(c, gx, gy + gh, gx + gw, gy + gh, C.ink, 7);
      for (let i = 0; i <= n; i++) { const x = gx + gw * i / n; line(c, x, gy, x, gy + gh, rgba(C.ink, .75), 4); }
      for (let i = 0; i < n; i++) { const x0 = gx + gw * i / n, x1 = gx + gw * (i + 1) / n; line(c, i % 2 ? x0 : x1, gy + gh, i % 2 ? x1 : x0, gy, i % 2 ? C.red : C.teal, 6); }
      txt(c, lb, 0, 68, 30, C.ink, { w: 800 });
      c.restore();
    });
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
    if (tryA > .02) {
      const phi = 0.115 * Math.sin((L - q(8)) * 3.3) * tryA;
      const A2 = [Bp[0] + rB * Math.cos(aB + phi), Bp[1] + rB * Math.sin(aB + phi)];
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, Bp[0], Bp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      line(c, Cp[0], Cp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      const d2 = Math.hypot(A2[0] - Cp[0], A2[1] - Cp[1]);
      if (Math.abs(d2 - rC) > 14) tagPill(c, d2 > rC ? 'الضلع يطول!' : 'الضلع يقصر!', 1166, 500 + (1 - phi * 30), { s: 23, bg: C.red, col: '#fff', h: 44 });
      glow(c, A2[0], A2[1], 38, C.orange, .6);
      fillRR(c, A2[0] - 12, A2[1] - 12, 24, 24, 12, C.orange, C.ink, 3.5);
      c.restore();
    }
    // fixed bars
    const bar = (P, Q) => { line(c, P[0], P[1], Q[0], Q[1], C.ink, 22); line(c, P[0], P[1], Q[0], Q[1], '#6C7683', 13); line(c, P[0], P[1], Q[0], Q[1], 'rgba(255,255,255,.2)', 3); };
    bar(Bp, Cp); bar(Bp, Ap); bar(Cp, Ap);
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
