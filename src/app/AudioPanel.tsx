"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Music, Plus, Square, Trash2, Upload, Volume2 } from "lucide-react";
import type { AudioClip, AudioKind } from "./audio";
import { clock } from "./film";

export const AUDIO_KIND_LABELS: Record<AudioKind, string> = {
  music: "Music",
  sfx: "SFX",
  voice: "Voiceover",
};

function formatRecorder(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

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

export function AddSoundDialog({
  defaultVoiceName,
  onAdd,
}: {
  defaultVoiceName: string;
  onAdd: (blob: Blob, name: string, kind: AudioKind) => Promise<void>;
}) {
  const [mode, setMode] = useState<"upload" | "record">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [uploadName, setUploadName] = useState("");
  const [uploadKind, setUploadKind] = useState<AudioKind>("music");
  const [recording, setRecording] = useState(false);
  const [recorded, setRecorded] = useState<{ blob: Blob; url: string } | null>(
    null,
  );
  const [voiceName, setVoiceName] = useState(defaultVoiceName);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const recordedUrlRef = useRef("");

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (recordedUrlRef.current)
        URL.revokeObjectURL(recordedUrlRef.current);
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== "inactive") {
        recorder.onstop = null;
        try {
          recorder.stop();
        } catch {
          // Recorder already stopped.
        }
      }
    },
    [],
  );

  function chooseFile(next: File | null) {
    setError("");
    setFile(next);
    if (next) setUploadName(next.name.replace(/\.[^.]+$/, ""));
  }

  async function addUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file || busy) return;
    setError("");
    setBusy(true);
    try {
      await onAdd(file, uploadName.trim() || file.name, uploadKind);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add this audio file.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function startRecording() {
    if (recording) return;
    setError("");
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError("Microphone recording is unavailable in this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
        recordedUrlRef.current = "";
      }
      setRecorded(null);
      const candidates = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ];
      const mime = candidates.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );
      const recorder = mime
        ? new MediaRecorder(stream, { mimeType: mime })
        : new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        stream.getTracks().forEach((track) => track.stop());
        if (streamRef.current === stream) streamRef.current = null;
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        if (!blob.size) {
          setRecording(false);
          setError("No audio was recorded. Please try again.");
          return;
        }
        const url = URL.createObjectURL(blob);
        recordedUrlRef.current = url;
        setRecorded({ blob, url });
        setRecording(false);
      };
      recorder.start(200);
      startedAtRef.current = performance.now();
      setRecordSeconds(0);
      setRecording(true);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((performance.now() - startedAtRef.current) / 1000);
      }, 200);
    } catch (err) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setRecording(false);
      setError(
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Microphone permission was denied. Allow access in your browser and try again."
          : "Could not start microphone recording. Check that a microphone is connected.",
      );
    }
  }

  function stopRecording() {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
  }

  async function addRecorded() {
    if (!recorded || busy) return;
    setError("");
    setBusy(true);
    try {
      await onAdd(recorded.blob, voiceName.trim() || "Voiceover", "voice");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add this recording.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h2>Add sound</h2>
      <div className="addSwitch" role="tablist" aria-label="Sound source">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "upload"}
          className={mode === "upload" ? "active" : ""}
          onClick={() => {
            setMode("upload");
            setError("");
          }}
        >
          <Upload />
          Upload file
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "record"}
          className={mode === "record" ? "active" : ""}
          onClick={() => {
            setMode("record");
            setError("");
          }}
        >
          <Mic />
          Record voiceover
        </button>
      </div>
      {mode === "upload" ? (
        <form className="addForm" onSubmit={addUpload}>
          <label className="filePick">
            <Upload />
            <span>
              {file ? file.name : "Choose an audio file (MP3, WAV, M4A, OGG)"}
            </span>
            <input
              type="file"
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              onChange={(e) => chooseFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <label className="fieldLabel">
            Name
            <input
              value={uploadName}
              placeholder="Audio name"
              onChange={(e) => setUploadName(e.target.value)}
            />
          </label>
          <label className="fieldLabel">
            Kind
            <select
              value={uploadKind}
              onChange={(e) => setUploadKind(e.target.value as AudioKind)}
            >
              <option value="music">Music</option>
              <option value="sfx">SFX</option>
              <option value="voice">Voiceover</option>
            </select>
          </label>
          {error && <p className="error">{error}</p>}
          <button
            type="submit"
            className="primary generate"
            disabled={!file || busy}
          >
            {busy ? "Adding..." : "Add to timeline"}
          </button>
        </form>
      ) : (
        <div className="addForm">
          {recorded ? (
            <>
              <audio className="recordPreview" controls src={recorded.url} />
              <label className="fieldLabel">
                Name
                <input
                  value={voiceName}
                  placeholder="Voiceover name"
                  onChange={(e) => setVoiceName(e.target.value)}
                />
              </label>
              {error && <p className="error">{error}</p>}
              <button
                type="button"
                className="primary generate"
                disabled={busy}
                onClick={addRecorded}
              >
                {busy ? "Adding..." : "Add voiceover to timeline"}
              </button>
              <button
                type="button"
                className="secondary"
                disabled={busy}
                onClick={startRecording}
              >
                <Mic />
                Record again
              </button>
            </>
          ) : (
            <div className="recorderBox">
              <p>
                Record a voiceover from your microphone. The new clip starts at
                the current playhead and you can move or trim it afterwards.
              </p>
              <div className={"recTime" + (recording ? " live" : "")}>
                <span className="recDot" />
                {formatRecorder(recordSeconds)}
              </div>
              {error && <p className="error">{error}</p>}
              {recording ? (
                <button
                  type="button"
                  className="primary generate stopRec"
                  onClick={stopRecording}
                >
                  <Square fill="currentColor" />
                  Stop recording
                </button>
              ) : (
                <button
                  type="button"
                  className="primary generate"
                  onClick={startRecording}
                >
                  <Mic />
                  Start recording
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
