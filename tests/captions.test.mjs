import test from "node:test";
import assert from "node:assert/strict";
import {
  captionStateAt,
  wrapCaptionLines,
  drawCaptionOverlay,
  formatSrt,
  buildSrtBlob,
} from "../src/engine/captions.ts";
import { createTimeline } from "../src/engine/timeline.ts";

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

test("captionStateAt handles pre-roll, fade edges and silent beats", () => {
  const pre = captionStateAt(fixture, 0.4);
  assert.equal(pre.pre, true);
  assert.equal(pre.sceneIndex, 0);
  assert.equal(pre.silent, false);
  assert.equal(pre.sub, "");
  assert.equal(pre.opacity, 0);
  assert.equal(pre.offsetY, 10);

  const fadingIn = captionStateAt(fixture, 0.6);
  assert.equal(fadingIn.sub, "one");
  assert.ok(fadingIn.opacity > 0 && fadingIn.opacity < 1);
  assert.ok(fadingIn.offsetY > 0 && fadingIn.offsetY < 10);

  const full = captionStateAt(fixture, 1);
  assert.equal(full.sub, "one");
  assert.equal(full.opacity, 1);
  assert.equal(full.offsetY, 0);

  const fadingOut = captionStateAt(fixture, 1.9);
  assert.ok(fadingOut.opacity > 0 && fadingOut.opacity < 1);

  const silent = captionStateAt(fixture, 4.7);
  assert.equal(silent.silent, true);
  assert.equal(silent.beatIndex, 2);
  assert.equal(silent.sub, "");
  assert.equal(silent.opacity, 0);

  const second = captionStateAt(fixture, 6.5);
  assert.equal(second.sceneIndex, 1);
  assert.equal(second.tag, "B");
  assert.equal(second.title, "Second");
  assert.equal(second.sub, "three");

  const bracketSilent = captionStateAt(
    {
      ...fixture,
      scenes: [
        {
          ...fixture.scenes[0],
          beats: [
            { text: "one", start: 0.5, end: 2, partId: "p1" },
            { text: "[pause]", start: 2.5, end: 4.5, partId: "p2" },
          ],
        },
      ],
    },
    3,
  );
  assert.equal(bracketSilent.silent, true);
  assert.equal(bracketSilent.sub, "");
});

test("wrapCaptionLines wraps words to the max width", () => {
  const measure = { measureText: (s) => ({ width: s.length * 10 }) };
  assert.deepEqual(wrapCaptionLines(measure, "one two three", 80), [
    "one two",
    "three",
  ]);
  assert.deepEqual(
    wrapCaptionLines(measure, "supercalifragilistic", 80),
    ["supercalifragilistic"],
  );
  assert.deepEqual(wrapCaptionLines(measure, "", 1640), []);
  assert.deepEqual(wrapCaptionLines(measure, "   ", 1640), []);
});

function fakeCtx() {
  const ops = [];
  const grad = { addColorStop() {} };
  const base = {
    fillStyle: "",
    strokeStyle: "",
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
        ops.push({
          method: p,
          args,
          fillStyle: t.fillStyle,
          globalAlpha: t.globalAlpha,
          font: t.font,
        });
      };
    },
    set(t, p, v) {
      t[p] = v;
      return true;
    },
  });
}

test("drawCaptionOverlay draws boxed captions only for visible beats", () => {
  const active = fakeCtx();
  drawCaptionOverlay(active, fixture, 1, 52);
  const texts = active.__ops.filter((o) => o.method === "fillText");
  assert.equal(texts.length, 1);
  assert.equal(texts[0].args[0], "one");
  assert.equal(texts[0].args[1], 960);
  assert.equal(texts[0].fillStyle, "white");
  assert.equal(texts[0].font, "700 52px Cairo,Arial");
  assert.ok(active.__ops.some((o) => o.method === "roundRect"));
  const box = active.__ops.find((o) => o.method === "roundRect");
  assert.equal(box.fillStyle, "rgba(13,14,16,.9)");
  assert.equal(box.args[4], 16);

  for (const t of [0.4, 4.7]) {
    const hidden = fakeCtx();
    drawCaptionOverlay(hidden, fixture, t, 52);
    assert.equal(hidden.__ops.length, 0);
  }
});

test("formatSrt numbers visible cues with BOM and millisecond stamps", () => {
  const track = createTimeline(fixture);
  const srt = formatSrt(track);
  assert.ok(srt.startsWith("\uFEFF1\n00:00:00,500 --> 00:00:02,000\none\n"));
  assert.ok(srt.includes("\n2\n00:00:02,500 --> 00:00:04,500\ntwo\n"));
  assert.ok(srt.includes("\n3\n00:00:06,000 --> 00:00:09,500\nthree\n"));
  assert.ok(!srt.includes("[pause]"));
  assert.ok(!srt.includes("00:00:04,600"));

  const long = formatSrt(
    createTimeline({
      ...fixture,
      total: 70,
      scenes: [
        {
          ...fixture.scenes[0],
          end: 70,
          beats: [{ text: "long", start: 61.5, end: 65.25, partId: "p9" }],
        },
      ],
    }),
  );
  assert.ok(long.includes("00:01:01,500 --> 00:01:05,250\nlong\n"));
});

test("buildSrtBlob returns a UTF-8 text blob with the same content", async () => {
  const track = createTimeline(fixture);
  const blob = buildSrtBlob(track);
  assert.equal(blob.type, "text/plain;charset=utf-8");
  const bytes = new Uint8Array(await blob.arrayBuffer());
  assert.deepEqual(Array.from(bytes.slice(0, 3)), [0xef, 0xbb, 0xbf]);
  assert.equal(await blob.text(), formatSrt(track).replace(/^\uFEFF/, ""));
});
