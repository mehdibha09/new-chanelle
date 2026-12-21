"use client";
import { X } from "lucide-react";

export function Dialog({
  onClose,
  children,
}: {
  onClose?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="shade"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <section className="modal card" role="dialog" aria-modal="true">
        {onClose && (
          <button className="close" onClick={onClose}>
            <X />
          </button>
        )}
        {children}
      </section>
    </div>
  );
}
