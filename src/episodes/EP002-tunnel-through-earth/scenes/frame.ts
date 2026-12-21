import type { NarrationManifest } from "../../../engine/types.ts";
import type { SceneDraw } from "../../../engine/types.ts";
import { clamp, seg, lerp, rnd, smooth } from "../../../engine/canvas/math.ts";
import { sceneIndexAt } from "../../../engine/timeline.ts";
import { withComponent, withGroup } from "../../../engine/runtime.ts";
import { cut } from "../views.ts";
import narrationData from "../narration.json";

const narration = narrationData as unknown as NarrationManifest;

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (t: number) =>
  pad(Math.floor(t / 60)) + ":" + pad(Math.floor(t % 60));

function at(t: number) {
  const clamped = Math.min(Math.max(Number.isFinite(t) ? t : 0, 0), narration.total - 0.001);
  const i = sceneIndexAt(narration, clamped);
  const s = narration.scenes[i];
  const beat = s.beats.find((item: any) => item.end > clamped) ?? s.beats[s.beats.length - 1];
  const beatIndex = s.beats.indexOf(beat);
  return {
    i,
    s,
    beat,
    p: (clamped - s.start) / (s.end - s.start),
    b:
      beatIndex +
      Math.min(1, (clamped - beat.start) / Math.max(0.001, beat.end - beat.start)),
  };
}

const ink = "#202831",
  orange = "#ff821c",
  red = "#ff5144",
  white = "#fff",
  blue = "#72c5f5",
  green = "#89d477",
  pi = Math.PI;
