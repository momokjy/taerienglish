// Sticker Book (Album) + Interactive Sticker Playground!
// Kids can admire earned unit stickers AND decorate a storybook scene by tapping & dragging stickers.

import { h, rand } from '../core/util.js';
import { store, save } from '../core/store.js';
import { sfx } from '../core/sfx.js';
import { mount, go } from '../core/nav.js';
import { Buddy } from '../characters.js';
import { iconBtn, setScene, burstAt } from '../core/ui.js';
import { uiIcon, stickerSVG, BONUS_STICKERS, sceneSVG } from '../core/art.js';
import { UNITS } from '../content/units.js';

const SCENES = ['park', 'bedroom', 'night'];
const SCALES = [1, 1.32, 0.78];

export function stickerScreen() {
  let tab = 'album'; // 'album' | 'play'
  const screen = h('div', { class: 'screen stickers' });
  setScene(screen, 'playroom');

  const body = h('div', { class: 'sticker-view' });
  let buddy = null;

  const albumTabBtn = h('button', { class: 'seg-btn on', type: 'button', 'aria-label': 'Album' }, uiIcon('album'));
  const playTabBtn = h('button', { class: 'seg-btn', type: 'button', 'aria-label': 'Playground' }, uiIcon('sparkles'));

  albumTabBtn.addEventListener('click', () => {
    if (tab === 'album') return;
    sfx.tap();
    tab = 'album';
    syncTabs();
    renderAlbum();
  });
  playTabBtn.addEventListener('click', () => {
    if (tab === 'play') return;
    sfx.tap();
    tab = 'play';
    syncTabs();
    renderPlayground();
  });

  function syncTabs() {
    albumTabBtn.classList.toggle('on', tab === 'album');
    playTabBtn.classList.toggle('on', tab === 'play');
  }

  function renderAlbum() {
    buddy?.destroy();
    buddy = new Buddy(store.settings.buddy, { size: 'm' });
    const slots = UNITS.map((u) => {
      const got = store.stickers.includes(u.id);
      const b = h(
        'button',
        { class: 'sticker-slot' + (got ? ' got' : ''), type: 'button', 'aria-label': got ? u.title : 'locked' },
        got ? h('div', { class: 'sticker-art', html: stickerSVG(u.id) }) : h('div', { class: 'sticker-locked' }, uiIcon('lock')),
        got ? h('span', { class: 'sticker-name' }, u.title) : null,
      );
      b.addEventListener('click', () => {
        if (!got) {
          sfx.boing();
          buddy.say('Play and get a sticker!').catch(() => {});
          return;
        }
        sfx.sparkle();
        burstAt(b);
        b.classList.remove('spin');
        void b.offsetWidth;
        b.classList.add('spin');
        buddy.say(u.title).catch(() => {});
      });
      return b;
    });
    body.replaceChildren(
      h('div', { class: 'split' }, h('div', { class: 'side' }, buddy.el), h('div', { class: 'main' }, h('div', { class: 'sticker-book' }, ...slots))),
    );
    const n = store.stickers.length;
    buddy.say(n ? `Wow! ${n === 1 ? 'One sticker' : n + ' stickers'}!` : "Let's get stickers!").catch(() => {});
  }

  function renderPlayground() {
    buddy?.destroy();
    buddy = null;
    const sc = (store.stickerScene ||= { bg: 'park', placed: [] });
    if (!SCENES.includes(sc.bg)) sc.bg = 'park';

    const canvas = h('div', { class: 'sticker-canvas' });
    const bgLayer = h('div', { class: 'canvas-bg', html: sceneSVG(sc.bg) });
    const stickersLayer = h('div', { class: 'canvas-items' });
    canvas.append(bgLayer, stickersLayer);

    const bgBtns = SCENES.map((name) =>
      h(
        'button',
        {
          class: 'bg-pick' + (sc.bg === name ? ' on' : ''),
          type: 'button',
          'aria-label': name,
          onClick: () => {
            sfx.tap();
            sc.bg = name;
            save();
            bgLayer.innerHTML = sceneSVG(name);
            bgBtns.forEach((b, i) => b.classList.toggle('on', SCENES[i] === name));
          },
        },
        h('span', { class: 'bg-thumb', html: sceneSVG(name) }),
      ),
    );

    const clearBtn = iconBtn('trash', 'Clear', () => {
      if (!sc.placed.length) return;
      sfx.whoosh();
      sc.placed = [];
      save();
      renderPlaced();
    });

    const controls = h('div', { class: 'canvas-controls' }, h('div', { class: 'bg-picks' }, ...bgBtns), clearBtn);

    function wireSticker(el, item) {
      let st = null;
      el.style.touchAction = 'none';
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        st = { id: e.pointerId, x0: e.clientX, y0: e.clientY, startX: item.x, startY: item.y, moved: false };
        el.classList.add('grab');
      });
      el.addEventListener('pointermove', (e) => {
        if (!st || e.pointerId !== st.id) return;
        const dx = e.clientX - st.x0;
        const dy = e.clientY - st.y0;
        if (!st.moved && Math.hypot(dx, dy) > 8) st.moved = true;
        if (st.moved) {
          const r = canvas.getBoundingClientRect();
          item.x = Math.max(6, Math.min(94, st.startX + (dx / r.width) * 100));
          item.y = Math.max(8, Math.min(92, st.startY + (dy / r.height) * 100));
          el.style.left = item.x + '%';
          el.style.top = item.y + '%';
        }
      });
      const end = (e) => {
        if (!st || e.pointerId !== st.id) return;
        const moved = st.moved;
        st = null;
        el.classList.remove('grab');
        if (!moved) {
          sfx.pop();
          const curIdx = SCALES.indexOf(item.scale || 1);
          item.scale = SCALES[(curIdx + 1) % SCALES.length];
          el.style.setProperty('--s', String(item.scale));
        }
        save();
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    }

    function renderPlaced() {
      stickersLayer.replaceChildren(
        ...sc.placed.map((item) => {
          const el = h('div', {
            class: 'placed-sticker',
            style: { left: item.x + '%', top: item.y + '%', '--s': String(item.scale || 1) },
            html: stickerSVG(item.sticker),
          });
          wireSticker(el, item);
          return el;
        }),
      );
    }

    const available = [...store.stickers, ...BONUS_STICKERS];
    const tray = h(
      'div',
      { class: 'sticker-tray' },
      ...available.map((sid) =>
        h(
          'button',
          {
            class: 'tray-sticker',
            type: 'button',
            'aria-label': sid,
            onClick: () => {
              sfx.sparkle();
              const item = {
                id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
                sticker: sid,
                x: Math.round(rand(20, 80)),
                y: Math.round(rand(22, 78)),
                scale: 1,
              };
              sc.placed.push(item);
              if (sc.placed.length > 30) sc.placed.shift();
              save();
              renderPlaced();
              burstAt(canvas, { n: 8 });
            },
          },
          h('div', { html: stickerSVG(sid) }),
        ),
      ),
    );

    renderPlaced();
    body.replaceChildren(h('div', { class: 'playground' }, controls, canvas, tray));
  }

  const top = h(
    'div',
    { class: 'topbar' },
    iconBtn('home', 'Home', () => go('#/')),
    h('div', { class: 'tb-mid' }, h('div', { class: 'seg-tabs' }, albumTabBtn, playTabBtn)),
    h('div', { class: 'star-count' }, uiIcon('star'), ' ', String(store.stars)),
  );

  screen.append(top, h('div', { class: 'stage' }, body));
  renderAlbum();
  mount(screen, () => buddy?.destroy());
}
