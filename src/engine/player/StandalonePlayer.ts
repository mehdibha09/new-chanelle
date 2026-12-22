import { ar, clamp, fmt } from "../canvas/math.ts";
import { buildSrtBlob, captionStateAt } from "../captions.ts";
import { resolvePartUrl } from "../narration.ts";
import { createRenderer } from "../renderer.ts";
import { beatAt, createTimeline, sceneIndexAt } from "../timeline.ts";
import type { EpisodeDefinition, NarrationPart } from "../types.ts";

const ICONS = {
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  play: "M8 5v14l11-7z",
  pause: "M7 5h4v14H7zM13 5h4v14h-4z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",
  volume: "M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14",
  mute: "M3 9v6h4l5 4V5L7 9ZM16 9l6 6m0-6-6 6",
  full: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3",
} as const;

type IconName = keyof typeof ICONS;

function svgIcon(name: IconName, size = 22) {
  const filled = name === "play" || name === "pause";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${
    filled ? "currentColor" : "none"
  }" stroke="${
    filled ? "none" : "currentColor"
  }" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${
    ICONS[name]
  }"/></svg>`;
}

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
}

interface FilmTestApi {
  durationSeconds: number;
  readonly time: number;
  renderAt(t: number): void;
  frame(t: number): void;
  readonly narrationReady: number;
  readonly narrationParts: number;
  readonly narrationFailed: number;
}

declare global {
  interface Window {
    __film: FilmTestApi;
  }
}

