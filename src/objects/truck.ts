import * as THREE from "three";
import type { MaterialLibrary } from "../core/MaterialLibrary";

/** C004 — Wheel: cylinder with 32 segments, axis along Z (rolls along X). */
export interface WheelParams {
  radius?: number;
  width?: number;
}

export function createWheel(
  materials: MaterialLibrary,
  params: WheelParams = {},
): THREE.Group {
  const { radius = 0.35, width = 0.24 } = params;

  const group = new THREE.Group();
  group.name = "wheel";

  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, width, 32),
    materials.get("dark"),
  );
  tire.name = "tire";
  tire.rotation.x = Math.PI / 2;
  tire.castShadow = true;

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.45, radius * 0.45, width + 0.02, 24),
    materials.get("primary"),
  );
  hub.name = "hub";
  hub.rotation.x = Math.PI / 2;
  hub.castShadow = true;

  group.add(tire, hub);
  return group;
}

/** C003 — Cargo truck: body + cabin + glass + chassis + 4 wheels. */
export interface TruckParams {
  wheelRadius?: number;
}

export function createTruck(
  materials: MaterialLibrary,
  params: TruckParams = {},
): THREE.Group {
  const { wheelRadius = 0.35 } = params;

  const group = new THREE.Group();
  group.name = "truck";

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.25, 1.1),
    materials.get("dark"),
  );
  chassis.name = "chassis";
  chassis.position.set(0, 0.5, 0);
  chassis.castShadow = true;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.7, 1.2),
    materials.get("primary"),
  );
  body.name = "body";
  body.position.set(-0.3, 0.98, 0);
  body.castShadow = true;

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.6, 1.1),
    materials.get("primary"),
  );
  cabin.name = "cabin";
  cabin.position.set(1.05, 0.93, 0);
  cabin.castShadow = true;

  const glass = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.32, 1.12),
    materials.get("glass"),
  );
  glass.name = "glass";
  glass.position.set(1.1, 1.08, 0);
  glass.castShadow = true;

  group.add(chassis, body, cabin, glass);

  const wheelPositions: Array<[string, number, number]> = [
    ["wheelFL", 1.0, 0.62],
    ["wheelFR", 1.0, -0.62],
    ["wheelRL", -1.0, 0.62],
    ["wheelRR", -1.0, -0.62],
  ];
  for (const [name, x, z] of wheelPositions) {
    const wheel = createWheel(materials, { radius: wheelRadius });
    wheel.name = name;
    wheel.position.set(x, wheelRadius, z);
    group.add(wheel);
  }

  return group;
}
