"use client";
import { Download } from "lucide-react";
import type { Cue, Timeline } from "@/engine/types";
import { clock } from "@/studio/utils";

export function CaptionsPanel({
  track,
  active,
  cc,
  size,
  pace,
  onToggleCaptions,
  onPace,
  onSize,
  onSeek,
  onDownload,
}: {
  track: Timeline;
  active?: Cue;
  cc: boolean;
  size: number;
  pace: number;
  onToggleCaptions: () => void;
  onPace: (pace: number) => void;
  onSize: (size: number) => void;
  onSeek: (n: number) => void;
  onDownload: () => void;
}) {
  return (
    <div className="settings captions">
      <div className="sectionTitle">
        <strong>Arabic captions</strong>
        <button
          className={"switch " + (cc ? "enabled" : "")}
          onClick={onToggleCaptions}
          aria-label="Show captions"
          aria-pressed={cc}
        >
          <i />
        </button>
      </div>
      <p>Captions stay on screen until each line finishes.</p>
      <label>
        Reading pace
        <select value={pace} onChange={(e) => onPace(+e.target.value)}>
          <option value={1}>Relaxed</option>
          <option value={1.25}>Slow</option>
          <option value={1.5}>Extra slow</option>
        </select>
      </label>
      <label>
        Text size
        <select value={size} onChange={(e) => onSize(+e.target.value)}>
          <option value={44}>Small</option>
          <option value={52}>Medium</option>
          <option value={62}>Large</option>
        </select>
      </label>
      <div className="lines">
        {track.cues
          .filter((c) => c.text && !c.silent)
          .map((c) => (
            <button
              key={c.start}
              className={c === active ? "current" : ""}
              onClick={() => onSeek(c.start + 0.02)}
            >
              <span>{clock(c.start)}</span>
              <b dir="rtl">{c.text}</b>
            </button>
          ))}
      </div>
      <button className="primary generate" onClick={onDownload}>
        <Download />
        Download captions
      </button>
    </div>
  );
}
