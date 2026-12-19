/* ---------------- Frame dispatch, canvas targets, captions ---------------- */
const LOGIC_W = W, LOGIC_H = H;


function normT(t) { return clamp(t, 0, TOTAL - 0.001); }
function activeBeat(t) {
  t = normT(t);
  const b = beatAt(t);
  return { sc: b.scene, bi: b.idx, beat: b.beat, pre: t < b.scene.beats[0].start };
}
function drawFrame(c, t) {
  t = normT(t);
  const idx = sceneAt(t), sc = scenes[idx];
  const L = t - sc.start, S = sc.end - sc.start;
  backdrop(c, t, {});
  c.save();
  if (typeof DRAW[idx] === 'function') DRAW[idx](c, L, S, sc);
  c.restore();
  let fa = 0;
  if (idx > 0) fa = Math.max(fa, 1 - smooth(clamp(L / 0.3)));
  if (idx < N_SCENES - 1) fa = Math.max(fa, smooth(clamp((L - (S - 0.24)) / 0.24)));
  if (fa > 0.002) { c.fillStyle = rgba(C.bg, fa); c.fillRect(0, 0, W, H); }
}
function renderTo(target, t) {
  const g = target.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = C.bg; g.fillRect(0, 0, target.width, target.height);
  const scale = Math.min(target.width / LOGIC_W, target.height / LOGIC_H);
  g.save(); g.translate((target.width - LOGIC_W * scale) / 2, (target.height - LOGIC_H * scale) / 2); g.scale(scale, scale);
  drawFrame(g, t); g.restore();
}
/* ---------------- DOM caption overlay ---------------- */
const capTag = document.getElementById('cap-tag');
const capTitle = document.getElementById('cap-title');
const capSub = document.getElementById('cap-sub');
const captionEl = document.getElementById('caption');

function updateCaption(t) {
  t = normT(t);
  const info = activeBeat(t), sc = info.sc, b = info.beat;
  capTag.textContent = `المشهد ${ar(sc.i + 1)} / ${ar(N_SCENES)} · ${sc.tag}`;
  capTitle.textContent = sc.title;
  const silent = b.text.startsWith('[');
  capSub.textContent = silent ? '' : b.text;
  let a = 0;
  if (!info.pre && !silent) {
    const fi = smooth(clamp((t - b.start) / 0.24));
    const fo = 1 - smooth(clamp((t - (b.end - 0.15)) / 0.15));
    a = clamp(fi * fo);
  }
  captionEl.style.opacity = a.toFixed(3);
  captionEl.style.transform = `translateY(${((1 - (info.pre ? 0 : smooth(clamp((t - b.start) / 0.24)))) * 10).toFixed(1)}px)`;
}
function renderAt(t, extraTarget = null) {
  renderTo(cvs, t);
  if (extraTarget) renderTo(extraTarget, t);
  updateCaption(t);
}
