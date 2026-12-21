import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const epDir = path.resolve("src/episodes/EP001-bridge-from-scratch");
const projectEp = path.resolve("episodes/EP001-bridge-from-scratch");
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));

test("narration.json carries the canonical EP001 timing manifest", () => {
  const n = readJson(path.join(epDir, "narration.json"));
  assert.equal(n.version, 1);
  assert.ok(Math.abs(n.total - 1190.91) < 0.01, `total ${n.total}`);
  assert.equal(n.scenes.length, 19);
  assert.equal(n.speechParts, 125);
  assert.equal(n.silenceParts, 2);

  let beats = 0;
  let parts = 0;
  for (const scene of n.scenes) {
    assert.ok(Number.isFinite(scene.start) && Number.isFinite(scene.end));
    assert.ok(scene.end > scene.start);
    assert.ok(scene.tag && scene.title);
    assert.ok(scene.beats.length > 0);
    for (const beat of scene.beats) {
      assert.ok(beat.text);
      assert.ok(beat.partId);
      assert.ok(Number.isFinite(beat.start) && Number.isFinite(beat.end));
      assert.ok(beat.start >= scene.start - 1e-6);
      assert.ok(beat.end <= scene.end + 1e-6);
      assert.ok(beat.end >= beat.start);
    }
    for (const [k, v] of Object.entries(scene.cues)) {
      assert.ok(Number.isFinite(v), `cue ${scene.i}:${k}`);
    }
    beats += scene.beats.length;
    parts += scene.parts.length;
  }
  assert.equal(beats, 366);
  assert.equal(parts, 127);
  const speech = n.scenes
    .flatMap((s) => s.parts)
    .filter((p) => p.kind === "speech");
  assert.equal(speech.length, 125);
  assert.ok(speech.every((p) => p.file === `/audio/EP001-native/parts/${p.id}.wav`));
});

test("episode.json carries metadata, assets and both surface copies", () => {
  const m = readJson(path.join(epDir, "episode.json"));
  for (const key of ["id", "slug", "title", "lang", "dir"]) {
    assert.ok(typeof m[key] === "string" && m[key].length > 0, key);
  }
  assert.equal(m.id, "EP001");
  assert.equal(m.slug, "EP001-bridge-from-scratch");
  assert.equal(m.lang, "ar");
  assert.equal(m.dir, "rtl");
  assert.equal(m.audio.dir, "/audio/EP001-native/parts");

  for (const key of ["kicker", "titleHtml", "ariaLabel"]) {
    assert.ok(m.cover[key], `cover.${key}`);
  }
  for (const key of [
    "documentTitle",
    "filmAriaLabel",
    "brand",
    "epLabel",
    "initialTag",
    "initialTitle",
    "voicesCopy",
    "exportName",
  ]) {
    assert.ok(m.standalone[key], `standalone.${key}`);
  }
  for (const key of [
    "documentTitle",
    "documentDescription",
    "projectName",
    "notesSubtitle",
    "notesBody",
    "standaloneLabel",
    "exportName",
    "srtName",
  ]) {
    assert.ok(m.studio[key], `studio.${key}`);
  }
  assert.equal(m.cover.kicker, "تحدّي الهندسة");
  assert.equal(m.cover.titleHtml, "كيف تبني <em>جسراً</em> من الصفر؟");
  assert.equal(m.standalone.exportName, "EP001-How-to-Build-a-Bridge");
  assert.equal(m.studio.projectName, "Bridge from Scratch");
  assert.equal(m.studio.srtName, "bridge-ar.srt");
  assert.equal(
    m.studio.notesBody,
    "The original canyon artwork was sharpened without generating new imagery. Captions have more reading time, and the scene counter is hidden.",
  );
  assert.equal(m.standalone.disclaimer, "");
});

test("episode assets exist and are non-empty", () => {
  for (const name of [
    "cairo.woff2",
    "Cairo-LICENSE.txt",
    "canyon.jpg",
    "cover.jpg",
  ]) {
    const p = path.join(epDir, "assets", name);
    assert.ok(existsSync(p), name);
    assert.ok(statSync(p).size > 0, name);
  }
});

test("legacy dialect data is archived under 02_script/legacy", () => {
  const legacy = path.join(projectEp, "02_script/legacy");
  const script = readJson(path.join(legacy, "script_dialect.json"));
  const timings = readJson(path.join(legacy, "timings_dialect.json"));
  assert.ok(Array.isArray(script) && script.length > 0);
  assert.ok(timings && typeof timings === "object");
});

test("episode styles and scenes follow the module conventions", () => {
  const css = readFileSync(path.join(epDir, "styles.css"), "utf8");
  assert.ok(css.includes("./assets/cairo.woff2"));
  assert.ok(css.includes("./assets/canyon.jpg"));
  assert.ok(!css.includes("_build"));

  const sceneFiles = readdirSync(path.join(epDir, "scenes"))
    .filter((f) => /^scene_\d+\.ts$/.test(f))
    .sort();
  assert.equal(sceneFiles.length, 19);
  for (const f of sceneFiles) {
    const src = readFileSync(path.join(epDir, "scenes", f), "utf8");
    assert.ok(src.includes("export const draw"), f);
    assert.ok(!src.includes("DRAW["), f);
  }
  assert.ok(existsSync(path.join(epDir, "scenes/index.ts")));
  assert.ok(existsSync(path.join(epDir, "index.ts")));
  assert.ok(existsSync(path.resolve("src/episodes/registry.ts")));
});
