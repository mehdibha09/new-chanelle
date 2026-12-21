"use client";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  Save,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Cue, Timeline } from "@/engine/types";
import { clock } from "@/studio/utils";
import { captionKey } from "@/studio/captions";
import styles from "./CaptionsPanel.module.css";
import shared from "@/studio/styles/shared.module.css";

interface CaptionsPanelProps {
  track: Timeline;
  active?: Cue;
  playing: boolean;
  cc: boolean;
  size: number;
  pace: number;
  drafts: Record<string, string>;
  originals: Record<string, string>;
  saving: boolean;
  message: string;
  onToggleCaptions: () => void;
  onPace: (pace: number) => void;
  onSize: (size: number) => void;
  onSeek: (n: number) => void;
  onDraft: (partId: string, text: string) => void;
  onClearDraft: (partId: string) => void;
  onSave: () => void;
  onDiscard: () => void;
  onDownload: () => void;
}

export function CaptionsPanel({
  track,
  active,
  playing,
  cc,
  size,
  pace,
  drafts,
  originals,
  saving,
  message,
  onToggleCaptions,
  onPace,
  onSize,
  onSeek,
  onDraft,
  onClearDraft,
  onSave,
  onDiscard,
  onDownload,
}: CaptionsPanelProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const [follow, setFollow] = useState(true);
  const rows = useRef<Record<string, HTMLButtonElement | null>>({});
  const lines = useMemo(
    () => track.cues.filter((c) => c.text && !c.silent),
    [track],
  );
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return lines;
    return lines.filter(
      (c) =>
        c.text.toLowerCase().includes(needle) ||
        String(c.scene + 1).includes(needle),
    );
  }, [lines, query]);
  const dirty = Object.keys(drafts).length;

  const cue =
    filtered.find((c) => captionKey(c.scene, c.i) === selected) ??
    filtered[0] ??
    lines[0] ??
    undefined;
  const key = cue ? captionKey(cue.scene, cue.i) : "";
  const value = cue ? (drafts[key] ?? cue.text) : "";
  const original = cue ? (originals[key] ?? cue.text) : "";
  const activeKey = active ? captionKey(active.scene, active.i) : "";

  useEffect(() => {
    if (!follow || !playing || !activeKey) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelected(activeKey);
    rows.current[activeKey]?.scrollIntoView({ block: "nearest" });
  }, [activeKey, follow, playing]);

  const position = cue
    ? filtered.findIndex((c) => captionKey(c.scene, c.i) === key)
    : -1;
  const chars = value.replace(/\s/g, "").length;
  const seconds = cue ? Math.max(0.1, cue.end - cue.start) : 0;
  const cps = cue ? chars / seconds : 0;

  function step(delta: number) {
    if (!filtered.length) return;
    const next = Math.min(
      filtered.length - 1,
      Math.max(0, (position < 0 ? 0 : position) + delta),
    );
    const target = filtered[next];
    setSelected(captionKey(target.scene, target.i));
    onSeek(target.start + 0.02);
  }

  return (
    <div className={`${shared.settings} ${styles.captions}`}>
      <div className={shared.sectionTitle}>
        <strong>Arabic captions</strong>
        <button
          className={`${styles.switch} ${cc ? styles.enabled : ""}`}
          onClick={onToggleCaptions}
          aria-label="Show captions"
          aria-pressed={cc}
        >
          <i />
        </button>
      </div>
      <p className={styles.intro}>
        Edit any line here. Changes stay as a local draft until you save them
        into the episode.
      </p>

      <div className={styles.options}>
        <label>
          Pace
          <select value={pace} onChange={(e) => onPace(+e.target.value)}>
            <option value={1}>Relaxed</option>
            <option value={1.25}>Slow</option>
            <option value={1.5}>Extra slow</option>
          </select>
        </label>
        <label>
          Size
          <select value={size} onChange={(e) => onSize(+e.target.value)}>
            <option value={44}>Small</option>
            <option value={52}>Medium</option>
            <option value={62}>Large</option>
          </select>
        </label>
      </div>

      <div className={styles.search}>
        <Search />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search captions"
          aria-label="Search captions"
        />
        {query && (
          <button onClick={() => setQuery("")} aria-label="Clear search">
            <X />
          </button>
        )}
      </div>

      <div className={styles.followRow}>
        <label className={styles.follow}>
          <input
            type="checkbox"
            checked={follow}
            onChange={(e) => setFollow(e.target.checked)}
          />
          <span>Follow playback</span>
        </label>
        {active && (
          <button
            className={styles.liveJump}
            onClick={() => {
              setSelected(activeKey);
              onSeek(active.start + 0.02);
              rows.current[activeKey]?.scrollIntoView({ block: "nearest" });
            }}
          >
            <i /> Live
          </button>
        )}
      </div>

      <div className={styles.lines}>
        {filtered.length === 0 && (
          <div className={styles.empty}>No matching captions.</div>
        )}
        {filtered.map((c) => (
          <button
            key={captionKey(c.scene, c.i)}
            ref={(node) => {
              rows.current[captionKey(c.scene, c.i)] = node;
            }}
            className={`${c === cue ? styles.current : ""} ${c === active ? styles.live : ""}`}
            onClick={() => {
              setSelected(captionKey(c.scene, c.i));
              onSeek(c.start + 0.02);
            }}
          >
            <span>{clock(c.start)}</span>
            <b dir="rtl">{c.text}</b>
            {drafts[captionKey(c.scene, c.i)] !== undefined && (
              <i className={styles.dirty} title="Unsaved edit" />
            )}
          </button>
        ))}
      </div>

      {cue && (
        <div className={styles.editor}>
          <div className={styles.editorHead}>
            <strong>{clock(cue.start)}</strong>
            <span>
              Scene {cue.scene + 1} · line {(cue.i ?? 0) + 1}
            </span>
            <div className={styles.stepButtons}>
              <button
                onClick={() => step(-1)}
                disabled={position <= 0}
                aria-label="Previous caption"
              >
                <ChevronRight />
              </button>
              <button
                onClick={() => step(1)}
                disabled={position >= filtered.length - 1}
                aria-label="Next caption"
              >
                <ChevronLeft />
              </button>
            </div>
            {drafts[key] !== undefined && (
              <em>
                <Check /> edited
              </em>
            )}
          </div>
          <textarea
            dir="rtl"
            value={value}
            onChange={(e) => onDraft(key, e.target.value)}
            rows={3}
            aria-label="Caption text"
          />
          <div className={styles.editorActions}>
            <button
              onClick={() => {
                onDraft(key, original);
                onClearDraft(key);
              }}
              disabled={value === original}
              title="Restore original text"
            >
              <RotateCcw /> Restore
            </button>
            <span className={cps > 20 ? styles.fastRead : ""}>
              {value.length} chars · {cps.toFixed(1)} chars/s
              {cps > 20 ? " · fast" : ""}
            </span>
          </div>
        </div>
      )}

      <div className={styles.saveRow}>
        <button
          className={`${shared.primary} ${shared.generate}`}
          onClick={onSave}
          disabled={saving || dirty === 0}
        >
          <Save />
          {saving
            ? "Saving…"
            : dirty
              ? `Save ${dirty} edit${dirty === 1 ? "" : "s"}`
              : "Save edits"}
        </button>
        <button className={styles.discard} onClick={onDiscard} disabled={!dirty}>
          Discard
        </button>
      </div>
      {message && <p className={styles.message}>{message}</p>}
      <button className={styles.download} onClick={onDownload}>
        <Download /> Download captions · {lines.length} lines
      </button>
    </div>
  );
}
