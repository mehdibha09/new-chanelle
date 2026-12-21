import {
  C,
  deckSide,
  fillRR,
  line,
  mixHex,
  pylon,
  txt,
  valley,
  water,
} from "../../../engine/canvas/index.ts";
import { withGroup } from "../../../engine/runtime.ts";

// A consistent river elevation for the second half of the film.
export function riverStage(
  c: CanvasRenderingContext2D,
  L: number,
  level = 660,
) {
  withGroup(c, "river-stage", "River stage", () => {
    valley(c, 290, 1630, { rim: 512, land: "#dec5a6" });
    water(c, 290, 1630, level, L);
  });
}

export function weight(c: CanvasRenderingContext2D, x: number, y: number) {
  withGroup(c, "weight", "Weight", () => {
    line(c, x, y, x, y + 60, C.ink, 7);
    fillRR(c, x - 57, y + 45, 114, 75, 12, C.orange, C.ink, 5);
    txt(c, "٣٠ طن", x, y + 82, 26, C.ink);
  });
}

export interface StayedOpts {
  top?: number;
  span?: number;
  rise?: number;
  sag?: number;
  stress?: number;
  join?: boolean;
  visible?: number;
}

// Shared cable-stayed bridge, with optional construction and deflection.
export function stayed(
  c: CanvasRenderingContext2D,
  {
    top = 186,
    span = 1,
    rise = 1,
    sag = 0,
    stress = 0,
    join = true,
    visible = 1,
  }: StayedOpts = {},
) {
  withGroup(c, "stayed", "Cable-stayed bridge", () => {
  for (const x of [625, 1295]) {
    pylon(c, x, 755, 755 - (755 - top) * rise, 57);
    fillRR(c, x - 88, 706, 176, 46, 6, C.dark, C.ink, 4);
    for (const d of [-1, 1])
      for (let j = 1; j <= 7; j++) {
        const r = j * 46;
        if (r > 335 * span) continue;
        const xx = x + r * d;
        line(
          c,
          x,
          top + 14 + (7 - j) * 22,
          xx,
          496 + sag * (1 - ((xx - 960) / 670) ** 2),
          mixHex("#ce7026", "#ed3131", stress),
          5,
        );
      }
    if (!join && span > 0.03) deckSide(c, x - 335 * span, x + 335 * span, 500, 55, 0);
  }
  if (join && visible > 0.01) {
    c.save();
    c.globalAlpha = visible;
    deckSide(c, 288, 1632, 500, 54, sag);
    c.restore();
  }
  });
}
