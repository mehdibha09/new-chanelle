"use client";
import styles from "@/studio/components/Dialog.module.css";
import { ExternalLink, Film, Subtitles } from "lucide-react";
import { clock } from "@/studio/utils";

export function ExportDialog({
  total,
  cc,
  clipCount,
  standaloneUrl,
  onRecord,
  onCaptions,
}: {
  total: number;
  cc: boolean;
  clipCount: number;
  standaloneUrl: string;
  onRecord: () => void;
  onCaptions: () => void;
}) {
  const estimate = Math.max(
    1,
    Math.round(((7_000_000 + 128_000) * total) / 8 / 1_000_000),
  );
  return (
    <>
      <h2>Export project</h2>
      <p>
        1080p · {clock(total)} · Captions {cc ? "on" : "off"} · Audio{" "}
        {clipCount
          ? `${clipCount} ${clipCount === 1 ? "clip" : "clips"}`
          : "off"}
      </p>
      <p className={styles.hint}>
        Estimated video size ≈ {estimate} MB at 7 Mbps. Actual size depends on
        motion and the browser encoder.
      </p>
      <button className={styles.option} onClick={onRecord}>
        <Film />
        Record video <small>Real time</small>
      </button>
      <button className={styles.option} onClick={onCaptions}>
        <Subtitles />
        Arabic captions <small>SRT</small>
      </button>
      <a
        className={styles.option}
        href={standaloneUrl}
        target="_blank"
        rel="noreferrer"
      >
        <ExternalLink />
        Open standalone film <small>New tab</small>
      </a>
    </>
  );
}
