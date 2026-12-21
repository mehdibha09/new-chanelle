import test from "node:test";
import assert from "node:assert/strict";
import { mergeInspections } from "../src/studio/inspection.ts";

const node = (id, name, order) => ({
  id,
  name,
  kind: id.startsWith("group:") ? "group" : "element",
  parentId: null,
  depth: 0,
  order,
  sceneIndex: 2,
});

test("mergeInspections unions nodes and keeps the first box per id", () => {
  const merged = mergeInspections([
    {
      sceneIndex: 2,
      time: 10,
      nodes: [node("group:scene:1", "Scene", 0), node("element:line:1", "Line", 1)],
      boxes: { "element:line:1": { x: 1, y: 2, width: 3, height: 4 } },
      transforms: {},
    },
    {
      sceneIndex: 2,
      time: 20,
      nodes: [node("group:scene:1", "Scene", 0), node("element:text:1", "Text", 1)],
      boxes: {
        "element:line:1": { x: 9, y: 9, width: 9, height: 9 },
        "element:text:1": { x: 5, y: 6, width: 7, height: 8 },
      },
      transforms: { "element:text:1": { dx: 4 } },
    },
  ]);

  assert.ok(merged);
  assert.equal(merged.nodes.length, 3);
  assert.deepEqual(merged.boxes["element:line:1"], {
    x: 1,
    y: 2,
    width: 3,
    height: 4,
  });
  assert.deepEqual(merged.transforms, { "element:text:1": { dx: 4 } });
  assert.equal(merged.time, 20);
});

test("mergeInspections returns null when no frame is available", () => {
  assert.equal(mergeInspections([]), null);
});
