import test from "node:test";
import assert from "node:assert/strict";
import { assetSrc, clock } from "../src/studio/utils.ts";

test("clock formats studio time as MM:SS", () => {
  assert.equal(clock(0), "00:00");
  assert.equal(clock(65), "01:05");
  assert.equal(clock(1190.91), "19:50");
});

test("assetSrc resolves string and object asset references", () => {
  assert.equal(assetSrc("x"), "x");
  assert.equal(assetSrc({ src: "x" }), "x");
});
