import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import ffmpeg from "@ffmpeg-installer/ffmpeg";
import ffprobe from "@ffprobe-installer/ffprobe";
import { launchBrowser } from "./browser.mjs";

const execFileAsync = promisify(execFile);
const renderConfig = JSON.parse(await readFile(new URL("../config/rendering.json", import.meta.url), "utf8"));
const quality = process.argv.find((arg) => arg.startsWith("--quality="))?.split("=")[1] ?? "draft";
const profile = renderConfig.profiles[quality];
if (!profile) throw new Error(`Unknown quality '${quality}'. Choose draft, preview, or final.`);
const duration = 300;
const frames = Math.round(duration * profile.fps);
const speechFiles = [1, 2, 3, 4, 5].map((part) =>
  `episodes/EP001-paper-bridge/07_voiceover/EP001_VO_00${part}.mp3`,
);
const effectsPath = "renders/cache/EP001-effects.wav";
const output = process.argv.slice(2).find((arg) => !arg.startsWith("--"))
  ?? `renders/${quality}/EP001-paper-bridge-${quality}.mp4`;
await mkdir(dirname(output), { recursive: true });
await mkdir(dirname(effectsPath), { recursive: true });
await execFileAsync(process.execPath, ["scripts/generate-episode-sfx.mjs", effectsPath]);

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: profile.width, height: profile.height }, deviceScaleFactor: 1 });
const browserErrors = [];
page.on("console", (message) => { if (message.type() === "error") browserErrors.push(message.text()); });
page.on("pageerror", (error) => browserErrors.push(error.message));
const concatInputs = speechFiles.map((_, index) => `[voice${index}]`).join("");
const voiceFilters = speechFiles.map((_, index) =>
  `[${index + 1}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[voice${index}]`,
).join(";");
const filterGraph = [
  voiceFilters,
  `${concatInputs}concat=n=${speechFiles.length}:v=0:a=1[narrationRaw]`,
  `[narrationRaw]atrim=duration=${duration},asetpts=PTS-STARTPTS,volume=4.0[voiceMix]`,
  `[${speechFiles.length + 1}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=0.65[effects]`,
  `[voiceMix][effects]amix=inputs=2:duration=longest:dropout_transition=0,alimiter=limit=0.89:level=false[aout]`,
].join(";");
const ffmpegArgs = ["-y", "-hide_banner", "-loglevel", "error", "-f", "image2pipe", "-vcodec", "png", "-framerate", String(profile.fps), "-i", "-"];
for (const speechFile of speechFiles) ffmpegArgs.push("-i", speechFile);
ffmpegArgs.push("-i", effectsPath, "-filter_complex", filterGraph, "-map", "0:v:0", "-map", "[aout]",
  "-frames:v", String(frames), "-t", String(duration), "-c:v", "libx264", "-preset", "medium",
  "-crf", quality === "final" ? "18" : "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
  "-ar", "48000", "-ac", "2", "-movflags", "+faststart", output);
const ffmpegProcess = spawn(ffmpeg.path, ffmpegArgs, { stdio: ["pipe", "ignore", "inherit"] });
let renderError;
const ffmpegClosed = new Promise((resolve) => {
  ffmpegProcess.once("error", (error) => { renderError = error; resolve(-1); });
  ffmpegProcess.once("close", resolve);
});

try {
  await page.goto(`${process.env.PREVIEW_URL ?? "http://127.0.0.1:5173"}/?export=1&quality=${quality}&scene=paper-bridge`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => Boolean(window.__builderStudio));
  const sceneInfo = await page.evaluate(() => ({ duration: window.__builderStudio.durationSeconds, width: window.__builderStudio.width, height: window.__builderStudio.height }));
  if (sceneInfo.duration !== duration || sceneInfo.width !== profile.width || sceneInfo.height !== profile.height) {
    throw new Error(`Unexpected scene/profile: ${JSON.stringify(sceneInfo)}`);
  }
  for (let frame = 0; frame < frames; frame++) {
    await page.evaluate((time) => window.__builderStudio.renderFrame(time), frame / profile.fps);
    const png = await page.locator("canvas").screenshot({ type: "png" });
    if (!ffmpegProcess.stdin.write(png)) await new Promise((resolve) => ffmpegProcess.stdin.once("drain", resolve));
    if (frame % (profile.fps * 10) === 0) {
      const seconds = frame / profile.fps;
      console.log(`Rendered ${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")} / 5:00 (${frame + 1}/${frames})`);
    }
  }
  ffmpegProcess.stdin.end();
  const exitCode = await ffmpegClosed;
  if (renderError) throw renderError;
  if (exitCode !== 0) throw new Error(`FFmpeg exited with code ${exitCode}`);
  if (browserErrors.length) throw new Error(`Browser errors: ${browserErrors.join("; ")}`);

  const { stdout } = await execFileAsync(ffprobe.path, ["-v", "error", "-count_frames", "-show_entries",
    "stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_frames,sample_rate,channels",
    "-show_entries", "format=duration", "-of", "json", output]);
  const metadata = JSON.parse(stdout);
  const video = metadata.streams.find((stream) => stream.codec_type === "video");
  const audio = metadata.streams.find((stream) => stream.codec_type === "audio");
  if (!video || video.codec_name !== "h264" || video.width !== profile.width || video.height !== profile.height
      || video.r_frame_rate !== `${profile.fps}/1` || Number(video.nb_read_frames) !== frames) throw new Error(`Video verification failed: ${stdout}`);
  if (!audio || audio.codec_name !== "aac" || audio.sample_rate !== "48000" || audio.channels !== 2) throw new Error(`Audio verification failed: ${stdout}`);
  if (Math.abs(Number(metadata.format.duration) - duration) > 0.1) throw new Error(`Expected a 5-minute export, got ${metadata.format.duration}s`);
  console.log(`Verified 5:00 H.264 ${profile.width}x${profile.height} @ ${profile.fps} fps + narrated 48 kHz AAC.`);
  console.log(`Wrote ${output}`);
} finally {
  if (!ffmpegProcess.stdin.destroyed) ffmpegProcess.stdin.destroy();
  await browser.close();
}
