import { execFile } from "node:child_process";
import {
  mkdir,
  readFile,
  writeFile,
  copyFile,
  rm,
  readdir,
  stat,
} from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { normalizeLayout } from "@/engine/layout";
import type { NarrationManifest } from "@/engine/types";

const run = promisify(execFile);

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const SLUG = /^[A-Za-z0-9][A-Za-z0-9-]*$/;

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function patchNarration(
  narration: NarrationManifest,
  captions: Record<string, string>,
) {
  let changed = 0;
  const scenes = narration.scenes.map((scene) => {
    let sceneChanged = false;
    const beats = scene.beats.map((beat, index) => {
      const key = `${scene.i}:${index}`;
      if (!(key in captions)) return beat;
      const text = captions[key];
      if (typeof text !== "string" || text === beat.text) return beat;
      changed++;
      sceneChanged = true;
      return { ...beat, text };
    });
    return sceneChanged ? { ...scene, beats } : scene;
  });
  return {
    changed,
    narration: changed ? { ...narration, scenes } : narration,
  };
}

function roots(slug: string) {
  const root = process.cwd();
  return {
    root,
    sourceDir: path.join(root, "src", "episodes", slug),
    projectDir: path.join(root, "episodes", slug),
  };
}

async function buildFilm(root: string) {
  const { stdout, stderr } = await run(process.execPath, ["scripts/build-films.mjs"], {
    cwd: root,
    timeout: 120_000,
    maxBuffer: 8 * 1024 * 1024,
  });
  return `${stdout}${stderr}`.trim();
}

async function backupCurrent(
  projectDir: string,
  narrationPath: string,
  layoutPath: string,
) {
  const backupDir = path.join(projectDir, "02_script", "backups", stamp());
  await mkdir(backupDir, { recursive: true });
  await copyFile(narrationPath, path.join(backupDir, "narration.json")).catch(
    () => undefined,
  );
  await copyFile(layoutPath, path.join(backupDir, "layout.json")).catch(
    () => undefined,
  );
  return backupDir;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!SLUG.test(slug)) {
    return Response.json({ error: "Invalid episode slug" }, { status: 400 });
  }
  const { root, projectDir } = roots(slug);
  const dir = path.join(projectDir, "02_script", "backups");
  let names: string[] = [];
  try {
    names = await readdir(dir);
  } catch {
    names = [];
  }
  const backups = await Promise.all(
    names
      .filter((name) => /^[A-Za-z0-9._-]+$/.test(name))
      .map(async (id) => {
        try {
          const info = await stat(path.join(dir, id));
          return {
            id,
            createdAt: info.mtime.toISOString(),
          };
        } catch {
          return null;
        }
      }),
  );
  return Response.json({
    ok: true,
    backups: backups
      .filter((item): item is { id: string; createdAt: string } => !!item)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    root: path.relative(root, dir),
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!SLUG.test(slug)) {
    return Response.json({ error: "Invalid episode slug" }, { status: 400 });
  }

  const root = process.cwd();
  const sourceDir = path.join(root, "src", "episodes", slug);
  const projectDir = path.join(root, "episodes", slug);
  const narrationPath = path.join(sourceDir, "narration.json");
  const layoutPath = path.join(sourceDir, "layout.json");

  let body: {
    captions?: unknown;
    layout?: unknown;
    action?: string;
    backup?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (body.action === "restore") {
    const backup = body.backup ?? "";
    if (!/^[A-Za-z0-9._-]+$/.test(backup)) {
      return Response.json({ error: "Invalid backup id" }, { status: 400 });
    }
    const base = path.join(projectDir, "02_script", "backups");
    const backupDir = path.resolve(base, backup);
    if (!backupDir.startsWith(path.resolve(base) + path.sep)) {
      return Response.json({ error: "Invalid backup id" }, { status: 400 });
    }
    let narrationText: string;
    try {
      narrationText = await readFile(
        path.join(backupDir, "narration.json"),
        "utf8",
      );
    } catch {
      return Response.json({ error: "Backup not found" }, { status: 404 });
    }
    const layoutText = await readFile(
      path.join(backupDir, "layout.json"),
      "utf8",
    ).catch(() => JSON.stringify({ version: 1, scenes: {} }));
    const previousNarration = await readFile(narrationPath, "utf8");
    const previousLayout = await readFile(layoutPath, "utf8").catch(
      () => null,
    );
    const safety = await backupCurrent(
      projectDir,
      narrationPath,
      layoutPath,
    );
    try {
      await writeFile(narrationPath, narrationText);
      await writeFile(layoutPath, layoutText.endsWith("\n") ? layoutText : layoutText + "\n");
      const build = await buildFilm(root);
      return Response.json({
        ok: true,
        restored: backup,
        backup: path.relative(root, safety),
        build,
      });
    } catch (err) {
      await writeFile(narrationPath, previousNarration);
      if (previousLayout === null) await rm(layoutPath, { force: true });
      else await writeFile(layoutPath, previousLayout);
      return Response.json(
        {
          error:
            err instanceof Error
              ? err.message
              : "Could not restore this backup",
        },
        { status: 500 },
      );
    }
  }

  const captions: Record<string, string> = {};
  if (body.captions && typeof body.captions === "object") {
    for (const [partId, text] of Object.entries(
      body.captions as Record<string, unknown>,
    )) {
      if (typeof text === "string") captions[partId] = text;
    }
  }
  const layout = normalizeLayout(body.layout);

  let narration: NarrationManifest;
  try {
    narration = JSON.parse(await readFile(narrationPath, "utf8"));
  } catch {
    return Response.json(
      { error: `Missing narration for ${slug}` },
      { status: 404 },
    );
  }

  const patched = patchNarration(narration, captions);
  const backupDir = path.join(
    projectDir,
    "02_script",
    "backups",
    stamp(),
  );
  await mkdir(backupDir, { recursive: true });
  await copyFile(narrationPath, path.join(backupDir, "narration.json")).catch(
    () => undefined,
  );
  await copyFile(layoutPath, path.join(backupDir, "layout.json")).catch(
    () => undefined,
  );

  const previousNarration = await readFile(narrationPath, "utf8");
  const previousLayout = await readFile(layoutPath, "utf8").catch(() => null);

  try {
    await writeFile(
      narrationPath,
      JSON.stringify(patched.narration, null, 2) + "\n",
    );
    await writeFile(layoutPath, JSON.stringify(layout, null, 2) + "\n");
    const { stdout, stderr } = await run(process.execPath, ["scripts/build-films.mjs"], {
      cwd: root,
      timeout: 120_000,
      maxBuffer: 8 * 1024 * 1024,
    });
    return Response.json({
      ok: true,
      savedCaptions: patched.changed,
      backup: path.relative(root, backupDir),
      build: `${stdout}${stderr}`.trim(),
    });
  } catch (err) {
    await writeFile(narrationPath, previousNarration);
    if (previousLayout === null) await rm(layoutPath, { force: true });
    else await writeFile(layoutPath, previousLayout);
    return Response.json(
      {
        error:
          err instanceof Error ? err.message : "Could not save episode edits",
      },
      { status: 500 },
    );
  }
}
