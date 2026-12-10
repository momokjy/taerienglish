// Generates pre-recorded Neural English MP3 clips for Taeri's English Friends.
// Usage:
//   node scripts/gen-audio.mjs --dry-run
//   node scripts/gen-audio.mjs

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

import { UNITS } from '../js/content/units.js';
import { W, wordText, wordLine } from '../js/content/vocab.js';

const OUT_DIR = path.resolve('assets/audio');
const MANIFEST_PATH = path.join(OUT_DIR, 'manifest.json');
const DRY = process.argv.includes('--dry-run');

const VOICE_MAP = {
  momo: 'en-US-AnaNeural',
  kid: 'en-US-AnaNeural',
  puff: 'en-US-AvaNeural',
  lulu: 'en-US-AriaNeural',
  narrator: 'en-US-JennyNeural',
};

const NAMES = { momo: 'Momo', puff: 'Puff', lulu: 'Lulu' };
const BUDDIES = ['momo', 'puff', 'lulu'];
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const PRAISE = ['Yes!', 'Great!', 'Good job!', "That's right!", 'Wow!', 'You got it!', 'Super!'];
const PARTS = {
  head: { word: 'head', pl: false },
  eyes: { word: 'eyes', pl: true },
  ears: { word: 'ears', pl: true },
  nose: { word: 'nose', pl: false },
  mouth: { word: 'mouth', pl: false },
  hands: { word: 'hands', pl: true },
  tummy: { word: 'tummy', pl: false },
  feet: { word: 'feet', pl: true },
};

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const normKey = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');

function fillDefault(text, buddy = 'momo') {
  const idx = BUDDIES.indexOf(buddy);
  const friend = BUDDIES[(idx + 1) % 3];
  const friend2 = BUDDIES[(idx + 2) % 3];
  return String(text ?? '').replace(/\{(\w+)\}/g, (m, k) => {
    if (k === 'name') return 'Taeri';
    if (k === 'buddy') return NAMES[buddy];
    if (k === 'friend') return NAMES[friend];
    if (k === 'friend2') return NAMES[friend2];
    if (NAMES[k]) return NAMES[k];
    return m;
  });
}

