import test from "node:test";
import assert from "node:assert/strict";
import {
  createTimeline,
  sourceTime,
  sceneIndexAt,
  beatAt,
  activeBeatAt,
  cues,
} from "../src/engine/timeline.ts";
import { clamp, smooth, seg } from "../src/engine/canvas/math.ts";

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
      beats: [
        { text: "one", start: 0.5, end: 2, partId: "p1" },
        { text: "two", start: 2.5, end: 4.5, partId: "p2" },
        { text: "[pause]", start: 4.6, end: 5, partId: "s1", silent: true },
      ],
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

test("createTimeline maps narration beats to track cues", () => {
  const track = createTimeline(fixture);
  assert.equal(track.total, 10);
  assert.equal(track.cues.length, 4);
  assert.deepEqual(track.cues[0], {
    scene: 0,
    i: 0,
    start: 0.5,
    end: 2,
    sourceStart: 0.5,
    sourceEnd: 2,
    text: "one",
    silent: false,
    partId: "p1",
  });
  assert.equal(track.cues[2].silent, true);
  assert.equal(track.cues[3].scene, 1);
  assert.equal(track.cues[3].text, "three");
});

test("createTimeline applies pace to track times and sourceTime inverts it", () => {
  const track = createTimeline(fixture, 1.5);
  assert.equal(track.total, 15);
  assert.equal(track.cues[0].start, 0.75);
  assert.equal(track.cues[0].end, 3);
  assert.equal(track.cues[0].sourceStart, 0.5);
  assert.equal(track.cues[0].sourceEnd, 2);
  assert.equal(sourceTime(track, 3), 2);
  assert.equal(sourceTime(track, -5), 0);
  assert.equal(sourceTime(track, 1e6), 9.999);
  assert.equal(sourceTime(createTimeline(fixture), 1e6), 9.999);
});

test("createTimeline rejects invalid paces", () => {
  for (const pace of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => createTimeline(fixture, pace), RangeError);
  }
});

test("scene and beat lookups normalize source time", () => {
  assert.equal(sceneIndexAt(fixture, -3), 0);
  assert.equal(sceneIndexAt(fixture, 2), 0);
  assert.equal(sceneIndexAt(fixture, 5), 1);
  assert.equal(sceneIndexAt(fixture, 99), 1);

  const atStart = beatAt(fixture, 0.4);
  assert.equal(atStart.idx, 0);
  assert.equal(atStart.pre, true);
  assert.equal(atStart.beat.text, "one");

  const mid = beatAt(fixture, 3);
  assert.equal(mid.idx, 1);
  assert.equal(mid.beat.text, "two");
  assert.equal(mid.pre, false);
  assert.equal(mid.local, 0.5);

  const last = beatAt(fixture, 99);
  assert.equal(last.scene.i, 1);
  assert.equal(last.beat.text, "three");
});

test("activeBeatAt reports scene index, pre state and clamped beat", () => {
  const pre = activeBeatAt(fixture, 0.4);
  assert.equal(pre.sceneIndex, 0);
  assert.equal(pre.pre, true);
  assert.equal(pre.beat.text, "one");

  const one = activeBeatAt(fixture, 1);
  assert.equal(one.sceneIndex, 0);
  assert.equal(one.beatIndex, 0);
  assert.equal(one.beat.text, "one");
  assert.equal(one.pre, false);

  const silent = activeBeatAt(fixture, 4.7);
  assert.equal(silent.beatIndex, 2);
  assert.equal(silent.beat.text, "[pause]");

  const nextScenePre = activeBeatAt(fixture, 5.2);
  assert.equal(nextScenePre.sceneIndex, 1);
  assert.equal(nextScenePre.pre, true);
  assert.equal(nextScenePre.beat.text, "three");

  const clamped = activeBeatAt(fixture, 12);
  assert.equal(clamped.sceneIndex, 1);
  assert.equal(clamped.beat.text, "three");
  assert.equal(clamped.pre, false);
});

test("cues helper mirrors old core_d timing helpers", () => {
  const scene = fixture.scenes[0];
  const L = 2.5;
  const { q, at, off, win } = cues(scene, L);

  assert.equal(q("break"), 2);
  assert.equal(q(1), 2.5);
  assert.equal(q("missing"), 0.5);
  assert.equal(at("break", 1), smooth(seg(L, 2, 3)));
  assert.equal(at("break"), smooth(seg(L, 2, 2.5)));
  assert.equal(off("break", 0.5), 1 - smooth(seg(L, 1.5, 2)));
  assert.equal(win("break", "break", 0.4), at("break", 0.4) * off("break", 0.4));

  const second = cues(fixture.scenes[1], 6);
  assert.equal(second.q("end"), 4);
  assert.equal(second.q("missing"), 4);
  assert.equal(second.at("end", 1), smooth(seg(6, 4, 5)));
  assert.equal(clamp(0.25, 0, 1), 0.25);
});
