// Unified pastel storybook vector art module:
// UI icons, vocabulary illustrations, die-cut stickers, wearable SVGs, and layered scenes.
// No raw OS emojis needed for core visuals; unique gradient IDs prevent DOM clashes.

let _uid = 0;
const gid = (p = 'g') => `${p}_${++_uid}`;

const L = '#7C546B'; // warm plum-brown storybook outline
const S = (w = 3, col = L) => `stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

function wrapSVG(vb, body, cls = 'art-svg') {
  return `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

// ---------------------------------------------------------------- UI Icons

export const UI_ICONS = {
  home: () =>
    `<path d="M18 48 L50 20 L82 48 V78 A6 6 0 0 1 76 84 H58 V60 H42 V84 H24 A6 6 0 0 1 18 78 Z" fill="#FFE3EE" ${S(5)}/><path d="M12 50 L50 16 L88 50" fill="none" stroke="#FF78A8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="58" width="16" height="26" rx="4" fill="#FF9BC0" ${S(4)}/>`,
  back: () =>
    `<path d="M64 22 L32 50 L64 78" fill="none" stroke="#FF78A8" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 50 H78" fill="none" stroke="#FF78A8" stroke-width="11" stroke-linecap="round"/>`,
  sound: () =>
    `<path d="M20 38 H34 L54 22 V78 L34 62 H20 A4 4 0 0 1 16 58 V42 A4 4 0 0 1 20 38 Z" fill="#8CD4FF" ${S(5)}/><path d="M66 36 C74 44 74 56 66 64" fill="none" stroke="#FF78A8" stroke-width="6" stroke-linecap="round"/><path d="M76 26 C90 40 90 60 76 74" fill="none" stroke="#FFB8D2" stroke-width="6" stroke-linecap="round"/>`,
  soundSmall: () =>
    `<path d="M22 39 H35 L53 24 V76 L35 61 H22 Z" fill="#FF78A8" ${S(4)}/><path d="M64 37 C72 44 72 56 64 63" fill="none" stroke="#FF78A8" stroke-width="6" stroke-linecap="round"/>`,
  music: () =>
    `<path d="M40 72 V28 L76 20 V64" fill="none" stroke="#FF78A8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="32" cy="74" rx="12" ry="9" fill="#FF8FB7" ${S(4)}/><ellipse cx="68" cy="66" rx="12" ry="9" fill="#8CD4FF" ${S(4)}/>`,
  musicOff: () =>
    `<path d="M40 72 V28 L76 20 V64" fill="none" stroke="#B69FAE" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="32" cy="74" rx="12" ry="9" fill="#D9CBD4" stroke="#B69FAE" stroke-width="4"/><ellipse cx="68" cy="66" rx="12" ry="9" fill="#D9CBD4" stroke="#B69FAE" stroke-width="4"/><path d="M18 18 L82 82" stroke="#FF6B8B" stroke-width="7" stroke-linecap="round"/>`,
  mic: () =>
    `<rect x="36" y="16" width="28" height="44" rx="14" fill="#FFE0EB" ${S(5)}/><path d="M26 48 C26 64 74 64 74 48" fill="none" ${S(6)}/><path d="M50 66 V84 M36 84 H64" fill="none" ${S(6)}/><circle cx="46" cy="30" r="3.5" fill="#FF78A8"/><circle cx="54" cy="38" r="3.5" fill="#FF78A8"/>`,
  ear: () =>
    `<path d="M38 36 C38 20 68 18 70 42 C72 60 54 62 52 74 C50 84 36 82 36 72" fill="#FFE2D6" ${S(5)}/><path d="M46 40 C48 32 60 34 58 48 C56 56 48 56 48 64" fill="none" stroke="#E09480" stroke-width="5" stroke-linecap="round"/>`,
  play: () =>
    `<path d="M34 22 L78 50 L34 78 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round"/>`,
  replay: () =>
    `<path d="M74 46 A26 26 0 1 1 64 26" fill="none" stroke="#FF78A8" stroke-width="8" stroke-linecap="round"/><path d="M68 14 L74 30 L56 30 Z" fill="#FF78A8"/>`,
  gear: () =>
    `<path d="M44 14 H56 L58 24 A24 24 0 0 1 67 28 L76 22 L84 30 L78 39 A24 24 0 0 1 82 48 L92 50 V62 L82 64 A24 24 0 0 1 78 73 L84 82 L76 90 L67 84 A24 24 0 0 1 58 88 L56 98 H44 L42 88 A24 24 0 0 1 33 84 L24 90 L16 82 L22 73 A24 24 0 0 1 18 64 L8 62 V50 L18 48 A24 24 0 0 1 22 39 L16 30 L24 22 L33 28 A24 24 0 0 1 42 24 Z" transform="translate(0,-6) scale(.9) translate(5.5,6)" fill="#F3E5EE" ${S(4.5)}/><circle cx="50" cy="50" r="14" fill="#FFFFFF" ${S(4.5)}/>`,
  star: () =>
    `<path d="M50 12 L61 36 L88 39 L68 57 L73 84 L50 71 L27 84 L32 57 L12 39 L39 36 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="4.5" stroke-linejoin="round"/><ellipse cx="44" cy="36" rx="8" ry="4" transform="rotate(-25 44 36)" fill="#FFF8D2" opacity=".85"/>`,
  stickers: () =>
    `<rect x="18" y="16" width="64" height="68" rx="14" fill="#FFE6F0" ${S(4.5)}/><path d="M28 16 V84" stroke="#FF9CC0" stroke-width="5"/><path d="M56 32 L61 43 L73 45 L64 53 L66 65 L56 59 L46 65 L48 53 L39 45 L51 43 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="3.5" stroke-linejoin="round"/>`,
  closet: () =>
    `<path d="M50 20 C44 20 42 25 46 28 L50 32 L16 54 H84 L50 32" fill="none" stroke="#FF78A8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 20 C56 20 58 26 52 30" fill="none" stroke="#FF78A8" stroke-width="5" stroke-linecap="round"/><path d="M30 54 L24 84 H76 L70 54 Z" fill="#FFE0EE" ${S(4.5)}/><circle cx="50" cy="68" r="5" fill="#FF8FB7"/>`,
  crown: () =>
    `<path d="M16 72 L12 32 L34 50 L50 22 L66 50 L88 32 L84 72 Z" fill="#FFE066" stroke="#E89D25" stroke-width="4.5" stroke-linejoin="round"/><circle cx="50" cy="54" r="6" fill="#FF75A6"/><circle cx="30" cy="58" r="4" fill="#7CC9FF"/><circle cx="70" cy="58" r="4" fill="#7CC9FF"/>`,
  check: () =>
    `<circle cx="50" cy="50" r="36" fill="#5ED496" ${S(4, '#3A9D69')}/><path d="M32 51 L45 64 L70 36" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  lock: () =>
    `<path d="M34 46 V34 A16 16 0 0 1 66 34 V46" fill="none" ${S(6)}/><rect x="24" y="44" width="52" height="38" rx="12" fill="#FFE0B3" ${S(4.5)}/><circle cx="50" cy="62" r="5.5" fill="${L}"/>`,
  hand: () =>
    `<g transform="rotate(-12 50 50)"><path d="M40 48 V20 A7 7 0 0 1 54 20 V44 A7 7 0 0 1 66 44 V48 A7 7 0 0 1 78 48 V64 C78 80 66 88 48 88 C34 88 26 78 24 64 L20 52 A6 6 0 0 1 31 46 L40 54 Z" fill="#FFE7D6" ${S(4.5)}/><ellipse cx="47" cy="19" rx="4" ry="3" fill="#FFF8F3"/></g>`,
  sparkles: () =>
    `<path d="M44 16 L50 38 L72 44 L50 50 L44 72 L38 50 L16 44 L38 38 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="3.5" stroke-linejoin="round"/><path d="M74 60 L77 70 L87 73 L77 76 L74 86 L71 76 L61 73 L71 70 Z" fill="#FF8FB7"/>`,
  trash: () =>
    `<path d="M26 32 H74 M38 22 H62 M32 32 L36 80 H64 L68 32" fill="#FFE8EF" ${S(5)}/><path d="M44 44 V68 M56 44 V68" fill="none" ${S(4.5)}/>`,
  palette: () =>
    `<path d="M50 16 C28 16 14 32 14 52 C14 70 28 84 46 84 C54 84 58 78 55 72 C52 66 56 60 64 60 H74 C82 60 88 54 88 44 C88 28 72 16 50 16 Z" fill="#FFF3D6" ${S(4.5)}/><circle cx="34" cy="40" r="6" fill="#FF7597"/><circle cx="52" cy="30" r="6" fill="#FFD23F"/><circle cx="70" cy="40" r="6" fill="#6EC6FF"/><circle cx="32" cy="60" r="6" fill="#7CD992"/>`,
  album: () =>
    `<rect x="20" y="16" width="60" height="68" rx="12" fill="#FFF0F6" ${S(4.5)}/><rect x="20" y="16" width="14" height="68" rx="6" fill="#FF9AC2" ${S(4.5)}/><path d="M56 34 L60 44 L71 45 L63 52 L65 63 L56 57 L47 63 L49 52 L41 45 L52 44 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="3"/>`,
  gift: () =>
    `<rect x="18" y="38" width="64" height="46" rx="10" fill="#FFE0EE" ${S(4)}/><rect x="14" y="28" width="72" height="16" rx="6" fill="#FFB3D1" ${S(4)}/><rect x="44" y="28" width="12" height="56" fill="#FF78A8" ${S(3)}/><path d="M50 28 C38 12 24 20 34 28 Z M50 28 C62 12 76 20 66 28 Z" fill="#FF78A8" ${S(3.5)}/>`,
};

