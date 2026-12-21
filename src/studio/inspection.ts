import type { InspectorFrame } from "@/engine/renderer";
import type { ComponentTransform } from "@/engine/layout";

export function mergeInspections(frames: InspectorFrame[]): InspectorFrame | null {
  const valid = frames.filter((frame): frame is InspectorFrame => Boolean(frame));
  if (!valid.length) return null;

  const nodes = new Map<string, InspectorFrame["nodes"][number]>();
  const boxes: InspectorFrame["boxes"] = {};
  const transforms: Record<string, ComponentTransform> = {};

  for (const frame of valid) {
    for (const node of frame.nodes) nodes.set(node.id, node);
    for (const [id, box] of Object.entries(frame.boxes)) {
      if (!boxes[id]) boxes[id] = box;
    }
    Object.assign(transforms, frame.transforms);
  }

  return {
    sceneIndex: valid[0].sceneIndex,
    time: valid[valid.length - 1].time,
    nodes: [...nodes.values()],
    boxes,
    transforms,
  };
}
