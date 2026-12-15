import { drawFace } from '../art/faces.js';
import { input } from './input.js';
import { audio } from './audio.js';
import { ui } from './ui.js';

const $ = (id) => document.getElementById(id);

// Sistema de diálogos: texto progresivo, avance con tecla/botón/toque y opciones de respuesta
class Dialog {
  _open() {
    const d = $('dialog'); if (d.classList.contains('hidden')) { d.classList.remove('hidden'); ui.hold(); this.isOpen = true; }
  }
  close() {
    const d = $('dialog'); if (!d.classList.contains('hidden')) { d.classList.add('hidden'); ui.release(); this.isOpen = false; }
  }

  _line(line) {
    const name = $('dlg-name'), text = $('dlg-text'), face = $('dlg-face');
    name.textContent = line.who || '';
    const ok = drawFace(face, line.who, line.expr || 'neutral'); face.classList.toggle('nofa', !ok);
    $('dlg-choices').innerHTML = ''; text.textContent = ''; $('dlg-next').style.visibility = 'hidden';
  }

  // Muestra una o varias líneas en secuencia
  async say(lines) {
    if (!Array.isArray(lines)) lines = [lines];
    this._open();
    for (const line of lines) {
      this._line(line);
      await new Promise((resolve) => {
        const full = line.text; let i = 0; let typing = true;
        const textEl = $('dlg-text');
        const tick = setInterval(() => {
          i = Math.min(full.length, i + 1); textEl.textContent = full.slice(0, i);
          if (i % 3 === 0 && /\S/.test(full[i - 1] || '')) audio.sfx('talk');
          if (i >= full.length) finish();
        }, 22);
        const finish = () => { typing = false; clearInterval(tick); textEl.textContent = full; $('dlg-next').style.visibility = 'visible'; };
        const advance = () => {
          if (typing) { finish(); return; }
          off(); $('dialog').removeEventListener('pointerdown', onPtr); resolve();
        };
        const onPtr = () => advance();
        const off = input.onAction(advance);
        setTimeout(() => $('dialog').addEventListener('pointerdown', onPtr), 150);
      });
    }
    this.close();
  }

  // Muestra una pregunta y devuelve el índice de la opción elegida
  async choose(line, options, disabled = new Set()) {
    this._open(); this._line(line);
    $('dlg-text').textContent = line.text;
    const box = $('dlg-choices'); box.innerHTML = '';
    let focus = options.findIndex((_, i) => !disabled.has(i)); if (focus < 0) focus = 0;
    const btns = options.map((o, i) => {
      const b = document.createElement('button'); b.className = 'choice'; b.textContent = `${i + 1}. ${o}`; b.disabled = disabled.has(i); box.appendChild(b); return b;
    });
    const setFocus = (f) => { focus = f; btns.forEach((b, i) => b.classList.toggle('focus', i === focus)); };
    setFocus(focus);
    return new Promise((resolve) => {
      const pick = (i) => { if (btns[i].disabled) return; offA(); offK(); audio.sfx('confirm'); box.innerHTML = ''; resolve(i); };
      btns.forEach((b, i) => { b.addEventListener('click', () => pick(i)); });
      // Ignora pulsaciones de la acción justo al aparecer las opciones (evita elegir sin querer al pasar el texto anterior)
      const t0 = performance.now();
      const offA = input.onAction(() => { if (performance.now() - t0 > 450) pick(focus); });
      const offK = input.onKey((e) => {
        if (e.key === 'ArrowDown' || e.key === 's') { let n = focus; do { n = (n + 1) % btns.length; } while (btns[n].disabled && n !== focus); setFocus(n); audio.sfx('select'); }
        else if (e.key === 'ArrowUp' || e.key === 'w') { let n = focus; do { n = (n - 1 + btns.length) % btns.length; } while (btns[n].disabled && n !== focus); setFocus(n); audio.sfx('select'); }
        else if (/^[1-9]$/.test(e.key) && btns[+e.key - 1]) pick(+e.key - 1);
      });
    });
  }
}
export const dialog = new Dialog();
