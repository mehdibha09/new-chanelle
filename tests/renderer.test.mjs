import test from "node:test";
import assert from "node:assert/strict";
import { createRenderer } from "../src/engine/renderer.ts";
import { C, H, W } from "../src/engine/canvas/theme.ts";
import { clamp, rgba, smooth } from "../src/engine/canvas/math.ts";

const fixture = {
  version: 1,
  lead: 0,
  total: 10,
  speechParts: 3,
  silenceParts: 1,
  scenes: [
    {
      i: 0,
      tag: "A",
      title: "First",
      start: 0,
      end: 5,
      parts: [],
      cues: { break: 2 },
      beats: [{ text: "one", start: 0.5, end: 2, partId: "p1" }],
    },
    {
      i: 1,
      tag: "B",
      title: "Second",
      start: 5,
      end: 10,
      parts: [],
      cues: { end: 9 },
      beats: [{ text: "three", start: 6, end: 9.5, partId: "p3" }],
    },
  ],
};

function fakeCtx() {
  const ops = [];
  const grad = { addColorStop() {} };
  const base = {
    fillStyle: "#000",
    strokeStyle: "#000",
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    globalAlpha: 1,
    font: "",
    textAlign: "start",
    textBaseline: "alphabetic",
    direction: "inherit",
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetY: 0,
    letterSpacing: "0px",
    measureText: (s) => ({ width: s.length * 10 }),
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
  };
  return new Proxy(base, {
    get(t, p) {
      if (p === "__ops") return ops;
      if (p in t) return t[p];
      return (...args) => {
        ops.push({ method: p, args, fillStyle: t.fillStyle });
      };
    },
    set(t, p, v) {
      t[p] = v;
      return true;
    },
  });
}

function target(width, height) {
  const ctx = fakeCtx();
  return {
    width,
    height,
    ctx,
    getContext(id) {
      return id === "2d" ? ctx : null;
    },
  };
}

function buildRenderer() {
  const calls = [];
  const mark = (i) => (ctx, L, S, sc) => {
    calls.push({ i, L, S, sc });
    ctx.fillStyle = `#scene${i}`;
    ctx.fillRect(11 + i, 22, 33, 44);
  };
  const renderer = createRenderer({
    narration: fixture,
    scenes: [mark(0), mark(1)],
  });
  return { renderer, calls };
}

test("renderTo resets, fits and centers the 1920x1080 film", () => {
  const { renderer, calls } = buildRenderer();
  const t = target(960, 1080);
  renderer.renderTo(t, 1);

  const methods = t.ctx.__ops;
  assert.deepEqual(
    methods.find((o) => o.method === "setTransform").args,
    [1, 0, 0, 1, 0, 0],
  );
  assert.deepEqual(
    methods.find((o) => o.method === "translate").args,
    [0, 270],
  );
  assert.deepEqual(methods.find((o) => o.method === "scale").args, [0.5, 0.5]);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].i, 0);
  assert.equal(calls[0].L, 1);
  assert.equal(calls[0].S, 5);
  assert.equal(calls[0].sc, fixture.scenes[0]);

  const full = target(1920, 1080);
  renderer.renderTo(full, 1);
  assert.deepEqual(
    full.ctx.__ops.find((o) => o.method === "translate").args,
    [0, 0],
  );
  assert.deepEqual(full.ctx.__ops.find((o) => o.method === "scale").args, [
    1, 1,
  ]);
});

test("renderTo clamps source time at both ends", () => {
  const { renderer, calls } = buildRenderer();
  renderer.renderTo(target(1920, 1080), -4);
  assert.equal(calls[0].i, 0);
  assert.equal(calls[0].L, 0);

  renderer.renderTo(target(1920, 1080), 999);
  assert.equal(calls[1].i, 1);
  assert.ok(Math.abs(calls[1].L - 4.999) < 1e-9);
  assert.equal(calls[1].sc, fixture.scenes[1]);
});

test("drawFrame blends scene fades in and out", () => {
  const { renderer } = buildRenderer();
  const mid = fakeCtx();
  renderer.drawFrame(mid, 2);
  const midFades = mid.__ops.filter(
    (o) =>
      o.method === "fillRect" &&
      o.args.join(",") === `0,0,${W},${H}` &&
      typeof o.fillStyle === "string" &&
      o.fillStyle.startsWith("rgba(244,243,239,"),
  );
  assert.equal(midFades.length, 0);

  const out = fakeCtx();
  const tOut = 4.95;
  renderer.drawFrame(out, tOut);
  const fadeOut = smooth(clamp((tOut - (5 - 0.24)) / 0.24));
  const fadeOutExpected = rgba(C.bg, fadeOut);
  assert.notEqual(fadeOut, 0);
  const outFades = out.__ops.filter(
    (o) => o.method === "fillRect" && o.fillStyle === fadeOutExpected,
  );
  assert.ok(outFades.length > 0);

  const inn = fakeCtx();
  const tIn = 5.1;
  renderer.drawFrame(inn, tIn);
  const fadeIn = 1 - smooth(clamp((tIn - 5) / 0.3));
  const inFades = inn.__ops.filter(
    (o) => o.method === "fillRect" && o.fillStyle === rgba(C.bg, fadeIn),
  );
  assert.ok(inFades.length > 0);
});
