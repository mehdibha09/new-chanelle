// @ts-nocheck
import sfx_achieve from "./audio/sfx/achieve.mp3";
import sfx_airwoosh from "./audio/sfx/airwoosh.mp3";
import sfx_alert from "./audio/sfx/alert.mp3";
import sfx_applause from "./audio/sfx/applause.mp3";
import sfx_beep from "./audio/sfx/beep.mp3";
import sfx_bell from "./audio/sfx/bell.mp3";
import sfx_bigimpact from "./audio/sfx/bigimpact.mp3";
import sfx_blow from "./audio/sfx/blow.mp3";
import sfx_cheer from "./audio/sfx/cheer.mp3";
import sfx_chimes from "./audio/sfx/chimes.mp3";
import sfx_click from "./audio/sfx/click.mp3";
import sfx_corehum from "./audio/sfx/corehum.mp3";
import sfx_deepimpact from "./audio/sfx/deepimpact.mp3";
import sfx_deepwoosh from "./audio/sfx/deepwoosh.mp3";
import sfx_drone from "./audio/sfx/drone.mp3";
import sfx_fanfare from "./audio/sfx/fanfare.mp3";
import sfx_glassHit from "./audio/sfx/glassHit.mp3";
import sfx_glitch from "./audio/sfx/glitch.mp3";
import sfx_heartbeat from "./audio/sfx/heartbeat.mp3";
import sfx_heartimpact from "./audio/sfx/heartimpact.mp3";
import sfx_hint from "./audio/sfx/hint.mp3";
import sfx_jet from "./audio/sfx/jet.mp3";
import sfx_machine from "./audio/sfx/machine.mp3";
import sfx_magic from "./audio/sfx/magic.mp3";
import sfx_pop from "./audio/sfx/pop.mp3";
import sfx_quickimpact from "./audio/sfx/quickimpact.mp3";
import sfx_reveal from "./audio/sfx/reveal.mp3";
import sfx_rewind from "./audio/sfx/rewind.mp3";
import sfx_riser from "./audio/sfx/riser.mp3";
import sfx_riser2 from "./audio/sfx/riser2.mp3";
import sfx_rocks from "./audio/sfx/rocks.mp3";
import sfx_rumble from "./audio/sfx/rumble.mp3";
import sfx_sparkle from "./audio/sfx/sparkle.mp3";
import sfx_success from "./audio/sfx/success.mp3";
import sfx_swell from "./audio/sfx/swell.mp3";
import sfx_transition from "./audio/sfx/transition.mp3";
import sfx_tunnelwoosh from "./audio/sfx/tunnelwoosh.mp3";
import sfx_underground from "./audio/sfx/underground.mp3";
import sfx_whoosh2 from "./audio/sfx/whoosh2.mp3";
import sfx_windloop from "./audio/sfx/windloop.mp3";
import sfx_windtunnel from "./audio/sfx/windtunnel.mp3";
import sfx_zoomwoosh from "./audio/sfx/zoomwoosh.mp3";
import music_discover from "./audio/music/discover.mp3";
import music_moonwalk from "./audio/music/moonwalk.mp3";
import music_nightsky from "./audio/music/nightsky.mp3";

/*
 * EP.002 expanded cut — sound design.
 *
 *  music   three royalty-free tracks (Mixkit) cross-faded by chapter
 *  loops   ambient beds that follow the picture: wind of the fall, drill, core hum
 *  cues    one-shot effects (whooshes, impacts, pops, chimes…) keyed to
 *          (visual scene index, beat) so they land exactly on the drawing
 *
 * All files are bundled and inlined at build time, so the film is still a
 * single HTML file. `update(t, state)` is called every frame; `attach(dest)`
 * routes the mix into a MediaRecorder destination for the video export.
 */
