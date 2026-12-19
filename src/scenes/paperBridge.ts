import * as THREE from "three";
import type { EngineContext, SceneModule } from "../types/engine";
import { PALETTE } from "../core/MaterialLibrary";
import { createGround } from "../objects/ground";
import { createGrid } from "../objects/grid";
import { clamp01, lerp } from "../utils/math";
import { easeInOutCubic, easeOutCubic } from "../utils/easing";

const TOTAL_DURATION = 300;
const SECTION_STARTS = [0, 62.184, 135, 208.128, 279.576, 300] as const;
const VISUAL_BEATS = [
  { time: 0, caption: "تحدّي الورقة", card: "ورقة + دعامتين + كتاب", diagram: "kit", zoom: 9.8 },
  { time: 13, caption: "سطح مسطّح", card: "التجربة الأولى — ورقة مسطّحة", diagram: "flat", zoom: 9.1 },
  { time: 29, caption: "الحمل في المنتصف", card: "الحمل فوق منتصف الورقة", diagram: "load", zoom: 8.5 },
  { time: 43, caption: "الانحناء", card: "قوة للأسفل ← انحناء أكبر", diagram: "sag", zoom: 8.1 },
  { time: 62.184, caption: "اختبار ١", card: "نفس الورقة، بلا طيّات", diagram: "flat", zoom: 9.2 },
  { time: 82, caption: "فشل الاختبار", card: "النتيجة: السطح ينحني", diagram: "fail", zoom: 8.2 },
  { time: 104, caption: "معلومة من الفشل", card: "نغيّر الشكل، لا المادة", diagram: "fail", zoom: 9.2 },
  { time: 135, caption: "طيّات أكورديون", card: "طيّات متكررة ترفع السطح", diagram: "fold", zoom: 8.5 },
  { time: 161, caption: "شكل متكرر", card: "الشكل يوزّع الانحناء", diagram: "fold", zoom: 8.2 },
  { time: 188, caption: "نفس الدعامتين", card: "لا نضيف مادة جديدة", diagram: "fold", zoom: 9.1 },
  { time: 208.128, caption: "إعادة الاختبار", card: "نقارن الشكلين تحت الحمل", diagram: "foldLoad", zoom: 8.4 },
  { time: 237, caption: "نتيجة هذا الاختبار", card: "النتيجة تعتمد على الورق والمسافة", diagram: "pass", zoom: 9.1 },
  { time: 260, caption: "هندسة مختلفة", card: "نفس المادة — استجابة مختلفة", diagram: "compare", zoom: 9.5 },
  { time: 279.576, caption: "تحدّاك!", card: "أنبوب، طيّات، أو مثلثات؟", diagram: "challenge", zoom: 9.8 },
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
    const baseColor = new THREE.Color("#F5F1E8");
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
    const pageMaterial = new THREE.MeshStandardMaterial({ color: "#F7F4EC", roughness: 0.92 });
    const pageEdgeMaterial = new THREE.MeshStandardMaterial({ color: "#C9C5BC", roughness: 0.95 });
    const pages = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.48, 1.29), pageMaterial);
    pages.name = "bookPages";
    pages.position.y = -0.32;
    pages.castShadow = true;
    const pageLines: THREE.Mesh[] = [];
    for (let index = 0; index < 5; index++) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.012, 0.018), pageEdgeMaterial);
      line.position.set(0, -0.16 - index * 0.075, 0.657);
      pageLines.push(line);
    }
    const coverMark = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.035, 0.018), materials.get("newComponent"));
    coverMark.position.set(0.12, 0.04, 0.684);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.52, 0.035), materials.get("newComponent"));
    spine.position.set(-0.7, -0.27, 0.675);
    const lowerCover = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 1.35), materials.get("dark"));
    lowerCover.name = "lowerCover";
    lowerCover.position.y = -0.63;
    lowerCover.castShadow = true;
    book.add(cover, pages, lowerCover, coverMark, spine, ...pageLines);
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

    const questionCanvas = document.createElement("canvas");
    questionCanvas.width = 240;
    questionCanvas.height = 240;
    const questionContext = questionCanvas.getContext("2d");
    if (!questionContext) throw new Error("Canvas 2D context is unavailable for the question marker");
    questionContext.fillStyle = PALETTE.newComponent;
    questionContext.beginPath();
    questionContext.arc(120, 120, 106, 0, Math.PI * 2);
    questionContext.fill();
    questionContext.direction = "rtl";
    questionContext.textAlign = "center";
    questionContext.textBaseline = "middle";
    questionContext.font = '700 148px "IBM Plex Sans Arabic", sans-serif';
    questionContext.fillStyle = "#FFFFFF";
    questionContext.fillText("؟", 120, 116);
    const questionTexture = new THREE.CanvasTexture(questionCanvas);
    questionTexture.colorSpace = THREE.SRGBColorSpace;
    const questionMarker = new THREE.Sprite(new THREE.SpriteMaterial({
      map: questionTexture,
      transparent: true,
      depthTest: false,
      toneMapped: false,
    }));
    questionMarker.name = "questionMarkCue";
    questionMarker.position.set(-3.6, 5.0, 0.85);
    questionMarker.scale.set(0.78, 0.78, 1);
    questionMarker.renderOrder = 12;
    questionMarker.visible = false;
    scene.add(questionMarker);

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

    const impactMaterial = new THREE.MeshBasicMaterial({
      color: PALETTE.newComponent,
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const impactRing = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.25, 48), impactMaterial);
    impactRing.name = "bookImpactCue";
    impactRing.position.set(0, paperY + 0.04, 0.9);
    impactRing.scale.setScalar(0.25);
    impactRing.visible = false;
    impactRing.renderOrder = 13;
    scene.add(impactRing);

    const positionAttribute = paperGeometry.getAttribute("position") as THREE.BufferAttribute;
    const colorAttribute = paperGeometry.getAttribute("color") as THREE.BufferAttribute;
    const restPositions = new Float32Array(positionAttribute.array);
    const stressYellow = new THREE.Color("#FACC15");
    const sideCameraPosition = new THREE.Vector3(0, 1.5, 20);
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

    const cardCanvas = document.createElement("canvas");
    cardCanvas.width = 1280;
    cardCanvas.height = 360;
    const cardContext = cardCanvas.getContext("2d");
    if (!cardContext) throw new Error("Canvas 2D context is unavailable for the storyboard card");
    const cardTexture = new THREE.CanvasTexture(cardCanvas);
    cardTexture.colorSpace = THREE.SRGBColorSpace;
    const cardMaterial = new THREE.SpriteMaterial({ map: cardTexture, transparent: true, depthTest: false, toneMapped: false });
    const infoCard = new THREE.Sprite(cardMaterial);
    infoCard.name = "storyBeatCard";
    infoCard.position.set(3.9, 4.4, 0.45);
    infoCard.scale.set(6.0, 1.69, 1);
    infoCard.renderOrder = 9;
    scene.add(infoCard);
    let lastCard = "";
    const setCard = (label: string, diagram: string): void => {
      const key = `${label}|${diagram}`;
      if (key === lastCard) return;
      lastCard = key;
      cardContext.clearRect(0, 0, cardCanvas.width, cardCanvas.height);
      cardContext.fillStyle = "rgba(255,255,255,0.96)";
      cardContext.beginPath();
      cardContext.roundRect(20, 18, 1240, 324, 28);
      cardContext.fill();
      cardContext.fillStyle = PALETTE.newComponent;
      cardContext.fillRect(24, 28, 14, 304);
      cardContext.fillStyle = PALETTE.dark;
      cardContext.direction = "rtl";
      cardContext.textAlign = "right";
      cardContext.textBaseline = "middle";
      cardContext.font = '700 43px "IBM Plex Sans Arabic", sans-serif';
      cardContext.fillText(label, 1195, 120, 650);
      cardContext.fillStyle = "#6B7078";
      cardContext.font = '500 25px "IBM Plex Sans Arabic", sans-serif';
      cardContext.fillText("تجربة توضيحية — ليست محاكاة إنشائية", 1195, 206, 720);
      const baseline = 292;
      cardContext.fillStyle = PALETTE.primary;
      cardContext.fillRect(90, baseline - 76, 45, 76);
      cardContext.fillRect(500, baseline - 76, 45, 76);
      cardContext.fillStyle = PALETTE.dark;
      cardContext.fillRect(135, baseline - 82, 365, 10);
      cardContext.fillRect(135, baseline - 6, 365, 10);
      cardContext.fillStyle = PALETTE.newComponent;
      if (["fold", "foldLoad", "pass", "challenge"].includes(diagram)) {
        cardContext.beginPath();
        cardContext.moveTo(140, baseline - 82);
        for (let i = 1; i <= 19; i++) cardContext.lineTo(140 + i * 18, baseline - (i % 2 ? 122 : 82));
        cardContext.lineTo(500, baseline - 82);
        cardContext.strokeStyle = PALETTE.newComponent;
        cardContext.lineWidth = 10;
        cardContext.stroke();
      } else {
        cardContext.fillRect(140, baseline - 82, 360, 10);
        if (diagram === "sag" || diagram === "fail" || diagram === "load") {
          cardContext.strokeStyle = diagram === "fail" ? PALETTE.failure : PALETTE.newComponent;
          cardContext.lineWidth = 10;
          cardContext.beginPath();
          cardContext.moveTo(140, baseline - 82);
          cardContext.quadraticCurveTo(320, baseline - (diagram === "fail" ? 24 : 54), 500, baseline - 82);
          cardContext.stroke();
        }
      }
      if (["load", "sag", "fail", "foldLoad", "pass"].includes(diagram)) {
        cardContext.fillStyle = PALETTE.dark;
        cardContext.fillRect(275, baseline - 166, 90, 55);
        cardContext.fillStyle = "#F4F3EF";
        cardContext.fillRect(282, baseline - 157, 76, 38);
        cardContext.strokeStyle = PALETTE.failure;
        cardContext.lineWidth = 7;
        cardContext.beginPath();
        cardContext.moveTo(320, baseline - 108);
        cardContext.lineTo(320, baseline - 89);
        cardContext.stroke();
        cardContext.fillStyle = PALETTE.failure;
        cardContext.beginPath();
        cardContext.moveTo(308, baseline - 96);
        cardContext.lineTo(320, baseline - 80);
        cardContext.lineTo(332, baseline - 96);
        cardContext.fill();
      }
      cardTexture.needsUpdate = true;
    };

    const updatePaper = (fold: number, bend: number, stress: number, success: number): void => {
      for (let i = 0; i < positionAttribute.count; i++) {
        const x = restPositions[i * 3];
        const z = restPositions[i * 3 + 2];
        const normalizedX = Math.abs(x) / (length / 2);
        const centerInfluence = Math.max(0, 1 - normalizedX * normalizedX);
        const phase = ((x + length / 2) / length) * 5 * Math.PI * 2;
        const foldShape = Math.abs(Math.sin(phase));
        const creaseHeight = fold * 0.38 * foldShape;
        const edgeSoftener = Math.max(0, 1 - Math.pow(Math.abs(z) / 1.35, 4));
        const y = creaseHeight * edgeSoftener - bend * centerInfluence;
        positionAttribute.setY(i, y);

        const creaseColor = baseColor.clone().lerp(orange, fold * foldShape * 0.9).lerp(teal, success);
        const localStress = Math.min(1, stress * centerInfluence);
        const color = localStress < 0.5
          ? creaseColor.lerp(stressYellow, localStress * 2)
          : stressYellow.clone().lerp(stressRed, (localStress - 0.5) * 2);
        colorAttribute.setXYZ(i, color.r, color.g, color.b);
      }
      positionAttribute.needsUpdate = true;
      colorAttribute.needsUpdate = true;
      paperGeometry.computeVertexNormals();
      paper.material = materials.get("deck");
    };

    // Reset every mutable property first; section tracks then create a pure time-based pose.
    timeline.add(0, TOTAL_DURATION, (time) => {
      book.visible = time >= 12 && time < SECTION_STARTS[4] + 10;
      book.scale.setScalar(book.visible ? 1 : 0.001);
      book.position.set(0, 5.4, 0);
      book.rotation.set(0, 0, 0);
      arrow.visible = false;
      arrow.position.set(0, 4.6, 0.1);
      questionMarker.visible = false;
      impactRing.visible = false;
      impactMaterial.opacity = 0;
      camera.camera.position.copy(sideCameraPosition);
      paper.material = materials.get("deck");
      for (const support of supports) support.material = supportMaterial;
      updatePaper(0, 0, 0, 0);


    });

    // Part 1: curiosity shot and the untouched flat sheet; keep the book hovering as a tease.
    timeline.add(0, SECTION_STARTS[1], (time) => {
      const reveal = 0.45 + 0.55 * easeOutCubic(clamp01(time / 3));
      book.visible = true;
      book.scale.setScalar(Math.max(0.001, reveal));
      book.position.y = 5.05;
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
        const settleTime = local - 44;
        book.rotation.z = Math.sin(settleTime * 8) * 0.045 * Math.exp(-settleTime * 0.65);
      }
    });

    // Part 3: lift the book away, release the failed bend, then fold the same sheet.
    timeline.add(SECTION_STARTS[2], SECTION_STARTS[3], (local) => {
      const unbend = easeInOutCubic(clamp01(local / 8));
      const bend = 0.92 * (1 - unbend);
      const fold = easeInOutCubic(clamp01((local - 10) / 20));
      const bookDrop = easeInOutCubic(clamp01((local - 58) / 10));
      book.rotation.z = 0;
      if (local < 8) {
        book.visible = true;
        book.scale.setScalar(1);
        book.position.y = lerp(1.25, 5.1, unbend);
      } else if (local < 58) {
        book.visible = false;
        book.scale.setScalar(0.001);
        book.position.y = 5.1;
      } else {
        book.visible = true;
        book.scale.setScalar(1);
        book.position.y = lerp(5.1, paperY + 0.72 + fold * 0.38, bookDrop);
      }
      arrow.visible = local > 56;
      updatePaper(fold, bend, 0, 0);
    });

    // Part 4: repeat the book test on the folded sheet and show the limited, illustrative response.
    timeline.add(SECTION_STARTS[3], SECTION_STARTS[4], (local) => {
      const fold = 1;
      const lift = easeOutCubic(clamp01(local / 6));
      const drop = easeInOutCubic(clamp01((local - 24) / 14));
      const test = easeInOutCubic(clamp01((local - 39) / 21));
      const bend = 0.18 * test;
      const foldedRestY = paperY + 0.72 + fold * 0.38;
      book.visible = true;
      book.scale.setScalar(1);
      book.rotation.z = 0;
      book.position.y = local < 24
        ? lerp(foldedRestY, 5.1, lift)
        : lerp(5.1, foldedRestY - bend, drop);
      arrow.visible = local > 25 && local < 62;
      updatePaper(fold, bend, 0.24 * test, test > 0.92 ? 1 : 0);
    });

    // Part 5: hold the observed result, then end on a viewer challenge.
    timeline.add(SECTION_STARTS[4], TOTAL_DURATION, (local) => {
      book.visible = true;
      book.rotation.z = 0;
      book.position.y = paperY + 0.72 + 0.38 - 0.18;
      arrow.visible = false;
      updatePaper(1, 0.18, 0, 1);
      if (local > 8) setCaption("تحدّاك: شنو الشكل الأفضل؟");
    });

    // Frequent narration-matched visual beats: labeled diagrams, close framing, and readable cues.
    timeline.add(0, TOTAL_DURATION, (time) => {
      let beatIndex = VISUAL_BEATS.findIndex((beat, index) =>
        time >= beat.time && time < (VISUAL_BEATS[index + 1]?.time ?? TOTAL_DURATION + 1),
      );
      if (beatIndex < 0) beatIndex = VISUAL_BEATS.length - 1;
      const beat = VISUAL_BEATS[beatIndex];
      const previousBeat = VISUAL_BEATS[Math.max(0, beatIndex - 1)];
      const transition = easeInOutCubic(clamp01((time - beat.time) / 2.5));
      const viewSize = lerp(previousBeat.zoom, beat.zoom, transition);
      const targetY = lerp(2.65, 3.0, transition);
      camera.setViewSize(viewSize);
      camera.setTarget(new THREE.Vector3(0, targetY, 0));
      caption.position.y = targetY + viewSize * 0.37;
      setCaption(beat.caption);
      setCard(beat.card, beat.diagram);
      const cardPop = 1 + 0.035 * Math.sin(Math.min(1, (time - beat.time) / 0.55) * Math.PI);
      infoCard.scale.set(6.0 * cardPop, 1.69 * cardPop, 1);
      infoCard.position.set(3.9, 4.4 + 0.08 * Math.sin(Math.min(1, (time - beat.time) / 0.55) * Math.PI), 0.45);

      const questionStart = time < 10 ? 0 : time >= 22 && time < 29 ? 22 : time >= 270 && time < 280 ? 270 : null;
      questionMarker.visible = questionStart !== null;
      if (questionStart !== null) {
        const entrance = Math.min(1, (time - questionStart) / 0.55);
        const pulse = 1 + 0.12 * Math.sin(entrance * Math.PI);
        questionMarker.scale.set(0.78 * pulse, 0.78 * pulse, 1);
        questionMarker.position.y = 5 + 0.12 * Math.sin(entrance * Math.PI);
      }

      const impactStart = [84.2, 246.2].find((start) => time >= start && time < start + 1.2);
      impactRing.visible = impactStart !== undefined;
      if (impactStart !== undefined) {
        const impactProgress = clamp01((time - impactStart) / 1.2);
        impactRing.position.y = impactStart < 100 ? paperY + 0.04 : paperY + 0.42;
        impactRing.scale.setScalar(0.25 + impactProgress * 1.7);
        impactMaterial.opacity = 0.55 * (1 - impactProgress);
      } else {
        impactMaterial.opacity = 0;
      }
    });
  },

};
