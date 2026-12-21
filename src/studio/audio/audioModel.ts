export type AudioKind = "music" | "sfx" | "voice";

export type AudioClipData = {
  id: string;
  name: string;
  kind: AudioKind;
  start: number;
  sourceStart: number;
  duration: number;
  sourceDuration: number;
  volume: number;
};

export type AudioClip = AudioClipData & { blob: Blob };

export const MIN_AUDIO_SECONDS = 0.1;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function clampClip<T extends AudioClipData>(clip: T, total: number): T {
  const safeTotal = Math.max(MIN_AUDIO_SECONDS, total);
  const sourceDuration = Math.max(0, clip.sourceDuration);
  const maxSourceStart = Math.max(0, sourceDuration - MIN_AUDIO_SECONDS);
  const sourceStart = clamp(clip.sourceStart, 0, maxSourceStart);
  const maxDuration = Math.min(sourceDuration - sourceStart, safeTotal);
  const duration = clamp(
    clip.duration,
    Math.min(MIN_AUDIO_SECONDS, maxDuration),
    maxDuration,
  );
  const start = clamp(clip.start, 0, Math.max(0, safeTotal - duration));
  return {
    ...clip,
    start,
    sourceStart,
    duration,
    volume: clamp(clip.volume, 0, 1),
  };
}

export function moveClip<T extends AudioClipData>(
  clip: T,
  start: number,
  total: number,
): T {
  return {
    ...clip,
    start: clamp(start, 0, Math.max(0, total - clip.duration)),
  };
}

export function trimClipLeft<T extends AudioClipData>(
  clip: T,
  delta: number,
  _total: number,
): T {
  const remaining = Math.min(clip.duration, clip.sourceDuration - clip.sourceStart);
  const minDuration = Math.min(MIN_AUDIO_SECONDS, remaining);
  const minSourceStart = Math.max(0, clip.sourceStart - clip.start);
  const maxSourceStart = Math.max(
    minSourceStart,
    Math.min(
      clip.sourceDuration - minDuration,
      clip.sourceStart + clip.duration - minDuration,
    ),
  );
  const sourceStart = clamp(
    clip.sourceStart + delta,
    minSourceStart,
    maxSourceStart,
  );
  const shift = sourceStart - clip.sourceStart;
  return {
    ...clip,
    start: clip.start + shift,
    sourceStart,
    duration: clip.duration - shift,
  };
}

export function trimClipRight<T extends AudioClipData>(
  clip: T,
  delta: number,
  total: number,
): T {
  const maxDuration = Math.max(
    0,
    Math.min(clip.sourceDuration - clip.sourceStart, total - clip.start),
  );
  const minDuration = Math.min(MIN_AUDIO_SECONDS, maxDuration);
  return {
    ...clip,
    duration: clamp(clip.duration + delta, minDuration, maxDuration),
  };
}
