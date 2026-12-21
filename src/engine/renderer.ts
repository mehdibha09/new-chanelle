import { C, H, W } from "./canvas/theme.ts";
import { clamp, rgba, smooth } from "./canvas/math.ts";
import { backdrop } from "./canvas/primitives.ts";
import * as canvasKit from "./canvas/index.ts";
import { sceneIndexAt } from "./timeline.ts";
import type { EpisodeDefinition, SceneKit } from "./types.ts";

export interface RenderTarget {
  width: number;
  height: number;
  getContext(id: "2d"): CanvasRenderingContext2D | null;
}

export interface FilmRenderer {
  drawFrame(ctx: CanvasRenderingContext2D, sourceT: number): void;
  renderTo(target: RenderTarget | HTMLCanvasElement, sourceT: number): void;
}

export function createRenderer(
  episode: Pick<EpisodeDefinition, "narration" | "scenes">,
): FilmRenderer {
  const narration = episode.narration;
  const scenes = episode.scenes;
  const total = narration.total;
  const nScenes = narration.scenes.length;

  function normT(t: number) {
    return clamp(t, 0, total - 0.001);
  }

  function drawFrame(ctx: CanvasRenderingContext2D, sourceT: number) {
    const t = normT(sourceT);
    const idx = sceneIndexAt(narration, t);
    const sc = narration.scenes[idx];
    const L = t - sc.start;
    const S = sc.end - sc.start;
    backdrop(ctx, t, {});
    ctx.save();
    scenes[idx]?.(ctx, L, S, sc, canvasKit as SceneKit);
    ctx.restore();
    let fa = 0;
    if (idx > 0) fa = Math.max(fa, 1 - smooth(clamp(L / 0.3)));
    if (idx < nScenes - 1)
      fa = Math.max(fa, smooth(clamp((L - (S - 0.24)) / 0.24)));
    if (fa > 0.002) {
      ctx.fillStyle = rgba(C.bg, fa);
      ctx.fillRect(0, 0, W, H);
    }
  }

  function renderTo(
    target: RenderTarget | HTMLCanvasElement,
    sourceT: number,
  ) {
    const g = target.getContext("2d");
    if (!g) throw new Error("2D canvas context is unavailable");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = C.bg;
    g.fillRect(0, 0, target.width, target.height);
    const scale = Math.min(target.width / W, target.height / H);
    g.save();
    g.translate((target.width - W * scale) / 2, (target.height - H * scale) / 2);
    g.scale(scale, scale);
    drawFrame(g, sourceT);
    g.restore();
  }

  return { drawFrame, renderTo };
}