const SFX_URLS: Record<string, string> = {
  achieve: sfx_achieve,
  airwoosh: sfx_airwoosh,
  alert: sfx_alert,
  applause: sfx_applause,
  beep: sfx_beep,
  bell: sfx_bell,
  bigimpact: sfx_bigimpact,
  blow: sfx_blow,
  cheer: sfx_cheer,
  chimes: sfx_chimes,
  click: sfx_click,
  corehum: sfx_corehum,
  deepimpact: sfx_deepimpact,
  deepwoosh: sfx_deepwoosh,
  drone: sfx_drone,
  fanfare: sfx_fanfare,
  glassHit: sfx_glassHit,
  glitch: sfx_glitch,
  heartbeat: sfx_heartbeat,
  heartimpact: sfx_heartimpact,
  hint: sfx_hint,
  jet: sfx_jet,
  machine: sfx_machine,
  magic: sfx_magic,
  pop: sfx_pop,
  quickimpact: sfx_quickimpact,
  reveal: sfx_reveal,
  rewind: sfx_rewind,
  riser: sfx_riser,
  riser2: sfx_riser2,
  rocks: sfx_rocks,
  rumble: sfx_rumble,
  sparkle: sfx_sparkle,
  success: sfx_success,
  swell: sfx_swell,
  transition: sfx_transition,
  tunnelwoosh: sfx_tunnelwoosh,
  underground: sfx_underground,
  whoosh2: sfx_whoosh2,
  windloop: sfx_windloop,
  windtunnel: sfx_windtunnel,
  zoomwoosh: sfx_zoomwoosh,
};
const MUSIC_URLS: Record<string, string> = {
  discover: music_discover,
  moonwalk: music_moonwalk,
  nightsky: music_nightsky,
};
const urlOf = (group: string, name: string) =>
  group === "sfx" ? SFX_URLS[name] : MUSIC_URLS[name];

const SFX = [
  "transition", "airwoosh", "deepwoosh", "zoomwoosh", "bigimpact", "quickimpact", "blow", "underground",
  "deepimpact", "machine", "rocks", "rumble", "corehum", "drone", "windtunnel", "tunnelwoosh", "heartbeat",
  "heartimpact", "riser", "riser2", "swell", "pop", "click", "hint", "chimes", "achieve", "applause", "cheer",
  "jet", "reveal", "magic", "sparkle", "whoosh2", "fanfare", "success", "glassHit", "rewind", "windloop",
  "alert", "beep", "bell", "glitch",
];
const MUSIC = ["discover", "nightsky", "moonwalk"];

const ease = (x) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};

