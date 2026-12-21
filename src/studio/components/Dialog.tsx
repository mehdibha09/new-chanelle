"use client";
import { X } from "lucide-react";
import styles from "./Dialog.module.css";
import shared from "@/studio/styles/shared.module.css";

export function Dialog({
  onClose,
  children,
}: {
  onClose?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={styles.shade}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <section className={`${styles.modal} ${shared.card}`} role="dialog" aria-modal="true">
        {onClose && (
          <button className={styles.close} onClick={onClose}>
            <X />
          </button>
        )}
        {children}
      </section>
    </div>
  );
}
