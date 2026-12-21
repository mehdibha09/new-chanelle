"use client";
import { ChevronDown, Download, FileText, FolderOpen, Pencil } from "lucide-react";

export function StudioHeader({
  name,
  onRename,
  onNotes,
  onExport,
}: {
  name: string;
  onRename: () => void;
  onNotes: () => void;
  onExport: () => void;
}) {
  return (
    <header>
      <div className="wrap navbar">
        <div className="brand">
          <div className="mark">
            {[13, 23, 17, 9].map((h) => (
              <i key={h} style={{ height: h }} />
            ))}
          </div>
          Builder Studio
        </div>
        <span className="divider" />
        <button className="project" onClick={onRename}>
          <FolderOpen size={17} />
          <span>{name}</span>
          <Pencil size={13} />
        </button>
        <div className="right">
          <button className="notes" onClick={onNotes}>
            <FileText size={17} />
            <span>Project notes</span>
          </button>
          <button className="primary export" onClick={onExport}>
            <Download size={17} />
            Export
            <ChevronDown size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
