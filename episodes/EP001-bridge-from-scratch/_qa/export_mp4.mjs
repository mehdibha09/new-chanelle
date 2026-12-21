import { spawn } from 'node:child_process';
import { mkdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('episodes/EP001-bridge-from-scratch');
const qa = path.join(root, '_qa');
const port = Number(process.env.PORT || 9333);
const profile = path.join(qa, `chromium-profile-${port}`);
const outDir = path.join(root, 'export');
await mkdir(outDir, { recursive: true });
await mkdir(profile, { recursive: true });

const fps = Number(process.env.FPS || 24);
const outFile = path.join(outDir, process.env.OUT || 'EP001-bridge-from-scratch.mp4');
const publicDir = path.resolve('public');

// ---- narration parts (absolute starts) ----
const narration = JSON.parse(await readFile(path.resolve('src/episodes/EP001-bridge-from-scratch/narration.json'), 'utf8'));
const parts = narration.scenes.flatMap(s => s.parts).filter(p => p.kind === 'speech');

const chrome = spawn('/usr/bin/chromium', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, '--remote-allow-origins=*',
  `--user-data-dir=${profile}`, '--window-size=1920,1080', 'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, nextId = 1;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = nextId++;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});

let ff = null;
try {
  let target;
  for (let i = 0; i < 100; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = list.find(x => x.type === 'page');
      if (target) break;
    } catch {}
    await sleep(150);
  }
  if (!target) throw new Error('chromium devtools did not start');

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `http://localhost:${process.env.QA_PORT || 4173}/episodes/EP001-bridge-from-scratch/index.html?chrome=0&v=${Date.now()}` });
  let duration = 0;
  for (let i = 0; i < 150; i++) {
    await sleep(200);
    const r = await send('Runtime.evaluate', { expression: '!!(window.__film && window.__film.renderAt) && window.__film.durationSeconds', returnByValue: true });
    if (r.result.value) { duration = r.result.value; break; }
  }
  if (!duration) throw new Error('film did not become ready');
  await send('Runtime.evaluate', { expression: `(() => {
    document.body.classList.add('clean');
    const st = document.createElement('style');
    st.textContent = 'header,footer,#cover,#start,#disclaimer,#notice,.popup,#save,.controls,.tools{display:none!important} body{background:#F4F3EF!important}';
    document.head.appendChild(st);
    return true;
  })()`, returnByValue: true });
  const fullFrames = Math.ceil(duration * fps);
  const startFrame = Number(process.env.START_FRAME || 0);
  const endFrame = Number(process.env.END_FRAME || fullFrames);
  const total = Math.max(0, endFrame - startFrame);
  const segmentDur = total / fps;
  console.log('duration', duration, 'segmentFrames', total, 'startFrame', startFrame, 'fps', fps, 'parts', parts.length);

  const withAudio = process.env.AUDIO !== '0';
  const audioArgs = [];
  const filters = [];
  if (withAudio) {
    parts.forEach((p, i) => {
      audioArgs.push('-i', path.join(publicDir, p.file));
      const ms = Math.max(0, Math.round(p.start * 1000));
      filters.push(`[${i + 1}:a]aresample=48000,adelay=${ms}|${ms}[a${i}]`);
    });
    const mixIn = parts.map((_, i) => `[a${i}]`).join('');
    filters.push(`${mixIn}amix=inputs=${parts.length}:normalize=0:duration=longest[aout]`);
  }

  const args = [
    '-y', '-hide_banner', '-loglevel', 'warning',
    '-f', 'image2pipe', '-framerate', String(fps), '-i', 'pipe:0',
    ...audioArgs,
    ...(withAudio ? ['-filter_complex', filters.join(';'), '-map', '0:v:0', '-map', '[aout]'] : ['-map', '0:v:0']),
    '-t', String(segmentDur),
    ...(process.env.GPU === '1'
      ? ['-c:v', 'h264_nvenc', '-preset', 'p4', '-tune', 'hq', '-rc', 'vbr', '-cq', '19', '-b:v', '0']
      : ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18']),
    '-pix_fmt', 'yuv420p', '-r', String(fps),
    ...(withAudio ? ['-c:a', 'aac', '-b:a', '192k', '-ar', '48000'] : []),
    '-movflags', '+faststart',
    outFile,
  ];
  ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const ffDone = new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exit ' + c))));

  const shotMode = process.env.SHOT !== '0';
  const frame = t => `new Promise(res=>{window.__film.renderAt(${t});requestAnimationFrame(()=>requestAnimationFrame(()=>{const cv=document.querySelector('canvas');res(cv?cv.toDataURL('image/jpeg',0.92):'');}));})`;
  const started = Date.now();
  for (let i = 0; i < total; i++) {
    let buf;
    if (shotMode) {
      await send('Runtime.evaluate', { expression: `window.__film.renderAt(${(startFrame + i) / fps}); true`, returnByValue: true });
      await sleep(15);
      const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, captureBeyondViewport: false });
      buf = Buffer.from(shot.data, 'base64');
    } else {
      const r = await send('Runtime.evaluate', { expression: frame(i / fps), awaitPromise: true, returnByValue: true });
      const data = String(r.result.value || '').replace(/^data:image\/jpeg;base64,/, '');
      if (!data) throw new Error('no canvas frame ' + i);
      buf = Buffer.from(data, 'base64');
    }
    if (!ff.stdin.write(buf)) await new Promise(res => ff.stdin.once('drain', res));
    if (i % 240 === 0 || i === total - 1) {
      const el = (Date.now() - started) / 1000;
      const eta = el / (i + 1) * (total - i - 1);
      console.log(`frame ${i + 1}/${total}  ${(100 * (i + 1) / total).toFixed(1)}%  eta ${Math.round(eta)}s`);
    }
  }
  ff.stdin.end();
  await ffDone;
  console.log('wrote', outFile);
} finally {
  try { ws?.close(); } catch {}
  if (ff && !ff.killed) { try { ff.stdin.end(); ff.kill('SIGKILL'); } catch {} }
  chrome.kill('SIGKILL');
  await new Promise(r => setTimeout(r, 300));
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
