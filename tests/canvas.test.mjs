import test from "node:test";
import assert from "node:assert/strict";
import * as kit from "../src/engine/canvas/index.ts";

test("canvas barrel exports the full drawing kit", () => {
  const helpers = [
    "rr", "fillRR", "line", "curveQ", "arrow", "ribbon", "poly", "txt",
    "label", "tickMark", "xmark", "badge", "card", "bg", "dimH", "dimV",
    "valley", "water", "truck", "drawTruckWings", "beamI", "deckSide",
    "gauge", "sun", "clockFace", "backdrop", "sheet", "book", "pylon",
    "tagPill", "glow",
  ];
  for (const name of helpers) {
    assert.equal(typeof kit[name], "function", `${name} should be exported`);
  }
  assert.equal(kit.W, 1920);
  assert.equal(kit.H, 1080);
  assert.equal(kit.CX, 960);
});

test("theme palette and text style constants match the film", () => {
  assert.equal(kit.C.bg, "#F4F3EF");
  assert.equal(kit.C.orange, "#FF8A00");
  assert.equal(kit.C.gold, "#E3A008");
  assert.match(kit.FONT, /^Cairo,/);
});

test("math helpers keep legacy outputs", () => {
  assert.equal(kit.rgba("#FF8A00", 0.5), "rgba(255,138,0,0.500)");
  assert.equal(kit.rgba("#fff", 2), "rgba(255,255,255,1.000)");
  assert.equal(kit.mixHex("#000000", "#ffffff", 0.5), "#808080");
  assert.equal(kit.clamp(5), 1);
  assert.equal(kit.clamp(-1), 0);
  assert.equal(kit.clamp(5, 2, 10), 5);
  assert.equal(kit.lerp(2, 10, 0.25), 4);
  assert.equal(kit.smooth(0.5), 0.5);
  assert.equal(kit.seg(0.5, 0, 1), 0.5);
  assert.equal(kit.eIO(0.5), 0.5);
  assert.equal(kit.eIO(0), 0);
  assert.equal(kit.eIO(1), 1);
  assert.equal(kit.eOut(0), 0);
  assert.equal(kit.eIn(1), 1);
  assert.equal(kit.ar(123), "١٢٣");
  assert.equal(kit.fmt(65), "01:05");
  assert.equal(kit.hexRGB(0xff8a00)[0], 255);
});
