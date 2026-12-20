var DRAW = [];
/* ============================================================
   Builder Studio · EP.001 — How to Build a Bridge from Scratch
   Single-file browser film, deterministic, zero dependencies.
   Storytelling DNA: GOAL → SIMPLE DESIGN → TEST → FAILURE →
   DISCOVERY → MODIFICATION → NEW PROBLEM → ... → FINAL TEST.
   ============================================================ */
const W = 1920, H = 1080, CX = 960;
const C = { bg:'#F4F3EF', ink:'#20242A', orange:'#FF8A00', red:'#EF4444', teal:'#14B8A6',
  muted:'#707783', line:'#A5A9B0', steel:'#6C7683', dark:'#3A4350', concrete:'#C6C2B7',
  wood:'#B98A5A', stone:'#C9BBA2', water:'#8FC8D8', sand:'#DCC9A0', rock:'#8E949C', gold:'#E3A008' };
const FONT = 'Cairo,"Noto Sans Arabic UI","IBM Plex Sans Arabic","Noto Sans Arabic",Tajawal,Tahoma,Arial';

/* ---------------- Math helpers ---------------- */
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const lin = (t, a, b) => clamp((t - a) / (b - a));
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
const eIn = t => { t = clamp(t); return t * t; };
const eIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const pulse = (t, a, b) => { const x = clamp((t - a) / (b - a)); return Math.sin(Math.PI * x); };
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function hexRGB(h) { if (typeof h === 'number') return [h >> 16 & 255, h >> 8 & 255, h & 255]; h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function rgba(hex, a) { const [r, g, b] = hexRGB(hex); return `rgba(${r},${g},${b},${clamp(a).toFixed(3)})`; }
function mixHex(a, b, t) { const A = hexRGB(a), B = hexRGB(b); t = clamp(t); return '#' + [0, 1, 2].map(i => Math.round(lerp(A[i], B[i], t)).toString(16).padStart(2, '0')).join(''); }

/* ---------------- Timeline (synced to real narration parts) ---------------- */
const BEAT_LEAD = EP001_NARRATION.lead;
const scenes = EP001_NARRATION.scenes.map((sn, i) => ({
  i, tag: sn.tag, title: sn.title, start: sn.start, end: sn.end,
  cues: sn.cues, parts: sn.parts,
  beats: sn.beats.map((b, j) => ({ ...b, i: j, dur: b.end - b.start }))
}));
const TOTAL = EP001_NARRATION.total, N_SCENES = scenes.length;

function sceneAt(t) {
  t = clamp(t, 0, TOTAL - 0.001);
  let lo = 0, hi = N_SCENES - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (scenes[m].start <= t) lo = m; else hi = m - 1; }
  return lo;
}
function beatAt(t) {
  const sc = scenes[sceneAt(t)], bs = sc.beats;
  if (t < bs[0].start) return { scene: sc, beat: bs[0], idx: 0, pre: true, local: 0 };
  let lo = 0, hi = bs.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bs[m].start <= t) lo = m; else hi = m - 1; }
  const b = bs[lo];
  return { scene: sc, beat: b, idx: lo, pre: false, local: t - b.start };
}
const ARD = '٠١٢٣٤٥٦٧٨٩';
function ar(n) { return String(n).replace(/\d/g, d => ARD[+d]); }
function fmt(t) { t = Math.max(0, Math.floor(t)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }
