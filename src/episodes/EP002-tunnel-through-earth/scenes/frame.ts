// @ts-nocheck
import type { NarrationManifest, Scene, SceneDraw } from "../../../engine/types.ts";
import { clamp, seg, lerp, rnd, mixHex, smooth } from "../../../engine/canvas/math.ts";
import { cut } from "../views.ts";
import { sceneIndexAt } from "../../../engine/timeline.ts";
import { withComponent, withGroup } from "../../../engine/runtime.ts";
import narrationData from "../narration.json";

const narration = narrationData as unknown as NarrationManifest;

// Narration scenes are ordered hook, s1..s9, race, s10, s11; the film's
// drawing code addresses the original visual indices plus hook (11) and race (12).
const VISUAL_INDEX = [11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 12, 9, 10];

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (value: number) =>
  pad(Math.floor(value / 60)) + ":" + pad(Math.floor(value % 60));

export interface FilmTiming {
  i: number;
  n: number;
  s: Scene;
  beat: Scene["beats"][number];
  sceneT: number;
  left: number;
  p: number;
  b: number;
  t: number;
}

export function filmTimingAt(t: number): FilmTiming {
  const clamped = clamp(
    Number.isFinite(t) ? t : 0,
    0,
    narration.total - 0.001,
  );
  const n = sceneIndexAt(narration, clamped);
  const s = narration.scenes[n];
  const beat = s.beats.find((item) => item.end > clamped) ?? s.beats[s.beats.length - 1];
  const beatIndex = s.beats.indexOf(beat);
  return {
    i: VISUAL_INDEX[n] ?? n,
    n,
    s,
    beat,
    sceneT: clamped - s.start,
    left: s.end - clamped,
    p: (clamped - s.start) / Math.max(0.001, s.end - s.start),
    b:
      beatIndex +
      Math.min(
        1,
        (clamped - beat.start) / Math.max(0.001, beat.end - beat.start),
      ),
    t: clamped,
  };
}

const ink = "#202831",
  orange = "#ff821c",
  red = "#ff5144",
  white = "#fff",
  blue = "#72c5f5",
  green = "#89d477",
  pi = Math.PI;

