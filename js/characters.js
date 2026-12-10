// The three friends. Plush storybook designs (Momo the pink bunny, Puff the sky-blue cloud puppy,
// and Lulu the heart fairy). All three share a 200x240 coordinate template so body parts,
// scrub zones, Unit 4 wearables, and closet outfits fit cleanly.

import { h, flash } from './core/util.js';
import { store } from './core/store.js';
import { speak } from './core/speech.js';
import { wearFullSVG } from './core/art.js';
import { W } from './content/vocab.js';

export const ORDER = ['momo', 'puff', 'lulu'];

export const CHARS = {
  momo: {
    id: 'momo', name: 'Momo', kind: 'bunny', pitch: 1.12,
    line: '#A65E7D', body: '#FFF0F6', bodyHi: '#FFFFFF', bodyLo: '#FFD7E7',
    belly: '#FFFFFF', inner: '#FFB8D2', accent: '#FF78A8', nose: '#FF7FA8', eye: '#B85A86',
    ears: [[74, 16], [148, 22]],
  },
  puff: {
    id: 'puff', name: 'Puff', kind: 'puppy', pitch: 1.04,
    line: '#5B82AB', body: '#F2FAFF', bodyHi: '#FFFFFF', bodyLo: '#D6EEFF',
    belly: '#FFFFFF', inner: '#BBE4FF', accent: '#9CD5FA', nose: '#5C7B9E', eye: '#4F86C2',
    ears: [[28, 108], [172, 108]],
  },
  lulu: {
    id: 'lulu', name: 'Lulu', kind: 'fairy', pitch: 1.18,
    line: '#9D5486', body: '#FFE9F4', bodyHi: '#FFFFFF', bodyLo: '#FFD0E8',
    belly: '#FFF8FC', inner: '#FFB0D4', accent: '#FF6AA6', nose: '#FF7EA8', eye: '#A84E8C',
    ears: [[30, 66], [170, 66]],
  },
};

export const MOODS = ['happy', 'joy', 'sad', 'angry', 'sleepy', 'scared', 'surprised', 'yummy', 'love', 'hungry'];
const MOOD_EMOJI = { joy: '😄', sad: '😢', angry: '😠', sleepy: '😴', scared: '😱', surprised: '😮', yummy: '😋', love: '😍', hungry: '🤤' };

export const charName = (id) => store.settings.names?.[id]?.trim() || CHARS[id]?.name || id;
export const friendOf = (id) => ORDER[(ORDER.indexOf(id) + 1) % 3];
export const friend2Of = (id) => ORDER[(ORDER.indexOf(id) + 2) % 3];

/** Fill {name} {buddy} {friend} {momo}… placeholders. mode 'say' uses the TTS spelling of the child's name. */
export function fill(text, mode = 'show') {
  const s = store.settings;
  return String(text ?? '').replace(/\{(\w+)\}/g, (m, k) => {
    if (k === 'name') return mode === 'say' ? s.childSay || s.childName || 'friend' : s.childName || 'friend';
    if (k === 'buddy') return charName(s.buddy);
    if (k === 'friend') return charName(friendOf(s.buddy));
    if (k === 'friend2') return charName(friend2Of(s.buddy));
    if (CHARS[k]) return charName(k);
    return m;
  });
}

// ---------------------------------------------------------------- Plush Storybook SVG Art

let _cid = 0;
const cid = (p) => `${p}_${++_cid}`;

const MOUTH = '#C94871';
const TONGUE = '#FF9EB6';

export const heartPath = (x, y, s) =>
  `M${x} ${y + s * 0.9} C ${x - s * 1.6} ${y - s * 0.1}, ${x - s * 0.7} ${y - s * 1.25}, ${x} ${y - s * 0.35} C ${x + s * 0.7} ${y - s * 1.25}, ${x + s * 1.6} ${y - s * 0.1}, ${x} ${y + s * 0.9} Z`;

function starPath(cx, cy, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.48 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' ';
  }
  return d + 'Z';
}

