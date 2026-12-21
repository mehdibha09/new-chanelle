"use client";
import {
  ChevronDown,
  Download,
  FileText,
  FolderOpen,
  History,
  Pencil,
  Save,
} from "lucide-react";
import styles from "./StudioHeader.module.css";
import shared from "@/studio/styles/shared.module.css";
import type { EpisodeEntry } from "@/episodes/registry";

export function StudioHeader({
  name,
  entries,
  episodeSlug,
  onSwitchEpisode,
  dirty = 0,
  saving = false,
  onRename,
  onNotes,
  onHistory,
  onExport,
  onSave,
}: {
  name: string;
  entries: EpisodeEntry[];
  episodeSlug: string;
  onSwitchEpisode: (slug: string) => void;
  dirty?: number;
  saving?: boolean;
  onRename: () => void;
  onNotes: () => void;
  onHistory: () => void;
  onExport: () => void;
  onSave: () => void;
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
        <label className={styles.episode} title="Switch episode">
          <span className={styles.srOnly}>Episode</span>
          <select
            value={episodeSlug}
            onChange={(event) => onSwitchEpisode(event.target.value)}
            aria-label="Switch episode"
          >
            {entries.map((entry) => (
              <option key={entry.slug} value={entry.slug}>
                {entry.label} · {entry.title}
                {entry.kind === "legacy" ? " · legacy" : ""}
              </option>
            ))}
          </select>
          <ChevronDown size={14} aria-hidden />
        </label>
        <span className={styles.divider} />
        <button className={styles.project} onClick={onRename}>
          <FolderOpen size={17} />
          <span>{name}</span>
          <Pencil size={13} />
        </button>
        {(dirty > 0 || saving) && (
          <span className={styles.dirty}>
            {saving ? "Saving…" : `${dirty} unsaved`}
          </span>
        )}
        <div className={styles.right}>
          <button
            className={`${styles.save} ${dirty ? styles.saveOn : ""}`}
            onClick={onSave}
            disabled={!dirty || saving}
            title="Save captions and layout to the episode"
          >
            <Save size={16} />
            <span>Save</span>
          </button>
          <button className={styles.notes} onClick={onHistory}>
            <History size={17} />
            <span>History</span>
          </button>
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
