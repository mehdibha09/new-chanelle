"use client";
import styles from "@/studio/components/Dialog.module.css";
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
      <button className={styles.option} onClick={onRecord}>
        <Film />
        Record video <small>Real time</small>
      </button>
      <button className={styles.option} onClick={onCaptions}>
        <Subtitles />
        Arabic captions <small>SRT</small>
      </button>
    </>
  );
}
