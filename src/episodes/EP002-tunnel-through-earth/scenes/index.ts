import type { SceneDraw } from "../../../engine/types.ts";
import { drawScene } from "./frame.ts";

// The migrated EP002 renderer is a single deterministic frame function that
// reads its scene index from the narration clock. Every episode scene entry
// points at it so the engine can dispatch by scene as usual.
export const scenes: SceneDraw[] = Array.from({ length: 11 }, () => drawScene);
