"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  captionDraftCount,
  normalizeCaptionDrafts,
  setCaptionDraft,
  type CaptionDrafts,
} from "@/studio/captions";

export function useCaptionDrafts({
  slug,
  originals,
}: {
  slug: string;
  originals: Record<string, string>;
}) {
  const storageKey = `builder-studio:captions:${slug}`;
  const [drafts, setDrafts] = useState<CaptionDrafts>({});
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setDrafts(normalizeCaptionDrafts(JSON.parse(raw)));
    } catch {
      /* drafts are optional */
    }
    hydrated.current = true;
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      if (captionDraftCount(drafts)) {
        localStorage.setItem(storageKey, JSON.stringify(drafts));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      /* ignore */
    }
  }, [drafts, storageKey]);

  const setDraft = useCallback(
    (key: string, text: string) => {
      setDrafts((current) =>
        setCaptionDraft(current, key, text, originals[key] ?? ""),
      );
    },
    [originals],
  );

  const clearDraft = useCallback((key: string) => {
    setDrafts((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setDrafts({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  return {
    drafts,
    setDraft,
    clearDraft,
    clearAll,
    count: captionDraftCount(drafts),
  };
}
