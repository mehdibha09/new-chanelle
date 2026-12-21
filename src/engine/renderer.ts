import { C, H, W } from "./canvas/theme.ts";
import { clamp, rgba, smooth } from "./canvas/math.ts";
import { backdrop } from "./canvas/primitives.ts";
import * as canvasKit from "./canvas/index.ts";
import { applyTransform, sceneCamera, type FilmLayout } from "./layout.ts";
import {
  beginSceneFrame,
  createPickContext,
  createPickRegistry,
  endSceneFrame,
  frameNodes,
  frameTransforms,
  pickIdForColor,
  withGroup,
  type ComponentNode,
} from "./runtime.ts";
import { sceneIndexAt } from "./timeline.ts";
import type { ComponentTransform } from "./layout.ts";
import type { EpisodeDefinition, SceneKit } from "./types.ts";

export interface RenderTarget {
  width: number;
  height: number;
  getContext(id: "2d"): CanvasRenderingContext2D | null;
}

export interface ComponentBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface InspectorFrame {
  sceneIndex: number;
  time: number;
  nodes: ComponentNode[];
  boxes: Record<string, ComponentBox>;
  transforms: Record<string, ComponentTransform>;
}

export interface FilmRenderer {
  drawFrame(ctx: CanvasRenderingContext2D, sourceT: number): void;
  renderTo(target: RenderTarget | HTMLCanvasElement, sourceT: number): void;
  setLayout(layout: FilmLayout): void;
  getLayout(): FilmLayout;
  inspect(sourceT: number, width?: number, height?: number): InspectorFrame;
  inspectNodes(sourceT: number): ComponentNode[];
  pickAt(sourceT: number, x: number, y: number): string | null;
}

export function createRenderer(
  episode: Pick<
    EpisodeDefinition,
    "narration" | "scenes" | "layout" | "canvasBackground"
  >,
): FilmRenderer {
  const narration = episode.narration;
  const scenes = episode.scenes;
  const total = narration.total;
  const nScenes = narration.scenes.length;
  const background = episode.canvasBackground ?? C.bg;
  let layout: FilmLayout = episode.layout ?? { version: 1, scenes: {} };

  function normT(t: number) {
    return clamp(t, 0, total - 0.001);
  }

  function paintScene(
    ctx: CanvasRenderingContext2D,
    t: number,
    mode: "draw" | "pick" = "draw",
    pick = createPickRegistry(),
  ) {
    const idx = sceneIndexAt(narration, t);
    const sc = narration.scenes[idx];
    const L = t - sc.start;
    const S = sc.end - sc.start;

    if (mode === "draw") backdrop(ctx, t, {});

    ctx.save();
    if (layout.camera) applyTransform(ctx, layout.camera);
    const camera = sceneCamera(layout, idx);
    if (camera) applyTransform(ctx, camera);

    beginSceneFrame(idx, layout, mode, pick);
    withGroup(ctx, "scene", `${sc.tag} — ${sc.title}`, () => {
      scenes[idx]?.(ctx, L, S, sc, canvasKit as SceneKit);
    });
    const nodes = frameNodes();
    const transforms = frameTransforms();
    endSceneFrame();
    ctx.restore();

    return { idx, sc, L, S, nodes, transforms };
  }

  function drawFrame(ctx: CanvasRenderingContext2D, sourceT: number) {
    const t = normT(sourceT);
    const { idx, L, S } = paintScene(ctx, t);
    let fa = 0;
    if (idx > 0) fa = Math.max(fa, 1 - smooth(clamp(L / 0.3)));
    if (idx < nScenes - 1)
      fa = Math.max(fa, smooth(clamp((L - (S - 0.24)) / 0.24)));
    if (fa > 0.002) {
      ctx.fillStyle = rgba(background, fa);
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
    g.fillStyle = background;
    g.fillRect(0, 0, target.width, target.height);
    const scale = Math.min(target.width / W, target.height / H);
    g.save();
    g.translate((target.width - W * scale) / 2, (target.height - H * scale) / 2);
    g.scale(scale, scale);
    drawFrame(g, sourceT);
    g.restore();
  }

  function inspect(sourceT: number, width = 960, height = 540): InspectorFrame {
    if (typeof document === "undefined") {
      throw new Error("Inspector requires a DOM canvas");
    }
    const t = normT(sourceT);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const target = canvas.getContext("2d", { willReadFrequently: true });
    if (!target) throw new Error("2D canvas context is unavailable");
    const scaleX = width / W;
    const scaleY = height / H;

    const pick = createPickRegistry();
    const proxy = createPickContext(target, pick);
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.clearRect(0, 0, width, height);
    target.save();
    target.scale(scaleX, scaleY);
    const { idx, nodes, transforms } = paintScene(proxy, t, "pick", pick);
    target.restore();

    const boxes: Record<string, ComponentBox> = {};
    const data = target.getImageData(0, 0, width, height).data;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4;
        if (!data[offset + 3]) continue;
        const id = pickIdForColor(pick, data[offset], data[offset + 1], data[offset + 2]);
        if (!id) continue;
        const box = boxes[id];
        if (!box) {
          boxes[id] = {
            x: x / scaleX,
            y: y / scaleY,
            width: 1 / scaleX,
            height: 1 / scaleY,
          };
        } else {
          const right = Math.max(box.x + box.width, (x + 1) / scaleX);
          const bottom = Math.max(box.y + box.height, (y + 1) / scaleY);
          box.x = Math.min(box.x, x / scaleX);
          box.y = Math.min(box.y, y / scaleY);
          box.width = right - box.x;
          box.height = bottom - box.y;
        }
      }
    }

    return { sceneIndex: idx, time: t, nodes, boxes, transforms };
  }

  function inspectNodes(sourceT: number): ComponentNode[] {
    if (typeof document === "undefined") {
      throw new Error("Inspector requires a DOM canvas");
    }
    const t = normT(sourceT);
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const target = canvas.getContext("2d");
    if (!target) throw new Error("2D canvas context is unavailable");
    const pick = createPickRegistry();
    const proxy = createPickContext(target, pick);
    target.setTransform(1, 0, 0, 1, 0, 0);
    target.clearRect(0, 0, 960, 540);
    target.save();
    target.scale(960 / W, 540 / H);
    const { nodes } = paintScene(proxy, t, "pick", pick);
    target.restore();
    return nodes;
  }

  function pickAt(sourceT: number, x: number, y: number): string | null {
    if (typeof document === "undefined") {
      throw new Error("Inspector requires a DOM canvas");
    }
    const t = normT(sourceT);
    const width = 960;
    const height = 540;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const target = canvas.getContext("2d", { willReadFrequently: true });
    if (!target) throw new Error("2D canvas context is unavailable");
    const pick = createPickRegistry();
    const proxy = createPickContext(target, pick);
    target.clearRect(0, 0, width, height);
    target.save();
    target.scale(width / W, height / H);
    paintScene(proxy, t, "pick", pick);
    target.restore();
    const px = Math.round((clamp(x, 0, W - 0.01) / W) * width);
    const py = Math.round((clamp(y, 0, H - 0.01) / H) * height);
    const data = target.getImageData(px, py, 1, 1).data;
    return pickIdForColor(pick, data[0], data[1], data[2]);
  }

  return {
    drawFrame,
    renderTo,
    setLayout(next) {
      layout = next;
    },
    getLayout() {
      return layout;
    },
    inspect,
    inspectNodes,
    pickAt,
  };
}