function collect() {
  const items = new Map();
  const add = (voice, text) => {
    const t = normKey(text);
    if (!t) return;
    const k = `${voice}|${t}`;
    if (!items.has(k)) items.set(k, { voice, text: t });
  };
  const addAllBuddies = (textOrTmpl) => {
    for (const b of BUDDIES) add(b, fillDefault(textOrTmpl, b));
  };

  // 1. Home, greetings, taps, rewards, stickers, closet, parent test lines
  const sharedBuddyLines = [
    "Good morning, {name}! Let's play!",
    "Good afternoon, {name}! Let's play!",
    "Good evening, {name}! Let's play!",
    "Yay! Let's play, {name}!",
    'What do you want to play?',
    'Pick one!',
    "Let's play!",
    'Hee hee!',
    'I love you, {name}!',
    "You're my best friend!",
    'Tickle, tickle!',
    'Hello, {name}!',
    'Hug me!',
    'Play and get a sticker!',
    "Let's get stickers!",
    'Wow! One sticker!',
    'Wow! A sticker for you!',
    'Great job, {name}!',
    'You did it, {name}!',
    'Wonderful, {name}!',
    'Super, {name}!',
    'Hooray! Well done, {name}!',
    'I like it!',
    'So pretty!',
    'Yay! Thank you!',
    'Look at me!',
    'Play and get stars!',
    "Hi! I'm your English friend!",
    "Good morning! Let's play!",
    "Hi! I'm {momo}! Let's play!",
    "Hi! I'm {buddy}!",
    'Tap the boxes!',
    "Let's look! Tap the boxes!",
    'Tap a box!',
    'Say it with me!',
    'Listen and touch!',
    'Listen!',
    'Your turn!',
    "Let's try again!",
    'Great job!',
    'Wow! Very good!',
    'Perfect!',
    'Yay! You did it!',
    "Let's do it together! Ready?",
    'Ready? Go!',
    "Let's go!",
    'Wow! Super!',
    'Good moving!',
    'Yay!',
    "Balloons! Let's pop them!",
    'Tap and count!',
    'Touch me!',
    'Touch me! Tap, tap!',
    "Let's play! Listen!",
    'All clean!',
    'You found them all!',
    'Yummy! Thank you!',
    'Mmm, yummy! Thank you!',
    'Thank you! Delicious!',
    ...PRAISE,
  ];
  for (const line of sharedBuddyLines) addAllBuddies(line);
  for (let n = 2; n <= 10; n++) addAllBuddies(`Wow! ${n} stickers!`);
  for (let n = 1; n <= 10; n++) addAllBuddies(`${cap(NUM[n])}!`);

  // 2. Vocab
  for (const v of Object.values(W)) {
    addAllBuddies(wordLine(v));
    if (v.s) addAllBuddies(v.s);
  }

  // 3. Units & activities
  const resolveRole = (role, activeBuddy) => {
    const idx = BUDDIES.indexOf(activeBuddy);
    if (role === 'buddy') return activeBuddy;
    if (role === 'friend') return BUDDIES[(idx + 1) % 3];
    if (role === 'friend2') return BUDDIES[(idx + 2) % 3];
    return BUDDIES.includes(role) ? role : activeBuddy;
  };

  for (const u of UNITS) {
    addAllBuddies(u.title);
    addAllBuddies(`${u.title} You did it all! Play again?`);
    addAllBuddies(`${u.title} Let's play!`);

    for (const p of u.parent.phrases) add('narrator', p[0]);

    for (const act of u.activities) {
      if (act.intro) addAllBuddies(act.intro);

      if (act.type === 'listen') {
        const words = act.words.map((id) => W[id]);
        for (const ans of words) {
          const chars = ans.mood ? BUDDIES : [''];
          for (const ch of chars) {
            const extra = ch ? { char: NAMES[ch] } : {};
            add('momo', fillDefault(wordText(act.q || 'Where is the {t}?', ans, extra)));
            add('momo', fillDefault(wordText(act.ok || '{T}!', ans, extra)));
            add('momo', fillDefault(wordText(act.nope || "That's {one}.", ans, extra)));
          }
        }
      }

      if (act.type === 'balloons') {
        for (const id of act.words) {
          const v = W[id];
          add('momo', wordText(act.q || 'Pop the {t} balloon!', v));
          add('momo', wordText("That's {t}!", v));
          add('momo', wordText('{T}!', v));
        }
      }

      if (act.type === 'drag') {
        const mode = act.mode || 'eat';
        const pool = (act.pool || act.rounds.map((r) => r.want)).map((id) => W[id]);
        if (mode === 'eat' || mode === 'wear' || mode === 'box') {
          for (let ri = 0; ri < pool.length; ri++) {
            const want = pool[ri];
            const askText = {
              eat: (ri === 0 ? "I'm hungry! " : '') + 'Can I have {one}, please?',
              wear: 'Put on the {t}!',
              box: 'Put the {t} in the box!',
            }[mode];
            add('momo', wordText(askText, want));
            if (mode === 'eat') {
              add('momo', wordText("That's {one}.", want));
              if (ri > 0) add('momo', wordText('Can I have {one}, please?', want));
            } else if (mode === 'wear') {
              for (const suf of ['I like it!', 'Thank you!', 'Cool!']) {
                add('momo', wordText(`{T} on! ${suf}`, want));
              }
            } else if (mode === 'box') {
              add('momo', wordText('{T}, in the box!', want));
            }
          }
        } else if (mode === 'give') {
          for (const rd of act.rounds) {
            const want = W[rd.want];
            const need = rd.n || 1;
            add('momo', wordText(`Can I have ${NUM[need]} {pl}, please?`, want));
            add('momo', `${cap(NUM[need])} ${need === 1 ? want.t : want.pl}! Thank you!`);
          }
        }
      }

      if (act.type === 'count') {
        for (const rd of act.rounds) {
          const v = W[rd.v];
          const n = rd.n;
          const word = (k) => (k === 1 ? v.t : v.pl || v.t);
          add('momo', `Let's count the ${word(2)}!`);
          add('momo', `${cap(NUM[n])} ${word(n)}!`);
          const q = `How many ${word(2)}?`;
          add('momo', q);
          add('momo', `Yes! ${cap(NUM[n])}!`);
          const opts = [n - 1, n, n + 1].map((x) => (x < 1 ? n + 2 : x > 10 ? n - 2 : x));
          for (const x of opts) add('momo', `${cap(NUM[x])}? Hmm...`);
        }
      }

      if (act.type === 'touch') {
        const parts = act.parts || Object.keys(PARTS);
        for (const p of parts) {
          const P = PARTS[p];
          add('momo', `My ${P.word}!`);
          add('momo', `Where ${P.pl ? 'are' : 'is'} my ${P.word}?`);
          add('momo', `Now touch your ${P.word}!`);
          add('momo', 'Good!');
          add('momo', 'Great!');
          add('momo', `Yes! ${cap(P.word)}!`);
          add('momo', `That's my ${P.word}!`);
        }
      }

      if (act.type === 'scrub') {
        for (const t of act.tasks) {
          if (t.pre) add('momo', t.pre);
          add('momo', t.say);
          if (t.chant) add('momo', t.chant);
          add('momo', t.done);
        }
      }

      if (act.type === 'say') {
        for (const it of act.items) {
          const line = fillDefault(it.t);
          add('momo', line);
          add('momo', `Good try! ${line}`);
        }
      }

      if (act.type === 'move') {
        for (const it of act.items) {
          add('momo', it.t);
          if (it.beat) add('momo', it.beat);
        }
      }

      if (act.type === 'talk') {
        const walk = (steps, defaultWhoRole) => {
          for (const s of steps) {
            const role = s.who || defaultWhoRole;
            if (s.n) add('narrator', fillDefault(s.n));
            if (s.c) {
              if (s.who && BUDDIES.includes(s.who)) {
                add(s.who, fillDefault(s.c, s.who));
              } else {
                for (const activeBuddy of BUDDIES) {
                  const actual = resolveRole(role, activeBuddy);
                  add(actual, fillDefault(s.c, activeBuddy));
                }
              }
            }
            if (s.all) add('momo', fillDefault(s.all));
            if (s.taps) for (const tl of s.taps) addAllBuddies(tl);
            if (s.hint) add('narrator', fillDefault(s.hint));
            if (s.say) {
              const line = fillDefault(s.say.t);
              add('momo', line);
              add('momo', `Good try! ${line}`);
            }
            if (s.choice) {
              if (s.prompt) addAllBuddies(s.prompt);
              for (const o of s.choice) {
                add('kid', fillDefault(o.t));
                add('momo', fillDefault(o.t));
                if (o.then) walk(o.then, role);
              }
            }
          }
        };
        walk(act.steps, act.cast?.[0] || 'buddy');
      }
    }
  }

  return [...items.values()];
}

