"use client";
import { Music, Plus, Trash2, Volume2 } from "lucide-react";
import type { AudioClip, AudioKind } from "@/studio/audio/audio";
import { clock } from "@/studio/utils";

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
}) {
  return (
    <div className="settings audioPanel">
      <div className="sectionTitle">
        <strong>Audio</strong>
        <span className="audioCount">
          <Music />
          {clips.length} {clips.length === 1 ? "clip" : "clips"}
        </span>
      </div>
      <p>
        Add music, sound effects or voiceover. Everything added shows up here
        and on the Audio track.
      </p>
      {warning && <p className="error">{warning}</p>}
      <button
        type="button"
        className="primary generate addSound"
        onClick={onAddClick}
      >
        <Plus />
        Add sound
      </button>
      {notice && <p className="audioNotice">{notice}</p>}
      {!clips.length ? (
        <div className="audioEmpty">
          <Music />
          <strong>No sounds yet</strong>
          <span>Upload an audio file or record a voiceover to begin.</span>
        </div>
      ) : (
        <div className="audioList">
          {clips.map((clip) => (
            <div
              key={clip.id}
              className={
                "audioItem " +
                clip.kind +
                (selected === clip.id ? " selected" : "")
              }
              onClick={() => onSelect(clip.id)}
            >
              <div className="audioHead">
                <span className={"kindDot " + clip.kind} />
                <strong title={clip.name}>{clip.name || "Audio"}</strong>
                <span className={"kindBadge " + clip.kind}>
                  {AUDIO_KIND_LABELS[clip.kind]}
                </span>
                <button
                  type="button"
                  className="iconButton"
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
              <div className="audioMeta">
                <span>
                  {clock(clip.start)} – {clock(clip.start + clip.duration)}
                </span>
                <span>{clip.duration.toFixed(1)}s</span>
              </div>
              <label className="audioField">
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
              <div className="audioRow">
                <label className="audioField">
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
                <label className="audioField">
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
              <label className="audioField volumeField">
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
