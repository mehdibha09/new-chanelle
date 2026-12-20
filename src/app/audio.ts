import type { AudioClip } from "./audioModel";

export type { AudioClip, AudioKind } from "./audioModel";
export { clampClip, moveClip, trimClipLeft, trimClipRight } from "./audioModel";

const DB_NAME = "builder-studio-audio";
const STORE = "clips";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable in this browser."));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE))
        request.result.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Could not open audio storage."));
  });
}

async function readStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    let result: T;
    const request = run(tx.objectStore(STORE));
    request.onsuccess = () => {
      result = request.result;
    };
    tx.oncomplete = () => {
      db.close();
      resolve(result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Audio storage failed."));
    };
    tx.onabort = () => {
      db.close();
      reject(tx.error ?? new Error("Audio storage was aborted."));
    };
  });
}

export async function loadAudioClips(): Promise<AudioClip[]> {
  const clips = await readStore<AudioClip[]>("readonly", (store) =>
    store.getAll(),
  );
  return clips
    .filter((clip) => clip && clip.blob instanceof Blob)
    .sort((a, b) => a.start - b.start);
}

export async function saveAudioClip(clip: AudioClip): Promise<void> {
  await readStore<IDBValidKey>("readwrite", (store) => store.put(clip));
}

export async function deleteAudioClip(id: string): Promise<void> {
  await readStore<undefined>("readwrite", (store) => store.delete(id));
}

let audioContext: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    const Ctor =
      window.AudioContext ??
      (
        window as unknown as {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;
    if (!Ctor) throw new Error("Web Audio is unavailable in this browser.");
    audioContext = new Ctor();
  }
  return audioContext;
}

export async function decodeAudio(blob: Blob): Promise<AudioBuffer> {
  const bytes = await blob.arrayBuffer();
  if (!bytes.byteLength) throw new Error("The audio file is empty.");
  return getAudioContext().decodeAudioData(bytes);
}

const buffers = new Map<string, AudioBuffer>();
const pending = new Map<string, Promise<AudioBuffer | null>>();

export function cacheAudioBuffer(id: string, buffer: AudioBuffer) {
  buffers.set(id, buffer);
  pending.delete(id);
}

export function forgetAudioBuffer(id: string) {
  buffers.delete(id);
  pending.delete(id);
}

export function ensureAudioBuffer(clip: AudioClip): Promise<AudioBuffer | null> {
  const cached = buffers.get(clip.id);
  if (cached) return Promise.resolve(cached);
  const inFlight = pending.get(clip.id);
  if (inFlight) return inFlight;
  const request = decodeAudio(clip.blob)
    .then((buffer) => {
      buffers.set(clip.id, buffer);
      pending.delete(clip.id);
      return buffer;
    })
    .catch(() => {
      pending.delete(clip.id);
      return null;
    });
  pending.set(clip.id, request);
  return request;
}

type LiveSource = { source: AudioBufferSourceNode; gain: GainNode };

let liveSources: LiveSource[] = [];
let generation = 0;

function stopSources() {
  for (const { source, gain } of liveSources) {
    source.onended = null;
    try {
      source.stop();
    } catch {
      // The source may already have ended.
    }
    try {
      source.disconnect();
      gain.disconnect();
    } catch {
      // Disconnecting twice is harmless; ignore.
    }
  }
  liveSources = [];
}

export function stopAudio() {
  generation++;
  stopSources();
}

export function createRecordingDestination(): MediaStreamAudioDestinationNode {
  return getAudioContext().createMediaStreamDestination();
}

export async function startAudio(
  clips: AudioClip[],
  fromTime: number,
  rate: number,
  total: number,
  extraDest?: AudioNode | null,
): Promise<void> {
  const token = ++generation;
  stopSources();
  if (!clips.length) return;
  const ctx = getAudioContext();
  try {
    if (ctx.state === "suspended") await ctx.resume();
  } catch {
    // Playback continues silently when the browser blocks audio.
  }
  const safeRate = Math.max(0.1, rate);
  const relevant = clips.filter(
    (clip) =>
      clip.start + clip.duration > fromTime &&
      clip.start < total &&
      clip.volume > 0,
  );
  if (!relevant.length) return;
  const requestAt = ctx.currentTime;
  const decoded = await Promise.all(
    relevant.map(async (clip) => ({
      clip,
      buffer: await ensureAudioBuffer(clip),
    })),
  );
  if (token !== generation) return;
  const base = Math.max(requestAt + 0.03, ctx.currentTime + 0.01);
  const filmAtBase = fromTime + Math.max(0, base - requestAt) * safeRate;
  for (const { clip, buffer } of decoded) {
    if (!buffer) continue;
    const clipEnd = clip.start + clip.duration;
    const timelineFrom = Math.max(filmAtBase, clip.start);
    const timelineTo = Math.min(total, clipEnd);
    const timelineSpan = timelineTo - timelineFrom;
    if (timelineSpan <= 0) continue;
    const consumed = Math.max(0, filmAtBase - clip.start);
    const offset = clip.sourceStart + consumed;
    const availableSource = Math.max(
      0,
      Math.min(buffer.duration - offset, clip.sourceDuration - offset),
    );
    if (availableSource <= 0) continue;
    const when = base + Math.max(0, clip.start - filmAtBase) / safeRate;
    const duration = Math.min(
      timelineSpan / safeRate,
      availableSource / safeRate,
    );
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = safeRate;
    const gain = ctx.createGain();
    gain.gain.value = clip.volume;
    source.connect(gain);
    gain.connect(ctx.destination);
    if (extraDest) gain.connect(extraDest);
    const entry: LiveSource = { source, gain };
    source.onended = () => {
      liveSources = liveSources.filter((item) => item !== entry);
      try {
        source.disconnect();
        gain.disconnect();
      } catch {
        // Already disconnected.
      }
    };
    liveSources.push(entry);
    try {
      source.start(when, offset, duration);
    } catch {
      liveSources = liveSources.filter((item) => item !== entry);
      try {
        source.disconnect();
        gain.disconnect();
      } catch {
        // Already disconnected.
      }
    }
  }
}
