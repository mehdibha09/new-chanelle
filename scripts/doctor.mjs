import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import ffmpeg from "@ffmpeg-installer/ffmpeg";
import ffprobe from "@ffprobe-installer/ffprobe";
import { launchBrowser } from "./browser.mjs";

const checks = [];
const commandVersion = (command, args) => {
  const result = spawnSync(command, args, { encoding: "utf8" });
  return result.status === 0 ? (result.stdout || result.stderr).trim().split("\n")[0] : null;
};

checks.push(["Node.js", process.versions.node, Number(process.versions.node.split(".")[0]) >= 22]);
checks.push(["Bundled FFmpeg", commandVersion(ffmpeg.path, ["-version"]), existsSync(ffmpeg.path)]);
checks.push(["Bundled FFprobe", commandVersion(ffprobe.path, ["-version"]), existsSync(ffprobe.path)]);
checks.push(["Bundled Chromium", "@sparticuz/chromium", true]);

let browser;
try {
  browser = await launchBrowser();
  const page = await browser.newPage();
  const graphics = await page.evaluate(() => {
    const context = document.createElement("canvas").getContext("webgl2");
    if (!context) return { available: false, renderer: "unavailable" };
    const extension = context.getExtension("WEBGL_debug_renderer_info");
    const renderer = extension
      ? context.getParameter(extension.UNMASKED_RENDERER_WEBGL)
      : "renderer details unavailable";
    return { available: true, renderer };
  });
  checks.push(["Chromium WebGL2", graphics.renderer, graphics.available]);
} catch (error) {
  checks.push(["Chromium WebGL2", error instanceof Error ? error.message : String(error), false]);
} finally {
  await browser?.close();
}

for (const [name, value, ok] of checks) {
  console.log(`${ok ? "✓" : "✗"} ${name}: ${value ?? "not found"}`);
}
if (checks.some(([, , ok]) => !ok)) process.exitCode = 1;
