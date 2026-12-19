import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import ffmpeg from "@ffmpeg-installer/ffmpeg";
import { launchBrowser } from "./browser.mjs";

const renderingConfig = JSON.parse(
  await readFile(new URL("../config/rendering.json", import.meta.url), "utf8"),
);
const qualityArgument = process.argv.find((argument) => argument.startsWith("--quality="));
const quality = process.env.RENDER_QUALITY ?? qualityArgument?.split("=")[1] ?? "draft";
const profile = renderingConfig.profiles[quality];
if (!profile) throw new Error(`Unknown quality profile '${quality}'. Choose draft, preview, or final.`);
const positionalOutput = process.argv.slice(2).find((argument) => !argument.startsWith("--"));
const output = positionalOutput ?? `renders/${quality}/EP000-${quality}.mp4`;
const { width, height, fps } = profile;
const frames = Math.round(6 * fps);
await mkdir(dirname(output), { recursive: true });

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(error.message));
const ffmpegProcess = spawn(ffmpeg.path, [
  "-y", "-hide_banner", "-loglevel", "error", "-f", "image2pipe", "-vcodec", "png",
  "-framerate", String(fps), "-i", "-", "-an", "-c:v", "libx264", "-preset", "medium",
  "-crf", quality === "final" ? "18" : "21", "-pix_fmt", "yuv420p", "-movflags", "+faststart", output,
], { stdio: ["pipe", "ignore", "inherit"] });

try {
  await page.goto(`${process.env.PREVIEW_URL ?? "http://127.0.0.1:5173"}/?export=1&quality=${quality}`, {
    waitUntil: "networkidle",
  });
  await page.waitForFunction(() => Boolean(window.__builderStudio));
  const engineDimensions = await page.evaluate(() => ({
    width: window.__builderStudio.width,
    height: window.__builderStudio.height,
  }));
  if (engineDimensions.width !== width || engineDimensions.height !== height) {
    throw new Error(`Expected ${width}x${height}, got ${engineDimensions.width}x${engineDimensions.height}`);
  }
  for (let frame = 0; frame < frames; frame++) {
    const time = frame / fps;
    await page.evaluate((t) => window.__builderStudio.renderFrame(t), time);
    const png = await page.locator("canvas").screenshot({ type: "png" });
    if (!ffmpegProcess.stdin.write(png)) {
      await new Promise((resolve) => ffmpegProcess.stdin.once("drain", resolve));
    }
    if (frame % fps === 0) console.log(`Rendered frame ${frame + 1}/${frames} (${time.toFixed(2)}s)`);
  }
  ffmpegProcess.stdin.end();
  const exitCode = await new Promise((resolve, reject) => {
    ffmpegProcess.once("error", reject);
    ffmpegProcess.once("close", resolve);
  });
  if (exitCode !== 0) throw new Error(`FFmpeg exited with code ${exitCode}`);
  if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
  console.log(`Wrote ${output}`);
} finally {
  ffmpegProcess.stdin.destroy();
  await browser.close();
}
