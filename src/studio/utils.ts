import type { AssetRef } from "@/engine/types";

export const clock = (time: number) =>
  [Math.floor(time / 60), Math.floor(time % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

export function save(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

export function assetSrc(asset: AssetRef): string {
  return typeof asset === "string" ? asset : asset.src;
}
