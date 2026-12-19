/** Small deterministic math helpers. No wall-clock or Math.random anywhere. */

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clamp01(value: number): number {
  return clamp(value, 0, 1);
}

export function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

/**
 * Seeded PRNG (mulberry32). Use this instead of Math.random for any
 * procedural variation so frames stay reproducible.
 */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Frame index -> timestamp in seconds. Frame i is at i / fps. */
export function frameToTime(frame: number, fps: number): number {
  return frame / fps;
}

/** Timestamp in seconds -> nearest frame index. */
export function timeToFrame(timeSeconds: number, fps: number): number {
  return Math.round(timeSeconds * fps);
}

/** Total frame count for a duration. Frame count = round(duration * fps). */
export function frameCount(durationSeconds: number, fps: number): number {
  return Math.round(durationSeconds * fps);
}
