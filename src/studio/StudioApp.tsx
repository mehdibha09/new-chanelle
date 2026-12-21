"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { CircleHelp } from "lucide-react";
import type { EpisodeDefinition } from "@/engine/types";
import type { EpisodeEntry } from "@/episodes/registry";
import { createRenderer } from "@/engine/renderer";
import { createTimeline, sceneIndexAt, sourceTime } from "@/engine/timeline";
import { buildSrtBlob } from "@/engine/captions";
import {
  componentTransform,
  removeComponentTransform,
  resetCamera,
  setComponentTransform,
  setSceneCamera,
  type ComponentTransform,
} from "@/engine/layout";
import { drawPreview } from "@/studio/preview";
import { mergeInspections } from "@/studio/inspection";
import { assetSrc, save } from "@/studio/utils";
import { applyCaptionDrafts, captionKey } from "@/studio/captions";
import { startAudio, stopAudio } from "@/studio/audio/audio";
import { AddSoundDialog } from "@/studio/audio/AddSoundDialog";
import { AudioPanel } from "@/studio/audio/AudioPanel";
import { StudioHeader } from "@/studio/components/StudioHeader";
import { FilmStage } from "@/studio/components/FilmStage";
import { CaptionsPanel } from "@/studio/components/CaptionsPanel";
import { LayoutPanel } from "@/studio/components/LayoutPanel";
import Timeline from "@/studio/components/Timeline";
import { Dialog } from "@/studio/components/Dialog";
import { ExportDialog } from "@/studio/components/dialogs/ExportDialog";
import { RecordDialog } from "@/studio/components/dialogs/RecordDialog";
import { NotesDialog } from "@/studio/components/dialogs/NotesDialog";
import { HistoryDialog } from "@/studio/components/dialogs/HistoryDialog";
import { RenameDialog } from "@/studio/components/dialogs/RenameDialog";
import { usePlayback } from "@/studio/hooks/usePlayback";
import { useRecorder } from "@/studio/hooks/useRecorder";
import { useAudioClips } from "@/studio/hooks/useAudioClips";
import { useLayoutHistory } from "@/studio/hooks/useLayoutHistory";
import { useCaptionDrafts } from "@/studio/hooks/useCaptionDrafts";
import { usePersistentState } from "@/studio/hooks/usePersistentState";
import styles from "@/studio/StudioApp.module.css";
import shared from "@/studio/styles/shared.module.css";

type Tab = "captions" | "layout" | "audio";
const parseBoolean = (value: unknown) =>
  typeof value === "boolean" ? value : null;
const parseSize = (value: unknown): number | null =>
  value === 44 || value === 52 || value === 62 ? value : null;
const parsePace = (value: unknown): number | null =>
  value === 1 || value === 1.25 || value === 1.5 ? value : null;
