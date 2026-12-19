import test from "node:test";
import assert from "node:assert/strict";
import { frameCount, frameToTime, timeToFrame, mulberry32, clamp } from "../src/utils/math.ts";
import { easeInOutCubic, easeOutCubic, smoothstep } from "../src/utils/easing.ts";

test("frame/time conversion follows frame i = i / fps", () => {
  assert.equal(frameToTime(45, 30), 1.5);
  assert.equal(timeToFrame(1.5, 30), 45);
  assert.equal(frameCount(6, 30), 180);
});

test("easing functions preserve endpoints", () => {
  for (const easing of [easeInOutCubic, easeOutCubic]) {
    assert.equal(easing(0), 0);
    assert.equal(easing(1), 1);
  }
  assert.equal(smoothstep(0, 1, 0), 0);
  assert.equal(smoothstep(0, 1, 1), 1);
});

test("seeded PRNG is reproducible", () => {
  const a = mulberry32(42);
  const b = mulberry32(42);
  assert.deepEqual(Array.from({ length: 8 }, a), Array.from({ length: 8 }, b));
});

test("clamp bounds values", () => {
  assert.equal(clamp(-1, 0, 1), 0);
  assert.equal(clamp(2, 0, 1), 1);
  assert.equal(clamp(0.4, 0, 1), 0.4);
});
