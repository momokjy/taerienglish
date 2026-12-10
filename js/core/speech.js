// Natural speech engine: plays pre-generated Neural English MP3s (assets/audio/)
// when available, and falls back smoothly to device speechSynthesis (e.g. custom names
// or offline uncached lines) with natural pitch/rate bounds and BGM ducking.

import { sleep } from './util.js';
import { store } from './store.js';
import { bgm } from './sfx.js';

export const FAST = typeof location !== 'undefined' && /[?&]fast\b/.test(location.search); // test mode: no waiting for speech

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

// Novelty voices we never want to pick automatically.
const BAD = /(bad news|bahh|bells|boing|bubbles|cellos|wobble|zarvox|whisper|trinoids|organ|jester|superstar|albert|fred|junior|ralph|good news|deranged|hysterical|grandpa|grandma|eddy|reed|rocko|sandy|shelley|flo\b)/i;
const PREFER = [/\bana\b/i, /nicky/i, /samantha/i, /jenny/i, /aria/i, /\bava\b/i, /allison/i, /susan/i, /google us english/i, /karen/i, /tessa/i, /moira/i, /serena/i, /zira/i, /google uk english female/i, /natural/i];
const MALE = /\b(daniel|alex|fred|tom|aaron|arthur|gordon|guy|david|mark|james|george|ryan|eric|christopher|brian|evan|nathan|oliver|rishi|lee|roger|steffan|andrew|thomas|liam|reed|eddy|rocko|grandpa)\b/i;

export const youngTag = (v) => (/\bana\b/i.test(v.name) ? '어린이 목소리' : /junior/i.test(v.name) ? '어린이 목소리(기계음)' : /nicky/i.test(v.name) ? '앳된 목소리' : '');

let voices = [];
let cached = null;
let active = 0;
let currentEnd = null;
let speechTok = 0;
const keep = new Set(); // avoid GC of utterances (Chrome bug)
const listeners = new Set();

// Pre-generated Neural audio manifest + shared HTMLAudioElement
let manifest = null;
let manifestPromise = null;
const player = typeof Audio !== 'undefined' ? new Audio() : null;
if (player) {
  player.preload = 'auto';
  player.preservesPitch = true;
}

function loadManifest() {
  if (manifestPromise || typeof fetch === 'undefined') return manifestPromise;
  manifestPromise = Promise.race([
    fetch('assets/audio/manifest.json')
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => (manifest = j || {}))
      .catch(() => (manifest = {})),
    sleep(1500).then(() => manifest || {}),
  ]);
  return manifestPromise;
}
if (!FAST) loadManifest();

const normKey = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');

function lookupAudio(voice, text) {
  if (!manifest) return null;
  const t = normKey(text);
  if (!t) return null;
  return manifest[`${voice}|${t}`] || manifest[`*|${t}`] || null;
}

function loadVoices() {
  voices = synth ? synth.getVoices() : [];
  cached = null;
  listeners.forEach((f) => f());
}
if (synth) {
  loadVoices();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
  else synth.onvoiceschanged = loadVoices;
}

export const hasTTS = !!synth;
export const onVoices = (f) => listeners.add(f);
export const englishVoices = () => voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
export const resetVoice = () => (cached = null);

export function currentVoice() {
  if (cached) return cached;
  const en = englishVoices();
  if (!en.length) return null;
  const want = store.settings.voiceURI;
  if (want) {
    const v = en.find((x) => x.voiceURI === want);
    if (v) return (cached = v);
  }
  const score = (v) => {
    let s = 0;
    if (/en[-_]US/i.test(v.lang)) s += 4;
    else if (/en[-_](GB|AU|CA|IE|NZ)/i.test(v.lang)) s += 2;
    const i = PREFER.findIndex((r) => r.test(v.name));
    if (i >= 0) s += 20 - i;
    if (BAD.test(v.name)) s -= 30;
    if (MALE.test(v.name)) s -= 15;
    if (/enhanced|premium/i.test(v.name)) s += 2;
    return s;
  };
  return (cached = en.slice().sort((a, b) => score(b) - score(a))[0]);
}

