"use client";
import shared from "@/studio/styles/shared.module.css";
export function RenameDialog({
  name,
  onSave,
}: {
  name: string;
  onSave: (name: string) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const value = String(new FormData(e.currentTarget).get("name")).trim();
        if (value) onSave(value);
      }}
    >
      <h2>Project name</h2>
      <input
        name="name"
        required
        maxLength={60}
        defaultValue={name}
        autoFocus
      />
      <button className={shared.primary}>Save name</button>
    </form>
  );
}
