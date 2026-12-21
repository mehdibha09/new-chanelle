import test from "node:test";
import assert from "node:assert/strict";
import { resolvePartUrl } from "../src/engine/narration.ts";

const dir = "/audio/EP001-native/parts";

test("resolvePartUrl serves parts from the web root over http", () => {
  assert.equal(
    resolvePartUrl("p1", dir, {
      protocol: "https:",
      pathname: "/episodes/EP001-bridge-from-scratch/index.html",
    }),
    "/audio/EP001-native/parts/p1.wav",
  );
});

test("resolvePartUrl walks out of a public episode page for file URLs", () => {
  assert.equal(
    resolvePartUrl("p1", dir, {
      protocol: "file:",
      pathname: "/home/u/public/episodes/EP001-bridge-from-scratch/index.html",
    }),
    "../../audio/EP001-native/parts/p1.wav",
  );
});

test("resolvePartUrl walks out of a source episode page for file URLs", () => {
  assert.equal(
    resolvePartUrl("p1", dir, {
      protocol: "file:",
      pathname: "/home/u/episodes/EP001-bridge-from-scratch/index.html",
    }),
    "../../public/audio/EP001-native/parts/p1.wav",
  );
});

test("resolvePartUrl normalizes trailing and leading slashes in the audio dir", () => {
  assert.equal(
    resolvePartUrl("p2", "/audio/EP001-native/parts/", {
      protocol: "http:",
      pathname: "/",
    }),
    "/audio/EP001-native/parts/p2.wav",
  );
  assert.equal(
    resolvePartUrl("p2", "audio/EP001-native/parts", {
      protocol: "file:",
      pathname: "/home/u/public/episodes/EP001-bridge-from-scratch/index.html",
    }),
    "../../audio/EP001-native/parts/p2.wav",
  );
});
