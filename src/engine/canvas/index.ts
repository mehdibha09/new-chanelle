import { withComponent } from "../runtime.ts";
import * as primitives from "./primitives.ts";
import * as scenery from "./scenery.ts";

export * from "./theme.ts";
export * from "./math.ts";
export type {
  Paint,
  Dash,
  TxtOpts,
  LabelOpts,
  CardOpts,
  BackdropOpts,
  SheetOpts,
  BookOpts,
  PylonOpts,
  TagPillOpts,
} from "./primitives.ts";
export type {
  DimHOpts,
  DimVOpts,
  ValleyOpts,
  WaterOpts,
  TruckOpts,
  BeamIOpts,
  DeckSideOpts,
  GaugeOpts,
} from "./scenery.ts";

type DrawFn = (ctx: CanvasRenderingContext2D, ...args: any[]) => unknown;

function short(value: unknown, max = 30) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function componentize<F extends DrawFn>(
  key: string,
  label: string | ((args: Parameters<F>) => string),
  fn: F,
): F {
  const wrapped = (...args: Parameters<F>) => {
    const ctx = args[0] as CanvasRenderingContext2D;
    const name = typeof label === "function" ? label(args) : label;
    return withComponent(ctx, key, name, () =>
      (fn as (...values: unknown[]) => unknown)(...args),
    );
  };
  return wrapped as F;
}

export const rr = componentize("rr", "Shape", primitives.rr);
export const fillRR = componentize("fill-rr", "Box", primitives.fillRR);
export const line = componentize("line", "Line", primitives.line);
export const curveQ = componentize("curve", "Curve", primitives.curveQ);
export const arrow = componentize("arrow", "Arrow", primitives.arrow);
export const ribbon = componentize("ribbon", "Ribbon", primitives.ribbon);
export const poly = componentize("poly", "Polygon", primitives.poly);
export const txt = componentize(
  "text",
  (args) => `Text · ${short(args[1])}`,
  primitives.txt,
);
export const label = componentize(
  "label",
  (args) => `Label · ${short(args[1])}`,
  primitives.label,
);
export const tickMark = componentize("tick", "Tick", primitives.tickMark);
export const xmark = componentize("cross", "Cross", primitives.xmark);
export const badge = componentize("badge", "Badge", primitives.badge);
export const card = componentize("card", "Card", primitives.card);
export const sheet = componentize("sheet", "Paper", primitives.sheet);
export const book = componentize("book", "Book", primitives.book);
export const pylon = componentize("pylon", "Pylon", primitives.pylon);
export const tagPill = componentize(
  "tag",
  (args) => `Tag · ${short(args[1], 22)}`,
  primitives.tagPill,
);
export const glow = componentize("glow", "Glow", primitives.glow);
export const bg = primitives.bg;
export const backdrop = primitives.backdrop;

export const dimH = componentize("dim-h", "Dimension", scenery.dimH);
export const dimV = componentize("dim-v", "Dimension", scenery.dimV);
export const valley = componentize("valley", "Valley", scenery.valley);
export const water = componentize("water", "Water", scenery.water);
export const truck = componentize("truck", "Truck", scenery.truck);
export const drawTruckWings = componentize(
  "truck-wings",
  "Truck wings",
  scenery.drawTruckWings,
);
export const beamI = componentize("beam", "I-beam", scenery.beamI);
export const deckSide = componentize("deck", "Deck", scenery.deckSide);
export const gauge = componentize("gauge", "Gauge", scenery.gauge);
export const sun = componentize("sun", "Sun", scenery.sun);
export const clockFace = componentize("clock", "Clock", scenery.clockFace);
