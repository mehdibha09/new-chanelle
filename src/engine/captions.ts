import { clamp, smooth } from "./canvas/math.ts";
import { activeBeatAt } from "./timeline.ts";
import type { Beat, NarrationManifest, Scene, Timeline } from "./types.ts";

export interface CaptionState {
  scene: Scene;
  beat: Beat;
  sceneIndex: number;
  beatIndex: number;
  pre: boolean;
  silent: boolean;
  tag: string;
  title: string;
  sub: string;
  opacity: number;
  offsetY: number;
}

export function captionStateAt(
  narration: NarrationManifest,
  sourceT: number,
): CaptionState {
  const t = clamp(sourceT, 0, narration.total - 0.001);
  const info = activeBeatAt(narration, t);
  const beat = info.beat;
  const silent = Boolean(beat.silent || beat.text.startsWith("["));
  const pre = info.pre;
  let opacity = 0;
  if (!pre && !silent) {
    const fi = smooth(clamp((t - beat.start) / 0.24));
    const fo = 1 - smooth(clamp((t - (beat.end - 0.15)) / 0.15));
    opacity = clamp(fi * fo);
  }
  const slide = pre ? 0 : smooth(clamp((t - beat.start) / 0.24));
  return {
    scene: info.scene,
    beat,
    sceneIndex: info.sceneIndex,
    beatIndex: info.beatIndex,
    pre,
    silent,
    tag: info.scene.tag,
    title: info.scene.title,
    sub: silent || pre ? "" : beat.text,
    opacity,
    offsetY: (1 - slide) * 10,
  };
}

export interface CaptionMeasurer {
  measureText(text: string): { width: number };
}

export function wrapCaptionLines(
  measure: CaptionMeasurer,
  text: string,
  maxWidth = 1640,
): string[] {
  if (!text || !text.trim()) return [];
  const lines = [""];
  for (const word of text.split(" ")) {
    const n = lines.length - 1;
    const test = lines[n] ? lines[n] + " " + word : word;
    if (lines[n] && measure.measureText(test).width > maxWidth)
      lines.push(word);
    else lines[n] = test;
  }
  return lines;
}

export function drawCaptionOverlay(
  ctx: CanvasRenderingContext2D,
  narration: NarrationManifest,
  sourceT: number,
  size: number,
) {
  const state = captionStateAt(narration, sourceT);
  if (!(state.opacity > 0) || !state.sub) return;
  ctx.save();
  ctx.globalAlpha *= state.opacity;
  ctx.font = `700 ${size}px Cairo,Arial`;
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  const lines = wrapCaptionLines(ctx, state.sub, 1640);
  lines.forEach((line, i) => {
    const width = ctx.measureText(line).width + 64;
    const y = 872 - (lines.length - i - 1) * size * 1.65;
    ctx.fillStyle = "rgba(13,14,16,.9)";
    ctx.beginPath();
    ctx.roundRect(960 - width / 2, y - size * 1.12, width, size * 1.58, 16);
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.fillText(line, 960, y);
  });
  ctx.restore();
}

function srtClock(n: number) {
  const t = Math.floor(n);
  return (
    String(Math.floor(t / 60)).padStart(2, "0") +
    ":" +
    String(t % 60).padStart(2, "0")
  );
}

function srtStamp(n: number) {
  return (
    "00:" +
    srtClock(n) +
    "," +
    String(Math.floor(n * 1000) % 1000).padStart(3, "0")
  );
}

export function formatSrt(timeline: Timeline): string {
  return (
    "\uFEFF" +
    timeline.cues
      .filter((c) => c.text && !c.silent)
      .map(
        (c, i) =>
          `${i + 1}\n${srtStamp(c.start)} --> ${srtStamp(c.end)}\n${c.text}\n`,
      )
      .join("\n")
  );
}

export function buildSrtBlob(timeline: Timeline): Blob {
  return new Blob([formatSrt(timeline)], {
    type: "text/plain;charset=utf-8",
  });
}