export function drawFilm(
  ctx: CanvasRenderingContext2D,
  timing: FilmTiming,
  thumb = false,
) {
  const { i, n: sceneN, s: scene, p, b, beat, sceneT, left, t } = timing;
  const c = ctx;
  c.lineJoin = "round";
  c.lineCap = "round";
  c.fillStyle = "#fffefa";
  c.fillRect(-40, -40, 1040, 620);
  function paint(q, f, s, w) {
    if (f) {
      c.fillStyle = f;
      c.fill(q);
    }
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = w;
      c.stroke(q);
    }
  }
  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index++) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }
  function path(d, f = null, s = ink, w = 3) {
    return withComponent(
      c,
      `path-${hashString(String(d))}-${String(f ?? "none")}-${String(s ?? "none")}`,
      "Shape",
      () => paint(new Path2D(d), f, s, w),
    );
  }
  function rawCircle(x, y, r, f, s = ink, w = 3) {
    const q = new Path2D();
    q.arc(x, y, Math.max(0, r), 0, 2 * pi);
    paint(q, f, s, w);
    return q;
  }
  function circle(x, y, r, f, s = ink, w = 3) {
    return withComponent(
      c,
      `circle-${String(f ?? "none")}-${String(s ?? "none")}`,
      "Circle",
      () => rawCircle(x, y, r, f, s, w),
    );
  }
  function group(x, y, z, a, fn) {
    return withGroup(c, "group", "Group", () => {
      c.save();
      try {
        c.translate(x, y);
        c.scale(z, z);
        c.rotate(a);
        fn();
      } finally {
        c.restore();
      }
    });
  }
  function line(x, y, X, Y, s = ink, w = 3) {
    path(`M${x} ${y}L${X} ${Y}`, null, s, w);
  }
  function arrow(x, y, X, Y, s = ink, w = 4) {
    line(x, y, X, Y, s, w);
    group(X, Y, 1, Math.atan2(Y - y, X - x), () =>
      path("M-12 -7L0 0L-12 7", null, s, w),
    );
  }
  function text(str, x, y, size = 25, color = ink) {
    return withComponent(c, `text-${size}`, `Text · ${str}`, () => {
      c.fillStyle = color;
      c.font = `800 ${size}px Cairo,Arial`;
      c.textAlign = "center";
      c.direction = /[ء-ي]/.test(str) ? "rtl" : "ltr";
      c.fillText(str, x, y);
    });
  }
  // a short camera shake and a white flash on the beats that hit something
  const hits = [[1, 5.5, 4], [2, 6, 4.5], [3, 6.1, 5.5], [8, 3.7, 5], [10, 4.9, 3.5], [11, 1.05, 5], [11, 4.0, 4], [11, 5.0, 3.5], [6, 3.0, 6.5], [3, 5.0, 4.5], [12, 6.3, 4], [9, 8.55, 3.5], [10, 0.02, 3], [2, 4.0, 3]];
  let shakeFrame = false;
  let shake = 0;
  let flash = 0;
  for (const [si, sb, amp] of hits)
    if (i === si && b >= sb) {
      shake = Math.max(shake, amp * Math.exp(-(b - sb) * 2.4));
      flash = Math.max(flash, 0.3 * Math.exp(-(b - sb) * 4));
    }
  if (!thumb) {
    const ox = (t * 5) % 22,
      oy = (t * 3) % 22;
    for (let x = 0; x < 982; x += 22)
      for (let y = 0; y < 562; y += 22)
        rawCircle(x + 7 - ox, y + 6 - oy, 1.15, "#dadbd8", null);
  }
  if (shake > 0.05 && !thumb) {
    c.save();
    c.translate(Math.sin(t * 71) * shake, Math.cos(t * 59) * shake * 0.8);
    shakeFrame = true;
  }
  // slow push-in per scene, with a small punch on every impact
  let zoomed = false;
  if (!thumb) {
    const z = 1 + 0.03 * p + shake * 0.0045;
    c.save();
    c.translate(480, 270);
    c.scale(z, z);
    c.translate(-480, -270);
    zoomed = true;
  }
  function star(x, y, r) {
    const tw = 0.82 + 0.18 * Math.sin(t * 2.1 + x * 0.05);
    group(x, y, r * tw, Math.sin(t * 1.1 + y * 0.02) * 0.13, () =>
      path(
        "M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10",
        "#ffd360",
        ink,
        1.8,
      ),
    );
  }
  function cloud(x, y, s) {
    group(x + Math.sin(t * 0.3 + x) * 10, y, s, 0, () => {
      path(
        "M-47 8Q-48 -8 -29 -9C-28 -36 12 -41 19 -15Q35 -20 40 -7Q55 -7 56 8Z",
        "#e4f2fc",
        ink,
        2.5,
      );
      path(
        "M-42 1Q-40 -8 -24 -5C-25 -31 11 -37 16 -10Q34 -15 35 -2Q47 -4 50 2Z",
        white,
        null,
      );
      line(-31, 17, 4, 17, ink, 2);
      line(13, 17, 23, 17, ink, 2);
    });
  }
  // speed streaks: the faster the fall, the longer and brighter they get
  function streaks(y, strength, dir = -1) {
    if (strength <= 0.04) return;
    c.save();
    c.beginPath();
    c.rect(-21, -182, 42, 364);
    c.clip();
    for (let j = 0; j < 26; j++) {
      const x = rnd(j + 7) * 38 - 19,
        ph = (rnd(j + 3) + t * (0.5 + strength * 2)) % 1,
        len = 18 + 88 * strength * (0.35 + rnd(j)),
        yy = y + dir * (16 + ph * 190);
      c.strokeStyle = `rgba(38,52,67,${0.06 + 0.24 * strength * (1 - ph)})`;
      c.lineWidth = 1.5 + 1.8 * strength;
      c.beginPath();
      c.moveTo(x, yy);
      c.lineTo(x, yy + dir * len);
      c.stroke();
    }
    c.restore();
  }
  // drill debris: a few chips thrown out of the cutting head
  function dust(x, y, s = 1, spread = 44) {
    for (let j = 0; j < 14; j++) {
      const ph = (rnd(j + 11) + t * 0.85) % 1,
        a = rnd(j + 5) * 2 * pi,
        r = spread * ph;
      c.fillStyle = `rgba(122,104,88,${0.34 * (1 - ph)})`;
      c.beginPath();
      c.arc(
        x + Math.cos(a) * r * 0.55,
        y + Math.sin(a) * r * 0.32 + ph * 20,
        (2 + rnd(j) * 2.6) * s * (1 - ph * 0.45),
        0,
        2 * pi,
      );
      c.fill();
    }
  }
  // soft radial bloom, used for the heat of the core
  function glow(x, y, r, rgb, strength) {
    if (strength <= 0.01) return;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${0.55 * strength})`);
    g.addColorStop(0.55, `rgba(${rgb},${0.22 * strength})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * pi);
    c.fill();
  }
  // radiating heat rings, reads as an incandescent core
  function heat(x, y, r0, strength) {
    if (strength <= 0.02) return;
    for (let j = 0; j < 3; j++) {
      const ph = (t * 0.32 + j / 3) % 1;
      c.strokeStyle = `rgba(255,203,128,${0.55 * strength * (1 - ph)})`;
      c.lineWidth = 2.5 + 4.5 * (1 - ph);
      c.beginPath();
      c.arc(x, y, r0 * (0.4 + ph * 0.95), 0, 2 * pi);
      c.stroke();
    }
  }
  // ------------------------------------------------------------------
  // Expanded cut: stickers, gauges, confetti and the two new scenes.
  // ------------------------------------------------------------------
  const back = (u) => {
    u = clamp(u);
    const s = 1.70158;
    return 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2;
  };
  // 0 -> 1 -> 0 window with soft in / out edges
  const win = (v, a, z, d = 0.28) => clamp((v - a) / d) * clamp((z - v) / d);
  const rr = (x, y, w, h, r) =>
    `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const arDigits = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  let eyv = 0; // vertical position of the falling volunteer, shared with extras()
  function rtext(str, x, y, size = 22, color = ink) {
    return withComponent(c, `text-r-${size}`, `Text · ${str}`, () => {
      c.fillStyle = color;
      c.font = `800 ${size}px Cairo,Arial`;
      c.textAlign = "right";
      c.direction = /[ء-ي]/.test(str) ? "rtl" : "ltr";
      c.fillText(str, x, y);
    });
  }
  // a hand-drawn "sticker" that pops in with a little overshoot
  function sticker(str, x, y, u, o = {}) {
    if (!str || u <= 0.02) return;
    const { size = 22, fill = white, color = ink, tilt = -0.03, shadow = orange } = o;
    c.font = `800 ${size}px Cairo,Arial`;
    const w = c.measureText(str).width + 38,
      h = size + 24;
    group(x, y, Math.max(0.001, back(u)), tilt + 0.018 * Math.sin(t * 4 + x * 0.03), () => {
      path(rr(-w / 2 + 5, -h / 2 + 6, w, h, 13), shadow, null);
      path(rr(-w / 2, -h / 2, w, h, 13), fill, ink, 3);
      text(str, 0, size * 0.36, size, color);
    });
  }
  function bar(x, y, w, h, f, col) {
    path(rr(x, y - h, w, h, 6), white, ink, 3);
    const hh = h * clamp(f);
    if (hh > 2) path(rr(x, y - hh, w, hh, 6), col, ink, 3);
  }
  function thermo(x, y, v, h = 190) {
    path(rr(x - 12, y - h, 24, h + 8, 12), white, ink, 3.5);
    const hh = h * clamp(v);
    c.fillStyle = red;
    c.fillRect(x - 6, y - hh, 12, hh + 12);
    for (let j = 0; j <= 5; j++) line(x + 17, y - (h * j) / 5, x + 27, y - (h * j) / 5, ink, 2.4);
    circle(x, y + 18, 25, red, ink, 3.5);
    circle(x - 7, y + 10, 6, "#ffffff90", null);
  }
  function confetti(x, y, u, n = 46, spread = 280) {
    if (u <= 0 || u >= 1) return;
    const cols = [orange, red, blue, green, "#ffd360"];
    for (let j = 0; j < n; j++) {
      const a = -pi / 2 + (rnd(j + 40) - 0.5) * 2.7,
        sp = spread * (0.35 + rnd(j + 7) * 0.65),
        px = x + Math.cos(a) * sp * u,
        py = y + Math.sin(a) * sp * u + 430 * u * u;
      group(px, py, 1, rnd(j) * 6 + u * 12 * (rnd(j + 2) - 0.5), () => {
        c.globalAlpha = clamp(1 - u * u);
        c.fillStyle = cols[j % 5];
        c.fillRect(-4.5, -2.8, 9, 5.6);
        c.globalAlpha = 1;
      });
    }
  }
  function spring(x, y0, y1, coils = 9, w = 20) {
    let d = `M${x} ${y0}L${x} ${y0 + 8}`;
    const n = coils * 2,
      span = y1 - y0 - 16;
    for (let j = 0; j < n; j++) d += `L${x + (j % 2 ? w : -w)} ${y0 + 8 + (span * (j + 0.5)) / n}`;
    d += `L${x} ${y1 - 8}L${x} ${y1}`;
    path(d, null, ink, 4);
  }
  // comic burst behind exclamations
  function starburst(x, y, r, u, fill = "#ffd360") {
    if (u <= 0.02) return;
    let d = "";
    for (let j = 0; j < 16; j++) {
      const a = (j / 16) * 2 * pi,
        rad = j % 2 ? r * 0.62 : r;
      d += (j ? "L" : "M") + Math.cos(a) * rad + " " + Math.sin(a) * rad;
    }
    group(x, y, Math.max(0.001, back(u)), Math.sin(t * 8) * 0.04, () => path(d + "Z", fill, ink, 3.5));
  }
  // radial speed lines used as a punchy background
  function burstLines(x, y, alpha, r0 = 150) {
    if (alpha <= 0.01) return;
    for (let j = 0; j < 34; j++) {
      const a = (j / 34) * 2 * pi + t * 0.12,
        r1 = r0 + rnd(j + 5) * 120,
        r2 = r1 + 80 + rnd(j) * 360;
      c.strokeStyle = `rgba(255,130,28,${(alpha * (0.1 + rnd(j + 9) * 0.16)).toFixed(3)})`;
      c.lineWidth = 3 + rnd(j + 3) * 7;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
      c.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2);
      c.stroke();
    }
  }
  function stopwatch(x, y, s, label, color = ink, ring = 0) {
    group(x, y, s, 0, () => {
      path("M-25 -131H25V-109H-25Z", orange);
      circle(0, 0, 110, white, ink, 5);
      if (ring > 0) {
        c.strokeStyle = "#ff821c80";
        c.lineWidth = 7;
        c.beginPath();
        c.arc(0, 0, 121, -pi / 2, -pi / 2 + 2 * pi * ring);
        c.stroke();
      }
      for (let j = 0; j < 12; j++) group(0, 0, 1, (j * pi) / 6, () => line(0, -99, 0, -88));
      text(label, 0, 15, 47, color);
      line(-24, 44, 24, 44, orange, 6);
    });
  }
  // piecewise-linear lookup for the depth gauges
  function interp(table, x) {
    for (let j = 1; j < table.length; j++)
      if (x <= table[j][0]) {
        const [a, ya] = table[j - 1],
          [z, yz] = table[j];
        return ya + ((x - a) / (z - a)) * (yz - ya);
      }
    return table[table.length - 1][1];
  }
  const TEMP = [[0, 15], [35, 650], [2900, 3700], [5150, 5000], [6371, 5400]];
  const PRESS = [[0, 1], [35, 10000], [2900, 1360000], [5150, 3300000], [6371, 3640000]];
  // true gravity profile, schematic PREM-like (R = 1)
  const PREM = [[0, 0], [0.1, 2.3], [0.19, 4.4], [0.3, 6.5], [0.4, 8.2], [0.546, 10.68], [0.65, 10.35], [0.8, 9.9], [0.9, 9.78], [1, 9.82]];
  const fmt = (n) => Math.round(n).toLocaleString("en-US");

  // ---------------- new scene: cold open ----------------
  function hook() {
    const ph = b < 1 ? 0 : ((b - 1) * pi) / 2,
      gy = -150 * Math.cos(ph),
      gx = lerp(480, 285, seg(b, 3, 3.5)),
      open = back(b * 1.5);
    const speed = Math.abs(Math.sin(ph));
    if (!thumb) burstLines(gx, 275, 0.6 + 0.4 * Math.sin(t * 3), 170);
    group(gx, 285, 0.94 * Math.max(0.001, open), 0, () => {
      globe();
      c.save();
      const q = new Path2D();
      q.arc(0, 0, 163, 0, 2 * pi);
      c.clip(q);
      const cut = seg(b, 0.3, 1.0);
      path(`M-16 -170V${-170 + 340 * cut}H16V-170Z`, white, null);
      for (const d of [-16, 16]) line(d, -170, d, -170 + 340 * cut, ink, 4);
      if (b >= 1) {
        c.save();
        const tq = new Path2D();
        tq.rect(-16, -170, 32, 340);
        c.clip(tq);
        streaks(gy, Math.max(0, speed - 0.1), 1);
        c.restore();
        if (Math.abs(gy) > 12) arrow(34, gy, 34, gy * 0.38, orange, 5);
        person(0, gy + 24, 0.55, Math.sin(t * 3.1) * 0.08 * speed, true);
      }
      c.restore();
      circle(0, 0, 165, null, ink, 4.5);
    });
    sticker("ماذا لو…؟", 480, 52, win(b, 0.05, 1.8), { size: 38, tilt: -0.04 });
    sticker("قفزنا!", 215, 150, win(b, 1.1, 2.0), { size: 30, tilt: -0.1, fill: "#fff3e3" });
    sticker("بلا مظلة", 760, 150, win(b, 1.35, 2.0), { size: 24, tilt: 0.08 });
    sticker("هل سنحترق؟", 180, 190, win(b, 2.0, 3.0), { size: 28, tilt: -0.08 });
    sticker("هل سنعلق؟", 785, 215, win(b, 2.33, 3.0), { size: 28, tilt: 0.07 });
    sticker("أم سنخرج؟", 190, 400, win(b, 2.66, 3.0), { size: 28, tilt: 0.06 });
    // right-hand reading panel
    const px = 735;
    c.globalAlpha = win(b, 3.0, 4.0, 0.3);
    if (c.globalAlpha > 0.02) {
      sticker("الجاذبية", px, 110, 1, { size: 30 });
      text((9.81 * Math.abs(gy / 150)).toFixed(1), px, 245, 92, orange);
      text("m/s²", px, 300, 34);
      bar(px - 14, 440, 28, 110, Math.abs(gy / 150), orange);
    }
    c.globalAlpha = win(b, 4.0, 5.0, 0.3);
    if (c.globalAlpha > 0.02) {
      sticker("السرعة", px, 110, 1, { size: 30 });
      text((7.91 * speed).toFixed(2), px, 245, 84, red);
      text("km/s", px, 300, 34);
      if (speed > 0.93) starburst(px + 105, 170, 38, 1);
    }
    c.globalAlpha = win(b, 5.0, 6.01, 0.3);
    if (c.globalAlpha > 0.02) {
      const jit = b > 5.7 ? Math.sin(t * 60) * 4 : 0;
      const label = b < 5.35 ? "42:12" : b < 5.7 ? "38:11" : "؟؟:؟؟";
      stopwatch(px + jit, 250, 0.82, label, b < 5.7 ? ink : red, 0.5 + 0.5 * seg(b, 5, 5.9));
    }
    c.globalAlpha = 1;
    sticker("٤ دقائق ضاعت!", px, 430, win(b, 5.45, 6.01), { size: 26, tilt: -0.05, fill: "#ffe2de" });
    sticker("لا تغادر قبل النهاية!", 480, 48, win(b, 5.55, 6.01), { size: 28, tilt: 0.03 });
  }

  // ---------------- new scene: the race ----------------
  function race() {
    const lanes = [
      { name: "ماشٍ", speed: "٥ كم/س", time: "٥ أشهر", y: 124, need: 240480 },
      { name: "سيارة", speed: "١٠٠ كم/س", time: "٨ أيام", y: 212, need: 12000 },
      { name: "طائرة", speed: "٩٠٠ كم/س", time: "٢٢ ساعة", y: 300, need: 1332 },
      { name: "متطوّعنا", speed: "بلا محرك", time: "؟؟؟", y: 388, need: 42 },
    ];
    const u = seg(b, 6, 6.95),
      tau = Math.pow(240480, u);
    // opening: the globe and the distance
    const intro0 = 1 - seg(b, 0.85, 1.25);
    if (intro0 > 0.01) {
      c.globalAlpha = intro0;
      group(480, 300, 0.62, 0, globe);
      person(392, 143, 0.9, -0.5, true);
      flag(578, 440, 2.65);
      c.setLineDash([8, 8]);
      path("M420 118Q760 80 760 300Q760 470 600 455", null, ink, 4);
      c.setLineDash([]);
      c.globalAlpha = 1;
      sticker("≈ ٢٠٬٠٠٠ كم", 745, 190, back(b * 2), { size: 34, tilt: 0.05 });
    }
    if (b >= 0.85 && b < 5)
      sticker("سباق إلى الجانب الآخر", 480, 36, win(b, 0.85, 5.0), { size: 26, tilt: -0.02 });
    lanes.forEach((L, k) => {
      const appear = (b - (k + 0.9)) * 1.7,
        show = back(appear);
      if (appear <= 0) return;
      const prog = b < 6 ? 0 : clamp(tau / L.need),
        done = prog >= 1,
        bob = prog > 0 && !done ? Math.sin(t * 14 + k) * 2.5 : 0;
      c.globalAlpha = clamp(appear);
      group(0, (1 - clamp(show)) * 46, 1, 0, () => {
        path(rr(236, L.y - 56, 650, 76, 18), k === 3 ? "#fff3e3" : "#f4f7fa", ink, 2.6);
        c.setLineDash([9, 9]);
        line(262, L.y + 12, 850, L.y + 12, "#9aa6b2", 3);
        c.setLineDash([]);
        group(872, L.y + 12, 0.5, 0, () => flag(0, 0));
        const x = 270 + 570 * prog;
        if (k === 0) person(x, L.y + 12 + bob, 0.55, 0.06 * Math.sin(t * 9), false);
        if (k === 1) {
          group(x, L.y + 4 + bob * 0.4, 0.95, 0, () => {
            path("M-34 0H34V-13Q34 -18 28 -18H18L10 -31H-14L-24 -18H-34Z", red, ink, 3);
            path("M-11 -26H6L12 -18H-18Z", "#a1deff", ink, 2);
            for (const wx of [-19, 19]) circle(wx, 4, 8.5, "#4b5665", ink, 2.5);
          });
          if (prog > 0 && !done) for (let j = 0; j < 3; j++) line(x - 44 - j * 10, L.y - 8 + j * 7, x - 62 - j * 14, L.y - 8 + j * 7, "#9aa6b2", 3);
        }
        if (k === 2) {
          group(x, L.y - 8 + bob, 0.58, 0.02, () => plane(0, 0, 0));
          if (prog > 0 && !done) for (let j = 0; j < 3; j++) line(x - 40 - j * 12, L.y - 12 + j * 6, x - 70 - j * 20, L.y - 12 + j * 6, "#b7c4d0", 3.5);
        }
        if (k === 3) {
          const fall = Math.sin(t * 13) * 3;
          person(x, L.y + 14 + fall * 0.5, 0.55, 0.22, true);
          if (prog > 0 && !done) for (let j = 0; j < 4; j++) line(x - 30 - j * 11, L.y - 22 + j * 8, x - 80 - j * 22, L.y - 22 + j * 8, orange, 3.5);
        }
        // label column
        text(L.name, 140, L.y - 16, 25);
        text(L.speed, 140, L.y + 10, 18, "#5a6672");
        const shown = done || (k === 3 && b >= 5);
        if (shown) {
          const wob = k === 3 ? Math.sin(t * 9) * 0.05 : 0;
          group(140, L.y + 36, 1, wob, () =>
            text(k === 3 && !done ? "؟؟؟" : L.time, 0, 0, 24, k === 3 ? red : orange),
          );
        }
        if (done) {
          const f = clamp((tau - L.need) / (L.need * 0.4 + 1));
          starburst(868, L.y - 38, 20, f, k === 3 ? "#ffd360" : "#d9efff");
        }
      });
      c.globalAlpha = 1;
    });
    // think moment + countdown
    sticker("من سيصل أولًا؟", 480, 36, win(b, 5.0, 6.0), { size: 30, tilt: 0.02, fill: "#fff3e3" });
    if (b >= 5.15 && b < 6.3) {
      const seqs = [["٣", 5.15], ["٢", 5.4], ["١", 5.65], ["انطلق!", 5.9]];
      for (let j = 0; j < 4; j++) {
        const [s, a] = seqs[j],
          z = j === 3 ? 6.35 : a + 0.25,
          w = win(b, a, z, 0.1);
        if (w > 0.02) {
          circle(480, 262, j === 3 ? 96 : 66, white, ink, 6);
          group(480, 262, 0.7 + 0.5 * w, 0, () => text(s, 0, j === 3 ? 14 : 28, j === 3 ? 38 : 84, j === 3 ? red : orange));
        }
      }
    }
    if (b >= 6.75) sticker("المتطوّع أولًا!؟", 480, 466, back((b - 6.75) * 3), { size: 24, tilt: -0.03, fill: "#fff3e3" });
  }

  // ---------------- per-scene overlays for the original scenes ----------------
  function extras() {
    if (thumb) return;
    if (i === 0) {
      sticker("رحلة طويلة جدًا!", 705, 62, win(b, 1.2, 2.8), { size: 22, tilt: 0.05 });
      sticker("هل سيصل؟", 790, 215, win(b, 7, 10), { size: 24, tilt: -0.04 });
      sticker("أم سيتوقف؟", 790, 285, win(b, 8, 10), { size: 24, tilt: 0.04 });
      sticker("كم ستستغرق؟", 790, 355, win(b, 9, 10), { size: 24, tilt: -0.03, fill: "#fff3e3" });
    }
    if (i === 1) {
      sticker("قطر الأرض", 734, 342, win(b, 3.1, 5.2), { size: 22, tilt: 0.04 });
      sticker("نصف متر… فقط!", 718, 410, win(b, 4.25, 5.2), { size: 24, tilt: -0.05, fill: "#fff3e3" });
      sticker("أين اختفت الآلة؟", 735, 200, win(b, 6.15, 7.0, 0.2), { size: 25, tilt: 0.06 });
    }
    if (i === 2) {
      // gauges follow the drill
      const h = -175 + seg(b, 0, 7) * 130,
        depth = clamp((h + 181) / 181) * 6371,
        temp = interp(TEMP, depth),
        press = interp(PRESS, depth);
      thermo(122, 345, temp / 5400, 190);
      text(fmt(temp) + "°C", 122, 405, 24, red);
      c.fillStyle = "#ffffffcc";
      text("العمق", 122, 62, 21, "#5a6672");
      text(fmt(depth) + " km", 122, 90, 27);
      if (b > 3) sticker("الضغط " + fmt(press) + " جو", 790, 380, win(b, 3, 9, 0.35), { size: 20, tilt: -0.04, fill: "#ffe2de" });
      // Kola borehole: how deep have we really been?
      const k = win(b, 1.05, 3.0, 0.3);
      if (k > 0.02) {
        c.globalAlpha = k;
        c.setLineDash([5, 6]);
        line(486, 124, 718, 190, ink, 2.4);
        c.setLineDash([]);
        circle(740, 215, 70, "#fffefa", ink, 4);
        c.save();
        const q = new Path2D();
        q.arc(740, 215, 66, 0, 2 * pi);
        c.clip(q);
        c.fillStyle = "#b3d9a0";
        c.fillRect(660, 195, 160, 14);
        c.fillStyle = "#b3653e";
        c.fillRect(660, 209, 160, 90);
        c.fillStyle = "#fffefa";
        c.fillRect(737, 195, 6, 12 + 6 * Math.min(1, k * 2));
        c.restore();
        c.globalAlpha = 1;
        sticker("أعمق بئر: 12 km", 745, 305, k, { size: 20, tilt: 0.03 });
        sticker("0.19% فقط!", 745, 345, win(b, 1.5, 3.0, 0.3), { size: 19, tilt: -0.04, fill: "#fff3e3" });
      }
      if (b > 4 && b < 6.2) sticker("الصخور تضغط!", 800, 120, win(b, 4.1, 6.1), { size: 22, tilt: 0.05, fill: "#ffe2de" });
      if (b > 7) sticker("معدن سائل!", 800, 120, win(b, 7, 8.9), { size: 24, tilt: -0.04, fill: "#fff3e3" });
    }
    if (i === 3) {
      if (b >= 3 && b < 6.3) {
        const ang = t * 1.1,
          a = win(b, 3, 6.2, 0.3);
        c.globalAlpha = a;
        c.strokeStyle = orange;
        c.lineWidth = 7;
        c.beginPath();
        c.arc(480, 270, 208, ang, ang + 2.2);
        c.stroke();
        const ex = 480 + Math.cos(ang + 2.2) * 208,
          ey = 270 + Math.sin(ang + 2.2) * 208;
        group(ex, ey, 1.2, ang + 2.2 + pi / 2, () => path("M-13 -7L0 9L13 -7", null, orange, 6));
        c.globalAlpha = 1;
        sticker("١٦٧٠ كم/س شرقًا", 790, 110, win(b, 3.1, 6.1), { size: 24, tilt: 0.04 });
      }
      sticker("اصطدام!", 548, 214, win(b, 4.95, 5.7, 0.15), { size: 24, tilt: 0.12, fill: "#ffd360", shadow: red });
      sticker("النفق جاهز ✓", 790, 400, win(b, 6.4, 8.0), { size: 24, tilt: -0.04, fill: "#e9f8e4" });
      if (b < 3) sticker(["", "✦ مادة خيالية", "✦ جدار أملس", ""][Math.floor(b)] || "", 790, 130, win(b % 1, 0, 1, 0.12), { size: 23, tilt: 0.03 });
    }
    if (i === 4) {
      c.save();
      c.translate(480, 270);
      const yAt = (bb) => -166 * Math.cos(seg(bb, 1.7, 8) * 1.24);
      for (let k = 0; k < 7; k++) {
        const bk = 1.7 + k * 0.8;
        if (bk > b) break;
        const yk = yAt(bk);
        line(-30, yk, 30, yk, orange, 2.6);
        rtext(arDigits(k) + "ث", -34, yk + 5, 15, orange);
      }
      const w = win(b, 4.0, 8.3, 0.3);
      if (w > 0.02) {
        c.globalAlpha = w;
        sticker("المسافة كل ثانية", -265, -150, w, { size: 18, tilt: -0.03 });
        for (let k = 0; k < 5; k++) {
          const b0 = 1.7 + k * 0.8,
            d = Math.abs(yAt(b0 + 0.8) - yAt(b0)),
            f = seg(b, b0 + 0.8, b0 + 1.2);
          bar(-340 + k * 31, 110, 24, d * 2.2 + 6, f, mixHex("#ffd9b8", "#ff821c", k / 4));
        }
        c.globalAlpha = 1;
      }
      c.restore();
      sticker("السهم يقصر… والسرعة تزيد!", 770, 118, win(b, 6.1, 8.3, 0.25), { size: 21, tilt: 0.04, fill: "#fff3e3" });
    }
    if (i === 5) {
      sticker("طبقات كالبصلة", 790, 130, win(b, 1, 3, 0.3), { size: 24, tilt: 0.05 });
      sticker("المحصلة = ٠", 170, 130, win(b, 6.2, 7.0, 0.2), { size: 26, tilt: -0.05, fill: "#e9f8e4" });
      sticker("أهمل القشور الخارجية!", 770, 392, win(b, 7.1, 8.3, 0.25), { size: 21, tilt: -0.03 });
      sticker("لا جاذبية في المركز", 780, 392, win(b, 10.0, 10.99, 0.2), { size: 21, tilt: 0.03, fill: "#fff3e3" });
    }
    if (i === 6) {
      // "take a moment to think" countdown
      if (b >= 2 && b < 3.05) {
        const f = clamp((b - 2) / 1),
          n = Math.max(1, 3 - Math.floor(f * 3));
        circle(740, 160, 56, white, ink, 5);
        c.strokeStyle = orange;
        c.lineWidth = 8;
        c.beginPath();
        c.arc(740, 160, 56, -pi / 2, -pi / 2 + 2 * pi * (1 - f));
        c.stroke();
        text(arDigits(n), 740, 186, 66, orange);
        sticker("فكّر…", 740, 78, win(b, 2.0, 3.0, 0.15), { size: 26, tilt: -0.05 });
      }
      if (b >= 3 && b < 4) {
        c.globalAlpha = clamp((4 - b) * 3);
        group(480, 150, 0.7 + 0.45 * back((b - 3) * 4), -0.08, () => {
          starburst(0, -6, 150, 1, "#ffe2de");
          text("لا!", 0, 40, 110, red);
        });
        c.globalAlpha = 1;
      }
      if (b >= 5 && b < 6.99) {
        // a cart on a frictionless surface keeps its speed
        const w = win(b, 5, 7, 0.25),
          cyc = (b - 5) % 1;
        c.globalAlpha = w;
        path(rr(30, 120, 250, 190, 16), "#f7fafc", ink, 2.6);
        line(48, 262, 262, 262, "#9aa6b2", 4);
        const cx = 70 + 150 * (cyc < 0.25 ? (cyc / 0.25) ** 2 * 0.15 : 0.15 + (cyc - 0.25) * 0.8 * 1.1);
        group(cx, 262, 1, 0, () => {
          path("M-28 -30H28V-6H-28Z", orange, ink, 3);
          for (const wx of [-16, 16]) circle(wx, -3, 7, "#4b5665", ink, 2.5);
        });
        if (cyc < 0.25) arrow(cx - 60, 232, cx - 36, 232, ink, 4);
        else arrow(cx + 40, 226, cx + 78, 226, red, 4);
        text(cyc < 0.25 ? "دفعة…" : "ثم ترفع يدك", 155, 155, 21);
        text("سطح بلا احتكاك", 155, 295, 18, "#5a6672");
        c.globalAlpha = 1;
      }
      sticker("≈ ٢٣ ضعف سرعة الصوت!", 165, 150, win(b, 7.1, 9.0, 0.3), { size: 21, tilt: -0.04, fill: "#fff3e3" });
    }
    if (i === 7) {
      c.save();
      c.translate(480, 270);
      const pe = (eyv / 166) ** 2,
        w = win(b, 3, 7.4, 0.3);
      if (w > 0.02) {
        c.globalAlpha = w;
        bar(-335, 120, 32, 150, 1 - pe, orange);
        bar(-290, 120, 32, 150, pe, blue);
        text("حركة", -319, 145, 17);
        text("وضع", -274, 145, 17);
        sticker("الطاقة تتبدّل", -300, -50, 1, { size: 18, tilt: -0.03 });
        c.globalAlpha = 1;
      }
      c.restore();
      const rf = win(b, 5, 6.7, 0.25);
      if (rf > 0.02) {
        c.globalAlpha = rf;
        circle(506, 482, 40 + 4 * Math.sin(t * 6), null, red, 5);
        c.globalAlpha = 1;
        sticker("هل ترى العلم؟", 790, 190, rf, { size: 24, tilt: 0.05 });
      }
      sticker("سرعتك صفر!", 790, 392, win(b, 6.7, 7.9, 0.2), { size: 24, tilt: -0.04 });
      sticker("تمسّك!", 790, 130, win(b, 8.0, 9.0, 0.15), { size: 34, tilt: 0.06, fill: "#ffe2de", shadow: red });
    }
    if (i === 8) {
      const e = Math.exp(-4 * seg(b, 3, 8));
      c.save();
      c.translate(480, 270);
      bar(-335, 120, 36, 150, e * e, "#ffb233");
      text("الطاقة", -317, 146, 17);
      c.restore();
      sticker("الهواء عاد!", 790, 130, win(b, 3.6, 5.2, 0.2), { size: 25, tilt: 0.05, fill: "#ffe2de" });
      sticker("تستقر قرب المركز", 790, 130, win(b, 6.9, 8.0, 0.25), { size: 22, tilt: -0.03 });
      sticker("نفرغ النفق من جديد", 790, 130, win(b, 8.0, 9.0, 0.2), { size: 22, tilt: 0.03, fill: "#e9f8e4" });
      if (b < 3) sticker("بلا نهاية ♾", 790, 130, win(b, 1.1, 3.0, 0.3), { size: 24, tilt: 0.04 });
    }
    if (i === 9) {
      const seconds = Math.floor(2532 * seg(b, 1, 6.1)),
        yP = -158 * Math.cos((seconds / 2532) * pi) + 15;
      const sw = win(b, 3.1, 7.0, 0.3);
      if (sw > 0.02) {
        c.globalAlpha = sw;
        line(530, 72, 600, 72, ink, 6);
        const my = 270 + yP - 16;
        spring(565, 72, my - 14, 9, 18);
        path(rr(545, my - 14, 40, 30, 8), orange, ink, 3.5);
        text("نابض مثالي", 565, 54, 17, "#5a6672");
        c.globalAlpha = 1;
      }
      const sat = win(b, 7.1, 8.7, 0.3);
      if (sat > 0.02) {
        c.globalAlpha = sat;
        group(565, 245, 0.22, 0, globe);
        const ang = t * 2.4;
        c.strokeStyle = "#9aa6b2";
        c.lineWidth = 2;
        c.setLineDash([4, 5]);
        c.beginPath();
        c.arc(565, 245, 52, 0, 2 * pi);
        c.stroke();
        c.setLineDash([]);
        group(565 + Math.cos(ang) * 52, 245 + Math.sin(ang) * 52, 1, ang + pi / 2, () => {
          path("M-9 -5H9V5H-9Z", "#d9dee3", ink, 2.5);
          path("M-22 -3H-9V3H-22ZM9 -3H22V3H9Z", blue, ink, 2);
        });
        text("نصف دورة", 565, 335, 17);
        text("قمر صناعي", 565, 357, 17, orange);
        c.globalAlpha = 1;
      }
      // gravity vs distance from the centre
      const gw = seg(b, 8.5, 8.9);
      if (gw > 0.01) {
        c.globalAlpha = gw;
        const x0 = 640,
          y0 = 366,
          W = 250,
          H = 140,
          gx = (r) => x0 + r * W,
          gyy = (g) => y0 - (g / 11.5) * H;
        path(`M${x0} ${y0 - H - 8}V${y0}H${x0 + W + 8}`, null, ink, 3.5);
        text("g", x0 - 14, y0 - H + 6, 20);
        text("المسافة عن المركز ←", x0 + W / 2, y0 + 22, 15, "#5a6672");
        c.setLineDash([7, 6]);
        const uni = seg(b, 8.6, 9.3);
        line(gx(0), gyy(0), gx(uni), gyy(9.81 * uni), "#5a6672", 3.5);
        c.setLineDash([]);
        const pg = seg(b, 9.4, 10.8);
        if (pg > 0.01) {
          let d = "";
          for (let r = 0; r <= pg + 1e-6; r += 0.02) d += (r === 0 ? "M" : "L") + gx(r) + " " + gyy(interp(PREM, r));
          path(d, null, orange, 5);
        }
        if (b > 10.2) sticker("تزداد!", gx(0.55), gyy(10.68) - 26, win(b, 10.2, 11, 0.2), { size: 18, tilt: -0.05, fill: "#fff3e3" });
        c.globalAlpha = 1;
      }
    }
    if (i === 10) {
      if (b >= 1 && b < 3) sticker("ربحنا ٤ دقائق!", 520, 30, win(b, 1.0, 3.0, 0.2), { size: 22, tilt: -0.02, fill: "#e9f8e4" });
      if (b >= 2.9 && b < 4.95) {
        const a = win(b, 2.9, 4.95, 0.25);
        c.globalAlpha = a;
        path(rr(130, 52, 700, 396, 24), "#fffefaf2", ink, 5);
        text("وسيلة نقل؟ بشرط أن نحلّ…", 480, 104, 30, orange);
        const rows = ["الحرارة", "الضغط", "دوران الأرض", "مقاومة الهواء", "حفر ١٢٧٤٢ كم"];
        rows.forEach((r, k) => {
          const u = back((b - 3.35 - k * 0.28) * 2.2),
            y = 152 + k * 56;
          if (u <= 0.02) return;
          group(480, y, 1, 0, () => {
            c.globalAlpha = a * clamp(u);
            circle(334, -8, 19, "#ffe2de", red, 3.5);
            text("!", 334, 0, 26, red);
            rtext(r, 300, 4, 30);
            c.globalAlpha = a;
          });
        });
        sticker("«ببساطة!»", 480, 430, win(b, 4.45, 4.95, 0.1), { size: 26, tilt: -0.03, fill: "#fff3e3" });
        c.globalAlpha = 1;
      }
      if (b > 4.9 && b < 7.6) confetti(552, 330, clamp((b - 4.95) / 2.6));
      sticker("الحلقة القادمة: من الصفر!", 560, 80, win(b, 7.3, 8, 0.4), { size: 24, tilt: 0.03, fill: "#fff3e3" });
    }
  }

  // impact shake: decays fast after the beat that causes it
  function globe() {
    const q = circle(0, 0, 165, blue, null);
    c.save();
    c.clip(q);
    const land = (d) => path(d, green, ink, 2.7);
    land(
      "M-175 -110L-130 -136L-113 -133L-109 -121L-92 -122L-89 -112L-98 -104L-86 -98L-97 -85L-95 -72L-113 -66L-120 -54L-133 -51L-141 -31L-149 -29L-152 -17L-162 -23L-170 -20Z",
    );
    land(
      "M-101 -150L-55 -169L-41 -154L-52 -142L-55 -132L-73 -123L-78 -113L-88 -118L-85 -133L-96 -136Z",
    );
    land(
      "M-169 21L-150 21Q-146 16 -132 24L-122 34L-107 36L-101 46L-84 51Q-78 58 -89 70L-92 82L-104 86L-110 102L-124 113L-125 135L-146 122L-141 90L-147 77L-162 65Z",
    );
    land(
      "M-63 -16L-53 -32L-37 -36L-19 -35L-16 -28L-4 -26L1 -30L17 -26L24 -28L35 -8L46 5L58 2Q57 13 40 26L37 45L29 51L31 62L21 75L10 95Q5 100 -6 98L-12 81L-18 70L-16 52L-25 37L-24 23L-37 18L-57 21L-72 8L-72 -5Z",
    );
    land(
      "M-55 -44L-58 -57L-42 -59L-39 -66L-46 -73L-32 -74L-23 -83L-13 -81L-9 -88L-13 -97L-21 -91L-27 -98L-21 -109L-5 -124L14 -129L22 -120L13 -105L20 -101L27 -108L39 -105L36 -117L25 -125L60 -147L99 -157L167 -118L175 -51L151 -50L146 -38L135 -33L144 -19L130 -6L119 -7L115 3L127 18L123 28L112 20L107 10L100 12L93 -2L85 -5L76 5L73 22L66 18L57 -6L42 -13L51 -1L39 0L27 -17L23 -32L6 -35L3 -42L21 -44L15 -51L2 -51L-7 -43L-13 -54L-23 -59L-14 -46L-17 -43L-30 -54L-39 -53L-45 -43Z",
    );
    land("M45 61L51 53L50 69L44 78L41 73Z");
    land("M-63 -78L-58 -93L-52 -87L-52 -79Z");
    land("M-76 -109L-62 -111L-65 -105L-74 -104Z");
    land(
      "M107 73L119 64L132 69L143 58L164 79L147 111L128 108L119 99L99 102L95 88Z",
    );
    land("M114 36L126 41L136 43L132 50L121 47Z");
    land("M144 11L152 13L156 27L151 25Z");
    for (let j = 0; j < 44; j++) {
      const x = rnd(j + 15) * 290 - 145,
        y = rnd(j + 90) * 286 - 143;
      line(x, y, x + 3 + rnd(j) * 8, y, "#ffffff44", 2.8);
    }
    path("M-166 -16C-141 161 98 186 159 -38L190 180H-180Z", "#16477430", null);
    path("M-151 -26A155 155 0 0 1 -22 -154", null, "#ffffff85", 6);
    c.restore();
    circle(0, 0, 165, null, ink, 4.5);
  }
  function person(x, y, z = 1, a = 0, jump = false) {
    group(x, y, z, a, () => {
      path(
        "M-3 -24Q-9 -16 -11 -2L-16 -2M3 -24Q9 -15 10 -2L16 -2",
        null,
        ink,
        5,
      );
      path("M-8 -45Q-16 -42 -14 -22Q-5 -16 10 -23L9 -45Z", orange, ink, 3.7);
      path(
        jump
          ? "M-10 -39L-25 -56M9 -38L27 -55"
          : "M-11 -39Q-24 -34 -21 -23M9 -39Q18 -36 23 -44",
        null,
        ink,
        4.3,
      );
      circle(0, -63 + Math.sin(t * 3), 21, orange, ink, 3.8);
      path("M-15 -69Q-12 -77 -4 -78", null, "#ffbf69", 3.4);
      for (let x of [4, 14]) line(x, -65, x, -60, ink, 3.6);
      path(jump ? "M6 -53Q9 -58 12 -53" : "M5 -54Q9 -51 13 -55", null, ink, 2);
    });
  }
  function flag(x, y, a = 0) {
    group(x, y, 1, a, () => {
      path(
        `M0 -65Q17 ${-78 + 3 * Math.sin(t * 3)} 31 -68T59 -70L57 -36Q44 -27 29 -36T0 -32Z`,
        red,
        ink,
        3.5,
      );
      line(0, 1, 0, -74, ink, 4.8);
      circle(0, -75, 4, ink);
    });
  }
  function plane(x, y, a) {
    group(x, y, 1, a, () => {
      path(
        "M-41 -6L-54 -24L-44 -25L-23 -8L-6 -8L-23 -42L-10 -41L16 -9L37 -8Q55 0 37 7L14 8L-11 37L-24 37L-6 8L-29 6L-45 14L-51 13Z",
        white,
        ink,
        3.2,
      );
      path("M-41 -6L-54 -24L-44 -25L-23 -8Z", orange, ink, 2.4);
      line(-28, 0, 30, 0, orange, 4);
      line(27, -5, 34, -5, ink, 3);
    });
  }
  function drill(x, y, z) {
    group(x, y, z, 0, () => {
      path("M-35 0L0 78L35 0Z", "#b5bec8");
      for (let j = 0; j < 4; j++)
        line(-31 + j * 7, j * 15 + 9, 29 - j * 7, j * 15 + 2, ink, 4);
      path("M-55 -60H49V0H-55Z", orange);
      path("M-32 -60V-102H19L35 -60Z", orange);
      path("M-23 -68V-94H12L21 -68Z", "#a1deff");
      for (let j = -1; j < 2; j++) line(j * 14, -39, j * 14, -20, ink, 6);
      for (let d of [-1, 1]) {
        circle(d * 48, -14, 23, "#4b5665");
        circle(d * 48, -14, 10, "#acb9bb");
      }
    });
  }
  function layers() {
    for (const [j, f] of [
      "#89ce76",
      "#b3653e",
      "#ee8045",
      "#ffb233",
      "#ffe76c",
    ].entries())
      circle(0, 0, [181, 171, 153, 97, 43][j], f, ink, 3);
    for (let j = 0; j < 90; j++) {
      let r = 50 + rnd(j) * 114;
      circle(
        Math.cos(j) * r,
        Math.sin(j) * r,
        2 + rnd(j + 4) * 2,
        "#ffffff40",
        null,
      );
    }
  }
  function tunnel() {
    path("M-22 -184V184H22V-184Z", white, null);
    for (let d of [-22, 22]) line(d, -181, d, 181, ink, 4);
    const flow = [0, 0, 0, 0.25, 0, 0.9, 1.15, 1, 1.3, 0.2, 0.2][i] || 0;
    if (flow > 0) {
      const gap = 28;
      const offset = (t * 74 * flow) % gap;
      for (let k = -1; k < 14; k++) {
        const y = -182 + k * gap + offset;
        line(-20, y, 20, y, `rgba(38,52,67,${0.06 + 0.09 * flow})`, 1.4);
      }
    }
  }
  function intro() {
    if (!thumb) {
      cloud(168, 299, 0.95);
      cloud(774, 121, 0.72);
      cloud(300, 416, 0.6);
      star(231, 208, 0.85);
      star(699, 344, 1);
      star(585, 55, 0.7);
      star(354, 462, 0.65);
    }
    group(480, 268, thumb ? 1.04 : 1, 0, globe);
    if (i === 10) {
      flag(566, 409, 2.65);
      return;
    }
    if (!thumb) {
      const u = seg(b, 1, 2.9),
        v = seg(b, 4, 5);
      c.save();
      c.globalAlpha = 1 - v;
      c.setLineDash([8, 10]);
      c.lineDashOffset = -t * 5;
      path("M370 105C548 -58 894 204 592 419", null, ink, 3.2);
      c.restore();
      if (v < 1) {
        const a = b < 1 ? 0.508 : lerp(0.07, 0.975, u),
          m = 1 - a;
        const cubic = (a0, a1, a2, a3) =>
          m ** 3 * a0 + 3 * m * m * a * a1 + 3 * m * a * a * a2 + a ** 3 * a3;
        plane(
          cubic(370, 548, 894, 592),
          cubic(105, -58, 204, 419),
          Math.atan2(
            -163 * m * m + 524 * m * a + 215 * a * a,
            178 * m * m + 692 * m * a - 302 * a * a,
          ),
        );
      }
      if (v > 0) {
        c.setLineDash([7, 7]);
        line(394, 127, 394 + 172 * v, 127 + 282 * v, ink, 5);
        c.setLineDash([]);
      }
      if (b < 5) {
        text("أنت هنا", 224, 109, 27);
        path("M180 119Q228 114 264 119", null, orange, 4);
        path("M285 103Q307 79 337 91M326 80L338 91L324 96", null, ink, 3);
        text("الجانب الآخر", 769, 436, 27);
        path("M706 448Q770 442 830 448", null, orange, 4);
        path("M685 433Q658 463 614 449M627 442L613 449L624 460", null, ink, 3);
      } else {
        text(
          ["نقفز؟", "لحظة…", "هل سنصل؟", "أم نتوقّف؟", "كم من الوقت؟"][
            Math.floor(b) - 5
          ] || "؟",
          208,
          156,
          28,
        );
      }
    }
    person(
      thumb ? 391 : 395,
      thumb ? 121 : 127,
      thumb ? 1.14 : 1.06,
      -0.38 + Math.sin(t * 2) * 0.04 - (b % 1) * 0.02,
      b >= 5 && b < 6,
    );
    flag(thumb ? 569 : 566, thumb ? 415 : 409, 2.65);
  }
  if (
    !thumb &&
    cut({
      c,
      i,
      b,
      t,
      ar: true,
      group,
      path,
      line,
      circle,
      text,
      arrow,
      cloud,
      person,
      flag,
      drill,
      dust,
      star,
    })
  ) {
    // Detailed replacement shot for the current narration beat.
  } else if (thumb && [3, 4, 6, 7, 8, 10].includes(i)) {
    if (i === 3) {
      group(480, 284, 1.34, 0, globe);
      path("M438 54H522V511H438Z", white, ink, 9);
      arrow(568, 108, 568, 410, orange, 14);
    }
    if (i === 4 || i === 6) {
      group(480, 274, 2.2, 0, () => {
        layers();
        path("M-65 -135V135H65V-135", white, ink, 5);
        person(0, 55, 1.36, 0, true);
        if (i === 4) {
          for (let x of [-42, 4, 42]) line(x, -102, x, -74, ink, 3);
          arrow(88, -60, 88, 62, ink, 6);
        } else {
          arrow(-94, 0, -46, 0);
          arrow(94, 0, 46, 0);
        }
      });
    }
    if (i === 7 || i === 10) {
      group(480, 700, 2.9, 0, globe);
      person(420, 230, 2.35);
      flag(550, 230);
      star(667, 142, 3);
    }
    if (i === 8) {
      for (let j = 0; j < 48; j++)
        circle(rnd(j) * 680 + 140, rnd(j + 3) * 500, 8, blue, null);
      person(480, 410, 3.3, 0.2, true);
      arrow(668, 368, 668, 120, orange, 14);
    }
  } else if (i === 0) intro();
  else if (i === 11) hook();
  else if (i === 12) race();
  else if (i === 1) {
    const depth = b < 4 ? 18 + 18 * seg(b, 1, 4) : 46 + 300 * seg(b, 4, 8);
    const zoom = thumb ? 0.78 : lerp(1, 0.64, seg(b, 6, 8));
    group(480, 286, zoom, 0, () => {
      path("M-540 -320H540V-60H-540Z", "#eaf5fc", null);
      const bands = [
        [-60, 70, "#8a6248"],
        [10, 66, "#75513d"],
        [76, 72, "#654436"],
        [148, 74, "#52383a"],
        [222, 88, "#402e3a"],
        [310, 52, "#302532"],
        [362, 82, "#281f2e"],
        [444, 92, "#211a27"],
        [536, 104, "#1a151f"],
        [640, 124, "#140f18"],
      ] as const;
      for (const [y, h, col] of bands)
        path(`M-540 ${y}H540V${y + h}H-540Z`, col, null);
      glow(0, 700, 210, "255,120,40", 0.22);
      for (let k = 0; k < 11; k++) {
        const y = -18 + k * 36;
        line(-520, y, 520, y + Math.sin(k * 1.7) * 5, "rgba(255,255,255,.09)", 1.5);
      }
      path(`M-27 -64V${depth}H27V-64Z`, "#281e1b", null);
      path(`M-31 -64V${depth}`, null, "#17110f", 3);
      path(`M31 -64V${depth}`, null, "#17110f", 3);
      line(-540, -61, 540, -61, ink, 4);
      for (let x = -530; x < 540; x += 26)
        line(x, -62, x + 9, -74, "#6f924f", 2);
      if (b >= 4) {
        const drop = seg(b, 4, 7);
        const drillY = lerp(-96, depth - 46, drop);
        const drillScale = lerp(0.92, 0.5, drop);
        group(0, drillY, drillScale, 0, () => drill(0, 0, 1));
        dust(0, drillY + 34, 1.1, 48 * drillScale);
      } else {
        group(-152, -58, 1.05, 0.5, () => {
          line(0, -107, 0, 64, "#99592e", 13);
          path("M-30 -138H30Q30 -102 0 -102T-30 -138Z", null, ink, 9);
          path("M-43 32H43V65Q40 94 0 108Q-40 94 -43 65Z", "#b5c2cb", ink, 5);
        });
      }
      person(-238, -58, 0.92, -0.16);
      const rx = 178;
      line(rx, -70, rx, depth, orange, 2.5);
      for (let k = 0; k <= 5; k++) {
        const y = lerp(-60, depth, k / 5);
        line(rx - 8, y, rx + 8, y, orange, 2.5);
      }
      arrow(rx, -84, rx, -62, orange, 3);
      line(-28, -42, 28, -42, orange, 3);
      line(-28, -48, -28, -36, orange, 2.5);
      line(28, -48, 28, -36, orange, 2.5);
    });
    if (!thumb) {
      text(b >= 3 ? "12,742 km" : "", 734, 295, 33);
      text(
        b < 4 ? "حفرة صغيرة" : b < 7 ? "آلة الحفر" : "أين اختفت؟",
        236,
        150,
        22,
        "#5b6068",
      );
    }
  } else if (i === 2) {
    group(480, thumb ? 285 : 306, thumb ? 1.38 : 1, 0, () => {
      layers();
      glow(0, 0, 104 + 9 * Math.sin(t * 2.6), "255,150,40", b > 6 ? 0.9 : 0.45);
      heat(0, 0, 76, b > 5 ? 0.85 : 0.35);
      if (b > 6.2 && !thumb)
        for (let j = 0; j < 4; j++) {
          c.strokeStyle = "rgba(255,255,255,0.5)";
          c.lineWidth = 3;
          c.beginPath();
          const a0 = t * (0.9 + j * 0.2) + j * 1.7;
          c.arc(0, 0, 58 + j * 11 + 3 * Math.sin(t * 2 + j), a0, a0 + 1.1);
          c.stroke();
        }
      let h = -175 + seg(b, 0, 7) * 130;
      path(`M-20 -184V${h}H20V-184`, white);
      drill(Math.sin(t * 49) * 2, h - 40, 0.56);
      dust(Math.sin(t * 49) * 2, h - 26, 0.7, 30);
      if (b > 3) {
        arrow(-99, h - 12, -30, h - 12);
        arrow(99, h - 12, 30, h - 12);
      }
    });
    if (!thumb) {
      text(
        b < 3 ? "القشرة الأرضية" : b < 6 ? "حرارة وضغط" : "اللب الخارجي",
        773,
        279,
      );
      arrow(686, 272, 640, 260, ink, 3);
    }
  } else if (i === 10 && b > 4.9) {
    intro();
    person(552, 421, 0.9, 2.91, true);
    text(b < 7 ? "وصلنا!" : "من الصفر", 745, 304, 33);
  } else if (i === 9 || i === 10) {
    const real = i === 10;
    const shrink = i === 9 && !thumb ? seg(b, 8.4, 9.0) : 0;
    const exactSeconds = real ? 2291 : 2532 * seg(b, 1, 6.1);
    let seconds = Math.floor(exactSeconds);
    group(thumb ? 480 : 323, 270, thumb ? 1.36 : 1, 0, () => {
      layers();
      tunnel();
      person(
        0,
        -158 * Math.cos((seconds / (real ? 2291 : 2532)) * pi) + 15,
        0.42,
        0,
        true,
      );
    });
    group(thumb ? 624 : 724 + 60 * shrink, 253 - 135 * shrink, thumb ? 1.15 : lerp(1, 0.5, shrink), 0, () => {
      path("M-25 -131H25V-109H-25Z", orange);
      circle(0, 0, 110, white, ink, 5);
      {
        const done = real ? 1 : seg(b, 1, 6.1);
        c.strokeStyle = "#ff821c80";
        c.lineWidth = 7;
        c.beginPath();
        c.arc(0, 0, 121, -pi / 2, -pi / 2 + 2 * pi * done);
        c.stroke();
      }
      for (let j = 0; j < 12; j++)
        group(0, 0, 1, (j * pi) / 6, () => line(0, -99, 0, -88));
      text(clock(seconds), 0, 15, 47);
      line(-24, 44, 24, 44, orange, 6);
      group(0, 0, 1, ((exactSeconds % 60) / 60) * 2 * pi, () =>
        line(0, 0, 0, -88, orange, 3.5),
      );
      circle(0, 0, 4, orange, null);
    });
    if (!thumb) {
      text(real ? "نموذج PREM" : "كثافة منتظمة", 724, 423, 24);
      if (b >= 4 && b < 8.5 && !real) text("t = π √(R / g)", 724, 87, 29);
      if (real) {
        text("Klotz · 2015", 724, 93, 19);
        text("42:12", 325, 62, 24);
        text("كثافة منتظمة", 325, 91, 18);
        line(279, 53, 371, 53, red, 3);
      }
    }
  } else {
    group(480, 270, thumb ? 1.4 : 1, 0, () => {
      let y = -166;
      if (i === 5) {
        y = -166 * (1 - seg(b, 2.6, 4) * 0.39 - seg(b, 8.3, 10.8) * 0.61);
        for (let j = 6; j >= 1; j--)
          if (b < 3.7 || b > 7 || j === 6)
            circle(
              0,
              0,
              j * 30 * (b < 2.2 ? back(b * 1.3 - (6 - j) * 0.14) : 1),
              j * 30 <= -y + 15
                ? "#82d6ad"
                : b >= 3.7 && b <= 7
                  ? "#fffefa"
                  : ["#d9efff", "#a9dbff"][j % 2],
              ink,
              2.5,
            );
        if (b >= 3.7 && b <= 7) {
          for (let d of [-1, 1]) {
            arrow(0, y + d * 21, 0, y + d * 66, orange);
            arrow(d * 18, y, d * 101, y, orange);
          }
        }
      } else {
        layers();
        tunnel();
      }
      if (i === 3) {
        glow(0, 0, 96, "255,150,40", 0.5 + 0.3 * Math.sin(t * 1.7) ** 2);
        heat(0, 0, 70, 0.55);
        if (b < 3) {
          const al = 1 - seg(b, 2, 2.9);
          if (al > 0.02)
            for (let j = 0; j < 42; j++)
              circle(
                rnd(j) * 34 - 17,
                ((rnd(j + 1) * 360 + t * 30) % 360) - 180,
                2,
                `rgba(80,146,175,${al.toFixed(3)})`,
                null,
              );
        }
        if (b >= 1 && b < 2 && !thumb)
          for (let j = 0; j < 8; j++) {
            const sy = ((rnd(j + 2) * 360 + t * 90) % 360) - 180;
            for (const d of [-22, 22]) star(d, sy, 0.28 + 0.2 * rnd(j));
          }
        if (b >= 3 && b < 6) {
          arrow(-120, -100, 120, -100);
          y = -151 + seg(b, 3, 5) * 90;
        }
        if (b > 6) y = -205 + 38 * seg(b, 7, 8);
      }
      if (i === 4) y = -166 * Math.cos(seg(b, 1.7, 8) * 1.24);
      if (i === 6)
        y = b < 3 ? 0 : 365 * seg(b, 3, 3.85) * (1 - seg(b, 5.7, 6.65));
      if (i === 7)
        y = 166 * Math.sin(pi * 0.5 * seg(b, 0, 6.3)) - 75 * seg(b, 8, 9);
      if (i === 8) {
        y = 166 * Math.cos(p * 9 * pi) * Math.exp(-4 * seg(b, 3, 8));
        if (b >= 3)
          for (let j = 0; j < 45; j++)
            circle(
              rnd(j) * 34 - 17,
              ((rnd(j + 3) * 360 + t * 14) % 360) - 180,
              2.4,
              "#5092af",
              null,
            );
      }
      if (i === 7 || i === 8) flag(22, 181, 2.94);
      if (i === 4 || i === 7 || i === 8) {
        if (Math.abs(y) > 12) arrow(53, y, 53, y * 0.38, ink, 5);
      }
      if (i === 4 || i === 7 || i === 8) {
        const sp =
          i === 8
            ? Math.abs(Math.sin(p * 9 * pi))
            : Math.min(1, Math.abs(y) / 150);
        streaks(y, sp, 1);
      }
      if (i === 8) {
        // a pulse ring each time the volunteer crosses the centre
        const phase = p * 9 * pi;
        for (let k = 0; k < 9; k++) {
          const dt = phase - (pi / 2 + k * pi);
          if (dt < 0 || dt > pi / 2) continue;
          const f = dt / (pi / 2);
          c.strokeStyle = `rgba(255,130,40,${0.5 * (1 - f)})`;
          c.lineWidth = 5 * (1 - f) + 1;
          c.beginPath();
          c.arc(0, 0, 22 + 132 * f, 0, 2 * pi);
          c.stroke();
        }
      }
      eyv = y;
      const spin = i === 7 ? pi * seg(b, 3, 6) : 0;
      const lean =
        i === 3
          ? 0
          : (i === 8 ? 0.1 : 0.06) * Math.sin(t * 3.1) * Math.min(1, Math.abs(y) / 120);
      person(
        (i === 3 && b > 3 && b < 6 ? 14 : -18 * Math.sin(spin)) + lean * 40,
        y + 18 * Math.cos(spin),
        0.46,
        spin + lean,
        true,
      );
      if (!thumb) {
        const labels = [
          "",
          "",
          "",
          [
            "مادة خيالية",
            "جدار أملس",
            "بلا هواء",
            "دوران الأرض",
            "الزخم الزاوي",
            "نتجاهل الدوران",
            "النفق جاهز",
            "متطوّع!",
          ][Math.floor(b)],
          "السرعة",
          b < 3.7 ? "قشور كروية" : b < 7 ? "قوى متوازنة" : "الكرة الداخلية",
          "الجاذبية",
          "السرعة",
          b < 3 ? "بلا مقاومة" : "مقاومة الهواء",
        ];
        text(labels[i] || "", 297, 0, 24);
        if (i === 4 || i === 7)
          text(
            (7.91 * Math.sqrt(Math.max(0, 1 - (y / 166) ** 2))).toFixed(2) +
              " km/s",
            297,
            45,
            27,
            "#db5c0e",
          );
        if (i === 6) {
          text(
            (9.81 * Math.min(1, Math.abs(y / 166))).toFixed(1) + " m/s²",
            297,
            49,
            30,
          );
          if (b > 6) text("7.91 km/s", -299, 12, 30);
        }
        if (i === 5) {
          text((9.81 * Math.abs(y / 166)).toFixed(2) + " m/s²", -296, 10, 27);
          if (b > 3.7 && b < 7) {
            for (let a of [-0.3, 0.3]) {
              const x = -y * Math.sin(a),
                r = Math.sqrt(180 ** 2 - x * x);
              for (let d of [-1, 1]) {
                let len = d * r - y * Math.cos(a);
                line(
                  0,
                  y,
                  len * Math.sin(a),
                  y + len * Math.cos(a),
                  "#26344388",
                  2,
                );
              }
            }
          }
          if (b >= 7) circle(0, 0, -y, "#5ae0a557", "#168b66", 3);
        }
        if (i === 8) text(b < 3 ? "↕" : "↓", -300, 32, 80, orange);
      }
    });
  }
  extras();
  if (zoomed) c.restore();
  if (shakeFrame) c.restore();
  if (flash > 0.012 && !thumb) {
    c.fillStyle = `rgba(255,252,245,${flash})`;
    c.fillRect(0, 0, 960, 540);
  }
  if (!thumb) {
    // chapter title card, slides in at every scene change
    if (sceneN > 0 && sceneT > 0.55 && sceneT < 4.2) {
      const u = back((sceneT - 0.55) * 2.4) * clamp((4.2 - sceneT) * 3);
      if (u > 0.02) {
        const label = `الفصل ${arDigits(sceneN)}`;
        c.font = "800 15px Cairo,Arial";
        const w1 = c.measureText(label).width;
        c.font = "800 24px Cairo,Arial";
        const w2 = c.measureText(scene.title).width,
          W = Math.max(w1, w2) + 48;
        group(480, 44 - (1 - clamp(u)) * 60, 1, 0, () => {
          path(rr(-W / 2 + 5, -30 + 6, W, 66, 16), orange, null);
          path(rr(-W / 2, -30, W, 66, 16), white, ink, 3.2);
          text(label, 0, -8, 15, orange);
          text(scene.title, 0, 20, 24);
        });
      }
    }
    // iris wipe between scenes
    let r = 640;
    if (sceneT < 0.7) r = lerp(0, 640, 1 - Math.pow(1 - clamp(sceneT / 0.7), 3));
    else if (left < 0.3 && sceneN < 12 + 1) r = lerp(640, 0, Math.pow(1 - clamp(left / 0.3), 2));
    if (r < 639) {
      const q = new Path2D();
      q.rect(0, 0, 960, 540);
      q.arc(480, 270, Math.max(0.01, r), 0, 2 * pi);
      c.fillStyle = ink;
      c.fill(q, "evenodd");
      if (r > 2) {
        c.strokeStyle = orange;
        c.lineWidth = 8;
        c.beginPath();
        c.arc(480, 270, r, 0, 2 * pi);
        c.stroke();
      }
    }
  }
}

export const drawScene: SceneDraw = (ctx, L, S, sc) => {
  const t = sc.start + L;
  const progress = clamp(L / Math.max(S, 0.001));
  const ease = smooth(progress);
  const zoom = 1 + 0.038 * ease;
  const drift = Math.sin(t * 0.14) * 1.4;
  ctx.save();
  ctx.scale(2, 2);
  ctx.translate(480 + drift, 270);
  ctx.scale(zoom, zoom);
  ctx.translate(-480, -270);
  try {
    drawFilm(ctx, filmTimingAt(t));
  } finally {
    ctx.restore();
  }
};
