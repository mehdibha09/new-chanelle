"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  EMPTY_LAYOUT,
  countTransforms,
  normalizeLayout,
  type FilmLayout,
} from "@/engine/layout";

const HISTORY_LIMIT = 60;

function sameLayout(a: FilmLayout, b: FilmLayout) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function loadDraft(key: string): FilmLayout | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return normalizeLayout(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function useLayoutHistory({
  slug,
  initialLayout,
}: {
  slug: string;
  initialLayout: FilmLayout;
}) {
  const storageKey = `builder-studio:layout:${slug}`;
  const saved = useMemo(() => normalizeLayout(initialLayout), [initialLayout]);
  const [layout, setLayoutState] = useState<FilmLayout>(saved);
  const [savedLayout, setSavedLayout] = useState<FilmLayout>(saved);
  const [past, setPast] = useState<FilmLayout[]>([]);
  const [future, setFuture] = useState<FilmLayout[]>([]);
  const hydrated = useRef(false);
  const persistTimer = useRef<number | null>(null);

  useEffect(() => {
    const draft = loadDraft(storageKey);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (draft) setLayoutState(draft);
    hydrated.current = true;
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated.current) return;
    if (persistTimer.current !== null) window.clearTimeout(persistTimer.current);
    persistTimer.current = window.setTimeout(() => {
      persistTimer.current = null;
      try {
        if (countTransforms(layout)) {
          localStorage.setItem(storageKey, JSON.stringify(layout));
        } else {
          localStorage.removeItem(storageKey);
        }
      } catch {
        /* layout still works without local storage */
      }
    }, 200);
    return () => {
      if (persistTimer.current !== null) {
        window.clearTimeout(persistTimer.current);
        persistTimer.current = null;
      }
    };
  }, [layout, storageKey]);

  const setLayout = useCallback(
    (next: FilmLayout) => {
      const clean = normalizeLayout(next);
      if (sameLayout(layout, clean)) return;
      setPast((items) => [...items.slice(-(HISTORY_LIMIT - 1)), layout]);
      setFuture([]);
      setLayoutState(clean);
    },
    [layout],
  );

  const previewLayout = useCallback((next: FilmLayout) => {
    setLayoutState(normalizeLayout(next));
  }, []);

  const pushHistory = useCallback(
    (snapshot: FilmLayout) => {
      if (sameLayout(snapshot, layout)) return;
      setPast((items) => [...items.slice(-(HISTORY_LIMIT - 1)), snapshot]);
      setFuture([]);
    },
    [layout],
  );

  const undo = useCallback(() => {
    if (!past.length) return;
    const previous = past[past.length - 1];
    setFuture((items) => [layout, ...items].slice(0, HISTORY_LIMIT));
    setPast(past.slice(0, -1));
    setLayoutState(previous);
  }, [layout, past]);

  const redo = useCallback(() => {
    if (!future.length) return;
    const next = future[0];
    setPast((items) => [...items.slice(-(HISTORY_LIMIT - 1)), layout]);
    setFuture(future.slice(1));
    setLayoutState(next);
  }, [future, layout]);

  const discard = useCallback(() => {
    setLayoutState(savedLayout);
    setPast([]);
    setFuture([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
  }, [savedLayout, storageKey]);

  const reset = useCallback(() => {
    setLayout(EMPTY_LAYOUT);
  }, [setLayout]);

  const markSaved = useCallback(() => {
    setSavedLayout(layout);
    setPast([]);
    setFuture([]);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
  }, [layout, storageKey]);

  return {
    layout,
    setLayout,
    previewLayout,
    pushHistory,
    undo,
    redo,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    discard,
    reset,
    markSaved,
    dirty: !sameLayout(layout, savedLayout),
    dirtyCount: countTransforms(layout),
  };
}
