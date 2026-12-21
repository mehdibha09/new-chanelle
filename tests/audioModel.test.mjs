import test from "node:test";
import assert from "node:assert/strict";
import {
  MIN_AUDIO_SECONDS,
  clampClip,
  moveClip,
  trimClipLeft,
  trimClipRight,
} from "../src/studio/audio/audioModel.ts";

const clip = (overrides = {}) => ({
  id: "a",
  name: "Audio",
  kind: "music",
  start: 10,
  sourceStart: 2,
  duration: 5,
  sourceDuration: 20,
  volume: 0.8,
  ...overrides,
});

test("moveClip moves freely inside timeline", () => {
  assert.equal(moveClip(clip(), 20, 60).start, 20);
});

test("moveClip clamps start to timeline bounds", () => {
  assert.equal(moveClip(clip(), -4, 60).start, 0);
  assert.equal(moveClip(clip(), 58, 60).start, 55);
});

test("trimClipLeft extends earlier when source has room", () => {
  const next = trimClipLeft(clip(), -5, 60);
  assert.equal(next.sourceStart, 0);
  assert.equal(next.start, 8);
  assert.equal(next.duration, 7);
});

test("trimClipLeft cannot pass source start or timeline start", () => {
  const atZero = trimClipLeft(clip({ sourceStart: 0 }), -3, 60);
  assert.equal(atZero.sourceStart, 0);
  assert.equal(atZero.start, 10);
  assert.equal(atZero.duration, 5);

  const atTimelineStart = trimClipLeft(
    clip({ start: 1, sourceStart: 5 }),
    -6,
    60,
  );
  assert.equal(atTimelineStart.start, 0);
  assert.equal(atTimelineStart.sourceStart, 4);
  assert.equal(atTimelineStart.duration, 6);
});

test("trimClipLeft shortens and keeps minimum length", () => {
  const next = trimClipLeft(clip(), 2, 60);
  assert.equal(next.start, 12);
  assert.equal(next.sourceStart, 4);
  assert.equal(next.duration, 3);

  const tiny = trimClipLeft(clip(), 50, 60);
  assert.ok(Math.abs(tiny.duration - MIN_AUDIO_SECONDS) < 1e-9);
  assert.ok(Math.abs(tiny.start + tiny.duration - 15) < 1e-9);
});

test("trimClipRight clamps to source end, timeline end and minimum length", () => {
  assert.equal(trimClipRight(clip(), 100, 60).duration, 18);
  assert.equal(trimClipRight(clip({ start: 55, sourceStart: 0 }), 100, 60).duration, 5);
  assert.equal(trimClipRight(clip(), -100, 60).duration, MIN_AUDIO_SECONDS);
});

test("clampClip fits existing clip into a shortened timeline", () => {
  const next = clampClip(clip({ start: 50, duration: 8 }), 40);
  assert.equal(next.duration, 8);
  assert.equal(next.start, 32);
  assert.equal(clampClip(clip({ volume: 3 }), 60).volume, 1);
});
