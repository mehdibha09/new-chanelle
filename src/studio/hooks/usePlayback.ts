"use client";
import { useCallback, useEffect, useRef, useState } from "react";

interface PlaybackArgs {
  total: number;
  rate: number;
  ready: boolean;
  recording: boolean;
  onDraw: (time: number) => void;
  onFinish: () => void;
  keyboardBlocked?: boolean;
}

export function usePlayback({
  total,
  rate,
  ready,
  recording,
  onDraw,
  onFinish,
  keyboardBlocked = false,
}: PlaybackArgs) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const position = useRef(0);
  const drawRef = useRef(onDraw);
  const finishRef = useRef(onFinish);
  const blockedRef = useRef(keyboardBlocked);
  const playingRef = useRef(playing);
  const totalRef = useRef(total);

  useEffect(() => {
    drawRef.current = onDraw;
    finishRef.current = onFinish;
    blockedRef.current = keyboardBlocked;
    playingRef.current = playing;
    totalRef.current = total;
  }, [onDraw, onFinish, keyboardBlocked, playing, total]);

  const pause = useCallback(() => setPlaying(false), []);

  const seek = useCallback(
    (n: number) => {
      if (recording) return;
      position.current = Math.min(totalRef.current, Math.max(0, n));
      setTime(position.current);
      if (playingRef.current) {
        setPlaying(false);
        requestAnimationFrame(() => setPlaying(true));
      }
    },
    [recording],
  );

  const toggle = useCallback(() => {
    if (recording) return;
    if (playingRef.current) {
      setPlaying(false);
      return;
    }
    if (position.current >= totalRef.current) {
      position.current = 0;
      setTime(0);
    }
    setPlaying(true);
  }, [recording]);

  const play = useCallback(() => {
    if (recording) return;
    setPlaying(true);
  }, [recording]);

  const reset = useCallback(() => {
    setPlaying(false);
    position.current = 0;
    setTime(0);
  }, []);

  useEffect(() => {
    if (!playing || !ready) return;
    const initial = position.current;
    const start = performance.now() / 1000;
    const scale = recording ? 1 : rate;
    let id = 0;
    let last = -1;
    const frame = () => {
      const elapsed = performance.now() / 1000 - start;
      const t = Math.min(totalRef.current, initial + elapsed * scale);
      position.current = t;
      if (elapsed - last >= 1 / 35) {
        drawRef.current(t);
        last = elapsed;
      }
      setTime(t);
      if (t < totalRef.current) id = requestAnimationFrame(frame);
      else {
        setPlaying(false);
        finishRef.current();
      }
    };
    frame();
    return () => cancelAnimationFrame(id);
  }, [playing, ready, recording, rate]);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") return;
      if (
        blockedRef.current ||
        ["INPUT", "BUTTON", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        )
      )
        return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "ArrowRight") seek(position.current + 5);
      if (e.key === "ArrowLeft") seek(position.current - 5);
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [seek, toggle]);

  return { time, playing, position, seek, play, pause, toggle, reset };
}
