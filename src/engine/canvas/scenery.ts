import { C, H, W } from "./theme.ts";
import { clamp, eOut, rgba } from "./math.ts";
import {
  arrow,
  fillRR,
  label,
  line,
  poly,
  ribbon,
  rr,
  txt,
} from "./primitives.ts";
import { withComponent } from "../runtime.ts";

export interface DimHOpts {
  a?: number;
  mx?: number;
  s?: number;
  bg?: string;
  tc?: string;
}
export function dimH(
  c: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  text: string,
  col: string | null | undefined,
  o: DimHOpts = {},
) {
  col = col || C.ink;
  const a = o.a ?? 1;
  if (a <= 0.01) return;
  c.save();
  c.globalAlpha = a;
  line(c, x1, y - 16, x1, y + 16, col, 3);
  line(c, x2, y - 16, x2, y + 16, col, 3);
  arrow(c, x1 + 6, y, x2 - 6, y, col, 3, 13);
  arrow(c, x2 - 6, y, x1 + 6, y, col, 3, 13);
  const mx = o.mx ?? (x1 + x2) / 2;
  if (text)
    label(c, text, mx, y - 30, {
      s: o.s || 24,
      bg: o.bg || "#FFFFFF",
      col: o.tc || C.ink,
    });
  c.restore();
}

export interface DimVOpts {
  a?: number;
  dx?: number;
  s?: number;
}
export function dimV(
  c: CanvasRenderingContext2D,
  x: number,
  y1: number,
  y2: number,
  text: string,
  col: string | null | undefined,
  o: DimVOpts = {},
) {
  col = col || C.ink;
  if ((o.a ?? 1) <= 0.01) return;
  c.save();
  c.globalAlpha *= o.a ?? 1;
  line(c, x - 14, y1, x + 14, y1, col, 3);
  line(c, x - 14, y2, x + 14, y2, col, 3);
  arrow(c, x, y1 + 6, x, y2 - 6, col, 3, 13);
  arrow(c, x, y2 - 6, x, y1 + 6, col, 3, 13);
  if (text)
    label(c, text, x + (o.dx ?? -64), (y1 + y2) / 2, { s: o.s || 23 });
  c.restore();
}

export interface ValleyOpts {
  rim?: number;
  ch1?: string;
  ch2?: string;
  ch3?: string;
  land?: string;
  top?: boolean;
}
export function valley(
  c: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  o: ValleyOpts = {},
) {
  const rim = o.rim ?? 610;
  const g = c.createLinearGradient(0, rim, 0, H);
  g.addColorStop(0, o.ch1 || "#EFECE4");
  g.addColorStop(0.55, o.ch2 || "#E4E0D6");
  g.addColorStop(1, o.ch3 || "#C8C3B6");
  c.fillStyle = g;
  c.fillRect(x0, rim - 1, x1 - x0, H - rim + 1);
  c.save();
  c.strokeStyle = "rgba(32,36,42,.06)";
  c.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / 9;
    c.beginPath();
    c.moveTo(x, rim + 14);
    c.lineTo(x + 14, H);
    c.stroke();
  }
  c.restore();
  const land = o.land || "#DAD4C8";
  c.fillStyle = land;
  c.fillRect(0, rim, x0, H - rim);
  c.fillRect(x1, rim, W - x1, H - rim);
  const gl = c.createLinearGradient(x0 - 70, 0, x0, 0);
  gl.addColorStop(0, "rgba(32,36,42,0)");
  gl.addColorStop(1, "rgba(32,36,42,.16)");
  c.fillStyle = gl;
  c.fillRect(x0 - 70, rim, 70, H - rim);
  const gr = c.createLinearGradient(x1, 0, x1 + 70, 0);
  gr.addColorStop(0, "rgba(32,36,42,.16)");
  gr.addColorStop(1, "rgba(32,36,42,0)");
  c.fillStyle = gr;
  c.fillRect(x1, rim, 70, H - rim);
  c.fillStyle = "rgba(32,36,42,.07)";
  for (let y = rim + 46; y < H; y += 64) {
    c.fillRect(0, y, x0 - 6, 2.5);
    c.fillRect(x1 + 6, y, W - x1 - 6, 2.5);
  }
  line(c, x0, rim, x0, H, C.ink, 4.5);
  line(c, x1, rim, x1, H, C.ink, 4.5);
  if (o.top !== false) {
    fillRR(c, 0, rim - 12, x0 + 2, 12, 0, "#C9C2B2", C.ink, 4);
    fillRR(c, x1 - 2, rim - 12, W - x1 + 2, 12, 0, "#C9C2B2", C.ink, 4);
  }
}

export interface WaterOpts {
  bottom?: number;
  top?: string;
  bot?: string;
  v?: number;
}
export function water(
  c: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  level: number,
  t: number,
  o: WaterOpts = {},
) {
  const bottom = o.bottom ?? H;
  const w = x1 - x0;
  const g = c.createLinearGradient(0, level, 0, bottom);
  g.addColorStop(0, o.top || "#A8D5E2");
  g.addColorStop(1, o.bot || "#6FAFC6");
  c.save();
  c.beginPath();
  c.rect(x0, level - 10, w, bottom - level + 12);
  c.clip();
  c.fillStyle = g;
  c.fillRect(x0, level, w, bottom - level);
  c.beginPath();
  c.moveTo(x0, level);
  for (let x = x0; x <= x1; x += 16)
    c.lineTo(
      x,
      level +
        Math.sin(x * 0.022 + t * 1.7) * 4 +
        Math.sin(x * 0.05 - t * 2.3) * 2,
    );
  c.lineTo(x1, bottom);
  c.lineTo(x0, bottom);
  c.closePath();
  c.fillStyle = o.top || "#A8D5E2";
  c.fill();
  c.beginPath();
  c.moveTo(x0, level);
  for (let x = x0; x <= x1; x += 16)
    c.lineTo(
      x,
      level +
        Math.sin(x * 0.022 + t * 1.7) * 4 +
        Math.sin(x * 0.05 - t * 2.3) * 2,
    );
  c.strokeStyle = "rgba(255,255,255,.75)";
  c.lineWidth = 3;
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,.34)";
  c.lineWidth = 2.5;
  for (let i = 0; i < 9; i++) {
    const yy = level + 26 + ((i * 47) % Math.max(60, bottom - level - 30));
    const xx = x0 + ((i * 173 + t * 46 * (o.v ?? 1)) % (w + 160)) - 80;
    c.beginPath();
    c.moveTo(xx, yy);
    c.quadraticCurveTo(xx + 30, yy - 6, xx + 62, yy);
    c.stroke();
  }
  c.restore();
}

export interface TruckOpts {
  rot?: number;
  a?: number;
  shadow?: boolean;
  body?: string;
  cab?: string;
  spin?: number;
  wings?: number;
  prop?: number;
}
export function truck(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s = 1,
  o: TruckOpts = {},
) {
  const part = <T>(key: string, name: string, draw: () => T) =>
    withComponent(c, key, name, draw);
  c.save();
  c.translate(x, y);
  c.rotate(o.rot || 0);
  c.scale(s, s);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) {
    part("truck-shadow", "Truck shadow", () => {
      c.fillStyle = "rgba(32,36,42,.16)";
      c.beginPath();
      c.ellipse(0, 3, 104, 9, 0, 0, 7);
      c.fill();
    });
  }
  part("truck-chassis", "Chassis", () => {
    c.fillStyle = C.ink;
    rr(c, -92, -32, 184, 11, 4);
    c.fill();
  });
  part("truck-body", "Truck body", () => {
    fillRR(c, -102, -112, 106, 82, 9, o.body || "#EBE6DB", C.ink, 4.5);
    c.fillStyle = "rgba(32,36,42,.08)";
    c.fillRect(-96, -66, 94, 3);
    fillRR(c, -90, -100, 26, 18, 5, C.orange, null);
  });
  part("truck-cab", "Cab", () => {
    fillRR(c, 8, -96, 86, 66, 11, o.cab || C.orange, C.ink, 4.5);
    fillRR(c, 44, -89, 40, 25, 6, "#CDE9F0", C.ink, 3);
    fillRR(c, 13, -57, 76, 9, 3, "rgba(32,36,42,.18)", null);
    fillRR(c, 88, -56, 10, 9, 3, "#FFF3C4", C.ink, 2.5);
  });
  const spin = o.spin || 0;
  for (const wx of [-62, 64]) {
    part("truck-wheel", "Wheel", () => {
      c.fillStyle = C.ink;
      c.beginPath();
      c.arc(wx, -25, 25, 0, 7);
      c.fill();
      c.fillStyle = "#B9BEC6";
      c.beginPath();
      c.arc(wx, -25, 10, 0, 7);
      c.fill();
      c.save();
      c.translate(wx, -25);
      c.rotate(spin);
      c.strokeStyle = C.ink;
      c.lineWidth = 4;
      c.lineCap = "round";
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        const aa = k * 2.094;
        c.moveTo(Math.cos(aa) * 11, Math.sin(aa) * 11);
        c.lineTo(Math.cos(aa) * 21, Math.sin(aa) * 21);
        c.stroke();
      }
      c.restore();
    });
  }
  if (o.wings) {
    part("truck-wings", "Wings", () =>
      drawTruckWings(c, o.wings!, o.prop || 0),
    );
  }
  c.restore();
}

export function drawTruckWings(
  c: CanvasRenderingContext2D,
  w: number,
  prop: number,
) {
  const e = eOut(w);
  const span = 128 * e;
  c.save();
  c.lineJoin = "round";
  c.lineCap = "round";
  /* tail fin + stabilizer */
  c.fillStyle = "#B7C2CC";
  c.strokeStyle = C.ink;
  c.lineWidth = 4;
  poly(
    c,
    [
      [-104, -112],
      [-92, -154 * e - 112 * (1 - e)],
      [-70, -112],
    ],
    "#B7C2CC",
    C.ink,
    4,
  );
  fillRR(c, -124, -118, 58, 9, 4, "#B7C2CC", C.ink, 3);
  /* one clean high wing */
  c.beginPath();
  c.moveTo(-span, -114);
  c.quadraticCurveTo(-span * 0.55, -130, 0, -128);
  c.quadraticCurveTo(span * 0.55, -130, span, -114);
  c.quadraticCurveTo(span * 0.72, -102, 0, -104);
  c.quadraticCurveTo(-span * 0.72, -102, -span, -114);
  c.closePath();
  c.fillStyle = "#C7D0D7";
  c.fill();
  c.strokeStyle = C.ink;
  c.lineWidth = 5;
  c.stroke();
  /* orange leading-edge stripe */
  c.save();
  c.globalAlpha = 0.9;
  c.beginPath();
  c.moveTo(-span * 0.92, -116);
  c.quadraticCurveTo(0, -134, span * 0.92, -116);
  c.strokeStyle = C.orange;
  c.lineWidth = 7;
  c.stroke();
  c.restore();
  for (const tx of [-span, span]) {
    c.fillStyle = C.orange;
    c.beginPath();
    c.arc(tx, -114, 8, 0, 7);
    c.fill();
    c.strokeStyle = C.ink;
    c.lineWidth = 3;
    c.stroke();
  }
  /* engine nacelles and props */
  for (const px of [-span * 0.5, span * 0.5]) {
    c.save();
    c.translate(px, -118);
    fillRR(c, -16, -14, 32, 30, 9, "#3A4350", C.ink, 4);
    fillRR(c, -11, -9, 22, 10, 4, "#C9D1DA", null, 0);
    c.translate(0, 22);
    c.rotate(prop);
    c.fillStyle = "rgba(32,36,42,.16)";
    c.beginPath();
    c.ellipse(0, 0, 36 * e, 8, 0, 0, 7);
    c.fill();
    c.strokeStyle = C.ink;
    c.lineWidth = 5;
    c.lineCap = "round";
    for (let k = 0; k < 2; k++) {
      const aa = (k * Math.PI) / 2;
      c.beginPath();
      c.moveTo(Math.cos(aa) * 22, Math.sin(aa) * 22);
      c.lineTo(-Math.cos(aa) * 22, -Math.sin(aa) * 22);
      c.stroke();
    }
    c.fillStyle = C.orange;
    c.beginPath();
    c.arc(0, 0, 6, 0, 7);
    c.fill();
    c.restore();
  }
  c.restore();
}

export interface BeamIOpts {
  sag?: number;
  tf?: number;
  tw?: number;
  flange?: string;
  web?: string;
  stroke?: string;
  lw?: number;
}
export function beamI(
  c: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  yTop: number,
  depth: number,
  o: BeamIOpts = {},
) {
  const sag = o.sag || 0;
  const tf = Math.min(o.tf ?? Math.max(9, depth * 0.22), depth * 0.45);
  const curve = (x: number) => {
    const u = (x - x0) / (x1 - x0);
    return sag * 4 * u * (1 - u);
  };
  const fl = o.flange || "#5E6876";
  const wb = o.web || "#7C8794";
  const st = o.stroke || C.ink;
  const lw = o.lw || 3.5;
  ribbon(
    c,
    x0,
    x1,
    (x) => yTop + curve(x) + tf,
    (x) => yTop + depth + curve(x) - tf,
    wb,
    null,
    0,
    34,
  );
  ribbon(
    c,
    x0,
    x1,
    (x) => yTop + curve(x),
    (x) => yTop + depth + curve(x),
    null,
    st,
    lw,
  );
  ribbon(
    c,
    x0,
    x1,
    (x) => yTop + curve(x),
    (x) => yTop + curve(x) + tf,
    fl,
    st,
    lw,
  );
  ribbon(
    c,
    x0,
    x1,
    (x) => yTop + depth + curve(x) - tf,
    (x) => yTop + depth + curve(x),
    fl,
    st,
    lw,
  );
  const xm = (x0 + x1) / 2;
  line(
    c,
    xm,
    yTop + curve(xm) + tf,
    xm,
    yTop + depth + curve(xm) - tf,
    rgba("#20242A", 0.16),
    2,
  );
  return curve;
}

export interface DeckSideOpts {
  slab?: number;
  girder?: boolean;
  tf?: number;
  tw?: number;
  flange?: string;
  web?: string;
  lw?: number;
  concrete?: string;
  road?: boolean;
}
export function deckSide(
  c: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  yTop: number,
  depth: number,
  sag: number,
  o: DeckSideOpts = {},
) {
  const sl = o.slab ?? Math.max(12, depth * 0.24);
  const curve = (x: number) => {
    const u = (x - x0) / (x1 - x0);
    return sag * 4 * u * (1 - u);
  };
  if (o.girder !== false) {
    beamI(c, x0 + 2, x1 - 2, yTop + sl, depth - sl, {
      sag,
      tf: o.tf,
      tw: o.tw,
      flange: o.flange || "#5E6876",
      web: o.web || "#7C8794",
      lw: o.lw,
    });
  }
  ribbon(
    c,
    x0,
    x1,
    (x) => yTop + curve(x),
    (x) => yTop + sl + curve(x),
    o.concrete || C.concrete,
    C.ink,
    o.lw || 3.5,
  );
  if (o.road !== false) {
    ribbon(
      c,
      x0,
      x1,
      (x) => yTop + curve(x) - 4,
      (x) => yTop + curve(x) + 1,
      "#3A3F47",
      null,
      0,
    );
  }
  return curve;
}

export interface GaugeOpts {
  bd?: string;
  col?: string;
  label?: string;
  ls?: number;
  val?: string;
}
export function gauge(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  v: number,
  o: GaugeOpts = {},
) {
  v = clamp(v, 0, 1);
  fillRR(c, x, y, w, h, w / 2, "#FFFFFF", o.bd || C.ink, 3.5);
  const col = o.col || (v > 0.78 ? C.red : v > 0.5 ? C.orange : C.teal);
  const ih = Math.max(w * 0.2, (h - 14) * v);
  c.save();
  rr(c, x + 7, y + 7, w - 14, h - 14, (w - 14) / 2);
  c.clip();
  c.fillStyle = col;
  c.fillRect(x, y + h - 7 - ih, w, ih);
  c.restore();
  if (o.label)
    label(c, o.label, x + w / 2, y + h + 34, { s: o.ls || 22 });
  if (o.val) txt(c, o.val, x + w / 2, y - 34, 28, col, { w: 800 });
}
export function sun(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  t: number,
  a = 1,
) {
  c.save();
  c.globalAlpha = a;
  c.strokeStyle = rgba(C.orange, 0.5);
  c.lineWidth = 7;
  c.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const aa = (i * Math.PI) / 6 + t * 0.18;
    c.beginPath();
    c.moveTo(x + Math.cos(aa) * (r + 16), y + Math.sin(aa) * (r + 16));
    c.lineTo(x + Math.cos(aa) * (r + 36), y + Math.sin(aa) * (r + 36));
    c.stroke();
  }
  c.fillStyle = "#FFB21A";
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.fillStyle = "rgba(255,255,255,.28)";
  c.beginPath();
  c.arc(x - r * 0.28, y - r * 0.28, r * 0.42, 0, 7);
  c.fill();
  c.restore();
}
export function clockFace(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  t: number,
  a = 1,
) {
  c.save();
  c.globalAlpha = a;
  c.translate(x, y);
  fillRR(c, -r, -r, r * 2, r * 2, r, "#FFFFFF", C.ink, 7);
  c.strokeStyle = C.ink;
  c.lineWidth = 5;
  c.lineCap = "round";
  for (let i = 0; i < 12; i++) {
    const aa = (i * Math.PI) / 6;
    c.beginPath();
    c.moveTo(Math.cos(aa) * r * 0.78, Math.sin(aa) * r * 0.78);
    c.lineTo(Math.cos(aa) * r * 0.88, Math.sin(aa) * r * 0.88);
    c.stroke();
  }
  const am = (t * 0.09) % (Math.PI * 2);
  const ah = (t * 0.018) % (Math.PI * 2);
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(Math.cos(ah - 1.57) * r * 0.45, Math.sin(ah - 1.57) * r * 0.45);
  c.stroke();
  c.strokeStyle = C.orange;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(Math.cos(am - 1.57) * r * 0.72, Math.sin(am - 1.57) * r * 0.72);
  c.stroke();
  c.fillStyle = C.ink;
  c.beginPath();
  c.arc(0, 0, 9, 0, 7);
  c.fill();
  c.restore();
}
