import * as THREE from "three";
import type { EngineContext, SceneModule } from "../types/engine";
import { createBridgeDeck, createSupport } from "../objects/bridge";
import { createTruck } from "../objects/truck";
import { createGround } from "../objects/ground";
import { createGrid } from "../objects/grid";
import { createForceArrow } from "../objects/arrow";
import { clamp01 } from "../utils/math";
import { easeInOutCubic, easeOutCubic } from "../utils/easing";

/** Six-second illustrative bridge load test (not a validated simulation). */
export const demoScene: SceneModule = {
  id: "EP000_SC001",
  title: "Bridge load test",
  durationSeconds: 6,

  build(ctx: EngineContext): void {
    const { scene, materials, timeline } = ctx;
    scene.add(createGround(materials));
    scene.add(createGrid({ size: 40, divisions: 40, opacity: 0.18 }));

    const bridge = createBridgeDeck(materials, { length: 16, height: 0.38, width: 2.3, segmentsX: 80 });
    bridge.position.y = 2.15;
    scene.add(bridge);

    const leftSupport = createSupport(materials, { width: 0.85, height: 1.9, depth: 2.3 });
    leftSupport.position.set(-7.1, 0.95, 0);
    scene.add(leftSupport);
    const rightSupport = createSupport(materials, { width: 0.85, height: 1.9, depth: 2.3 });
    rightSupport.position.set(7.1, 0.95, 0);
    scene.add(rightSupport);

    const truck = createTruck(materials);
    truck.position.set(-4.5, 2.35, 0);
    scene.add(truck);

    const forceArrow = createForceArrow(materials, { shaftLength: 0.75, headLength: 0.4 });
    forceArrow.position.set(0, 5.15, 0);
    forceArrow.scale.set(0.001, 0.001, 0.001);
    scene.add(forceArrow);

    const deckMesh = bridge.getObjectByName("deck") as THREE.Mesh;
    const geometry = deckMesh.geometry as THREE.BufferGeometry;
    const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
    const colors = geometry.getAttribute("color") as THREE.BufferAttribute;
    const restPositions = bridge.userData.restPositions as Float32Array;
    const base = new THREE.Color("#CACDD2");
    const yellow = new THREE.Color("#FACC15");
    const red = new THREE.Color("#EF4444");

    // Baseline runs first on every timestamp, making backward/random seeking deterministic.
    timeline.add(0, 6, () => {
      truck.position.set(-5, 2.35, 0);
      forceArrow.scale.setScalar(0.001);
      for (let i = 0; i < positions.count; i++) {
        positions.setY(i, restPositions[i * 3 + 1]);
        colors.setXYZ(i, base.r, base.g, base.b);
      }
      positions.needsUpdate = true;
      colors.needsUpdate = true;
      geometry.computeVertexNormals();
    });

    // Truck crosses the bridge from left to center, then remains under load.
    timeline.add(0.4, 2.6, (local) => {
      const progress = easeInOutCubic(clamp01(local / 2.2));
      truck.position.x = -5 + progress * 5;
    });
    timeline.add(2.6, 6, (local) => {
      truck.position.x = 0;
      const test = easeInOutCubic(clamp01(local / 2.4));
      forceArrow.scale.setScalar(easeOutCubic(clamp01(test * 1.8)));
      const bend = 0.24 * test;
      // Keep the truck's tires in contact with the illustrative center deflection.
      truck.position.y = 2.35 - bend;
      for (let i = 0; i < positions.count; i++) {
        const x = restPositions[i * 3];
        const y = restPositions[i * 3 + 1];
        const normalized = Math.abs(x) / 8;
        const influence = Math.max(0, 1 - normalized * normalized);
        positions.setY(i, y - bend * influence);
        const stress = test * influence;
        const color = stress < 0.55
          ? base.clone().lerp(yellow, stress / 0.55)
          : yellow.clone().lerp(red, (stress - 0.55) / 0.45);
        colors.setXYZ(i, color.r, color.g, color.b);
      }
      positions.needsUpdate = true;
      colors.needsUpdate = true;
      geometry.computeVertexNormals();
    });
  },
};
