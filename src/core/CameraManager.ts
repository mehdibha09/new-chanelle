import * as THREE from "three";
import type { CameraPresetName } from "../types/engine";

/**
 * Orthographic camera with named presets from the visual DNA.
 * Movement only when it reveals information (docs/VISUAL_IDENTITY.md).
 */
export class CameraManager {
  readonly camera: THREE.OrthographicCamera;

  private preset: CameraPresetName = "side";
  private viewSize = 9.5;
  private readonly target = new THREE.Vector3(0, 1.2, 0);
  private aspect = 16 / 9;

  constructor() {
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    this.applyPreset();
  }

  setPreset(name: CameraPresetName): void {
    this.preset = name;
    this.applyPreset();
  }

  getPreset(): CameraPresetName {
    return this.preset;
  }

  /** Visible height in world units. Width follows from the aspect ratio. */
  setViewSize(height: number): void {
    this.viewSize = height;
    this.update();
  }

  setTarget(target: THREE.Vector3): void {
    this.target.copy(target);
    this.update();
  }

  setAspect(aspect: number): void {
    this.aspect = aspect;
    this.update();
  }

  private applyPreset(): void {
    switch (this.preset) {
      case "side":
        this.camera.position.set(0, 1.5, 20);
        this.target.set(0, 1.2, 0);
        this.viewSize = 9.5;
        break;
      case "iso":
        this.camera.position.set(14, 10, 14);
        this.target.set(0, 1, 0);
        this.viewSize = 12;
        break;
      case "top":
        this.camera.position.set(0, 20, 0.01);
        this.target.set(0, 0, 0);
        this.viewSize = 10;
        break;
    }
    this.update();
  }

  private update(): void {
    const halfHeight = this.viewSize / 2;
    const halfWidth = halfHeight * this.aspect;
    this.camera.left = -halfWidth;
    this.camera.right = halfWidth;
    this.camera.top = halfHeight;
    this.camera.bottom = -halfHeight;
    this.camera.lookAt(this.target);
    this.camera.updateProjectionMatrix();
  }
}
