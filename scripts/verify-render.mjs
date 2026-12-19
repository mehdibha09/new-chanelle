import { createHash } from "node:crypto";
import { createServer } from "vite";
import { launchBrowser } from "./browser.mjs";

const server = await createServer({
  configFile: "vite.config.ts",
  server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false },
  logLevel: "error",
});
let browser;
try {
  await server.listen();
  const address = server.httpServer.address();
  if (!address || typeof address === "string") throw new Error("Vite did not expose a TCP port");

  browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`http://127.0.0.1:${address.port}/?export=1&quality=draft`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__builderStudio));

  const imageHash = async (time) => {
    await page.evaluate((timestamp) => window.__builderStudio.renderFrame(timestamp), time);
    const png = await page.locator("canvas").screenshot({ type: "png" });
    return createHash("sha256").update(png).digest("hex");
  };

  const first = await imageHash(4.25);
  await imageHash(0);
  await imageHash(5.8);
  const repeated = await imageHash(4.25);
  if (first !== repeated) throw new Error("Same timestamp rendered different PNG frames after seeking");
  if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
  console.log(`Deterministic render verified at 4.25s (SHA-256 ${first}) after arbitrary seeks.`);

  const previewPage = await browser.newPage({ viewport: { width: 960, height: 540 } });
  await previewPage.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: "networkidle" });
  await previewPage.waitForFunction(() => document.querySelector("#effects-audio")?.readyState >= 2);
  await previewPage.locator("#restart").click();
  await previewPage.locator("#play").click();
  await previewPage.waitForFunction(() => {
    const audio = document.querySelector("#effects-audio");
    return audio && !audio.paused;
  });
  await previewPage.locator("#pause").click();
  await previewPage.waitForFunction(() => document.querySelector("#effects-audio")?.paused);
  console.log("Preview sound playback and pause controls verified.");
} finally {
  await browser?.close();
  await server.close();
}
