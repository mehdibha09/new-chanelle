import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const sampleRate = 48_000;
const durationSeconds = 300;
const sampleCount = sampleRate * durationSeconds;
const outputPath = process.argv[2] ?? "renders/cache/EP001-effects.wav";
const random = (() => {
  let state = 99173;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
})();
const events = [
  { time: 51.2, type: "rustle", duration: 0.9, gain: 0.16 },
  { time: 91.5, type: "thump", duration: 0.8, gain: 0.26 },
  { time: 107.5, type: "crumple", duration: 1.2, gain: 0.17 },
  { time: 153.2, type: "rustle", duration: 1.0, gain: 0.18 },
  { time: 160.0, type: "rustle", duration: 1.0, gain: 0.15 },
  { time: 167.8, type: "rustle", duration: 1.0, gain: 0.13 },
  { time: 222.8, type: "rustle", duration: 0.7, gain: 0.1 },
  { time: 240.6, type: "thump", duration: 0.8, gain: 0.16 },
  { time: 247.0, type: "crumple", duration: 0.8, gain: 0.08 },
];
const pcm = Buffer.alloc(sampleCount * 2);
let noiseLow = 0;
let creakLow = 0;

for (let index = 0; index < sampleCount; index++) {
  const time = index / sampleRate;
  const white = random() * 2 - 1;
  noiseLow += (white - noiseLow) * 0.08;
  creakLow += (white - creakLow) * 0.015;
  const highNoise = white - noiseLow;
  let sample = 0;

  for (const event of events) {
    const local = time - event.time;
    if (local < 0 || local > event.duration) continue;
    const attack = Math.min(1, local / 0.025);
    const decay = Math.exp(-local * (event.type === "thump" ? 8 : 4));
    const envelope = attack * decay * event.gain;

    if (event.type === "thump") {
      sample += envelope * (
        0.78 * Math.sin(2 * Math.PI * 64 * local)
        + 0.22 * Math.sin(2 * Math.PI * 118 * local)
        + 0.08 * highNoise
      );
    } else if (event.type === "rustle") {
      sample += envelope * (0.88 * highNoise + 0.12 * noiseLow);
    } else {
      const creakFrequency = 96 + 13 * Math.sin(2 * Math.PI * 1.7 * local);
      sample += envelope * (
        0.55 * Math.sin(2 * Math.PI * creakFrequency * local)
        + 0.22 * Math.sin(2 * Math.PI * 193 * local)
        + 0.18 * (highNoise - creakLow)
      );
    }
  }

  sample = Math.max(-0.7, Math.min(0.7, sample));
  pcm.writeInt16LE(Math.round(sample * 32767), index * 2);
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(sampleRate, 24);
header.writeUInt32LE(sampleRate * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, Buffer.concat([header, pcm]));
console.log(`Generated deterministic five-minute paper-bridge SFX: ${outputPath}`);
