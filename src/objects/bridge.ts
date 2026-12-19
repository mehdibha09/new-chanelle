import * as THREE from "three";
import type { MaterialLibrary } from "../core/MaterialLibrary";
import { PALETTE } from "../core/MaterialLibrary";

/**
 * C001 — Bridge deck. Deformable along X (vertex displacement by bendBeam)
 * with vertex colors for the stress map. Rest positions are stored in
 * `userData.restPositions` so deformation is a pure function of time.
 */
export interface BridgeDeckParams {
  length?: number;
  height?: number;
  width?: number;
  segmentsX?: number;
}

export function createBridgeDeck(
  materials: MaterialLibrary,
  params: BridgeDeckParams = {},
): THREE.Group {
  const { length = 16, height = 0.4, width = 2.4, segmentsX = 64 } = params;

  const group = new THREE.Group();
  group.name = "bridgeDeck";

  const geometry = new THREE.BoxGeometry(length, height, width, segmentsX, 1, 1);
  const mesh = new THREE.Mesh(geometry, materials.get("deck"));
  mesh.name = "deck";
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  // Initialize vertex colors to the primary palette color (stress = 0).
  const position = geometry.getAttribute("position");
  const colors = new Float32Array(position.count * 3);
  const base = new THREE.Color(PALETTE.primary);
  for (let i = 0; i < position.count; i++) {
    colors[i * 3] = base.r;
    colors[i * 3 + 1] = base.g;
    colors[i * 3 + 2] = base.b;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  group.add(mesh);
  group.userData.restPositions = new Float32Array(position.array);
  group.userData.length = length;

  return group;
}

/** C002 — Bridge support: simple box pier. */
export interface SupportParams {
  width?: number;
  height?: number;
  depth?: number;
}

export function createSupport(
  materials: MaterialLibrary,
  params: SupportParams = {},
): THREE.Group {
  const { width = 0.7, height = 1.0, depth = 2.0 } = params;

  const group = new THREE.Group();
  group.name = "support";

  const pier = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    materials.get("primary"),
  );
  pier.name = "pier";
  pier.castShadow = true;
  pier.receiveShadow = true;
  group.add(pier);

  return group;
}
