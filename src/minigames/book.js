import { LIBRO } from '../config/story.js';
import { SCENES, initCustomPlush } from '../art/memoryScenes.js';
import { audio } from '../systems/audio.js';
import { input } from '../systems/input.js';
import { ui } from '../systems/ui.js';

const $ = (id) => document.getElementById(id);

// Baraja sin ninguna carta en su lugar correcto
function shuffled(ids) {
  let a;
  do {
    a = ids.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  } while (a.some((id, i) => id === ids[i]));
  return a;
}

// Muestra el recuerdo desbloqueado (escena animada + texto)
function showMemory(m, isLast) {
  return new Promise((resolve) => {
    const view = $('memview'); const cv = $('mem-canvas'); const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    $('mem-title').textContent = m.title; $('mem-text').textContent = m.text;
    view.classList.remove('hidden'); view.scrollTop = 0; audio.sfx(isLast ? 'complete' : 'good');
    const draw = SCENES[m.scene]; const t0 = performance.now(); let raf = 0; let alive = true;
    const loop = () => {
      if (!alive) return;
      g.clearRect(0, 0, 160, 100);
      try { draw(g, (performance.now() - t0) / 1000); } catch (e) { console.error(e); }
      raf = requestAnimationFrame(loop);
    };
    loop();
    const ok = $('mem-ok');
    const close = () => { alive = false; cancelAnimationFrame(raf); off(); ok.removeEventListener('click', close); view.classList.add('hidden'); audio.sfx('confirm'); resolve(); };
    const off = input.onAction(() => { if (performance.now() - t0 > 500) close(); });
    ok.addEventListener('click', close);
  });
}

// Minijuego del libro: ordenar las nueve páginas cronológicamente (tocar una y luego otra para intercambiarlas)
export function playBook() {
  initCustomPlush();
  return new Promise((resolve) => {
    const root = $('book'), grid = $('book-grid');
    const byId = Object.fromEntries(LIBRO.memories.map((m) => [m.id, m]));
    const correct = LIBRO.memories.map((m) => m.id);
    let order = shuffled(correct); let sel = -1; let busy = false;
    $('book-head').textContent = LIBRO.bookHead; $('book-foot').textContent = LIBRO.bookFoot;
    root.classList.remove('hidden'); ui.hold();
    const isLocked = (p) => order[p] === correct[p];

    function render() {
      grid.innerHTML = '';
      order.forEach((id, pos) => {
        const m = byId[id]; const d = document.createElement('button'); d.type = 'button';
        d.className = 'card' + (isLocked(pos) ? ' locked' : '') + (sel === pos ? ' sel' : '');
        d.innerHTML = `<span class="n">${isLocked(pos) ? pos + 1 : ''}</span><span class="t"></span><span class="h"></span>`;
        d.querySelector('.t').textContent = m.title; d.querySelector('.h').textContent = m.hint;
        d.addEventListener('click', () => onCard(pos));
        grid.appendChild(d);
      });
    }
    async function onCard(pos) {
      if (busy) return;
      const card = grid.children[pos];
      if (isLocked(pos)) { card.classList.add('shake'); setTimeout(() => card.classList.remove('shake'), 300); return; }
      if (sel < 0) { sel = pos; audio.sfx('select'); render(); return; }
      if (sel === pos) { sel = -1; render(); return; }
      const a = sel, b = pos; sel = -1;
      [order[a], order[b]] = [order[b], order[a]]; audio.sfx('swap'); render();
      const fresh = [a, b].filter((p) => isLocked(p)).sort((x, y) => x - y);
      if (!fresh.length) return;
      busy = true;
      for (const p of fresh) await showMemory(byId[order[p]], order[p] === correct[correct.length - 1]);
      busy = false;
      if (order.every((id, i) => id === correct[i])) {
        audio.sfx('complete'); root.classList.add('hidden'); ui.release(); resolve();
      }
    }
    render();
  });
}
