import * as THREE from "three";
import type { MaterialLibrary } from "../core/MaterialLibrary";

/** C007 — Studio ground: shadow-catcher plane on the seamless studio floor. */
export interface GroundParams {
  width?: number;
  depth?: number;
}

export function createGround(
  materials: MaterialLibrary,
  params: GroundParams = {},
): THREE.Group {
  const { width = 48, depth = 28 } = params;

  const group = new THREE.Group();
  group.name = "ground";

  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    materials.get("shadowCatcher"),
  );
  plane.name = "floor";
  plane.rotation.x = -Math.PI / 2;
  plane.receiveShadow = true;
  group.add(plane);

  return group;
}
