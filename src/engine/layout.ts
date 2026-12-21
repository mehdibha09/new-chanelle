/**
 * Persistent scene-component layout.
 *
 * Every component drawn by the canvas kit gets a stable id such as
 * `group:truck:1` or `element:line:4`. A layout stores small affine offsets
 * for those ids, plus optional camera offsets for one scene or the whole film.
 */
export interface ComponentTransform {
  dx?: number;
  dy?: number;
  scale?: number;
  rotation?: number;
  pivotX?: number;
  pivotY?: number;
}

export interface SceneLayout {
  camera?: ComponentTransform;
  components?: Record<string, ComponentTransform>;
}

export interface FilmLayout {
  version: 1;
  camera?: ComponentTransform;
  scenes?: Record<string, SceneLayout>;
}

export const EMPTY_LAYOUT: FilmLayout = { version: 1, scenes: {} };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const numberOrUndefined = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

export function normalizeTransform(value: unknown): ComponentTransform {
  if (!isRecord(value)) return {};
  const out: ComponentTransform = {};
  const dx = numberOrUndefined(value.dx);
  const dy = numberOrUndefined(value.dy);
  const scale = numberOrUndefined(value.scale);
  const rotation = numberOrUndefined(value.rotation);
  const pivotX = numberOrUndefined(value.pivotX);
  const pivotY = numberOrUndefined(value.pivotY);
  if (dx) out.dx = dx;
  if (dy) out.dy = dy;
  if (scale !== undefined && scale > 0 && scale !== 1) out.scale = scale;
  if (rotation) out.rotation = rotation;
  if (pivotX) out.pivotX = pivotX;
  if (pivotY) out.pivotY = pivotY;
  return out;
}

export function normalizeLayout(value: unknown): FilmLayout {
  if (!isRecord(value)) return { version: 1, scenes: {} };
  const scenes: Record<string, SceneLayout> = {};
  if (isRecord(value.scenes)) {
    for (const [sceneKey, rawScene] of Object.entries(value.scenes)) {
      if (!isRecord(rawScene)) continue;
      const scene: SceneLayout = {};
      if (isRecord(rawScene.camera)) {
        const camera = normalizeTransform(rawScene.camera);
        if (Object.keys(camera).length) scene.camera = camera;
      }
      if (isRecord(rawScene.components)) {
        const components: Record<string, ComponentTransform> = {};
        for (const [id, raw] of Object.entries(rawScene.components)) {
          const transform = normalizeTransform(raw);
          if (Object.keys(transform).length) components[id] = transform;
        }
        if (Object.keys(components).length) scene.components = components;
      }
      if (Object.keys(scene).length) scenes[sceneKey] = scene;
    }
  }
  const layout: FilmLayout = { version: 1, scenes };
  if (isRecord(value.camera)) {
    const camera = normalizeTransform(value.camera);
    if (Object.keys(camera).length) layout.camera = camera;
  }
  return layout;
}

export function isIdentityTransform(
  transform: ComponentTransform | undefined,
): boolean {
  if (!transform) return true;
  const scale = transform.scale ?? 1;
  return (
    !transform.dx &&
    !transform.dy &&
    scale === 1 &&
    !transform.rotation &&
    !transform.pivotX &&
    !transform.pivotY
  );
}

/** Apply a component transform around its pivot (defaults to the frame centre). */
export function applyTransform(
  ctx: CanvasRenderingContext2D,
  transform: ComponentTransform | undefined,
) {
  if (isIdentityTransform(transform)) return;
  const t = transform as ComponentTransform;
  const px = t.pivotX ?? 960;
  const py = t.pivotY ?? 540;
  if (t.dx || t.dy) ctx.translate(t.dx ?? 0, t.dy ?? 0);
  if (t.scale !== undefined || t.rotation) {
    ctx.translate(px, py);
    if (t.scale !== undefined) ctx.scale(t.scale, t.scale);
    if (t.rotation) ctx.rotate(t.rotation);
    ctx.translate(-px, -py);
  }
}

export function componentTransform(
  layout: FilmLayout | undefined,
  sceneIndex: number,
  id: string,
): ComponentTransform | undefined {
  return layout?.scenes?.[String(sceneIndex)]?.components?.[id];
}

export function sceneCamera(
  layout: FilmLayout | undefined,
  sceneIndex: number,
): ComponentTransform | undefined {
  return layout?.scenes?.[String(sceneIndex)]?.camera;
}

function cleanTransform(transform: ComponentTransform): ComponentTransform | undefined {
  const next = normalizeTransform(transform);
  return Object.keys(next).length ? next : undefined;
}

export function setComponentTransform(
  layout: FilmLayout,
  sceneIndex: number,
  id: string,
  transform: ComponentTransform,
): FilmLayout {
  const key = String(sceneIndex);
  const scene = layout.scenes?.[key] ?? {};
  const components = { ...(scene.components ?? {}) };
  const clean = cleanTransform({ ...(components[id] ?? {}), ...transform });
  if (clean) components[id] = clean;
  else delete components[id];
  return {
    ...layout,
    scenes: {
      ...(layout.scenes ?? {}),
      [key]: { ...scene, components },
    },
  };
}

export function setSceneCamera(
  layout: FilmLayout,
  sceneIndex: number | null,
  transform: ComponentTransform,
): FilmLayout {
  if (sceneIndex === null) {
    const next = { ...layout };
    const clean = cleanTransform({ ...(layout.camera ?? {}), ...transform });
    if (clean) next.camera = clean;
    else delete next.camera;
    return next;
  }
  const key = String(sceneIndex);
  const scene = layout.scenes?.[key] ?? {};
  const clean = cleanTransform({ ...(scene.camera ?? {}), ...transform });
  return {
    ...layout,
    scenes: {
      ...(layout.scenes ?? {}),
      [key]: { ...scene, camera: clean },
    },
  };
}

export function removeComponentTransform(
  layout: FilmLayout,
  sceneIndex: number,
  id: string,
): FilmLayout {
  return setComponentTransform(layout, sceneIndex, id, {
    dx: 0,
    dy: 0,
    scale: 1,
    rotation: 0,
  });
}

export function resetCamera(
  layout: FilmLayout,
  sceneIndex: number | null,
): FilmLayout {
  return setSceneCamera(layout, sceneIndex, {
    dx: 0,
    dy: 0,
    scale: 1,
    rotation: 0,
  });
}

export function countTransforms(layout: FilmLayout): number {
  let count = 0;
  if (!isIdentityTransform(layout.camera)) count++;
  for (const scene of Object.values(layout.scenes ?? {})) {
    if (!isIdentityTransform(scene.camera)) count++;
    for (const transform of Object.values(scene.components ?? {})) {
      if (!isIdentityTransform(transform)) count++;
    }
  }
  return count;
}