export function uiIcon(name, cls = '') {
  const fn = UI_ICONS[name];
  if (!fn) return null;
  const wrap = document.createElement('span');
  wrap.className = `ui-ico ${cls}`.trim();
  wrap.innerHTML = wrapSVG('0 0 100 100', fn(), 'ui-svg');
  return wrap;
}

// ---------------------------------------------------------------- Vocab Illustrations (100x100)

const VOCAB_ART = {
  // --- daily routine (clearly distinct action illustrations!)
  wakeup: () => {
    const g = gid('wk');
    return `<defs><radialGradient id="${g}" cx="40%" cy="35%"><stop offset="0%" stop-color="#FFF5B8"/><stop offset="100%" stop-color="#FFC74D"/></radialGradient></defs>
      <path d="M18 32 L26 24 M82 32 L74 24 M50 12 V20" stroke="#FFB830" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="28" r="10" fill="#FF8FB7" ${S(3.5)}/><circle cx="76" cy="28" r="10" fill="#FF8FB7" ${S(3.5)}/>
      <circle cx="50" cy="56" r="30" fill="url(#${g})" ${S(3.5)}/><circle cx="50" cy="56" r="22" fill="#FFFDF4"/>
      <path d="M50 42 V56 L60 62" fill="none" ${S(4)}/><circle cx="50" cy="56" r="3.5" fill="${L}"/>
      <path d="M28 82 L34 74 M72 82 L66 74" ${S(4)}/>`;
  },
  brush: () => {
    const g = gid('br');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E7F6FF"/></linearGradient></defs>
      <path d="M36 22 C24 22 20 34 23 48 C26 62 30 82 38 82 C44 82 46 68 50 68 C54 68 56 82 62 82 C70 82 74 62 77 48 C80 34 76 22 64 22 C58 22 54 26 50 26 C46 26 42 22 36 22 Z" fill="url(#${g})" ${S(3.5)}/>
      <ellipse cx="42" cy="44" rx="2.8" ry="3.5" fill="${L}"/><ellipse cx="58" cy="44" rx="2.8" ry="3.5" fill="${L}"/>
      <path d="M45 52 Q50 56 55 52" fill="none" ${S(2.5)}/>
      <g transform="rotate(-22 62 62)"><rect x="44" y="54" width="48" height="10" rx="5" fill="#FF8FB7" ${S(3)}/><rect x="34" y="46" width="18" height="10" rx="3" fill="#B5EEFF" ${S(2.5)}/></g>
      <circle cx="26" cy="24" r="6" fill="#C9F5FF" stroke="#85D8F2" stroke-width="2"/><circle cx="76" cy="20" r="4.5" fill="#FFF" stroke="#85D8F2" stroke-width="2"/><path d="M78 36 L81 42 L87 45 L81 48 L78 54 L75 48 L69 45 L75 42 Z" fill="#FFD94D"/>`;
  },
  washface: () => {
    const g = gid('wf');
    return `<defs><radialGradient id="${g}" cx="45%" cy="35%"><stop offset="0%" stop-color="#FFF2EC"/><stop offset="100%" stop-color="#FFD4C4"/></radialGradient></defs>
      <circle cx="50" cy="52" r="28" fill="url(#${g})" ${S(3.5)}/>
      <path d="M36 48 Q40 43 44 48 M56 48 Q60 43 64 48" fill="none" ${S(3)}/><path d="M45 60 Q50 65 55 60" fill="none" ${S(3)}/>
      <ellipse cx="34" cy="57" rx="5" ry="3" fill="#FF8FB7" opacity=".6"/><ellipse cx="66" cy="57" rx="5" ry="3" fill="#FF8FB7" opacity=".6"/>
      <path d="M18 38 C12 46 18 54 24 48 C28 44 22 36 18 38 Z" fill="#7DD3FF" stroke="#4BAEE8" stroke-width="2.5"/>
      <path d="M82 36 C88 44 82 52 76 46 C72 42 78 34 82 36 Z" fill="#7DD3FF" stroke="#4BAEE8" stroke-width="2.5"/>
      <circle cx="24" cy="68" r="7" fill="#E3F6FF" stroke="#7DD3FF" stroke-width="2.5"/><circle cx="76" cy="70" r="8" fill="#E3F6FF" stroke="#7DD3FF" stroke-width="2.5"/><circle cx="50" cy="18" r="5" fill="#E3F6FF" stroke="#7DD3FF" stroke-width="2.5"/>`;
  },
  dress: () => {
    const g = gid('dr');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFB6D5"/><stop offset="100%" stop-color="#FF78A8"/></linearGradient></defs>
      <path d="M50 12 C45 12 44 17 48 19 L50 22 L20 38 H80 L50 22" fill="none" stroke="#E0A96D" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M34 38 L66 38 L74 56 L66 58 L78 86 H22 L34 58 L26 56 Z" fill="url(#${g})" ${S(3.5)}/>
      <path d="M42 38 Q50 46 58 38" fill="#FFF" ${S(2.5)}/>
      <path d="M18 22 L20 28 L26 30 L20 32 L18 38 L16 32 L10 30 L16 28 Z" fill="#FFD94D"/>
      <path d="M82 18 L84 24 L90 26 L84 28 L82 34 L80 28 L74 26 L80 24 Z" fill="#FFD94D"/>`;
  },
  breakfast: () =>
    `<ellipse cx="50" cy="56" rx="38" ry="26" fill="#FFFFFF" ${S(3.5)}/><ellipse cx="50" cy="56" rx="28" ry="18" fill="#FFF7FB" stroke="#F0D9E5" stroke-width="2.5"/>
     <path d="M32 54 C26 42 40 36 48 44 C56 48 52 64 40 64 C32 64 34 58 32 54 Z" fill="#FFFFFF" ${S(2.5)}/><circle cx="41" cy="53" r="7" fill="#FFC83D"/>
     <rect x="54" y="42" width="20" height="20" rx="5" fill="#F6C88F" ${S(2.5)}/><rect x="58" y="46" width="12" height="12" rx="3" fill="#FFF2D6"/>
     <path d="M14 40 V74" stroke="#A7B8C8" stroke-width="4" stroke-linecap="round"/><ellipse cx="14" cy="36" rx="5" ry="7" fill="#C7D6E4" ${S(2.5)}/>`,
  washhands: () =>
    `<g transform="translate(-4,2)"><path d="M22 64 C16 54 20 38 30 36 C36 35 42 42 44 50 L46 34 A5 5 0 0 1 56 36 V60 C56 72 44 78 32 74 Z" fill="#FFE6D6" ${S(3)}/></g>
     <g transform="translate(4,2)"><path d="M78 64 C84 54 80 38 70 36 C64 35 58 42 56 50 L54 34 A5 5 0 0 0 44 36 V60 C44 72 56 78 68 74 Z" fill="#FFD9C4" ${S(3)}/></g>
     <circle cx="48" cy="46" r="10" fill="#FFFFFF" stroke="#8AD6FF" stroke-width="2.5"/><circle cx="60" cy="54" r="7" fill="#E6F8FF" stroke="#8AD6FF" stroke-width="2.5"/><circle cx="38" cy="58" r="6" fill="#FFFFFF" stroke="#8AD6FF" stroke-width="2.5"/>
     <path d="M50 14 C44 22 50 28 54 24 C56 21 52 16 50 14 Z" fill="#72CCFF"/><path d="M34 20 C29 27 34 32 37 28 Z" fill="#72CCFF"/><path d="M68 20 C63 27 68 32 71 28 Z" fill="#72CCFF"/>`,
  bath: () =>
    `<path d="M26 48 V26 C26 18 38 18 38 24" fill="none" stroke="#B6C6D6" stroke-width="5" stroke-linecap="round"/>
     <circle cx="38" cy="40" r="8" fill="#FFFFFF" stroke="#9AD9FF" stroke-width="2.5"/><circle cx="52" cy="36" r="10" fill="#FFFFFF" stroke="#9AD9FF" stroke-width="2.5"/><circle cx="68" cy="42" r="8" fill="#FFFFFF" stroke="#9AD9FF" stroke-width="2.5"/>
     <circle cx="62" cy="34" r="7" fill="#FFE066" ${S(2.5)}/><path d="M68 34 L73 35 L68 37 Z" fill="#FF9844"/>
     <path d="M16 48 H84 C84 72 70 80 50 80 C30 80 16 72 16 48 Z" fill="#BFE7FF" ${S(3.5)}/><rect x="12" y="44" width="76" height="9" rx="4.5" fill="#FFFFFF" ${S(3.5)}/>
     <path d="M28 80 L24 88 M72 80 L76 88" ${S(4)}/>`,
  book: () =>
    `<path d="M16 32 Q34 24 50 36 V80 Q34 68 16 76 Z" fill="#FFFDF8" ${S(3.5)}/><path d="M84 32 Q66 24 50 36 V80 Q66 68 84 76 Z" fill="#FFF4FA" ${S(3.5)}/>
     <path d="M24 44 Q34 40 42 46 M24 56 Q34 52 42 58" fill="none" stroke="#B7A3B2" stroke-width="3" stroke-linecap="round"/>
     <path d="M67 42 L70 48 L76 49 L71 53 L72 59 L67 56 L62 59 L63 53 L58 49 L64 48 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="2"/>`,
  bed: () =>
    `<rect x="16" y="34" width="10" height="48" rx="4" fill="#E8B98E" ${S(3.5)}/><rect x="74" y="44" width="10" height="38" rx="4" fill="#E8B98E" ${S(3.5)}/>
     <rect x="24" y="44" width="22" height="14" rx="7" fill="#FFFFFF" ${S(3)}/>
     <path d="M22 56 H78 V72 H22 Z" fill="#B8D8FF" ${S(3.5)}/><path d="M40 56 H78 V72 H40 Z" fill="#FFB8D4" ${S(3.5)}/>
     <circle cx="62" cy="64" r="3" fill="#FFF4B8"/><path d="M68 20 C64 25 66 32 72 32 C68 35 61 32 61 25 C61 22 64 19 68 20 Z" fill="#FFE066"/>`,

  // --- food
  apple: () => {
    const g = gid('ap');
    return `<defs><radialGradient id="${g}" cx="38%" cy="35%"><stop offset="0%" stop-color="#FF97A4"/><stop offset="100%" stop-color="#FF4F69"/></radialGradient></defs>
      <path d="M50 26 Q54 14 62 12" fill="none" stroke="#8C5B42" stroke-width="5" stroke-linecap="round"/>
      <path d="M52 22 C64 12 76 18 70 28 C64 34 54 28 52 22 Z" fill="#7CD982" ${S(3)}/>
      <path d="M50 30 C32 24 16 38 18 58 C20 78 36 86 50 82 C64 86 80 78 82 58 C84 38 68 24 50 30 Z" fill="url(#${g})" ${S(3.5)}/>
      <ellipse cx="35" cy="46" rx="6" ry="11" transform="rotate(20 35 46)" fill="#FFF" opacity=".45"/>`;
  },
  banana: () => {
    const g = gid('bn');
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF07A"/><stop offset="100%" stop-color="#FFC738"/></linearGradient></defs>
      <path d="M74 18 C78 38 72 64 50 78 C32 88 16 82 14 72 C24 72 44 64 58 46 C66 34 68 22 68 18 Z" fill="url(#${g})" ${S(3.5)}/>
      <rect x="67" y="13" width="8" height="7" rx="2" fill="#9E6B47" ${S(2.5)}/>
      <path d="M36 74 Q54 66 64 46" fill="none" stroke="#FFF9C4" stroke-width="4" stroke-linecap="round" opacity=".75"/>`;
  },
  milk: () =>
    `<path d="M32 32 L50 18 L68 32 V82 H32 Z" fill="#FFFFFF" ${S(3.5)}/><rect x="32" y="48" width="36" height="22" fill="#A8DFFF"/><path d="M32 32 H68" ${S(3)}/><path d="M40 18 H60 V24 H40 Z" fill="#BFE7FF" ${S(3)}/><circle cx="50" cy="59" r="5" fill="#FFF"/>`,
  bread: () =>
    `<path d="M22 44 C14 30 30 18 50 18 C70 18 86 30 78 44 V78 A6 6 0 0 1 72 84 H28 A6 6 0 0 1 22 78 Z" fill="#F4C082" ${S(3.5)}/><path d="M28 46 C22 36 34 26 50 26 C66 26 78 36 72 46 V76 H28 Z" fill="#FFF1D4"/><ellipse cx="42" cy="56" rx="6" ry="4" fill="#F7DC9C"/>`,
  egg: () => {
    const g = gid('eg');
    return `<defs><radialGradient id="${g}" cx="40%" cy="35%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#FFE7D1"/></radialGradient></defs>
      <path d="M50 16 C68 16 78 46 78 62 C78 78 66 86 50 86 C34 86 22 78 22 62 C22 46 32 16 50 16 Z" fill="url(#${g})" ${S(3.5)}/>
      <ellipse cx="39" cy="40" rx="6" ry="11" transform="rotate(18 39 40)" fill="#FFF" opacity=".8"/>`;
  },
  strawberry: () => {
    const g = gid('st');
    return `<defs><radialGradient id="${g}" cx="40%" cy="35%"><stop offset="0%" stop-color="#FF88A4"/><stop offset="100%" stop-color="#FF4772"/></radialGradient></defs>
      <path d="M50 30 C30 28 20 42 26 60 C32 76 44 86 50 86 C56 86 68 76 74 60 C80 42 70 28 50 30 Z" fill="url(#${g})" ${S(3.5)}/>
      <path d="M32 30 C38 20 46 24 50 18 C54 24 62 20 68 30 C60 34 54 32 50 36 C46 32 40 34 32 30 Z" fill="#6FD47E" ${S(3)}/>
      <circle cx="40" cy="48" r="2.2" fill="#FFE89C"/><circle cx="60" cy="48" r="2.2" fill="#FFE89C"/><circle cx="50" cy="58" r="2.2" fill="#FFE89C"/><circle cx="42" cy="68" r="2.2" fill="#FFE89C"/><circle cx="58" cy="68" r="2.2" fill="#FFE89C"/>`;
  },
  juice: () =>
    `<path d="M54 30 V16 L68 12" fill="none" stroke="#FF78A8" stroke-width="5" stroke-linecap="round"/><rect x="30" y="30" width="40" height="54" rx="8" fill="#FFB35C" ${S(3.5)}/><rect x="30" y="46" width="40" height="22" fill="#FFF3D1"/><circle cx="50" cy="57" r="7" fill="#FF9233"/>`,
  cookie: () =>
    `<circle cx="50" cy="50" r="34" fill="#E8AF74" ${S(3.5)}/><circle cx="50" cy="50" r="28" fill="#F2C088"/><circle cx="38" cy="38" r="4.5" fill="#784C38"/><circle cx="60" cy="36" r="4" fill="#784C38"/><circle cx="64" cy="56" r="4.8" fill="#784C38"/><circle cx="42" cy="64" r="4.5" fill="#784C38"/><circle cx="50" cy="48" r="3.5" fill="#784C38"/>`,
  icecream: () =>
    `<path d="M34 50 L50 88 L66 50 Z" fill="#F5C384" ${S(3.5)}/><path d="M40 58 L56 70 M58 58 L44 70" stroke="#D99B58" stroke-width="2.5"/>
     <circle cx="40" cy="44" r="14" fill="#FF9DC4" ${S(3)}/><circle cx="60" cy="44" r="14" fill="#B8E8FF" ${S(3)}/><circle cx="50" cy="30" r="15" fill="#FFF2B8" ${S(3.5)}/>
     <circle cx="50" cy="14" r="6" fill="#FF5A78" ${S(2.5)}/>`,

  // --- clothes
  hat: () =>
    `<ellipse cx="50" cy="62" rx="40" ry="13" fill="#FFE082" ${S(3.5)}/><path d="M28 60 C28 32 72 32 72 60 Z" fill="#FFE699" ${S(3.5)}/><path d="M28 54 Q50 60 72 54" fill="none" stroke="#FF7FA8" stroke-width="6"/>`,
  tshirt: () =>
    `<path d="M34 22 L14 34 L22 50 L32 45 V80 H68 V45 L78 50 L86 34 L66 22 C60 28 40 28 34 22 Z" fill="#9FD8FF" ${S(3.5)}/><path d="M50 42 L53 49 L60 50 L55 55 L56 62 L50 58 L44 62 L45 55 L40 50 L47 49 Z" fill="#FFE066"/>`,
  pants: () =>
    `<path d="M28 20 H72 L76 82 H56 L50 48 L44 82 H24 Z" fill="#84B8F5" ${S(3.5)}/><path d="M28 28 H72" ${S(2.5)}/>`,
  dress_: () =>
    `<path d="M36 18 L64 18 L60 44 L80 82 H20 L40 44 Z" fill="#FFA6CC" ${S(3.5)}/><path d="M39 44 H61" stroke="#FF6B9E" stroke-width="5"/><circle cx="50" cy="44" r="4" fill="#FFE066"/>`,
  socks: () =>
    `<g transform="translate(-8,-2)"><path d="M32 22 H48 V54 L62 66 C66 72 60 80 52 76 L34 62 C32 60 32 56 32 52 Z" fill="#FFE3EE" ${S(3)}/><path d="M32 28 H48" stroke="#FF7FA8" stroke-width="4"/></g>
     <g transform="translate(10,4)"><path d="M32 22 H48 V54 L62 66 C66 72 60 80 52 76 L34 62 C32 60 32 56 32 52 Z" fill="#DDF3FF" ${S(3)}/><path d="M32 28 H48" stroke="#75C2FF" stroke-width="4"/></g>`,
  shoes: () =>
    `<g transform="translate(-6,0)"><path d="M22 54 L26 38 H42 L50 52 H66 C74 52 76 66 66 68 H22 Z" fill="#FF8FB7" ${S(3)}/><rect x="20" y="64" width="52" height="7" rx="3.5" fill="#FFF" ${S(2.5)}/></g>
     <g transform="translate(10,12)"><path d="M22 54 L26 38 H42 L50 52 H66 C74 52 76 66 66 68 H22 Z" fill="#FF75A4" ${S(3)}/><rect x="20" y="64" width="52" height="7" rx="3.5" fill="#FFF" ${S(2.5)}/></g>`,
  coat: () =>
    `<path d="M34 18 L14 34 L20 68 L30 66 V84 H70 V66 L80 68 L86 34 L66 18 Z" fill="#FFC58F" ${S(3.5)}/><path d="M50 24 V84" ${S(3)}/><circle cx="44" cy="42" r="3" fill="${L}"/><circle cx="44" cy="58" r="3" fill="${L}"/>`,
  scarf: () =>
    `<path d="M24 38 C24 24 76 24 76 38 C76 50 24 50 24 38 Z" fill="#FF85AC" ${S(3.5)}/><path d="M52 42 L68 80 H48 L42 46 Z" fill="#FF9EBE" ${S(3.5)}/><path d="M50 60 H62 M51 70 H65" stroke="#FFF" stroke-width="3"/>`,
  gloves: () =>
    `<g transform="translate(-10,0)"><path d="M34 40 V26 A6 6 0 0 1 46 26 V40 A6 6 0 0 1 56 32 V58 C56 70 30 70 30 58 V40 Z" fill="#9ED8FF" ${S(3)}/><rect x="28" y="62" width="30" height="10" rx="4" fill="#FFF" ${S(2.5)}/></g>
     <g transform="translate(14,4)"><path d="M34 40 V26 A6 6 0 0 1 46 26 V40 A6 6 0 0 1 56 32 V58 C56 70 30 70 30 58 V40 Z" fill="#FFB3D1" ${S(3)}/><rect x="28" y="62" width="30" height="10" rx="4" fill="#FFF" ${S(2.5)}/></g>`,
  umbrella: () =>
    `<path d="M50 22 V74 C50 84 62 84 62 76" fill="none" stroke="#8F5E48" stroke-width="5" stroke-linecap="round"/><path d="M16 48 C16 24 84 24 84 48 Q72 42 62 48 Q50 42 38 48 Q28 42 16 48 Z" fill="#FF88B4" ${S(3.5)}/><path d="M50 24 C42 32 40 40 38 48 M50 24 C58 32 60 40 62 48" fill="none" stroke="#FFF" stroke-width="2.5" opacity=".7"/>`,
  sunglasses: () =>
    `<rect x="14" y="38" width="30" height="24" rx="10" fill="#473A54" stroke="#FF82AE" stroke-width="5"/><rect x="56" y="38" width="30" height="24" rx="10" fill="#473A54" stroke="#FF82AE" stroke-width="5"/><path d="M44 46 H56" stroke="#FF82AE" stroke-width="5"/><path d="M22 44 L30 56" stroke="#FFF" stroke-width="3" opacity=".5" stroke-linecap="round"/><path d="M64 44 L72 56" stroke="#FFF" stroke-width="3" opacity=".5" stroke-linecap="round"/>`,
  shorts: () =>
    `<path d="M24 26 H76 L80 68 H56 L50 52 L44 68 H20 Z" fill="#7DD8A6" ${S(3.5)}/><path d="M24 34 H76" ${S(2.5)}/>`,

  // --- weather
  sunny: () => {
    const g = gid('sn');
    return `<defs><radialGradient id="${g}" cx="40%" cy="35%"><stop offset="0%" stop-color="#FFF59D"/><stop offset="100%" stop-color="#FFB830"/></radialGradient></defs>
      <g stroke="#FFB830" stroke-width="6" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return `<line x1="${50 + Math.cos(a) * 28}" y1="${50 + Math.sin(a) * 28}" x2="${50 + Math.cos(a) * 38}" y2="${50 + Math.sin(a) * 38}"/>`;
      }).join('')}</g>
      <circle cx="50" cy="50" r="22" fill="url(#${g})" stroke="#F29E18" stroke-width="3"/>`;
  },
  rainy: () =>
    `<path d="M28 54 C18 54 14 42 24 36 C24 24 40 18 50 26 C60 18 78 24 76 38 C86 42 82 54 70 54 Z" fill="#D5E8FA" ${S(3.5)}/>
     <path d="M32 64 L28 76 M50 66 L46 78 M68 64 L64 76" stroke="#5EB8FF" stroke-width="5" stroke-linecap="round"/>`,
  snowy: () =>
    `<g stroke="#7EC4FF" stroke-width="4.5" stroke-linecap="round"><line x1="50" y1="16" x2="50" y2="84"/><line x1="20" y1="33" x2="80" y2="67"/><line x1="20" y1="67" x2="80" y2="33"/></g>
     <circle cx="50" cy="50" r="9" fill="#E8F6FF" stroke="#7EC4FF" stroke-width="3.5"/>`,
  cloudy: () =>
    `<path d="M26 66 C14 66 12 48 24 44 C26 28 46 22 56 34 C68 26 84 36 80 50 C88 54 84 66 72 66 Z" fill="#FFFFFF" ${S(3.5)}/><ellipse cx="44" cy="44" rx="12" ry="6" fill="#F2F9FF"/>`,

  // --- body
  eyes: () =>
    `<ellipse cx="34" cy="50" rx="14" ry="18" fill="#FFF" ${S(3.5)}/><ellipse cx="66" cy="50" rx="14" ry="18" fill="#FFF" ${S(3.5)}/>
     <circle cx="36" cy="52" r="8" fill="#4A2F3F"/><circle cx="64" cy="52" r="8" fill="#4A2F3F"/>
     <circle cx="38" cy="48" r="3" fill="#FFF"/><circle cx="66" cy="48" r="3" fill="#FFF"/>`,
  ears: () =>
    `<path d="M38 22 C22 22 22 48 34 60 C40 66 36 78 46 78 C54 78 58 68 58 60" fill="#FFE0D2" ${S(3.5)}/><path d="M40 34 C32 34 32 48 40 54" fill="none" stroke="#E09480" stroke-width="4" stroke-linecap="round"/>`,
  nose: () =>
    `<path d="M48 24 C48 44 34 54 38 64 C42 72 58 72 62 64 C66 56 56 48 56 48" fill="#FFE0D2" ${S(3.5)}/><ellipse cx="44" cy="60" rx="3" ry="2" fill="#E09480"/>`,
  mouth: () =>
    `<path d="M18 50 Q36 34 50 42 Q64 34 82 50 Q66 72 50 72 Q34 72 18 50 Z" fill="#FF7C9C" ${S(3.5)}/><path d="M24 50 Q50 58 76 50" fill="#FFF" ${S(2.5)}/><ellipse cx="50" cy="63" rx="12" ry="5" fill="#FF9EBB"/>`,
  hands: () =>
    `<path d="M28 54 V32 A5 5 0 0 1 38 32 V48 V24 A5 5 0 0 1 48 24 V46 V26 A5 5 0 0 1 58 26 V48 V32 A5 5 0 0 1 68 32 V62 C68 78 56 84 44 84 C32 84 22 72 20 58 L16 48 A5 5 0 0 1 25 43 Z" fill="#FFE4D4" ${S(3.5)}/>`,
  feet: () =>
    `<path d="M36 28 C24 28 24 48 32 62 C36 72 34 82 46 82 C58 82 60 66 54 50 C50 38 46 28 36 28 Z" fill="#FFE4D4" ${S(3.5)}/>
     <circle cx="30" cy="22" r="4.5" fill="#FFE4D4" ${S(2.5)}/><circle cx="40" cy="20" r="4" fill="#FFE4D4" ${S(2.5)}/><circle cx="49" cy="22" r="3.5" fill="#FFE4D4" ${S(2.5)}/>`,

  // --- toys
  ball: () =>
    `<circle cx="50" cy="50" r="34" fill="#FFFFFF" ${S(3.5)}/><path d="M50 16 V84 M16 50 H84" stroke="#E0E8F0" stroke-width="3"/><path d="M50 32 L64 42 L58 58 H42 L36 42 Z" fill="#7D9EC0" ${S(2.5)}/><path d="M22 30 L32 36 M78 30 L68 36 M24 72 L36 66 M76 72 L64 66" stroke="#7D9EC0" stroke-width="4" stroke-linecap="round"/>`,
  teddy: () =>
    `<circle cx="28" cy="28" r="10" fill="#E3AD7E" ${S(3)}/><circle cx="72" cy="28" r="10" fill="#E3AD7E" ${S(3)}/>
     <ellipse cx="50" cy="68" rx="22" ry="18" fill="#E3AD7E" ${S(3.5)}/><circle cx="50" cy="40" r="22" fill="#ECC094" ${S(3.5)}/>
     <ellipse cx="50" cy="45" rx="10" ry="7" fill="#FFF1DF"/><ellipse cx="50" cy="42" rx="4" ry="3" fill="${L}"/>
     <circle cx="42" cy="36" r="3" fill="${L}"/><circle cx="58" cy="36" r="3" fill="${L}"/><path d="M40 58 L60 58 L50 64 Z" fill="#FF7EA8"/>`,
  car: () =>
    `<path d="M24 52 L34 30 H66 L76 52 Z" fill="#B5E3FF" ${S(3.5)}/><rect x="14" y="48" width="72" height="24" rx="10" fill="#FF7C9C" ${S(3.5)}/>
     <circle cx="30" cy="74" r="9" fill="#5D4D5E" ${S(3)}/><circle cx="30" cy="74" r="3.5" fill="#FFF"/>
     <circle cx="70" cy="74" r="9" fill="#5D4D5E" ${S(3)}/><circle cx="70" cy="74" r="3.5" fill="#FFF"/>`,
  train: () =>
    `<rect x="26" y="22" width="12" height="16" rx="3" fill="#FFD23F" ${S(3)}/><rect x="18" y="36" width="52" height="32" rx="8" fill="#77C3FF" ${S(3.5)}/><rect x="52" y="24" width="26" height="44" rx="6" fill="#FF8FB7" ${S(3.5)}/>
     <circle cx="30" cy="72" r="9" fill="#5D4D5E" ${S(3)}/><circle cx="52" cy="72" r="9" fill="#5D4D5E" ${S(3)}/><circle cx="70" cy="72" r="9" fill="#5D4D5E" ${S(3)}/>`,
  robot: () =>
    `<line x1="50" y1="12" x2="50" y2="24" ${S(3.5)}/><circle cx="50" cy="12" r="5" fill="#FFD23F" ${S(2.5)}/>
     <rect x="26" y="24" width="48" height="32" rx="10" fill="#BFE2FF" ${S(3.5)}/><circle cx="39" cy="38" r="5" fill="#FF7FA8"/><circle cx="61" cy="38" r="5" fill="#FF7FA8"/><rect x="38" y="48" width="24" height="4" rx="2" fill="${L}"/>
     <rect x="30" y="58" width="40" height="26" rx="8" fill="#D9EEFF" ${S(3.5)}/><circle cx="50" cy="71" r="6" fill="#FFD23F"/>`,
  puzzle: () =>
    `<path d="M22 28 H42 C42 20 58 20 58 28 H72 V44 C82 44 82 60 72 60 V78 H22 V60 C32 60 32 44 22 44 Z" fill="#A6E3B4" ${S(3.5)}/><circle cx="50" cy="52" r="9" fill="#FFF" opacity=".5"/>`,

  // --- animals
  dog: () =>
    `<ellipse cx="26" cy="50" rx="10" ry="20" transform="rotate(14 26 50)" fill="#D99B66" ${S(3)}/><ellipse cx="74" cy="50" rx="10" ry="20" transform="rotate(-14 74 50)" fill="#D99B66" ${S(3)}/>
     <circle cx="50" cy="50" r="28" fill="#F6C892" ${S(3.5)}/><ellipse cx="50" cy="58" rx="14" ry="10" fill="#FFF4E3"/>
     <circle cx="39" cy="44" r="4" fill="${L}"/><circle cx="61" cy="44" r="4" fill="${L}"/><ellipse cx="50" cy="54" rx="5" ry="3.5" fill="${L}"/>
     <path d="M44 62 Q50 66 56 62" fill="none" ${S(2.5)}/>`,
  cat: () =>
    `<path d="M24 44 L22 18 L44 30 Z" fill="#FFE6B3" ${S(3.5)}/><path d="M76 44 L78 18 L56 30 Z" fill="#FFE6B3" ${S(3.5)}/>
     <circle cx="50" cy="54" r="28" fill="#FFF0CF" ${S(3.5)}/><circle cx="39" cy="50" r="4" fill="${L}"/><circle cx="61" cy="50" r="4" fill="${L}"/>
     <ellipse cx="50" cy="57" rx="4" ry="2.8" fill="#FF8FB7"/><path d="M16 54 H28 M16 60 H28 M72 54 H84 M72 60 H84" ${S(2.5)}/>`,
  duck: () =>
    `<circle cx="50" cy="52" r="28" fill="#FFE768" ${S(3.5)}/><ellipse cx="50" cy="60" rx="14" ry="8" fill="#FF9A44" ${S(3)}/>
     <circle cx="39" cy="44" r="4" fill="${L}"/><circle cx="61" cy="44" r="4" fill="${L}"/><ellipse cx="32" cy="53" rx="5" ry="3" fill="#FF9DBB" opacity=".6"/><ellipse cx="68" cy="53" rx="5" ry="3" fill="#FF9DBB" opacity=".6"/>`,
  pig: () =>
    `<ellipse cx="26" cy="30" rx="9" ry="12" transform="rotate(-25 26 30)" fill="#FFB3CE" ${S(3)}/><ellipse cx="74" cy="30" rx="9" ry="12" transform="rotate(25 74 30)" fill="#FFB3CE" ${S(3)}/>
     <circle cx="50" cy="54" r="28" fill="#FFD1E2" ${S(3.5)}/><ellipse cx="50" cy="58" rx="13" ry="9" fill="#FF98BC" ${S(3)}/>
     <circle cx="45" cy="58" r="2.5" fill="${L}"/><circle cx="55" cy="58" r="2.5" fill="${L}"/><circle cx="37" cy="44" r="3.8" fill="${L}"/><circle cx="63" cy="44" r="3.8" fill="${L}"/>`,
  cow: () =>
    `<path d="M28 24 Q20 14 32 18" fill="#FFE4B5" ${S(3)}/><path d="M72 24 Q80 14 68 18" fill="#FFE4B5" ${S(3)}/>
     <circle cx="50" cy="50" r="28" fill="#FFFFFF" ${S(3.5)}/><path d="M26 36 C38 30 42 46 30 50 Z" fill="#6F5965"/><ellipse cx="50" cy="64" rx="18" ry="12" fill="#FFD1DF" ${S(3)}/>
     <circle cx="43" cy="63" r="2.5" fill="${L}"/><circle cx="57" cy="63" r="2.5" fill="${L}"/><circle cx="39" cy="44" r="3.8" fill="${L}"/><circle cx="61" cy="44" r="3.8" fill="${L}"/>`,
  frog: () =>
    `<circle cx="33" cy="32" r="12" fill="#89E08D" ${S(3.5)}/><circle cx="67" cy="32" r="12" fill="#89E08D" ${S(3.5)}/>
     <ellipse cx="50" cy="58" rx="30" ry="24" fill="#9AE89E" ${S(3.5)}/><circle cx="33" cy="32" r="6" fill="#FFF"/><circle cx="33" cy="32" r="3" fill="${L}"/>
     <circle cx="67" cy="32" r="6" fill="#FFF"/><circle cx="67" cy="32" r="3" fill="${L}"/><path d="M36 60 Q50 70 64 60" fill="none" ${S(3)}/>`,
  fish: () =>
    `<path d="M72 50 L90 34 V66 Z" fill="#7AC8FF" ${S(3.5)}/><ellipse cx="46" cy="50" rx="30" ry="20" fill="#9CE0FF" ${S(3.5)}/>
     <path d="M46 30 Q54 16 62 32 Z" fill="#FFE066" ${S(2.5)}/><circle cx="32" cy="46" r="4" fill="${L}"/><circle cx="33" cy="45" r="1.4" fill="#FFF"/>
     <circle cx="14" cy="34" r="4" fill="#E3F6FF" stroke="#7AC8FF" stroke-width="2"/><circle cx="10" cy="22" r="3" fill="#E3F6FF" stroke="#7AC8FF" stroke-width="2"/>`,

  // --- things
  bulb: () =>
    `<path d="M50 18 C32 18 24 34 32 48 C36 56 38 62 38 66 H62 C62 62 64 56 68 48 C76 34 68 18 50 18 Z" fill="#FFF088" ${S(3.5)}/>
     <rect x="40" y="66" width="20" height="12" rx="4" fill="#CFD9E2" ${S(3)}/><path d="M44 50 L50 38 L56 50" fill="none" stroke="#FFAA2B" stroke-width="3" stroke-linecap="round"/>`,
  star: () => UI_ICONS.star(),
  balloon: () =>
    `<path d="M50 72 Q46 84 54 94" fill="none" stroke="#B69FAE" stroke-width="3" stroke-linecap="round"/>
     <ellipse cx="50" cy="42" rx="26" ry="30" fill="#FF88B4" ${S(3.5)}/><ellipse cx="40" cy="30" rx="6" ry="10" transform="rotate(25 40 30)" fill="#FFF" opacity=".5"/>`,

  // --- extra props, talk choices, unit icons & movement signs
  hop: () => `<ellipse cx="38" cy="24" rx="7" ry="18" transform="rotate(-10 38 24)" fill="#FFE6F0" ${S(3)}/><ellipse cx="62" cy="24" rx="7" ry="18" transform="rotate(10 62 24)" fill="#FFE6F0" ${S(3)}/><circle cx="50" cy="58" r="24" fill="#FFE6F0" ${S(3.5)}/><circle cx="42" cy="54" r="3.5" fill="${L}"/><circle cx="58" cy="54" r="3.5" fill="${L}"/><path d="M36 86 Q50 76 64 86" fill="none" stroke="#FF7FA8" stroke-width="4" stroke-dasharray="4 4"/>`,
  fly: () => `<path d="M20 50 C14 34 36 30 44 44 C56 30 82 34 74 52 C68 68 40 72 20 50 Z" fill="#9EDBFF" ${S(3.5)}/><path d="M74 48 L84 45 L76 54 Z" fill="#FFB347"/><circle cx="62" cy="46" r="3" fill="${L}"/>`,
  jump: () => `<path d="M50 22 L34 42 H44 V72 H56 V42 H66 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 82 H74" stroke="#FF8FB7" stroke-width="5" stroke-linecap="round"/>`,
  swim: () => `<path d="M12 64 Q24 56 36 64 T60 64 T84 64" fill="none" stroke="#5EB8FF" stroke-width="5" stroke-linecap="round"/><path d="M12 78 Q24 70 36 78 T60 78 T84 78" fill="none" stroke="#9AD9FF" stroke-width="5" stroke-linecap="round"/><ellipse cx="48" cy="42" rx="22" ry="14" fill="#8ED7FF" ${S(3)}/><path d="M70 42 L84 32 V52 Z" fill="#8ED7FF" ${S(3)}/>`,
  stomp: () => `<path d="M34 24 H56 V56 L72 64 C78 68 74 78 64 78 H34 Z" fill="#FFB3D1" ${S(3.5)}/><path d="M20 84 H82" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>`,
  clap: () => `<path d="M22 66 L36 36 L48 44 L36 74 Z" fill="#FFE4D4" ${S(3)}/><path d="M78 66 L64 36 L52 44 L64 74 Z" fill="#FFE4D4" ${S(3)}/><path d="M44 24 L50 32 M32 28 L38 34 M58 28 L52 34" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/>`,
  turn: () => UI_ICONS.replay(),
  hi: () => UI_ICONS.hand(),
  bye: () => UI_ICONS.hand(),
  sparkles: () => UI_ICONS.sparkles(),
  gift: () => UI_ICONS.gift(),
  palette: () => UI_ICONS.palette(),
  question: () => `<circle cx="50" cy="50" r="34" fill="#E8DCFF" ${S(3.5)}/><path d="M40 38 C40 28 60 28 60 38 C60 46 50 48 50 56" fill="none" stroke="#8F63D8" stroke-width="6.5" stroke-linecap="round"/><circle cx="50" cy="68" r="4.5" fill="#8F63D8"/>`,
  hug: () => `<path d="M50 78 C24 62 18 40 30 30 C40 22 48 30 50 36 C52 30 60 22 70 30 C82 40 76 62 50 78 Z" fill="#FF85B3" ${S(3.5)}/><ellipse cx="38" cy="40" rx="6" ry="3.5" transform="rotate(-30 38 40)" fill="#FFF" opacity=".6"/>`,
  thumbsup: () => `<path d="M30 48 H44 L50 24 C52 18 62 20 60 30 L58 44 H72 C78 44 80 54 74 60 C78 66 72 78 62 78 H42 V48 Z" fill="#FFE4D4" ${S(3.5)}/><rect x="20" y="48" width="16" height="30" rx="6" fill="#9FD8FF" ${S(3.5)}/>`,
  no: () => `<circle cx="50" cy="50" r="34" fill="#FFE4E8" stroke="#FF7C94" stroke-width="4.5"/><path d="M35 35 L65 65 M65 35 L35 65" stroke="#FF6B86" stroke-width="7" stroke-linecap="round"/>`,
  girl: () => `<circle cx="50" cy="48" r="24" fill="#FFE7D6" ${S(3.5)}/><path d="M26 48 C26 24 74 24 74 48 C64 36 36 36 26 48 Z" fill="#7D5263"/><circle cx="42" cy="50" r="3.2" fill="${L}"/><circle cx="58" cy="50" r="3.2" fill="${L}"/><path d="M44 60 Q50 65 56 60" fill="none" ${S(2.5)}/>`,
  thankyou: () => `<path d="M50 78 C24 62 18 40 30 30 C40 22 48 30 50 36 C52 30 60 22 70 30 C82 40 76 62 50 78 Z" fill="#FFB3D1" ${S(3.5)}/><path d="M50 38 L53 45 L60 46 L55 51 L56 58 L50 54 L44 58 L45 51 L40 46 L47 45 Z" fill="#FFD94D"/>`,
  toothbrush: () => `<g transform="rotate(-30 50 50)"><rect x="14" y="48" width="70" height="12" rx="6" fill="#FF8FB7" ${S(3)}/><rect x="16" y="34" width="24" height="14" rx="4" fill="#B5EEFF" ${S(2.5)}/></g>`,
  soap: () => `<ellipse cx="50" cy="54" rx="30" ry="18" fill="#FFE0EE" ${S(3.5)}/><ellipse cx="44" cy="48" rx="14" ry="6" fill="#FFF" opacity=".6"/><circle cx="72" cy="30" r="7" fill="#E3F6FF" stroke="#8AD6FF" stroke-width="2.5"/><circle cx="28" cy="28" r="5" fill="#E3F6FF" stroke="#8AD6FF" stroke-width="2.5"/>`,
  shower: () => `<path d="M24 78 V44 C24 22 52 22 52 36" fill="none" stroke="#B6C6D6" stroke-width="6" stroke-linecap="round"/><path d="M38 36 H68 L74 48 H32 Z" fill="#9AD9FF" ${S(3)}/><path d="M40 58 L36 72 M52 58 L48 74 M64 58 L60 72" stroke="#68C3FF" stroke-width="4" stroke-linecap="round"/>`,
  sponge: () => `<rect x="20" y="34" width="60" height="36" rx="12" fill="#FFE474" ${S(3.5)}/><circle cx="36" cy="48" r="3.5" fill="#E5AE2B"/><circle cx="56" cy="44" r="4" fill="#E5AE2B"/><circle cx="64" cy="58" r="3" fill="#E5AE2B"/><circle cx="44" cy="60" r="3" fill="#E5AE2B"/>`,
  tummy: () => `<circle cx="50" cy="52" r="28" fill="#FFEAF2" ${S(3.5)}/><circle cx="50" cy="52" r="16" fill="#FFFFFF"/><path d="M50 44 C56 44 58 52 50 56 C44 58 42 50 48 48" fill="none" stroke="#FF8FB7" stroke-width="3.5" stroke-linecap="round"/>`,
  head: () => `<circle cx="50" cy="52" r="26" fill="#FFE7D6" ${S(3.5)}/><path d="M26 48 C26 24 74 24 74 48 C62 34 38 34 26 48 Z" fill="#FF98BC"/><circle cx="42" cy="54" r="3.2" fill="${L}"/><circle cx="58" cy="54" r="3.2" fill="${L}"/><path d="M44 62 Q50 67 56 62" fill="none" ${S(2.5)}/>`,
  bird: () => VOCAB_ART.fly(),
  elephant: () => `<circle cx="24" cy="48" r="16" fill="#B5D6F0" ${S(3)}/><circle cx="76" cy="48" r="16" fill="#B5D6F0" ${S(3)}/><circle cx="50" cy="48" r="24" fill="#CBE4F8" ${S(3.5)}/><path d="M50 52 V74 C50 82 62 82 62 74" fill="none" stroke="#CBE4F8" stroke-width="11" stroke-linecap="round"/><path d="M50 52 V74 C50 82 62 82 62 74" fill="none" ${S(3)}/><circle cx="42" cy="44" r="3.2" fill="${L}"/><circle cx="58" cy="44" r="3.2" fill="${L}"/>`,

  // --- unit icons
  hello: () => VOCAB_ART.hands(),
  morning: () => VOCAB_ART.sunny(),
  clothes: () => VOCAB_ART.dress_(),
  play: () => VOCAB_ART.balloon(),
  animals: () => VOCAB_ART.dog(),
  body: () => VOCAB_ART.eyes(),
  feelings: () => VOCAB_ART.hug(),
  numbers: () => `<rect x="20" y="20" width="60" height="60" rx="16" fill="#FFF0B3" ${S(3.5)}/><text x="50" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" fill="#FF6B9E">123</text>`,
  bedtime: () => `<path d="M62 20 C42 22 30 38 32 56 C34 74 52 84 70 76 C54 76 44 64 44 48 C44 34 52 24 62 20 Z" fill="#FFE066" stroke="#E89D25" stroke-width="3.5" stroke-linejoin="round"/><path d="M74 28 L76 34 L82 36 L76 38 L74 44 L72 38 L66 36 L72 34 Z" fill="#FFF4B8"/>`,
};

