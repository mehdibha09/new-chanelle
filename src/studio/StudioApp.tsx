"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CircleHelp } from "lucide-react";
import type { EpisodeDefinition } from "@/engine/types";
import { createRenderer } from "@/engine/renderer";
import { createTimeline } from "@/engine/timeline";
import { buildSrtBlob } from "@/engine/captions";
import { drawPreview } from "@/studio/preview";
import { assetSrc, save } from "@/studio/utils";
import { startAudio, stopAudio } from "@/studio/audio/audio";
import { AddSoundDialog } from "@/studio/audio/AddSoundDialog";
import { AudioPanel } from "@/studio/audio/AudioPanel";
import { StudioHeader } from "@/studio/components/StudioHeader";
import { FilmStage } from "@/studio/components/FilmStage";
import { CaptionsPanel } from "@/studio/components/CaptionsPanel";
import Timeline from "@/studio/components/Timeline";
import { Dialog } from "@/studio/components/Dialog";
import { ExportDialog } from "@/studio/components/dialogs/ExportDialog";
import { RecordDialog } from "@/studio/components/dialogs/RecordDialog";
import { NotesDialog } from "@/studio/components/dialogs/NotesDialog";
import { RenameDialog } from "@/studio/components/dialogs/RenameDialog";
import { usePlayback } from "@/studio/hooks/usePlayback";
import { useRecorder } from "@/studio/hooks/useRecorder";
import { useAudioClips } from "@/studio/hooks/useAudioClips";
import styles from "@/studio/StudioApp.module.css";
import shared from "@/studio/styles/shared.module.css";

