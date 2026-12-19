import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import { Renderer } from "./core/Renderer";
import { PALETTE } from "./core/MaterialLibrary";
import { demoScene } from "./scenes/demo";
import { paperBridgeScene } from "./scenes/paperBridge";
import type { QualityName, QualityProfile } from "./types/engine";
import renderingConfig from "../config/rendering.json";

const profiles = renderingConfig.profiles as Record<QualityName, Omit<QualityProfile, "name">>;
const stage = document.querySelector<HTMLElement>("#stage");
const app = document.querySelector<HTMLElement>("#app");
const controls = document.querySelector<HTMLElement>("#controls");
if (!stage || !app || !controls) throw new Error("Preview page is missing required elements");

const query = new URLSearchParams(location.search);
const exportMode = query.get("export") === "1";
const sceneId = query.get("scene") === "paper-bridge" ? "paper-bridge" : "demo";
const activeScene = sceneId === "paper-bridge" ? paperBridgeScene : demoScene;
const requestedQuality = new URLSearchParams(location.search).get("quality") as QualityName | null;
const initialQuality: QualityName = requestedQuality && requestedQuality in profiles ? requestedQuality : "preview";
const makeProfile = (name: QualityName): QualityProfile => ({ name, ...profiles[name] });
const scrubberInput = document.querySelector<HTMLInputElement>("#scrubber");
if (scrubberInput) scrubberInput.max = String(activeScene.durationSeconds);
const previewTitle = document.querySelector<HTMLElement>("#preview-title");
if (previewTitle) previewTitle.textContent = activeScene.title;
const episodeLabel = document.querySelector<HTMLElement>("#episode-label");
if (episodeLabel) episodeLabel.textContent = `BUILDER STUDIO · ${sceneId === "paper-bridge" ? "EP001" : "EP000"}`;
const sceneSelector = document.querySelector<HTMLSelectElement>("#scene-selector");
if (sceneSelector) {
  sceneSelector.value = sceneId;
  sceneSelector.addEventListener("change", () => {
    const nextUrl = new URL(location.href);
    if (sceneSelector.value === "demo") nextUrl.searchParams.delete("scene");
    else nextUrl.searchParams.set("scene", sceneSelector.value);
    nextUrl.searchParams.delete("export");
    location.assign(nextUrl);
  });
}

await document.fonts.load('700 72px "IBM Plex Sans Arabic"', "جسر من ورقة");
await document.fonts.ready;

const engine = new Renderer(stage, makeProfile(initialQuality), activeScene.durationSeconds);
activeScene.build({
  scene: engine.scene,
  materials: engine.materials,
  camera: engine.cameraManager,
  lighting: engine.lightingManager,
  timeline: engine.timeline,
});

let currentTime = 0;
let playing = !exportMode;
let lastClock = 0;
const effectsAudio = document.querySelector<HTMLAudioElement>("#effects-audio");
const pauseEffects = (): void => {
  effectsAudio?.pause();
};
const playEffectsFromCurrentTime = (): void => {
  if (!effectsAudio || exportMode) return;
  effectsAudio.currentTime = currentTime;
  void effectsAudio.play().catch((error: unknown) => {
    console.warn("Sound effects could not start:", error);
  });
};
const draw = (time: number): void => {
  currentTime = Math.max(0, Math.min(activeScene.durationSeconds, time));
  engine.renderFrame(currentTime);
  const scrubber = document.querySelector<HTMLInputElement>("#scrubber");
  const timeReadout = document.querySelector<HTMLElement>("#time-readout");
  if (scrubber && document.activeElement !== scrubber) scrubber.value = String(currentTime);
  if (timeReadout) timeReadout.textContent = `${currentTime.toFixed(2)} / ${activeScene.durationSeconds.toFixed(2)} s`;
};

const button = (id: string): HTMLButtonElement | null => document.querySelector(`#${id}`);
button("play")?.addEventListener("click", () => {
  playing = true;
  playEffectsFromCurrentTime();
});
button("pause")?.addEventListener("click", () => {
  playing = false;
  pauseEffects();
});
button("restart")?.addEventListener("click", () => {
  playing = false;
  pauseEffects();
  draw(0);
});
button("step-back")?.addEventListener("click", () => {
  playing = false;
  pauseEffects();
  draw(currentTime - 1 / engine.quality.fps);
});
button("step-forward")?.addEventListener("click", () => {
  playing = false;
  pauseEffects();
  draw(currentTime + 1 / engine.quality.fps);
});
document.querySelector<HTMLInputElement>("#scrubber")?.addEventListener("input", (event) => {
  playing = false;
  pauseEffects();
  draw(Number((event.currentTarget as HTMLInputElement).value));
});
document.querySelector<HTMLSelectElement>("#quality")?.addEventListener("change", (event) => {
  const selected = (event.currentTarget as HTMLSelectElement).value as QualityName;
  engine.setQuality(makeProfile(selected));
  draw(currentTime);
});

const onResize = (): void => {
  // Keep exact render dimensions; CSS scales the canvas to the preview stage.
  engine.renderFrame(currentTime);
};
window.addEventListener("resize", onResize);

function animate(clock: number): void {
  if (playing && !exportMode) {
    if (lastClock !== 0) {
      const delta = Math.min((clock - lastClock) / 1000, 0.1);
      const nextTime = currentTime + delta;
      if (nextTime >= activeScene.durationSeconds) {
        playing = false;
        pauseEffects();
        draw(activeScene.durationSeconds);
      } else {
        draw(nextTime);
      }
    }
  }
  lastClock = clock;
  requestAnimationFrame(animate);
}

if (exportMode) {
  controls.hidden = true;
  app.classList.add("export-mode");
  window.__builderStudio = {
    renderFrame(timeSeconds: number) { draw(timeSeconds); },
    durationSeconds: activeScene.durationSeconds,
    width: engine.quality.width,
    height: engine.quality.height,
  };
} else {
  button("play")?.setAttribute("aria-pressed", String(playing));
  document.documentElement.style.setProperty("--accent", PALETTE.newComponent);
}

draw(0);
requestAnimationFrame(animate);

window.addEventListener("beforeunload", () => engine.dispose());

declare global {
  interface Window {
    __builderStudio?: {
      renderFrame(timeSeconds: number): void;
      durationSeconds: number;
      width: number;
      height: number;
    };
  }
}
