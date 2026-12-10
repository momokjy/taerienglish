// Star Dress-Up Closet: unlock adorable accessories with earned stars and dress up Momo, Puff, and Lulu!

import { h, pick } from '../core/util.js';
import { store, save, CLOSET_ITEMS, isUnlocked } from '../core/store.js';
import { sfx } from '../core/sfx.js';
import { mount, go } from '../core/nav.js';
import { Buddy, ORDER, charArt, charName } from '../characters.js';
import { iconBtn, setScene, burstAt, shake } from '../core/ui.js';
import { uiIcon, wearPreviewSVG } from '../core/art.js';

const CATS = [
  { id: 'head', icon: 'crown', slots: ['head'] },
  { id: 'face', icon: 'sparkles', slots: ['face'] },
  { id: 'more', icon: 'closet', slots: ['neck', 'back'] },
];

const PRAISE_LINES = ['I like it!', 'So pretty!', 'Yay! Thank you!', 'Look at me!'];

export function closetScreen() {
  let activeChar = store.settings.buddy || 'momo';
  let activeCat = 'head';

  const screen = h('div', { class: 'screen closet' });
  setScene(screen, 'playroom');

  let buddy = new Buddy(activeChar, { size: 'l' });
  const stageBuddy = h('div', { class: 'closet-stage' }, buddy.el);
  const grid = h('div', { class: 'closet-grid' });
  const tabsEl = h('div', { class: 'closet-tabs' });
  const charsEl = h('div', { class: 'closet-chars' });

  function rebuildBuddy() {
    buddy.destroy();
    buddy = new Buddy(activeChar, { size: 'l' });
    buddy.art.addEventListener('click', () => {
      sfx.pop();
      buddy.play('jump');
      buddy.setMood('joy');
      buddy.say('Look at me!').catch(() => {});
    });
    stageBuddy.replaceChildren(buddy.el);
  }

  function renderChars() {
    charsEl.replaceChildren(
      ...ORDER.map((id) =>
        h(
          'button',
          {
            class: 'closet-char-btn' + (id === activeChar ? ' on' : ''),
            type: 'button',
            'aria-label': charName(id),
            onClick: () => {
              if (activeChar === id) return;
              sfx.whoosh();
              activeChar = id;
              store.settings.buddy = id;
              save();
              rebuildBuddy();
              renderChars();
              renderItems();
            },
          },
          charArt(id),
        ),
      ),
    );
  }

  function renderTabs() {
    tabsEl.replaceChildren(
      ...CATS.map((c) =>
        h(
          'button',
          {
            class: 'closet-tab' + (c.id === activeCat ? ' on' : ''),
            type: 'button',
            'aria-label': c.id,
            onClick: () => {
              sfx.tap();
              activeCat = c.id;
              renderTabs();
              renderItems();
            },
          },
          uiIcon(c.icon),
        ),
      ),
    );
  }

  function renderItems() {
    const cat = CATS.find((c) => c.id === activeCat) || CATS[0];
    const items = CLOSET_ITEMS.filter((it) => cat.slots.includes(it.slot));
    const equipped = store.settings.outfits?.[activeChar] || {};

    grid.replaceChildren(
      ...items.map((it) => {
        const unlocked = isUnlocked(it);
        const on = equipped[it.slot] === it.id;
        const card = h(
          'button',
          {
            class: 'closet-item' + (on ? ' equipped' : '') + (unlocked ? '' : ' locked'),
            type: 'button',
            'aria-label': it.label,
            onClick: () => {
              if (!unlocked) {
                sfx.boing();
                shake(card);
                buddy.say('Play and get stars!').catch(() => {});
                return;
              }
              const outfits = (store.settings.outfits ||= { momo: {}, puff: {}, lulu: {} });
              const cur = (outfits[activeChar] ||= {});
              if (cur[it.slot] === it.id) {
                delete cur[it.slot];
                sfx.tap();
              } else {
                cur[it.slot] = it.id;
                sfx.sparkle();
                burstAt(buddy.art, { n: 10 });
                buddy.play('jump');
                buddy.setMood('joy');
                buddy.say(pick(PRAISE_LINES)).catch(() => {});
              }
              save();
              buddy.renderOutfit();
              renderChars();
              renderItems();
            },
          },
          h('div', { class: 'closet-preview', html: wearPreviewSVG(it.id, it.slot) }),
          on ? h('span', { class: 'closet-badge on' }, uiIcon('check')) : null,
          !unlocked
            ? h('span', { class: 'closet-lock' }, uiIcon('lock'), h('span', { class: 'lock-stars' }, uiIcon('star'), String(it.stars)))
            : null,
        );
        return card;
      }),
    );
  }

  const top = h(
    'div',
    { class: 'topbar' },
    iconBtn('home', 'Home', () => go('#/')),
    h('div', { class: 'tb-mid' }, h('div', { class: 'tb-title big' }, uiIcon('closet', 'sm'), ' Dress Up')),
    h('div', { class: 'star-count' }, uiIcon('star'), ' ', String(store.stars)),
  );

  renderChars();
  renderTabs();
  renderItems();

  screen.append(
    top,
    h('div', { class: 'closet-body' }, h('div', { class: 'closet-left' }, charsEl, stageBuddy), h('div', { class: 'closet-right' }, tabsEl, grid)),
  );
  mount(screen, () => buddy.destroy());
  buddy.play('jump');
  buddy.say('Look at me!').catch(() => {});
}