const EMOJI_TO_ART = {
  '👋': 'hi', '😄': 'hi', '👧': 'girl', '👍': 'thumbsup', '😊': 'hug', '😴': 'bedtime', '❓': 'question',
  '🙏': 'thankyou', '🙅': 'no', '🍪': 'cookie', '🤗': 'hug', '🌙': 'bedtime', '✨': 'sparkles', '💖': 'hug',
  '🐰': 'hop', '🐦': 'bird', '🐸': 'frog', '🐟': 'fish', '🐘': 'elephant',
  '👏': 'clap', '🦶': 'stomp', '🙆': 'head', '🔄': 'turn', '💃': 'jump', '🦘': 'jump',
  '🪥': 'toothbrush', '🧼': 'soap', '🚿': 'shower', '🧽': 'sponge', '🌀': 'tummy',
  '🌅': 'morning', '🌈': 'hello', '🎨': 'palette', '🌿': 'animals', '💌': 'hug', '🎁': 'gift',
  '🙋': 'bye', '🌞': 'sunny',
};

export function artIdFor(v) {
  if (!v) return null;
  if (v.id && VOCAB_ART[v.id]) return v.id;
  if (v.e && EMOJI_TO_ART[v.e]) return EMOJI_TO_ART[v.e];
  return null;
}

