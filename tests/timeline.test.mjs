import test from "node:test";
import assert from "node:assert/strict";
import { TimelineManager } from "../src/core/TimelineManager.ts";

test("timeline invokes tracks only inside their active interval", () => {
  const timeline = new TimelineManager(5, 30);
  const seen = [];
  timeline.add(1, 3, (time) => seen.push(time));

  timeline.apply(0);
  timeline.apply(1);
  timeline.apply(2);
  timeline.apply(3);
  timeline.apply(5);
  assert.deepEqual(seen, [0, 1, 2]);
});

test("timeline can be sought in arbitrary order deterministically", () => {
  const timeline = new TimelineManager(6, 30);
  const state = { value: -1 };
  timeline.add(2, 4, (localTime) => { state.value = localTime; });

  timeline.apply(3.25);
  assert.equal(state.value, 1.25);
  timeline.apply(2.5);
  assert.equal(state.value, 0.5);
  timeline.apply(3.25);
  assert.equal(state.value, 1.25);
});

test("full-duration baseline runs before active animation tracks", () => {
  const timeline = new TimelineManager(6, 30);
  const state = { value: 0 };
  timeline.add(0, 6, () => { state.value = 0; });
  timeline.add(2, 4, (localTime) => { state.value = localTime + 10; });

  timeline.apply(3);
  assert.equal(state.value, 11);
  timeline.apply(1);
  assert.equal(state.value, 0);
  timeline.apply(3);
  assert.equal(state.value, 11);
});

test("timeline rejects invalid track windows", () => {
  const timeline = new TimelineManager(4, 30);
  assert.throws(() => timeline.add(-1, 1, () => {}), /Invalid track window/);
  assert.throws(() => timeline.add(2, 2, () => {}), /Invalid track window/);
  assert.throws(() => timeline.add(1, 5, () => {}), /Invalid track window/);
});

test("timeline converts duration and frames consistently", () => {
  const timeline = new TimelineManager(6, 30);
  assert.equal(timeline.frameCount, 180);
  assert.equal(timeline.timeForFrame(45), 1.5);
  assert.equal(timeline.frameForTime(1.5), 45);
});
