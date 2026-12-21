import { C, CX, FONT, H, W } from "./theme.ts";
import { clamp, lerp, rgba, type HexColor } from "./math.ts";

export type Paint = string | CanvasGradient | CanvasPattern;
export type Dash = CanvasLineCap | number[];

/* ---------------- Drawing primitives ---------------- */
export function rr(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r?: number,
) {
  r = Math.max(0, Math.min(r ?? 0, Math.abs(w) / 2, Math.abs(h) / 2));
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function fillRR(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | undefined,
  fill?: Paint | null,
  stroke?: Paint | null,
  lw?: number,
) {
  rr(c, x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw || 3;
    c.stroke();
  }
}
export function line(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  col: string,
  lw = 3,
  dash?: Dash,
) {
  c.save();
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.lineCap = typeof dash === "string" ? dash : "round";
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
  c.restore();
}
export function curveQ(
  c: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  col: string,
  lw = 3,
  dash?: Dash,
) {
  c.save();
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.lineCap = typeof dash === "string" ? dash : "round";
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath();
  c.moveTo(x0, y0);
  c.quadraticCurveTo(cx, cy, x1, y1);
  c.stroke();
  c.restore();
}
export function arrow(
  c: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  col: string,
  lw = 4,
  head = 14,
  dash?: number[],
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const a = Math.atan2(dy, dx);
  if (len < 2) return;
  head = Math.min(head, len * 0.55);
  c.save();
  c.strokeStyle = col;
  c.fillStyle = col;
  c.lineWidth = lw;
  c.lineCap = "round";
  if (dash) c.setLineDash(dash);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2 - Math.cos(a) * head * 0.75, y2 - Math.sin(a) * head * 0.75);
  c.stroke();
  c.setLineDash([]);
  c.beginPath();
  c.moveTo(x2, y2);
  c.lineTo(x2 - head * Math.cos(a - 0.42), y2 - head * Math.sin(a - 0.42));
  c.lineTo(x2 - head * Math.cos(a + 0.42), y2 - head * Math.sin(a + 0.42));
  c.closePath();
  c.fill();
  c.restore();
}
export function ribbon(
  c: CanvasRenderingContext2D,
  xa: number,
  xb: number,
  fTop: (x: number) => number,
  fBot: (x: number) => number,
  fill?: Paint | null,
  stroke?: Paint | null,
  lw?: number,
  N = 28,
) {
  c.beginPath();
  for (let i = 0; i <= N; i++) {
    const x = lerp(xa, xb, i / N);
    const y = fTop(x);
    i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  for (let i = N; i >= 0; i--) {
    const x = lerp(xa, xb, i / N);
    c.lineTo(x, fBot(x));
  }
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw || 3;
    c.lineJoin = "round";
    c.stroke();
  }
}
export function poly(
  c: CanvasRenderingContext2D,
  pts: ReadonlyArray<readonly number[]>,
  fill?: Paint | null,
  stroke?: Paint | null,
  lw?: number,
) {
  c.beginPath();
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
  c.closePath();
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw || 3;
    c.lineJoin = "round";
    c.stroke();
  }
}

export interface TxtOpts {
  w?: number;
  a?: number;
  align?: CanvasTextAlign;
  base?: CanvasTextBaseline;
  dir?: CanvasDirection;
  ls?: number;
}
export function txt(
  c: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  size: number,
  col: string,
  o: TxtOpts = {},
) {
  c.save();
  c.font = `${o.w || 700} ${size}px ${FONT}`;
  c.fillStyle = col;
  c.globalAlpha *= o.a ?? 1;
  c.textAlign = o.align || "center";
  c.textBaseline = o.base || "middle";
  c.direction = o.dir || "rtl";
  if (o.ls) c.letterSpacing = o.ls + "px";
  c.fillText(str, x, y);
  c.restore();
}

