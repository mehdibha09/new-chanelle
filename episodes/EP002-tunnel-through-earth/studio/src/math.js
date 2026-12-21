const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const lin = (t, a, b) => clamp((t - a) / (b - a));
const smooth = (t) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const seg = (t, a, b) => smooth((t - a) / (b - a));
const eOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const eIn = (t) => {
  t = clamp(t);
  return t * t;
};
const eIO = (t) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const pulse = (t, a, b) => {
  const x = clamp((t - a) / (b - a));
  return Math.sin(Math.PI * x);
};
function rnd(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
function hexRGB(h) {
  if (typeof h === "number") return [(h >> 16) & 255, (h >> 8) & 255, h & 255];
  h = String(h).replace("#", "");
  if (h.length === 3)
    h = h
      .split("")
      .map((x) => x + x)
      .join("");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}
function rgba(hex, a) {
  const [r, g, b] = hexRGB(hex);
  return `rgba(${r},${g},${b},${clamp(a).toFixed(3)})`;
}
function mixHex(a, b, t) {
  const A = hexRGB(a),
    B = hexRGB(b);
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
export { clamp, seg, lerp, rnd };
