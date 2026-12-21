"use client";
import { Music, Plus, Redo2, Trash2, Undo2, Volume2 } from "lucide-react";
import type { AudioClip, AudioKind } from "@/studio/audio/audio";
import { clock } from "@/studio/utils";
import styles from "@/studio/audio/AudioPanel.module.css";
import shared from "@/studio/styles/shared.module.css";

export const AUDIO_KIND_LABELS: Record<AudioKind, string> = {
  music: "Music",
  sfx: "SFX",
  voice: "Voiceover",
};

export function AudioPanel({
  clips,
  total,
  selected,
  notice,
  warning,
  onSelect,
  onUpdate,
  onDelete,
  onAddClick,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
}: {
  clips: AudioClip[];
  total: number;
  selected: string;
  notice: string;
  warning: string;
  onSelect: (id: string) => void;
  onUpdate: (id: string, patch: Partial<AudioClip>) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
}) {
  return (
    <div className={`${shared.settings} ${styles.audioPanel}`}>
      <div className={shared.sectionTitle}>
        <strong>Audio</strong>
        <span className={styles.audioCount}>
          <Music />
          {clips.length} {clips.length === 1 ? "clip" : "clips"}
        </span>
      </div>
      <div className={styles.historyRow}>
        <button
          type="button"
          className={styles.historyButton}
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo audio edit"
        >
          <Undo2 />
          Undo
        </button>
        <button
          type="button"
          className={styles.historyButton}
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo audio edit"
        >
          <Redo2 />
          Redo
        </button>
      </div>
      <p>
        Add music, sound effects or voiceover. Everything added shows up here
        and on the Audio track.
      </p>
      {warning && <p className={shared.error}>{warning}</p>}
      <button
        type="button"
        className={`${shared.primary} ${shared.generate} ${styles.addSound}`}
        onClick={onAddClick}
      >
        <Plus />
        Add sound
      </button>
      {notice && <p className={styles.audioNotice}>{notice}</p>}
      {!clips.length ? (
        <div className={styles.audioEmpty}>
          <Music />
          <strong>No sounds yet</strong>
          <span>Upload an audio file or record a voiceover to begin.</span>
        </div>
      ) : (
        <div className={styles.audioList}>
          {clips.map((clip) => (
            <div
              key={clip.id}
              className={
                styles.audioItem + " " +
                styles[clip.kind] +
                (selected === clip.id ? " " + styles.selected : "")
              }
              onClick={() => onSelect(clip.id)}
            >
              <div className={styles.audioHead}>
                <span className={styles.kindDot + " " + styles[clip.kind]} />
                <strong title={clip.name}>{clip.name || "Audio"}</strong>
                <span className={styles.kindBadge + " " + styles[clip.kind]}>
                  {AUDIO_KIND_LABELS[clip.kind]}
                </span>
                <button
                  type="button"
                  className={styles.iconButton}
                  title="Delete audio"
                  aria-label={`Delete ${clip.name || "audio"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(clip.id);
                  }}
                >
                  <Trash2 />
                </button>
              </div>
              <div className={styles.audioMeta}>
                <span>
                  {clock(clip.start)} – {clock(clip.start + clip.duration)}
                </span>
                <span>{clip.duration.toFixed(1)}s</span>
              </div>
              <label className={styles.audioField}>
                Name
                <input
                  value={clip.name}
                  placeholder="Audio name"
                  onChange={(e) => onUpdate(clip.id, { name: e.target.value })}
                  onBlur={(e) => {
                    if (!e.target.value.trim())
                      onUpdate(clip.id, { name: "Audio" });
                  }}
                />
              </label>
              <div className={styles.audioRow}>
                <label className={styles.audioField}>
                  Kind
                  <select
                    value={clip.kind}
                    onChange={(e) =>
                      onUpdate(clip.id, { kind: e.target.value as AudioKind })
                    }
                  >
                    <option value="music">Music</option>
                    <option value="sfx">SFX</option>
                    <option value="voice">Voiceover</option>
                  </select>
                </label>
                <label className={styles.audioField}>
                  Start (s)
                  <input
                    type="number"
                    min={0}
                    max={Math.max(0, total - clip.duration)}
                    step={0.1}
                    value={Number(clip.start.toFixed(2))}
                    onChange={(e) =>
                      onUpdate(clip.id, { start: Number(e.target.value) })
                    }
                  />
                </label>
              </div>
              <label className={`${styles.audioField} ${styles.volumeField}`}>
                <span>
                  <Volume2 />
                  Volume
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(clip.volume * 100)}
                  onChange={(e) =>
                    onUpdate(clip.id, { volume: Number(e.target.value) / 100 })
                  }
                />
                <b>{Math.round(clip.volume * 100)}%</b>
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