export interface LabelOpts {
  a?: number;
  w?: number;
  s?: number;
  shadow?: boolean;
  r?: number;
  bg?: string;
  bd?: string;
  lw?: number;
  col?: string;
}
export function label(
  c: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  o: LabelOpts = {},
) {
  if ((o.a ?? 1) <= 0.01) return;
  const s = o.s || 24;
  c.save();
  c.globalAlpha *= o.a ?? 1;
  c.font = `${o.w || 700} ${s}px ${FONT}`;
  c.direction = "rtl";
  const w = c.measureText(text).width + s * 1.2;
  const h = s * 1.72;
  if (o.shadow !== false) {
    c.shadowColor = "rgba(32,36,42,.2)";
    c.shadowBlur = 16;
    c.shadowOffsetY = 4;
  }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2);
  c.fillStyle = o.bg || "#FFFFFF";
  c.fill();
  c.shadowColor = "transparent";
  if (o.bd) {
    c.strokeStyle = o.bd;
    c.lineWidth = o.lw || 2.5;
    c.stroke();
  }
  c.fillStyle = o.col || C.ink;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(text, x, y + s * 0.05);
  c.restore();
}

export function tickMark(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  col: string,
  lw = 5,
) {
  c.save();
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(x - s * 0.45, y + s * 0.05);
  c.lineTo(x - s * 0.1, y + s * 0.38);
  c.lineTo(x + s * 0.5, y - s * 0.35);
  c.stroke();
  c.restore();
}
export function xmark(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  col: string,
  lw = 5,
) {
  c.save();
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x - s * 0.38, y - s * 0.38);
  c.lineTo(x + s * 0.38, y + s * 0.38);
  c.moveTo(x + s * 0.38, y - s * 0.38);
  c.lineTo(x - s * 0.38, y + s * 0.38);
  c.stroke();
  c.restore();
}
export function badge(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  state: boolean | null,
  a = 1,
  bg?: string,
) {
  if (a <= 0.01) return;
  c.save();
  c.globalAlpha = a;
  const col = state === true ? C.teal : state === false ? C.red : C.orange;
  c.fillStyle = bg || col;
  c.beginPath();
  c.arc(x, y, s, 0, 7);
  c.fill();
  if (bg) {
    c.strokeStyle = col;
    c.lineWidth = s * 0.16;
    c.stroke();
  }
  if (state === true)
    tickMark(c, x, y, s * 0.95, bg ? col : "#fff", s * 0.2);
  else if (state === false)
    xmark(c, x, y, s * 0.8, bg ? col : "#fff", s * 0.2);
  else txt(c, "؟", x, y + s * 0.06, s * 1.25, bg ? col : "#fff", { w: 800 });
  c.restore();
}

export interface CardOpts {
  r?: number;
  fill?: string;
  bd?: string;
  lw?: number;
}
export function card(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  o: CardOpts = {},
) {
  c.save();
  c.shadowColor = "rgba(32,36,42,.16)";
  c.shadowBlur = 26;
  c.shadowOffsetY = 8;
  rr(c, x, y, w, h, o.r ?? 26);
  c.fillStyle = o.fill || "#FFFFFF";
  c.fill();
  c.shadowColor = "transparent";
  if (o.bd) {
    c.strokeStyle = o.bd;
    c.lineWidth = o.lw || 3;
    c.stroke();
  }
  c.restore();
}
export function bg(c: CanvasRenderingContext2D, t: number) {
  void t;
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#F8F7F3");
  g.addColorStop(0.62, "#F2F0EA");
  g.addColorStop(1, "#E9E6DD");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.save();
  c.strokeStyle = "rgba(32,36,42,.05)";
  c.lineWidth = 1.5;
  for (let x = 60; x < W; x += 90) {
    c.beginPath();
    c.moveTo(x, 90);
    c.lineTo(x, 1000);
    c.stroke();
  }
  for (let y = 130; y < 1000; y += 90) {
    c.beginPath();
    c.moveTo(30, y);
    c.lineTo(W - 30, y);
    c.stroke();
  }
  c.restore();
  const v = c.createRadialGradient(CX, 420, 200, CX, 480, 1200);
  v.addColorStop(0, "rgba(255,255,255,.45)");
  v.addColorStop(1, "rgba(32,36,42,.07)");
  c.fillStyle = v;
  c.fillRect(0, 0, W, H);
}

