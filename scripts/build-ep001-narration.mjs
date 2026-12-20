import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ep = path.join(root, 'episodes/EP001-bridge-from-scratch');
const partsDoc = JSON.parse(fs.readFileSync(path.join(ep, '02_script/script_native_parts.json'), 'utf8'));
const scriptDoc = JSON.parse(fs.readFileSync(path.join(ep, '02_script/script_native.json'), 'utf8'));
const partsDir = path.join(root, 'public/audio/EP001-native/parts');

const LEAD = 0.35;
const stripWeight = s => (s || '').replace(/[\u064B-\u065F\u0670\u0640\s\p{P}]/gu, '').length || 1;

function wavDuration(id) {
  const fd = fs.openSync(path.join(partsDir, id + '.wav'), 'r');
  try {
    const b = Buffer.alloc(44);
    fs.readSync(fd, b, 0, 44, 0);
    const rate = b.readUInt32LE(24);
    const byteRate = b.readUInt32LE(28);
    // scan for data chunk in case of extra header chunks
    const size = fs.fstatSync(fd).size;
    let pos = 12;
    const h = Buffer.alloc(8);
    while (pos + 8 <= size) {
      fs.readSync(fd, h, 0, 8, pos);
      const cid = h.toString('ascii', 0, 4), csize = h.readUInt32LE(4);
      if (cid === 'data') return csize / byteRate;
      pos += 8 + csize + (csize & 1);
    }
    const dataSize = b.readUInt32LE(40);
    return dataSize / rate / 2;
  } finally { fs.closeSync(fd); }
}

// Old visual-cue index -> new beat index (semantic timing alignment).
const MAPS = {
  1: [0, 3, 4, 5, 8, 9, 11, 12, 13, 16, 17, 18, 21, 23, 24, 25],
  2: [0, 1, 5],
  3: [0, 2, 3, 5, 6, 7, 9, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21],
  4: [0, 2, 3, 4, 5, 7, 8, 9, 10, 10, 13, 14, 16, 17, 19, 20, 21, 21, 22],
  5: [0, 1, 2, 4, 7, 8, 10, 12, 14, 15, 16, 17, 18, 19],
  6: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15, 16, 18, 20, 22, 23, 24, 25],
  7: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  8: [0, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15],
  9: [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21],
  10: [0, 1, 2, 3, 4, 5, 6, 7, 9, 12, 11, 13, 14, 15, 17, 19, 21, 18, 22, 23],
  11: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  12: [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  13: Array.from({ length: 15 }, (_, i) => i),
  14: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20],
  15: [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 15],
  16: [0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  17: Array.from({ length: 21 }, (_, i) => i),
  18: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19],
  19: [0, 1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 15, 16, 17, 18],
};
// Extra cue keys used by scene code beyond the old-beat array.
const SPECIAL = {
  1: { break: { beat: 10 } },
  2: { 3: 'end' },
  4: {
    web: { beat: 11 },
    16: { beat: 21, frac: 0.35 },
    17: { beat: 21, frac: 0.68 },
  },
  5: { 15: 'end' },
};

function resolveCue(spec, scene) {
  if (spec === 'end') return scene.end;
  if (typeof spec === 'number') {
    const b = scene.beats[spec];
    if (!b) throw new Error(`scene ${scene.i} missing beat ${spec}`);
    return b.start;
  }
  const b = scene.beats[spec.beat];
  if (!b) throw new Error(`scene ${scene.i} missing beat ${spec.beat}`);
  const dur = b.end - b.start;
  if (!Number.isFinite(dur) || dur <= 0) throw new Error(`scene ${scene.i} beat ${spec.beat} has invalid duration`);
  const val = b.start + (spec.frac || 0) * dur;
  if (!Number.isFinite(val)) throw new Error(`scene ${scene.i} cue resolved to non-finite value`);
  return val;
}

const scenes = [];
let cursor = 0;
let speechCount = 0, silenceCount = 0, missing = 0;
for (let si = 0; si < scriptDoc.length; si++) {
  const section = scriptDoc[si];
  const secParts = partsDoc.parts.filter(p => p.section === si + 1);
  const s0 = cursor;
  let cur = s0 + LEAD;
  const parts = [], beats = [];
  for (const p of secParts) {
    const start = cur;
    if (p.kind === 'silence') {
      silenceCount++;
      const dur = (p.silence_ms || 1500) / 1000;
      const end = start + dur;
      for (const text of p.beats || []) {
        beats.push({ text, start, end, silent: true, partId: p.id });
      }
      parts.push({ id: p.id, kind: 'silence', start, end, dur, pauseAfter: p.pause_after_ms || 0, silent: true });
      cur = end + (p.pause_after_ms || 0) / 1000;
    } else {
      speechCount++;
      if (!fs.existsSync(path.join(partsDir, p.id + '.wav'))) missing++;
      const dur = wavDuration(p.id);
      const end = start + dur;
      const pbeats = p.beats || [];
      const ws = pbeats.map(stripWeight), sum = ws.reduce((a, b) => a + b, 0);
      let bc = start;
      pbeats.forEach((text, bi) => {
        const bd = dur * ws[bi] / sum;
        const endB = bi === pbeats.length - 1 ? end : bc + bd;
        beats.push({ text, start: bc, end: endB, partId: p.id });
        bc = endB;
      });
      parts.push({ id: p.id, kind: 'speech', start, end, dur, pauseAfter: p.pause_after_ms || 0, file: `/audio/EP001-native/parts/${p.id}.wav` });
      cur = end + (p.pause_after_ms || 0) / 1000;
    }
  }
  const scene = { i: si, tag: section.tag, title: section.title, start: s0, end: cur, parts, beats, cues: {} };
  // sanity: beats concatenated per section must equal script_native beats
  if (beats.length !== section.beats.length) {
    throw new Error(`scene ${si + 1} beat count mismatch: parts ${beats.length} vs script ${section.beats.length}`);
  }
  const map = MAPS[si + 1];
  if (map.length !== new Set(map).size && si + 1 !== 4) { /* allow deliberate repeats only scene 4 */ }
  map.forEach((newIdx, oldIdx) => { scene.cues[String(oldIdx)] = resolveCue(newIdx, scene); });
  for (const [k, spec] of Object.entries(SPECIAL[si + 1] || {})) scene.cues[k] = resolveCue(spec, scene);
  scenes.push(scene);
  cursor = cur;
}
const manifest = {
  version: 1,
  lead: LEAD,
  total: cursor,
  speechParts: speechCount,
  silenceParts: silenceCount,
  scenes,
};
const outFile = path.join(ep, '_build/narration.js');
fs.writeFileSync(outFile, '/* Generated by scripts/build-ep001-narration.mjs — do not edit by hand. */\nconst EP001_NARRATION = ' + JSON.stringify(manifest) + ';\n');
console.log('narration manifest:', path.relative(root, outFile), 'scenes', scenes.length, 'beats', scenes.reduce((a, s) => a + s.beats.length, 0), 'parts speech/silence', speechCount + '/' + silenceCount, 'missing', missing, 'total', cursor.toFixed(2) + 's');
