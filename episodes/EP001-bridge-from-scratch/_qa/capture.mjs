import { spawn } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('episodes/EP001-bridge-from-scratch/_qa');
const shots = path.join(root, 'shots');
const profile = path.join(root, 'chromium-profile');
await mkdir(shots, { recursive: true });
await mkdir(profile, { recursive: true });

const times = process.argv.slice(2).map(Number).filter(Number.isFinite);
if (!times.length) throw new Error('usage: node capture.mjs <seconds...>');

const port = 9333;
const chrome = spawn('/usr/bin/chromium', [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
  `--remote-debugging-port=${port}`, '--remote-allow-origins=*',
  `--user-data-dir=${profile}`, '--window-size=1920,1080', 'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
let nextId = 1;
const pending = new Map();
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

try {
  let target;
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      const list = await res.json();
      target = list.find(x => x.type === 'page');
      if (target) break;
    } catch {}
    await sleep(150);
  }
  if (!target) throw new Error('chromium devtools did not start');

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
    }
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  const url = `http://localhost:${process.env.QA_PORT || 3000}/episodes/EP001-bridge-from-scratch/index.html?v=${Date.now()}`;
  await send('Page.navigate', { url });
  for (let i = 0; i < 120; i++) {
    await sleep(200);
    const r = await send('Runtime.evaluate', { expression: '!!(window.__film && window.__film.renderAt && window.__film.durationSeconds)', returnByValue: true });
    if (r.result.value) break;
  }

  for (const t of times) {
    await send('Runtime.evaluate', { expression: `window.__film.renderAt(${t}); true`, returnByValue: true });
    await sleep(120);
    if (process.env.QA_EVAL) {
      const ev = await send('Runtime.evaluate', { expression: process.env.QA_EVAL, returnByValue: true });
      console.log('eval', t, JSON.stringify(ev.result.value));
    }
    const r = await send('Runtime.evaluate', {
      expression: `(() => { const c = document.querySelector('canvas'); return c ? c.toDataURL('image/png') : ''; })()`,
      returnByValue: true,
    });
    const data = String(r.result.value || '').replace(/^data:image\/png;base64,/, '');
    if (!data) throw new Error(`no canvas at ${t}`);
    const label = String(t).replace('.', '_');
    await writeFile(path.join(shots, `t-${label}.png`), Buffer.from(data, 'base64'));
    const page = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    await writeFile(path.join(shots, `page-${label}.png`), Buffer.from(page.data, 'base64'));
    console.log(`saved ${path.join(shots, `t-${label}.png`)} + page-${label}.png`);
  }
  const health = await send('Runtime.evaluate', {
    expression: `JSON.stringify({ ready: window.__film.narrationReady, failed: window.__film.narrationFailed, dur: window.__film.durationSeconds })`,
    returnByValue: true,
  });
  console.log('health', health.result.value);

  if (process.env.QA_AUDIO === '1') {
    await send('Runtime.evaluate', {
      expression: `window.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); true`,
      returnByValue: true,
    });
    for (let i = 0; i < 90; i++) {
      await sleep(1000);
      const r = await send('Runtime.evaluate', {
        expression: `JSON.stringify({ ready: window.__film.narrationReady, parts: window.__film.narrationParts, failed: window.__film.narrationFailed })`,
        returnByValue: true,
      });
      const st = JSON.parse(r.result.value);
      if (i % 5 === 4 || st.ready === st.parts || st.failed > 0) console.log('audio', r.result.value);
      if (st.ready === st.parts || st.failed > 0) break;
    }
  }
} finally {
  try { ws?.close(); } catch {}
  chrome.kill('SIGKILL');
  await new Promise(r => setTimeout(r, 300));
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
