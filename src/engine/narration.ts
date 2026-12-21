export interface PartLocation {
  protocol: string;
  pathname: string;
}

export function resolvePartUrl(
  partId: string,
  audioDir: string,
  location: PartLocation = window.location,
): string {
  const dir = audioDir.replace(/^\/+|\/+$/g, "");
  if (location.protocol === "file:") {
    const base = location.pathname.includes("/public/")
      ? "../../"
      : "../../public/";
    return `${base}${dir}/${partId}.wav`;
  }
  return `/${dir}/${partId}.wav`;
}
