import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eOut, eIO, rgba, fillRR, line, ribbon, txt, badge, bg, sheet, book, tagPill, glow,
} from "../../../engine/canvas/index.ts";

/* Scene 3 — الفكرة / اختراع القوة من دون إضافة مادة */
export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  // camera zoom
  const zIn = eIO(seg(L, q(12), q(12) + 0.7)), zDeep = eIO(seg(L, q(15), q(15) + 1.3));
  const z = (1 + 0.3 * zIn) * (1 + 2.2 * zDeep);
  const fx = lerp(960, lerp(960, 860, zDeep), zIn), fy = lerp(540, lerp(540, 512, zDeep), zDeep);
  c.save(); c.translate(960, 530); c.scale(z, z); c.translate(-fx, -fy);
  const sX0 = 520, sX1 = 1400, sY = 560;
  // table shadow + supports
  c.fillStyle = 'rgba(32,36,42,.09)'; c.beginPath(); c.ellipse(960, 772, 560, 24, 0, 0, 7); c.fill();
  for (const sx of [sX0 - 30, sX1 + 30]) {
    const g = c.createLinearGradient(sx - 36, 0, sx + 36, 0); g.addColorStop(0, '#3A4350'); g.addColorStop(.5, '#2B323B'); g.addColorStop(1, '#1D2228');
    fillRR(c, sx - 34, sY - 8, 68, 216, 8, g, C.ink, 4);
    fillRR(c, sx - 44, sY - 16, 88, 16, 5, '#20242A');
    fillRR(c, sx - 46, 748, 92, 18, 5, '#161A1F');
  }
  // ---- state ----
  const two = at(3, 0.4) * off(5, 0.35);
  const fold = eIO(seg(L, q(6), q(6) + 2.15)), spread = eIO(seg(L, q(7), q(7) + 0.45));
  const dipW = at(11, 0.4) * (0.5 + 0.5 * Math.sin(L * 5.5));
  // collapse phase (q2..q3)
  const col = eIO(seg(L, q(2), q(2) + 0.42));
  const collapse = L >= q(2) && L < q(3);
  let bookY, bookRot = 0, sagP = 0;
  if (L < q(2)) {
    const lo = eIO(seg(L, q(1) + 0.4, q(1) + 1.5));
    bookY = lerp(352, sY - 42, lo); sagP = 9 * lo;
  } else if (collapse) {
    sagP = 9 + 176 * col; bookY = sY + sagP - 34; bookRot = 0.2 * col;
  } else {
    const settle = eOut(seg(L, q(3), q(3) + 0.7));
    const lower = eIO(seg(L, q(7) + 0.4, q(7) + 0.92));
    bookY = lerp(lerp(sY + 185 - 34, sY - 34 + 5, settle), 442, lower) + (L > q(7) ? 1.5 * Math.sin(L * 2.4) * at(11, 0.5) : 0);
    bookRot = 0.025 * Math.sin(L * 2.1) * at(11, 0.5 + 0.0);
  }
  // ---- paper ----
  if (L < q(6)) {
    // flat sheet (or two, or collapsing)
    const sag = L < q(3) ? sagP : 5 + dipW * 4;
    const yc = (x: any) => { const u = clamp((x - sX0) / (sX1 - sX0), 0, 1); return sY + sag * 4 * u * (1 - u) + 3 * Math.sin(L * 2.2) * u * (1 - u) * at(11, .4); };
    const th = 8 + 9 * two;
    if (two > 0.02) {
      ribbon(c, sX0, sX1, (x: any) => yc(x) + 6 * two, (x: any) => yc(x) + 8 + 6 * two, '#F1EDE1', C.ink, 3.2);
    }
    ribbon(c, sX0, sX1, yc, (x: any) => yc(x) + 8, '#FFFDF7', C.ink, 3.6);
    // paper end fold marks
    line(c, sX0, sY + 2, sX0, sY + 12, C.ink, 3); line(c, sX1, sY + 2, sX1, sY + 12, C.ink, 3);
    if (two > 0.01) glow(c, 960, sY + 8, 380, C.orange, 0.16 * two);
    if (collapse && col > 0.8) for (let i = 0; i < 5; i++) { const a = 0.4 - i * 0.7; line(c, 960 + Math.cos(a) * 70, 742 + Math.sin(a) * 30, 960 + Math.cos(a) * 120, 742 + Math.sin(a) * 48, rgba(C.ink, .3), 4); }
  } else {
    // accordion
    const xa = lerp(lerp(520, 800, fold), 560, spread), xb = lerp(lerp(1400, 1120, fold), 1360, spread);
    const A = 42 * fold, n = 10, baseZ = sY - A;
    const pt = (i: any) => { const u = i / n; const dip = dipW * 9 * 4 * u * (1 - u); return [lerp(xa, xb, u), baseZ + ((i % 2) ? -A : A) + dip]; };
    const path = () => { c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = pt(i); i ? c.lineTo(x, y) : c.moveTo(x, y); } };
    // soft shadow
    c.save(); c.strokeStyle = 'rgba(32,36,42,.10)'; c.lineWidth = 20; c.lineJoin = 'round'; c.lineCap = 'round'; c.translate(6, 12); path(); c.stroke(); c.restore();
    c.lineJoin = 'round'; c.lineCap = 'round';
    path(); c.strokeStyle = C.ink; c.lineWidth = 22; c.stroke();
    path(); c.strokeStyle = '#FFFDF7'; c.lineWidth = 14; c.stroke();
    // orange crease accents on folds
    c.save(); c.globalAlpha = clamp(fold * 1.4 - 0.2);
    for (let i = 1; i < n; i++) { const [x, y] = pt(i); line(c, x - 5, y, x + 5, y, rgba(C.orange, .85), 3.5); }
    c.restore();
    // material particles (beats 12–13)
    const mA = at(12, 0.6) * off(15, 0.4), mB = at(13, 0.5);
    if (mA > 0.01) {
      const N = 91;
      for (let j = 0; j <= N; j++) {
        const f = j / N * n, i0 = Math.min(n - 1, Math.floor(f)), tt = f - i0;
        const p0 = pt(i0), p1 = pt(i0 + 1), x = lerp(p0[0], p1[0], tt), y = lerp(p0[1], p1[1], tt);
        const dv = Math.min(tt, 1 - tt); // 0 at vertices (extremes), .5 at mid-flank
        const edge = 1 - smooth(clamp((dv - 0.12) / 0.26));
        const r = lerp(3.2, 7.2, mB * edge), al = mA * lerp(0.75, 0.25 + 0.75 * edge, mB);
        c.fillStyle = rgba(mB > 0.03 && edge > 0.4 ? '#FF6A00' : C.orange, al);
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        if (mB > 0.4 && edge > 0.4) glow(c, x, y, 16, C.orange, 0.25 * mB * edge);
      }
    }
  }
  // ---- book ----
  book(c, 960, bookY, 1.0, { rot: bookRot });
  // ---- labels (base coords, inside camera) ----
  const L1 = (txt: any, x: any, y: any, a: any, o: any = {}) => tagPill(c, txt, x, y, Object.assign({ s: 26, a, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .16) }, o));
  if (at(0, 0.4) * off(2, 0.2) > 0.01) L1('كتاب', 1100, 360, at(0, 0.4) * off(2, 0.2));
  const t4 = win(4, 5, 0.3);
  if (t4 > 0.01) L1('٢ ورقة = ضعف المادة', 960, 248, t4, { bg: C.orange, col: '#fff' });
  const t5 = win(5, 6, 0.3);
  if (t5 > 0.01) L1('بدون إضافة أي مادة', 960, 210, t5, { bg: C.ink, col: '#fff' });
  const l8 = at(8, 0.35) * off(11, 0.4), l9 = at(9, 0.35) * off(11, 0.4), l10 = at(10, 0.35) * off(11, 0.4);
  L1('نفس الورقة', 640, 450, l8, { bg: '#FFFDF7' });
  L1('نفس الوزن', 1260, 450, l9, { bg: '#FFFDF7' });
  L1('نفس الكتاب', 960, 318, l10 * (1 - at(12, 0.3)));
  const okA = at(11, 0.35) * off(12, 0.3);
  if (okA > 0.01) { tagPill(c, 'ثبت!', 1240, 560, { s: 34, bg: C.teal, a: okA }); badge(c, 1340, 560, 30, true, okA); }
  const m12 = at(12, 0.4) * off(13, 0.3);
  if (m12 > 0.01) L1('نفس المادة', 960, 250, m12, { bg: C.ink, col: '#fff', s: 32 });
  const m13 = at(13, 0.4) * off(15, 0.3);
  if (m13 > 0.01) L1('مكان المادة تغيّر', 960, 250, m13, { bg: C.orange, col: '#fff', s: 32 });
  c.restore();
};
