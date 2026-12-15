import { SAVE_KEY } from '../config/game.js';

const blank = () => ({ v: 1, started: false, unlocked: 0, items: { zapatos: false, reloj: false, libro: false }, finished: false });

function read() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.v === 1) { const b = blank(); return { ...b, ...d, items: { ...b.items, ...(d.items || {}) } }; }
    }
  } catch (e) { /* sin almacenamiento: el juego sigue funcionando sin guardar */ }
  return null;
}

export const save = {
  data: read() || blank(),
  persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { /* ignorar */ } },
  hasProgress() { return !!this.data.started; },
  start() { this.data = { ...blank(), started: true }; this.persist(); },
  unlock(idx) { if (idx > this.data.unlocked) this.data.unlocked = idx; this.data.started = true; this.persist(); },
  giveItem(k) { this.data.items[k] = true; this.persist(); },
  finish() { this.data.finished = true; this.persist(); },
  reset() { this.data = blank(); this.persist(); },
};
