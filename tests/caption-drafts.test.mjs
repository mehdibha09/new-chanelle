import test from "node:test";
import assert from "node:assert/strict";
import {
  applyCaptionDrafts,
  captionDraftCount,
  normalizeCaptionDrafts,
  setCaptionDraft,
} from "../src/studio/captions.ts";

const narration = {
  version: 1,
  lead: 0.35,
  total: 10,
  speechParts: 2,
  silenceParts: 0,
  scenes: [
    {
      i: 0,
      tag: "A",
      title: "One",
      start: 0,
      end: 5,
      parts: [],
      cues: {},
      beats: [
        { text: "first", start: 0.2, end: 2, partId: "p1" },
        { text: "second", start: 2, end: 4, partId: "p2", silent: true },
      ],
    },
    {
      i: 1,
      tag: "B",
      title: "Two",
      start: 5,
      end: 10,
      parts: [],
      cues: {},
      beats: [{ text: "third", start: 5, end: 8, partId: "p3" }],
    },
  ],
};

test("normalizeCaptionDrafts keeps string entries only", () => {
  assert.deepEqual(
    normalizeCaptionDrafts({ "0:0": "x", b: 4, "": "y", c: null }),
    { "0:0": "x" },
  );
  assert.deepEqual(normalizeCaptionDrafts(null), {});
});

test("setCaptionDraft adds changes and removes a restored original", () => {
  let drafts = setCaptionDraft({}, "0:0", "edited", "first");
  assert.deepEqual(drafts, { "0:0": "edited" });
  drafts = setCaptionDraft(drafts, "0:0", "first", "first");
  assert.deepEqual(drafts, {});
});

test("applyCaptionDrafts patches only matching beats and shares untouched scenes", () => {
  const next = applyCaptionDrafts(narration, { "0:0": "FIRST", "1:0": "THIRD" });
  assert.equal(next.scenes[0].beats[0].text, "FIRST");
  assert.equal(next.scenes[0].beats[1].text, "second");
  assert.equal(next.scenes[1].beats[0].text, "THIRD");
  assert.equal(next.scenes[0].tag, "A");
  assert.equal(applyCaptionDrafts(narration, {}), narration);
  assert.equal(captionDraftCount({ "0:0": "a", "0:1": "b" }), 2);
});

test("drafts address beats individually when one narration part is split", () => {
  const next = applyCaptionDrafts(narration, { "0:1": "SECOND" });
  assert.equal(next.scenes[0].beats[0].text, "first");
  assert.equal(next.scenes[0].beats[1].text, "SECOND");
});
