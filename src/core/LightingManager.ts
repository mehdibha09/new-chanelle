import * as THREE from "three";

/**
 * Soft studio lighting: hemisphere ambient + key directional with shadows
 * + a dim fill from the opposite side. No heavy post-processing (v0.1.0).
 */
export class LightingManager {
  readonly group = new THREE.Group();

  private readonly key: THREE.DirectionalLight;

  constructor() {
    const hemisphere = new THREE.HemisphereLight(0xffffff, 0xd8d5cc, 1.1);
    hemisphere.name = "hemisphere";

    this.key = new THREE.DirectionalLight(0xffffff, 2.2);
    this.key.name = "key";
    this.key.position.set(6, 10, 6);
    this.key.castShadow = true;
    this.key.shadow.camera.left = -12;
    this.key.shadow.camera.right = 12;
    this.key.shadow.camera.top = 12;
    this.key.shadow.camera.bottom = -12;
    this.key.shadow.camera.near = 1;
    this.key.shadow.camera.far = 40;
    this.key.shadow.bias = -0.0005;
    this.key.shadow.mapSize.set(1024, 1024);

    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.name = "fill";
    fill.position.set(-6, 4, -4);

    this.group.add(hemisphere, this.key, fill);
  }

  /** Shadow map resolution follows the quality profile. */
  setShadowMapSize(size: number): void {
    this.key.shadow.mapSize.set(size, size);
    // Force the shadow map to be reallocated at the new size.
    if (this.key.shadow.map) {
      this.key.shadow.map.dispose();
      this.key.shadow.map = null;
    }
  }

  dispose(): void {
    if (this.key.shadow.map) this.key.shadow.map.dispose();
  }
}