export function vocabSVG(id) {
  const fn = VOCAB_ART[id];
  return fn ? wrapSVG('0 0 100 100', fn(), 'art-svg vocab-svg') : null;
}

// ---------------------------------------------------------------- Die-cut Vinyl Stickers

const STICKER_INNER = {
  hello: () => `<path d="M18 62 Q34 32 50 32 Q66 32 82 62" fill="none" stroke="#FF7FA8" stroke-width="9" stroke-linecap="round"/><path d="M26 62 Q38 40 50 40 Q62 40 74 62" fill="none" stroke="#FFD94D" stroke-width="8" stroke-linecap="round"/><path d="M34 62 Q42 48 50 48 Q58 48 66 62" fill="none" stroke="#7CC9FF" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="64" r="9" fill="#FFF"/><circle cx="76" cy="64" r="9" fill="#FFF"/>`,
  morning: () => VOCAB_ART.sunny(),
  breakfast: () => VOCAB_ART.strawberry(),
  clothes: () => VOCAB_ART.hat(),
  play: () => VOCAB_ART.balloon(),
  animals: () => VOCAB_ART.duck(),
  body: () => VOCAB_ART.star(),
  feelings: () => VOCAB_ART.hug(),
  numbers: () => `<path d="M28 54 H72 L66 80 H34 Z" fill="#F2B880" ${S(3)}/><path d="M26 52 C26 32 74 32 74 52 Z" fill="#FFB3D1" ${S(3)}/><circle cx="50" cy="28" r="6" fill="#FF5A78"/>`,
  bedtime: () => VOCAB_ART.bedtime(),
  bonus_star: () => VOCAB_ART.star(),
  bonus_heart: () => VOCAB_ART.hug(),
  bonus_flower: () => `<circle cx="50" cy="28" r="12" fill="#FFB3D1"/><circle cx="70" cy="44" r="12" fill="#FFD6E8"/><circle cx="62" cy="68" r="12" fill="#FFB3D1"/><circle cx="38" cy="68" r="12" fill="#FFD6E8"/><circle cx="30" cy="44" r="12" fill="#FFB3D1"/><circle cx="50" cy="50" r="12" fill="#FFE066" ${S(2.5)}/>`,
  bonus_butterfly: () => `<ellipse cx="34" cy="40" rx="18" ry="14" transform="rotate(-20 34 40)" fill="#BFE2FF" ${S(2.5)}/><ellipse cx="66" cy="40" rx="18" ry="14" transform="rotate(20 66 40)" fill="#BFE2FF" ${S(2.5)}/><ellipse cx="38" cy="62" rx="13" ry="11" fill="#FFB3D1" ${S(2.5)}/><ellipse cx="62" cy="62" rx="13" ry="11" fill="#FFB3D1" ${S(2.5)}/><rect x="47" y="32" width="6" height="38" rx="3" fill="${L}"/>`,
  bonus_rainbow: () => `<path d="M18 66 A32 32 0 0 1 82 66" fill="none" stroke="#FF85A8" stroke-width="8" stroke-linecap="round"/><path d="M26 66 A24 24 0 0 1 74 66" fill="none" stroke="#FFD94D" stroke-width="8" stroke-linecap="round"/><path d="M34 66 A16 16 0 0 1 66 66" fill="none" stroke="#85D4FF" stroke-width="8" stroke-linecap="round"/>`,
  bonus_music: () => UI_ICONS.music(),
  bonus_crown: () => UI_ICONS.crown(),
  bonus_sparkle: () => UI_ICONS.sparkles(),
};

