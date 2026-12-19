import * as THREE from "three";
import type { QualityProfile, RenderTarget } from "../types/engine";
import { MaterialLibrary, PALETTE } from "./MaterialLibrary";
import { CameraManager } from "./CameraManager";
import { LightingManager } from "./LightingManager";
import { TimelineManager } from "./TimelineManager";

/**
 * WebGL2 renderer wired to the engine managers.
 * - Pixel ratio is always 1 so exported dimensions are exact (D007).
 * - No tone mapping: palette colors must render close to their hex values.
 * - Antialias cannot change at runtime, so the renderer is recreated when
 *   a profile with a different AA setting is applied.
 */
export class Renderer implements RenderTarget {
  readonly scene = new THREE.Scene();
  readonly materials = new MaterialLibrary();
  readonly cameraManager = new CameraManager();
  readonly lightingManager = new LightingManager();
  readonly timeline: TimelineManager;

  private renderer: THREE.WebGLRenderer;
  private profile: QualityProfile;
  private readonly parent: HTMLElement;

  constructor(
    parent: HTMLElement,
    profile: QualityProfile,
    durationSeconds: number,
  ) {
    this.parent = parent;
    this.profile = profile;
    this.timeline = new TimelineManager(durationSeconds, profile.fps);

    this.scene.background = new THREE.Color(PALETTE.background);
    this.scene.add(this.lightingManager.group);

    this.renderer = this.createRenderer(profile);
    this.parent.appendChild(this.renderer.domElement);
    this.applyProfile(profile);
  }

  get domElement(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  get durationSeconds(): number {
    return this.timeline.durationSeconds;
  }

  get quality(): QualityProfile {
    return this.profile;
  }

  setQuality(profile: QualityProfile): void {
    if (profile.antialias !== this.profile.antialias) {
      this.renderer.dispose();
      this.renderer.domElement.remove();
      this.renderer = this.createRenderer(profile);
      this.parent.appendChild(this.renderer.domElement);
    }
    this.profile = profile;
    this.applyProfile(profile);
  }

  /** Render one frame at absolute time t. Pure with respect to t. */
  renderFrame(timeSeconds: number): void {
    this.timeline.apply(timeSeconds);
    this.renderer.render(this.scene, this.cameraManager.camera);
  }

  dispose(): void {
    this.renderer.dispose();
    this.renderer.domElement.remove();
    this.lightingManager.dispose();
    this.materials.dispose();
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
      }
    });
  }

  private createRenderer(profile: QualityProfile): THREE.WebGLRenderer {
    const renderer = new THREE.WebGLRenderer({
      antialias: profile.antialias,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    return renderer;
  }

  private applyProfile(profile: QualityProfile): void {
    this.renderer.setSize(profile.width, profile.height, false);
    this.lightingManager.setShadowMapSize(profile.shadowMapSize);
    this.cameraManager.setAspect(profile.width / profile.height);
  }
}
