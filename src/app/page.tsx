"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Captions,
  Download,
  FileText,
  ChevronDown,
  Play,
  Pause,
  Maximize,
  Film,
  FolderOpen,
  Subtitles,
  RotateCcw,
  Pencil,
  CircleHelp,
  X,
} from "lucide-react";
import Timeline from "./Timeline";
import {
  AddSoundDialog,
  AUDIO_KIND_LABELS,
  AudioPanel,
} from "./AudioPanel";
import {
  cacheAudioBuffer,
  createRecordingDestination,
  decodeAudio,
  deleteAudioClip,
  ensureAudioBuffer,
  forgetAudioBuffer,
  loadAudioClips,
  saveAudioClip,
  startAudio,
  stopAudio,
  type AudioClip,
  type AudioKind,
} from "./audio";
import { clampClip } from "./audioModel";
import { clock, draw, timeline, save, srt } from "./film";

export default function Studio() {
  const [ready, setReady] = useState(false),
    [pilot, setPilot] = useState(""),
    [dialog, setDialog] = useState(""),
    [name, setName] = useState("Bridge from Scratch");
  const [time, setTime] = useState(0),
    [playing, setPlaying] = useState(false),
    [cc, setCC] = useState(true),
    [size, setSize] = useState(52),
    [pace, setPace] = useState(1),
    [rate, setRate] = useState(1);
  const [error, setError] = useState(""),
    [record, setRecord] = useState(false);
  const [clips, setClips] = useState<AudioClip[]>([]),
    [selectedClip, setSelectedClip] = useState(""),
    [tab, setTab] = useState<"captions" | "audio">("captions"),
    [audioNotice, setAudioNotice] = useState(""),
    [storageWarning, setStorageWarning] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null),
    screen = useRef<HTMLDivElement>(null),
    position = useRef(0),
    recorder = useRef<MediaRecorder | null>(null),
    recordDest = useRef<MediaStreamAudioDestinationNode | null>(null),
    discard = useRef(false);
  const track = useMemo(() => timeline(pace), [pace]);
  function pause() {
    setPlaying(false);
  }
  function seek(n: number) {
    if (record) return;
    position.current = Math.min(track.total, Math.max(0, n));
    setTime(position.current);
    if (playing) {
      pause();
      requestAnimationFrame(() => setPlaying(true));
    }
  }
  function toggle() {
    if (record) return;
    if (playing) {
      pause();
      return;
    }
    if (position.current >= track.total) seek(0);
    setPlaying(true);
  }
  function reset() {
    pause();
    position.current = 0;
    setTime(0);
  }
  function storageText(err: unknown) {
    return err instanceof Error
      ? `Could not save audio locally: ${err.message} Session editing still works.`
      : "Could not save audio locally. Session editing still works.";
  }
  function persistClip(clip: AudioClip) {
    return saveAudioClip(clip).catch((err: unknown) => {
      setStorageWarning(storageText(err));
    });
  }
  function updateClip(id: string, patch: Partial<AudioClip>) {
    setClips((prev) => {
      const current = prev.find((clip) => clip.id === id);
      if (!current) return prev;
      const next = clampClip({ ...current, ...patch }, track.total);
      void persistClip(next);
      return prev.map((clip) => (clip.id === id ? next : clip));
    });
  }
  function deleteClip(id: string) {
    setClips((prev) => prev.filter((clip) => clip.id !== id));
    forgetAudioBuffer(id);
    setSelectedClip((prev) => (prev === id ? "" : prev));
    setAudioNotice("");
    void deleteAudioClip(id).catch((err: unknown) => {
      setStorageWarning(storageText(err));
    });
  }
  async function addClip(blob: Blob, rawName: string, kind: AudioKind) {
    const buffer = await decodeAudio(blob);
    const total = track.total;
    const sourceDuration = buffer.duration;
    const duration = Math.min(sourceDuration, total);
    if (!(duration > 0)) throw new Error("This audio file has no playable length.");
    const start = Math.max(0, Math.min(position.current, total - duration));
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `audio-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const clip: AudioClip = {
      id,
      name: rawName.trim() || "Audio",
      kind,
      start,
      sourceStart: 0,
      duration,
      sourceDuration,
      volume: 0.8,
      blob,
    };
    cacheAudioBuffer(id, buffer);
    setClips((prev) => [...prev, clip]);
    try {
      await saveAudioClip(clip);
    } catch (err) {
      setStorageWarning(storageText(err));
    }
    setSelectedClip(id);
    setTab("audio");
    setAudioNotice(
      `Added: ${clip.name} · ${AUDIO_KIND_LABELS[kind]} · ${clock(clip.start)} – ${clock(clip.start + clip.duration)}`,
    );
    setDialog("");
  }
  function changePace(nextPace: number) {
    const nextTotal = timeline(nextPace).total;
    const next = clips.map((clip) => clampClip(clip, nextTotal));
    const changed = next.some(
      (clip, i) =>
        clip.start !== clips[i].start ||
        clip.duration !== clips[i].duration ||
        clip.sourceStart !== clips[i].sourceStart ||
        clip.volume !== clips[i].volume,
    );
    if (changed) {
      next.forEach((clip, i) => {
        if (
          clip.start !== clips[i].start ||
          clip.duration !== clips[i].duration ||
          clip.sourceStart !== clips[i].sourceStart ||
          clip.volume !== clips[i].volume
        )
          void persistClip(clip);
      });
      setClips(next);
    }
    reset();
    setPace(nextPace);
  }
  useEffect(() => {
    let cancelled = false;
    loadAudioClips()
      .then((list) => {
        if (cancelled) return;
        const fitted = list.map((clip) => clampClip(clip, track.total));
        setClips(fitted);
        fitted.forEach((clip) => {
          void ensureAudioBuffer(clip);
        });
        if (fitted.length) setTab("audio");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setStorageWarning(
          (err instanceof Error ? err.message : "Audio storage is unavailable.") +
            " Sounds added now only last for this session.",
        );
      });
    return () => {
      cancelled = true;
    };
    // Load once on mount; track.total is the initial pace.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const url = new URLSearchParams(location.search);
    if (url.get("episode") === "EP000") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPilot(
        "/episodes/EP000-bridge-load-test/player.html" + location.search,
      );
      return;
    }
    setName(localStorage.getItem("bridgeTitle") || "Bridge from Scratch");
  }, []);
  useEffect(() => {
    let cancelled = false;
    // The engine is a bundled module now, so it always matches this build.
    // Importing it registers window.bridgeFilm.
    import("./filmEngine.js")
      .then(() => {
        if (cancelled) return;
        if (window.bridgeFilm?.scenes?.length) {
          setReady(true);
          return;
        }
        setError("The film engine loaded without registering its scenes.");
        setDialog("error");
      })
      .catch(() => {
        if (cancelled) return;
        setError("The film engine could not be loaded. Reload the page to try again.");
        setDialog("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialog("");
      if (
        dialog ||
        record ||
        pilot ||
        ["INPUT", "BUTTON", "SELECT"].includes(
          (e.target as HTMLElement).tagName,
        )
      )
        return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "ArrowRight") seek(position.current + 5);
      if (e.key === "ArrowLeft") seek(position.current - 5);
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  useEffect(() => {
    if (ready && canvas.current && !playing)
      draw(canvas.current, track, time, cc, size);
  }, [ready, playing, time, cc, size, track]);
  useEffect(() => {
    if (!playing || !ready) return;
    const initial = position.current;
    const start = performance.now() / 1000;
    const scale = record ? 1 : rate;
    let id = 0,
      last = -1;
    const frame = () => {
      const elapsed = performance.now() / 1000 - start;
      const t = Math.min(track.total, initial + elapsed * scale);
      position.current = t;
      if (elapsed - last >= 1 / 35) {
        draw(canvas.current!, track, t, cc, size);
        last = elapsed;
      }
      setTime(t);
      if (t < track.total) id = requestAnimationFrame(frame);
      else {
        pause();
        if (record) {
          stopAudio();
          recorder.current?.stop();
          setRecord(false);
        }
      }
    };
    frame();
    return () => cancelAnimationFrame(id);
  }, [playing, ready, track, cc, size, record, rate]);
  useEffect(() => {
    if (!playing || !ready) return;
    const scale = record ? 1 : rate;
    void startAudio(
      clips,
      position.current,
      scale,
      track.total,
      record ? recordDest.current : null,
    );
    return () => stopAudio();
  }, [playing, ready, track, rate, record, clips]);
  async function exportVideo() {
    try {
      discard.current = false;
      reset();
      setDialog("");
      const hasAudio = clips.length > 0;
      const stream = canvas.current!.captureStream(30);
      if (hasAudio) {
        const dest = createRecordingDestination();
        recordDest.current = dest;
        dest.stream
          .getAudioTracks()
          .forEach((audioTrack) => stream.addTrack(audioTrack));
      } else {
        recordDest.current = null;
      }
      const mime = [
        "video/webm;codecs=vp9,opus",
        "video/webm",
        "video/mp4",
      ].find((x) => MediaRecorder.isTypeSupported(x));
      const options: MediaRecorderOptions = {
        mimeType: mime,
        videoBitsPerSecond: 7000000,
      };
      if (hasAudio) options.audioBitsPerSecond = 128000;
      const r = new MediaRecorder(stream, options);
      recorder.current = r;
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        recordDest.current = null;
        if (!discard.current)
          save(
            new Blob(chunks, { type: r.mimeType }),
            name + (r.mimeType.includes("mp4") ? ".mp4" : ".webm"),
          );
      };
      draw(canvas.current!, track, 0, cc, size);
      r.start(1000);
      setRecord(true);
      setPlaying(true);
    } catch {
      recordDest.current = null;
      setError("Video recording is unavailable. Try Chrome or Edge.");
      setDialog("error");
    }
  }
  const active = track.cues.find((c) => c.end > time);
  if (pilot)
    return (
      <iframe
        className="pilot"
        src={pilot}
        title="Bridge load test"
        allowFullScreen
      />
    );
  return (
    <>
      <header>
        <div className="wrap navbar">
          <div className="brand">
            <div className="mark">
              {[13, 23, 17, 9].map((h) => (
                <i key={h} style={{ height: h }} />
              ))}
            </div>
            Builder Studio
          </div>
          <span className="divider" />
          <button className="project" onClick={() => setDialog("rename")}>
            <FolderOpen size={17} />
            <span>{name}</span>
            <Pencil size={13} />
          </button>
          <div className="right">
            <button className="notes" onClick={() => setDialog("notes")}>
              <FileText size={17} />
              <span>Project notes</span>
            </button>
            <button
              className="primary export"
              onClick={() => {
                pause();
                setDialog("export");
              }}
            >
              <Download size={17} />
              Export
              <ChevronDown size={15} />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className="workspace">
          <div className={"screen" + (playing ? " running" : "")} ref={screen}>
            <canvas width={1920} height={1080} ref={canvas} onClick={toggle} />
            {!time && !playing && (
              <div className="poster" onClick={toggle}>
                <div className="kicker">تحدّي الهندسة</div>
                <h1 dir="rtl">
                  كيف تبني <em>جسراً</em> من الصفر؟
                </h1>
              </div>
            )}
            {!playing && (
              <button
                className="bigPlay"
                aria-label="Play film"
                onClick={toggle}
              >
                <Play fill="white" strokeWidth={1} size={32} />
              </button>
            )}
            <div className="controls">
              <input
                type="range"
                aria-label="Seek"
                min="0"
                max={track.total}
                step="0.01"
                value={time}
                onChange={(e) => seek(+e.target.value)}
                style={{
                  background: `linear-gradient(90deg,var(--accent) ${(time / track.total) * 100}%,#ffffff59 0)`,
                }}
              />
              <div className="buttons">
                <button onClick={toggle} title={playing ? "Pause" : "Play"}>
                  {playing ? <Pause fill="white" /> : <Play fill="white" />}
                </button>
                <span className="time">
                  {clock(time)} <span>/</span> {clock(track.total)}
                </span>
                <div className="right">
                  <button
                    className="rate"
                    title="Playback speed"
                    onClick={() =>
                      setRate(
                        (
                          {
                            1: 1.25,
                            1.25: 1.5,
                            1.5: 2,
                            2: 0.75,
                            0.75: 1,
                          } as Record<number, number>
                        )[rate],
                      )
                    }
                  >
                    {rate}×
                  </button>
                  <button
                    className={cc ? "on" : ""}
                    onClick={() => setCC(!cc)}
                    title="Toggle captions"
                  >
                    <Captions />
                  </button>
                  <button
                    title="Fullscreen"
                    onClick={() =>
                      document.fullscreenElement
                        ? document.exitFullscreen()
                        : screen.current?.requestFullscreen()
                    }
                  >
                    <Maximize />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <aside className="card">
            <div className="tabs" role="tablist" aria-label="Studio panels">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "captions"}
                className={tab === "captions" ? "active" : ""}
                onClick={() => setTab("captions")}
              >
                Captions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "audio"}
                className={tab === "audio" ? "active" : ""}
                onClick={() => setTab("audio")}
              >
                Audio{clips.length ? ` · ${clips.length}` : ""}
              </button>
            </div>
            {tab === "captions" ? (
            <div className="settings captions">
              <div className="sectionTitle">
                <strong>Arabic captions</strong>
                <button
                  className={"switch " + (cc ? "enabled" : "")}
                  onClick={() => setCC(!cc)}
                  aria-label="Show captions"
                  aria-pressed={cc}
                >
                  <i />
                </button>
              </div>
              <p>Captions stay on screen until each line finishes.</p>
              <label>
                Reading pace
                <select
                  value={pace}
                  onChange={(e) => {
                    changePace(+e.target.value);
                  }}
                >
                  <option value={1}>Relaxed</option>
                  <option value={1.25}>Slow</option>
                  <option value={1.5}>Extra slow</option>
                </select>
              </label>
              <label>
                Text size
                <select
                  value={size}
                  onChange={(e) => setSize(+e.target.value)}
                >
                  <option value={44}>Small</option>
                  <option value={52}>Medium</option>
                  <option value={62}>Large</option>
                </select>
              </label>
              <div className="lines">
                {track.cues
                  .filter((c) => c.text)
                  .map((c) => (
                    <button
                      key={c.start}
                      className={c === active ? "current" : ""}
                      onClick={() => {
                        seek(c.start + 0.02);
                      }}
                    >
                      <span>{clock(c.start)}</span>
                      <b dir="rtl">{c.text}</b>
                    </button>
                  ))}
              </div>
              <button className="primary generate" onClick={() => srt(track)}>
                <Download />
                Download captions
              </button>
            </div>
            ) : (
              <AudioPanel
                clips={clips}
                total={track.total}
                selected={selectedClip}
                notice={audioNotice}
                warning={storageWarning}
                onSelect={setSelectedClip}
                onUpdate={updateClip}
                onDelete={deleteClip}
                onAddClick={() => {
                  pause();
                  setAudioNotice("");
                  setDialog("add");
                }}
              />
            )}
          </aside>
        </div>
        <Timeline
          track={track}
          time={time}
          playing={playing}
          seek={seek}
          toggle={toggle}
          ready={ready}
          clips={clips}
          selectedClip={selectedClip}
          onSelectClip={setSelectedClip}
          onUpdateClip={updateClip}
        />
      </main>
      {(dialog || record) && (
        <div
          className="shade"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !record) setDialog("");
          }}
        >
          <section className="modal card" role="dialog" aria-modal="true">
            {!record && (
              <button className="close" onClick={() => setDialog("")}>
                <X />
              </button>
            )}
            {record ? (
              <>
                <h2>
                  Exporting video · {Math.floor((time / track.total) * 100)}%
                </h2>
                <p>
                  Keep this tab visible. {clock(time)} / {clock(track.total)}
                </p>
                <button
                  className="secondary"
                  onClick={() => {
                    discard.current = true;
                    stopAudio();
                    recordDest.current = null;
                    recorder.current?.stop();
                    setRecord(false);
                    pause();
                  }}
                >
                  Cancel export
                </button>
              </>
            ) : dialog === "export" ? (
              <>
                <h2>Export project</h2>
                <p>
                  1080p · {clock(track.total)} · Captions {cc ? "on" : "off"} ·
                  Audio{" "}
                  {clips.length
                    ? `${clips.length} ${clips.length === 1 ? "clip" : "clips"}`
                    : "off"}
                </p>
                <button className="option" onClick={exportVideo}>
                  <Film />
                  Record video <small>Real time</small>
                </button>
                <button className="option" onClick={() => srt(track)}>
                  <Subtitles />
                  Arabic captions <small>SRT</small>
                </button>
              </>
            ) : dialog === "add" ? (
              <AddSoundDialog
                defaultVoiceName={`Voiceover ${clips.length + 1}`}
                onAdd={addClip}
              />
            ) : dialog === "notes" ? (
              <>
                <h2>Project notes</h2>
                <p>Bridge from Scratch · Arabic edition</p>
                <p>
                  The original canyon artwork was sharpened without generating
                  new imagery. Captions have more reading time, and the scene
                  counter is hidden.
                </p>
                <a
                  className="option"
                  href="/episodes/EP001-bridge-from-scratch/index.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Film />
                  Open standalone film
                </a>
                <a className="option" href="?episode=EP000">
                  <RotateCcw />
                  Open original pilot
                </a>
                <a className="option" href="/ep002">
                  <Film />
                  EP.002 tunnel film <small>New</small>
                </a>
              </>
            ) : dialog === "rename" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = String(
                    new FormData(e.currentTarget).get("name"),
                  ).trim();
                  if (v) {
                    setName(v);
                    localStorage.setItem("bridgeTitle", v);
                    setDialog("");
                  }
                }}
              >
                <h2>Project name</h2>
                <input
                  name="name"
                  required
                  maxLength={60}
                  defaultValue={name}
                  autoFocus
                />
                <button className="primary">Save name</button>
              </form>
            ) : (
              <>
                <CircleHelp />
                <p>{error}</p>
                <button
                  className="primary"
                  onClick={() => location.reload()}
                >
                  Reload page
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
