import * as THREE from "three";
import { PALETTE } from "../core/MaterialLibrary";

/** C008 — Engineering grid: faint #A5A9B0 grid on the studio floor. */
export interface GridParams {
  size?: number;
  divisions?: number;
  opacity?: number;
}

export function createGrid(params: GridParams = {}): THREE.Group {
  const { size = 40, divisions = 40, opacity = 0.3 } = params;

  const group = new THREE.Group();
  group.name = "grid";

  const grid = new THREE.GridHelper(size, divisions, PALETTE.secondary, PALETTE.secondary);
  grid.name = "lines";
  const material = grid.material as THREE.LineBasicMaterial;
  material.transparent = true;
  material.opacity = opacity;
  grid.position.y = 0.001;
  group.add(grid);

  return group;
}
