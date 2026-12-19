import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { chromium } from "playwright";

const checks = [];
const commandVersion = (command, args) => {
  const result = spawnSync(command, args, { encoding: "utf8" });
  return result.status === 0 ? (result.stdout || result.stderr).trim().split("\n")[0] : null;
};

checks.push(["Node.js", process.versions.node, Number(process.versions.node.split(".")[0]) >= 22]);
checks.push(["FFmpeg", commandVersion("ffmpeg", ["-version"]), Boolean(commandVersion("ffmpeg", ["-version"]))]);
checks.push(["FFprobe", commandVersion("ffprobe", ["-version"]), Boolean(commandVersion("ffprobe", ["-version"]))]);
checks.push(["Chromium executable", ["/usr/bin/chromium", "/usr/bin/google-chrome"].find(existsSync) ?? "Playwright managed", true]);

let browser;
try {
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--enable-webgl"] });
  const page = await browser.newPage();
  const webgl = await page.evaluate(() => {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  });
  checks.push(["Chromium WebGL2", webgl ? "available" : "not available", webgl]);
} catch (error) {
  checks.push(["Chromium WebGL2", error instanceof Error ? error.message : String(error), false]);
} finally {
  await browser?.close();
}

for (const [name, value, ok] of checks) {
  console.log(`${ok ? "✓" : "✗"} ${name}: ${value ?? "not found"}`);
}
if (checks.some(([, , ok]) => !ok)) process.exitCode = 1;
