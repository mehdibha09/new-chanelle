import fs from "node:fs";
const dir = "public/episodes/EP001-bridge-from-scratch/_build/";
const read = (file) => fs.readFileSync(dir + file + ".js", "utf8");
const code =
  [
    "data",
    "core_a",
    "core_b",
    "core_c",
    "core_d",
    ...Array.from(
      { length: 19 },
      (_, i) => "scene_" + String(i + 1).padStart(2, "0"),
    ),
  ]
    .map(read)
    .join("\n") +
  "\n" +
  read("engine").split("/* ---------------- DOM")[0];
fs.writeFileSync(
  "public/film.js",
  `(()=>{\n${code}\nwindow.bridgeFilm={renderTo,scenes};})();`,
);
