import type { SceneDraw } from "../../../engine/types.ts";
import { cues } from "../../../engine/timeline.ts";
import {
  C, clamp, lerp, smooth, seg, eOut, eIO, rgba, mixHex, rr, fillRR, line, arrow, txt, label, card, bg, beamI, gauge, tagPill, glow,
} from "../../../engine/canvas/index.ts";
import { weight } from "./shared.ts";

/* Scene 8 — القوانين / الحجم يغيّر قوانين اللعبة */
export const draw: SceneDraw = (c: any, L: any, S: any, sc: any) => {
  const { q, at, off, win } = cues(sc, L);
  const pop = (k: any, d: any = 0.3) => 1 + 0.16 * Math.sin(Math.PI * clamp((L - q(k)) / d));

  /* ================= Phase A: beam scaling (beats 0–5) ================= */
  const pa = 1 - at(5, .45);
  if (pa > .01) {
    c.save(); c.globalAlpha = pa;
    const mult = 1 + at(0, .8) + 2 * at(3, .8);
    const half = 150 * mult, mid = 960, top = 424, dep = 36;
    const sagM = 8 + 28 * at(0, .9) + 24 * at(2, .7) + 92 * at(4, .9);
    const xa = mid - half, xb = mid + half;
    for (const px of [xa, xb]) {
      fillRR(c, px - 24, top + dep, 48, 46, 6, '#3A4350', C.ink, 4);
      fillRR(c, px - 38, top + dep + 40, 76, 14, 5, '#20242A');
    }
    beamI(c, xa, xb, top, dep, { sag: sagM, tf: 12, flange: '#5E6876', web: mixHex('#7C8794', '#C4574F', at(4, .8)), lw: 4 });
    // ruler
    const yd = 618;
    line(c, xa, yd, xb, yd, rgba(C.ink, .45), 3);
    for (const px of [xa, xb]) line(c, px, yd - 12, px, yd + 12, rgba(C.ink, .7), 3.5);
    tagPill(c, mult < 1.6 ? 'L' : mult < 3.5 ? '×٢ الطول' : '×٤ الطول', mid, yd + 40, { s: 25, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .22), a: at(0, .35) });

    // stat cards: right = length, mid = weight, left = moment
    const cy = 136, cw = 286, chh = 132;
    const stat = (cx: any, label: any, value: any, a: any, col: any, k: any) => {
      if (a <= .01) return;
      c.save(); c.globalAlpha = a;
      card(c, cx - cw / 2, cy, cw, chh, { r: 24, fill: 'rgba(255,255,255,.94)' });
      txt(c, label, cx, cy + 36, 24, C.muted, { w: 800 });
      const scp = (k != null ? pop(k, .34) : 1);
      c.save(); c.translate(cx, cy + 86); c.scale(scp, scp);
      txt(c, value, 0, 0, 54, col, { w: 800 });
      c.restore(); c.restore();
    };
    stat(1340, 'الطول', at(3, .3) > .5 ? '×٤' : '×٢', at(0, .35), C.ink, at(3, .3) > .5 ? 3 : 0);
    stat(960, 'الوزن', at(3, .3) > .5 ? '×٤' : '×٢', at(0, .45), C.orange, at(3, .3) > .5 ? 3 : 0);
    const momA = at(1, .35);
    if (momA > .01) stat(580, 'عزم الانحناء', at(2, .25) > .5 ? '×٤' : '؟', momA, at(2, .25) > .5 ? C.orange : C.ink, at(2, .25) > .5 ? 2 : null);
    // ×16 moment at beat 4
    const b4 = at(4, .3);
    if (b4 > .01) {
      c.save(); c.globalAlpha = b4;
      card(c, 580 - cw / 2, cy, cw, chh, { r: 24, fill: C.red, bd: C.ink, lw: 4 });
      txt(c, 'عزم الانحناء', 580, cy + 36, 24, 'rgba(255,255,255,.92)', { w: 800 });
      c.save(); c.translate(580, cy + 86); const s16 = pop(4, .38); c.scale(s16, s16);
      txt(c, '×١٦', 0, 0, 62, '#FFFFFF', { w: 800 }); c.restore(); c.restore();
    }
    c.restore();
  }

  /* ================= Phase B: quartic curve (beats 5–7) ================= */
  const ga = at(5, .5) * (1 - at(7, .35));
  if (ga > .01) {
    const OX = 480, OY = 626, X2 = 1260, TOP = 300, BASE = 626;
    const X = (v: any) => OX + (v - 1) * (X2 - OX), Y = (val: any) => OY - (val / 16) * (OY - TOP);
    c.save(); c.globalAlpha = ga;
    card(c, 340, 210, 1070, 520, { r: 30, fill: 'rgba(255,255,255,.88)' });
    // axes
    arrow(c, OX, OY, 1390, OY, rgba(C.ink, .65), 3.5, 16);
    arrow(c, OX, OY, OX, 262, rgba(C.ink, .65), 3.5, 16);
    txt(c, 'الطول', OX - 20, 250, 23, C.muted, { align: 'right', w: 800 });
    c.save(); c.translate(436, 320); txt(c, 'الانحناء', 0, 0, 23, C.red, { w: 800 }); c.restore();
    for (const [v, lb] of ([[1, 'L'], [1.5, '١.٥×'], [2, '×٢']] as const)) {
      line(c, X(v), OY - 7, X(v), OY + 7, rgba(C.ink, .5), 3);
      txt(c, lb, X(v), OY + 30, 23, C.ink, { w: 800 });
    }
    // bridge itself line ×2
    const lp = eOut(clamp((L - q(5) - .2) / .8));
    if (lp > .01) {
      line(c, OX, OY, lerp(OX, X2, lp), lerp(OY, Y(2), lp), C.teal, 5, [12, 9]);
      if (lp > .9) tagPill(c, 'الجسر نفسه ×٢', 1160, Y(2) - 34, { s: 24, bg: '#FFFFFF', col: '#0F766E', bd: C.teal });
    }
    // deflection curve ∝ L^4
    const cp = eIO(clamp((L - q(5) - .45) / 1.5));
    if (cp > .01) {
      c.save();
      c.beginPath();
      const N = 48;
      for (let i = 0; i <= N; i++) { const u = cp * i / N, v = 1 + u, val = 16 * Math.pow(u, 4), x = X(v), y = Y(val); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = C.red; c.lineWidth = 7; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
      if (cp >= 1) {
        const px = X2, py = Y(16);
        glow(c, px, py, 60, C.red, .5);
        c.fillStyle = C.red; c.beginPath(); c.arc(px, py, 12, 0, 7); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke();
        line(c, px, py + 16, px, OY - 4, rgba(C.red, .55), 3, [8, 8]);
        const sc = 1 + 0.16 * Math.sin(Math.PI * clamp((L - q(5) - 1.95) / .3));
        c.save(); c.translate(px - 128, py + 58); c.scale(sc, sc); txt(c, '×١٦', 0, 0, 66, C.red, { w: 800 }); c.restore();
      }
      c.restore();
    }
    txt(c, 'نفس الصلابة ونفس الحمل لكل متر', 904, 152, 28, C.ink, { w: 800, a: at(5, .4) * off(6, .25) });
    tagPill(c, 'الانحناء يتضاعف أسرع بكثير من الجسر نفسه', 960, 118, { s: 31, bg: C.orange, col: '#fff', a: win(6, 7, .35), h: 64, w: 640 });
    c.restore();
  }

  /* ================= Phase C: feedback loop (beats 7–11) ================= */
  const la = at(7, .4) * (1 - smooth(seg(L, q(14) - .4, q(14) - .05)));
  if (la > .01) {
    c.save(); c.globalAlpha = la;
    const cx = 520, cy = 404, rx = 246, ry = 172;
    const cycle = at(7, .35) + at(8, .35) + at(9, .35) + at(10, .35); // 0..4
    const nodes = [
      [cx, cy - ry, 'عمق أكبر'], [cx + rx, cy, 'وزن أكبر'], [cx, cy + ry, 'فولاذ أكثر'], [cx - rx, cy, 'وزن أكثر']
    ] as const;
    // ring track + travelling highlights
    c.save(); c.strokeStyle = rgba(C.orange, .35); c.lineWidth = 6; c.setLineDash([14, 14]);
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); c.stroke(); c.restore();
    for (let k = 0; k < 4; k++) {
      const ak = at(7 + k, .28);
      if (ak <= .01) continue;
      const nxt = nodes[(k + 1) % 4], cur = nodes[k];
      // arc arrow from cur to nxt
      const a0 = Math.atan2((cur[1] - cy) / ry, (cur[0] - cx) / rx), a1 = Math.atan2((nxt[1] - cy) / ry, (nxt[0] - cx) / rx);
      let da = a1 - a0; if (da <= 0) da += 6.2832;
      c.save(); c.globalAlpha = la * ak; c.strokeStyle = C.orange; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, a0 + 0.34, a0 + da - 0.34); c.stroke();
      const ah = a0 + da - 0.34, hx = cx + Math.cos(ah) * rx, hy = cy + Math.sin(ah) * ry;
      const tx = -Math.sin(ah) * rx, ty = Math.cos(ah) * ry, tl = Math.hypot(tx, ty);
      const ang = Math.atan2(ty / tl, tx / tl);
      c.translate(hx, hy); c.rotate(ang); c.fillStyle = C.orange; c.beginPath(); c.moveTo(18, 0); c.lineTo(-10, -12); c.lineTo(-10, 12); c.closePath(); c.fill();
      c.restore();
    }
    // centre mini cross-section growing deeper
    const md = 62 + 16 * cycle;
    c.save(); c.translate(cx, cy);
    fillRR(c, -52, -md / 2, 104, 14, 4, '#5B6470', C.ink, 4);
    fillRR(c, -52, md / 2 - 14, 104, 14, 4, '#5B6470', C.ink, 4);
    fillRR(c, -9, -md / 2 + 10, 18, md - 20, 3, '#AEB6BF', C.ink, 3.5);
    c.restore();
    txt(c, 'كل دورة', cx, cy - md / 2 - 26, 24, C.muted, { w: 800 });
    txt(c, '…أثقل', cx, cy + md / 2 + 28, 27, C.orange, { w: 800 });
    // nodes
    nodes.forEach(([nx, ny, label], k: any) => {
      const ak = at(7 + k, .3);
      const lit = ak;
      c.save(); c.globalAlpha = la * clamp(.35 + ak * .8);
      const nw = 224, nh = 78, scn = 1 + 0.08 * Math.sin(Math.PI * clamp((L - q(7 + k)) / 0.34)) * (L >= q(7 + k) ? 1 : 0);
      c.translate(nx, ny); c.scale(scn, scn);
      if (ak > .02) { c.shadowColor = 'rgba(255,138,0,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 6; }
      rr(c, -nw / 2, -nh / 2, nw, nh, 20); c.fillStyle = ak > .02 ? mixHex('#FFFFFF', C.orange, ak) : '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
      c.strokeStyle = ak > .02 ? C.orange : rgba(C.ink, .22); c.lineWidth = 3.5; c.stroke();
      txt(c, label, 0, 2, 32, ak > .5 ? '#FFFFFF' : C.muted, { w: 800 });
      c.restore();
    });
    // gauge panel
    const wv = clamp(0.24 + 0.76 * cycle / 4);
    card(c, 990, 214, 730, 306, { r: 30, fill: 'rgba(255,255,255,.94)' });
    txt(c, 'وزن الجسر', 1680, 262, 28, C.ink, { align: 'right', w: 800 });
    txt(c, 'يزيد أكثر... وأكثر', 1040, 262, 24, C.muted, { align: 'left', w: 700 });
    fillRR(c, 1036, 304, 638, 48, 24, 'rgba(32,36,42,.10)', null);
    const colG = mixHex(C.orange, C.red, clamp((wv - .55) / .35));
    fillRR(c, 1674 - 638 * wv, 304, 638 * wv, 48, 24, colG, null);
    // needle triangles under bar
    const nx2 = 1674 - 638 * wv;
    c.save(); c.fillStyle = C.ink; c.beginPath(); c.moveTo(nx2, 362); c.lineTo(nx2 - 12, 382); c.lineTo(nx2 + 12, 382); c.closePath(); c.fill(); c.restore();
    // small loop arrows + label
    txt(c, 'عمق أكثر ← وزن أكثر ← فولاذ أكثر ← وزن أكثر', 1355, 436, 24, C.ink, { w: 700 });
    const warn = at(10, .35);
    if (warn > .01) tagPill(c, 'حلقة مغلقة!', 1355, 480, { s: 30, bg: C.red, col: '#fff', a: warn });
    c.restore();
  }

  /* ================= Phase D: cut the web steel (beats 11–12) ================= */
  const da = at(14, .45);
  if (da > .01) {
    c.save(); c.globalAlpha = da;
    const x0 = 372, x1 = 1548, yT = 336, dep = 196;
    beamI(c, x0, x1, yT, dep, { tf: 38, flange: '#5E6876', web: '#AEB6BF', lw: 4.5 });
    const xm = (x0 + x1) / 2;
    // cutouts in web
    const cuts = 6, cw = 128, chh = 70;
    for (let i = 0; i < cuts; i++) {
      const p = eOut(clamp((L - q(14) - .2 - i * 0.12) / 0.32));
      if (p <= 0) continue;
      const gx = lerp(500, 1420, i / (cuts - 1)), gy = yT + dep / 2;
      const w = cw * p, h = chh * p;
      c.save(); c.translate(gx, gy);
      glow(c, 0, 0, 110 * p, C.orange, .35 * p);
      rr(c, -w / 2, -h / 2, w, h, 22); c.fillStyle = C.bg; c.fill();
      c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([13, 9]); c.stroke(); c.setLineDash([]);
      // falling steel bits
      const fall = (L * 0.9 + i * 0.37) % 1.25;
      for (let j = 0; j < 2; j++) {
        const fy = 44 + ((fall + j * .5) % 1.25) * 96, al = 1 - clamp((fy - 44) / 96);
        if (p >= 1) { c.save(); c.globalAlpha = da * al * .9; fillRR(c, -24 + (j ? 30 : -12), fy, 24, 13, 4, j ? '#5E6876' : '#7C8794', rgba(C.ink, .45), 2.5); c.restore(); }
      }
      c.restore();
    }
    // titles
    tagPill(c, 'شي مختلف...', 960, 196, { s: 40, bg: C.ink, col: '#fff', a: at(14, .35) * (1 - at(15, .3)), h: 78, w: 330 });
    const q12 = smooth(seg(L, q(14) + .4, q(14) + .9));
    if (q12 > .01) {
      c.save(); c.globalAlpha = q12;
      tagPill(c, 'ليش ما نحذف جزءاً كبيراً من الفولاذ؟', 960, 186, { s: 38, bg: C.orange, col: '#fff', h: 82, w: 760 });
      c.restore();
    }
    // label for middle web before holes
    tagPill(c, 'الجزء الأوسط', 960, 572 + 58, { s: 26, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .2), a: at(11, .4) * (1 - at(12, .35)) });
    c.restore();
  }
};
