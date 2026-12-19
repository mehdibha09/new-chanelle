import * as THREE from "three";

/**
 * Visual DNA palette (docs/VISUAL_IDENTITY.md). Colors carry meaning:
 * orange = new component, red = problem, teal = success. Never decorative.
 */
export const PALETTE = {
  background: "#F4F3EF",
  primary: "#CACDD2",
  dark: "#20242A",
  newComponent: "#FF8A00",
  failure: "#EF4444",
  success: "#14B8A6",
  secondary: "#A5A9B0",
  stressYellow: "#FACC15",
} as const;

export type MaterialName =
  | "primary"
  | "dark"
  | "newComponent"
  | "failure"
  | "success"
  | "secondary"
  | "glass"
  | "deck"
  | "shadowCatcher";

/**
 * Cached materials for the visual DNA palette.
 * Object factories must obtain materials from here and never create ad-hoc ones,
 * so GPU programs and textures are reused across scenes (4 GB VRAM budget).
 */
export class MaterialLibrary {
  private readonly cache = new Map<MaterialName, THREE.Material>();

  get(name: MaterialName): THREE.Material {
    const cached = this.cache.get(name);
    if (cached) return cached;

    let material: THREE.Material;
    switch (name) {
      case "primary":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.primary,
          roughness: 0.85,
          metalness: 0.05,
        });
        break;
      case "dark":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.dark,
          roughness: 0.8,
          metalness: 0.1,
        });
        break;
      case "newComponent":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.newComponent,
          roughness: 0.7,
          metalness: 0.05,
        });
        break;
      case "failure":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.failure,
          roughness: 0.7,
          metalness: 0.05,
        });
        break;
      case "success":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.success,
          roughness: 0.7,
          metalness: 0.05,
        });
        break;
      case "secondary":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.secondary,
          roughness: 0.9,
          metalness: 0.0,
        });
        break;
      case "glass":
        material = new THREE.MeshStandardMaterial({
          color: PALETTE.dark,
          roughness: 0.35,
          metalness: 0.25,
        });
        break;
      case "deck":
        // Vertex colors carry the stress map (grey -> yellow -> red).
        material = new THREE.MeshStandardMaterial({
          color: "#FFFFFF",
          vertexColors: true,
          roughness: 0.8,
          metalness: 0.05,
        });
        break;
      case "shadowCatcher":
        material = new THREE.ShadowMaterial({ opacity: 0.18 });
        break;
    }

    this.cache.set(name, material);
    return material;
  }

  dispose(): void {
    for (const material of this.cache.values()) material.dispose();
    this.cache.clear();
  }
}
