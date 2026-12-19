// Use a locally bundled headless Chromium and its bundled SwiftShader libraries.
// @sparticuz/chromium extracts its AL2023 shared libraries only in an AWS runtime;
// setting this compatibility marker activates the same local-library setup here.
process.env.AWS_EXECUTION_ENV ??= "AWS_Lambda_nodejs22.x";

const chromiumBinary = (await import("@sparticuz/chromium")).default;
const { chromium } = await import("playwright");
const executablePath = await chromiumBinary.executablePath();

export async function launchBrowser(options = {}) {
  return chromium.launch({
    ...options,
    executablePath,
    headless: true,
    args: [...chromiumBinary.args, "--enable-webgl", "--ignore-gpu-blocklist"],
  });
}
