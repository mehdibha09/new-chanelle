import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.PREVIEW_URL ?? "http://127.0.0.1:5173";
const output = process.argv[2] ?? "renders/previews/EP000-preview.mp4";
const width = 960;
const height = 540;
const fps = 15;
const duration = 6;
const frames = Math.round(duration * fps);
await mkdir(dirname(output), { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--enable-webgl"] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const ffmpeg = spawn("ffmpeg", [
  "-y", "-hide_banner", "-loglevel", "error", "-f", "image2pipe", "-vcodec", "png",
  "-framerate", String(fps), "-i", "-", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p",
  "-movflags", "+faststart", output,
], { stdio: ["pipe", "ignore", "inherit"] });

try {
  await page.goto(`${baseUrl}/?export=1&quality=draft`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__builderStudio));
  for (let frame = 0; frame < frames; frame++) {
    const time = frame / fps;
    await page.evaluate((t) => window.__builderStudio.renderFrame(t), time);
    const png = await page.locator("canvas").screenshot({ type: "png" });
    if (!ffmpeg.stdin.write(png)) await new Promise((resolve) => ffmpeg.stdin.once("drain", resolve));
    if (frame % fps === 0) console.log(`Rendered frame ${frame + 1}/${frames} (${time.toFixed(2)}s)`);
  }
  ffmpeg.stdin.end();
  const exitCode = await new Promise((resolve) => ffmpeg.once("close", resolve));
  if (exitCode !== 0) throw new Error(`FFmpeg exited with code ${exitCode}`);
  if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
  console.log(`Wrote ${output}`);
} finally {
  ffmpeg.stdin.destroy();
  await browser.close();
}
