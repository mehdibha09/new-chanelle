import type {
  Beat,
  NarrationManifest,
  Scene,
} from "../engine/types.ts";

/**
 * Caption drafts are keyed by `scene:beat`, not by narration part id, because
 * one recorded part can produce several caption lines.
 */
export type CaptionDrafts = Record<string, string>;

export function captionKey(sceneIndex: number, beatIndex: number) {
  return `${sceneIndex}:${beatIndex}`;
}

export function normalizeCaptionDrafts(value: unknown): CaptionDrafts {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: CaptionDrafts = {};
  for (const [key, text] of Object.entries(value)) {
    if (typeof text !== "string" || !/^\d+:\d+$/.test(key)) continue;
    out[key] = text;
  }
  return out;
}

export function captionDraftCount(drafts: CaptionDrafts): number {
  return Object.keys(drafts).length;
}

export function setCaptionDraft(
  drafts: CaptionDrafts,
  key: string,
  text: string,
  original: string,
): CaptionDrafts {
  if (text === original) {
    if (!(key in drafts)) return drafts;
    const next = { ...drafts };
    delete next[key];
    return next;
  }
  return { ...drafts, [key]: text };
}

function patchScene(scene: Scene, drafts: CaptionDrafts): Scene {
  let changed = false;
  const beats = scene.beats.map((beat: Beat, index: number) => {
    const key = captionKey(scene.i, index);
    if (!(key in drafts)) return beat;
    const text = drafts[key];
    if (text === beat.text) return beat;
    changed = true;
    return { ...beat, text };
  });
  return changed ? { ...scene, beats } : scene;
}

/** Return a narration manifest with draft caption text applied, sharing untouched scenes. */
export function applyCaptionDrafts(
  narration: NarrationManifest,
  drafts: CaptionDrafts,
): NarrationManifest {
  if (!Object.keys(drafts).length) return narration;
  let changed = false;
  const scenes = narration.scenes.map((scene) => {
    const next = patchScene(scene, drafts);
    if (next !== scene) changed = true;
    return next;
  });
  return changed ? { ...narration, scenes } : narration;
}

export function captionTextFor(
  narration: NarrationManifest,
  drafts: CaptionDrafts,
  sceneIndex: number,
  beatIndex: number,
): string {
  const key = captionKey(sceneIndex, beatIndex);
  if (key in drafts) return drafts[key];
  return narration.scenes[sceneIndex]?.beats[beatIndex]?.text ?? "";
}
