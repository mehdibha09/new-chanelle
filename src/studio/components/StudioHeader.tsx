"use client";
import { ChevronDown, Download, FileText, FolderOpen, Pencil } from "lucide-react";
import styles from "./StudioHeader.module.css";
import shared from "@/studio/styles/shared.module.css";

export function StudioHeader({
  name,
  onRename,
  onNotes,
  onExport,
}: {
  name: string;
  onRename: () => void;
  onNotes: () => void;
  onExport: () => void;
}) {
  return (
    <header className={styles.header}>
      <div className={`${shared.wrap} ${styles.navbar}`}>
        <div className={styles.brand}>
          <div className={styles.mark}>
            {[13, 23, 17, 9].map((h) => (
              <i key={h} style={{ height: h }} />
            ))}
          </div>
          Builder Studio
        </div>
        <span className={styles.divider} />
        <button className={styles.project} onClick={onRename}>
          <FolderOpen size={17} />
          <span>{name}</span>
          <Pencil size={13} />
        </button>
        <div className={styles.right}>
          <button className={styles.notes} onClick={onNotes}>
            <FileText size={17} />
            <span>Project notes</span>
          </button>
          <button className={`${shared.primary} ${styles.export}`} onClick={onExport}>
            <Download size={17} />
            Export
            <ChevronDown size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
