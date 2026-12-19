import * as THREE from "three";
import type { MaterialLibrary } from "../core/MaterialLibrary";

/**
 * C005 — Force arrow: red downward vector. Group origin is at the top so
 * scaling Y grows the arrow downward from its anchor point.
 */
export interface ForceArrowParams {
  shaftLength?: number;
  shaftRadius?: number;
  headLength?: number;
  headRadius?: number;
}

export function createForceArrow(
  materials: MaterialLibrary,
  params: ForceArrowParams = {},
): THREE.Group {
  const {
    shaftLength = 1.0,
    shaftRadius = 0.07,
    headLength = 0.45,
    headRadius = 0.22,
  } = params;

  const group = new THREE.Group();
  group.name = "forceArrow";

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(shaftRadius, shaftRadius, shaftLength, 16),
    materials.get("failure"),
  );
  shaft.name = "shaft";
  shaft.position.y = -shaftLength / 2;
  shaft.castShadow = true;

  const head = new THREE.Mesh(
    new THREE.ConeGeometry(headRadius, headLength, 24),
    materials.get("failure"),
  );
  head.name = "head";
  head.rotation.x = Math.PI;
  head.position.y = -(shaftLength + headLength / 2);
  head.castShadow = true;

  group.add(shaft, head);
  return group;
}
