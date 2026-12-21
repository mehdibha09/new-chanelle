"use client";
import styles from "@/studio/components/Dialog.module.css";
import { clock } from "@/studio/utils";

export function RecordDialog({
  time,
  total,
  onCancel,
}: {
  time: number;
  total: number;
  onCancel: () => void;
}) {
  return (
    <>
      <h2>Exporting video · {Math.floor((time / total) * 100)}%</h2>
      <p>
        Keep this tab visible. {clock(time)} / {clock(total)}
      </p>
      <button className={styles.secondary} onClick={onCancel}>
        Cancel export
      </button>
    </>
  );
}
