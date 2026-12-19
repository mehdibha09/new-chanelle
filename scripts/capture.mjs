import { mkdir, readFile } from "node:fs/promises";
import { launchBrowser } from "./browser.mjs";

const renderingConfig = JSON.parse(
  await readFile(new URL("../config/rendering.json", import.meta.url), "utf8"),
);
const qualityArgument = process.argv.find((argument) => argument.startsWith("--quality="));
const sceneArgument = process.argv.find((argument) => argument.startsWith("--scene="));
const quality = process.env.RENDER_QUALITY ?? qualityArgument?.split("=")[1] ?? "preview";
const sceneId = sceneArgument?.split("=")[1] ?? "demo";
const profile = renderingConfig.profiles[quality];
if (!profile) throw new Error(`Unknown quality profile '${quality}'. Choose draft, preview, or final.`);
if (!new Set(["demo", "paper-bridge"]).has(sceneId)) throw new Error(`Unknown scene '${sceneId}'.`);
const suppliedTimes = process.argv.slice(2).filter((argument) => !argument.startsWith("--")).map(Number);
const defaultTimes = sceneId === "paper-bridge" ? [0, 62, 100, 160, 230, 250, 285, 299] : [0, 1.5, 3, 4, 5, 5.9667];
const times = suppliedTimes.length ? suppliedTimes.filter(Number.isFinite) : defaultTimes;
const outputDir = "renders/screenshots";
await mkdir(outputDir, { recursive: true });

const browser = await launchBrowser();
try {
  const page = await browser.newPage({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: 1,
  });
  page.on("console", (message) => { if (message.type() === "error") console.error("Browser:", message.text()); });
  page.on("pageerror", (error) => console.error("Page error:", error.message));
  await page.goto(`${process.env.PREVIEW_URL ?? "http://127.0.0.1:5173"}/?export=1&quality=${quality}&scene=${sceneId}`, {
    waitUntil: "networkidle",
  });
  await page.waitForFunction(() => Boolean(window.__builderStudio));
  for (const time of times) {
    await page.evaluate((t) => window.__builderStudio.renderFrame(t), time);
    const episodePrefix = sceneId === "paper-bridge" ? "EP001-paper-bridge" : "EP000";
    const path = `${outputDir}/${episodePrefix}-${quality}-${time.toFixed(3).replace(".", "_")}s.png`;
    await page.locator("canvas").screenshot({ path });
    console.log(`Captured ${time.toFixed(3)}s at ${quality} → ${path}`);
  }
} finally {
  await browser.close();
}
