import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('episodes/EP001-bridge-from-scratch');
const outDir = path.join(root, 'export');
await mkdir(outDir, { recursive: true });
const publicDir = path.resolve('public');
const videoName = process.env.VIDEO || 'EP001-video.mp4';
const video = path.isAbsolute(videoName) ? videoName : path.resolve(videoName);
const outFile = path.join(outDir, process.env.OUT || 'EP001-final.mp4');

const src = await readFile(path.join(root, '_build/narration.js'), 'utf8');
const narration = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
const parts = narration.scenes.flatMap(s => s.parts).filter(p => p.kind === 'speech');
const duration = narration.total;

const args = ['-y', '-hide_banner', '-loglevel', 'warning', '-i', video];
const filters = [];
parts.forEach((p, i) => {
  args.push('-i', path.join(publicDir, p.file));
  const ms = Math.max(0, Math.round(p.start * 1000));
  filters.push(`[${i + 1}:a]aresample=48000,adelay=${ms}|${ms}[a${i}]`);
});
const mixIn = parts.map((_, i) => `[a${i}]`).join('');
filters.push(`${mixIn}amix=inputs=${parts.length}:normalize=0:duration=longest[aout]`);
args.push(
  '-filter_complex', filters.join(';'),
  '-map', '0:v:0', '-map', '[aout]',
  '-t', String(duration),
  '-c:v', 'copy',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
  '-movflags', '+faststart',
  outFile,
);

const ff = spawn('ffmpeg', args, { stdio: 'inherit' });
ff.on('close', code => {
  if (code !== 0) process.exit(code || 1);
  console.log('wrote', outFile);
});