const mirror = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${200 - +x} ${y}`);

function backParts(c, ids) {
  const sw = `stroke="${c.line}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  if (c.kind === 'bunny') {
    return `
    <g class="c-ear c-ear-l">
      <ellipse cx="72" cy="34" rx="16.5" ry="44" transform="rotate(-11 72 34)" fill="url(#${ids.fur})" ${sw}/>
      <ellipse cx="72" cy="36" rx="8.5" ry="31" transform="rotate(-11 72 36)" fill="url(#${ids.inn})"/>
    </g>
    <g class="c-ear c-ear-r">
      <path d="M126 52 C132 10 162 4 170 28 C176 48 164 62 150 54 C140 48 134 56 126 52 Z" fill="url(#${ids.fur})" ${sw}/>
      <path d="M134 45 C140 20 156 18 160 32 C163 42 155 48 148 44 Z" fill="url(#${ids.inn})"/>
    </g>`;
  }
  if (c.kind === 'puppy') {
    const tail = 'M135 206 C158 212 172 192 162 178 C154 168 144 178 150 186';
    return `
    <g class="c-tail">
      <path d="${tail}" fill="none" stroke="${c.line}" stroke-width="13" stroke-linecap="round"/>
      <path d="${tail}" fill="none" stroke="${c.bodyHi}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="160" cy="180" r="8" fill="${c.bodyHi}" stroke="${c.line}" stroke-width="2.2"/>
    </g>`;
  }
  // fairy: iridescent layered wings, elf ears, twin hair buns, floating heart halo
  const up = 'M74 180 C40 132 2 146 10 176 C16 198 52 198 74 188 Z';
  const low = 'M76 194 C50 204 32 224 48 230 C62 234 74 214 78 198 Z';
  const earL = 'M46 68 L14 40 L36 104 Z';
  const earLi = 'M42 70 L23 50 L36 92 Z';
  return `
    <g class="c-wings">
      <g fill="url(#${ids.wing})" fill-opacity=".9" stroke="${c.accent}" stroke-width="2.2" stroke-linejoin="round">
        <path d="${up}"/><path d="${low}"/><path d="${mirror(up)}"/><path d="${mirror(low)}"/>
      </g>
      <circle cx="28" cy="168" r="3" fill="#FFF" opacity=".9"/><circle cx="172" cy="168" r="3" fill="#FFF" opacity=".9"/>
      <path d="${heartPath(32, 178, 4.5)}" fill="${c.inner}"/><path d="${heartPath(168, 178, 4.5)}" fill="${c.inner}"/>
    </g>
    <g class="c-ear c-ear-l"><path d="${earL}" fill="url(#${ids.fur})" ${sw}/><path d="${earLi}" fill="url(#${ids.inn})"/></g>
    <g class="c-ear c-ear-r"><path d="${mirror(earL)}" fill="url(#${ids.fur})" ${sw}/><path d="${mirror(earLi)}" fill="url(#${ids.inn})"/></g>
    <circle cx="48" cy="38" r="19" fill="url(#${ids.hair})" ${sw}/><circle cx="152" cy="38" r="19" fill="url(#${ids.hair})" ${sw}/>
    <path d="M100 34 Q94 24 100 17" fill="none" stroke="${c.line}" stroke-width="2.8" stroke-linecap="round"/>
    <g class="c-heart">
      <path d="${heartPath(100, 12, 9.5)}" fill="${c.accent}" ${sw}/>
      <ellipse cx="95.5" cy="8.5" rx="2.6" ry="1.8" fill="#FFF" opacity=".9"/>
    </g>`;
}

function bodyOverlay(c, ids) {
  const sw = `stroke="${c.line}" stroke-width="2.4" stroke-linejoin="round"`;
  if (c.kind === 'bunny') {
    // adorable scalloped pinafore dress + pearl button
    return `
      <path d="M74 176 L126 176 L136 218 Q120 226 100 220 Q80 226 64 218 Z" fill="#FF9DC4" ${sw}/>
      <path d="M78 176 Q100 186 122 176" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="196" r="4.5" fill="#FFF8FA" stroke="#FF6B9E" stroke-width="1.8"/>`;
  }
  if (c.kind === 'puppy') {
    // starry sky kerchief collar
    return `
      <path d="M72 169 Q100 184 128 169 L114 194 L100 186 L86 194 Z" fill="#77C3FF" ${sw}/>
      <path d="${starPath(100, 181, 6.5)}" fill="#FFE066"/>`;
  }
  // fairy petal tunic + heart gem
  return `
    <path d="M76 174 L124 174 L134 214 Q117 226 100 214 Q83 226 66 214 Z" fill="url(#${ids.inn})" ${sw}/>
    <path d="${heartPath(100, 192, 6.5)}" fill="#FF5C9E" stroke="#FFF" stroke-width="1.6"/>`;
}

