"use client";
import { useRef } from "react";
import { Captions, Maximize, Pause, Play } from "lucide-react";
import type { EpisodeMeta } from "@/engine/types";
import { clock } from "@/studio/utils";
import styles from "./FilmStage.module.css";

export function FilmStage({
  episode,
  poster,
  time,
  total,
  playing,
  cc,
  rate,
  canvasRef,
  onToggle,
  onSeek,
  onRate,
  onToggleCaptions,
}: {
  episode: EpisodeMeta;
  poster: string;
  time: number;
  total: number;
  playing: boolean;
  cc: boolean;
  rate: number;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onToggle: () => void;
  onSeek: (n: number) => void;
  onRate: () => void;
  onToggleCaptions: () => void;
}) {
  const screen = useRef<HTMLDivElement>(null);
  return (
    <div className={styles.screen + (playing ? " " + styles.running : "")} ref={screen}>
      <canvas width={1920} height={1080} ref={canvasRef} onClick={onToggle} />
      {!time && !playing && (
        <div
          className={styles.poster}
          onClick={onToggle}
          style={{ backgroundImage: `url(${poster})` }}
        >
          <div className={styles.kicker}>{episode.cover.kicker}</div>
          <h1
            dir="rtl"
            dangerouslySetInnerHTML={{ __html: episode.cover.titleHtml }}
          />
        </div>
      )}
      {!playing && (
        <button className={styles.bigPlay} aria-label="Play film" onClick={onToggle}>
          <Play fill="white" strokeWidth={1} size={32} />
        </button>
      )}
      <div className={styles.controls}>
        <input
          type="range"
          aria-label="Seek"
          min="0"
          max={total}
          step="0.01"
          value={time}
          onChange={(e) => onSeek(+e.target.value)}
          style={{
            background: `linear-gradient(90deg,var(--accent) ${(time / total) * 100}%,#ffffff59 0)`,
          }}
        />
        <div className={styles.buttons}>
          <button onClick={onToggle} title={playing ? "Pause" : "Play"}>
            {playing ? <Pause fill="white" /> : <Play fill="white" />}
          </button>
          <span className={styles.time}>
            {clock(time)} <span>/</span> {clock(total)}
          </span>
          <div className={styles.right}>
            <button className={styles.rate} title="Playback speed" onClick={onRate}>
              {rate}×
            </button>
            <button
              className={cc ? styles.on : ""}
              onClick={onToggleCaptions}
              title="Toggle captions"
            >
              <Captions />
            </button>
            <button
              title="Fullscreen"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : screen.current?.requestFullscreen()
              }
            >
              <Maximize />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