const parseTab = (value: unknown) =>
  value === "captions" || value === "layout" || value === "audio"
    ? (value as Tab)
    : null;

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function StudioApp({
  episode,
  entries,
}: {
  episode: EpisodeDefinition;
  entries: EpisodeEntry[];
}) {
  const [pilot, setPilot] = useState("");
  const [dialog, setDialog] = useState("");
  const [name, setName] = useState(episode.studio.projectName);
  const [rate, setRate] = useState(1);
  const [error, setError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [selectedId, setSelectedId] = useState("");
  const [inspection, setInspection] = useState<
    ReturnType<ReturnType<typeof createRenderer>["inspect"]> | null
  >(null);
  const [frameInspection, setFrameInspection] = useState<
    ReturnType<ReturnType<typeof createRenderer>["inspect"]> | null
  >(null);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [dragging, setDragging] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dragStarted = useRef(false);
  const saveEditsRef = useRef<() => Promise<void>>(async () => {});

  const [cc, setCC] = usePersistentState(
    `builder-studio:cc:${episode.slug}`,
    true,
    parseBoolean,
  );
  const [size, setSize] = usePersistentState(
    `builder-studio:size:${episode.slug}`,
    52,
    parseSize,
  );
  const [pace, setPace] = usePersistentState(
    `builder-studio:pace:${episode.slug}`,
    1,
    parsePace,
  );
  const [tab, setTab] = usePersistentState<Tab>(
    `builder-studio:tab:${episode.slug}`,
    "captions",
    parseTab,
  );

  const [savedNarration, setSavedNarration] = useState(episode.narration);
  const originals = useMemo(() => {
    const map: Record<string, string> = {};
    for (const scene of savedNarration.scenes)
      for (const [index, beat] of scene.beats.entries())
        map[captionKey(scene.i, index)] = beat.text;
    return map;
  }, [savedNarration]);

  const layoutHistory = useLayoutHistory({
    slug: episode.slug,
    initialLayout: episode.layout,
  });
  const captions = useCaptionDrafts({
    slug: episode.slug,
    originals,
  });
  const narration = useMemo(
    () => applyCaptionDrafts(savedNarration, captions.drafts),
    [savedNarration, captions.drafts],
  );
  const renderer = useMemo(
    () => createRenderer({ ...episode, narration }),
    [episode, narration],
  );
  const track = useMemo(
    () => createTimeline(narration, pace),
    [narration, pace],
  );

  useEffect(() => {
    renderer.setLayout(layoutHistory.layout);
  }, [renderer, layoutHistory.layout]);

  const recorder = useRecorder({
    canvasRef: canvas,
    exportName: name,
    onStart: () => {
      playback.reset();
      setDialog("");
    },
    onDrawFirstFrame: () =>
      drawPreview(canvas.current!, renderer, narration, track, 0, cc, size),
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
      drawPreview(canvas.current!, renderer, narration, track, t, cc, size),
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
      const target = e.target as HTMLElement;
      const editing = ["INPUT", "TEXTAREA"].includes(target.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        if (editing) return;
        e.preventDefault();
        if (captions.count + layoutHistory.dirtyCount > 0)
          void saveEditsRef.current();
        return;
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "z" &&
        !editing
      ) {
        e.preventDefault();
        if (tab === "audio") {
          if (e.shiftKey) audio.redo();
          else audio.undo();
        } else if (e.shiftKey) layoutHistory.redo();
        else layoutHistory.undo();
        return;
      }
      if (e.key === "Escape") setDialog("");
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [audio, captions.count, layoutHistory, tab]);

  useEffect(() => {
    if (canvas.current && !playback.playing)
      drawPreview(
        canvas.current,
        renderer,
        narration,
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
    narration,
    layoutHistory.layout,
  ]);

  useEffect(() => {
    if (tab !== "layout" || playback.playing) return;
    const index = sceneIndexAt(narration, sourceTime(track, playback.time));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (index !== sceneIndex) setSceneIndex(index);
  }, [tab, playback.playing, playback.time, track, narration, sceneIndex]);

  useEffect(() => {
    if (tab !== "layout" || playback.playing) return;
    try {
      const scene = narration.scenes[sceneIndex];
      const times = [
        scene.start + 0.001,
        ...scene.beats.map((beat) => (beat.start + beat.end) / 2),
        scene.end - 0.001,
      ];
      const frames = times.map((time) => ({
        sceneIndex,
        time,
        nodes: renderer.inspectNodes(time),
        boxes: {},
        transforms: {},
      }));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInspection(mergeInspections(frames));
    } catch (err) {
      console.error("Studio inspection failed", err);
      setInspection(null);
    }
  }, [tab, renderer, sceneIndex, narration, playback.playing, editMode]);

  useEffect(() => {
    if (tab !== "layout" || playback.playing || dragging) return;
    renderer.setLayout(layoutHistory.layout);
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFrameInspection(renderer.inspect(sourceTime(track, playback.time)));
    } catch (err) {
      console.error("Studio inspection failed", err);
      setFrameInspection(null);
    }
  }, [
    tab,
    renderer,
    layoutHistory.layout,
    playback.time,
    playback.playing,
    track,
    dragging,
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
    audio.clampClips(createTimeline(narration, nextPace).total);
    playback.reset();
    setPace(nextPace);
  }

  function exportVideo() {
    if (recorder.startExport(audio.clips.length > 0)) playback.play();
  }

  function enterLayout() {
    playback.pause();
    setTab("layout");
    setSaveMessage("");
    setSceneIndex(sceneIndexAt(narration, sourceTime(track, playback.time)));
  }

  function pickAt(x: number, y: number) {
    renderer.setLayout(layoutHistory.layout);
    const source = sourceTime(track, playback.time);
    const id = renderer.pickAt(source, x, y);
    if (!id) return null;
    const index = sceneIndexAt(narration, source);
    setSceneIndex(index);
    setSelectedId(id);
    dragStarted.current = false;
    return {
      id,
      transform: componentTransform(layoutHistory.layout, index, id) ?? {},
    };
  }

  function previewTransform(id: string, patch: ComponentTransform) {
    if (!dragStarted.current) {
      layoutHistory.pushHistory(layoutHistory.layout);
      dragStarted.current = true;
      setDragging(true);
    }
    layoutHistory.previewLayout(
      setComponentTransform(layoutHistory.layout, sceneIndex, id, patch),
    );
  }

  function commitTransform() {
    dragStarted.current = false;
    setDragging(false);
  }

  async function saveEdits() {
    if (saving) return;
    setSaving(true);
    setSaveMessage("");
    try {
      const response = await fetch(`/api/episodes/${episode.slug}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          captions: captions.drafts,
          layout: layoutHistory.layout,
        }),
      });
      const result = (await response.json()) as {
        error?: string;
        savedCaptions?: number;
        build?: string;
      };
      if (!response.ok)
        throw new Error(result.error || "Could not save episode edits");
      layoutHistory.markSaved();
      setSavedNarration(narration);
      captions.clearAll();
      setSaveMessage(
        `Saved ${result.savedCaptions ?? 0} caption edit${result.savedCaptions === 1 ? "" : "s"} and the layout. Standalone film rebuilt.`,
      );
    } catch (err) {
      setSaveMessage(
        err instanceof Error ? err.message : "Could not save episode edits",
      );
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    saveEditsRef.current = saveEdits;
  });

  function selectScene(index: number) {
    playback.pause();
    setSceneIndex(index);
    setSelectedId("");
    playback.seek(narration.scenes[index].start * pace + 0.05);
  }

  const active = track.cues.find((c) => c.end > playback.time);
  const selectionBox =
    selectedId && !dragging && frameInspection
      ? (frameInspection.boxes[selectedId] ?? null)
      : null;
  const totalDirty = captions.count + layoutHistory.dirtyCount;

  const switchEpisode = (slug: string) => {
    if (slug === episode.slug) return;
    const entry = entries.find((item) => item.slug === slug);
    if (entry) window.location.assign(entry.href);
  };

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
        entries={entries}
        episodeSlug={episode.slug}
        onSwitchEpisode={switchEpisode}
        dirty={totalDirty}
        saving={saving}
        onSave={saveEdits}
        onRename={() => setDialog("rename")}
        onNotes={() => setDialog("notes")}
        onHistory={() => setDialog("history")}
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
            editMode={editMode}
            selectedId={selectedId}
            selectionBox={selectionBox}
            canvasRef={canvas}
            onToggle={playback.toggle}
            onSeek={playback.seek}
            onRate={() => {
              const at = RATES.indexOf(rate);
              setRate(RATES[(at + 1) % RATES.length]);
            }}
            onToggleCaptions={() => setCC(!cc)}
            onRestart={() => {
              playback.reset();
              playback.seek(0);
            }}
            onEditMode={(value) => {
              if (value) {
                playback.pause();
                setTab("layout");
                setSaveMessage("");
                setSceneIndex(
                  sceneIndexAt(narration, sourceTime(track, playback.time)),
                );
              }
              setEditMode(value);
            }}
            onPick={pickAt}
            onTransformPreview={previewTransform}
            onTransformCommit={commitTransform}
          />
          <aside className={`${styles.aside} ${shared.card}`}>
            <div className={styles.tabs} role="tablist" aria-label="Studio panels">
              {(["captions", "layout", "audio"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={tab === item}
                  className={tab === item ? styles.active : ""}
                  onClick={() => {
                    if (item === "layout") enterLayout();
                    else setTab(item);
                  }}
                >
                  {item === "captions"
                    ? `Captions${captions.count ? ` · ${captions.count}` : ""}`
                    : item === "layout"
                      ? `Layout${layoutHistory.dirtyCount ? ` · ${layoutHistory.dirtyCount}` : ""}`
                      : `Audio${audio.clips.length ? ` · ${audio.clips.length}` : ""}`}
                </button>
              ))}
            </div>
            {tab === "captions" ? (
              <CaptionsPanel
                track={track}
                active={active}
                playing={playback.playing}
                cc={cc}
                size={size}
                pace={pace}
                drafts={captions.drafts}
                originals={originals}
                saving={saving}
                message={saveMessage}
                onToggleCaptions={() => setCC(!cc)}
                onPace={changePace}
                onSize={setSize}
                onSeek={playback.seek}
                onDraft={captions.setDraft}
                onClearDraft={captions.clearDraft}
                onSave={saveEdits}
                onDiscard={() => {
                  captions.clearAll();
                  setSaveMessage("");
                }}
                onDownload={() =>
                  save(buildSrtBlob(track), episode.studio.srtName)
                }
              />
            ) : tab === "layout" ? (
              <LayoutPanel
                layout={layoutHistory.layout}
                scenes={narration.scenes}
                sceneIndex={sceneIndex}
                selectedId={selectedId}
                selectedVisible={Boolean(
                  selectedId && frameInspection?.boxes[selectedId],
                )}
                inspection={inspection}
                dirtyCount={layoutHistory.dirtyCount}
                canUndo={layoutHistory.canUndo}
                canRedo={layoutHistory.canRedo}
                saving={saving}
                message={saveMessage}
                onScene={selectScene}
                onSelect={(id) => {
                  playback.pause();
                  setSelectedId(id);
                }}
                onTransform={(id, patch) =>
                  layoutHistory.setLayout(
                    setComponentTransform(
                      layoutHistory.layout,
                      sceneIndex,
                      id,
                      patch,
                    ),
                  )
                }
                onResetComponent={(id) =>
                  layoutHistory.setLayout(
                    removeComponentTransform(
                      layoutHistory.layout,
                      sceneIndex,
                      id,
                    ),
                  )
                }
                onCamera={(target, patch) =>
                  layoutHistory.setLayout(
                    setSceneCamera(
                      layoutHistory.layout,
                      target === "global" ? null : sceneIndex,
                      patch,
                    ),
                  )
                }
                onResetCamera={(target) =>
                  layoutHistory.setLayout(
                    resetCamera(
                      layoutHistory.layout,
                      target === "global" ? null : sceneIndex,
                    ),
                  )
                }
                onResetScene={() => {
                  const scenes = { ...layoutHistory.layout.scenes };
                  delete scenes[String(sceneIndex)];
                  layoutHistory.setLayout({ ...layoutHistory.layout, scenes });
                }}
                onUndo={layoutHistory.undo}
                onRedo={layoutHistory.redo}
                onSave={saveEdits}
                onDiscard={() => {
                  layoutHistory.discard();
                  setSelectedId("");
                  setSaveMessage("");
                }}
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
                canUndo={audio.canUndo}
                canRedo={audio.canRedo}
                onUndo={audio.undo}
                onRedo={audio.redo}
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
              standaloneUrl={`/episodes/${episode.slug}/index.html`}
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
          ) : dialog === "history" ? (
            <HistoryDialog
              slug={episode.slug}
              onRestored={() => location.reload()}
            />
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