function headShape(c, ids) {
  const sw = `stroke="${c.line}" stroke-width="2.6" stroke-linejoin="round"`;
  if (c.kind === 'puppy') {
    // fluffy cloud-puffed head contour
    return `<path d="M100 32 C122 24 142 36 154 48 C174 58 184 88 180 112 C178 144 146 168 100 168 C54 168 22 144 20 112 C16 88 26 58 46 48 C58 36 78 24 100 32 Z" fill="url(#${ids.fur})" ${sw}/>
      <ellipse cx="100" cy="122" rx="22" ry="15" fill="#FFFFFF" opacity=".9"/>`;
  }
  // plump mochi-cheek bunny/fairy head contour
  return `<path d="M100 34 C144 34 178 64 179 104 C180 140 148 168 100 168 C52 168 20 140 21 104 C22 64 56 34 100 34 Z" fill="url(#${ids.fur})" ${sw}/>`;
}

function frontParts(c, ids) {
  const sw = `stroke="${c.line}" stroke-width="2.5" stroke-linejoin="round"`;
  if (c.kind === 'bunny') {
    const loop = 'M100 36 C89 20 70 25 73 39 C76 52 90 47 100 36 Z';
    return `<g class="c-bow">
      <path d="${loop}" fill="${c.accent}" ${sw}/><path d="${mirror(loop)}" fill="${c.accent}" ${sw}/>
      <circle cx="85" cy="35" r="2.4" fill="#FFF"/><circle cx="79" cy="41" r="1.7" fill="#FFF"/>
      <circle cx="115" cy="35" r="2.4" fill="#FFF"/><circle cx="121" cy="41" r="1.7" fill="#FFF"/>
      <circle cx="100" cy="36" r="5.6" fill="#FF5A97" ${sw}/></g>`;
  }
  if (c.kind === 'puppy') {
    const ear = 'M60 44 C30 40 6 82 9 122 C11 148 24 160 36 152 C48 144 48 118 52 98 C56 78 66 56 60 44 Z';
    return `
    <g class="c-ear c-ear-l"><path d="${ear}" fill="url(#${ids.ear})" ${sw}/></g>
    <g class="c-ear c-ear-r"><path d="${mirror(ear)}" fill="url(#${ids.ear})" ${sw}/></g>
    <path d="M88 38 Q100 30 112 38" fill="none" stroke="${c.line}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${starPath(100, 50, 10)}" fill="#FFE066" stroke="${c.line}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  // fairy bangs & tiny heart hairpins
  return `
    <path d="M27 84 C32 42 64 30 100 32 C136 30 168 42 173 84 C158 64 138 56 122 66 C112 52 88 52 78 66 C62 56 42 64 27 84 Z" fill="url(#${ids.hair})" ${sw}/>
    <path d="${heartPath(56, 62, 5)}" fill="#FFF" stroke="${c.accent}" stroke-width="1.6"/>
    <path d="${heartPath(144, 62, 5)}" fill="#FFF" stroke="${c.accent}" stroke-width="1.6"/>`;
}

function eyesSvg(mood, c, ids) {
  const n = (cx) => `
    <ellipse cx="${cx}" cy="108" rx="11.5" ry="14" fill="#3B2434"/>
    <ellipse cx="${cx}" cy="113" rx="7.2" ry="5.5" fill="url(#${ids.eye})"/>
    <ellipse cx="${cx + 3.8}" cy="101.8" rx="4.6" ry="5.4" fill="#FFF"/>
    <circle cx="${cx - 4.2}" cy="113.5" r="2.2" fill="#FFF"/>
    <circle cx="${cx + 5}" cy="114" r="1.1" fill="#FFF" opacity=".8"/>
    <path d="M${cx - 12} 99 Q${cx} 91 ${cx + 12} 99" fill="none" stroke="${c.line}" stroke-width="2.6" stroke-linecap="round"/>`;
  const arc = (cx) => `<path d="M${cx - 11} 111 Q${cx} 95 ${cx + 11} 111" fill="none" stroke="${c.line}" stroke-width="4.8" stroke-linecap="round"/>`;
  const closed = (cx) => `<path d="M${cx - 11} 107 Q${cx} 116 ${cx + 11} 107" fill="none" stroke="${c.line}" stroke-width="4.2" stroke-linecap="round"/>`;
  const big = (cx) => `<circle cx="${cx}" cy="108" r="12.5" fill="#FFF" stroke="${c.line}" stroke-width="2.8"/><circle cx="${cx}" cy="109" r="5" fill="#3B2434"/><circle cx="${cx + 1.8}" cy="107" r="1.8" fill="#FFF"/>`;
  const wide = (cx) => `
    <ellipse cx="${cx}" cy="107" rx="12.2" ry="15.5" fill="#3B2434"/>
    <ellipse cx="${cx}" cy="113" rx="7.5" ry="5.5" fill="url(#${ids.eye})"/>
    <ellipse cx="${cx + 4}" cy="100.5" rx="5" ry="5.8" fill="#FFF"/>
    <circle cx="${cx - 4.5}" cy="113" r="2.4" fill="#FFF"/>`;
  const heart = (cx) => `<path d="${heartPath(cx, 108, 10)}" fill="#FF4F8B" stroke="${c.line}" stroke-width="2.2"/><ellipse cx="${cx - 5}" cy="103" rx="2.6" ry="1.8" fill="#FFF" opacity=".9"/>`;

  switch (mood) {
    case 'joy':
    case 'yummy':
      return arc(70) + arc(130);
    case 'sleepy':
      return closed(70) + closed(130);
    case 'scared':
      return big(70) + big(130);
    case 'surprised':
      return wide(70) + wide(130);
    case 'love':
      return heart(70) + heart(130);
    default:
      return `<g class="c-blink">${n(70)}${n(130)}</g>`;
  }
}

function browsSvg(mood, c) {
  const s = `fill="none" stroke="${c.line}" stroke-width="3.2" stroke-linecap="round"`;
  if (mood === 'sad') return `<path d="M56 90 L80 84" ${s}/><path d="M144 90 L120 84" ${s}/>`;
  if (mood === 'angry') return `<path d="M56 83 L81 92" ${s}/><path d="M144 83 L119 92" ${s}/>`;
  if (mood === 'surprised' || mood === 'scared') return `<path d="M58 87 Q70 78 82 87" ${s}/><path d="M118 87 Q130 78 142 87" ${s}/>`;
  return '';
}

function mouthSvg(mood, c) {
  const st = `fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const fillM = `fill="${MOUTH}" stroke="${c.line}" stroke-width="2.6" stroke-linejoin="round"`;
  const open = `<g class="m-open"><path d="M91 124 Q100 141 109 124 Z" ${fillM}/><ellipse cx="100" cy="133" rx="4.8" ry="2.8" fill="${TONGUE}"/></g>`;
  let closed;
  switch (mood) {
    case 'sad':
      closed = `<path d="M93 132 Q100 125 107 132" ${st}/>`;
      break;
    case 'angry':
      closed = `<path d="M91 131 Q95 126 100 129 Q105 126 109 131" ${st}/>`;
      break;
    case 'sleepy':
      closed = `<ellipse cx="100" cy="129" rx="3.6" ry="4.6" ${fillM}/>`;
      break;
    case 'scared':
      closed = `<path d="M88 129 q3 -4 6 0 q3 4 6 0 q3 -4 6 0 q3 4 6 0" ${st}/>`;
      break;
    case 'surprised':
      closed = `<ellipse cx="100" cy="130" rx="6" ry="7.5" ${fillM}/>`;
      break;
    case 'hungry':
      closed = `<ellipse cx="100" cy="129" rx="5.5" ry="6.2" ${fillM}/><path d="M107 132 q3 7 0 10 q-3 -3 0 -10z" fill="#9FD8FF"/>`;
      break;
    case 'yummy':
      closed = `<path d="M89 123 Q100 141 111 123 Z" ${fillM}/><path d="M97 129 Q104 144 110 127 Z" fill="${TONGUE}" stroke="${c.line}" stroke-width="2"/>`;
      break;
    case 'joy':
    case 'love':
      closed = `<path d="M89 123 Q100 143 111 123 Z" ${fillM}/><ellipse cx="100" cy="134" rx="5" ry="3" fill="${TONGUE}"/>`;
      break;
    default:
      closed = `<path d="M91 125 Q95.5 130.5 100 126 Q104.5 130.5 109 125" ${st}/>`;
  }
  return `<g class="m-closed">${closed}</g>${open}`;
}

function cheeksSvg(mood, c, ids) {
  const op = mood === 'angry' || mood === 'love' || mood === 'joy' || mood === 'yummy' ? 0.85 : 0.68;
  const [lx, rx] = c.kind === 'puppy' ? [54, 146] : [46, 154];
  return `
    <ellipse cx="${lx}" cy="126" rx="14" ry="9" fill="url(#${ids.chk})" opacity="${op}"/>
    <ellipse cx="${rx}" cy="126" rx="14" ry="9" fill="url(#${ids.chk})" opacity="${op}"/>`;
}

function extrasSvg(mood) {
  if (mood === 'sad') return `<path class="c-tear" d="M58 124 q-6 9 0 12 q6 -3 0 -12z" fill="#8FD3FF" stroke="#5AAFE0" stroke-width="1.5"/>`;
  if (mood === 'angry')
    return `<g transform="translate(160 58)" stroke="#FF5A6E" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-9 -3 Q-3 -3 -3 -9"/><path d="M9 -3 Q3 -3 3 -9"/><path d="M-9 3 Q-3 3 -3 9"/><path d="M9 3 Q3 3 3 9"/></g>`;
  if (mood === 'sleepy')
    return `<g class="c-zz" fill="#7C8CE0" font-family="Fredoka, Arial, sans-serif" font-weight="700"><text x="154" y="52" font-size="24">z</text><text x="170" y="34" font-size="17">z</text><text x="182" y="20" font-size="12">z</text></g>`;
  if (mood === 'scared') return `<path d="M160 64 q-6 9 0 12 q6 -3 0 -12z" fill="#8FD3FF" stroke="#5AAFE0" stroke-width="1.5"/>`;
  if (mood === 'love') return `<path class="c-float-heart" d="${heartPath(172, 46, 7)}" fill="#FF6F9C"/>`;
  return '';
}

function noseSvg(c) {
  if (c.kind === 'puppy') return `<ellipse cx="100" cy="118" rx="6.5" ry="4.5" fill="${c.nose}"/><ellipse cx="98" cy="116.5" rx="2.2" ry="1.2" fill="#FFF" opacity=".8"/>`;
  if (c.kind === 'fairy') return `<ellipse cx="100" cy="118" rx="2.8" ry="2.1" fill="${c.nose}"/>`;
  return `<ellipse cx="100" cy="118" rx="4.2" ry="3.1" fill="${c.nose}"/><ellipse cx="98.7" cy="117" rx="1.4" ry=".8" fill="#FFF" opacity=".7"/>`;
}

export function charSVG(id, mood = 'happy') {
  const c = CHARS[id] || CHARS.momo;
  const ids = {
    fur: cid('fur'),
    inn: cid('inn'),
    ear: cid('ear'),
    hair: cid('hair'),
    wing: cid('wing'),
    eye: cid('eye'),
    chk: cid('chk'),
  };
  const sw = `stroke="${c.line}" stroke-width="2.6" stroke-linejoin="round"`;
  const arm = (x, r) => `<ellipse cx="${x}" cy="190" rx="10.5" ry="15.5" transform="rotate(${r} ${x} 190)" fill="url(#${ids.fur})" ${sw}/>`;
  const chkColor = mood === 'angry' ? '#FF6B6B' : '#FF8FB7';

  return `<svg class="char-svg kind-${c.kind}" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="${ids.fur}" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="${c.bodyHi}"/>
      <stop offset="60%" stop-color="${c.body}"/>
      <stop offset="100%" stop-color="${c.bodyLo}"/>
    </radialGradient>
    <linearGradient id="${ids.inn}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.inner}"/>
      <stop offset="100%" stop-color="${c.accent}"/>
    </linearGradient>
    <linearGradient id="${ids.ear}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#DDF1FF"/>
      <stop offset="100%" stop-color="${c.accent}"/>
    </linearGradient>
    <linearGradient id="${ids.hair}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFC6E3"/>
      <stop offset="100%" stop-color="#FF89BA"/>
    </linearGradient>
    <linearGradient id="${ids.wing}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFE6F4"/>
    </linearGradient>
    <linearGradient id="${ids.eye}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.eye}"/>
      <stop offset="100%" stop-color="#FFF0F8"/>
    </linearGradient>
    <radialGradient id="${ids.chk}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${chkColor}" stop-opacity=".9"/>
      <stop offset="100%" stop-color="${chkColor}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="c-all">
    <ellipse cx="100" cy="236" rx="46" ry="4.5" fill="#5B3F52" opacity=".09"/>
    <g class="c-back">${backParts(c, ids)}</g>
    <g class="c-body">
      <ellipse cx="100" cy="197" rx="40" ry="33" fill="url(#${ids.fur})" ${sw}/>
      <ellipse cx="100" cy="202" rx="23" ry="19" fill="${c.belly}"/>
      ${bodyOverlay(c, ids)}
    </g>
    <g class="c-feet">
      <ellipse cx="80" cy="228" rx="15.5" ry="10" fill="url(#${ids.fur})" ${sw}/>
      <ellipse cx="120" cy="228" rx="15.5" ry="10" fill="url(#${ids.fur})" ${sw}/>
      <ellipse cx="80" cy="230" rx="6" ry="3.5" fill="${c.inner}" opacity=".75"/>
      <ellipse cx="120" cy="230" rx="6" ry="3.5" fill="${c.inner}" opacity=".75"/>
    </g>
    <g class="c-head">
      ${headShape(c, ids)}
      <ellipse cx="70" cy="58" rx="16" ry="7" transform="rotate(-26 70 58)" fill="#FFF" opacity=".68"/>
      ${frontParts(c, ids)}
      <g class="c-face">${cheeksSvg(mood, c, ids)}${browsSvg(mood, c)}${eyesSvg(mood, c, ids)}${noseSvg(c)}${mouthSvg(mood, c)}${extrasSvg(mood)}</g>
    </g>
    <g class="c-arm c-arm-l">${arm(64, 35)}</g>
    <g class="c-arm c-arm-r">${arm(136, -35)}</g>
  </g></svg>`;
}

/** A character picture for cards: the parent's photo if set, otherwise the drawing (+ equipped outfit). */
export function charArt(id, mood = 'happy') {
  const img = store.settings.images?.[id];
  if (img && (mood === 'happy' || mood === 'joy')) return h('img', { class: 'char-img', src: img, alt: charName(id), draggable: 'false' });
  const wrap = h('div', { class: 'char-wrap', html: charSVG(id, mood) });
  const outfit = store.settings.outfits?.[id];
  if (outfit && (mood === 'happy' || mood === 'joy')) {
    const layer = h('div', { class: 'outfit-layer' });
    for (const [slot, itemId] of Object.entries(outfit)) {
      if (!itemId) continue;
      const svg = wearFullSVG(itemId);
      if (svg) layer.append(h('div', { class: `outfit-piece slot-${slot}`, html: svg }));
    }
    if (layer.childElementCount) wrap.append(layer);
  }
  return wrap;
}

// ---------------------------------------------------------------- geometry

export const PARTS = {
  head: { word: 'head', pts: [[100, 48]] },
  eyes: { word: 'eyes', pl: true, pts: [[70, 108], [130, 108]] },
  ears: { word: 'ears', pl: true, pts: null },
  nose: { word: 'nose', pts: [[100, 118]] },
  mouth: { word: 'mouth', pts: [[100, 129]] },
  hands: { word: 'hands', pl: true, pts: [[62, 194], [138, 194]] },
  tummy: { word: 'tummy', pts: [[100, 203]] },
  feet: { word: 'feet', pl: true, pts: [[80, 230], [120, 230]] },
};
export const partPts = (id, part) => (part === 'ears' ? CHARS[id].ears : PARTS[part].pts);

export const ZONES = {
  mouth: { pts: [[100, 128]], r: 18 },
  face: { pts: [[100, 110]], r: 54 },
  hands: { pts: [[62, 194], [138, 194]], r: 22 },
  body: { pts: [[100, 200]], r: 32 },
  head: { pts: [[100, 64]], r: 40 },
};

const SLOTS = {
  head: [{ x: 100, y: 36, s: 44 }],
  eyes: [{ x: 100, y: 109, s: 48 }],
  neck: [{ x: 100, y: 168, s: 28 }],
  body: [{ x: 100, y: 198, s: 36 }],
  legs: [{ x: 100, y: 218, s: 24 }],
  socks: [{ x: 80, y: 224, s: 13 }, { x: 120, y: 224, s: 13, flip: true }],
  feet: [{ x: 80, y: 231, s: 15 }, { x: 120, y: 231, s: 15, flip: true }],
  hand: [{ x: 154, y: 150, s: 44 }],
  hands: [{ x: 62, y: 194, s: 14 }, { x: 138, y: 194, s: 14, flip: true }],
};
const CLASH = { body: ['body'], legs: ['legs'] };

// ---------------------------------------------------------------- Buddy

/** A living character on screen: talks, changes mood, animates, wears things. */
export class Buddy {
  constructor(id, { mood = 'happy', size = 'm', forceSvg = false, hideOutfit = false } = {}) {
    this.id = CHARS[id] ? id : 'momo';
    this.mood = mood;
    this.forceSvg = forceSvg;
    this.hideOutfit = hideOutfit;
    this._tok = 0;
    this.worn = {};
    this.el = h('div', { class: `buddy size-${size}`, 'data-char': this.id });
    this.art = h('div', { class: 'buddy-art' });
    this.outfitLayer = h('div', { class: 'outfit-layer' });
    this.layer = h('div', { class: 'wear-layer' });
    this.bubbleEl = h('div', { class: 'bubble', 'aria-live': 'polite' });
    this.thinkEl = h('div', { class: 'think' });
    this.el.append(this.art, this.bubbleEl, this.thinkEl);
    this.render();
    if ('ResizeObserver' in window) {
      this._ro = new ResizeObserver(() => this.art.style.setProperty('--u', this.art.clientWidth / 100 + 'px'));
      this._ro.observe(this.art);
    }
  }

  get name() {
    return charName(this.id);
  }
  get pitch() {
    return CHARS[this.id].pitch;
  }
  get custom() {
    return !this.forceSvg && store.settings.images?.[this.id];
  }

  renderOutfit() {
    this.outfitLayer.replaceChildren();
    if (this.hideOutfit || this.custom) return;
    const outfit = store.settings.outfits?.[this.id];
    if (!outfit) return;
    for (const [slot, itemId] of Object.entries(outfit)) {
      if (!itemId) continue;
      const svg = wearFullSVG(itemId);
      if (svg) this.outfitLayer.append(h('div', { class: `outfit-piece slot-${slot}`, html: svg }));
    }
  }

  render() {
    const img = this.custom;
    if (img) {
      this.art.replaceChildren(h('img', { class: 'char-img', src: img, alt: this.name, draggable: 'false' }));
      if (MOOD_EMOJI[this.mood]) this.art.append(h('div', { class: 'mood-badge' }, MOOD_EMOJI[this.mood]));
      this.el.classList.add('custom');
    } else {
      this.art.innerHTML = charSVG(this.id, this.mood);
      this.el.classList.remove('custom');
    }
    this.renderOutfit();
    this.art.append(this.outfitLayer, this.layer);
  }

  setMood(m) {
    if (m && m !== this.mood) {
      this.mood = m;
      this.render();
    }
    return this;
  }

  play(anim, ms) {
    if (!anim) return;
    const dur = ms || { jump: 900, spin: 900, sleep: 2400, stretch: 1400, clap: 1100, stomp: 900, fly: 1400, swim: 1400, wave: 1500, head: 1200, hop: 1000 }[anim] || 900;
    flash(this.el, 'a-' + anim, dur);
  }

  async say(text, { rate = 1, pitch, voice } = {}) {
    const tok = ++this._tok;
    this.showBubble(fill(text, 'show'));
    this.el.classList.add('talking');
    try {
      await speak(fill(text, 'say'), { voice: voice || this.id, pitch: pitch ?? this.pitch, rate });
    } finally {
      if (tok === this._tok) {
        this.el.classList.remove('talking');
        clearTimeout(this._bt);
        this._bt = setTimeout(() => tok === this._tok && this.hideBubble(), 1400);
      }
    }
  }

  showBubble(text, exclusive = true) {
    clearTimeout(this._bt);
    const b = this.bubbleEl;
    if (exclusive) document.querySelectorAll('.bubble.show').forEach((x) => x !== b && x.classList.remove('show'));
    b.textContent = text;
    b.className = 'bubble';
    b.style.removeProperty('--dx');
    const me = this.art.getBoundingClientRect();
    for (const pos of ['above', 'right', 'left', 'inside']) {
      b.classList.remove('above', 'right', 'left', 'inside');
      b.classList.add(pos);
      const room = pos === 'right' ? window.innerWidth - (me.right - me.width * 0.14) - 8 : pos === 'left' ? me.left + me.width * 0.14 - 8 : 0;
      if (room && room < 110) continue;
      b.style.maxWidth = room ? Math.min(room, 330) + 'px' : '';
      const r = b.getBoundingClientRect();
      const dx = pos === 'above' || pos === 'inside' ? Math.max(0, 6 - r.left) + Math.min(0, window.innerWidth - 6 - r.right) : 0;
      if (r.top >= 60 && r.bottom <= window.innerHeight - 4 && r.left + dx >= 4 && r.right + dx <= window.innerWidth - 4) {
        if (dx) b.style.setProperty('--dx', dx + 'px');
        break;
      }
    }
    b.classList.add('show');
  }

  hideBubble() {
    this.bubbleEl.classList.remove('show');
  }

  think(content) {
    this.thinkEl.replaceChildren();
    if (!content) return this.thinkEl.classList.remove('show');
    this.thinkEl.append(content instanceof Node ? content : h('span', { class: 'emo' }, content));
    this.thinkEl.classList.add('show');
  }

  toVB(x, y) {
    const r = this.art.getBoundingClientRect();
    return [((x - r.left) / r.width) * 200, ((y - r.top) / r.height) * 240];
  }
  toClient(vx, vy) {
    const r = this.art.getBoundingClientRect();
    return { x: r.left + (vx / 200) * r.width, y: r.top + (vy / 240) * r.height };
  }

  partAt(x, y, parts = Object.keys(PARTS)) {
    const [vx, vy] = this.toVB(x, y);
    let best = null;
    let bd = Infinity;
    for (const p of parts)
      for (const [px, py] of partPts(this.id, p)) {
        const d = Math.hypot(px - vx, py - vy);
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
    return bd < 58 ? best : null;
  }
  distTo(part, x, y) {
    const [vx, vy] = this.toVB(x, y);
    return Math.min(...partPts(this.id, part).map(([px, py]) => Math.hypot(px - vx, py - vy)));
  }
  partPoint(part) {
    const [x, y] = partPts(this.id, part)[0];
    return this.toClient(x, y);
  }
  inZone(zone, x, y) {
    const z = ZONES[zone];
    const [vx, vy] = this.toVB(x, y);
    return z.pts.some(([px, py]) => Math.hypot(px - vx, py - vy) <= z.r + 14);
  }
  zonePoint(zone) {
    const [x, y] = ZONES[zone].pts[0];
    return this.toClient(x, y);
  }

  wear(itemId) {
    const v = W[itemId];
    if (!v?.slot) return;
    const slot = v.slot;
    for (const s of [slot, ...(CLASH[slot] || [])]) {
      this.worn[s]?.forEach((el) => el.remove());
      delete this.worn[s];
    }
    const svg = wearFullSVG(itemId);
    if (svg) {
      const el = h('div', { class: 'wear-item-svg', html: svg });
      this.layer.append(el);
      flash(el, 'pop-in', 500);
      this.worn[slot] = [el];
      return;
    }
    this.worn[slot] = SLOTS[slot].map((p) => {
      const el = h('div', { class: 'wear-item' + (p.flip ? ' flip' : ''), style: { left: p.x / 2 + '%', top: p.y / 2.4 + '%', fontSize: `calc(var(--u, 2px) * ${p.s})` } }, v.e);
      this.layer.append(el);
      flash(el, 'pop-in', 500);
      return el;
    });
  }
  unwear() {
    this.layer.replaceChildren();
    this.worn = {};
  }

  destroy() {
    this._ro?.disconnect();
  }
}

/** Several friends saying the same line together. */
export async function sayAll(buddies, text) {
  document.querySelectorAll('.bubble.show').forEach((x) => x.classList.remove('show'));
  buddies.forEach((b) => {
    b._tok++;
    b.showBubble(fill(text), false);
    b.el.classList.add('talking');
  });
  try {
    await speak(fill(text, 'say'), { voice: buddies[0]?.id || 'momo', pitch: 1.12 });
  } finally {
    buddies.forEach((b) => {
      b.el.classList.remove('talking');
      setTimeout(() => b.hideBubble(), 1200);
    });
  }
}