export function startStandaloneFilm(episode: EpisodeDefinition) {
  const cvs = byId<HTMLCanvasElement>("film");

  const bar = byId<HTMLDivElement>("bar");
  const playBtn = byId<HTMLButtonElement>("play");
  const soundBtn = byId<HTMLButtonElement>("sound");
  const clockEl = byId<HTMLDivElement>("clock");
  const chapterBtn = byId<HTMLButtonElement>("chapter");
  const speedBtn = byId<HTMLButtonElement>("speed");
  const restartBtn = byId<HTMLButtonElement>("restart");
  const chaptersPop = byId<HTMLDivElement>("chapters");
  const speedsPop = byId<HTMLDivElement>("speeds");
  const voicesPop = byId<HTMLDivElement>("voices");
  const reader = byId<HTMLSelectElement>("reader");
  const noticeEl = byId<HTMLDivElement>("notice");
  const saveBtn = byId<HTMLButtonElement>("save");
  const capTag = byId<HTMLSpanElement>("cap-tag");
  const capTitle = byId<HTMLHeadingElement>("cap-title");
  const capSub = byId<HTMLParagraphElement>("cap-sub");
  const captionEl = byId<HTMLDivElement>("caption");

  const narration = episode.narration;
  const sceneList = narration.scenes;
  const TOTAL = narration.total;
  const renderer = createRenderer(episode);
  const soundtrack = episode.soundtrack ? episode.soundtrack() : null;
  let soundtrackOn = false;
  function soundtrackState(t: number) {
    const idx = sceneAt(t);
    const sc = sceneList[idx];
    const info = beatAt(narration, t);
    return {
      playing,
      mute: muted,
      vi: sc.vi ?? idx,
      b: info.idx + Math.min(1, (t - info.beat.start) / Math.max(0.001, info.beat.end - info.beat.start)),
      p: clamp((t - sc.start) / Math.max(0.001, sc.end - sc.start), 0, 1),
    };
  }
  function updateSoundtrack(t: number) {
    if (!soundtrack) return;
    if (!soundtrackOn) {
      if (!playing && !recording) return;
      soundtrack.ensure(ac ?? undefined);
      soundtrackOn = true;
    }
    soundtrack.update(t, soundtrackState(t));
  }
  const normT = (t: number) => clamp(t, 0, TOTAL - 0.001);
  const sceneAt = (t: number) => sceneIndexAt(narration, t);

  document.querySelectorAll<HTMLElement>("[data-icon]").forEach((el) => {
    el.insertAdjacentHTML(
      "afterbegin",
      svgIcon(el.dataset.icon as IconName),
    );
  });
  soundBtn.innerHTML = svgIcon("volume");
  playBtn.innerHTML = svgIcon("play");

  // segmented scrub bar + chapters popup
  const ticks = sceneList.map((sc) => {
    const segEl = document.createElement("i");
    segEl.innerHTML = "<b></b>";
    segEl.style.flex = String(sc.end - sc.start);
    bar.appendChild(segEl);
    const b = document.createElement("button");
    b.innerHTML = `<span>${sc.tag} — ${sc.title}</span><small>${fmt(
      sc.start,
    )}</small>`;
    b.onclick = () => {
      seek(sc.start + 0.4);
      closePopups();
      run(true);
    };
    chaptersPop.appendChild(b);
    return segEl.querySelector("b") as HTMLElement;
  });
  const chapterButtons = Array.from(chaptersPop.children) as HTMLElement[];
  bar.setAttribute("aria-valuemax", String(TOTAL));

  for (const sp of [0.5, 0.75, 1, 1.25, 1.5, 2]) {
    const b = document.createElement("button");
    b.textContent = sp + "×";
    b.onclick = () => {
      speed = sp;
      speedBtn.textContent = sp + "×";
      anchor = position;
      started = performance.now();
      closePopups();
      syncNarration();
    };
    speedsPop.appendChild(b);
  }

  function closePopups() {
    document.querySelectorAll<HTMLElement>(".popup").forEach((p) => {
      p.hidden = true;
    });
  }
  for (const [btn, pop] of [
    [chapterBtn, chaptersPop],
    [speedBtn, speedsPop],
    [byId<HTMLButtonElement>("narrator"), voicesPop],
  ] as const) {
    btn.onclick = (e) => {
      e.stopPropagation();
      const wasOpen = !pop.hidden;
      closePopups();
      pop.hidden = wasOpen;
      if (!pop.hidden && pop === chaptersPop) {
        chapterButtons[lastChapter]?.scrollIntoView({ block: "nearest" });
      }
    };
  }
  document.addEventListener("click", (e) => {
    if (!(e.target as Element).closest(".popup,#chapter,#speed,#narrator")) {
      closePopups();
    }
  });

  let noticeTimer = 0;
  function message(text: string, keep = false) {
    clearTimeout(noticeTimer);
    noticeEl.hidden = false;
    noticeEl.textContent = text;
    if (!keep) {
      noticeTimer = window.setTimeout(() => {
        noticeEl.hidden = true;
      }, 4600);
    }
  }

  /* ---------------- Narration: separate synced part files ---------------- */
  const ALL_PARTS = sceneList.flatMap((sc) => sc.parts);
  const SPEECH_PARTS = ALL_PARTS.filter((p) => p.kind === "speech");
  const hasParts = SPEECH_PARTS.length > 0;
  let voiceTrack: AudioBuffer | null = null;
  let voiceSource: AudioBufferSourceNode | null = null;
  const partBuffers = new Map<string, AudioBuffer>();
  const partLoadPromises = new Map<string, Promise<AudioBuffer>>();
  const failedParts = new Set<string>();
  let partsReady = 0;
  let preloadPromise: Promise<void> | null = null;
  let partSources: AudioBufferSourceNode[] = [];
  let partScheduled = new Set<string>();
  let partRunToken = 0;
  let activeSchedule = 0;

  const partUrl = (id: string) => resolvePartUrl(id, episode.audio.dir);

  function updateVoices() {
    const prev = reader.value || (hasParts ? "parts" : "off");
    reader.innerHTML = "";
    if (hasParts) {
      reader.add(
        new Option(
          `التعليق الصوتي الكامل · ${ar(SPEECH_PARTS.length)} مقطعاً`,
          "parts",
        ),
      );
    }
    if (voiceTrack) {
      reader.add(new Option("تسجيل مستورد · " + fmt(voiceTrack.duration), "file"));
    }
    reader.add(new Option("بدون تعليق صوتي", "off"));
    reader.value = Array.from(reader.options).some((o) => o.value === prev)
      ? prev
      : hasParts
        ? "parts"
        : "off";
    byId<HTMLButtonElement>("narrator").classList.toggle(
      "off",
      reader.value === "off",
    );
    updateVoiceInfo();
  }
  function updateVoiceInfo() {
    const el = document.getElementById("voiceinfo");
    if (!el) return;
    if (reader.value === "parts") {
      el.textContent = failedParts.size
        ? `تعذّر تحميل ${ar(failedParts.size)} مقطعاً صوتياً من أصل ${ar(
            SPEECH_PARTS.length,
          )}.`
        : partsReady < SPEECH_PARTS.length
          ? `جارٍ تجهيز التعليق الصوتي · ${ar(partsReady)} / ${ar(
              SPEECH_PARTS.length,
            )} مقطعاً`
          : `التعليق الصوتي متزامن مع الرسوم · ${ar(
              SPEECH_PARTS.length,
            )} مقطعاً · ${fmt(TOTAL)}`;
    } else if (reader.value === "file") {
      el.textContent = "سيُدمج التسجيل المستورد في الفيديو بدءاً من الثانية صفر.";
    } else {
      el.textContent = "التعليق الصوتي متوقف حالياً.";
    }
  }
  updateVoices();
  reader.onchange = () => {
    byId<HTMLButtonElement>("narrator").classList.toggle(
      "off",
      reader.value === "off",
    );
    updateVoiceInfo();
    stopVoiceSource();
    stopPartSources();
    if (playing) syncNarration();
  };
  function stopSpeech() {
    /* narration is bundled audio, not speechSynthesis */
  }
  function stopVoiceSource() {
    if (!voiceSource) return;
    try {
      voiceSource.onended = null;
      voiceSource.stop();
    } catch {}
    try {
      voiceSource.disconnect();
    } catch {}
    voiceSource = null;
  }
  function stopPartSources() {
    partRunToken++;
    activeSchedule = 0;
    for (const src of partSources) {
      try {
        src.onended = null;
        src.stop();
      } catch {}
      try {
        src.disconnect();
      } catch {}
    }
    partSources = [];
    partScheduled = new Set();
  }
  function loadPartBuffer(part: NarrationPart): Promise<AudioBuffer> {
    const cached = partBuffers.get(part.id);
    if (cached) return Promise.resolve(cached);
    const loading = partLoadPromises.get(part.id);
    if (loading) return loading;
    const pr = (async () => {
      if (!ac) throw new Error("audio context unavailable");
      const res = await fetch(partUrl(part.id), { cache: "force-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const buf = await ac.decodeAudioData(await res.arrayBuffer());
      if (!partBuffers.has(part.id)) {
        partBuffers.set(part.id, buf);
        partsReady++;
      }
      failedParts.delete(part.id);
      if (
        activeSchedule &&
        activeSchedule === partRunToken &&
        playing &&
        !muted &&
        reader.value === "parts"
      ) {
        scheduleReadyParts(activeSchedule);
      }
      updateVoiceInfo();
      return buf;
    })().catch((err: unknown) => {
      failedParts.add(part.id);
      partLoadPromises.delete(part.id);
      updateVoiceInfo();
      throw err;
    });
    partLoadPromises.set(part.id, pr);
    return pr;
  }
  function preloadAllParts(): Promise<void> {
    if (!ac) return Promise.resolve();
    if (preloadPromise) return preloadPromise;
    preloadPromise = (async () => {
      const queue = SPEECH_PARTS.slice();
      const worker = async () => {
        while (queue.length) {
          const part = queue.shift();
          if (!part) break;
          try {
            await loadPartBuffer(part);
          } catch {
            /* reported in voiceinfo */
          }
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
      updateVoiceInfo();
      if (failedParts.size) preloadPromise = null;
    })();
    return preloadPromise;
  }
  function scheduleReadyParts(token: number) {
    if (
      token !== activeSchedule ||
      !playing ||
      muted ||
      reader.value !== "parts" ||
      !ac
    ) {
      return;
    }
    const livePos = clamp(
      anchor + (Math.max(0, performance.now() - started) * speed) / 1000,
      0,
      TOTAL,
    );
    const nowAudio = ac.currentTime + 0.03;
    for (const part of SPEECH_PARTS) {
      if (partScheduled.has(part.id)) continue;
      const buf = partBuffers.get(part.id);
      if (!buf) continue;
      if (part.start + part.dur <= livePos + 0.02) continue;
      let when: number;
      let offset = 0;
      if (livePos < part.start) {
        when = nowAudio + (part.start - livePos) / speed;
      } else {
        offset = livePos - part.start;
        if (offset >= part.dur - 0.02) continue;
        when = nowAudio;
      }
      try {
        const src = ac.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = speed;
        src.connect(ac.destination);
        if (dest) src.connect(dest);
        src.onended = () => {
          const i = partSources.indexOf(src);
          if (i >= 0) partSources.splice(i, 1);
          try {
            src.disconnect();
          } catch {}
        };
        src.start(Math.max(nowAudio, when), offset);
        partSources.push(src);
        partScheduled.add(part.id);
      } catch {
        /* ignore individual clip scheduling errors */
      }
    }
  }
  function syncNarration() {
    stopVoiceSource();
    stopPartSources();
    stopSpeech();
    if (!playing || muted || !ac) return;
    if (reader.value === "file" && voiceTrack) {
      if (position >= voiceTrack.duration - 0.02) return;
      try {
        const src = ac.createBufferSource();
        src.buffer = voiceTrack;
        src.playbackRate.value = speed;
        src.connect(ac.destination);
        if (dest) src.connect(dest);
        src.start(
          0,
          Math.min(position, Math.max(0, voiceTrack.duration - 0.02)),
        );
        voiceSource = src;
      } catch {
        /* ignore */
      }
    } else if (reader.value === "parts") {
      const token = ++partRunToken;
      activeSchedule = token;
      scheduleReadyParts(token);
    }
  }
  function speakCurrent(_t: number) {
    /* captions update in engine; narration is scheduled by Web Audio */
  }
  byId<HTMLButtonElement>("loadVoice").onclick = () =>
    byId<HTMLInputElement>("track").click();
  byId<HTMLInputElement>("track").onchange = async (e) => {
    const input = e.target as HTMLInputElement;
    const f = input.files && input.files[0];
    if (!f) return;
    run(false);
    initAudio();
    if (!ac) {
      message("تعذّر تهيئة الصوت في هذا المتصفح.");
      input.value = "";
      return;
    }
    try {
      voiceTrack = await ac.decodeAudioData(await f.arrayBuffer());
      updateVoices();
      reader.value = "file";
      reader.onchange?.(new Event("change"));
      message(
        Math.abs(voiceTrack.duration - TOTAL) > 1.5
          ? "مدة التسجيل مختلفة عن الفيلم. سيبدأ من الصفر ويُقصّ أو ينتهي قبل النهاية."
          : "التسجيل جاهز للمعاينة والتصدير.",
      );
    } catch {
      message("تعذّر قراءة الملف الصوتي. جرّب WAV أو MP3.");
    }
    input.value = "";
  };
  function saveText(text: string, name: string) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\uFEFF", text], { type: "text/plain;charset=utf-8" }),
    );
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  byId<HTMLButtonElement>("srt").onclick = () => {
    const a = document.createElement("a");
    const blob = buildSrtBlob(createTimeline(narration));
    a.href = URL.createObjectURL(blob);
    a.download = episode.studio.srtName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  byId<HTMLButtonElement>("script").onclick = () =>
    saveText(
      sceneList
        .map(
          (sc) =>
            `${fmt(sc.start)} — ${sc.title}\n${sc.beats
              .filter((b) => !b.silent && !b.text.startsWith("["))
              .map((b) => b.text)
              .join("\n")}`,
        )
        .join("\n\n"),
      `${episode.id}-ar.txt`,
    );

  /* ---------------- Ambient sound bed ---------------- */
  let ac: AudioContext | null = null;
  let bus: GainNode | null = null;
  let dest: MediaStreamAudioDestinationNode | null = null;
  function initAudio() {
    if (!window.AudioContext) return;
    if (ac) {
      try {
        void ac.resume();
      } catch {}
      return;
    }
    try {
      ac = new AudioContext();
      try {
        const r = ac.resume();
        if (r && r.catch) r.catch(() => {});
      } catch {}
      bus = ac.createGain();
      bus.gain.value = 0;
      bus.connect(ac.destination);
      dest = ac.createMediaStreamDestination();
      bus.connect(dest);
      if (!soundtrack)
        [130.81, 196, 261.63, 329.63].forEach((freq, i) => {
        const o = ac!.createOscillator();
        const g = ac!.createGain();
        const lfo = ac!.createOscillator();
        const d = ac!.createGain();
        o.frequency.value = freq;
        g.gain.value = 0.018 / (1 + i * 0.35);
        lfo.frequency.value = 0.05 + i * 0.017;
        d.gain.value = g.gain.value * 0.85;
        lfo.connect(d).connect(g.gain);
        o.connect(g).connect(bus!);
        lfo.start();
        o.start();
      });
      if (soundtrack) {
        soundtrack.ensure(ac);
        soundtrackOn = true;
      }
      void preloadAllParts();
    } catch {
      ac = null;
    }
  }
  function sound() {
    if (bus && ac) {
      bus.gain.setTargetAtTime(playing && !muted ? 0.5 : 0, ac.currentTime, 0.08);
    }
    soundBtn.innerHTML = svgIcon(muted ? "mute" : "volume");
    soundBtn.classList.toggle("off", muted);
    if (!playing || muted) {
      stopVoiceSource();
      stopPartSources();
    } else {
      syncNarration();
    }
    if (soundtrackOn) updateSoundtrack(position);
  }
  soundBtn.onclick = () => {
    muted = !muted;
    sound();
  };

  /* ---------------- Playback core ---------------- */
  let position = 0;
  let playing = false;
  let speed = 1;
  let muted = false;
  let anchor = 0;
  let started = 0;
  let raf = 0;
  let lastFrame = 0;
  let lastChapter = -1;
  let recording = false;
  let recorder: MediaRecorder | null = null;
  let recordChunks: Blob[] = [];
  let outputCanvas: HTMLCanvasElement | null = null;
  let recordingCanceled = false;
  let preparingExport = false;

  function refreshCover(t: number) {
    document.body.classList.toggle(
      "opening",
      !playing &&
        !recording &&
        t === 0 &&
        !params.has("t") &&
        !document.body.classList.contains("clean"),
    );
  }
  function updateChrome(t: number) {
    refreshCover(t);
    const index = sceneAt(t);
    const sc = sceneList[index];
    const local = clamp(t - sc.start, 0, sc.end - sc.start - 1e-6);
    clockEl.innerHTML = fmt(t) + "<span>/ " + fmt(TOTAL) + "</span>";
    bar.style.setProperty("--pos", ((t / TOTAL) * 100).toFixed(3) + "%");
    bar.setAttribute("aria-valuenow", String(Math.floor(t)));
    ticks.forEach((b, i) => {
      b.style.width =
        i < index
          ? "100%"
          : i === index
            ? ((local / (sc.end - sc.start)) * 100).toFixed(2) + "%"
            : "0%";
    });
    if (index !== lastChapter) {
      lastChapter = index;
      chapterButtons.forEach((b, i) => {
        b.classList.toggle("current", i === index);
      });
    }
  }
  function paint(t: number, alsoOutput = false) {
    renderAt(t, alsoOutput ? outputCanvas : null);
    updateChrome(t);
    speakCurrent(t);
    updateSoundtrack(t);
  }
  function updateCaption(t: number) {
    const state = captionStateAt(narration, t);
    capTag.textContent = state.tag;
    capTitle.textContent = state.title;
    capSub.textContent = state.sub;
    captionEl.style.opacity = state.opacity.toFixed(3);
    captionEl.style.transform = `translateY(${state.offsetY.toFixed(1)}px)`;
  }
  function renderAt(t: number, extraTarget: HTMLCanvasElement | null = null) {
    renderer.renderTo(cvs, t);
    if (extraTarget) renderer.renderTo(extraTarget, t);
    updateCaption(t);
  }
  function seek(t: number) {
    position = normT(t);
    anchor = position;
    started = performance.now();
    stopSpeech();
    if (playing) syncNarration();
    paint(position);
  }
  function updatePlayButton() {
    refreshCover(position);
    document.body.classList.toggle("playing", playing);
    playBtn.innerHTML = svgIcon(playing ? "pause" : "play");
    playBtn.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل");
  }
  function run(v: boolean) {
    playing = v;
    cancelAnimationFrame(raf);
    if (v) {
      if (position >= TOTAL - 0.02) position = 0;
      initAudio();
      void preloadAllParts();
      anchor = position;
      started = performance.now();
      lastFrame = 0;
      stopSpeech();
      raf = requestAnimationFrame(tick);
    } else {
      stopSpeech();
    }
    updatePlayButton();
    sound();
    showUI();
  }
  function tick(ts: number) {
    if (!playing) return;
    if (ts - lastFrame >= 16) {
      lastFrame = ts;
      position = anchor + (Math.max(0, ts - started) * speed) / 1000;
      if (position >= TOTAL - 0.001) {
        position = TOTAL - 0.001;
        paint(position, recording);
        run(false);
        if (recording) finishRecording(false);
        return;
      }
      if (recording && speed !== 1) {
        // recording always runs at 1x
        anchor = position;
        started = ts;
      }
      paint(position, recording);
    }
    raf = requestAnimationFrame(tick);
  }

  playBtn.onclick = () => run(!playing);
  restartBtn.onclick = () => {
    seek(0);
    if (!playing) run(true);
  };
  cvs.addEventListener("click", () => {
    if (recording || document.querySelector(".popup:not([hidden])")) return;
    if (document.body.classList.contains("idle")) showUI();
    else run(!playing);
  });

  let idleTimer = 0;
  function showUI() {
    document.body.classList.remove("idle");
    clearTimeout(idleTimer);
    if (playing && !recording) {
      idleTimer = window.setTimeout(() => {
        if (playing && !document.querySelector(".popup:not([hidden])")) {
          document.body.classList.add("idle");
        }
      }, 3200);
    }
  }
  window.addEventListener("pointermove", () => {
    if (playing && !recording) showUI();
  });

  /* keyboard */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePopups();
      return;
    }
    if (recording) return;
    if (e.code === "Space") {
      e.preventDefault();
      run(!playing);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      seek(position + 4);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      seek(position - 4);
    }
    if (e.key === "Home") {
      e.preventDefault();
      seek(0);
    }
  });

  /* scrub bar */
  const fromEvent = (e: PointerEvent) => {
    const r = bar.getBoundingClientRect();
    return clamp((e.clientX - r.left) / r.width) * TOTAL;
  };
  let resumeAfterScrub = false;
  bar.addEventListener("pointerdown", (e) => {
    if (recording) return;
    resumeAfterScrub = playing;
    run(false);
    bar.setPointerCapture(e.pointerId);
    seek(fromEvent(e));
  });
  bar.addEventListener("pointermove", (e) => {
    if (recording) return;
    const t = fromEvent(e);
    if (bar.hasPointerCapture(e.pointerId)) seek(t);
    const hint = byId<HTMLDivElement>("hint");
    const idx = sceneAt(t);
    hint.hidden = false;
    hint.textContent = fmt(t) + " · " + sceneList[idx].tag;
    hint.style.setProperty(
      "--pos",
      clamp(t / TOTAL, 0.12, 0.88) * 100 + "%",
    );
  });
  bar.addEventListener("pointerleave", () => {
    byId<HTMLDivElement>("hint").hidden = true;
  });
  bar.addEventListener("lostpointercapture", () => {
    byId<HTMLDivElement>("hint").hidden = true;
    if (resumeAfterScrub && position < TOTAL - 0.05) {
      anchor = position;
      run(true);
    }
    resumeAfterScrub = false;
  });

  /* ---------------- In-browser export (MediaRecorder) ---------------- */
  function chooseMime() {
    if (!window.MediaRecorder) return null;
    return (
      [
        "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
        "video/mp4",
        "video/webm;codecs=vp9,opus",
        "video/webm",
      ].find((t) => MediaRecorder.isTypeSupported(t)) || null
    );
  }
  function finishRecording(cancel: boolean) {
    recordingCanceled = cancel;
    recording = false;
    document.body.classList.remove("recording");
    saveBtn.querySelector("span")!.textContent = "تصدير الفيديو";
    if (recorder && recorder.state !== "inactive") recorder.stop();
    run(false);
    if (cancel) message("تم إلغاء التصدير.");
  }
  async function startRecording() {
    const mime = chooseMime();
    if (!mime) {
      message(
        "التصدير من المتصفح غير مدعوم هنا. جرّب Chrome أو Edge على الكمبيوتر.",
      );
      return;
    }
    if (preparingExport || recording) return;
    preparingExport = true;
    try {
      closePopups();
      run(false);
      initAudio();
      if (reader.value === "parts") {
        if (partsReady < SPEECH_PARTS.length) {
          message("جارٍ تجهيز التعليق الصوتي قبل التصدير...", true);
          await preloadAllParts();
        }
        if (partsReady < SPEECH_PARTS.length) {
          message(
            `تعذّر تحميل ${ar(
              SPEECH_PARTS.length - partsReady,
            )} مقطعاً من التعليق الصوتي. أعد المحاولة قبل التصدير.`,
          );
          return;
        }
      }
      outputCanvas = document.createElement("canvas");
      outputCanvas.width = 1920;
      outputCanvas.height = 1080;
      const stream = outputCanvas.captureStream(30);
      if (dest && dest.stream.getAudioTracks().length) {
        stream.addTrack(dest.stream.getAudioTracks()[0].clone());
      }
      if (soundtrack && dest) {
        soundtrack.ensure(ac ?? undefined);
        soundtrack.attach(dest);
      }
      recordChunks = [];
      recordingCanceled = false;
      let rec: MediaRecorder;
      try {
        rec = new MediaRecorder(stream, {
          mimeType: mime,
          videoBitsPerSecond: 9_000_000,
        });
      } catch {
        try {
          rec = new MediaRecorder(stream, { mimeType: mime });
        } catch {
          message("تعذّر بدء التصدير من المتصفح.");
          return;
        }
      }
      recorder = rec;
      rec.ondataavailable = (e) => {
        if (e.data && e.data.size) recordChunks.push(e.data);
      };
      rec.onstop = () => {
        if (soundtrack && dest) soundtrack.detach(dest);
        stream.getTracks().forEach((tr) => tr.stop());
        if (recordingCanceled) return;
        if (!recordChunks.length) {
          message("لم يُسجَّل أي إطار. جرّب مرة ثانية.");
          return;
        }
        const blob = new Blob(recordChunks, { type: mime.split(";")[0] });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download =
          episode.standalone.exportName +
          (mime.includes("mp4") ? ".mp4" : ".webm");
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        message("انتهى التصدير. الفيديو محفوظ في التنزيلات — راجعه قبل النشر.");
      };
      rec.onerror = () => {
        finishRecording(true);
        message("صار خطأ أثناء التسجيل. جرّب مرة ثانية.");
      };
      speed = 1;
      speedBtn.textContent = "1×";
      recording = true;
      document.body.classList.add("recording");
      saveBtn.querySelector("span")!.textContent = "إلغاء التصدير";
      position = 0;
      anchor = 0;
      started = performance.now();
      paint(0, true);
      rec.start(1000);
      run(true);
      message(
        `جارٍ تصدير الفيديو بدقّة 1080p داخل المتصفح. أبقِ الصفحة مفتوحة حتى نهاية الفيلم (${ar(
          fmt(TOTAL),
        )}).`,
        true,
      );
    } finally {
      preparingExport = false;
    }
  }
  saveBtn.addEventListener("click", async () => {
    if (recording) {
      finishRecording(true);
      return;
    }
    if (preparingExport) return;
    if (reader.value === "off") {
      const ok = confirm(
        "التعليق الصوتي متوقف حالياً. هل تريد تصدير الفيديو مع الموسيقى فقط؟",
      );
      if (!ok) return;
    }
    await startRecording();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && recording) {
      finishRecording(true);
      message("توقّف التصدير لأن الصفحة لم تعد نشطة.");
    }
  });
  window.addEventListener("pagehide", () => {
    stopSpeech();
    stopVoiceSource();
    stopPartSources();
    if (recording) finishRecording(true);
  });
  byId<HTMLButtonElement>("full").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      message("وضع ملء الشاشة غير متاح في هذا المتصفح.");
    }
  };

  /* ---------------- Resize, init, test hooks ---------------- */
  const params = new URLSearchParams(location.search);
  if (params.get("chrome") === "0") document.body.classList.add("clean");

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const q = Math.min(2, window.devicePixelRatio || 1, 1920 / Math.max(1, w));
    cvs.width = Math.max(2, Math.round(w * q));
    cvs.height = Math.max(2, Math.round(h * q));
    paint(position, false);
  }
  window.addEventListener("resize", resize);

  window.__film = {
    durationSeconds: TOTAL,
    get time() {
      return position;
    },
    renderAt: (t) => {
      seek(t);
    },
    frame(t) {
      seek(t);
    },
    get narrationReady() {
      return partsReady;
    },
    get narrationParts() {
      return SPEECH_PARTS.length;
    },
    get narrationFailed() {
      return failedParts.size;
    },
  };

  // Warm the narration cache on the first user gesture so playback starts in sync.
  const warmAudio = () => {
    initAudio();
    void preloadAllParts();
  };
  window.addEventListener("pointerdown", warmAudio, {
    once: true,
    capture: true,
  });
  window.addEventListener("keydown", warmAudio, { once: true, capture: true });

  if (params.has("t")) {
    position = normT(parseFloat(params.get("t") ?? "0") || 0);
  }
  resize();
  paint(position);
  updatePlayButton();
  sound();
  byId<HTMLDivElement>("cover").onclick = () => {
    if (!document.querySelector(".popup:not([hidden])")) run(true);
  };
  void document.fonts.ready.then(() => {
    if (!playing) paint(position);
  });
}
