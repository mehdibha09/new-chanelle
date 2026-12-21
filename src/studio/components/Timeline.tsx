import { useEffect, useMemo, useRef, useState } from "react";
import {
  Captions,
  Film,
  Minus,
  Music,
  Plus,
  SkipBack,
  SkipForward,
  Play,
  Pause,
  ZoomIn,
  Rows3,
} from "lucide-react";
import type { FilmRenderer } from "@/engine/renderer";
import type { Timeline as Track } from "@/engine/types";
import { clock } from "@/studio/utils";
import { usePersistentState } from "@/studio/hooks/usePersistentState";
import {
  moveClip,
  trimClipLeft,
  trimClipRight,
  type AudioClip,
} from "@/studio/audio/audioModel";

const parseZoom = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 1 && value <= 12
    ? value
    : null;

type DragMode = "move" | "left" | "right";
type AudioDrag = {
  id: string;
  mode: DragMode;
  pointerId: number;
  startX: number;
  width: number;
  origin: AudioClip;
  preview: AudioClip;
};

import { TimelineFrames } from "@/studio/components/TimelineFrames";
import styles from "@/studio/components/Timeline.module.css";
import shared from "@/studio/styles/shared.module.css";

export default function Timeline({
  track,
  time,
  playing,
  seek,
  toggle,
  ready,
  clips,
  selectedClip,
  onSelectClip,
  onUpdateClip,
  renderer,
  poster,
}: {
  track: Track;
  time: number;
  playing: boolean;
  seek: (n: number) => void;
  toggle: () => void;
  ready: boolean;
  clips: AudioClip[];
  selectedClip: string;
  onSelectClip: (id: string) => void;
  onUpdateClip: (id: string, patch: Partial<AudioClip>) => void;
  renderer: FilmRenderer;
  poster: string;
}) {
  const [zoom, setZoom] = usePersistentState(
      `builder-studio:timeline-zoom:${track.total}`,
      1,
      parseZoom,
    );
  const area = useRef<HTMLDivElement>(null),
    dragRef = useRef<AudioDrag | null>(null),
    [dragClip, setDragClip] = useState<AudioClip | null>(null);

  function beginDrag(
    e: React.PointerEvent<HTMLElement>,
    clip: AudioClip,
    mode: DragMode,
  ) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();
    const block = (e.currentTarget as HTMLElement).closest(
      `.${styles.audioBlock}`,
    ) as HTMLElement | null;
    const strip = block?.parentElement;
    if (!block || !strip) return;
    const rect = strip.getBoundingClientRect();
    block.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: clip.id,
      mode,
      pointerId: e.pointerId,
      startX: e.clientX,
      width: Math.max(1, rect.width),
      origin: clip,
      preview: clip,
    };
    setDragClip(clip);
    onSelectClip(clip.id);
  }

  function moveDrag(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const dx = ((e.clientX - drag.startX) / drag.width) * track.total;
    const threshold = Math.max(0.05, (track.total / zoom) * 0.008);
    const points = [
      ...track.cues.flatMap((c) => [c.start, c.end]),
      ...clips.flatMap((c) => [c.start, c.start + c.duration]),
    ];
    const snap = (value: number) => {
      let best = value;
      let distance = threshold;
      for (const point of points) {
        const gap = Math.abs(point - value);
        if (gap < distance) {
          distance = gap;
          best = point;
        }
      }
      return best;
    };
    let next: AudioClip;
    if (drag.mode === "move") {
      const start = snap(drag.origin.start + dx);
      next = moveClip(drag.origin, start, track.total);
    } else if (drag.mode === "left") {
      const start = snap(drag.origin.start + dx);
      next = trimClipLeft(drag.origin, start - drag.origin.start, track.total);
    } else {
      const end = snap(drag.origin.start + drag.origin.duration + dx);
      next = trimClipRight(
        drag.origin,
        end - (drag.origin.start + drag.origin.duration),
        track.total,
      );
    }
    drag.preview = next;
    setDragClip(next);
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    e.stopPropagation();
    dragRef.current = null;
    setDragClip(null);
    const next = drag.preview;
    if (
      next.start !== drag.origin.start ||
      next.sourceStart !== drag.origin.sourceStart ||
      next.duration !== drag.origin.duration
    ) {
      onUpdateClip(drag.id, {
        start: next.start,
        sourceStart: next.sourceStart,
        duration: next.duration,
      });
    }
  }

  function cancelDrag(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragClip(null);
  }
  const step =
    track.total / zoom > 840
      ? 120
      : track.total / zoom > 420
        ? 60
        : track.total / zoom > 200
          ? 30
          : 15;
  useEffect(() => {
    const el = area.current!;
    const x = (time / track.total) * el.scrollWidth;
    if (x < el.scrollLeft || x > el.scrollLeft + el.clientWidth)
      el.scrollLeft = Math.max(0, x - 40);
  }, [time, track, zoom]);
  const marks = Array.from(
    { length: Math.ceil(track.total / step) },
    (_, i) => i * step,
  );
  return (
    <section className={`${styles.timeline} ${shared.card}`}>
      <div className={styles.trackHeader}>
        <strong>
          <Rows3 size={17} />
          Timeline
        </strong>
        <div className={styles.transport}>
          <button
            title="Previous section"
            onClick={() =>
              seek(
                track.cues.filter((c) => !c.i && c.start < time - 1).pop()
                  ?.start ?? 0,
              )
            }
          >
            <SkipBack fill="currentColor" />
          </button>
          <button
            className={styles.smallPlay}
            aria-label={playing ? "Pause" : "Play"}
            onClick={toggle}
          >
            {playing ? (
              <Pause fill="currentColor" />
            ) : (
              <Play fill="currentColor" />
            )}
          </button>
          <button
            title="Next section"
            onClick={() =>
              seek(
                track.cues.find((c) => !c.i && c.start > time + 0.1)?.start ??
                  track.total,
              )
            }
          >
            <SkipForward fill="currentColor" />
          </button>
        </div>
        <div className={styles.zoom}>
          <ZoomIn size={16} />
          <button
            title="Zoom out"
            onClick={() => setZoom(Math.max(1, zoom - 1))}
          >
            <Minus />
          </button>
          <input
            aria-label="Timeline zoom"
            type="range"
            min={1}
            max={12}
            value={zoom}
            onChange={(e) => setZoom(+e.target.value)}
          />
          <button
            title="Zoom in"
            onClick={() => setZoom(Math.min(12, zoom + 1))}
          >
            <Plus />
          </button>
        </div>
      </div>
      <div className={styles.tracks}>
        <div className={styles.labels}>
          <span>
            <Film />
            Video
          </span>
          <span>
            <Captions />
            Captions
          </span>
          <span>
            <Music />
            Audio
          </span>
        </div>
        <div ref={area} className={styles.scroll}>
          <div
            className={styles.strip}
            style={{ width: zoom * 100 + "%" }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              const r = e.currentTarget.getBoundingClientRect();
              seek((track.total * (e.clientX - r.left)) / r.width);
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                const r = e.currentTarget.getBoundingClientRect();
                seek((track.total * (e.clientX - r.left)) / r.width);
              }
            }}
          >
            <div
              className={styles.ruler}
              style={{ backgroundSize: `${(step / track.total) * 10}% 4px` }}
            >
              {marks.map((n) => (
                <span key={n} style={{ left: (n / track.total) * 100 + "%" }}>
                  {clock(n)}
                </span>
              ))}
            </div>
            <TimelineFrames
              ready={ready}
              track={track}
              zoom={zoom}
              renderer={renderer}
              poster={poster}
            />
            <div className={styles.words}>
              {track.cues
                .filter((c) => !c.i)
                .map((c) => {
                  const sceneEnd = Math.max(
                    ...track.cues
                      .filter((b) => b.scene === c.scene)
                      .map((b) => b.end),
                  );
                  return (
                    <button
                      type="button"
                      key={c.start}
                      dir="rtl"
                      title={c.text}
                      className={
                        time >= c.start && time < sceneEnd
                          ? styles.wordLive
                          : ""
                      }
                      onClick={() => seek(c.start + 0.02)}
                      style={{
                        width:
                          (track.cues
                            .filter((b) => b.scene === c.scene)
                            .reduce((s, x) => s + x.end - x.start, 0) /
                            track.total) *
                            100 +
                          "%",
                      }}
                    >
                      {c.text}
                    </button>
                  );
                })}
            </div>
            <div className={styles.audioTrack}>
              {!clips.length && (
                <span className={styles.audioTrackHint}>
                  Add sound to place music, SFX or voiceover here
                </span>
              )}
              {clips.map((clip) => {
                const shown =
                  dragClip && dragClip.id === clip.id ? dragClip : clip;
                return (
                  <div
                    key={clip.id}
                    className={
                      styles.audioBlock + " " +
                      styles[shown.kind] +
                      (selectedClip === clip.id ? " " + styles.selected : "") +
                      (dragClip?.id === clip.id ? " " + styles.dragging : "")
                    }
                    style={{
                      left: `${(shown.start / track.total) * 100}%`,
                      width: `${Math.max(0.4, (shown.duration / track.total) * 100)}%`,
                    }}
                    title={`${clip.name || "Audio"} · ${clock(shown.start)} – ${clock(shown.start + shown.duration)} · drag to move, edges to trim`}
                    onPointerDown={(e) => beginDrag(e, clip, "move")}
                    onPointerMove={moveDrag}
                    onPointerUp={endDrag}
                    onPointerCancel={cancelDrag}
                  >
                    <span className={styles.audioName}>
                      {shown.name || "Audio"}
                    </span>
                    <button
                      type="button"
                      className={`${styles.trimHandle} ${styles.leftHandle}`}
                      aria-label={`Trim start of ${clip.name || "audio"}`}
                      onPointerDown={(e) => beginDrag(e, clip, "left")}
                    />
                    <button
                      type="button"
                      className={`${styles.trimHandle} ${styles.rightHandle}`}
                      aria-label={`Trim end of ${clip.name || "audio"}`}
                      onPointerDown={(e) => beginDrag(e, clip, "right")}
                    />
                  </div>
                );
              })}
            </div>
            <div
              className={styles.needle}
              style={{ left: `${(time / track.total) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
