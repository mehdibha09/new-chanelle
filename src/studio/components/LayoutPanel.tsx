"use client";
import {
  ChevronRight,
  Focus,
  Layers,
  Redo2,
  RotateCcw,
  Save,
  Search,
  Undo2,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { FilmLayout, ComponentTransform } from "@/engine/layout";
import { componentTransform, sceneCamera } from "@/engine/layout";
import type { InspectorFrame } from "@/engine/renderer";
import type { ComponentNode } from "@/engine/runtime";
import type { Scene } from "@/engine/types";
import styles from "./LayoutPanel.module.css";
import shared from "@/studio/styles/shared.module.css";

interface LayoutPanelProps {
  layout: FilmLayout;
  scenes: Scene[];
  sceneIndex: number;
  selectedId: string;
  selectedVisible: boolean;
  inspection: InspectorFrame | null;
  dirtyCount: number;
  canUndo: boolean;
  canRedo: boolean;
  saving: boolean;
  message: string;
  onScene: (index: number) => void;
  onSelect: (id: string) => void;
  onTransform: (id: string, patch: ComponentTransform) => void;
  onResetComponent: (id: string) => void;
  onCamera: (target: "global" | "scene", patch: ComponentTransform) => void;
  onResetCamera: (target: "global" | "scene") => void;
  onResetScene: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onDiscard: () => void;
}

function NumberField({
  label,
  value,
  step = 1,
  onChange,
}: {
  label: string;
  value: number | undefined;
  step?: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type="number"
        step={step}
        value={Number.isFinite(value) ? value : ""}
        placeholder="0"
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </label>
  );
}

function nodeLabel(node: ComponentNode) {
  return node.name || node.id;
}

export function LayoutPanel({
  layout,
  scenes,
  sceneIndex,
  selectedId,
  selectedVisible,
  inspection,
  dirtyCount,
  canUndo,
  canRedo,
  saving,
  message,
  onScene,
  onSelect,
  onTransform,
  onResetComponent,
  onCamera,
  onResetCamera,
  onResetScene,
  onUndo,
  onRedo,
  onSave,
  onDiscard,
}: LayoutPanelProps) {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<"all" | "group" | "element">(
    "all",
  );
  const scene = scenes[sceneIndex];
  const transform = componentTransform(layout, sceneIndex, selectedId) ?? {};
  const sceneCam = sceneCamera(layout, sceneIndex) ?? {};
  const globalCam = layout.camera ?? {};
  const allNodes = useMemo(() => inspection?.nodes ?? [], [inspection]);
  const nodes = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allNodes.filter((node) => {
      if (kindFilter !== "all" && node.kind !== kindFilter) return false;
      if (!needle) return true;
      return (
        node.name.toLowerCase().includes(needle) ||
        node.id.toLowerCase().includes(needle)
      );
    });
  }, [allNodes, kindFilter, query]);

  return (
    <div className={`${shared.settings} ${styles.panel}`}>
      <div className={shared.sectionTitle}>
        <strong>Scene layout</strong>
        <span className={styles.history}>
          <button onClick={onUndo} disabled={!canUndo} title="Undo">
            <Undo2 />
          </button>
          <button onClick={onRedo} disabled={!canRedo} title="Redo">
            <Redo2 />
          </button>
        </span>
      </div>
      <p className={styles.hint}>
        Pick anything on the film, or choose any detail that appears anywhere
        in this scene. Offsets are saved to the episode and rebuilt into the
        standalone film.
      </p>

      <label className={styles.sceneSelect}>
        <Layers />
        <select
          value={sceneIndex}
          onChange={(e) => onScene(Number(e.target.value))}
        >
          {scenes.map((item) => (
            <option key={item.i} value={item.i}>
              {String(item.i + 1).padStart(2, "0")} · {item.tag} — {item.title}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.search}>
        <Search />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a component"
          aria-label="Find a component"
        />
      </div>

      <div className={styles.filters} role="group" aria-label="Component type">
        {(
          [
            ["all", "All", allNodes.length],
            [
              "group",
              "Groups",
              allNodes.filter((node) => node.kind === "group").length,
            ],
            [
              "element",
              "Details",
              allNodes.filter((node) => node.kind === "element").length,
            ],
          ] as const
        ).map(([value, label, count]) => (
          <button
            key={value}
            className={kindFilter === value ? styles.filterOn : ""}
            onClick={() => setKindFilter(value)}
            aria-pressed={kindFilter === value}
          >
            {label} <small>{count}</small>
          </button>
        ))}
      </div>

      <div className={styles.tree} role="listbox" aria-label="Scene components">
        {nodes.length === 0 && (
          <div className={styles.empty}>
            {inspection ? "No components at this frame." : "Pause to inspect."}
          </div>
        )}
        {nodes.map((node) => (
          <button
            key={node.id}
            role="option"
            aria-selected={node.id === selectedId}
            className={`${styles.node} ${node.id === selectedId ? styles.selected : ""} ${node.kind === "group" ? styles.group : ""}`}
            style={{ paddingInlineStart: 8 + node.depth * 10 }}
            onClick={() => onSelect(node.id)}
            title={node.id}
          >
            <ChevronRight />
            <span>{nodeLabel(node)}</span>
            <small>{node.kind}</small>
          </button>
        ))}
      </div>

      <div className={styles.editor}>
        <strong>{selectedId ? "Selected layer" : "No layer selected"}</strong>
        {selectedId ? (
          <>
            <code>{selectedId}</code>
            {!selectedVisible && (
              <p className={styles.hiddenNote}>
                This detail is hidden at the current frame. Scrub to the moment
                it appears to move it on the canvas; its saved offset still
                applies.
              </p>
            )}
            <div className={styles.grid}>
              <NumberField
                label="X"
                value={transform.dx}
                onChange={(dx) => onTransform(selectedId, { dx })}
              />
              <NumberField
                label="Y"
                value={transform.dy}
                onChange={(dy) => onTransform(selectedId, { dy })}
              />
              <NumberField
                label="Scale"
                value={transform.scale ?? 1}
                step={0.01}
                onChange={(scale) =>
                  onTransform(selectedId, { scale: scale || 1 })
                }
              />
              <NumberField
                label="Rotate"
                value={transform.rotation}
                step={0.01}
                onChange={(rotation) => onTransform(selectedId, { rotation })}
              />
              <NumberField
                label="Pivot X"
                value={transform.pivotX}
                onChange={(pivotX) => onTransform(selectedId, { pivotX })}
              />
              <NumberField
                label="Pivot Y"
                value={transform.pivotY}
                onChange={(pivotY) => onTransform(selectedId, { pivotY })}
              />
            </div>
            <div className={styles.actions}>
              <button
                className={styles.small}
                onClick={() => onTransform(selectedId, { dx: 0, dy: 0 })}
              >
                <Focus /> Centre offset
              </button>
              <button
                className={styles.small}
                onClick={() => onResetComponent(selectedId)}
              >
                <RotateCcw /> Reset layer
              </button>
            </div>
          </>
        ) : (
          <span className={styles.hint}>Click a layer in the film or list.</span>
        )}
      </div>

      <div className={styles.camera}>
        <div className={styles.cameraTitle}>
          <strong>Camera</strong>
          <button className={styles.small} onClick={onResetScene}>
            <RotateCcw /> Reset scene
          </button>
        </div>
        <div className={styles.cameraRow}>
          <span>Whole film</span>
          <NumberField
            label="X"
            value={globalCam.dx}
            onChange={(dx) => onCamera("global", { dx })}
          />
          <NumberField
            label="Y"
            value={globalCam.dy}
            onChange={(dy) => onCamera("global", { dy })}
          />
          <NumberField
            label="Zoom"
            value={globalCam.scale ?? 1}
            step={0.01}
            onChange={(scale) => onCamera("global", { scale: scale || 1 })}
          />
          <button
            className={styles.icon}
            title="Reset camera"
            onClick={() => onResetCamera("global")}
          >
            <RotateCcw />
          </button>
        </div>
        <div className={styles.cameraRow}>
          <span>Scene</span>
          <NumberField
            label="X"
            value={sceneCam.dx}
            onChange={(dx) => onCamera("scene", { dx })}
          />
          <NumberField
            label="Y"
            value={sceneCam.dy}
            onChange={(dy) => onCamera("scene", { dy })}
          />
          <NumberField
            label="Zoom"
            value={sceneCam.scale ?? 1}
            step={0.01}
            onChange={(scale) => onCamera("scene", { scale: scale || 1 })}
          />
          <button
            className={styles.icon}
            title="Reset scene camera"
            onClick={() => onResetCamera("scene")}
          >
            <RotateCcw />
          </button>
        </div>
      </div>

      <div className={styles.saveRow}>
        <button
          className={`${shared.primary} ${shared.generate}`}
          onClick={onSave}
          disabled={saving || dirtyCount === 0}
        >
          <Save /> {saving ? "Saving…" : "Save layout"}
        </button>
        <button className={styles.discard} onClick={onDiscard} disabled={!dirtyCount}>
          Discard
        </button>
      </div>
      {message && <p className={styles.message}>{message}</p>}
      <p className={styles.count}>
        {dirtyCount ? `${dirtyCount} changed layer${dirtyCount === 1 ? "" : "s"}` : "No layout changes"}
        {scene ? ` · ${scene.tag}` : ""}
      </p>
    </div>
  );
}
