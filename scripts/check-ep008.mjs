// Smoke-check the EP008 habitable-planet player: boot, render frames, keyboard,
// and export-mode readiness. Produces screenshots under .shots/ for visual review.
// Usage: node scripts/check-ep008.mjs
process.env.AWS_EXECUTION_ENV ??= "AWS_Lambda_nodejs22.x";

const chromiumBinary = (await import("@sparticuz/chromium")).default;
const { chromium } = await import("playwright");
const path = await import("node:path");
const fs = await import("node:fs");
const { pathToFileURL } = await import("node:url");

const shotDir = path.resolve(".shots");
fs.mkdirSync(shotDir, { recursive: true });

const executablePath = await chromiumBinary.executablePath();
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: [...chromiumBinary.args, "--enable-webgl", "--ignore-gpu-blocklist"],
});

const errors = [];
const url = pathToFileURL(path.resolve("episodes/EP008-habitable-planet/player.html")).href;

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(`console: ${m.text()}`);
});

await page.goto(url);
console.log("waiting for the loader to finish…");
await page.waitForSelector("#loader", { state: "hidden", timeout: 120000 });

const stats = await page.evaluate(() => {
  const c = document.querySelector("canvas");
  const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  let sum = 0;
  let n = 0;
  for (let i = 0; i < d.length; i += 4000) {
    sum += d[i] + d[i + 1] + d[i + 2];
    n += 1;
  }
  return { w: c.width, h: c.height, avg: +(sum / (n * 3)).toFixed(1) };
});
console.log("canvas:", JSON.stringify(stats));
if (stats.avg < 1) errors.push("canvas appears black");

const shots = [
  [10, "index0-mission"],
  [34, "index1-star"],
  [296, "index12-magnetosphere"],
  [630, "index26-ozone"],
  [654, "index27-impact"],
  [710, "index29-finale"],
];
for (const [t, name] of shots) {
  await page.evaluate((seekTo) => seek(seekTo), t);
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(shotDir, `${name}.png`) });
}
console.log(`captured ${shots.length} screenshots into .shots/`);

await page.evaluate(() => seek(10));
await page.keyboard.press("n");
const afterN = await page.evaluate(() => +position.toFixed(2));
console.log("after N (expect 24.01):", afterN);
if (Math.abs(afterN - 24.01) > 0.5) errors.push(`N shortcut failed: ${afterN}`);

await page.keyboard.press("h");
const helpOpen = await page.evaluate(() => !document.querySelector("#help").hidden);
console.log("help popup open:", helpOpen);
if (!helpOpen) errors.push("help popup did not open");
await page.keyboard.press("Escape");

await page.keyboard.press("ArrowUp");
const vol = await page.evaluate(() => Math.round(volume * 100));
console.log("volume after ArrowUp (expect 75):", vol);
if (vol !== 75) errors.push(`volume shortcut failed: ${vol}`);

const exportPage = await browser.newPage({ viewport: { width: 1280, height: 720 } });
exportPage.on("pageerror", (e) => errors.push(`export pageerror: ${e.message}`));
await exportPage.goto(`${url}?export=1`);
const exp = await exportPage.evaluate(() => ({
  has: !!window.__builderStudio,
  w: window.__builderStudio?.width,
  h: window.__builderStudio?.height,
  dur: window.__builderStudio?.durationSeconds,
}));
console.log("export mode:", JSON.stringify(exp));
if (!exp.has || exp.dur !== 720) errors.push(`export mode broken: ${JSON.stringify(exp)}`);
await exportPage.evaluate(() => window.__builderStudio.renderFrame(300));
const exportPixel = await exportPage.evaluate(() => {
  const c = document.querySelector("canvas");
  const d = c.getContext("2d").getImageData(c.width >> 1, c.height >> 1, 4, 4).data;
  return Array.from(d.slice(0, 12));
});
console.log("export center pixels:", exportPixel);
if (exportPixel.every((v) => v === 0)) errors.push("export renderFrame produced a black frame");

await browser.close();
if (errors.length) {
  console.error("FAILED:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("SMOKE CHECK PASSED");
