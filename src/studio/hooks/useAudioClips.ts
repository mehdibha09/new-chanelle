"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  cacheAudioBuffer,
  decodeAudio,
  deleteAudioClip,
  ensureAudioBuffer,
  forgetAudioBuffer,
  loadAudioClips,
  saveAudioClip,
  type AudioClip,
  type AudioKind,
} from "@/studio/audio/audio";
import { clampClip } from "@/studio/audio/audioModel";
import { AUDIO_KIND_LABELS } from "@/studio/audio/AudioPanel";
import { clock } from "@/studio/utils";

interface AudioClipsArgs {
  total: number;
  positionRef: RefObject<number>;
  onAdded?: (clip: AudioClip) => void;
  onLoaded?: () => void;
}

function storageText(err: unknown) {
  return err instanceof Error
    ? `Could not save audio locally: ${err.message} Session editing still works.`
    : "Could not save audio locally. Session editing still works.";
}

export function useAudioClips({
  total,
  positionRef,
  onAdded,
  onLoaded,
}: AudioClipsArgs) {
  const [clips, setClips] = useState<AudioClip[]>([]);
  const [selectedClip, setSelectedClip] = useState("");
  const [notice, setNotice] = useState("");
  const [warning, setWarning] = useState("");
  const clipsRef = useRef<AudioClip[]>([]);
  const pastRef = useRef<AudioClip[][]>([]);
  const futureRef = useRef<AudioClip[][]>([]);
  const lastEditRef = useRef({ key: "", at: 0 });
  const [historyState, setHistoryState] = useState({
    canUndo: false,
    canRedo: false,
  });
  const totalRef = useRef(total);
  const addedRef = useRef(onAdded);
  const loadedRef = useRef(onLoaded);

  useEffect(() => {
    totalRef.current = total;
    addedRef.current = onAdded;
    loadedRef.current = onLoaded;
  }, [total, onAdded, onLoaded]);

  const commit = useCallback((next: AudioClip[]) => {
    clipsRef.current = next;
    setClips(next);
  }, []);

  const syncHistory = useCallback(() => {
    setHistoryState({
      canUndo: pastRef.current.length > 0,
      canRedo: futureRef.current.length > 0,
    });
  }, []);

  const recordHistory = useCallback((previous: AudioClip[], key = "") => {
    const now = Date.now();
    const last = lastEditRef.current;
    if (key && last.key === key && now - last.at < 600) {
      last.at = now;
      return;
    }
    lastEditRef.current = { key, at: now };
    pastRef.current = [...pastRef.current.slice(-49), previous];
    futureRef.current = [];
    syncHistory();
  }, [syncHistory]);

  const persistSnapshot = useCallback((next: AudioClip[], previous: AudioClip[]) => {
    const nextIds = new Set(next.map((clip) => clip.id));
    const previousIds = new Set(previous.map((clip) => clip.id));
    const writes: Promise<unknown>[] = [];
    next.forEach((clip) => {
      writes.push(saveAudioClip(clip).catch((err: unknown) => {
        setWarning(storageText(err));
      }));
      if (!previousIds.has(clip.id)) void ensureAudioBuffer(clip);
    });
    previous.forEach((clip) => {
      if (!nextIds.has(clip.id)) {
        forgetAudioBuffer(clip.id);
        writes.push(deleteAudioClip(clip.id).catch((err: unknown) => {
          setWarning(storageText(err));
        }));
      }
    });
    return Promise.all(writes);
  }, []);

  const updateClip = useCallback(
    (id: string, patch: Partial<AudioClip>) => {
      const previous = clipsRef.current;
      const current = previous.find((clip) => clip.id === id);
      if (!current) return;
      const next = clampClip({ ...current, ...patch }, totalRef.current);
      recordHistory(previous, `update:${id}`);
      commit(previous.map((clip) => (clip.id === id ? next : clip)));
      void saveAudioClip(next).catch((err: unknown) => {
        setWarning(storageText(err));
      });
    },
    [commit, recordHistory],
  );

  const deleteClip = useCallback(
    (id: string) => {
      const previous = clipsRef.current;
      const next = previous.filter((clip) => clip.id !== id);
      if (next.length === previous.length) return;
      recordHistory(previous);
      commit(next);
      forgetAudioBuffer(id);
      setSelectedClip((prev) => (prev === id ? "" : prev));
      setNotice("");
      void deleteAudioClip(id).catch((err: unknown) => {
        setWarning(storageText(err));
      });
    },
    [commit, recordHistory],
  );

  const undo = useCallback(() => {
    const previous = pastRef.current;
    if (!previous.length) return;
    const snapshot = previous[previous.length - 1];
    pastRef.current = previous.slice(0, -1);
    futureRef.current = [clipsRef.current, ...futureRef.current].slice(0, 50);
    lastEditRef.current = { key: "", at: 0 };
    const before = clipsRef.current;
    commit(snapshot);
    setSelectedClip((id) => (snapshot.some((clip) => clip.id === id) ? id : ""));
    void persistSnapshot(snapshot, before);
    syncHistory();
  }, [commit, persistSnapshot, syncHistory]);

  const redo = useCallback(() => {
    const next = futureRef.current;
    if (!next.length) return;
    const snapshot = next[0];
    futureRef.current = next.slice(1);
    pastRef.current = [...pastRef.current.slice(-49), clipsRef.current];
    lastEditRef.current = { key: "", at: 0 };
    const before = clipsRef.current;
    commit(snapshot);
    setSelectedClip((id) => (snapshot.some((clip) => clip.id === id) ? id : ""));
    void persistSnapshot(snapshot, before);
    syncHistory();
  }, [commit, persistSnapshot, syncHistory]);

  const addClip = useCallback(
    async (blob: Blob, rawName: string, kind: AudioKind) => {
      const buffer = await decodeAudio(blob);
      const duration = Math.min(buffer.duration, totalRef.current);
      if (!(duration > 0))
        throw new Error("This audio file has no playable length.");
      const start = Math.max(
        0,
        Math.min(positionRef.current, totalRef.current - duration),
      );
      const id =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `audio-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const clip: AudioClip = {
        id,
        name: rawName.trim() || "Audio",
        kind,
        start,
        sourceStart: 0,
        duration,
        sourceDuration: buffer.duration,
        volume: 0.8,
        blob,
      };
      cacheAudioBuffer(id, buffer);
      recordHistory(clipsRef.current);
      commit([...clipsRef.current, clip]);
      try {
        await saveAudioClip(clip);
      } catch (err) {
        setWarning(storageText(err));
      }
      setSelectedClip(id);
      setNotice(
        `Added: ${clip.name} · ${AUDIO_KIND_LABELS[kind]} · ${clock(clip.start)} – ${clock(clip.start + clip.duration)}`,
      );
      addedRef.current?.(clip);
    },
    [commit, positionRef, recordHistory],
  );

  const clampClips = useCallback(
    (nextTotal: number) => {
      const current = clipsRef.current;
      const next = current.map((clip) => clampClip(clip, nextTotal));
      const changed = next.some(
        (clip, i) =>
          clip.start !== current[i].start ||
          clip.duration !== current[i].duration ||
          clip.sourceStart !== current[i].sourceStart ||
          clip.volume !== current[i].volume,
      );
      if (!changed) return;
      recordHistory(current);
      commit(next);
      next.forEach((clip, i) => {
        if (
          clip.start !== current[i].start ||
          clip.duration !== current[i].duration ||
          clip.sourceStart !== current[i].sourceStart ||
          clip.volume !== current[i].volume
        )
          void saveAudioClip(clip).catch((err: unknown) => {
            setWarning(storageText(err));
          });
      });
    },
    [commit, recordHistory],
  );

  useEffect(() => {
    let cancelled = false;
    loadAudioClips()
      .then((list) => {
        if (cancelled) return;
        const fitted = list.map((clip) => clampClip(clip, totalRef.current));
        clipsRef.current = fitted;
        setClips(fitted);
        fitted.forEach((clip) => {
          void ensureAudioBuffer(clip);
        });
        if (fitted.length) loadedRef.current?.();
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setWarning(
          (err instanceof Error ? err.message : "Audio storage is unavailable.") +
            " Sounds added now only last for this session.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    clips,
    selectedClip,
    setSelectedClip,
    setNotice,
    notice,
    warning,
    addClip,
    updateClip,
    deleteClip,
    clampClips,
    undo,
    redo,
    ...historyState,
  };
}
