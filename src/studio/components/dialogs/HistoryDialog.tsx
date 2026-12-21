"use client";
import { useEffect, useState } from "react";
import { Clock, History, RotateCcw } from "lucide-react";
import styles from "@/studio/components/Dialog.module.css";

interface Backup {
  id: string;
  createdAt: string;
}

export function HistoryDialog({
  slug,
  onRestored,
}: {
  slug: string;
  onRestored: () => void;
}) {
  const [backups, setBackups] = useState<Backup[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/episodes/${slug}`)
      .then(async (response) => {
        const result = (await response.json()) as {
          backups?: Backup[];
          error?: string;
        };
        if (!response.ok)
          throw new Error(result.error || "Could not load backups");
        if (!cancelled) setBackups(result.backups ?? []);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(
            err instanceof Error ? err.message : "Could not load backups",
          );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  async function restore(id: string) {
    if (confirm !== id) {
      setConfirm(id);
      return;
    }
    setBusy(id);
    setError("");
    try {
      const response = await fetch(`/api/episodes/${slug}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "restore", backup: id }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok)
        throw new Error(result.error || "Could not restore this backup");
      onRestored();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not restore this backup",
      );
      setBusy("");
      setConfirm("");
    }
  }

  return (
    <>
      <h2>Backup history</h2>
      <p className={styles.hint}>
        Every save creates a backup first. Restoring also snapshots the current
        state, so you can come back to it.
      </p>
      {loading && <p className={styles.hint}>Loading backups…</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !backups.length && (
        <p className={styles.hint}>No backups yet. Save an edit to create one.</p>
      )}
      <div className={styles.historyList}>
        {backups.map((backup) => (
          <div key={backup.id} className={styles.historyItem}>
            <div>
              <strong>
                <History /> {new Date(backup.createdAt).toLocaleString()}
              </strong>
              <span>
                <Clock /> {backup.id}
              </span>
            </div>
            <button
              className={styles.historyRestore}
              disabled={!!busy}
              onClick={() => void restore(backup.id)}
            >
              <RotateCcw />
              {busy === backup.id
                ? "Restoring…"
                : confirm === backup.id
                  ? "Confirm"
                  : "Restore"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
