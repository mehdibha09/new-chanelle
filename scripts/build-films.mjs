import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const episodesDir = path.join(root, "src/episodes");
const publicDir = path.join(root, "public/episodes");
const templatePath = path.join(root, "src/engine/player/template.html");
const template = fs.readFileSync(templatePath, "utf8");

const requiredMeta = [
  "id",
  "slug",
  "title",
  "lang",
  "dir",
  "audio",
  "cover",
  "standalone",
  "studio",
];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function episodeDirs() {
  return fs
    .readdirSync(episodesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
    .map((name) => path.join(episodesDir, name))
    .filter((dir) => fs.existsSync(path.join(dir, "standalone.ts")));
}

function escapeScript(text) {
  return text.replace(/<\/script/gi, "<\\/script");
}

function escapeStyle(text) {
  return text.replace(/<\/style/gi, "<\\/style");
}

function renderHtml(tokens) {
  const out = template.replace(/%%([A-Z_]+)%%/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(tokens, key) ? tokens[key] : match,
  );
  const leftover = out.match(/%%[A-Z_]+%%/);
  if (leftover) throw new Error(`Unresolved template token ${leftover[0]}`);
  return out;
}

let count = 0;
for (const dir of episodeDirs()) {
  const metaPath = path.join(dir, "episode.json");
  const narrationPath = path.join(dir, "narration.json");
  if (!fs.existsSync(metaPath) || !fs.existsSync(narrationPath)) {
    throw new Error(`Missing episode.json or narration.json in ${dir}`);
  }
  const meta = readJson(metaPath);
  for (const key of requiredMeta) {
    if (!meta[key]) throw new Error(`Missing ${key} in ${metaPath}`);
  }
  for (const key of ["documentTitle", "exportName"]) {
    if (!meta.standalone[key]) {
      throw new Error(`Missing standalone.${key} in ${metaPath}`);
    }
  }
  for (const key of ["srtName"]) {
    if (!meta.studio[key]) throw new Error(`Missing studio.${key} in ${metaPath}`);
  }
  const narration = readJson(narrationPath);
  if (!narration.scenes?.length) {
    throw new Error(`No scenes in ${narrationPath}`);
  }

  const outdir = path.join(publicDir, meta.slug);
  const result = await esbuild.build({
    entryPoints: [path.join(dir, "standalone.ts")],
    absWorkingDir: root,
    bundle: true,
    format: "iife",
    platform: "browser",
    target: ["chrome100"],
    write: false,
    outdir,
    entryNames: "standalone",
    loader: { ".woff2": "dataurl", ".jpg": "dataurl", ".png": "dataurl", ".mp3": "dataurl" },
    alias: { "@": path.join(root, "src") },
    legalComments: "none",
  });

  const jsFile = result.outputFiles.find((f) => f.path.endsWith(".js"));
  const cssFile = result.outputFiles.find((f) => f.path.endsWith(".css"));
  if (!jsFile) throw new Error(`No JavaScript emitted for ${meta.slug}`);

  const speechParts = narration.scenes
    .flatMap((scene) => scene.parts)
    .filter((part) => part.kind === "speech").length;

  const html = renderHtml({
    DOCUMENT_TITLE: meta.standalone.documentTitle,
    LANG: meta.lang,
    DIR: meta.dir,
    FILM_ARIA: meta.standalone.filmAriaLabel,
    BRAND: meta.standalone.brand,
    EP_LABEL: meta.standalone.epLabel,
    COVER_KICKER: meta.cover.kicker,
    COVER_TITLE_HTML: meta.cover.titleHtml,
    COVER_ARIA: meta.cover.ariaLabel,
    INITIAL_TAG: meta.standalone.initialTag,
    INITIAL_TITLE: meta.standalone.initialTitle,
    VOICES_COPY: meta.standalone.voicesCopy,
    DISCLAIMER_BLOCK: meta.standalone.disclaimer
      ? `<div id="disclaimer">${meta.standalone.disclaimer}</div>`
      : "",
    STYLE: cssFile ? escapeStyle(cssFile.text) : "",
    SCRIPT: escapeScript(jsFile.text),
  });

  fs.mkdirSync(outdir, { recursive: true });
  const dest = path.join(outdir, "index.html");
  const tmp = dest + ".tmp";
  fs.writeFileSync(tmp, html);
  fs.renameSync(tmp, dest);
  count++;
  console.log(
    `built ${meta.slug}: ${html.length} bytes · ${narration.scenes.length} scenes · ${narration.total}s · ${speechParts} speech parts`,
  );
}
console.log(`films built: ${count}`);
