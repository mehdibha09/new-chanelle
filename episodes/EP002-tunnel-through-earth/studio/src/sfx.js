/*
 * EP.002 sound design — synthesised, no audio files.
 *
 * The film has to stay a single self-contained HTML file, so every effect is
 * generated with the Web Audio API:
 *   bed     low drone that follows the scene mood
 *   wind    filtered noise driven by the fall speed
 *   rumble  filtered noise for the drill and the deep crust
 *   heat    soft shimmer near the core
 *   cues    a whoosh on scene cuts, a thump where the story hits something and
 *           a chime on arrival
 *
 * `update(t, state)` is called once per rendered frame; `attach(dest)` routes the
 * mix into the MediaRecorder destination so exported video keeps the sound.
 */

const lerp = (a, b, t) => a + (b - a) * t;

export function createSfx() {
  let ac = null;
  let master = null;
  let noise = null;
  let layers = null;
  let muted = false;
  let volume = 0;
  let lastT = -1;
  let lastIndex = -1;
  let recording = false;

  function makeNoise(context, seconds) {
    const buffer = context.createBuffer(
      1,
      Math.floor(context.sampleRate * seconds),
      context.sampleRate,
    );
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      // white noise, gently rounded: flat enough that a bandpass lands where the
      // small speakers of a laptop or a phone can actually reproduce it
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }
    return buffer;
  }

  function gain(value = 0) {
    const g = ac.createGain();
    g.gain.value = value;
    g.connect(master);
    return g;
  }

  function loop() {
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.start();
    return src;
  }

  function build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = new AC();
    master = ac.createGain();
    master.gain.value = 0;
    master.connect(ac.destination);
    noise = makeNoise(ac, 3);

    // bed: a low drone with audible harmonics, plus a slow amplitude wobble.
    // Pure 55 Hz sines vanish on laptop speakers, so the chord sits at 98-392 Hz.
    const bedGain = gain(0);
    const bedFilter = ac.createBiquadFilter();
    bedFilter.type = "lowpass";
    bedFilter.frequency.value = 2000;
    bedFilter.connect(bedGain);
    const lfo = ac.createOscillator(),
      lfoGain = ac.createGain();
    lfo.frequency.value = 0.13;
    lfoGain.gain.value = 0.03;
    lfo.connect(lfoGain);
    lfoGain.connect(bedGain.gain);
    lfo.start();
    for (const [freq, type, level, detune] of [
      [98, "sine", 0.14, 0],
      [147, "sine", 0.12, 4],
      [196, "triangle", 0.2, -6],
      [294, "sine", 0.17, 7],
      [392, "triangle", 0.09, -9],
    ]) {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      g.gain.value = level;
      o.connect(g);
      g.connect(bedFilter);
      o.start();
    }

    // air: a quiet always-on hiss that gives the mix presence on any speaker
    const airGain = gain(0.3);
    const airFilter = ac.createBiquadFilter();
    airFilter.type = "bandpass";
    airFilter.frequency.value = 900;
    airFilter.Q.value = 0.35;
    const airSrc = loop();
    airSrc.connect(airFilter);
    airFilter.connect(airGain);
    // a touch of top end so the textures do not sound like a muffled hum
    const sparkleGain = gain(0.045);
    const sparkleFilter = ac.createBiquadFilter();
    sparkleFilter.type = "highpass";
    sparkleFilter.frequency.value = 2800;
    sparkleFilter.connect(sparkleGain);
    const sparkleSrc = loop();
    sparkleSrc.connect(sparkleFilter);

    // wind: noise through a bandpass whose centre follows the fall speed
    const windGain = gain(0);
    const windFilter = ac.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.value = 1200;
    windFilter.Q.value = 0.6;
    const windSrc = loop();
    windSrc.connect(windFilter);
    windFilter.connect(windGain);

    // rumble: the drill and the deep crust
    const rumbleGain = gain(0);
    const rumbleFilter = ac.createBiquadFilter();
    rumbleFilter.type = "lowpass";
    rumbleFilter.frequency.value = 220;
    rumbleFilter.Q.value = 0.7;
    const rumbleSrc = loop();
    rumbleSrc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    // a band around 420 Hz keeps the drill audible on small speakers
    const grindFilter = ac.createBiquadFilter();
    grindFilter.type = "bandpass";
    grindFilter.frequency.value = 430;
    grindFilter.Q.value = 1.1;
    grindFilter.connect(rumbleGain);
    const grindSrc = loop();
    grindSrc.connect(grindFilter);

    // a sub an octave below the rumble keeps the weight without eating the mids
    const subFilter = ac.createBiquadFilter();
    subFilter.type = "lowpass";
    subFilter.frequency.value = 110;
    subFilter.connect(rumbleGain);
    subFilter.Q.value = 0.5;
    const subSrc = loop();
    const subTrim = ac.createGain();
    subTrim.gain.value = 0.35;
    subFilter.disconnect();
    subFilter.connect(subTrim);
    subTrim.connect(rumbleGain);
    subSrc.connect(subFilter);

    // heat: high shimmer near the core
    const heatGain = gain(0);
    const heatFilter = ac.createBiquadFilter();
    heatFilter.type = "highpass";
    heatFilter.frequency.value = 3200;
    const heatSrc = loop();
    heatSrc.connect(heatFilter);
    heatFilter.connect(heatGain);

    layers = { bedGain, windGain, windFilter, rumbleGain, heatGain };
    return ac;
  }

  function ensure() {
    if (!ac) {
      try {
        build();
      } catch {
        ac = null;
        return null;
      }
    }
    if (ac && ac.state === "suspended") ac.resume().catch(() => {});
    return ac;
  }

  function ramp(param, value, time = 0.25, at) {
    if (!ac) return;
    param.setTargetAtTime(value, at ?? ac.currentTime, time / 3);
  }

  function burst({ type = "bandpass", from = 400, to = 2400, q = 0.8, level = 0.25, dur = 0.6 }, at) {
    if (!ac) return;
    const now = at ?? ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const filter = ac.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), now + dur * 0.7);
    const env = ac.createGain();
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(level, now + dur * 0.25);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(filter);
    filter.connect(env);
    env.connect(master);
    src.start(now);
    src.stop(now + dur + 0.05);
  }

  function tone({ freq = 440, to = freq, type = "sine", level = 0.2, dur = 0.35, delay = 0 }, at) {
    if (!ac) return;
    const now = (at ?? ac.currentTime) + delay;
    const osc = ac.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (to !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), now + dur);
    const env = ac.createGain();
    env.gain.setValueAtTime(0, now);
    env.gain.linearRampToValueAtTime(level, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(env);
    env.connect(master);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  const whoosh = (at) => burst({ from: 420, to: 2600, level: 0.3, dur: 0.7 }, at);
  const thump = (at) => {
    tone({ freq: 150, to: 60, level: 0.35, dur: 0.45 }, at);
    tone({ freq: 300, to: 120, type: "triangle", level: 0.12, dur: 0.22 }, at);
    burst({ type: "lowpass", from: 1400, to: 200, level: 0.26, dur: 0.28 }, at);
  };
  const chime = (at) => {
    tone({ freq: 880, level: 0.22, dur: 0.7 }, at);
    tone({ freq: 1320, level: 0.14, dur: 0.9, delay: 0.09 }, at);
  };
  // immediate feedback that the mixer is alive when playback starts or stops
  const startCue = (at) => {
    tone({ freq: 520, to: 780, type: "triangle", level: 0.12, dur: 0.2 }, at);
    tone({ freq: 780, level: 0.08, dur: 0.3, delay: 0.14 }, at);
  };
  const stopCue = (at) => tone({ freq: 520, to: 320, type: "triangle", level: 0.1, dur: 0.18 }, at);

  // Discrete hits, keyed to scene + beat so they land on the drawing.
  const cues = [
    { i: 1, b: 5.5, fire: thump }, // the giant drill arrives
    { i: 2, b: 6, fire: thump }, // heat and pressure, the core appears
    { i: 3, b: 6.1, fire: thump }, // the shaft reaches the molten core
    { i: 8, b: 3.7, fire: thump }, // the air is back, forces appear
    { i: 10, b: 4.9, fire: chime }, // arrival
  ];

  function mix(i, b, p) {
    // per-scene continuous balance: bed, wind, rumble, heat
    const ease = (x) => x * x * (3 - 2 * x);
    switch (i) {
      case 0:
        return { bed: 0.34, wind: 0.05, rumble: 0, heat: 0 };
      case 1:
        return { bed: 0.28, wind: 0.06, rumble: b > 4 ? 0.5 : 0.16, heat: 0 };
      case 2:
        return { bed: 0.3, wind: 0, rumble: 0.45 + 0.2 * Math.sin(b * 2.2), heat: b > 6 ? 0.22 : 0.05 };
      case 3:
        return { bed: 0.36, wind: 0.04, rumble: 0.3, heat: 0.16 };
      case 4:
        return { bed: 0.22, wind: 0.15 + 0.85 * ease(Math.min(1, Math.max(0, (b - 1) / 4))), rumble: 0, heat: 0 };
      case 5:
        return { bed: 0.4, wind: 0.12, rumble: 0, heat: 0.05 };
      case 6:
        return { bed: 0.28, wind: 0.1 + 0.5 * ease(Math.min(1, b / 7)), rumble: 0, heat: 0 };
      case 7:
        return { bed: 0.24, wind: 0.55 + 0.4 * Math.sin(Math.min(1, b / 6) * Math.PI * 0.5), rumble: 0.08, heat: 0.1 };
      case 8: {
        const osc = Math.abs(Math.cos(p * 9 * Math.PI)) * Math.exp(-3 * Math.max(0, (b - 3) / 8));
        return { bed: 0.3, wind: 0.35 + 0.6 * osc, rumble: 0.1, heat: 0.08 };
      }
      case 9:
        return { bed: 0.3, wind: 0.1, rumble: 0.1, heat: 0 };
      default:
        return { bed: 0.32, wind: 0.08, rumble: 0.05, heat: 0 };
    }
  }

  let lastBeat = 0;
  let wasPlaying = false;

  function update(time, { playing, mute, index, beat, progress, now }) {
    if (mute !== undefined) muted = mute;
    const at = now ?? ac?.currentTime;
    if (!ac || !layers) {
      lastT = time;
      lastIndex = index;
      lastBeat = beat;
      return;
    }
    const target = muted || !playing ? 0 : 1;
    volume = lerp(volume, target, 0.25);
    ramp(master.gain, volume, 0.2, at);

    const m = mix(index, beat, progress);
    const open = playing && !muted;
    ramp(layers.bedGain.gain, open ? m.bed : 0, 0.4, at);
    ramp(layers.windGain.gain, open ? m.wind * 0.6 : 0, 0.25, at);
    ramp(layers.windFilter.frequency, 420 + 1500 * Math.min(1, m.wind), 0.2, at);
    ramp(layers.rumbleGain.gain, open ? m.rumble * 0.45 : 0, 0.3, at);
    ramp(layers.heatGain.gain, open ? m.heat * 0.8 : 0, 0.4, at);

    if (!open) {
      lastT = time;
      lastIndex = index;
      lastBeat = beat;
      return;
    }

    // a jump means the user seeked: resync instead of firing every skipped cue
    if (lastT < 0 || Math.abs(time - lastT) > 0.8) {
      lastT = time;
      lastIndex = index;
      lastBeat = beat;
      return;
    }

    if (playing && !wasPlaying) startCue(at);
    if (!playing && wasPlaying) stopCue(at);
    wasPlaying = playing;

    if (index !== lastIndex) whoosh(at);
    else
      for (const cue of cues)
        if (cue.i === index && lastBeat < cue.b && beat >= cue.b) cue.fire(at);


    lastT = time;
    lastIndex = index;
    lastBeat = beat;
  }

  function attach(dest) {
    if (!ac || !master) return null;
    master.connect(dest);
    recording = true;
    return ac;
  }

  function detach(dest) {
    if (!ac || !master || !dest) return;
    try {
      master.disconnect(dest);
    } catch {
      /* already gone */
    }
    recording = false;
  }

  function isRecording() {
    return recording;
  }

  function dispose() {
    if (ac) ac.close().catch(() => {});
    ac = null;
    layers = null;
    master = null;
  }

  return { ensure, update, attach, detach, isRecording, dispose, get context() { return ac; } };
}