export function StudioApp({ episode }: { episode: EpisodeDefinition }) {
  const [pilot, setPilot] = useState("");
  const [dialog, setDialog] = useState("");
  const [name, setName] = useState(episode.studio.projectName);
  const [cc, setCC] = useState(true);
  const [size, setSize] = useState(52);
  const [pace, setPace] = useState(1);
  const [rate, setRate] = useState(1);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"captions" | "audio">("captions");
  const canvas = useRef<HTMLCanvasElement>(null);

  const renderer = useMemo(() => createRenderer(episode), [episode]);
  const track = useMemo(
    () => createTimeline(episode.narration, pace),
    [episode, pace],
  );

  const recorder = useRecorder({
    canvasRef: canvas,
    exportName: name,
    onStart: () => {
      playback.reset();
      setDialog("");
    },
    onDrawFirstFrame: () =>
      drawPreview(
        canvas.current!,
        renderer,
        episode.narration,
        track,
        0,
        cc,
        size,
      ),
    onError: (message) => {
      setError(message);
      setDialog("error");
    },
    onCancel: () => playback.pause(),
    onFinish: () => playback.pause(),
  });

  const playback = usePlayback({
    total: track.total,
    rate,
    ready: true,
    recording: recorder.recording,
    keyboardBlocked: Boolean(dialog || recorder.recording || pilot),
    onDraw: (t) =>
      drawPreview(
        canvas.current!,
        renderer,
        episode.narration,
        track,
        t,
        cc,
        size,
      ),
    onFinish: () => {
      if (recorder.recording) recorder.finishExport();
    },
  });

  const audio = useAudioClips({
    total: track.total,
    positionRef: playback.position,
    onAdded: () => {
      setTab("audio");
      setDialog("");
    },
    onLoaded: () => setTab("audio"),
  });

  useEffect(() => {
    const url = new URLSearchParams(location.search);
    if (url.get("episode") === "EP000") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPilot("/episodes/EP000-bridge-load-test/player.html" + location.search);
      return;
    }
    setName(localStorage.getItem("bridgeTitle") || episode.studio.projectName);
  }, [episode]);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialog("");
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);

  useEffect(() => {
    if (canvas.current && !playback.playing)
      drawPreview(
        canvas.current,
        renderer,
        episode.narration,
        track,
        playback.time,
        cc,
        size,
      );
  }, [
    playback.playing,
    playback.time,
    cc,
    size,
    track,
    renderer,
    episode.narration,
  ]);

  useEffect(() => {
    if (!playback.playing) return;
    const scale = recorder.recording ? 1 : rate;
    void startAudio(
      audio.clips,
      playback.position.current,
      scale,
      track.total,
      recorder.recording ? recorder.recordDestRef.current : null,
    );
    return () => stopAudio();
  }, [
    playback.playing,
    track,
    rate,
    recorder.recording,
    recorder.recordDestRef,
    audio.clips,
    playback.position,
  ]);

  function changePace(nextPace: number) {
    audio.clampClips(createTimeline(episode.narration, nextPace).total);
    playback.reset();
    setPace(nextPace);
  }

  function exportVideo() {
    if (recorder.startExport(audio.clips.length > 0)) playback.play();
  }

  const active = track.cues.find((c) => c.end > playback.time);

  if (pilot)
    return (
      <iframe
        className={styles.pilot}
        src={pilot}
        title="Bridge load test"
        allowFullScreen
      />
    );

  return (
    <>
      <StudioHeader
        name={name}
        onRename={() => setDialog("rename")}
        onNotes={() => setDialog("notes")}
        onExport={() => {
          playback.pause();
          setDialog("export");
        }}
      />
      <main className={`${shared.wrap} ${styles.main}`}>
        <div className={styles.workspace}>
          <FilmStage
            episode={episode}
            poster={assetSrc(episode.assets.poster)}
            time={playback.time}
            total={track.total}
            playing={playback.playing}
            cc={cc}
            rate={rate}
            canvasRef={canvas}
            onToggle={playback.toggle}
            onSeek={playback.seek}
            onRate={() =>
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
            onToggleCaptions={() => setCC(!cc)}
          />
          <aside className={`${styles.aside} ${shared.card}`}>
            <div className={styles.tabs} role="tablist" aria-label="Studio panels">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "captions"}
                className={tab === "captions" ? styles.active : ""}
                onClick={() => setTab("captions")}
              >
                Captions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "audio"}
                className={tab === "audio" ? styles.active : ""}
                onClick={() => setTab("audio")}
              >
                Audio{audio.clips.length ? ` · ${audio.clips.length}` : ""}
              </button>
            </div>
            {tab === "captions" ? (
              <CaptionsPanel
                track={track}
                active={active}
                cc={cc}
                size={size}
                pace={pace}
                onToggleCaptions={() => setCC(!cc)}
                onPace={changePace}
                onSize={setSize}
                onSeek={playback.seek}
                onDownload={() =>
                  save(buildSrtBlob(track), episode.studio.srtName)
                }
              />
            ) : (
              <AudioPanel
                clips={audio.clips}
                total={track.total}
                selected={audio.selectedClip}
                notice={audio.notice}
                warning={audio.warning}
                onSelect={audio.setSelectedClip}
                onUpdate={audio.updateClip}
                onDelete={audio.deleteClip}
                onAddClick={() => {
                  playback.pause();
                  audio.setNotice("");
                  setDialog("add");
                }}
              />
            )}
          </aside>
        </div>
        <Timeline
          track={track}
          time={playback.time}
          playing={playback.playing}
          seek={playback.seek}
          toggle={playback.toggle}
          ready
          clips={audio.clips}
          selectedClip={audio.selectedClip}
          onSelectClip={audio.setSelectedClip}
          onUpdateClip={audio.updateClip}
          renderer={renderer}
          poster={assetSrc(episode.assets.poster)}
        />
      </main>
      {(dialog || recorder.recording) && (
        <Dialog
          onClose={recorder.recording ? undefined : () => setDialog("")}
        >
          {recorder.recording ? (
            <RecordDialog
              time={playback.time}
              total={track.total}
              onCancel={recorder.cancelExport}
            />
          ) : dialog === "export" ? (
            <ExportDialog
              total={track.total}
              cc={cc}
              clipCount={audio.clips.length}
              onRecord={exportVideo}
              onCaptions={() =>
                save(buildSrtBlob(track), episode.studio.srtName)
              }
            />
          ) : dialog === "add" ? (
            <AddSoundDialog
              defaultVoiceName={`Voiceover ${audio.clips.length + 1}`}
              onAdd={audio.addClip}
            />
          ) : dialog === "notes" ? (
            <NotesDialog studio={episode.studio} />
          ) : dialog === "rename" ? (
            <RenameDialog
              name={name}
              onSave={(value) => {
                setName(value);
                localStorage.setItem("bridgeTitle", value);
                setDialog("");
              }}
            />
          ) : (
            <>
              <CircleHelp />
              <p>{error}</p>
            </>
          )}
        </Dialog>
      )}
    </>
  );
}
