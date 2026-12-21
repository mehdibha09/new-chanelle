"use client";
import { useRef } from "react";
import {
  Captions,
  Maximize,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { ComponentTransform } from "@/engine/layout";
import type { ComponentBox } from "@/engine/renderer";
import type { EpisodeMeta } from "@/engine/types";
import { clock } from "@/studio/utils";
import styles from "./FilmStage.module.css";

interface FilmStageProps {
  episode: EpisodeMeta;
  poster: string;
  time: number;
  total: number;
  playing: boolean;
  cc: boolean;
  rate: number;
  editMode: boolean;
  selectedId: string;
  selectionBox: ComponentBox | null;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onToggle: () => void;
  onSeek: (n: number) => void;
  onRate: () => void;
  onToggleCaptions: () => void;
  onRestart: () => void;
  onEditMode: (value: boolean) => void;
  onPick: (
    x: number,
    y: number,
  ) => { id: string; transform: ComponentTransform } | null;
  onTransformPreview: (id: string, patch: ComponentTransform) => void;
  onTransformCommit: () => void;
}

export function FilmStage({
  episode,
  poster,
  time,
  total,
  playing,
  cc,
  rate,
  editMode,
  selectedId,
  selectionBox,
  canvasRef,
  onToggle,
  onSeek,
  onRate,
  onToggleCaptions,
  onRestart,
  onEditMode,
  onPick,
  onTransformPreview,
  onTransformCommit,
}: FilmStageProps) {
  const screen = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    id: string;
    x: number;
    y: number;
    dx: number;
    dy: number;
  } | null>(null);
  const previewFrame = useRef(0);
  const pendingPreview = useRef<{
    id: string;
    patch: ComponentTransform;
  } | null>(null);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 1920,
      y: ((e.clientY - rect.top) / rect.height) * 1080,
    };
  }

  function pointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!editMode) {
      onToggle();
      return;
    }
    e.preventDefault();
    const at = point(e);
    const hit = onPick(at.x, at.y);
    if (!hit) {
      drag.current = null;
      return;
    }
    drag.current = {
      id: hit.id,
      x: at.x,
      y: at.y,
      dx: hit.transform.dx ?? 0,
      dy: hit.transform.dy ?? 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function pointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const current = drag.current;
    if (!editMode || !current) return;
    const at = point(e);
    pendingPreview.current = {
      id: current.id,
      patch: {
        dx: Math.round(current.dx + at.x - current.x),
        dy: Math.round(current.dy + at.y - current.y),
      },
    };
    if (previewFrame.current) return;
    previewFrame.current = requestAnimationFrame(() => {
      previewFrame.current = 0;
      const pending = pendingPreview.current;
      if (pending) onTransformPreview(pending.id, pending.patch);
    });
  }

  function pointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!editMode || !drag.current) return;
    if (previewFrame.current) {
      cancelAnimationFrame(previewFrame.current);
      previewFrame.current = 0;
    }
    const pending = pendingPreview.current;
    pendingPreview.current = null;
    if (pending) {
      onTransformPreview(pending.id, pending.patch);
      requestAnimationFrame(onTransformCommit);
    } else {
      onTransformCommit();
    }
    drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    <div
      className={
        styles.screen +
        (playing ? " " + styles.running : "") +
        (editMode ? " " + styles.editing : "")
      }
      ref={screen}
    >
      <div className={styles.frame}>
        <canvas
          width={1920}
          height={1080}
          aria-label="Film preview"
          ref={canvasRef}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={pointerUp}
          onPointerCancel={pointerUp}
        />
        {editMode && (
          <div className={styles.editBar}>
            <MousePointer2 />
            <span>Layout mode · click a layer, then drag it</span>
            <button onClick={() => onEditMode(false)}>Done</button>
          </div>
        )}
        {editMode && selectionBox && selectedId && (
          <div
            className={styles.selection}
            style={{
              left: `${(selectionBox.x / 1920) * 100}%`,
              top: `${(selectionBox.y / 1080) * 100}%`,
              width: `${(selectionBox.width / 1920) * 100}%`,
              height: `${(selectionBox.height / 1080) * 100}%`,
            }}
          >
            <i />
          </div>
        )}
        {!time && !playing && !editMode && (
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
        {!playing && !editMode && (
          <button
            className={styles.bigPlay}
            aria-label="Play film"
            onClick={onToggle}
          >
            <Play fill="white" strokeWidth={1} size={32} />
          </button>
        )}
      </div>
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
          <button onClick={onRestart} title="Restart">
            <RotateCcw />
          </button>
          <span className={styles.time}>
            {clock(time)} <span>/</span> {clock(total)}
          </span>
          <div className={styles.right}>
            <button
              className={editMode ? styles.on : ""}
              onClick={() => onEditMode(!editMode)}
              title="Edit layout"
              aria-pressed={editMode}
            >
              <MousePointer2 />
            </button>
            <button
              className={styles.rate}
              title="Playback speed"
              onClick={onRate}
            >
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
