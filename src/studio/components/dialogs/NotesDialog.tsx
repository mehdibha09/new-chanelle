"use client";
import styles from "@/studio/components/Dialog.module.css";
import { Film, RotateCcw } from "lucide-react";
import type { EpisodeMeta } from "@/engine/types";

export function NotesDialog({ studio }: { studio: EpisodeMeta["studio"] }) {
  return (
    <>
      <h2>Project notes</h2>
      <p>{studio.notesSubtitle}</p>
      <p>{studio.notesBody}</p>
      <a
        className={styles.option}
        href="/episodes/EP001-bridge-from-scratch/index.html"
        target="_blank"
        rel="noreferrer"
      >
        <Film />
        {studio.standaloneLabel}
      </a>
      <a className={styles.option} href="?episode=EP000">
        <RotateCcw />
        Open original pilot
      </a>
    </>
  );
}
