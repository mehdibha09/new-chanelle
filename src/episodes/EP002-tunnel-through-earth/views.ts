import { rnd, seg } from "../../engine/canvas/math.ts";
export function cut(g: any) {
  const {
    c,
    i,
    b,
    t,
    ar,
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
  } = g;
  const ink = "#202831",
    orange = "#ff821c",
    white = "#fffefa",
    pi = Math.PI,
    sin = Math.sin;
  const label = (en: string, a: string, x: number, y: number, size = 27) =>
    text(ar ? a : en, x, y, size);
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    f: string,
    s: any = null,
    l = 3,
  ) => path(`M${x} ${y}h${w}v${h}h${-w}Z`, f, s, l);
  function tree(x: number, y: number, z: number) {
    group(x, y, z, 0, () => {
      box(-6, -50, 12, 51, "#b97847", ink, 3);
      path(
        "M0 -142L-29 -88H-18L-39 -56H-25L-48 -22Q0 -12 48 -22L25 -56H39L18 -88H29Z",
        "#5bb775",
        ink,
        3.6,
      );
      path(
        "M0 -135L25 -90H14L35 -58H21L43 -24L-13 -20L16 -51L1 -50L15 -82H3Z",
        "#38936b",
        null,
      );
      path("M-18 -88L-5 -86M-25 -56L-8 -53M-21 -30L-17 -35", null, ink, 3);
    });
  }
  if (i === 5 && b >= 4 && b < 7) {
    const center = 480,
      radius = 204,
      offset = -93,
      a = 0.18 + 0.05 * sin(t * 1.5);
    circle(center, 270, radius + 10, "#99dbb7", ink, 4);
    circle(center, 270, radius - 10, white, ink, 3);
    const origin = center + offset;
    for (const d of [-1, 1]) {
      const slope = Math.tan(a),
        len =
          (-d * offset +
            Math.sqrt(
              radius * radius * (1 + slope * slope) -
                slope * slope * offset * offset,
            )) /
          (1 + slope * slope);
      const x = origin + d * len,
        h = slope * len;
      path(
        `M${origin} 270L${x} ${270 - h}A204 204 0 0 ${d > 0 ? 1 : 0} ${x} ${270 + h}Z`,
        d === 1 ? "#79caff66" : "#ffb45577",
        ink,
        2,
      );
      path(
        `M${x} ${270 - h}A204 204 0 0 ${d > 0 ? 1 : 0} ${x} ${270 + h}`,
        null,
        d === 1 ? "#3f98e0" : orange,
        16,
      );
      if (b >= 5) arrow(origin + d * 15, 270, origin + d * 84, 270, ink, 5);
    }
    circle(origin, 270, 12, orange);
    label("Near side", "الجانب القريب", 138, 260);
    label("Far side", "الجانب البعيد", 825, 260);
    label(
      b >= 6 ? "Net pull = 0" : "More mass, farther away",
      b >= 6 ? "المحصلة صفر" : "كتلة أكبر على مسافة أبعد",
      480,
      44,
      25,
    );
    return true;
  }
  if ((i === 9 && b >= 8) || (i === 10 && b >= 1 && b < 3)) {
    const result = i === 10;
    for (const d of [-1, 1]) {
      const x = 480 + 204 * d,
        u = result ? 1 : seg(b, 8, 11);
      label(
        d < 0 ? "Uniform density" : "Denser core",
        d < 0 ? "كثافة منتظمة" : "مركز أكثر كثافة",
        x,
        80,
        28,
      );
      circle(x, 265, 137, d < 0 ? "#a6dcf9" : "#ffd38e", ink, 4);
      for (let j = 0; j < 320; j++) {
        const r = 129 * Math.pow(rnd(j + 8), d < 0 ? 0.5 : 0.5 + 0.86 * u);
        circle(
          x + r * Math.cos(j * 2.4),
          265 + r * sin(j * 2.4),
          3,
          d < 0 ? "#397c9e" : "#b85522",
          null,
        );
      }
      text(
        d < 0 ? "42:12" : result ? "38:11" : "?",
        x,
        471,
        46,
        d < 0 ? ink : orange,
      );
    }
    arrow(449, 265, 511, 265, ink, 6);
    if (result) star(760, 445, 2.4);
    return true;
  }
  const landscape = (end = false) => {
    const sky = c.createLinearGradient(0, 0, 0, 320);
    sky.addColorStop(0, "#91d7ff");
    sky.addColorStop(1, "#e7f9ff");
    box(-30, -20, 1020, 370, sky);
    circle(795, 89, 43, "#ffe582", ink, 3);
    for (let j = 0; j < 12; j++)
      group(795, 89, 1, (j * pi) / 6 + t * 0.05, () =>
        line(54, 0, 63, 0, ink, 3),
      );
    cloud(135, 90, 1.38);
    cloud(643, 71, 0.86);
    cloud(861, 145, 1.1);
    cloud(30, 165, 0.78);
    cloud(497, 181, 0.59);
    for (let j = 0; j < 3; j++)
      group(513 + 32 * j + (t % 4), 95 - 19 * (j % 2), 0.8 + j * 0.13, 0, () =>
        path("M-10 -5Q-4 -5 0 2Q3 -5 10 -6", null, ink, 2.8),
      );
    path(
      "M-20 275L90 181L146 213L247 120L425 285L548 251L670 143L742 203L800 177L990 303V360H-20Z",
      "#99c3d7",
      "#52738b",
      3,
    );
    path(
      "M195 168L247 120L305 174L268 162L252 177L233 158Z M622 185L670 143L722 187L686 178L675 192L653 177Z",
      white,
      "#52738b",
      2.6,
    );
    path(
      "M-30 202Q98 190 311 283Q389 308 508 268T705 247Q846 183 990 221V350H-30Z",
      "#9dd889",
      "#427458",
      3,
    );
    path(
      "M-30 244Q75 230 224 279T499 294Q769 275 990 230V352H-30Z",
      "#77bf72",
      "#32654e",
      3,
    );
    for (const [x, z] of [
      [-10, 1.2],
      [117, 0.83],
      [62, 1.44],
      [870, 0.88],
      [933, 1.43],
      [821, 0.57],
    ])
      tree(x, 319, z);
    for (const x of [18, 173, 252, 738, 888, 955])
      group(x, 321, 1, 0, () =>
        path(
          "M-36 0Q-42 -26 -21 -22C-18 -51 16 -47 19 -24Q43 -26 40 0Z",
          "#64bd60",
        ),
      );
    box(-30, 322, 1030, 250, "#b2714a");
    path(
      "M-30 399Q145 359 328 407T667 396Q825 362 990 407V570H-30Z",
      "#91563b",
      null,
    );
    path(
      "M-20 489Q130 437 313 487T664 480Q845 428 990 482V570H-20Z",
      "#704337",
      null,
    );
    for (let j = 0; j < 100; j++) {
      const x = rnd(j) * 990,
        y = 355 + rnd(j + 381) * 195;
      group(x, y, 0.35 + rnd(j + 81) * 0.9, rnd(j + 543) - 0.5, () => {
        if (j % 4 === 0)
          path("M-13 3L-6 -7L6 -8L14 1L9 7H-10Z", "#cf9264", "#603d30", 2.4);
        else line(-4, 0, 4, 0, j % 2 ? "#e2a37599" : "#4a2d2699", 4);
      });
    }
    path(
      "M-20 320H985V343Q960 351 914 344T824 348Q812 373 796 350Q744 340 707 348T633 346L575 347H356Q290 357 212 345Q183 341 169 356Q154 365 145 344Q88 340 58 348T-20 344Z",
      "#8cd457",
      ink,
      4,
    );
    line(-10, 325, 980, 325, "#c2ee70", 6);
    for (const x of [42, 146, 279, 388, 659, 794, 890])
      group(x, 320, 1, 0, () =>
        path("M-13 0L-17 -12L-4 -4L0 -19L5 -5L14 -11L12 0", "#8cd457", ink, 3),
      );
    path(
      "M420 327Q433 309 520 309T620 327L611 350L617 376L605 390L610 432L598 460L607 489L599 560H437L431 493L438 466L429 429L436 407L422 387L428 366Z",
      "#392b2a",
      ink,
      4,
    );
    path(
      "M425 330Q518 349 615 330L599 371L587 363L579 419L564 453L562 550H476L469 436L455 413L452 359Z",
      "#201f25",
      null,
    );
    if (!end) {
      c.save();
      c.setLineDash([11, 12]);
      c.lineDashOffset = -t * 32;
      path("M395 226Q520 183 520 339V414", null, "#ff922d", 6);
      c.restore();
      path("M503 401L520 420L537 401", null, "#ff922d", 7);
      group(220, 317, 1, 0.29, () => {
        line(0, -125, 0, -17, ink, 14);
        line(0, -125, 0, -17, "#eda65c", 7);
        path("M-18 -156H18Q17 -127 0 -127T-18 -156Z", null, ink, 8);
        path("M-25 -40H25V-21Q22 0 0 7Q-25 -4 -25 -19Z", "#adbccc", ink, 4);
        line(0, -38, 0, -19, ink, 4);
      });
      group(725, 319, 1, 0.055, () => {
        box(-10, -103, 20, 103, "#bc7842", ink, 4);
        path(
          "M-83 -126H81L76 -115L82 -99L79 -66H-80L-76 -79L-83 -94Z",
          "#ffca79",
          ink,
          4,
        );
        line(-72, -117, -40, -117, "#d6924d", 3);
        line(46, -74, 68, -74, "#d6924d", 3);
        text("12,742 km", 0, -86, 27);
      });
      person(350, 319, 2.16, 0.085 + 0.024 * sin(t * 3));
      group(384, 109 + sin(t * 3) * 4, 1, 0.17, () => {
        c.font = "700 60px Cairo,Arial";
        c.fillStyle = ink;
        c.fillText("?", 0, 0);
      });
    } else {
      group(700, 321, 1.95, 0, () => flag(0, 0));
      const y = i === 7 ? 415 - 110 * seg(b, 5, 6) + 115 * seg(b, 8, 9) : 305;
      person(523, y, 1.93, -0.1, true);
      star(445, 142, 2);
      star(592, 99, 2.4);
      if (i !== 7 || b >= 7) {
        path("M608 309V244Q608 225 587 225H573", null, ink, 12);
        line(606, 275, 606, 244, "#b5c3ce", 4);
      }
    }
  };
  if ((i === 0 && (b < 1 || (b >= 5 && b < 7))) || (i === 1 && b < 1)) {
    landscape();
    return true;
  }
  if ((i === 7 && b >= 5) || (i === 10 && b >= 6) || (i === 8 && b >= 7)) {
    landscape(true);
    return true;
  }
  if (
    (i === 2 && (b < 2 || (b >= 4 && b < 6))) ||
    (i === 3 && b >= 1 && b < 3) ||
    (i === 4 && b < 5) ||
    (i === 6 && b >= 6 && b < 8) ||
    (i === 8 && b >= 3 && b < 5)
  ) {
    const boring = i === 2 && b < 2,
      press = i === 2 && !boring,
      fall = i === 4 || i === 6 || i === 8;
    const v =
      i === 6 ? 1 : i === 8 ? 0.65 : i === 4 ? seg(b, 1, 5) : boring ? 0.16 : 0;
    const dist = i === 4 ? Math.max(0, b - 1) ** 2 * 320 : t * v * 610;
    const edge = press ? 155 - 100 * seg(b, 5, 6) : 155;
    box(0, 0, 960, 540, "#fff9ef");
    for (const d of [-1, 1])
      group(480 + d * edge, 0, 1, 0, () => {
        c.scale(d, 1);
        for (let j = -1; j < 8; j++) {
          const y = j * 100 - (dist % 100);
          box(0, y, 410, 101, press ? "#d56746" : "#b27250");
          path(
            `M0 ${y}q103 35 200 7t210 4v55q-150 -35 -230 4T0 ${y + 61}Z`,
            press ? "#f39448" : "#94553c",
            null,
          );
          for (let k = 0; k < 10; k++)
            circle(
              38 + rnd(k + 5) * 290,
              y + 17 + rnd(k + 90) * 70,
              2 + rnd(k + 501) * 7,
              "#ffca8080",
              "#583525",
              2,
            );
          if (!press && !boring) box(0, y, 21, 100, "#becbd5", ink, 3);
        }
        line(0, -5, 0, 550, ink, 5);
      });
    if (boring) {
      box(325, 327, 310, 220, "#a46843", ink);
      drill(480 + sin(t * 48) * 3, 207, 1.69);
      dust(480, 329, 1.6, 100);
    }
    if (press) {
      for (const d of [-1, 1])
        for (let k = 0; k < 3; k++)
          arrow(
            480 + d * (edge + 200),
            118 + k * 124,
            480 + d * (edge + 15),
            118 + k * 124,
            white,
            10,
          );
      label("Pressure", "الضغط", 480, 270, 19);
    }
    if (i === 3 || i === 8)
      for (let j = 0; j < 80; j++) {
        const x = 346 + 270 * rnd(j);
        circle(
          x,
          ((rnd(j + 80) * 560 + t * 65) % 560) - 10,
          i === 3 ? 5 * (1 - seg(b, 2, 3)) : 5,
          "#81caef",
          ink,
          1.5,
        );
      }
    if (fall) {
      for (let j = 0; j < 14; j++) {
        const y = (rnd(j) * 640 + 640 - (dist % 640)) % 640;
        const x = 480 + (j % 2 ? -1 : 1) * (80 + 45 * rnd(j + 1));
        line(x, y, x, y - 85 * v, "#86b6c7", 4);
      }
      if (i === 4) {
        for (const d of [-1, 1])
          box(
            480 + (d < 0 ? -155 : 0) + d * 155 * seg(b, 1, 1.5),
            342,
            155,
            18,
            "#8798a5",
            ink,
          );
      }
      person(480, 344, 1.92, sin(t * 3) * 0.095 * v, v > 0);
      circle(480, 223, 52, "#8de0ff30", ink, 5);
      path("M443 203Q451 184 471 183", null, white, 6);
      const speed =
        i === 4
          ? 7.91 * sin(seg(b, 1.7, 8) * 1.24)
          : i === 6
            ? 7.91
            : 7 - 3 * (b - 3);
      group(790, 240, 1, 0, () => {
        circle(0, 0, 109, white, ink, 5);
        for (let j = 0; j <= 16; j++)
          group(0, 0, 1, -2.25 + (j * 4.5) / 16, () =>
            line(0, -92, 0, -79, j > 12 ? "#ed663c" : ink, 4),
          );
        group(0, 0, 1, -2.25 + (speed / 8) * 4.5, () =>
          line(0, 0, 0, -70, orange, 7),
        );
        circle(0, 0, 8, ink);
        text(speed.toFixed(2) + " km/s", 0, 57, 23);
      });
      if (i === 8 || (i === 4 && v > 0)) {
        const dy = i === 8 ? -55 : 0;
        box(45, 120 + dy, 217, 243, white, ink, 4);
        label(
          i === 8 ? "Air drag" : "Gravity",
          i === 8 ? "مقاومة الهواء" : "الجاذبية",
          152,
          178 + dy,
        );
        arrow(
          152,
          i === 8 ? 319 + dy : 213,
          152,
          i === 8 ? 212 + dy : 338 - 40 * v,
          orange,
          9,
        );
      }
    }
    return true;
  }
  if (i === 6 && b >= 5 && b < 6) {
    const x = 207 + 540 * (b - 5);
    line(45, 338, 915, 338, ink, 5);
    person(110, 335, 1.55);
    group(x, 290, 1, 0, () => {
      box(-76, -47, 152, 62, orange, ink, 4);
      for (const d of [-48, 48])
        group(d, 22, 1, x / 26, () => {
          circle(0, 0, 25, "#a5ccdc", ink, 4);
          line(-18, 0, 18, 0);
        });
      arrow(-65, -97, 94, -97, ink, 6);
    });
    label(
      "No friction • constant speed",
      "بلا احتكاك • سرعة ثابتة",
      480,
      104,
      34,
    );
    return true;
  }
  if ((i === 9 && b >= 3 && b < 5) || (i === 8 && b >= 5 && b < 7)) {
    const spring = i === 9;
    const u = (b - (spring ? 3 : 5)) / 2;
    const fx = (x: number) =>
      Math.cos(x * (spring ? 4 : 7) * pi) *
      (spring ? 1 : Math.exp(-3 * x)) *
      135;
    const y = 251 - fx(u);
    line(87, 251, 875, 251, "#9bb7c6");
    line(355, 70, 355, 433);
    if (spring) {
      line(92, 38, 265, 38, ink, 7);
      let d = "M175 38";
      for (let j = 1; j <= 20; j++)
        d += `L${175 + (j % 2 ? 25 : -25)} ${38 + ((y - 63) * j) / 21}`;
      path(d + `L175 ${y}`, null, ink, 4);
    } else {
      line(114, 54, 114, 452);
      line(236, 54, 236, 452);
    }
    circle(175, y, 27, orange, ink, 4);
    let d = "M355 116";
    for (let j = 1; j <= u * 500; j++) d += `L${355 + j} ${251 - fx(j / 500)}`;
    path(d, null, ink, 5);
    circle(355 + 500 * u, y, 10, orange);
    label(
      spring ? "Ideal spring" : "Motion with drag",
      spring ? "نابض مثالي" : "الحركة مع المقاومة",
      613,
      71,
    );
    return true;
  }
  return false;
}