export function drawFrame(
  ctx: CanvasRenderingContext2D,
  t: number,
  thumb: any = false,
  caption: any = false,
) {
  const c = ctx;
  const { i, p, b, beat } = at(t);

  c.lineJoin = "round";
  c.lineCap = "round";
  c.fillStyle = "#fffefa";
  c.fillRect(-40, -40, 1040, 620);
  function paint(q: any, f: any, s: any, w: any) {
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
  function hashString(value: string) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index++) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
  }
  function path(d: any, f: any = null, s: any = ink, w: any = 3) {
    return withComponent(
      c,
      `path-${hashString(String(d))}-${String(f ?? "none")}-${String(s ?? "none")}`,
      "Shape",
      () => paint(new Path2D(d), f, s, w),
    );
  }
  function rawCircle(x: any, y: any, r: any, f: any, s: any = ink, w: any = 3) {
    const q = new Path2D();
    q.arc(x, y, Math.max(0, r), 0, 2 * pi);
    paint(q, f, s, w);
    return q;
  }
  function circle(x: any, y: any, r: any, f: any, s: any = ink, w: any = 3) {
    return withComponent(
      c,
      `circle-${String(f ?? "none")}-${String(s ?? "none")}`,
      "Circle",
      () => rawCircle(x, y, r, f, s, w),
    );
  }
  function group(x: any, y: any, z: any, a: any, fn: any) {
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
  function line(x: any, y: any, X: any, Y: any, s: any = ink, w: any = 3) {
    path(`M${x} ${y}L${X} ${Y}`, null, s, w);
  }
  function arrow(x: any, y: any, X: any, Y: any, s: any = ink, w: any = 4) {
    line(x, y, X, Y, s, w);
    group(X, Y, 1, Math.atan2(Y - y, X - x), () =>
      path("M-12 -7L0 0L-12 7", null, s, w),
    );
  }
  function text(str: any, x: any, y: any, size: any = 25, color: any = ink) {
    return withComponent(c, `text-${size}`, `Text · ${str}`, () => {
      c.fillStyle = color;
      c.font = `800 ${size}px Cairo,Arial`;
      c.textAlign = "center";
      c.direction = /[ء-ي]/.test(str) ? "rtl" : "ltr";
      c.fillText(str, x, y);
    });
  }
  // a short camera shake and a white flash on the beats that hit something
  const hits = [[1, 5.5, 4], [2, 6, 4.5], [3, 6.1, 5.5], [8, 3.7, 5], [10, 4.9, 3.5]];
  let shakeFrame = false;
  let shake = 0;
  let flash = 0;
  for (const [si, sb, amp] of hits)
    if (i === si && b >= sb) {
      shake = Math.max(shake, amp * Math.exp(-(b - sb) * 2.4));
      flash = Math.max(flash, 0.3 * Math.exp(-(b - sb) * 4));
    }
  if (!thumb)
    for (let x = 0; x < 960; x += 22)
      for (let y = 0; y < 540; y += 22)
        rawCircle(x + 7, y + 6, 1.15, "#dadbd8", null);
  if (shake > 0.05 && !thumb) {
    c.save();
    c.translate(Math.sin(t * 71) * shake, Math.cos(t * 59) * shake * 0.8);
    shakeFrame = true;
  }
  function star(x: any, y: any, r: any) {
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
  function cloud(x: any, y: any, s: any) {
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
  function streaks(y: any, strength: any, dir: any = -1) {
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
  function dust(x: any, y: any, s: any = 1, spread: any = 44) {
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
  function glow(x: any, y: any, r: any, rgb: any, strength: any) {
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
  function heat(x: any, y: any, r0: any, strength: any) {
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
  // impact shake: decays fast after the beat that causes it
  function globe() {
    const q = circle(0, 0, 165, blue, null);
    c.save();
    c.clip(q);
    const land = (d: any) => path(d, green, ink, 2.7);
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
  function person(x: any, y: any, z: any = 1, a: any = 0, jump: any = false) {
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
  function flag(x: any, y: any, a: any = 0) {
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
  function plane(x: any, y: any, a: any) {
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
  function drill(x: any, y: any, z: any) {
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
      rawCircle(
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
        const cubic = (a0: any, a1: any, a2: any, a3: any) =>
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
      text("↑ °C", 193, 280, 42, red);
    }
  } else if (i === 10 && b > 4.9) {
    intro();
    person(552, 421, 0.9, 2.91, true);
    text(b < 7 ? "وصلنا!" : "من الصفر", 745, 304, 33);
  } else if (i === 9 || i === 10) {
    const real = i === 10;
    const exactSeconds = real ? 2291 : 2532 * seg(b, 1, 6.1);
    const seconds = Math.floor(exactSeconds);
    group(thumb ? 480 : 323, 270, thumb ? 1.36 : 1, 0, () => {
      layers();
      tunnel();
      person(
        0,
        -158 * Math.cos((exactSeconds / (real ? 2291 : 2532)) * pi) + 15,
        0.42,
        0,
        true,
      );
    });
    group(thumb ? 624 : 724, 253, thumb ? 1.15 : 1, 0, () => {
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
      if (b >= 4 && !real) text("t = π √(R / g)", 724, 87, 29);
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
              j * 30,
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
        if (b < 3)
          for (let j = 0; j < 42; j++)
            circle(
              rnd(j) * 34 - 17,
              ((rnd(j + 1) * 360 + t * 30) % 360) - 180,
              2,
              "#5092af",
              null,
            );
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
  if (shakeFrame) c.restore();
  if (flash > 0.012 && !thumb) {
    c.fillStyle = `rgba(255,252,245,${flash})`;
    c.fillRect(0, 0, 960, 540);
  }
  if (caption) {
    c.font = "700 19px Cairo";
    let rows = [""];
    for (const word of beat.text.split(" ")) {
      let j = rows.length - 1;
      if (c.measureText(rows[j] + word).width > 790) rows.push(word + " ");
      else rows[j] += word + " ";
    }
    rows.forEach((r: any, j: any) => {
      let y = 519 - (rows.length - 1 - j) * 32;
      c.fillStyle = "#141922ea";
      c.fillRect(
        465 - c.measureText(r).width / 2,
        y - 25,
        c.measureText(r).width + 30,
        34,
      );
      text(r, 480, y, 19, white);
    });
  }
}

export const drawScene: SceneDraw = (ctx: any, L: any, S: any, sc: any) => {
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
  drawFrame(ctx, t);
  ctx.restore();
};
