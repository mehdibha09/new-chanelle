import test from "node:test";
import assert from "node:assert/strict";
import {
  applyTransform,
  componentTransform,
  countTransforms,
  EMPTY_LAYOUT,
  isIdentityTransform,
  normalizeLayout,
  removeComponentTransform,
  resetCamera,
  sceneCamera,
  setComponentTransform,
  setSceneCamera,
} from "../src/engine/layout.ts";

test("normalizeLayout keeps valid transforms and drops noise", () => {
  const layout = normalizeLayout({
    version: 9,
    camera: { dx: 12, dy: "x", scale: 0, rotation: 0.2 },
    scenes: {
      0: {
        camera: { dx: 3 },
        components: {
          "element:line:1": { dx: 4, dy: 5, scale: 1.25, rotation: 0 },
          "element:line:2": {},
        },
      },
      bad: "nope",
    },
  });
  assert.deepEqual(layout, {
    version: 1,
    camera: { dx: 12, rotation: 0.2 },
    scenes: {
      0: {
        camera: { dx: 3 },
        components: { "element:line:1": { dx: 4, dy: 5, scale: 1.25 } },
      },
    },
  });
});

test("setComponentTransform merges, then removes identity entries", () => {
  let layout = setComponentTransform(EMPTY_LAYOUT, 2, "group:truck:1", {
    dx: 30,
  });
  assert.deepEqual(componentTransform(layout, 2, "group:truck:1"), { dx: 30 });
  layout = setComponentTransform(layout, 2, "group:truck:1", { dy: -10 });
  assert.deepEqual(componentTransform(layout, 2, "group:truck:1"), {
    dx: 30,
    dy: -10,
  });
  assert.equal(countTransforms(layout), 1);
  layout = removeComponentTransform(layout, 2, "group:truck:1");
  assert.equal(componentTransform(layout, 2, "group:truck:1"), undefined);
  assert.equal(countTransforms(layout), 0);
});

test("camera offsets are stored globally and per scene", () => {
  let layout = setSceneCamera(EMPTY_LAYOUT, null, { dx: 10, dy: 4 });
  layout = setSceneCamera(layout, 3, { scale: 1.1 });
  assert.deepEqual(layout.camera, { dx: 10, dy: 4 });
  assert.deepEqual(sceneCamera(layout, 3), { scale: 1.1 });
  layout = resetCamera(layout, 3);
  assert.equal(sceneCamera(layout, 3), undefined);
  layout = resetCamera(layout, null);
  assert.equal(layout.camera, undefined);
});

test("applyTransform translates, scales and rotates around the pivot", () => {
  const calls = [];
  const ctx = {
    translate: (...args) => calls.push(["translate", ...args]),
    scale: (...args) => calls.push(["scale", ...args]),
    rotate: (...args) => calls.push(["rotate", ...args]),
  };
  applyTransform(ctx, { dx: 5, dy: 6, scale: 2, rotation: 0.5, pivotX: 100, pivotY: 50 });
  assert.deepEqual(calls, [
    ["translate", 5, 6],
    ["translate", 100, 50],
    ["scale", 2, 2],
    ["rotate", 0.5],
    ["translate", -100, -50],
  ]);
  assert.equal(isIdentityTransform({ scale: 1 }), true);
  assert.equal(isIdentityTransform({ rotation: 0.01 }), false);
});