// [visual scene, beat, effect, volume]
const CUES = [
  // cold open
  [11, 0.02, "riser", 0.7], [11, 1.0, "bigimpact", 0.8], [11, 1.0, "zoomwoosh", 0.6],
  [11, 2.0, "hint", 0.8], [11, 2.33, "hint", 0.8], [11, 2.66, "hint", 0.8],
  [11, 3.0, "chimes", 0.5], [11, 4.0, "heartimpact", 0.8], [11, 4.0, "zoomwoosh", 0.6],
  [11, 5.0, "glitch", 0.7], [11, 5.35, "glitch", 0.5], [11, 5.7, "glitch", 0.6], [11, 5.55, "reveal", 0.7],
  // 1 · shortest way
  [0, 0.5, "airwoosh", 0.4], [0, 1.1, "jet", 0.4], [0, 5.0, "pop", 0.9], [0, 6.0, "pop", 0.8],
  [0, 7.0, "hint", 0.8], [0, 8.0, "hint", 0.8], [0, 9.0, "reveal", 0.8],
  // 2 · dig a tunnel
  [1, 3.0, "pop", 0.8], [1, 4.0, "blow", 0.5], [1, 5.0, "airwoosh", 0.7], [1, 5.5, "bigimpact", 0.9],
  [1, 6.15, "glitch", 0.5], [1, 6.2, "hint", 0.6],
  // 3 · why we can't dig
  [2, 0.3, "pop", 0.6], [2, 1.05, "reveal", 0.7], [2, 3.0, "alert", 0.3], [2, 4.0, "deepimpact", 0.7],
  [2, 6.0, "underground", 0.9], [2, 7.0, "sparkle", 0.6],
  // 4 · impossible tunnel
  [3, 1.0, "sparkle", 0.6], [3, 2.0, "airwoosh", 0.7], [3, 3.0, "tunnelwoosh", 0.6], [3, 5.0, "blow", 1],
  [3, 5.0, "quickimpact", 0.8], [3, 6.1, "underground", 0.8], [3, 6.4, "success", 0.7], [3, 7.0, "pop", 0.9],
  // 5 · first jump
  [4, 1.7, "zoomwoosh", 0.8], [4, 4.0, "pop", 0.8], [4, 6.1, "hint", 0.8],
  ...[0, 1, 2, 3, 4, 5, 6].map((k) => [4, 1.7 + k * 0.8, "click", 0.55]),
  // 6 · what happens to gravity
  [5, 0.05, "sparkle", 0.6], [5, 1.0, "pop", 0.8], [5, 3.7, "magic", 0.7], [5, 6.2, "success", 0.7],
  [5, 7.1, "pop", 0.8], [5, 8.3, "sparkle", 0.6], [5, 10.0, "chimes", 0.9],
  // 7 · the centre
  [6, 0.05, "reveal", 0.6], [6, 2.0, "heartbeat", 0.9], [6, 3.0, "bigimpact", 1], [6, 3.0, "zoomwoosh", 0.7],
  [6, 5.0, "pop", 0.8], [6, 7.1, "hint", 0.9],
  // 8 · out the other side
  [7, 0.05, "airwoosh", 0.7], [7, 3.0, "hint", 0.7], [7, 5.0, "reveal", 0.8], [7, 6.7, "success", 0.8],
  [7, 8.0, "alert", 0.4], [7, 8.4, "blow", 0.8],
  // 9 · air ruins it
  [8, 1.1, "pop", 0.8], [8, 3.6, "underground", 0.9], [8, 3.6, "alert", 0.3], [8, 6.9, "hint", 0.7], [8, 8.0, "magic", 0.7],
  // race
  [12, 0.05, "riser", 0.6], [12, 0.9, "pop", 0.8], [12, 1.9, "pop", 0.8], [12, 2.9, "pop", 0.8], [12, 3.9, "pop", 0.8],
  [12, 5.0, "heartbeat", 0.8], [12, 5.15, "click", 1], [12, 5.4, "click", 1], [12, 5.65, "click", 1],
  [12, 5.9, "reveal", 1], [12, 6.0, "zoomwoosh", 0.8], [12, 6.0, "jet", 0.45],
  [12, 6.29, "bigimpact", 0.8], [12, 6.55, "success", 0.8], [12, 6.72, "success", 0.8], [12, 6.95, "success", 0.8],
  [12, 6.75, "reveal", 0.7],
  // 10 · fastest fall
  [9, 1.0, "riser", 0.5], [9, 3.1, "pop", 0.8], [9, 6.1, "reveal", 0.9], [9, 6.1, "chimes", 0.8], [9, 7.1, "sparkle", 0.7],
  [9, 8.55, "glassHit", 0.9], [9, 9.4, "pop", 0.8], [9, 10.2, "hint", 0.8],
  // 11 · final test
  [10, 0.02, "rewind", 0.9], [10, 1.0, "success", 0.8],
  ...[0, 1, 2, 3, 4].map((k) => [10, 3.35 + k * 0.28, "pop", 0.75]),
  [10, 4.45, "hint", 0.8], [10, 4.9, "success", 0.9], [10, 4.9, "cheer", 0.7], [10, 4.95, "fanfare", 0.5],
  [10, 5.1, "applause", 0.8], [10, 7.3, "bell", 0.7],
];

