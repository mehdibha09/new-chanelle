import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const sampleRate = 48_000;
const durationSeconds = 6;
const channels = 2;
const sampleCount = sampleRate * durationSeconds;
const outputPath = process.argv[2] ?? "public/audio/EP000-effects.wav";

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20261219);
const pcm = Buffer.alloc(sampleCount * channels * 2);
let lowNoise = 0;
let phase = 0;
const smooth = (value) => value * value * (3 - 2 * value);

for (let index = 0; index < sampleCount; index++) {
  const time = index / sampleRate;
  const whiteNoise = random() * 2 - 1;
  lowNoise += (whiteNoise - lowNoise) * 0.035;
  const highNoise = whiteNoise - lowNoise;

  // Soft engine and rolling texture while the truck crosses the deck.
  const truckEnvelope = smooth(Math.max(0, Math.min(1, (time - 0.35) / 0.22)))
    * smooth(Math.max(0, Math.min(1, (2.85 - time) / 0.3)));
  const engineFrequency = 67 + 4 * Math.sin(2 * Math.PI * 0.7 * time);
  const engine = truckEnvelope * (
    0.105 * Math.sin(2 * Math.PI * engineFrequency * time)
    + 0.035 * Math.sin(2 * Math.PI * engineFrequency * 2 * time)
    + 0.035 * lowNoise
  );

  // Damped low thud and a quiet mechanical click when the load is applied.
  const impactTime = time - 2.62;
  const impact = impactTime >= 0
    ? 0.24 * Math.sin(2 * Math.PI * 58 * impactTime) * Math.exp(-impactTime * 9)
      + 0.035 * highNoise * Math.exp(-impactTime * 70)
    : 0;

  // Restrained metallic strain rises with the illustrative bridge deflection.
  const strainTime = time - 2.7;
  const strainEnvelope = Math.max(0, Math.min(1, strainTime / 1.6))
    * Math.max(0, Math.min(1, (5.92 - time) / 0.35));
  const strainPulse = 0.76 + 0.24 * Math.sin(2 * Math.PI * 1.8 * time);
  const strain = strainEnvelope * strainPulse * (
    0.055 * Math.sin(2 * Math.PI * (118 + 2.5 * Math.sin(2 * Math.PI * 0.45 * time)) * time)
    + 0.018 * Math.sin(2 * Math.PI * 237 * time)
    + 0.025 * highNoise
  );

  // Fade the tail cleanly instead of cutting the sound at the final frame.
  const fadeOut = Math.max(0, Math.min(1, (durationSeconds - time) / 0.12));
  const sample = Math.max(-0.85, Math.min(0.85, (engine + impact + strain) * fadeOut));
  const pcmValue = Math.round(sample * 32767);
  const byteOffset = index * channels * 2;
  pcm.writeInt16LE(pcmValue, byteOffset);
  pcm.writeInt16LE(pcmValue, byteOffset + 2);
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(channels, 22);
header.writeUInt32LE(sampleRate, 24);
header.writeUInt32LE(sampleRate * channels * 2, 28);
header.writeUInt16LE(channels * 2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, Buffer.concat([header, pcm]));
console.log(`Generated deterministic 48 kHz stereo SFX: ${outputPath}`);
