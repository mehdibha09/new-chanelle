import { useEffect, useRef, useState, memo } from "react";
import {
  Captions,
  Film,
  Minus,
  Plus,
  SkipBack,
  SkipForward,
  Play,
  Pause,
  ZoomIn,
  Rows3,
} from "lucide-react";
import { clock, type Timeline as Track } from "./film";

const Frames = memo(function Frames({
  ready,
  track,
  zoom,
}: {
  ready: boolean;
  track: Track;
  zoom: number;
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
    const film = window.bridgeFilm,
      frame = document.createElement("canvas");
    frame.width = 768;
    frame.height = 432;
    ref.current?.querySelectorAll("canvas").forEach((canvas, i) => {
      const second = (track.total * (i + 1.5)) / (count * zoom);
      const cue = track.cues.find((c) => c.end > second)!;
      const beat = film.scenes[cue.scene].beats[cue.i];
      film.renderTo(frame, (beat.start + beat.end) / 2);
      canvas
        .getContext("2d")!
        .drawImage(frame, 96, 36, 576, 324, 0, 0, 240, 135);
    });
  }, [ready, track, zoom, count]);
  return (
    <div className="frames" ref={ref}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cover.jpg" alt="" />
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
}: {
  track: Track;
  time: number;
  playing: boolean;
  seek: (n: number) => void;
  toggle: () => void;
  ready: boolean;
}) {
  const [zoom, setZoom] = useState(1),
    area = useRef<HTMLDivElement>(null);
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
            <Frames ready={ready} track={track} zoom={zoom} />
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
