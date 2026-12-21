import { drawCaptionOverlay } from "@/engine/captions";
import type { FilmRenderer } from "@/engine/renderer";
import { sourceTime } from "@/engine/timeline";
import type { NarrationManifest, Timeline } from "@/engine/types";

export function drawPreview(
  canvas: HTMLCanvasElement,
  renderer: FilmRenderer,
  narration: NarrationManifest,
  track: Timeline,
  time: number,
  captions: boolean,
  size: number,
) {
  const src = sourceTime(track, time);
  renderer.renderTo(canvas, src);
  if (!captions) return;
  const ctx = canvas.getContext("2d");
  if (ctx) drawCaptionOverlay(ctx, narration, src, size);
}
