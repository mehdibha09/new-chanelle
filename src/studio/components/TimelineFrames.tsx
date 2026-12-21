"use client";
import { memo, useEffect, useRef, useState } from "react";
import type { FilmRenderer } from "@/engine/renderer";
import type { Timeline } from "@/engine/types";
import styles from "@/studio/components/Timeline.module.css";

export const TimelineFrames = memo(function TimelineFrames({
  ready,
  track,
  zoom,
  renderer,
  poster,
}: {
  ready: boolean;
  track: Timeline;
  zoom: number;
  renderer: FilmRenderer;
  poster: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(14);
  useEffect(() => {
    const resize = () =>
      setCount(innerWidth <= 710 ? 5 : innerWidth <= 960 ? 9 : 14);
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const frame = document.createElement("canvas");
    frame.width = 768;
    frame.height = 432;
    ref.current?.querySelectorAll("canvas").forEach((canvas, i) => {
      const second = (track.total * (i + 1.5)) / (count * zoom);
      const cue = track.cues.find((c) => c.end > second);
      if (!cue) return;
      renderer.renderTo(frame, (cue.sourceStart + cue.sourceEnd) / 2);
      canvas
        .getContext("2d")!
        .drawImage(frame, 96, 36, 576, 324, 0, 0, 240, 135);
    });
  }, [ready, track, zoom, count, renderer]);
  return (
    <div className={styles.frames} ref={ref}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" />
      {Array.from({ length: count * zoom - 1 }, (_, i) => (
        <canvas key={i} width={240} height={135} />
      ))}
    </div>
  );
});