export const BONUS_STICKERS = [
  'bonus_star', 'bonus_heart', 'bonus_flower', 'bonus_butterfly',
  'bonus_rainbow', 'bonus_music', 'bonus_crown', 'bonus_sparkle',
];

export function stickerSVG(id) {
  const fn = STICKER_INNER[id] || STICKER_INNER.bonus_star;
  const g = gid('stk');
  const gloss = gid('gls');
  return wrapSVG(
    '0 0 100 100',
    `<defs>
      <filter id="${g}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#5B3F52" flood-opacity=".2"/></filter>
      <linearGradient id="${gloss}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff" stop-opacity=".55"/><stop offset="45%" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <g filter="url(#${g})">
      <circle cx="50" cy="50" r="44" fill="#FFFFFF"/>
      <circle cx="50" cy="50" r="39" fill="#FFF9FC" stroke="#FFE0ED" stroke-width="2"/>
      <g transform="translate(8,8) scale(0.84)">${fn()}</g>
      <ellipse cx="40" cy="28" rx="22" ry="10" transform="rotate(-22 40 28)" fill="url(#${gloss})"/>
    </g>`,
    'sticker-svg',
  );
}

// ---------------------------------------------------------------- Wearable & Closet SVGs (200x240 frame)

export const WEAR_SVG = {
  // Unit 4 clothes
  hat: () => `<ellipse cx="100" cy="50" rx="68" ry="18" fill="#FFE082" ${S(3)}/><path d="M58 48 C58 10 142 10 142 48 Z" fill="#FFE8A3" ${S(3)}/><path d="M58 42 Q100 50 142 42" fill="none" stroke="#FF7FA8" stroke-width="8"/>`,
  sunglasses: () => `<rect x="44" y="92" width="46" height="32" rx="14" fill="#3E3247" fill-opacity=".86" stroke="#FF7FA8" stroke-width="5"/><rect x="110" y="92" width="46" height="32" rx="14" fill="#3E3247" fill-opacity=".86" stroke="#FF7FA8" stroke-width="5"/><path d="M90 104 H110" stroke="#FF7FA8" stroke-width="5"/><path d="M54 99 L66 116 M120 99 L132 116" stroke="#FFF" stroke-width="3" opacity=".45" stroke-linecap="round"/>`,
  scarf: () => `<path d="M62 162 C62 148 138 148 138 162 C138 176 62 176 62 162 Z" fill="#FF85AC" ${S(3)}/><path d="M108 168 L124 206 H102 L96 172 Z" fill="#FF9EBE" ${S(3)}/><path d="M104 186 H116 M106 196 H120" stroke="#FFF" stroke-width="3"/>`,
  tshirt: () => `<path d="M76 164 L54 176 L62 194 L72 188 V220 H128 V188 L138 194 L146 176 L124 164 C114 172 86 172 76 164 Z" fill="#9FD8FF" ${S(3)}/><path d="M100 184 L103 191 L110 192 L105 197 L106 204 L100 200 L94 204 L95 197 L90 192 L97 191 Z" fill="#FFE066"/>`,
  dress_: () => `<path d="M78 164 L122 164 L120 186 L142 224 H58 L80 186 Z" fill="#FFA6CC" ${S(3)}/><path d="M80 186 H120" stroke="#FF6B9E" stroke-width="5"/><circle cx="100" cy="186" r="4.5" fill="#FFE066"/>`,
  coat: () => `<path d="M76 162 L52 178 L58 214 L68 212 V224 H132 V212 L142 214 L148 178 L124 162 Z" fill="#FFC58F" ${S(3)}/><path d="M100 168 V224" ${S(2.5)}/><circle cx="94" cy="186" r="3" fill="${L}"/><circle cx="94" cy="204" r="3" fill="${L}"/>`,
  pants: () => `<path d="M72 204 H128 L132 232 H108 L100 216 L92 232 H68 Z" fill="#84B8F5" ${S(3)}/>`,
  shorts: () => `<path d="M72 202 H128 L132 224 H108 L100 214 L92 224 H68 Z" fill="#7DD8A6" ${S(3)}/>`,
  socks: () => `<rect x="66" y="216" width="26" height="14" rx="7" fill="#FFE3EE" ${S(2.5)}/><rect x="108" y="216" width="26" height="14" rx="7" fill="#FFE3EE" ${S(2.5)}/>`,
  shoes: () => `<ellipse cx="78" cy="228" rx="18" ry="10" fill="#FF8FB7" ${S(3)}/><ellipse cx="122" cy="228" rx="18" ry="10" fill="#FF8FB7" ${S(3)}/><path d="M62 231 H94 M106 231 H138" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>`,
  gloves: () => `<circle cx="58" cy="194" r="12" fill="#9ED8FF" ${S(2.5)}/><circle cx="142" cy="194" r="12" fill="#9ED8FF" ${S(2.5)}/>`,
  umbrella: () => `<path d="M158 124 V194 C158 202 168 202 168 195" fill="none" stroke="#8F5E48" stroke-width="4.5" stroke-linecap="round"/><path d="M118 124 C118 94 196 94 196 124 Q176 118 158 124 Q138 118 118 124 Z" fill="#FF88B4" ${S(3)}/>`,

  // Closet accessories
  acc_ribbon: () => `<g transform="translate(0,-6)"><path d="M100 40 C84 22 62 28 66 44 C70 58 88 52 100 40 Z" fill="#FF78A8" ${S(3)}/><path d="M100 40 C116 22 138 28 134 44 C130 58 112 52 100 40 Z" fill="#FF78A8" ${S(3)}/><circle cx="80" cy="40" r="3" fill="#FFF"/><circle cx="120" cy="40" r="3" fill="#FFF"/><circle cx="100" cy="40" r="7" fill="#FF5593" ${S(3)}/></g>`,
  acc_flower: () => `<g transform="translate(138 48)"><circle cx="0" cy="-12" r="9" fill="#FFB3D1" ${S(2.5)}/><circle cx="11" cy="-4" r="9" fill="#FFD6E8" ${S(2.5)}/><circle cx="7" cy="9" r="9" fill="#FFB3D1" ${S(2.5)}/><circle cx="-7" cy="9" r="9" fill="#FFD6E8" ${S(2.5)}/><circle cx="-11" cy="-4" r="9" fill="#FFB3D1" ${S(2.5)}/><circle cx="0" cy="0" r="7" fill="#FFE066" ${S(2.5)}/></g>`,
  acc_crown: () => `<path d="M72 42 L68 14 L86 28 L100 8 L114 28 L132 14 L128 42 Z" fill="#FFE066" stroke="#D98B1E" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="28" r="4.5" fill="#FF6B9E"/><circle cx="84" cy="31" r="3.2" fill="#7CC9FF"/><circle cx="116" cy="31" r="3.2" fill="#7CC9FF"/>`,
  acc_beret: () => `<path d="M62 44 C56 18 134 10 142 36 C144 46 66 54 62 44 Z" fill="#D5B8FF" ${S(3)}/><path d="M100 16 L104 8" stroke="#9B75D6" stroke-width="4" stroke-linecap="round"/>`,
  acc_tiara: () => `<path d="M68 42 Q100 22 132 42" fill="none" stroke="#E2EAF4" stroke-width="5" stroke-linecap="round"/><path d="M84 34 L90 20 L100 30 L110 20 L116 34" fill="none" stroke="#C5D5E8" stroke-width="3.5" stroke-linejoin="round"/><path d="M100 14 L106 24 L100 32 L94 24 Z" fill="#82D6FF" stroke="#4FA4D8" stroke-width="2"/>`,
  acc_bunnyhat: () => `<ellipse cx="78" cy="20" rx="11" ry="20" fill="#FFE6F0" ${S(2.5)}/><ellipse cx="122" cy="20" rx="11" ry="20" fill="#FFE6F0" ${S(2.5)}/><path d="M58 44 C64 20 136 20 142 44 Z" fill="#FFB8D4" ${S(3)}/>`,
  acc_starcheek: () => `<path d="M48 118 L51 124 L57 125 L52 129 L53 135 L48 132 L43 135 L44 129 L39 125 L45 124 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="1.5"/><path d="M152 118 L155 124 L161 125 L156 129 L157 135 L152 132 L147 135 L148 129 L143 125 L149 124 Z" fill="#FFD94D" stroke="#F0A52B" stroke-width="1.5"/>`,
  acc_hearts: () => `<path d="M48 132 C40 126 42 118 48 122 C54 118 56 126 48 132 Z" fill="#FF6B9E"/><path d="M152 132 C144 126 146 118 152 122 C158 118 160 126 152 132 Z" fill="#FF6B9E"/>`,
  acc_glasses: () => `<circle cx="70" cy="108" r="20" fill="#FFF" fill-opacity=".18" stroke="#FF78A8" stroke-width="4"/><circle cx="130" cy="108" r="20" fill="#FFF" fill-opacity=".18" stroke="#FF78A8" stroke-width="4"/><path d="M90 106 H110" stroke="#FF78A8" stroke-width="4"/><circle cx="48" cy="96" r="4" fill="#FFE066"/><circle cx="152" cy="96" r="4" fill="#FFE066"/>`,
  acc_necklace: () => `<path d="M74 166 Q100 182 126 166" fill="none" stroke="#FFF" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M100 174 L90 168 V180 Z M100 174 L110 168 V180 Z" fill="#FF78A8" ${S(2)}/><circle cx="100" cy="174" r="4" fill="#FFE066"/>`,
  acc_cape: () => `<path d="M72 164 L44 218 Q100 230 156 218 L128 164 Z" fill="#FF92BA" fill-opacity=".88" ${S(3)}/><path d="M72 164 Q100 176 128 164" fill="none" stroke="#FFE066" stroke-width="4"/>`,
  acc_wings: () => `<path d="M62 174 C24 140 6 162 24 186 C16 202 36 218 64 198 Z" fill="#E6F5FF" fill-opacity=".9" stroke="#85CFFF" stroke-width="3"/><path d="M138 174 C176 140 194 162 176 186 C184 202 164 218 136 198 Z" fill="#E6F5FF" fill-opacity=".9" stroke="#85CFFF" stroke-width="3"/>`,
};

