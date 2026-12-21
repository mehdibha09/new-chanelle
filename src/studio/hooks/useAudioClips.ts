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
  const totalRef = useRef(total);
  const addedRef = useRef(onAdded);
  const loadedRef = useRef(onLoaded);

  useEffect(() => {
    totalRef.current = total;
    addedRef.current = onAdded;
    loadedRef.current = onLoaded;
  }, [total, onAdded, onLoaded]);

  const persistClip = useCallback((clip: AudioClip) => {
    return saveAudioClip(clip).catch((err: unknown) => {
      setWarning(storageText(err));
    });
  }, []);

  const updateClip = useCallback(
    (id: string, patch: Partial<AudioClip>) => {
      setClips((prev) => {
        const current = prev.find((clip) => clip.id === id);
        if (!current) return prev;
        const next = clampClip({ ...current, ...patch }, totalRef.current);
        void persistClip(next);
        return prev.map((clip) => (clip.id === id ? next : clip));
      });
    },
    [persistClip],
  );

  const deleteClip = useCallback((id: string) => {
    setClips((prev) => prev.filter((clip) => clip.id !== id));
    forgetAudioBuffer(id);
    setSelectedClip((prev) => (prev === id ? "" : prev));
    setNotice("");
    void deleteAudioClip(id).catch((err: unknown) => {
      setWarning(storageText(err));
    });
  }, []);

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
      setClips((prev) => [...prev, clip]);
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
    [positionRef],
  );

  const clampClips = useCallback(
    (nextTotal: number) => {
      setClips((current) => {
        const next = current.map((clip) => clampClip(clip, nextTotal));
        const changed = next.some(
          (clip, i) =>
            clip.start !== current[i].start ||
            clip.duration !== current[i].duration ||
            clip.sourceStart !== current[i].sourceStart ||
            clip.volume !== current[i].volume,
        );
        if (!changed) return current;
        next.forEach((clip, i) => {
          if (
            clip.start !== current[i].start ||
            clip.duration !== current[i].duration ||
            clip.sourceStart !== current[i].sourceStart ||
            clip.volume !== current[i].volume
          )
            void persistClip(clip);
        });
        return next;
      });
    },
    [persistClip],
  );

  useEffect(() => {
    let cancelled = false;
    loadAudioClips()
      .then((list) => {
        if (cancelled) return;
        const fitted = list.map((clip) => clampClip(clip, totalRef.current));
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
  };
}
