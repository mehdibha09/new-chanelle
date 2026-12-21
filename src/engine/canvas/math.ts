export const clamp = (v: number, a = 0, b = 1) =>
  v < a ? a : v > b ? b : v;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lin = (t: number, a: number, b: number) =>
  clamp((t - a) / (b - a));
export const smooth = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
export const seg = (t: number, a: number, b: number) =>
  smooth((t - a) / (b - a));
export const eOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const eIn = (t: number) => {
  t = clamp(t);
  return t * t;
};
export const eIO = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
export const pulse = (t: number, a: number, b: number) => {
  const x = clamp((t - a) / (b - a));
  return Math.sin(Math.PI * x);
};
export function rnd(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
export type HexColor = string | number;
export function hexRGB(h: HexColor): [number, number, number] {
  if (typeof h === "number") return [(h >> 16) & 255, (h >> 8) & 255, h & 255];
  let s = String(h).replace("#", "");
  if (s.length === 3)
    s = s
      .split("")
      .map((x) => x + x)
      .join("");
  return [
    parseInt(s.slice(0, 2), 16),
    parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16),
  ];
}
export function rgba(hex: HexColor, a: number) {
  const [r, g, b] = hexRGB(hex);
  return `rgba(${r},${g},${b},${clamp(a).toFixed(3)})`;
}
export function mixHex(a: HexColor, b: HexColor, t: number) {
  const A = hexRGB(a);
  const B = hexRGB(b);
  t = clamp(t);
  return (
    "#" +
    [0, 1, 2]
      .map((i) =>
        Math.round(lerp(A[i], B[i], t))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

const ARD = "٠١٢٣٤٥٦٧٨٩";
export function ar(n: number | string) {
  return String(n).replace(/\d/g, (d) => ARD[+d]);
}
export function fmt(t: number) {
  t = Math.max(0, Math.floor(t));
  return (
    String(Math.floor(t / 60)).padStart(2, "0") +
    ":" +
    String(t % 60).padStart(2, "0")
  );
}