// which music track plays under which visual scene
const MUSIC_OF = { 11: "discover", 0: "discover", 1: "discover", 2: "discover", 3: "discover", 4: "nightsky", 5: "nightsky", 6: "nightsky", 7: "nightsky", 8: "moonwalk", 12: "moonwalk", 9: "moonwalk", 10: "moonwalk" };

// continuous beds: {wind, machine, core, rumble}, each 0..1
function beds(vi, b, p) {
  const z = { wind: 0, machine: 0, core: 0, rumble: 0 };
  switch (vi) {
    case 11:
      z.wind = b >= 1 && b < 5 ? 0.3 + 0.4 * ease((b - 1) / 3) : 0;
      break;
    case 1:
      if (b >= 5) { z.machine = 0.55; z.rumble = 0.25; }
      break;
    case 2:
      z.machine = b < 7 ? 0.7 : 0.2;
      z.rumble = 0.3 + 0.2 * Math.sin(b * 2.2);
      z.core = b > 6 ? 0.5 : 0.1;
      break;
    case 3:
      z.core = 0.3;
      z.wind = b > 7 ? 0.2 : 0;
      break;
    case 4:
      z.wind = 0.1 + 0.85 * ease((b - 1) / 4);
      break;
    case 5:
      z.core = b > 9.5 ? 0.35 : 0;
      break;
    case 6:
      z.wind = b > 3 ? 0.1 + 0.5 * ease((b - 3) / 4) : 0;
      z.core = 0.2;
      break;
    case 7:
      z.wind = 0.5 + 0.4 * Math.sin(Math.min(1, b / 6) * Math.PI * 0.5);
      z.core = 0.12;
      break;
    case 8: {
      const osc = Math.abs(Math.cos(p * 9 * Math.PI)) * Math.exp(-3 * Math.max(0, (b - 3) / 8));
      z.wind = 0.3 + 0.6 * osc;
      z.core = 0.1;
      break;
    }
    case 12:
      z.wind = b >= 6 ? 0.5 : 0;
      break;
    case 9:
      z.wind = b > 1 && b < 6.1 ? 0.18 : 0;
      break;
    default:
  }
  return z;
}

