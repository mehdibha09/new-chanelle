"use client";
import { Film, Subtitles } from "lucide-react";
import { clock } from "@/studio/utils";

export function ExportDialog({
  total,
  cc,
  clipCount,
  onRecord,
  onCaptions,
}: {
  total: number;
  cc: boolean;
  clipCount: number;
  onRecord: () => void;
  onCaptions: () => void;
}) {
  return (
    <>
      <h2>Export project</h2>
      <p>
        1080p · {clock(total)} · Captions {cc ? "on" : "off"} · Audio{" "}
        {clipCount
          ? `${clipCount} ${clipCount === 1 ? "clip" : "clips"}`
          : "off"}
      </p>
      <button className="option" onClick={onRecord}>
        <Film />
        Record video <small>Real time</small>
      </button>
      <button className="option" onClick={onCaptions}>
        <Subtitles />
        Arabic captions <small>SRT</small>
      </button>
    </>
  );
}
