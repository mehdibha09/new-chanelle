import { clamp, smooth, seg } from "./canvas/math.ts";
import type {
  Beat,
  Cue,
  NarrationManifest,
  Scene,
  Timeline,
} from "./types.ts";

export function createTimeline(
  narration: NarrationManifest,
  pace = 1,
): Timeline {
  if (!Number.isFinite(pace) || pace <= 0) {
    throw new RangeError(
      `Timeline pace must be a positive finite number, got ${pace}`,
    );
  }
  const cues: Cue[] = [];
  for (const scene of narration.scenes) {
    scene.beats.forEach((b, i) => {
      const silent = Boolean(b.silent || String(b.text).startsWith("["));
      cues.push({
        scene: scene.i,
        i,
        start: b.start * pace,
        end: b.end * pace,
        sourceStart: b.start,
        sourceEnd: b.end,
        text: b.text,
        silent,
        partId: b.partId,
      });
    });
  }
  return { pace, total: narration.total * pace, cues };
}

export function sourceTime(track: Timeline, time: number) {
  const clamped = clamp(time, 0, track.total);
  const limit = track.total / track.pace - 0.001;
  return clamp(clamped / track.pace, 0, limit);
}

function normSource(narration: NarrationManifest, t: number) {
  return clamp(t, 0, narration.total - 0.001);
}

export function sceneIndexAt(narration: NarrationManifest, sourceT: number) {
  const t = normSource(narration, sourceT);
  const scenes = narration.scenes;
  let lo = 0;
  let hi = scenes.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (scenes[m].start <= t) lo = m;
    else hi = m - 1;
  }
  return lo;
}

export interface BeatAt {
  scene: Scene;
  beat: Beat;
  idx: number;
  pre: boolean;
  local: number;
}

export function beatAt(narration: NarrationManifest, sourceT: number): BeatAt {
  const t = normSource(narration, sourceT);
  const scene = narration.scenes[sceneIndexAt(narration, t)];
  const bs = scene.beats;
  if (t < bs[0].start) {
    return { scene, beat: bs[0], idx: 0, pre: true, local: 0 };
  }
  let lo = 0;
  let hi = bs.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (bs[m].start <= t) lo = m;
    else hi = m - 1;
  }
  const beat = bs[lo];
  return { scene, beat, idx: lo, pre: false, local: t - beat.start };
}

export interface ActiveBeat {
  scene: Scene;
  sceneIndex: number;
  beat: Beat;
  beatIndex: number;
  pre: boolean;
  local: number;
}

export function activeBeatAt(
  narration: NarrationManifest,
  sourceT: number,
): ActiveBeat {
  const t = normSource(narration, sourceT);
  const sceneIndex = sceneIndexAt(narration, t);
  const scene = narration.scenes[sceneIndex];
  const found = beatAt(narration, t);
  return {
    scene,
    sceneIndex,
    beat: found.beat,
    beatIndex: found.idx,
    pre: t < scene.beats[0].start,
    local: found.pre ? 0 : found.local,
  };
}

export function cues(sc: Scene, L: number) {
  const has = (k: string | number) =>
    Boolean(sc.cues) && Object.prototype.hasOwnProperty.call(sc.cues, String(k));
  const q = (k: string | number) => {
    if (has(k)) return sc.cues[String(k)] - sc.start;
    if (sc.cues && Object.prototype.hasOwnProperty.call(sc.cues, "end")) {
      return sc.cues.end - sc.start;
    }
    const n = Number(k);
    const idx = Number.isFinite(n)
      ? Math.max(0, Math.min(sc.beats.length - 1, n))
      : 0;
    return sc.beats[idx].start - sc.start;
  };
  const at = (k: string | number, d = 0.5) =>
    smooth(seg(L, q(k), q(k) + d));
  const off = (k: string | number, d = 0.35) =>
    1 - smooth(seg(L, q(k) - d, q(k)));
  const win = (k0: string | number, k1: string | number, d = 0.4) =>
    at(k0, d) * off(k1, d);
  return { q, at, off, win };
}
