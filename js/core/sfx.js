// Warm acoustic-style synthesized sound effects, playful animal cues, and gentle music-box BGM.

let ac = null;
let out = null;
let bgmGain = null;
let noiseBuf = null;

export function audioCtx() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ac = new AC();
      out = ac.createGain();
      out.gain.value = 0.85;
      out.connect(ac.destination);
      bgmGain = ac.createGain();
      bgmGain.gain.value = 0.055;
      bgmGain.connect(ac.destination);
    } catch {
      return null;
    }
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return ac;
}

export function unlockAudio() {
  const c = audioCtx();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  g.gain.value = 0.0001;
  o.connect(g).connect(out);
  o.start();
  o.stop(c.currentTime + 0.02);
}

/** Warm marimba/celesta tone with soft harmonic overtone. */
function chime(f, d, { vol = 0.16, at = 0, to = null, harmonic = true, target } = {}) {
  const c = audioCtx();
  if (!c) return;
  const dest = target || out;
  const t = c.currentTime + at;

  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);

  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);

  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + d + 0.04);

  if (harmonic) {
    const o2 = c.createOscillator();
    const g2 = c.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(f * 2, t);
    if (to) o2.frequency.exponentialRampToValueAtTime(to * 2, t + d);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(vol * 0.25, t + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.45);
    o2.connect(g2).connect(dest);
    o2.start(t);
    o2.stop(t + d * 0.5 + 0.04);
  }
}

function noise(d, { at = 0, vol = 0.18, type = 'bandpass', f = 1200, to = null, q = 1 } = {}) {
  const c = audioCtx();
  if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  }
  const t = c.currentTime + at;
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const fl = c.createBiquadFilter();
  fl.type = type;
  fl.frequency.setValueAtTime(f, t);
  if (to) fl.frequency.exponentialRampToValueAtTime(to, t + d);
  fl.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  s.connect(fl).connect(g).connect(out);
  s.start(t);
  s.stop(t + d + 0.05);
}

export const sfx = {
  tap: () => chime(660, 0.09, { vol: 0.12 }),
  pop: () => chime(460, 0.14, { to: 980, vol: 0.18, harmonic: false }),
  ding: () => {
    chime(987.77, 0.22, { vol: 0.15 });
    chime(1318.5, 0.36, { vol: 0.16, at: 0.09 });
  },
  boing: () => {
    chime(330, 0.24, { to: 210, vol: 0.14, harmonic: false });
    chime(262, 0.2, { to: 294, vol: 0.08, at: 0.12, harmonic: false });
  },
  sparkle: () => [1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => chime(f, 0.24, { vol: 0.1, at: i * 0.055 })),
  fanfare: () => {
    [523.25, 659.25, 783.99].forEach((f, i) => chime(f, 0.22, { vol: 0.14, at: i * 0.11 }));
    chime(1046.5, 0.55, { vol: 0.18, at: 0.33 });
    chime(783.99, 0.55, { vol: 0.1, at: 0.33 });
    chime(659.25, 0.55, { vol: 0.09, at: 0.33 });
  },
  whoosh: () => noise(0.32, { f: 380, to: 2100, vol: 0.11 }),
  munch: () => [0, 0.15, 0.3].forEach((at) => noise(0.085, { at, f: 850, vol: 0.18, q: 0.8 })),
  brush: () => noise(0.1, { type: 'highpass', f: 2400, vol: 0.05 }),
  bubble: () => chime(520 + Math.random() * 520, 0.09, { to: 1350, vol: 0.07, harmonic: false }),
  splash: () => noise(0.38, { type: 'lowpass', f: 2800, to: 520, vol: 0.15 }),
  clap: () => noise(0.08, { f: 1450, q: 0.6, vol: 0.28 }),
  stomp: () => chime(130, 0.22, { to: 58, vol: 0.26, harmonic: false }),
  beat: () => chime(440, 0.09, { vol: 0.11 }),
  magic: () => [783.99, 987.77, 1174.66, 1567.98, 1975.53].forEach((f, i) => chime(f, 0.28, { vol: 0.09, at: i * 0.065 })),
  sticker: () => [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => chime(f, 0.26, { vol: 0.12, at: i * 0.075 })),
  click: () => chime(920, 0.05, { vol: 0.08, harmonic: false }),
  animal: (id) => {
    if (id === 'dog') {
      chime(340, 0.09, { to: 240, vol: 0.14 });
      chime(380, 0.11, { to: 260, vol: 0.14, at: 0.14 });
    } else if (id === 'cat') {
      chime(620, 0.34, { to: 460, vol: 0.13 });
    } else if (id === 'duck') {
      chime(440, 0.09, { to: 370, vol: 0.12 });
      chime(430, 0.1, { to: 360, vol: 0.12, at: 0.13 });
    } else if (id === 'pig') {
      chime(210, 0.09, { to: 280, vol: 0.13, harmonic: false });
      chime(230, 0.1, { to: 300, vol: 0.13, at: 0.13, harmonic: false });
    } else if (id === 'cow') {
      chime(165, 0.48, { to: 138, vol: 0.15 });
    } else if (id === 'frog') {
      chime(260, 0.09, { to: 480, vol: 0.13, harmonic: false });
      chime(290, 0.1, { to: 520, vol: 0.13, at: 0.13, harmonic: false });
    }
  },
};

export function playSfx(name) {
  try {
    sfx[name]?.();
  } catch {
    /* audio is optional */
  }
}

// ---------------------------------------------------------------- Gentle Music-Box BGM

// Soft C-major pentatonic playroom melody (frequencies in Hz, 0 = rest)
const MELODY = [
  523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 0,
  587.33, 659.25, 783.99, 523.25, 659.25, 587.33, 523.25, 0,
  783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 0,
  523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
];

let bgmTimer = null;
let bgmStep = 0;
let bgmEnabled = true;
let bgmRunning = false;
let bgmDucked = false;

function syncBgmGain() {
  if (!ac || !bgmGain) return;
  const target = !bgmEnabled || document.hidden ? 0 : bgmDucked ? 0.014 : 0.055;
  try {
    bgmGain.gain.cancelScheduledValues(ac.currentTime);
    bgmGain.gain.setTargetAtTime(target, ac.currentTime, 0.12);
  } catch {
    bgmGain.gain.value = target;
  }
}

function tickBgm() {
  if (!bgmRunning || !bgmEnabled || document.hidden) return;
  const f = MELODY[bgmStep % MELODY.length];
  bgmStep++;
  if (f > 0 && bgmGain) {
    chime(f, 0.55, { vol: 0.42, harmonic: false, target: bgmGain });
  }
}

export const bgm = {
  start() {
    audioCtx();
    bgmRunning = true;
    syncBgmGain();
    if (!bgmTimer) {
      bgmTimer = setInterval(tickBgm, 520);
    }
  },
  stop() {
    bgmRunning = false;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  },
  setEnabled(on) {
    bgmEnabled = !!on;
    syncBgmGain();
    if (bgmEnabled && !bgmRunning) this.start();
  },
  duck(on) {
    bgmDucked = !!on;
    syncBgmGain();
  },
  isEnabled() {
    return bgmEnabled;
  },
};

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', syncBgmGain);
}
