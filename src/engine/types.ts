import type { FilmLayout } from "./layout.ts";

export type AssetRef = string | { src: string };

export interface Beat {
  text: string;
  start: number;
  end: number;
  partId: string;
  silent?: boolean;
  i?: number;
  dur?: number;
}

export interface NarrationPart {
  id: string;
  kind: "speech" | "silence";
  start: number;
  end: number;
  dur: number;
  pauseAfter: number;
  file?: string;
  silent?: boolean;
}

export interface Scene {
  i: number;
  /** Optional visual index used by renderers that share shots across scenes. */
  vi?: number;
  tag: string;
  title: string;
  start: number;
  end: number;
  parts: NarrationPart[];
  cues: Record<string, number>;
  beats: Beat[];
}

export interface NarrationManifest {
  version: 1;
  lead: number;
  total: number;
  speechParts: number;
  silenceParts: number;
  scenes: Scene[];
}

export interface Cue {
  scene: number;
  i: number;
  start: number;
  end: number;
  sourceStart: number;
  sourceEnd: number;
  text: string;
  silent: boolean;
  partId: string;
}

export interface Timeline {
  pace: number;
  total: number;
  cues: Cue[];
}

export interface EpisodeMeta {
  id: string;
  slug: string;
  title: string;
  lang: string;
  dir: "rtl" | "ltr";
  canvasBackground?: string;
  audio: { dir: string };
  cover: { kicker: string; titleHtml: string; ariaLabel: string };
  standalone: {
    documentTitle: string;
    filmAriaLabel: string;
    brand: string;
    epLabel: string;
    initialTag: string;
    initialTitle: string;
    voicesCopy: string;
    disclaimer?: string;
    exportName: string;
  };
  studio: {
    documentTitle: string;
    documentDescription: string;
    projectName: string;
    notesSubtitle: string;
    notesBody: string;
    standaloneLabel: string;
    exportName: string;
    srtName: string;
  };
}

export type SceneKit = typeof import("./canvas/index.ts");

export type SceneDraw = (
  ctx: CanvasRenderingContext2D,
  L: number,
  S: number,
  sc: Scene,
  kit: SceneKit,
) => void;

export interface SoundtrackState {
  playing: boolean;
  mute: boolean;
  /** visual scene index the drawing code is keyed to */
  vi: number;
  /** beat position: beat index + fraction through the beat */
  b: number;
  /** scene progress 0..1 */
  p: number;
}

export interface Soundtrack {
  ensure(context?: AudioContext): AudioContext | null;
  update(t: number, state: SoundtrackState): void;
  attach(dest: AudioNode): AudioContext | null;
  detach(dest: AudioNode): void;
  dispose(): void;
  ready(): Promise<unknown>;
}

export interface EpisodeDefinition extends EpisodeMeta {
  narration: NarrationManifest;
  scenes: SceneDraw[];
  assets: { font: AssetRef; coverArt: AssetRef; poster: AssetRef };
  layout: FilmLayout;
  /** optional episode sound design (music, beds, cues) */
  soundtrack?: () => Soundtrack;
}
