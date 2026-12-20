/* ---------------- Shared EP001 stage pieces ---------------- */
function backdrop(c, t, o = {}) {
  c.fillStyle = C.bg; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(CX, 430, 60, CX, 500, 1180);
  g.addColorStop(0, 'rgba(255,255,255,.92)'); g.addColorStop(.55, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(230,226,217,.5)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (o.grid !== false) {
    c.save(); c.fillStyle = 'rgba(160,164,171,.34)';
    for (let y = 92; y < 700; y += 58) for (let x = 74; x < 1860; x += 58) {
      c.globalAlpha = 0.14 + 0.3 * clamp(1 - Math.abs(x - CX) / 1300);
      c.beginPath(); c.arc(x, y, 1.6, 0, 6.2832); c.fill();
    }
    c.restore();
  }
  const fl = c.createLinearGradient(0, 700, 0, 1080);
  fl.addColorStop(0, 'rgba(233,229,221,0)'); fl.addColorStop(.48, 'rgba(226,222,213,.5)'); fl.addColorStop(1, 'rgba(210,205,196,.9)');
  c.fillStyle = fl; c.fillRect(0, 700, W, 380);
  line(c, 54, 700, W - 54, 700, 'rgba(160,164,171,.22)', 1.5, 'butt');
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}
/* paper sheet with folded corner */
function sheet(c, x, y, w, h, rot = 0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.18)'; c.shadowBlur = 22; c.shadowOffsetY = 9; }
  const f = Math.min(30, h * .24);
  c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2 - f, -h / 2); c.lineTo(w / 2, -h / 2 + f);
  c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath();
  c.fillStyle = o.fill || '#FFFDF7'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = o.stroke || C.ink; c.lineWidth = o.lw || 3.5; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(w / 2 - f, -h / 2); c.lineTo(w / 2 - f, -h / 2 + f); c.lineTo(w / 2, -h / 2 + f);
  c.fillStyle = o.fold || '#ECE7DA'; c.fill(); c.stroke();
  if (o.lines !== false) {
    c.strokeStyle = 'rgba(32,36,42,.14)'; c.lineWidth = 3; c.lineCap = 'round';
    for (let i = 0; i < (o.n ?? 4); i++) { const yy = -h * .16 + i * h * .16; c.beginPath(); c.moveTo(-w * .34, yy); c.lineTo(w * .3 - (i === 0 ? f * .8 : 0), yy); c.stroke(); }
  }
  c.restore();
}
function book(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.22)'; c.shadowBlur = 18; c.shadowOffsetY = 8; }
  fillRR(c, -95, -34, 190, 68, 9, o.col || C.orange, C.ink, 4);
  c.shadowColor = 'transparent';
  fillRR(c, -82, -22, 164, 46, 5, '#FFF7EA', null);
  fillRR(c, -95, -34, 22, 68, 8, o.col || C.orange, C.ink, 4);
  c.strokeStyle = 'rgba(32,36,42,.22)'; c.lineWidth = 3;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-50, -10 + i * 13); c.lineTo(62, -10 + i * 13); c.stroke(); }
  c.restore();
}
function pylon(c, x, baseY, topY, w, o = {}) {
  if (topY >= baseY - 2) return;
  const wb = w * 1.35, wt = w * .62, col = o.col || '#5B6470', a = o.a ?? 1;
  c.save(); c.globalAlpha = a;
  const g = c.createLinearGradient(x - wb / 2, 0, x + wb / 2, 0);
  g.addColorStop(0, col); g.addColorStop(.45, o.col2 || '#76808D'); g.addColorStop(1, '#434B56');
  c.beginPath(); c.moveTo(x - wb / 2, baseY); c.lineTo(x - wt / 2 - 14, baseY - (baseY - topY) * .72); c.lineTo(x - wt / 2, topY);
  c.lineTo(x + wt / 2, topY); c.lineTo(x + wt / 2 + 14, baseY - (baseY - topY) * .72); c.lineTo(x + wb / 2, baseY); c.closePath();
  c.fillStyle = g; c.fill(); c.strokeStyle = C.ink; c.lineWidth = o.lw || 4; c.lineJoin = 'round'; c.stroke();
  line(c, x - wb * .3, baseY - 12, x - wt * .3 - 6, topY + 14, 'rgba(255,255,255,.22)', 3);
  fillRR(c, x - wt / 2 - 12, topY - 12, wt + 24, 18, 6, '#3A4350', C.ink, 3.5);
  if (o.glow) { c.fillStyle = rgba(C.orange, o.glow * .8); c.beginPath(); c.arc(x, topY, 12, 0, 7); c.fill(); }
  c.restore();
}
function tagPill(c, text, x, y, o = {}) {
  const s = o.s || 28, col = o.col || '#FFFFFF', bgc = o.bg || C.ink;
  c.save(); c.globalAlpha = o.a ?? 1; c.font = `${o.w || 800} ${s}px ${FONT}`; c.direction = 'rtl';
  const w = o.w0 || (c.measureText(text).width + s * 1.5), h = o.h || s * 1.85;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.18)'; c.shadowBlur = 18; c.shadowOffsetY = 5; }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2); c.fillStyle = bgc; c.fill(); c.shadowColor = 'transparent';
  if (o.bd) { c.strokeStyle = o.bd; c.lineWidth = o.lw || 3; c.stroke(); }
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + s * .06); c.restore();
}
/* returns per-scene helpers bound to beat list + L */
function cues(sc, L) {
  const has = k => sc.cues && Object.prototype.hasOwnProperty.call(sc.cues, String(k));
  const q = k => {
    if (has(k)) return sc.cues[String(k)] - sc.start;
    if (sc.cues && Object.prototype.hasOwnProperty.call(sc.cues, 'end')) return sc.cues.end - sc.start;
    return sc.beats[Math.max(0, Math.min(sc.beats.length - 1, k))].start - sc.start;
  };
  const at = (k, d = 0.5) => smooth(seg(L, q(k), q(k) + d));
  const off = (k, d = 0.35) => 1 - smooth(seg(L, q(k) - d, q(k)));
  const win = (k0, k1, d = 0.4) => at(k0, d) * off(k1, d);
  return { q, at, off, win };
}

function glow(c, x, y, r, hex, a) {
  if (!(a > 0) || !(r > 0)) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(hex, a)); g.addColorStop(.45, rgba(hex, a * .42)); g.addColorStop(1, rgba(hex, 0));
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