export function createAudio() {
  let ac = null,
    master = null,
    musicBus = null,
    sfxBus = null,
    loadPromise = null;
  const buffers = {};
  const music = {};
  const loops = {};
  let userMusic = 0.8,
    userSfx = 0.9,
    muted = false,
    lastT = -1,
    lastVi = -1,
    lastB = 0,
    wasPlaying = false;

  function ensure(shared) {
    if (ac) return ac;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!shared && !AC) return null;
    ac = shared ?? new AC();
    if (ac.state === "suspended") ac.resume().catch(() => {});
    master = ac.createGain();
    master.gain.value = 1;
    master.connect(ac.destination);
    musicBus = ac.createGain();
    musicBus.connect(master);
    sfxBus = ac.createGain();
    sfxBus.connect(master);
    load();
    return ac;
  }

  function load() {
    if (loadPromise) return loadPromise;
    const jobs = [];
    const grab = (group, name, store) => {
      const url = urlOf(group, name);
      if (!url) return;
      jobs.push(
        fetch(url)
          .then((r) => r.arrayBuffer())
          .then((ab) => new Promise((res, rej) => ac.decodeAudioData(ab, res, rej)))
          .then((buf) => {
            store[name] = buf;
          })
          .catch(() => {}),
      );
    };
    SFX.forEach((n) => grab("sfx", n, buffers));
    MUSIC.forEach((n) => grab("music", n, buffers));
    loadPromise = Promise.all(jobs);
    return loadPromise;
  }

  function shot(name, vol = 1, rate = 1, when) {
    const buf = buffers[name];
    if (!ac || !buf || !sfxBus) return;
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    const g = ac.createGain();
    g.gain.value = vol * 0.9;
    src.connect(g);
    g.connect(sfxBus);
    src.start(when ?? ac.currentTime);
  }

  function ramp(param, v, tc = 0.15) {
    param.setTargetAtTime(v, ac.currentTime, tc);
  }

  function musicTrack(name) {
    if (music[name] || !buffers[name]) return music[name];
    const src = ac.createBufferSource();
    src.buffer = buffers[name];
    src.loop = true;
    const g = ac.createGain();
    g.gain.value = 0;
    src.connect(g);
    g.connect(musicBus);
    src.start();
    return (music[name] = { src, g });
  }

  // a looping bed made of overlapping, pre-faded copies so there is no click
  function loopLayer(name) {
    if (loops[name]) return loops[name];
    const g = ac.createGain();
    g.gain.value = 0;
    g.connect(sfxBus);
    return (loops[name] = { g, next: 0, buf: null });
  }
  const LOOP_FILE = { wind: "windtunnel", machine: "machine", core: "corehum", rumble: "rumble" };
  function tickLoop(key, level) {
    const L = loopLayer(key);
    ramp(L.g.gain, level, 0.25);
    const buf = buffers[LOOP_FILE[key]];
    if (!buf || level < 0.02) return;
    const now = ac.currentTime,
      step = Math.max(1, buf.duration - 0.6);
    if (L.next < now - 0.1) L.next = now;
    while (L.next < now + 0.5) {
      const src = ac.createBufferSource();
      src.buffer = buf;
      src.connect(L.g);
      src.start(L.next);
      L.next += step;
    }
  }

  function update(t, st) {
    if (!ac || !master) {
      lastT = t;
      return;
    }
    const { playing, mute, vi, b, p, music: mv, sfx: sv } = st;
    if (playing && ac.state === "suspended") ac.resume().catch(() => {});
    muted = mute;
    userMusic = mv ?? userMusic;
    userSfx = sv ?? userSfx;
    const open = playing && !muted;
    ramp(master.gain, muted ? 0 : 1, 0.1);
    ramp(sfxBus.gain, userSfx, 0.1);
    ramp(musicBus.gain, userMusic * 0.34, 0.1);

    // music cross-fade
    const want = MUSIC_OF[vi];
    for (const name of MUSIC) {
      if (name === want && open) musicTrack(name);
      const m = music[name];
      if (m) ramp(m.g.gain, open && name === want ? 1 : 0, 1.1);
    }
    // ambient beds
    const z = beds(vi, b, p);
    for (const key of Object.keys(LOOP_FILE)) tickLoop(key, open ? z[key] * 0.7 : 0);

    if (!open) {
      lastT = t;
      lastVi = vi;
      lastB = b;
      wasPlaying = false;
      return;
    }
    // resync after a seek instead of firing every skipped cue
    if (lastT < 0 || Math.abs(t - lastT) > 0.8 || !wasPlaying) {
      lastT = t;
      lastVi = vi;
      lastB = b;
      wasPlaying = true;
      return;
    }
    if (vi !== lastVi) {
      shot(vi === 11 ? "whoosh2" : "transition", 0.9);
      lastB = -1;
    }
    for (const [cv, cb, name, vol] of CUES)
      if (cv === vi && lastB < cb && b >= cb) shot(name, vol);
    lastT = t;
    lastVi = vi;
    lastB = b;
  }

  function attach(dest) {
    if (!ac || !master) return null;
    master.connect(dest);
    return ac;
  }
  function detach(dest) {
    try {
      master?.disconnect(dest);
    } catch {
      /* already detached */
    }
  }
  function dispose() {
    if (ac) ac.close().catch(() => {});
    ac = null;
    master = null;
  }
  // a short confirmation sound for the UI
  function ui(name, vol = 0.7) {
    shot(name, vol);
  }
  return {
    ensure,
    update,
    attach,
    detach,
    dispose,
    ui,
    ready: () => load(),
    get context() {
      return ac;
    },
  };
}