const list = collect();
const uniqueFiles = new Set(list.map((x) => `${VOICE_MAP[x.voice]}|${x.text}`));
console.log(`Manifest keys: ${list.length}, Unique MP3 files: ${uniqueFiles.size}`);

if (DRY) {
  const byVoice = {};
  for (const x of list) byVoice[x.voice] = (byVoice[x.voice] || 0) + 1;
  console.log('By voice:', byVoice);
  process.exit(0);
}

const ttsPkgUrl = pathToFileURL(path.resolve('tools/tts-gen/node_modules/msedge-tts/dist/index.js')).href;
const { MsEdgeTTS, OUTPUT_FORMAT } = await import(ttsPkgUrl);

fs.mkdirSync(OUT_DIR, { recursive: true });
let existing = {};
if (fs.existsSync(MANIFEST_PATH)) {
  try {
    existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch {
    existing = {};
  }
}

const manifest = { ...existing };
const clients = {};

async function getClient(neuralVoice) {
  if (!clients[neuralVoice]) {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(neuralVoice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    clients[neuralVoice] = tts;
  }
  return clients[neuralVoice];
}

async function synthOne(voiceKey, text) {
  const neuralVoice = VOICE_MAP[voiceKey];
  const hash = crypto.createHash('sha1').update(`${neuralVoice}|${text}`).digest('hex').slice(0, 14);
  const file = `${hash}.mp3`;
  const full = path.join(OUT_DIR, file);
  if (fs.existsSync(full) && fs.statSync(full).size > 500) {
    return file;
  }
  const tts = await getClient(neuralVoice);
  const safeText = text.replace(/&/g, ' and ').replace(/[<>]/g, '');
  const { audioStream } = tts.toStream(safeText);
  const chunks = [];
  await new Promise((resolve, reject) => {
    audioStream.on('data', (c) => chunks.push(c));
    audioStream.on('end', resolve);
    audioStream.on('error', reject);
  });
  const buf = Buffer.concat(chunks);
  if (buf.length < 200) throw new Error(`Empty audio for ${neuralVoice}: ${text}`);
  fs.writeFileSync(full, buf);
  return file;
}

let done = 0;
let failed = 0;
const CONCURRENCY = 6;
let idx = 0;

async function worker() {
  while (idx < list.length) {
    const cur = list[idx++];
    const key = `${cur.voice}|${cur.text}`;
    const existingFile = manifest[key];
    if (existingFile && fs.existsSync(path.join(OUT_DIR, existingFile)) && fs.statSync(path.join(OUT_DIR, existingFile)).size > 500) {
      done++;
      continue;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const file = await synthOne(cur.voice, cur.text);
        manifest[key] = file;
        if (!manifest[`*|${cur.text}`] || cur.voice === 'momo') {
          manifest[`*|${cur.text}`] = file;
        }
        done++;
        if (done % 50 === 0 || done === list.length) {
          console.log(`Progress: ${done}/${list.length}`);
        }
        break;
      } catch (err) {
        clients[VOICE_MAP[cur.voice]] = null;
        if (attempt === 3) {
          failed++;
          console.warn(`Failed (${cur.voice}): ${cur.text} -> ${err.message}`);
        } else {
          await new Promise((r) => setTimeout(r, 400 * attempt));
        }
      }
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
for (const [k, f] of Object.entries(manifest)) {
  if (k.startsWith('*|')) continue;
  const text = k.slice(k.indexOf('|') + 1);
  if (!manifest[`*|${text}`]) manifest[`*|${text}`] = f;
}
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest));
console.log(`Finished! Generated/verified ${done} clips, ${failed} failed.`);
process.exit(failed ? 1 : 0);
