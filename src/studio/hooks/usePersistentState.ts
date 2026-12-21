"use client";
import { useCallback, useEffect, useRef, useState } from "react";

export function usePersistentState<T>(
  key: string,
  initial: T,
  parse: (value: unknown) => T | null = (value) => value as T,
) {
  const [value, setValue] = useState<T>(initial);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const next = parse(JSON.parse(raw));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (next !== null) setValue(next);
      }
    } catch {
      /* localStorage may be unavailable; keep the default */
    } finally {
      hydrated.current = true;
    }
  }, [key, parse]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* editing still works when storage is full or blocked */
    }
  }, [key, value]);

  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue(next);
  }, []);

  return [value, set] as const;
}