/* ---------------- Shared stage pieces ---------------- */
export interface BackdropOpts {
  grid?: boolean;
  tint?: string;
}
export function backdrop(
  c: CanvasRenderingContext2D,
  t: number,
  o: BackdropOpts = {},
) {
  void t;
  c.fillStyle = C.bg;
  c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(CX, 430, 60, CX, 500, 1180);
  g.addColorStop(0, "rgba(255,255,255,.92)");
  g.addColorStop(0.55, "rgba(255,255,255,.32)");
  g.addColorStop(1, "rgba(230,226,217,.5)");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  if (o.grid !== false) {
    c.save();
    c.fillStyle = "rgba(160,164,171,.34)";
    for (let y = 92; y < 700; y += 58)
      for (let x = 74; x < 1860; x += 58) {
        c.globalAlpha = 0.14 + 0.3 * clamp(1 - Math.abs(x - CX) / 1300);
        c.beginPath();
        c.arc(x, y, 1.6, 0, 6.2832);
        c.fill();
      }
    c.restore();
  }
  const fl = c.createLinearGradient(0, 700, 0, 1080);
  fl.addColorStop(0, "rgba(233,229,221,0)");
  fl.addColorStop(0.48, "rgba(226,222,213,.5)");
  fl.addColorStop(1, "rgba(210,205,196,.9)");
  c.fillStyle = fl;
  c.fillRect(0, 700, W, 380);
  line(c, 54, 700, W - 54, 700, "rgba(160,164,171,.22)", 1.5, "butt");
  if (o.tint) {
    c.fillStyle = o.tint;
    c.fillRect(0, 0, W, H);
  }
}

export interface SheetOpts {
  a?: number;
  shadow?: boolean;
  fill?: string;
  stroke?: string;
  lw?: number;
  fold?: string;
  lines?: boolean;
  n?: number;
}
/* paper sheet with folded corner */
export function sheet(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rot = 0,
  o: SheetOpts = {},
) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) {
    c.shadowColor = "rgba(32,36,42,.18)";
    c.shadowBlur = 22;
    c.shadowOffsetY = 9;
  }
  const f = Math.min(30, h * 0.24);
  c.beginPath();
  c.moveTo(-w / 2, -h / 2);
  c.lineTo(w / 2 - f, -h / 2);
  c.lineTo(w / 2, -h / 2 + f);
  c.lineTo(w / 2, h / 2);
  c.lineTo(-w / 2, h / 2);
  c.closePath();
  c.fillStyle = o.fill || "#FFFDF7";
  c.fill();
  c.shadowColor = "transparent";
  c.strokeStyle = o.stroke || C.ink;
  c.lineWidth = o.lw || 3.5;
  c.lineJoin = "round";
  c.stroke();
  c.beginPath();
  c.moveTo(w / 2 - f, -h / 2);
  c.lineTo(w / 2 - f, -h / 2 + f);
  c.lineTo(w / 2, -h / 2 + f);
  c.fillStyle = o.fold || "#ECE7DA";
  c.fill();
  c.stroke();
  if (o.lines !== false) {
    c.strokeStyle = "rgba(32,36,42,.14)";
    c.lineWidth = 3;
    c.lineCap = "round";
    for (let i = 0; i < (o.n ?? 4); i++) {
      const yy = -h * 0.16 + i * h * 0.16;
      c.beginPath();
      c.moveTo(-w * 0.34, yy);
      c.lineTo(w * 0.3 - (i === 0 ? f * 0.8 : 0), yy);
      c.stroke();
    }
  }
  c.restore();
}

