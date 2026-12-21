import script from "../../public/episodes/EP001-bridge-from-scratch/_build/script.json";
export type Scene = {
  start: number;
  end: number;
  beats: { start: number; end: number }[];
};
export type Film = {
  scenes: Scene[];
  renderTo: (c: HTMLCanvasElement, t: number) => void;
};
declare global {
  interface Window {
    bridgeFilm: Film;
  }
}
export const clock = (time: number) =>
  [Math.floor(time / 60), Math.floor(time % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
export function timeline(pace: number) {
  let time = 0;
  const cues = script.flatMap((s, scene) =>
    s.beats.map((line, i) => {
      const text = line.startsWith("[") ? "" : line;
      const start = time;
      time += Math.max(2.4, 0.75 + text.replace(/\s/g, "").length / 13) * pace;
      return { text, scene, i, start, end: time };
    }),
  );
  return { cues, total: time };
}
export type Timeline = ReturnType<typeof timeline>;
export function draw(
  canvas: HTMLCanvasElement,
  t: Timeline,
  now: number,
  captions: boolean,
  size: number,
) {
  const film = window.bridgeFilm;
  if (!film?.scenes?.length) return;
  const cue = t.cues.find((c) => c.end > now) || t.cues[t.cues.length - 1];
  const s = cue && film.scenes[cue.scene],
    b = s && s.beats[cue.i];
  if (!s || !b) return;
  const start = cue.i ? b.start : s.start;
  film.renderTo(
    canvas,
    start + ((b.end - start) * (now - cue.start)) / (cue.end - cue.start),
  );
  if (!captions || !cue.text) return;
  const g = canvas.getContext("2d")!;
  g.save();
  g.font = `700 ${size}px Cairo,Arial`;
  g.textAlign = "center";
  g.direction = "rtl";
  const lines = [""];
  for (const word of cue.text.split(" ")) {
    const n = lines.length - 1,
      test = (lines[n] + " " + word).trim();
    if (g.measureText(test).width > 1640) lines.push(word);
    else lines[n] = test;
  }
  lines.forEach((line, i) => {
    const width = g.measureText(line).width + 64,
      y = 872 - (lines.length - i - 1) * size * 1.65;
    g.fillStyle = "rgba(13,14,16,.9)";
    g.beginPath();
    g.roundRect(960 - width / 2, y - size * 1.12, width, size * 1.58, 16);
    g.fill();
    g.fillStyle = "white";
    g.fillText(line, 960, y);
  });
  g.restore();
}
export function save(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(blob);
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function srt(t: Timeline) {
  const stamp = (n: number) =>
    "00:" +
    clock(n) +
    "," +
    String(Math.floor(n * 1000) % 1000).padStart(3, "0");
  save(
    new Blob(
      [
        "\uFEFF" +
          t.cues
            .filter((c) => c.text)
            .map(
              (c, i) =>
                `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`,
            )
            .join("\n"),
      ],
      { type: "text/plain" },
    ),
    "bridge-ar.srt",
  );
}
