/* ---------------- Player UI ---------------- */
const cvs = document.getElementById("film");
const ctx = cvs.getContext("2d");
const $ = id => document.getElementById(id);
const bar = $('bar'), playBtn = $('play'), soundBtn = $('sound'), clockEl = $('clock');
const chapterBtn = $('chapter'), speedBtn = $('speed'), restartBtn = $('restart');
const chaptersPop = $('chapters'), speedsPop = $('speeds'), voicesPop = $('voices');
const reader = $('reader'), noticeEl = $('notice'), saveBtn = $('save');

const icons = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
  volume: 'M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9v6h4l5 4V5L7 9ZM16 9l6 6m0-6-6 6',
  full: 'M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3'
};
function svgIcon(name, size = 22) {
  const filled = name === 'play' || name === 'pause';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${filled ? 'currentColor' : 'none'}" stroke="${filled ? 'none' : 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', svgIcon(el.dataset.icon)));
soundBtn.innerHTML = svgIcon('volume');
playBtn.innerHTML = svgIcon('play');

// segmented scrub bar + chapters popup
const ticks = scenes.map((sc, i) => {
  const segEl = document.createElement('i'); segEl.innerHTML = '<b></b>'; segEl.style.flex = String(sc.end - sc.start); bar.appendChild(segEl);
  const b = document.createElement('button');
  b.innerHTML = `<span>${sc.tag} — ${sc.title}</span><small>${fmt(sc.start)}</small>`;
  b.onclick = () => { seek(sc.start + 0.4); closePopups(); run(true); };
  chaptersPop.appendChild(b);
  return segEl.querySelector('b');
});
const chapterButtons = [...chaptersPop.children];
bar.setAttribute('aria-valuemax', String(TOTAL));

for (const sp of [0.5, 0.75, 1, 1.25, 1.5, 2]) {
  const b = document.createElement('button'); b.textContent = sp + '×';
  b.onclick = () => { speed = sp; speedBtn.textContent = sp + '×'; anchor = position; started = performance.now(); closePopups(); syncNarration(); };
  $('speeds').appendChild(b);
}

function closePopups() { document.querySelectorAll('.popup').forEach(p => p.hidden = true); }
for (const [btn, pop] of [[chapterBtn, chaptersPop], [speedBtn, speedsPop], [$('narrator'), voicesPop]]) {
  btn.onclick = e => {
    e.stopPropagation();
    const wasOpen = !pop.hidden; closePopups();
    pop.hidden = wasOpen;
    if (!pop.hidden && pop === chaptersPop) chapterButtons[lastChapter]?.scrollIntoView({ block: 'nearest' });
  };
}
document.addEventListener('click', e => { if (!e.target.closest('.popup,#chapter,#speed,#narrator')) closePopups(); });

let noticeTimer;
function message(text, keep = false) {
  clearTimeout(noticeTimer); noticeEl.hidden = false; noticeEl.textContent = text;
  if (!keep) noticeTimer = setTimeout(() => noticeEl.hidden = true, 4600);
}

/* ---------------- Narration: 125 separate synced part files ---------------- */
const ALL_PARTS = EP001_NARRATION.scenes.flatMap(sc => sc.parts);
const SPEECH_PARTS = ALL_PARTS.filter(p => p.kind === 'speech');
let voiceTrack = null, voiceSource = null, hasWarnedVoice = false;
const partBuffers = new Map(), partLoadPromises = new Map(), failedParts = new Set();
let partsReady = 0, preloadPromise = null;
let partSources = [], partScheduled = new Set(), partRunToken = 0, activeSchedule = 0;

function partUrl(id) {
  if (location.protocol === 'file:') {
    const base = location.pathname.includes('/public/') ? '../../audio/EP001-native/parts/' : '../../public/audio/EP001-native/parts/';
    return base + id + '.wav';
  }
  return '/audio/EP001-native/parts/' + id + '.wav';
}

function updateVoices() {
  const prev = reader.value || 'parts';
  reader.innerHTML = '';
  reader.add(new Option(`التعليق الصوتي الكامل · ${ar(SPEECH_PARTS.length)} مقطعاً`, 'parts'));
  if (voiceTrack) reader.add(new Option('تسجيل مستورد · ' + fmt(voiceTrack.duration), 'file'));
  reader.add(new Option('بدون تعليق صوتي', 'off'));
  reader.value = [...reader.options].some(o => o.value === prev) ? prev : 'parts';
  $('narrator').classList.toggle('off', reader.value === 'off');
  updateVoiceInfo();
}
function updateVoiceInfo() {
  const el = $('voiceinfo'); if (!el) return;
  if (reader.value === 'parts') {
    el.textContent = failedParts.size
      ? `تعذّر تحميل ${ar(failedParts.size)} مقطعاً صوتياً من أصل ${ar(SPEECH_PARTS.length)}.`
      : partsReady < SPEECH_PARTS.length
        ? `جارٍ تجهيز التعليق الصوتي · ${ar(partsReady)} / ${ar(SPEECH_PARTS.length)} مقطعاً`
        : `التعليق الصوتي متزامن مع الرسوم · ${ar(SPEECH_PARTS.length)} مقطعاً · ${fmt(TOTAL)}`;
  } else if (reader.value === 'file') {
    el.textContent = 'سيُدمج التسجيل المستورد في الفيديو بدءاً من الثانية صفر.';
  } else {
    el.textContent = 'التعليق الصوتي متوقف حالياً.';
  }
}
updateVoices();
reader.onchange = () => {
  $('narrator').classList.toggle('off', reader.value === 'off');
  updateVoiceInfo(); hasWarnedVoice = false;
  stopVoiceSource(); stopPartSources();
  if (playing) syncNarration();
};
function stopSpeech() { /* narration is bundled audio, not speechSynthesis */ }
function stopVoiceSource() {
  if (!voiceSource) return;
  try { voiceSource.onended = null; voiceSource.stop(); } catch {}
  try { voiceSource.disconnect(); } catch {}
  voiceSource = null;
}
function stopPartSources() {
  partRunToken++; activeSchedule = 0;
  for (const src of partSources) {
    try { src.onended = null; src.stop(); } catch {}
    try { src.disconnect(); } catch {}
  }
  partSources = []; partScheduled = new Set();
}
function loadPartBuffer(part) {
  if (partBuffers.has(part.id)) return Promise.resolve(partBuffers.get(part.id));
  if (partLoadPromises.has(part.id)) return partLoadPromises.get(part.id);
  const pr = (async () => {
    if (!ac) throw new Error('audio context unavailable');
    const res = await fetch(partUrl(part.id), { cache: 'force-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = await ac.decodeAudioData(await res.arrayBuffer());
    if (!partBuffers.has(part.id)) { partBuffers.set(part.id, buf); partsReady++; }
    failedParts.delete(part.id);
    if (activeSchedule && activeSchedule === partRunToken && playing && !muted && reader.value === 'parts') scheduleReadyParts(activeSchedule);
    updateVoiceInfo();
    return buf;
  })().catch(err => {
    failedParts.add(part.id);
    partLoadPromises.delete(part.id);
    updateVoiceInfo();
    throw err;
  });
  partLoadPromises.set(part.id, pr);
  return pr;
}
function preloadAllParts() {
  if (!ac) return Promise.resolve();
  if (preloadPromise) return preloadPromise;
  preloadPromise = (async () => {
    const queue = SPEECH_PARTS.slice();
    const worker = async () => {
      while (queue.length) {
        const part = queue.shift();
        try { await loadPartBuffer(part); } catch { /* reported in voiceinfo */ }
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    updateVoiceInfo();
    if (failedParts.size) preloadPromise = null;
  })();
  return preloadPromise;
}
function scheduleReadyParts(token) {
  if (token !== activeSchedule || !playing || muted || reader.value !== 'parts' || !ac) return;
  const livePos = clamp(anchor + Math.max(0, performance.now() - started) * speed / 1000, 0, TOTAL);
  const nowAudio = ac.currentTime + 0.03;
  for (const part of SPEECH_PARTS) {
    if (partScheduled.has(part.id)) continue;
    const buf = partBuffers.get(part.id); if (!buf) continue;
    if (part.start + part.dur <= livePos + 0.02) continue;
    let when, offset = 0;
    if (livePos < part.start) {
      when = nowAudio + (part.start - livePos) / speed;
    } else {
      offset = livePos - part.start;
      if (offset >= part.dur - 0.02) continue;
      when = nowAudio;
    }
    try {
      const src = ac.createBufferSource();
      src.buffer = buf; src.playbackRate.value = speed;
      src.connect(ac.destination); if (dest) src.connect(dest);
      src.onended = () => {
        const i = partSources.indexOf(src); if (i >= 0) partSources.splice(i, 1);
        try { src.disconnect(); } catch {}
      };
      src.start(Math.max(nowAudio, when), offset);
      partSources.push(src); partScheduled.add(part.id);
    } catch { /* ignore individual clip scheduling errors */ }
  }
}
function syncNarration() {
  stopVoiceSource(); stopPartSources(); stopSpeech();
  if (!playing || muted || !ac) return;
  if (reader.value === 'file' && voiceTrack) {
    if (position >= voiceTrack.duration - 0.02) return;
    try {
      const src = ac.createBufferSource(); src.buffer = voiceTrack; src.playbackRate.value = speed;
      src.connect(ac.destination); if (dest) src.connect(dest);
      src.start(0, Math.min(position, Math.max(0, voiceTrack.duration - 0.02)));
      voiceSource = src;
    } catch { /* ignore */ }
  } else if (reader.value === 'parts') {
    const token = ++partRunToken;
    activeSchedule = token;
    scheduleReadyParts(token);
  }
}
function speakCurrent(t) { /* captions update in engine; narration is scheduled by Web Audio */ }
$('loadVoice').onclick = () => $('track').click();
$('track').onchange = async e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  run(false); initAudio();
  if (!ac) { message('تعذّر تهيئة الصوت في هذا المتصفح.'); e.target.value = ''; return; }
  try {
    voiceTrack = await ac.decodeAudioData(await f.arrayBuffer());
    updateVoices(); reader.value = 'file'; reader.onchange();
    message(Math.abs(voiceTrack.duration - TOTAL) > 1.5
      ? 'مدة التسجيل مختلفة عن الفيلم. سيبدأ من الصفر ويُقصّ أو ينتهي قبل النهاية.'
      : 'التسجيل جاهز للمعاينة والتصدير.');
  } catch { message('تعذّر قراءة الملف الصوتي. جرّب WAV أو MP3.'); }
  e.target.value = '';
};
function saveText(text, ext) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }));
  a.download = 'EP001-ar.' + ext; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$('srt').onclick = () => {
  const stamp = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.floor(s % 60), ms = Math.round((s - Math.floor(s)) * 1000); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms).padStart(3, '0')}`; };
  const cues = [];
  scenes.forEach(sc => sc.beats.forEach(b => { if (b.silent || b.text.startsWith('[')) return; cues.push(`${cues.length + 1}\n${stamp(b.start)} --> ${stamp(b.end)}\n${b.text}\n`); }));
  saveText(cues.join('\n'), 'srt');
};
$('script').onclick = () => saveText(scenes.map(sc => `${fmt(sc.start)} — ${sc.title}\n${sc.beats.filter(b => !b.silent && !b.text.startsWith('[')).map(b => b.text).join('\n')}`).join('\n\n'), 'txt');

/* ---------------- Ambient sound bed ---------------- */
let ac = null, bus = null, dest = null;
function initAudio() {
  if (!window.AudioContext) return;
  if (ac) { try { ac.resume(); } catch {} return; }
  try {
    ac = new AudioContext();
    try { const r = ac.resume(); if (r && r.catch) r.catch(() => {}); } catch {}
    bus = ac.createGain(); bus.gain.value = 0; bus.connect(ac.destination);
    dest = ac.createMediaStreamDestination(); bus.connect(dest);
    [130.81, 196, 261.63, 329.63].forEach((freq, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), d = ac.createGain();
      o.frequency.value = freq; g.gain.value = 0.018 / (1 + i * 0.35);
      lfo.frequency.value = 0.05 + i * 0.017; d.gain.value = g.gain.value * 0.85;
      lfo.connect(d).connect(g.gain); o.connect(g).connect(bus); lfo.start(); o.start();
    });
    preloadAllParts();
  } catch { ac = null; }
}
function sound() {
  if (bus && ac) bus.gain.setTargetAtTime(playing && !muted ? 0.5 : 0, ac.currentTime, 0.08);
  soundBtn.innerHTML = svgIcon(muted ? 'mute' : 'volume');
  soundBtn.classList.toggle('off', muted);
  if (!playing || muted) { stopVoiceSource(); stopPartSources(); }
  else syncNarration();
}
soundBtn.onclick = () => { muted = !muted; sound(); };

/* ---------------- Playback core ---------------- */
let position = 0, playing = false, speed = 1, muted = false;
let anchor = 0, started = 0, raf = 0, lastFrame = 0, lastChapter = -1;
let recording = false, recorder = null, recordChunks = [], outputCanvas = null, recordingCanceled = false, preparingExport = false;

function refreshCover(t) {
  document.body.classList.toggle('opening', !playing && !recording && t === 0 && !params.has('t') && !document.body.classList.contains('clean'));
}
function updateChrome(t) {
  refreshCover(t);
  const index = sceneAt(t), sc = scenes[index];
  const local = clamp(t - sc.start, 0, sc.end - sc.start - 1e-6);
  clockEl.innerHTML = fmt(t) + '<span>/ ' + fmt(TOTAL) + '</span>';
  bar.style.setProperty('--pos', (t / TOTAL * 100).toFixed(3) + '%');
  bar.setAttribute('aria-valuenow', String(Math.floor(t)));
  ticks.forEach((b, i) => { b.style.width = i < index ? '100%' : i === index ? (local / (sc.end - sc.start) * 100) + '%' : '0%'; });
  if (index !== lastChapter) {
    lastChapter = index;
    chapterButtons.forEach((b, i) => b.classList.toggle('current', i === index));
  }
}
function paint(t, alsoOutput = false) {
  renderAt(t, alsoOutput ? outputCanvas : null);
  updateChrome(t);
  speakCurrent(t);
}
function seek(t) {
  position = normT(t); anchor = position; started = performance.now();
  stopSpeech();
  if (playing) syncNarration();
  paint(position);
}
function updatePlayButton() {
  refreshCover(position);
  document.body.classList.toggle('playing', playing);
  playBtn.innerHTML = svgIcon(playing ? 'pause' : 'play');
  playBtn.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
}
function run(v) {
  playing = v;
  cancelAnimationFrame(raf);
  if (v) {
    if (position >= TOTAL - 0.02) position = 0;
    initAudio(); preloadAllParts();
    anchor = position; started = performance.now(); lastFrame = 0;
    stopSpeech();
    raf = requestAnimationFrame(tick);
  } else {
    stopSpeech();
  }
  updatePlayButton(); sound(); showUI();
}
function tick(ts) {
  if (!playing) return;
  if (ts - lastFrame >= 28) {
    lastFrame = ts;
    position = anchor + Math.max(0, ts - started) * speed / 1000;
    if (position >= TOTAL - 0.001) {
      position = TOTAL - 0.001;
      paint(position, recording);
      run(false);
      if (recording) finishRecording(false);
      return;
    }
    if (recording && speed !== 1) { // recording always runs at 1x
      anchor = position; started = ts;
    }
    paint(position, recording);
  }
  raf = requestAnimationFrame(tick);
}

playBtn.onclick = () => run(!playing);
restartBtn.onclick = () => { seek(0); if (!playing) run(true); };
cvs.addEventListener('click', () => {
  if (recording || document.querySelector('.popup:not([hidden])')) return;
  if (document.body.classList.contains('idle')) showUI(); else run(!playing);
});

let idleTimer = 0;
function showUI() {
  document.body.classList.remove('idle');
  clearTimeout(idleTimer);
  if (playing && !recording) idleTimer = setTimeout(() => { if (playing && !document.querySelector('.popup:not([hidden])')) document.body.classList.add('idle'); }, 3200);
}
window.addEventListener('pointermove', () => { if (playing && !recording) showUI(); });

/* keyboard */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePopups(); return; }
  if (recording) return;
  if (e.code === 'Space') { e.preventDefault(); run(!playing); }
  if (e.key === 'ArrowRight') { e.preventDefault(); seek(position + 4); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); seek(position - 4); }
  if (e.key === 'Home') { e.preventDefault(); seek(0); }
});

/* scrub bar */
const fromEvent = e => { const r = bar.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * TOTAL; };
let resumeAfterScrub = false;
bar.addEventListener('pointerdown', e => {
  if (recording) return;
  resumeAfterScrub = playing; run(false);
  bar.setPointerCapture(e.pointerId); seek(fromEvent(e));
});
bar.addEventListener('pointermove', e => {
  if (recording) return;
  const t = fromEvent(e);
  if (bar.hasPointerCapture(e.pointerId)) seek(t);
  const hint = $('hint');
  const idx = sceneAt(t);
  hint.hidden = false; hint.textContent = fmt(t) + ' · ' + scenes[idx].tag;
  hint.style.setProperty('--pos', clamp(t / TOTAL, 0.12, 0.88) * 100 + '%');
});
bar.addEventListener('pointerleave', () => $('hint').hidden = true);
bar.addEventListener('lostpointercapture', () => {
  $('hint').hidden = true;
  if (resumeAfterScrub && position < TOTAL - 0.05) { anchor = position; run(true); }
  resumeAfterScrub = false;
});

/* ---------------- In-browser export (MediaRecorder) ---------------- */
function chooseMime() {
  if (!window.MediaRecorder) return null;
  return ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) || null;
}
function finishRecording(cancel) {
  recordingCanceled = cancel; recording = false;
  document.body.classList.remove('recording');
  $('save').querySelector('span').textContent = 'تصدير الفيديو';
  if (recorder && recorder.state !== 'inactive') recorder.stop();
  run(false);
  if (cancel) message('تم إلغاء التصدير.');
}
async function startRecording() {
  const mime = chooseMime();
  if (!mime) { message('التصدير من المتصفح غير مدعوم هنا. جرّب Chrome أو Edge على الكمبيوتر.'); return; }
  if (preparingExport || recording) return;
  preparingExport = true;
  try {
    closePopups(); run(false); initAudio();
    if (reader.value === 'parts') {
      if (partsReady < SPEECH_PARTS.length) {
        message('جارٍ تجهيز التعليق الصوتي قبل التصدير...', true);
        await preloadAllParts();
      }
      if (partsReady < SPEECH_PARTS.length) {
        message(`تعذّر تحميل ${ar(SPEECH_PARTS.length - partsReady)} مقطعاً من التعليق الصوتي. أعد المحاولة قبل التصدير.`);
        return;
      }
    }
    outputCanvas = document.createElement('canvas'); outputCanvas.width = 1920; outputCanvas.height = 1080;
    const stream = outputCanvas.captureStream(30);
    if (dest && dest.stream.getAudioTracks().length) stream.addTrack(dest.stream.getAudioTracks()[0].clone());
    recordChunks = []; recordingCanceled = false;
    try {
      recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 9_000_000 });
    } catch {
      try { recorder = new MediaRecorder(stream, { mimeType: mime }); } catch { message('تعذّر بدء التصدير من المتصفح.'); return; }
    }
    recorder.ondataavailable = e => { if (e.data && e.data.size) recordChunks.push(e.data); };
    recorder.onstop = () => {
      stream.getTracks().forEach(tr => tr.stop());
      if (recordingCanceled) return;
      if (!recordChunks.length) { message('لم يُسجَّل أي إطار. جرّب مرة ثانية.'); return; }
      const blob = new Blob(recordChunks, { type: mime.split(';')[0] });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'EP001-How-to-Build-a-Bridge.' + (mime.includes('mp4') ? 'mp4' : 'webm');
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      message('انتهى التصدير. الفيديو محفوظ في التنزيلات — راجعه قبل النشر.');
    };
    recorder.onerror = () => { finishRecording(true); message('صار خطأ أثناء التسجيل. جرّب مرة ثانية.'); };
    speed = 1; speedBtn.textContent = '1×';
    recording = true;
    document.body.classList.add('recording');
    $('save').querySelector('span').textContent = 'إلغاء التصدير';
    position = 0; anchor = 0; started = performance.now();
    paint(0, true);
    recorder.start(1000);
    run(true);
    message(`جارٍ تصدير الفيديو بدقّة 1080p داخل المتصفح. أبقِ الصفحة مفتوحة حتى نهاية الفيلم (${ar(fmt(TOTAL))}).`, true);
  } finally {
    preparingExport = false;
  }
}
saveBtn.addEventListener('click', async () => {
  if (recording) { finishRecording(true); return; }
  if (preparingExport) return;
  if (reader.value === 'off') {
    const ok = confirm('التعليق الصوتي متوقف حالياً. هل تريد تصدير الفيديو مع الموسيقى فقط؟');
    if (!ok) return;
  }
  await startRecording();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && recording) { finishRecording(true); message('توقّف التصدير لأن الصفحة لم تعد نشطة.'); }
});
window.addEventListener('pagehide', () => { stopSpeech(); stopVoiceSource(); stopPartSources(); if (recording) finishRecording(true); });
$('full').onclick = async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { message('وضع ملء الشاشة غير متاح في هذا المتصفح.'); }
};

/* ---------------- Resize, init, test hooks ---------------- */
const params = new URLSearchParams(location.search);
if (params.get('chrome') === '0') document.body.classList.add('clean');

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  const q = Math.min(2, window.devicePixelRatio || 1, 1920 / Math.max(1, w));
  cvs.width = Math.max(2, Math.round(w * q));
  cvs.height = Math.max(2, Math.round(h * q));
  paint(position, false);
}
window.addEventListener('resize', resize);

window.__film = {
  durationSeconds: TOTAL,
  get time() { return position; },
  renderAt: t => { seek(t); },
  frame(t) { seek(t); },
  get narrationReady() { return partsReady; },
  get narrationParts() { return SPEECH_PARTS.length; },
  get narrationFailed() { return failedParts.size; }
};

// Warm the narration cache on the first user gesture so playback starts in sync.
const warmAudio = () => { initAudio(); preloadAllParts(); };
window.addEventListener('pointerdown', warmAudio, { once: true, capture: true });
window.addEventListener('keydown', warmAudio, { once: true, capture: true });

if (params.has('t')) position = normT(parseFloat(params.get('t')) || 0);
resize();
paint(position);
updatePlayButton();
sound();
$('cover').onclick = () => { if (!document.querySelector('.popup:not([hidden])')) run(true); };
document.fonts.ready.then(() => { if (!playing) paint(position); });