export function wearFullSVG(itemId) {
  const fn = WEAR_SVG[itemId];
  return fn ? wrapSVG('0 0 200 240', fn(), 'wear-svg') : '';
}

const PREVIEW_VB = {
  head: '45 0 110 68',
  face: '28 76 144 72',
  neck: '56 150 88 52',
  back: '0 132 200 100',
};

export function wearPreviewSVG(itemId, slot = 'head') {
  const fn = WEAR_SVG[itemId];
  if (!fn) return '';
  return wrapSVG(PREVIEW_VB[slot] || '0 0 200 240', fn(), 'wear-preview-svg');
}

// ---------------------------------------------------------------- Layered Storybook Scene Backdrops

export function sceneSVG(name = 'sky') {
  const skyG = gid('sc');
  const hillG = gid('hl');
  if (name === 'night') {
    return wrapSVG(
      '0 0 1200 800',
      `<defs><linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#282E6E"/><stop offset="65%" stop-color="#4A4E94"/><stop offset="100%" stop-color="#6B5AA6"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#${skyG})"/>
      <circle cx="1020" cy="130" r="54" fill="#FFF3B8" opacity=".95"/><circle cx="1044" cy="116" r="46" fill="#32387A"/>
      <path d="M0 640 Q320 580 640 640 T1200 620 V800 H0 Z" fill="#3B346E"/><path d="M0 685 H1200 V800 H0 Z" fill="#4B3E7C"/>
      ${[140, 290, 480, 700, 860, 1120].map((x, i) => `<circle cx="${x}" cy="${90 + (i % 3) * 70}" r="${3 + (i % 2) * 2}" fill="#FFF7C2" opacity=".85"/>`).join('')}`,
      'scene-svg',
    ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  }
  if (name === 'bedroom') {
    return wrapSVG(
      '0 0 1200 800',
      `<defs><linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF5DE"/><stop offset="100%" stop-color="#FFE6F0"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#${skyG})"/>
      <rect x="0" y="650" width="1200" height="150" fill="#F5D3B3"/><path d="M0 650 H1200" stroke="#E4BD99" stroke-width="4"/>
      <rect x="920" y="130" width="180" height="180" rx="22" fill="#BEE6FF" stroke="#FFFFFF" stroke-width="14"/>
      <circle cx="980" cy="195" r="24" fill="#FFE885"/><path d="M920 220 H1100 M1010 130 V310" stroke="#FFF" stroke-width="8"/>
      <path d="M910 125 Q955 190 925 315 H905 V125 Z" fill="#FFB8D4" opacity=".85"/><path d="M1110 125 Q1065 190 1095 315 H1115 V125 Z" fill="#FFB8D4" opacity=".85"/>`,
      'scene-svg',
    ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  }
  if (name === 'kitchen') {
    return wrapSVG(
      '0 0 1200 800',
      `<defs><linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E8FFF3"/><stop offset="100%" stop-color="#FFFDF0"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#${skyG})"/>
      <rect x="0" y="655" width="1200" height="145" fill="#FFF3DC"/><path d="M0 655 H1200" stroke="#F0D8B4" stroke-width="4"/>
      <rect x="910" y="130" width="190" height="175" rx="22" fill="#D5F2FF" stroke="#FFF" stroke-width="14"/>
      <circle cx="968" cy="195" r="22" fill="#FFE066"/><rect x="70" y="170" width="190" height="16" rx="8" fill="#F4C99D"/>
      <circle cx="120" cy="148" r="22" fill="#FFB3CE"/><rect x="175" y="128" width="38" height="42" rx="8" fill="#A6E3FF"/>`,
      'scene-svg',
    ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  }
  if (name === 'playroom') {
    return wrapSVG(
      '0 0 1200 800',
      `<defs><linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F2E9FF"/><stop offset="100%" stop-color="#FFF0F7"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#${skyG})"/>
      <path d="M0 660 H1200 V800 H0 Z" fill="#FFEAF3"/>
      <ellipse cx="600" cy="725" rx="380" ry="52" fill="#FFD6E8"/><ellipse cx="600" cy="725" rx="270" ry="34" fill="#FFF4C4"/>
      <path d="M80 110 Q600 185 1120 110" fill="none" stroke="#E0BFE8" stroke-width="4"/>
      ${[140, 260, 380, 820, 940, 1060].map((x, i) => `<polygon points="${x - 24},126 ${x + 24},126 ${x},164" fill="${['#FF9EC4', '#9FD8FF', '#FFE082'][i % 3]}" opacity=".85"/>`).join('')}`,
      'scene-svg',
    ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  }
  if (name === 'bathroom') {
    return wrapSVG(
      '0 0 1200 800',
      `<defs><linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E1F4FF"/><stop offset="100%" stop-color="#F6FBFF"/></linearGradient></defs>
      <rect width="1200" height="800" fill="url(#${skyG})"/>
      <rect x="0" y="660" width="1200" height="140" fill="#CBEAFF"/><path d="M0 660 H1200" stroke="#A6D9FF" stroke-width="4"/>
      <circle cx="120" cy="210" r="24" fill="#FFF" opacity=".75"/><circle cx="155" cy="165" r="14" fill="#FFF" opacity=".75"/>
      <circle cx="1060" cy="180" r="28" fill="#FFF" opacity=".75"/><circle cx="1020" cy="235" r="16" fill="#FFF" opacity=".75"/>`,
      'scene-svg',
    ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  }
  // sky / park
  const isPark = name === 'park';
  return wrapSVG(
    '0 0 1200 800',
    `<defs>
      <linearGradient id="${skyG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B9E5FF"/><stop offset="65%" stop-color="#E9F7FF"/><stop offset="100%" stop-color="${isPark ? '#F2FFE9' : '#FFF4FA'}"/></linearGradient>
      <linearGradient id="${hillG}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BCEFA8"/><stop offset="100%" stop-color="#9BE091"/></linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#${skyG})"/>
    <circle cx="1050" cy="120" r="56" fill="#FFF3B8" opacity=".85"/>
    <path d="M-80 710 Q300 570 680 680 T1280 650 V820 H-80 Z" fill="#A6E4A2" opacity=".7"/>
    <path d="M-80 730 Q360 620 760 710 T1280 690 V820 H-80 Z" fill="url(#${hillG})"/>
    ${isPark ? `<circle cx="90" cy="590" r="54" fill="#8CD98A"/><rect x="82" y="630" width="16" height="58" rx="6" fill="#C69472"/><circle cx="1100" cy="600" r="48" fill="#8CD98A"/><rect x="1093" y="636" width="14" height="52" rx="6" fill="#C69472"/>` : ''}`,
    'scene-svg',
  ).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
}
