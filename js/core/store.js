// Progress + settings, persisted in localStorage (this device only).

const KEY = 'taeri-english-v1'; // separate from other apps on the same site

export const CLOSET_ITEMS = [
  { id: 'acc_ribbon', slot: 'head', stars: 0, label: 'Pink Ribbon' },
  { id: 'acc_flower', slot: 'head', stars: 0, label: 'Flower Clip' },
  { id: 'acc_crown', slot: 'head', stars: 3, label: 'Star Crown' },
  { id: 'acc_starcheek', slot: 'face', stars: 6, label: 'Star Cheek' },
  { id: 'acc_necklace', slot: 'neck', stars: 6, label: 'Pearl Bow' },
  { id: 'acc_beret', slot: 'head', stars: 9, label: 'Pastel Beret' },
  { id: 'acc_hearts', slot: 'face', stars: 12, label: 'Heart Cheek' },
  { id: 'acc_tiara', slot: 'head', stars: 15, label: 'Crystal Tiara' },
  { id: 'acc_cape', slot: 'back', stars: 18, label: 'Magic Cape' },
  { id: 'acc_glasses', slot: 'face', stars: 21, label: 'Star Glasses' },
  { id: 'acc_bunnyhat', slot: 'head', stars: 24, label: 'Bunny Hood' },
  { id: 'acc_wings', slot: 'back', stars: 27, label: 'Fairy Wings' },
];

const defaults = () => ({
  settings: {
    childName: 'Taeri', // shown on screen
    childSay: 'Taeri', // how the English voice should pronounce it
    rate: 0.95, // speech speed (natural pace)
    pitch: 1, // multiplies fallback TTS pitch (parent page: 목소리 높이)
    voiceURI: '',
    voiceMode: 'auto', // 'auto' (pre-generated Neural MP3 + TTS fallback) | 'tts'
    bgm: true, // gentle background music
    mic: true,
    buddy: 'momo',
    names: {}, // custom character names
    images: {}, // custom character pictures (data URLs)
    outfits: { momo: {}, puff: {}, lulu: {} }, // equipped closet accessories
  },
  progress: {},
  stickers: [],
  stickerScene: { bg: 'park', placed: [] },
  stars: 0,
  plays: 0,
});

function load() {
  const d = defaults();
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (!raw) return d;
    const s = JSON.parse(raw);
    const mergedSettings = {
      ...d.settings,
      ...(s.settings || {}),
      names: { ...d.settings.names, ...(s.settings?.names || {}) },
      images: { ...d.settings.images, ...(s.settings?.images || {}) },
      outfits: {
        momo: { ...(s.settings?.outfits?.momo || {}) },
        puff: { ...(s.settings?.outfits?.puff || {}) },
        lulu: { ...(s.settings?.outfits?.lulu || {}) },
      },
    };
    const mergedScene = {
      ...d.stickerScene,
      ...(s.stickerScene || {}),
      placed: Array.isArray(s.stickerScene?.placed) ? s.stickerScene.placed : [],
    };
    return { ...d, ...s, settings: mergedSettings, stickerScene: mergedScene };
  } catch {
    return d;
  }
}

export const store = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
    return true;
  } catch (e) {
    console.warn('save failed', e);
    return false;
  }
}

export const isDone = (unitId, idx) => !!store.progress[unitId]?.done?.includes(idx);

export const doneCount = (unit) => unit.activities.filter((_, i) => isDone(unit.id, i)).length;

export const isUnlocked = (item) => (store.stars || 0) >= (item?.stars || 0);

export const newlyUnlocked = (prevStars, newStars) =>
  CLOSET_ITEMS.filter((it) => it.stars > prevStars && it.stars <= newStars);

export function nextPlayTarget(units) {
  for (const unit of units) {
    const idx = unit.activities.findIndex((_, i) => !isDone(unit.id, i));
    if (idx !== -1) return { unit, idx };
  }
  return { unit: units[0], idx: 0 };
}

export function markDone(unit, idx) {
  const p = (store.progress[unit.id] ||= { done: [] });
  if (!p.done.includes(idx)) p.done.push(idx);
  store.stars += 3;
  store.plays += 1;
  let newSticker = false;
  if (doneCount(unit) === unit.activities.length && !store.stickers.includes(unit.id)) {
    store.stickers.push(unit.id);
    newSticker = true;
  }
  save();
  return { newSticker };
}

export function resetProgress() {
  store.progress = {};
  store.stickers = [];
  store.stickerScene = { bg: 'park', placed: [] };
  store.settings.outfits = { momo: {}, puff: {}, lulu: {} };
  store.stars = 0;
  store.plays = 0;
  save();
}
