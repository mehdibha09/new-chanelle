"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  createRecordingDestination,
  stopAudio,
} from "@/studio/audio/audio";
import { save } from "@/studio/utils";

interface RecorderArgs {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  exportName: string;
  onStart: () => void;
  onDrawFirstFrame: () => void;
  onError: (message: string) => void;
  onCancel: () => void;
  onFinish: () => void;
}

export function useRecorder({
  canvasRef,
  exportName,
  onStart,
  onDrawFirstFrame,
  onError,
  onCancel,
  onFinish,
}: RecorderArgs) {
  const [recording, setRecording] = useState(false);
  const recordDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const discard = useRef(false);
  const nameRef = useRef(exportName);
  const drawRef = useRef(onDrawFirstFrame);
  const startRef = useRef(onStart);
  const errorRef = useRef(onError);
  const cancelRef = useRef(onCancel);
  const finishRef = useRef(onFinish);

  useEffect(() => {
    nameRef.current = exportName;
    drawRef.current = onDrawFirstFrame;
    startRef.current = onStart;
    errorRef.current = onError;
    cancelRef.current = onCancel;
    finishRef.current = onFinish;
  }, [exportName, onDrawFirstFrame, onStart, onError, onCancel, onFinish]);

  const startExport = useCallback((hasAudio: boolean) => {
    try {
      discard.current = false;
      startRef.current();
      const canvas = canvasRef.current;
      if (!canvas) throw new Error("Canvas is not ready.");
      const stream = canvas.captureStream(30);
      const withAudio = hasAudio;
      if (withAudio) {
        const dest = createRecordingDestination();
        recordDestRef.current = dest;
        dest.stream
          .getAudioTracks()
          .forEach((audioTrack) => stream.addTrack(audioTrack));
      } else {
        recordDestRef.current = null;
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
      if (withAudio) options.audioBitsPerSecond = 128000;
      const recorder = new MediaRecorder(stream, options);
      recorderRef.current = recorder;
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        recordDestRef.current = null;
        if (!discard.current)
          save(
            new Blob(chunks, { type: recorder.mimeType }),
            nameRef.current +
              (recorder.mimeType.includes("mp4") ? ".mp4" : ".webm"),
          );
      };
      drawRef.current();
      recorder.start(1000);
      setRecording(true);
      return true;
    } catch {
      recordDestRef.current = null;
      errorRef.current("Video recording is unavailable. Try Chrome or Edge.");
      return false;
    }
  }, [canvasRef]);

  const finishExport = useCallback(() => {
    stopAudio();
    recorderRef.current?.stop();
    setRecording(false);
    finishRef.current();
  }, []);

  const cancelExport = useCallback(() => {
    discard.current = true;
    stopAudio();
    recordDestRef.current = null;
    recorderRef.current?.stop();
    setRecording(false);
    cancelRef.current();
  }, []);

  return { recording, recordDestRef, startExport, finishExport, cancelExport };
}
