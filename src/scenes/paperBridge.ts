import * as THREE from "three";
import type { EngineContext, SceneModule } from "../types/engine";
import { PALETTE } from "../core/MaterialLibrary";
import { createGround } from "../objects/ground";
import { createGrid } from "../objects/grid";
import { clamp01, lerp } from "../utils/math";
import { easeInOutCubic, easeOutCubic } from "../utils/easing";

const TOTAL_DURATION = 300;
const SECTION_STARTS = [0, 62.184, 135, 208.128, 279.576, 300] as const;
const SECTION_LABELS = [
  "تگدر ورقة تحمل كتاب؟",
  "اختبار ١ — الورقة المسطّحة",
  "فشل... شنو نغيّر؟",
  "نغيّر الشكل، مو المادة",
  "نفس الكتاب — اختبار جديد",
  "هندسة مختلفة، استجابة مختلفة",
  "تحدّاك: شنو الشكل الأفضل؟",
] as const;

/** A five-minute illustrative paper-bridge design challenge. */
export const paperBridgeScene: SceneModule = {
  id: "EP001_SC001",
  title: "جسر من ورقة",
  durationSeconds: TOTAL_DURATION,

  build(ctx: EngineContext): void {
    const { scene, materials, camera, timeline } = ctx;
    camera.setPreset("side");
    camera.setTarget(new THREE.Vector3(0, 2.8, 0));
    camera.setViewSize(9.8);

    scene.add(createGround(materials, { width: 48, depth: 28 }));
    scene.add(createGrid({ size: 40, divisions: 40, opacity: 0.14 }));

    const supportMaterial = materials.get("primary");
    const supports: THREE.Mesh[] = [];
    for (const x of [-4.65, 4.65]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.45, 2.25), supportMaterial);
      pier.name = x < 0 ? "leftSupport" : "rightSupport";
      pier.position.set(x, 0.725, 0);
      pier.castShadow = true;
      pier.receiveShadow = true;
      scene.add(pier);
      supports.push(pier);
    }

    const length = 10;
    const paperY = 1.48;
    const segmentsX = 80;
    const segmentsZ = 2;
    const positionsArray: number[] = [];
    const colorsArray: number[] = [];
    const baseColor = new THREE.Color(PALETTE.primary);
    for (let ix = 0; ix <= segmentsX; ix++) {
      const x = -length / 2 + (length * ix) / segmentsX;
      for (let iz = 0; iz <= segmentsZ; iz++) {
        const z = -1.08 + (2.16 * iz) / segmentsZ;
        positionsArray.push(x, 0, z);
        colorsArray.push(baseColor.r, baseColor.g, baseColor.b);
      }
    }
    const indices: number[] = [];
    const row = segmentsZ + 1;
    for (let ix = 0; ix < segmentsX; ix++) {
      for (let iz = 0; iz < segmentsZ; iz++) {
        const a = ix * row + iz;
        const b = a + row;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const paperGeometry = new THREE.BufferGeometry();
    paperGeometry.setIndex(indices);
    paperGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positionsArray, 3));
    paperGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colorsArray, 3));
    paperGeometry.computeVertexNormals();
    const paper = new THREE.Mesh(paperGeometry, materials.get("deck"));
    paper.name = "paperBridge";
    paper.position.y = paperY;
    paper.castShadow = true;
    paper.receiveShadow = true;
    scene.add(paper);

    const book = new THREE.Group();
    book.name = "bookLoad";
    const cover = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.16, 1.35), materials.get("dark"));
    cover.name = "bookCover";
    cover.castShadow = true;
    const pages = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.48, 1.29), materials.get("primary"));
    pages.name = "bookPages";
    pages.position.y = -0.32;
    pages.castShadow = true;
    const lowerCover = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 1.35), materials.get("dark"));
    lowerCover.name = "lowerCover";
    lowerCover.position.y = -0.63;
    lowerCover.castShadow = true;
    book.add(cover, pages, lowerCover);
    book.position.set(0, 5.4, 0);
    scene.add(book);

    const captionCanvas = document.createElement("canvas");
    captionCanvas.width = 1500;
    captionCanvas.height = 220;
    const captionContext = captionCanvas.getContext("2d");
    if (!captionContext) throw new Error("Canvas 2D context is unavailable for Arabic captions");
    const captionTexture = new THREE.CanvasTexture(captionCanvas);
    captionTexture.colorSpace = THREE.SRGBColorSpace;
    const captionMaterial = new THREE.SpriteMaterial({
      map: captionTexture,
      transparent: true,
      depthTest: false,
      toneMapped: false,
    });
    const caption = new THREE.Sprite(captionMaterial);
    caption.name = "arabicCaption";
    caption.position.set(0, 6.65, 0.3);
    caption.scale.set(11.5, 1.68, 1);
    caption.renderOrder = 10;
    scene.add(caption);

    const arrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, -1, 0),
      new THREE.Vector3(0, 4.6, 0.1),
      1.25,
      PALETTE.failure,
      0.32,
      0.24,
    );
    arrow.name = "loadArrow";
    arrow.visible = false;
    scene.add(arrow);

    const positionAttribute = paperGeometry.getAttribute("position") as THREE.BufferAttribute;
    const colorAttribute = paperGeometry.getAttribute("color") as THREE.BufferAttribute;
    const restPositions = new Float32Array(positionAttribute.array);
    const stressYellow = new THREE.Color("#FACC15");
    const stressRed = new THREE.Color(PALETTE.failure);
    const orange = new THREE.Color(PALETTE.newComponent);
    const teal = new THREE.Color(PALETTE.success);
    let lastCaption = "";

    const setCaption = (text: string): void => {
      if (text === lastCaption) return;
      lastCaption = text;
      captionContext.clearRect(0, 0, captionCanvas.width, captionCanvas.height);
      captionContext.direction = "rtl";
      captionContext.textAlign = "center";
      captionContext.textBaseline = "middle";
      captionContext.font = '700 72px "IBM Plex Sans Arabic", sans-serif';
      captionContext.fillStyle = PALETTE.dark;
      captionContext.shadowColor = "rgba(244, 243, 239, 0.95)";
      captionContext.shadowBlur = 12;
      captionContext.fillText(text, captionCanvas.width / 2, captionCanvas.height / 2, 1420);
      captionTexture.needsUpdate = true;
    };

    const updatePaper = (fold: number, bend: number, stress: number, success: number): void => {
      const foldColor = baseColor.clone().lerp(orange, fold * 0.72);
      const successColor = foldColor.clone().lerp(teal, success);
      for (let i = 0; i < positionAttribute.count; i++) {
        const x = restPositions[i * 3];
        const z = restPositions[i * 3 + 2];
        const normalizedX = Math.abs(x) / (length / 2);
        const centerInfluence = Math.max(0, 1 - normalizedX * normalizedX);
        const phase = ((x + length / 2) / length) * 10 * Math.PI * 2;
        const foldShape = Math.abs(Math.sin(phase));
        const creaseHeight = fold * 0.26 * foldShape;
        const edgeSoftener = Math.max(0, 1 - Math.pow(Math.abs(z) / 1.35, 4));
        const y = creaseHeight * edgeSoftener - bend * centerInfluence;
        positionAttribute.setY(i, y);

        const localStress = Math.min(1, stress * centerInfluence);
        const color = localStress < 0.5
          ? successColor.clone().lerp(stressYellow, localStress * 2)
          : stressYellow.clone().lerp(stressRed, (localStress - 0.5) * 2);
        colorAttribute.setXYZ(i, color.r, color.g, color.b);
      }
      positionAttribute.needsUpdate = true;
      colorAttribute.needsUpdate = true;
      paperGeometry.computeVertexNormals();
      paper.material = materials.get("deck");
      book.position.y = paperY + 0.72 - bend;
    };

    // Reset every mutable property first; section tracks then create a pure time-based pose.
    timeline.add(0, TOTAL_DURATION, (time) => {
      book.visible = time >= 12 && time < SECTION_STARTS[4] + 10;
      book.scale.setScalar(book.visible ? 1 : 0.001);
      book.position.set(0, 5.4, 0);
      book.rotation.set(0, 0, 0);
      arrow.visible = false;
      arrow.position.set(0, 4.6, 0.1);
      paper.material = materials.get("deck");
      for (const support of supports) support.material = supportMaterial;
      updatePaper(0, 0, 0, 0);

      let captionIndex = SECTION_STARTS.findIndex((start, index) => time >= start && time < SECTION_STARTS[index + 1]);
      if (captionIndex < 0) captionIndex = SECTION_LABELS.length - 1;
      setCaption(SECTION_LABELS[captionIndex]);
    });

    // Part 1: curiosity shot and the untouched flat sheet; keep the book hovering as a tease.
    timeline.add(0, SECTION_STARTS[1], (time) => {
      const reveal = easeOutCubic(clamp01((time - 12) / 6));
      book.visible = true;
      book.scale.setScalar(Math.max(0.001, reveal));
      book.position.y = 5.05 + Math.sin(time * 1.2) * 0.035;
      arrow.visible = time > 38;
    });

    // Part 2: flat-sheet test, visible sag, then a clear failure beat.
    timeline.add(SECTION_STARTS[1], SECTION_STARTS[2], (local) => {
      book.visible = true;
      const drop = easeInOutCubic(clamp01((local - 10) / 12));
      const failure = easeInOutCubic(clamp01((local - 26) / 19));
      const bend = 0.92 * failure;
      book.position.y = lerp(5.05, paperY + 0.72 - bend, drop);
      arrow.visible = local > 5 && local < 43;
      updatePaper(0, bend, failure, 0);
      if (local > 44) {
        book.position.y = 1.25;
        book.rotation.z = Math.sin(local * 5) * 0.045;
      }
    });

    // Part 3: fold the same sheet into repeating corrugations, with no material swap.
    timeline.add(SECTION_STARTS[2], SECTION_STARTS[3], (local) => {
      const fold = easeInOutCubic(clamp01((local - 20) / 25));
      const bookDrop = easeInOutCubic(clamp01((local - 58) / 10));
      book.visible = true;
      book.rotation.z = 0;
      book.position.y = lerp(5.1, paperY + 0.72, bookDrop);
      arrow.visible = local > 56;
      updatePaper(fold, 0, 0, 0);
    });

    // Part 4: repeat the book test on the folded sheet and show the limited, illustrative response.
    timeline.add(SECTION_STARTS[3], SECTION_STARTS[4], (local) => {
      const fold = 1;
      const drop = easeInOutCubic(clamp01((local - 24) / 14));
      const test = easeInOutCubic(clamp01((local - 39) / 21));
      const bend = 0.18 * test;
      book.visible = true;
      book.rotation.z = 0;
      book.position.y = lerp(5.1, paperY + 0.72 - bend, drop);
      arrow.visible = local > 25 && local < 62;
      updatePaper(fold, bend, 0.24 * test, test > 0.92 ? 1 : 0);
    });

    // Part 5: hold the observed result, then end on a viewer challenge.
    timeline.add(SECTION_STARTS[4], TOTAL_DURATION, (local) => {
      book.visible = true;
      book.rotation.z = 0;
      book.position.y = paperY + 0.72 - 0.18;
      arrow.visible = false;
      updatePaper(1, 0.18, 0, 1);
      if (local > 8) setCaption(SECTION_LABELS[6]);
    });
  },
};
