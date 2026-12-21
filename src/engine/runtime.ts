import {
  applyTransform,
  componentTransform,
  type ComponentTransform,
  type FilmLayout,
} from "./layout.ts";

export type ComponentKind = "group" | "element";

export interface ComponentNode {
  id: string;
  name: string;
  kind: ComponentKind;
  parentId: string | null;
  depth: number;
  order: number;
  sceneIndex: number;
}

interface ActiveComponent {
  id: string;
  depth: number;
}

interface PickRegistry {
  colorToId: Map<string, string>;
  idToColor: Map<string, string>;
  next: number;
}

interface FrameState {
  sceneIndex: number;
  layout: FilmLayout;
  mode: "draw" | "pick";
  pick: PickRegistry | null;
  stack: ActiveComponent[];
  nodes: Map<string, ComponentNode>;
  order: number;
  counters: Map<string, number>;
  active: boolean;
}

let state: FrameState | null = null;

export function beginSceneFrame(
  sceneIndex: number,
  layout: FilmLayout,
  mode: "draw" | "pick" = "draw",
  pick: PickRegistry | null = null,
) {
  state = {
    sceneIndex,
    layout,
    mode,
    pick,
    stack: [],
    nodes: new Map(),
    order: 0,
    counters: new Map(),
    active: true,
  };
}

export function endSceneFrame() {
  state = null;
}

export function createPickRegistry(): PickRegistry {
  return { colorToId: new Map(), idToColor: new Map(), next: 1 };
}

export function pickColorForId(pick: PickRegistry, id: string): string {
  const existing = pick.idToColor.get(id);
  if (existing) return existing;
  const n = pick.next++;
  const color = `#${n.toString(16).padStart(6, "0")}`;
  pick.colorToId.set(color, id);
  pick.idToColor.set(id, color);
  return color;
}

export function pickIdForColor(
  pick: PickRegistry,
  r: number,
  g: number,
  b: number,
): string | null {
  const color = `#${[r, g, b]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")}`;
  return pick.colorToId.get(color) ?? null;
}

/** Colour used by the pick proxy for the currently active component. */
export function currentPickColor(): string {
  if (!state?.pick) return "#000000";
  const active = state.stack[state.stack.length - 1];
  if (!active) return "#000000";
  return pickColorForId(state.pick, active.id);
}

export function currentComponentId(): string | null {
  return state?.stack[state.stack.length - 1]?.id ?? null;
}

export function frameNodes(): ComponentNode[] {
  if (!state) return [];
  return [...state.nodes.values()].sort((a, b) => a.order - b.order);
}

export function frameTransforms(): Record<string, ComponentTransform> {
  const out: Record<string, ComponentTransform> = {};
  if (!state) return out;
  for (const id of state.nodes.keys()) {
    const transform = componentTransform(state.layout, state.sceneIndex, id);
    if (transform) out[id] = transform;
  }
  return out;
}

function safeKey(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "component";
}

/**
 * Wrap one draw call in a stable, addressable component.
 *
 * `key` must stay stable when visible text changes (caption edits), while
 * `name` is the human-readable label shown in the Studio inspector.
 */
export function withComponent<T>(
  ctx: CanvasRenderingContext2D,
  key: string,
  name: string,
  draw: () => T,
  kind: ComponentKind = "element",
): T {
  if (!state?.active) return draw();
  const frame = state;
  const countKey = `${kind}:${key}`;
  const occurrence = (frame.counters.get(countKey) ?? 0) + 1;
  frame.counters.set(countKey, occurrence);
  const id = `${kind}:${safeKey(key)}:${occurrence}`;
  const parentId = frame.stack[frame.stack.length - 1]?.id ?? null;
  const depth = frame.stack.length;

  const existing = frame.nodes.get(id);
  if (existing) {
    existing.name = name;
  } else {
    frame.nodes.set(id, {
      id,
      name,
      kind,
      parentId,
      depth,
      order: frame.order++,
      sceneIndex: frame.sceneIndex,
    });
  }

  const transform = componentTransform(frame.layout, frame.sceneIndex, id);
  ctx.save();
  if (transform) applyTransform(ctx, transform);
  frame.stack.push({ id, depth });
  try {
    return draw();
  } finally {
    frame.stack.pop();
    ctx.restore();
  }
}

export function withGroup<T>(
  ctx: CanvasRenderingContext2D,
  key: string,
  name: string,
  draw: () => T,
): T {
  return withComponent(ctx, key, name, draw, "group");
}

/** Build a proxy context that paints every component in a unique flat colour. */
export function createPickContext(
  target: CanvasRenderingContext2D,
  pick: PickRegistry,
): CanvasRenderingContext2D {
  const raw = target as unknown as Record<string, unknown>;
  return new Proxy(target, {
    get(obj, prop) {
      if (prop === "canvas") return obj.canvas;
      const value = raw[prop as string];
      if (typeof value === "function") return value.bind(obj);
      return value;
    },
    set(_obj, prop, value) {
      if (prop === "fillStyle" || prop === "strokeStyle") {
        raw[prop as string] = currentPickColor();
        return true;
      }
      if (prop === "shadowColor") {
        raw.shadowColor = "transparent";
        return true;
      }
      if (prop === "shadowBlur" || prop === "shadowOffsetX" || prop === "shadowOffsetY") {
        raw[prop as string] = 0;
        return true;
      }
      if (prop === "globalAlpha") {
        raw.globalAlpha = 1;
        return true;
      }
      raw[prop as string] = value;
      return true;
    },
  }) as CanvasRenderingContext2D;
}
