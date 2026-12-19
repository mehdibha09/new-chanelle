import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.PREVIEW_URL ?? "http://127.0.0.1:5173";
const times = process.argv.slice(2).map(Number).filter(Number.isFinite);
const captures = times.length ? times : [0, 1.5, 3, 4, 5, 5.9667];
const outputDir = "renders/screenshots";
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--enable-webgl"] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  page.on("console", (message) => { if (message.type() === "error") console.error("Browser:", message.text()); });
  page.on("pageerror", (error) => console.error("Page error:", error.message));
  await page.goto(`${baseUrl}/?export=1`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__builderStudio));
  for (const time of captures) {
    await page.evaluate((t) => window.__builderStudio.renderFrame(t), time);
    const path = `${outputDir}/EP000-${time.toFixed(3).replace(".", "_")}s.png`;
    await page.locator("canvas").screenshot({ path });
    console.log(`Captured ${time.toFixed(3)}s → ${path}`);
  }
} finally {
  await browser.close();
}
