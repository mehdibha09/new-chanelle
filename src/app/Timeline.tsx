import { useEffect, useRef, useState, memo } from "react";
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
import {
  moveClip,
  trimClipLeft,
  trimClipRight,
  type AudioClip,
} from "@/studio/audio/audioModel";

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

const Frames = memo(function Frames({
  ready,
  track,
  zoom,
  renderer,
  poster,
}: {
  ready: boolean;
  track: Track;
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
    <div className="frames" ref={ref}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" />
      {Array.from({ length: count * zoom - 1 }, (_, i) => (
        <canvas key={i} width={240} height={135} />
      ))}
    </div>
  );
});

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
  const [zoom, setZoom] = useState(1),
    area = useRef<HTMLDivElement>(null),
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
      ".audioBlock",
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
    let next: AudioClip;
    if (drag.mode === "move")
      next = moveClip(drag.origin, drag.origin.start + dx, track.total);
    else if (drag.mode === "left")
      next = trimClipLeft(drag.origin, dx, track.total);
    else next = trimClipRight(drag.origin, dx, track.total);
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
    <section className="timeline card">
      <div className="trackHeader">
        <strong>
          <Rows3 size={17} />
          Timeline
        </strong>
        <div className="transport">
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
            className="smallPlay"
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
        <div className="zoom">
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
      <div className="tracks">
        <div className="labels">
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
        <div ref={area} className="scroll">
          <div
            className="strip"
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
              className="ruler"
              style={{ backgroundSize: `${(step / track.total) * 10}% 4px` }}
            >
              {marks.map((n) => (
                <span key={n} style={{ left: (n / track.total) * 100 + "%" }}>
                  {clock(n)}
                </span>
              ))}
            </div>
            <Frames
              ready={ready}
              track={track}
              zoom={zoom}
              renderer={renderer}
              poster={poster}
            />
            <div className="words">
              {track.cues
                .filter((c) => !c.i)
                .map((c) => (
                  <span
                    key={c.start}
                    dir="rtl"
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
                  </span>
                ))}
            </div>
            <div className="audioTrack">
              {!clips.length && (
                <span className="audioTrackHint">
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
                      "audioBlock " +
                      shown.kind +
                      (selectedClip === clip.id ? " selected" : "") +
                      (dragClip?.id === clip.id ? " dragging" : "")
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
                    <span className="audioName">
                      {shown.name || "Audio"}
                    </span>
                    <button
                      type="button"
                      className="trimHandle leftHandle"
                      aria-label={`Trim start of ${clip.name || "audio"}`}
                      onPointerDown={(e) => beginDrag(e, clip, "left")}
                    />
                    <button
                      type="button"
                      className="trimHandle rightHandle"
                      aria-label={`Trim end of ${clip.name || "audio"}`}
                      onPointerDown={(e) => beginDrag(e, clip, "right")}
                    />
                  </div>
                );
              })}
            </div>
            <div
              className="needle"
              style={{ left: `${(time / track.total) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
