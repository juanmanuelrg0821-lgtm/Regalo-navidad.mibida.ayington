import { drawItemIcon } from '../art/items.js';
import { UI } from '../config/story.js';
import { input } from './input.js';
import { audio } from './audio.js';
import { save } from './save.js';

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Interfaz en DOM (títulos de capítulo, objetos, mensajes largos, HUD)
export const ui = {
  busy: 0, paused: false, lockUntil: 0, sleep,
  hold() { this.busy++; },
  release() { this.busy = Math.max(0, this.busy - 1); this.lockUntil = performance.now() + 250; },
  get blocked() { return this.busy > 0 || this.paused || performance.now() < this.lockUntil; },

  titleCard(kicker, title) {
    const el = $('titlecard');
    el.classList.remove('hidden', 'fade');
    el.querySelector('.kicker').textContent = kicker;
    const big = el.querySelector('.big'); big.textContent = title;
    // reinicia las animaciones CSS
    for (const n of [el.querySelector('.kicker'), big]) { n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; }
  },
  async hideTitleCard() {
    const el = $('titlecard'); el.classList.add('fade'); await sleep(750); el.classList.add('hidden'); el.classList.remove('fade');
  },

  // Mensaje largo; se cierra con la acción. Devuelve una promesa.
  message(text, { big = false } = {}) {
    return new Promise((resolve) => {
      const el = $('message'); $('msg-text').textContent = text; el.classList.toggle('big', big); el.classList.remove('hidden'); el.scrollTop = 0;
      $('msg-next').classList.remove('hidden');
      this.hold();
      const done = () => { off(); el.removeEventListener('pointerdown', done); el.classList.add('hidden'); el.classList.remove('big'); this.release(); resolve(); };
      const off = input.onAction(done);
      setTimeout(() => el.addEventListener('pointerdown', done), 300);
    });
  },
  // Pantalla final fija (no se cierra)
  finalCard(text) {
    const el = $('message'); $('msg-text').textContent = text; el.classList.add('big'); el.classList.remove('hidden');
    $('msg-next').classList.add('hidden'); this.hold();
  },

  async showItem(key) {
    $('item-text').textContent = `${UI.itemGot}: ${UI.items[key]}`;
    drawItemIcon($('item-icon'), key);
    const el = $('itembanner'); el.classList.remove('hidden'); this.hold(); audio.sfx('item');
    await sleep(2600); el.classList.add('hidden'); this.release();
  },

  showHud(on) { $('hud').classList.toggle('hidden', !on); },
  buildGifts() {
    const box = $('gifts'); box.innerHTML = '';
    for (const k of ['zapatos', 'reloj', 'libro']) {
      const d = document.createElement('div'); d.className = 'gift'; d.dataset.k = k;
      const c = document.createElement('canvas'); c.width = 16; c.height = 16; drawItemIcon(c, k); d.appendChild(c); box.appendChild(d);
    }
    this.refreshGifts();
  },
  refreshGifts() { document.querySelectorAll('#gifts .gift').forEach((d) => d.classList.toggle('got', !!save.data.items[d.dataset.k])); },
};