const estimate = (text, rate) => 500 + (text.length * 70) / rate;

function playClip(file, rate, tok) {
  if (!player) return Promise.resolve(false);
  return new Promise((resolve) => {
    let done = false;
    const cleanup = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      player.onended = null;
      player.onerror = null;
      if (currentEnd === abort) currentEnd = null;
      resolve(ok);
    };
    const abort = () => {
      try {
        player.pause();
      } catch {
        /* ignore */
      }
      cleanup(true);
    };
    currentEnd = abort;
    player.onended = () => cleanup(true);
    player.onerror = () => cleanup(false);
    const timer = setTimeout(() => cleanup(true), 12000);
    player.src = `assets/audio/${file}`;
    player.playbackRate = Math.max(0.85, Math.min(1.15, rate));
    player.preservesPitch = true;
    const p = player.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (tok === speechTok) cleanup(false);
      });
    }
  });
}

function speakTTS(text, { pitch = 1, rate = 1 } = {}) {
  const r = Math.max(0.75, Math.min(1.25, (store.settings.rate || 0.95) * Math.max(0.9, rate)));
  if (!synth) return sleep(estimate(text, r));

  return new Promise((resolve) => {
    const hadSpeech = synth.speaking || synth.pending;
    if (hadSpeech) synth.cancel();

    const u = new SpeechSynthesisUtterance(text);
    const v = currentVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else u.lang = 'en-US';
    u.rate = r;
    u.pitch = Math.max(0.85, Math.min(1.25, pitch * (store.settings.pitch || 1)));
    u.volume = 1;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      keep.delete(u);
      if (currentEnd === finish) currentEnd = null;
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;
    const timer = setTimeout(finish, estimate(text, r) + 3000);
    keep.add(u);
    currentEnd = finish;
    const go = () => {
      if (done) return;
      synth.speak(u);
      if (synth.paused) synth.resume();
    };
    if (hadSpeech) setTimeout(go, 60);
    else go();
  });
}

export async function speak(text, { voice = 'momo', pitch = 1, rate = 1 } = {}) {
  text = String(text ?? '').trim();
  if (!text) return;
  if (FAST) return sleep(15);

  const tok = ++speechTok;
  currentEnd?.();
  if (synth && (synth.speaking || synth.pending)) synth.cancel();

  active++;
  bgm.duck(true);
  try {
    if (store.settings.voiceMode !== 'tts') {
      if (!manifest) await loadManifest();
      if (tok !== speechTok) return;
      const clipRate = ((store.settings.rate || 0.95) / 0.95) * Math.max(0.92, Math.min(1.08, rate));
      const file = lookupAudio(voice, text);
      if (file) {
        const ok = await playClip(file, clipRate, tok);
        if (ok || tok !== speechTok) return;
      }
    }
    if (tok !== speechTok) return;
    await speakTTS(text, { pitch, rate });
  } finally {
    active = Math.max(0, active - 1);
    if (active === 0) bgm.duck(false);
  }
}

export function stopSpeaking() {
  speechTok++;
  currentEnd?.();
  if (player && !player.paused) {
    try {
      player.pause();
    } catch {
      /* ignore */
    }
  }
  if (synth && (synth.speaking || synth.pending)) synth.cancel();
  if (active === 0) bgm.duck(false);
}

export const isSpeaking = () => active > 0;

export async function idle() {
  while (active > 0) await sleep(80);
}

/** iOS needs the first audio/speech playback inside a user gesture. */
export function unlockSpeech() {
  loadManifest();
  if (player) {
    try {
      // 1-sample silent WAV to unlock HTMLAudioElement on iOS Safari
      player.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      player.play()?.then(() => player.pause()).catch(() => {});
    } catch {
      /* ignore */
    }
  }
  if (!synth) return;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    synth.speak(u);
  } catch {
    /* ignore */
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSpeaking();
  });
}
