import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import ffprobe from "@ffprobe-installer/ffprobe";

const voiceoverDirectory = "episodes/EP001-paper-bridge/07_voiceover";
const narrationFiles = [1, 2, 3, 4, 5].map((index) =>
  `${voiceoverDirectory}/EP001_VO_00${index}.mp3`,
);

const toSeconds = (timestamp) => {
  const [hours, minutes, seconds] = timestamp.split(":");
  const [wholeSeconds, milliseconds] = seconds.split(",");
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(wholeSeconds) + Number(milliseconds) / 1000;
};

test("EP001 narration assets exist and sum to the five-minute runtime", () => {
  const durations = narrationFiles.map((file) => {
    assert.ok(statSync(file).size > 0, `Missing or empty narration asset: ${file}`);
    return Number(execFileSync(ffprobe.path, [
      "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file,
    ], { encoding: "utf8" }).trim());
  });
  assert.ok(Math.abs(durations.reduce((sum, duration) => sum + duration, 0) - 299.712) < 0.02);
});

test("EP001 Arabic subtitle file is ordered, non-overlapping, and spans narration", () => {
  const content = readFileSync(`${voiceoverDirectory}/EP001_ar.srt`, "utf8").trim();
  const cues = content.split(/\n\s*\n/).map((block, index) => {
    const [number, timing, ...text] = block.split("\n");
    assert.equal(Number(number), index + 1);
    assert.ok(text.join(" ").trim().length > 0, `Subtitle ${index + 1} has no text`);
    const match = timing.match(/^(\d{2}:\d{2}:\d{2},\d{3}) --> (\d{2}:\d{2}:\d{2},\d{3})$/);
    assert.ok(match, `Malformed timing in subtitle ${index + 1}`);
    return { start: toSeconds(match[1]), end: toSeconds(match[2]) };
  });
  assert.ok(cues.length >= 20);
  assert.equal(cues[0].start, 0);
  assert.ok(Math.abs(cues.at(-1).end - 299.712) < 0.002);
  for (let index = 0; index < cues.length; index++) {
    assert.ok(cues[index].start < cues[index].end, `Subtitle ${index + 1} has invalid duration`);
    if (index > 0) assert.ok(cues[index - 1].end <= cues[index].start, `Subtitles ${index} and ${index + 1} overlap`);
  }
});
