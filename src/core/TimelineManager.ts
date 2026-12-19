import { clamp, frameCount, frameToTime, timeToFrame } from "../utils/math.ts";

/**
 * A timeline track: an animation applied over [start, end] seconds.
 * The callback receives local track time (0 at start, duration at end).
 * Tracks outside their time window are not called; a full-duration baseline
 * track can reset scene state before shorter tracks apply their active state.
 * This ordering keeps seeking deterministic without accumulated mutations.
 */
export interface TimelineTrack {
  start: number;
  end: number;
  apply: (localTimeSeconds: number) => void;
}

/**
 * Owns scene time and animation tracks. Converts between seconds and frames
 * using the profile fps: frame i is at i / fps, count = round(duration * fps).
 */
export class TimelineManager {
  readonly tracks: TimelineTrack[] = [];
  readonly durationSeconds: number;
  readonly fps: number;

  constructor(durationSeconds: number, fps: number) {
    this.durationSeconds = durationSeconds;
    this.fps = fps;
  }

  get frameCount(): number {
    return frameCount(this.durationSeconds, this.fps);
  }

  timeForFrame(frame: number): number {
    return frameToTime(frame, this.fps);
  }

  frameForTime(timeSeconds: number): number {
    return timeToFrame(timeSeconds, this.fps);
  }

  add(start: number, end: number, apply: (localTimeSeconds: number) => void): void {
    if (!(start >= 0 && end > start && end <= this.durationSeconds)) {
      throw new Error(
        `Invalid track window [${start}, ${end}] for duration ${this.durationSeconds}`,
      );
    }
    this.tracks.push({ start, end, apply });
  }

  /** Apply active tracks at absolute time t. Pure with respect to t. */
  apply(t: number): void {
    const time = clamp(t, 0, this.durationSeconds);
    for (const track of this.tracks) {
      if (time < track.start || time > track.end) continue;
      track.apply(time - track.start);
    }
  }
}