export interface BookOpts {
  rot?: number;
  a?: number;
  shadow?: boolean;
  col?: string;
}
export function book(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s = 1,
  o: BookOpts = {},
) {
  c.save();
  c.translate(x, y);
  c.rotate(o.rot || 0);
  c.scale(s, s);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) {
    c.shadowColor = "rgba(32,36,42,.22)";
    c.shadowBlur = 18;
    c.shadowOffsetY = 8;
  }
  fillRR(c, -95, -34, 190, 68, 9, o.col || C.orange, C.ink, 4);
  c.shadowColor = "transparent";
  fillRR(c, -82, -22, 164, 46, 5, "#FFF7EA", null);
  fillRR(c, -95, -34, 22, 68, 8, o.col || C.orange, C.ink, 4);
  c.strokeStyle = "rgba(32,36,42,.22)";
  c.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(-50, -10 + i * 13);
    c.lineTo(62, -10 + i * 13);
    c.stroke();
  }
  c.restore();
}

export interface PylonOpts {
  col?: string;
  col2?: string;
  a?: number;
  lw?: number;
  glow?: number;
}
export function pylon(
  c: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  topY: number,
  w: number,
  o: PylonOpts = {},
) {
  if (topY >= baseY - 2) return;
  const wb = w * 1.35;
  const wt = w * 0.62;
  const col = o.col || "#5B6470";
  const a = o.a ?? 1;
  c.save();
  c.globalAlpha = a;
  const g = c.createLinearGradient(x - wb / 2, 0, x + wb / 2, 0);
  g.addColorStop(0, col);
  g.addColorStop(0.45, o.col2 || "#76808D");
  g.addColorStop(1, "#434B56");
  c.beginPath();
  c.moveTo(x - wb / 2, baseY);
  c.lineTo(x - wt / 2 - 14, baseY - (baseY - topY) * 0.72);
  c.lineTo(x - wt / 2, topY);
  c.lineTo(x + wt / 2, topY);
  c.lineTo(x + wt / 2 + 14, baseY - (baseY - topY) * 0.72);
  c.lineTo(x + wb / 2, baseY);
  c.closePath();
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = C.ink;
  c.lineWidth = o.lw || 4;
  c.lineJoin = "round";
  c.stroke();
  line(c, x - wb * 0.3, baseY - 12, x - wt * 0.3 - 6, topY + 14, "rgba(255,255,255,.22)", 3);
  fillRR(c, x - wt / 2 - 12, topY - 12, wt + 24, 18, 6, "#3A4350", C.ink, 3.5);
  if (o.glow) {
    c.fillStyle = rgba(C.orange, o.glow * 0.8);
    c.beginPath();
    c.arc(x, topY, 12, 0, 7);
    c.fill();
  }
  c.restore();
}

export interface TagPillOpts {
  s?: number;
  col?: string;
  bg?: string;
  a?: number;
  w?: number;
  w0?: number;
  h?: number;
  shadow?: boolean;
  r?: number;
  bd?: string;
  lw?: number;
}
export function tagPill(
  c: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  o: TagPillOpts = {},
) {
  const s = o.s || 28;
  const col = o.col || "#FFFFFF";
  const bgc = o.bg || C.ink;
  c.save();
  c.globalAlpha = o.a ?? 1;
  c.font = `${o.w || 800} ${s}px ${FONT}`;
  c.direction = "rtl";
  const w = o.w0 || c.measureText(text).width + s * 1.5;
  const h = o.h || s * 1.85;
  if (o.shadow !== false) {
    c.shadowColor = "rgba(32,36,42,.18)";
    c.shadowBlur = 18;
    c.shadowOffsetY = 5;
  }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2);
  c.fillStyle = bgc;
  c.fill();
  c.shadowColor = "transparent";
  if (o.bd) {
    c.strokeStyle = o.bd;
    c.lineWidth = o.lw || 3;
    c.stroke();
  }
  c.fillStyle = col;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(text, x, y + s * 0.06);
  c.restore();
}

export function glow(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  hex: HexColor,
  a: number,
) {
  if (!(a > 0) || !(r > 0)) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(hex, a));
  g.addColorStop(0.45, rgba(hex, a * 0.42));
  g.addColorStop(1, rgba(hex, 0));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
