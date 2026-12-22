import type { SceneDraw } from "../../../engine/types.ts";
import { drawScene } from "./frame.ts";

// The expanded EP002 renderer is one deterministic frame function that reads
// its scene index and visual key from the narration clock: cold open, the nine
// original chapters, the race interlude, then the final two chapters (13 total).
export const scenes: SceneDraw[] = Array.from({ length: 13 }, () => drawScene);
