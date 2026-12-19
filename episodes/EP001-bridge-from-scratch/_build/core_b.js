/* ---------------- Drawing primitives ---------------- */
function rr(c, x, y, w, h, r){
  r = Math.max(0, Math.min(r ?? 0, Math.abs(w) / 2, Math.abs(h) / 2));
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function fillRR(c, x, y, w, h, r, fill, stroke, lw){
  rr(c, x, y, w, h, r);
  if (fill){ c.fillStyle = fill; c.fill(); }
  if (stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 3; c.stroke(); }
}
function line(c, x1, y1, x2, y2, col, lw = 3, dash){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = typeof dash === 'string' ? dash : 'round';
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
}
function curveQ(c, x0, y0, cx, cy, x1, y1, col, lw = 3, dash){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = typeof dash === 'string' ? dash : 'round';
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); c.restore();
}
function arrow(c, x1, y1, x2, y2, col, lw = 4, head = 14, dash){
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx);
  if (len < 2) return;
  head = Math.min(head, len * 0.55);
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  if (dash) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * head * 0.75, y2 - Math.sin(a) * head * 0.75); c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.moveTo(x2, y2);
  c.lineTo(x2 - head * Math.cos(a - 0.42), y2 - head * Math.sin(a - 0.42));
  c.lineTo(x2 - head * Math.cos(a + 0.42), y2 - head * Math.sin(a + 0.42));
  c.closePath(); c.fill(); c.restore();
}
function ribbon(c, xa, xb, fTop, fBot, fill, stroke, lw, N = 28){
  c.beginPath();
  for (let i = 0; i <= N; i++){ const x = lerp(xa, xb, i / N), y = fTop(x); i ? c.lineTo(x, y) : c.moveTo(x, y); }
  for (let i = N; i >= 0; i--){ const x = lerp(xa, xb, i / N); c.lineTo(x, fBot(x)); }
  c.closePath();
  if (fill){ c.fillStyle = fill; c.fill(); }
  if (stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 3; c.lineJoin = 'round'; c.stroke(); }
}
function poly(c, pts, fill, stroke, lw){
  c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath();
  if (fill){ c.fillStyle=fill; c.fill(); }
  if (stroke){ c.strokeStyle=stroke; c.lineWidth=lw||3; c.lineJoin='round'; c.stroke(); }
}
function txt(c, str, x, y, size, col, o = {}){
  c.save(); c.font = `${o.w || 700} ${size}px ${FONT}`; c.fillStyle = col;
  c.globalAlpha *= o.a ?? 1; c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
  c.direction = o.dir || 'rtl'; if (o.ls) c.letterSpacing = o.ls + 'px';
  c.fillText(str, x, y); c.restore();
}
function label(c, text, x, y, o = {}){
  if ((o.a ?? 1) <= 0.01) return;
  const s = o.s || 24;
  c.save(); c.globalAlpha *= o.a ?? 1; c.font = `${o.w || 700} ${s}px ${FONT}`; c.direction = 'rtl';
  const w = c.measureText(text).width + s * 1.2, h = s * 1.72;
  if (o.shadow !== false){ c.shadowColor = 'rgba(32,36,42,.2)'; c.shadowBlur = 16; c.shadowOffsetY = 4; }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2);
  c.fillStyle = o.bg || '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
  if (o.bd){ c.strokeStyle = o.bd; c.lineWidth = o.lw || 2.5; c.stroke(); }
  c.fillStyle = o.col || C.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x, y + s * 0.05); c.restore();
}
function tickMark(c, x, y, s, col, lw = 5){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - s * .45, y + s * .05); c.lineTo(x - s * .1, y + s * .38); c.lineTo(x + s * .5, y - s * .35); c.stroke(); c.restore();
}
function xmark(c, x, y, s, col, lw = 5){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - s * .38, y - s * .38); c.lineTo(x + s * .38, y + s * .38);
  c.moveTo(x + s * .38, y - s * .38); c.lineTo(x - s * .38, y + s * .38); c.stroke(); c.restore();
}
function badge(c, x, y, s, state, a = 1, bg){
  if (a <= 0.01) return;
  c.save(); c.globalAlpha = a;
  const col = state === true ? C.teal : state === false ? C.red : C.orange;
  c.fillStyle = bg || col; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
  if (bg) c.strokeStyle = col, c.lineWidth = s * .16, c.stroke();
  if (state === true) tickMark(c, x, y, s * .95, bg ? col : '#fff', s * .2);
  else if (state === false) xmark(c, x, y, s * .8, bg ? col : '#fff', s * .2);
  else txt(c, '؟', x, y + s * .06, s * 1.25, bg ? col : '#fff', { w: 800 });
  c.restore();
}
function card(c, x, y, w, h, o = {}){
  c.save(); c.shadowColor = 'rgba(32,36,42,.16)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
  rr(c, x, y, w, h, o.r ?? 26); c.fillStyle = o.fill || '#FFFFFF'; c.fill();
  c.shadowColor = 'transparent';
  if (o.bd){ c.strokeStyle = o.bd; c.lineWidth = o.lw || 3; c.stroke(); }
  c.restore();
}
function bg(c, t){
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#F8F7F3'); g.addColorStop(.62, '#F2F0EA'); g.addColorStop(1, '#E9E6DD');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = 'rgba(32,36,42,.05)'; c.lineWidth = 1.5;
  for (let x = 60; x < W; x += 90){ c.beginPath(); c.moveTo(x, 90); c.lineTo(x, 1000); c.stroke(); }
  for (let y = 130; y < 1000; y += 90){ c.beginPath(); c.moveTo(30, y); c.lineTo(W - 30, y); c.stroke(); }
  c.restore();
  const v = c.createRadialGradient(CX, 420, 200, CX, 480, 1200);
  v.addColorStop(0, 'rgba(255,255,255,.45)'); v.addColorStop(1, 'rgba(32,36,42,.07)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
