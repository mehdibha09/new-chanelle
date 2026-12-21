"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Square, Upload } from "lucide-react";
import type { AudioKind } from "@/studio/audio/audio";
import styles from "@/studio/audio/AudioPanel.module.css";
import shared from "@/studio/styles/shared.module.css";
import dialogStyles from "@/studio/components/Dialog.module.css";

function formatRecorder(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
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
      <div className={styles.addSwitch} role="tablist" aria-label="Sound source">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "upload"}
          className={mode === "upload" ? styles.active : ""}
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
          className={mode === "record" ? styles.active : ""}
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
        <form className={styles.addForm} onSubmit={addUpload}>
          <label className={styles.filePick}>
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
          <label className={styles.fieldLabel}>
            Name
            <input
              value={uploadName}
              placeholder="Audio name"
              onChange={(e) => setUploadName(e.target.value)}
            />
          </label>
          <label className={styles.fieldLabel}>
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
          {error && <p className={shared.error}>{error}</p>}
          <button
            type="submit"
            className={`${shared.primary} ${shared.generate}`}
            disabled={!file || busy}
          >
            {busy ? "Adding..." : "Add to timeline"}
          </button>
        </form>
      ) : (
        <div className={styles.addForm}>
          {recorded ? (
            <>
              <audio className={styles.recordPreview} controls src={recorded.url} />
              <label className={styles.fieldLabel}>
                Name
                <input
                  value={voiceName}
                  placeholder="Voiceover name"
                  onChange={(e) => setVoiceName(e.target.value)}
                />
              </label>
              {error && <p className={shared.error}>{error}</p>}
              <button
                type="button"
                className={`${shared.primary} ${shared.generate}`}
                disabled={busy}
                onClick={addRecorded}
              >
                {busy ? "Adding..." : "Add voiceover to timeline"}
              </button>
              <button
                type="button"
                className={dialogStyles.secondary}
                disabled={busy}
                onClick={startRecording}
              >
                <Mic />
                Record again
              </button>
            </>
          ) : (
            <div className={styles.recorderBox}>
              <p>
                Record a voiceover from your microphone. The new clip starts at
                the current playhead and you can move or trim it afterwards.
              </p>
              <div className={styles.recTime + (recording ? " " + styles.live : "")}>
                <span className={styles.recDot} />
                {formatRecorder(recordSeconds)}
              </div>
              {error && <p className={shared.error}>{error}</p>}
              {recording ? (
                <button
                  type="button"
                  className={`${shared.primary} ${shared.generate} ${styles.stopRec}`}
                  onClick={stopRecording}
                >
                  <Square fill="currentColor" />
                  Stop recording
                </button>
              ) : (
                <button
                  type="button"
                  className={`${shared.primary} ${shared.generate}`}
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
