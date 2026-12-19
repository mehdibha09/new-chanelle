import type * as THREE from "three";
import type { MaterialLibrary } from "../core/MaterialLibrary";
import type { CameraManager } from "../core/CameraManager";
import type { LightingManager } from "../core/LightingManager";
import type { TimelineManager } from "../core/TimelineManager";

/** Quality profile names, ordered from cheapest to most expensive. */
export type QualityName = "draft" | "preview" | "final";

/** Rendering quality profile. Pixel ratio is always 1 (see docs/DECISIONS.md D007). */
export interface QualityProfile {
  name: QualityName;
  width: number;
  height: number;
  fps: number;
  shadowMapSize: number;
  antialias: boolean;
}

/**
 * Core render contract (docs/ARCHITECTURE.md).
 * `renderFrame(t)` must be a pure function of `t`: no wall clock, no accumulation.
 */
export interface RenderTarget {
  renderFrame(timeSeconds: number): void;
  readonly durationSeconds: number;
  dispose(): void;
}

/**
 * Reusable animation function (docs/ANIMATION_CATALOG.md).
 * `timeSeconds` is the local track time (0 at track start), never accumulated state.
 */
export type AnimationFn<P = unknown> = (
  target: THREE.Object3D,
  timeSeconds: number,
  params: P,
) => void;

/** Everything a scene builder needs from the engine. */
export interface EngineContext {
  scene: THREE.Scene;
  materials: MaterialLibrary;
  camera: CameraManager;
  lighting: LightingManager;
  timeline: TimelineManager;
}

/** A scene module: pure code that assembles objects and timeline tracks. */
export interface SceneModule {
  id: string;
  title: string;
  durationSeconds: number;
  build(ctx: EngineContext): void;
}

/** Named camera presets from the visual DNA. */
export type CameraPresetName = "side" | "iso" | "top";
