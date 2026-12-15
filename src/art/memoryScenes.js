import { R, disc, ell, rng } from './draw.js';
import { USE_CUSTOM_PLUSH, CUSTOM_PLUSH_PATH } from '../config/game.js';

// Escenas animadas de 160x100 para cada recuerdo. Cada una es una función (g, t) con t en segundos.

const SKIN = { juan: '#c98e60', mari: '#d19c70', other: '#e3b48f' };
const HAIR = { juan: '#2a1c1a', mari: '#2a1a17', other: '#8a5a2a' };
const SHIRT = { juan: '#d63a4a', mari: '#2f9a78', other: '#4a7ad6' };

// Muñequito de 8x16 (x = centro, y = pies)
function chibi(g, x, y, who, o = {}) {
  const b = o.bob || 0; const dir = o.dir || 1; const face = o.face || 'smile';
  R(g, 'rgba(0,0,0,.25)', x - 4, y, 8, 1);
  R(g, '#2d3d6e', x - 3, y - 4 + (o.sit ? -1 : 0), 2, 4); R(g, '#2d3d6e', x + 1, y - 4 + (o.sit ? -1 : 0), 2, 4);
  R(g, '#2b211c', x - 3, y - 1, 2, 1); R(g, '#2b211c', x + 1, y - 1, 2, 1);
  R(g, SHIRT[who], x - 3, y - 10 + b, 6, 6);
  if (who === 'mari') { R(g, SHIRT[who], x - 4, y - 6 + b, 8, 2); }
  const arm = o.armUp ? -3 : 0;
  R(g, SHIRT[who], x - 4, y - 10 + b + (o.armUp ? -2 : 0), 1, 5 + arm * 0); R(g, SHIRT[who], x + 3, y - 10 + b + (o.armUp ? -2 : 0), 1, 5);
  R(g, SKIN[who], x - 4, y - 5 + b + (o.armUp ? -3 : 0), 1, 1); R(g, SKIN[who], x + 3, y - 5 + b + (o.armUp ? -3 : 0), 1, 1);
  R(g, SKIN[who], x - 3, y - 16 + b, 6, 6);
  R(g, HAIR[who], x - 3, y - 17 + b, 6, 2); R(g, HAIR[who], x - 4, y - 16 + b, 1, 3); R(g, HAIR[who], x + 3, y - 16 + b, 1, 3);
  if (who === 'mari') { R(g, HAIR[who], x - 4, y - 14 + b, 1, 8); R(g, HAIR[who], x + 3, y - 14 + b, 1, 8); R(g, HAIR[who], x - 5, y - 12 + b, 1, 4); R(g, HAIR[who], x + 4, y - 12 + b, 1, 4); }
  if (who === 'juan') { R(g, HAIR[who], x - 3, y - 12 + b, 6, 2); R(g, '#f8f0e0', x - 1, y - 12 + b, 2, 1); }
  if (who === 'other') R(g, HAIR[who], x - 3, y - 17 + b, 6, 3);
  R(g, '#1a1a2e', x - 2 + (dir > 0 ? 0 : 0), y - 14 + b, 1, 1); R(g, '#1a1a2e', x + 1, y - 14 + b, 1, 1);
  if (who === 'mari') { if (face === 'smile') { R(g, '#9a4a4a', x - 1, y - 11 + b, 2, 1); } }
  if (face === 'sad') { R(g, '#6ab0ff', x - 2, y - 12 + b, 1, 2); }
}
const bob = (t, s = 6, a = 1) => (Math.sin(t * s) > 0 ? -a : 0);
const frame = (g, c) => { R(g, c, 0, 0, 160, 1); R(g, c, 0, 99, 160, 1); };

function hearts(g, t, n, cx, cy, spread, seed = 1) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.45 + r()) % 1; const x = cx + (r() - 0.5) * spread + Math.sin(t * 2 + i) * 3; const y = cy - ph * 55;
    g.globalAlpha = 1 - ph; R(g, '#ff6b8b', x - 1, y, 3, 2); R(g, '#ff6b8b', x, y + 2, 1, 1); R(g, '#ff6b8b', x - 2, y - 1, 2, 2); R(g, '#ff6b8b', x + 1, y - 1, 2, 2); g.globalAlpha = 1;
  }
}

// Letra pixelada de 3x5 para los globos de texto (nítida a cualquier tamaño)
// Se construyen a partir de filas legibles para evitar errores
const ROWS = {
  A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'], D: ['##.', '#.#', '#.#', '#.#', '##.'],
  E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], G: ['.##', '#..', '#.#', '#.#', '.##'], H: ['#.#', '#.#', '###', '#.#', '#.#'],
  I: ['###', '.#.', '.#.', '.#.', '###'], J: ['..#', '..#', '..#', '#.#', '.#.'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'],
  M: ['#.#', '###', '###', '#.#', '#.#'], N: ['##.', '#.#', '#.#', '#.#', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'], P: ['##.', '#.#', '##.', '#..', '#..'],
  Q: ['.#.', '#.#', '#.#', '##.', '.##'], R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'],
  0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'],
  4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'],
  8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'],
  '?': ['##.', '..#', '.#.', '...', '.#.'], '!': ['.#.', '.#.', '.#.', '...', '.#.'], '¿': ['.#.', '...', '.#.', '#..', '.##'],
  ':': ['...', '.#.', '...', '.#.', '...'], '.': ['...', '...', '...', '...', '.#.'], '/': ['..#', '..#', '.#.', '#..', '#..'], ' ': ['...', '...', '...', '...', '...'],
};
function pixText(g, txt, x, y, col) {
  let cx = x;
  for (const ch of txt.toUpperCase()) {
    const rows = ROWS[ch] || ROWS[' '];
    rows.forEach((row, ry) => { for (let rx = 0; rx < 3; rx++) if (row[rx] === '#') R(g, col, cx + rx, y + ry, 1, 1); });
    cx += 4;
  }
}
const textW = (txt) => txt.length * 4 - 1;

function bubble(g, x, y, _w, _h, txt, col = '#fff6e6') {
  const w = textW(txt) + 6;
  R(g, '#1a1440', x - 1, y - 1, w + 2, 11); R(g, col, x, y, w, 9);
  pixText(g, txt, x + 3, y + 2, '#1a1440');
}

export const SCENES = {
  // 1. La fiesta: Mariana se sienta al lado de Juan mientras otro cuenta una historia
  fiesta(g, t) {
    R(g, '#2a1f4d', 0, 0, 160, 100); R(g, '#4a3068', 0, 70, 160, 30);
    for (let i = 0; i < 16; i++) { const on = Math.floor(t * 2 + i) % 3; R(g, ['#ff6b8b', '#ffe27a', '#6bd6ff'][on], 4 + i * 10, 6 + Math.sin(i) * 2, 3, 3); }
    R(g, '#5a5a8a', 0, 9, 160, 1);
    R(g, '#6a3a5a', 60, 62, 90, 14); R(g, '#8a4a74', 60, 58, 90, 6); R(g, '#8a4a74', 56, 54, 6, 22);
    const mx = Math.max(110, 150 - t * 20);
    chibi(g, 24, 86, 'other', { bob: bob(t, 9), armUp: Math.sin(t * 5) > 0.2 });
    bubble(g, 32, 48, 0, 0, '!?!');
    chibi(g, 90, 80, 'juan', { bob: bob(t, 10), sit: true });
    chibi(g, mx, 80, 'mari', { bob: t > 2 ? bob(t + 1, 10) : 0, sit: t > 2 });
    if (t > 2.5) { bubble(g, 86, 30, 0, 0, 'JA JA'); bubble(g, 112, 40, 0, 0, 'JA JA'); }
  },
  // 2. La primera cita: dentro del carro
  cita(g, t) {
    R(g, '#0a0a2a', 0, 0, 160, 100);
    for (let i = 0; i < 12; i++) { const x = (i * 23 + t * 40) % 180 - 10; R(g, i % 2 ? '#ffe27a' : '#ff6b8b', x, 24 + (i % 4) * 5, 6, 2); R(g, '#ffffff22', x - 4, 25 + (i % 4) * 5, 14, 1); }
    R(g, '#3a3a5a', 0, 58, 160, 8);
    for (let i = 0; i < 8; i++) R(g, '#ffe27a', (i * 24 + t * 60) % 180 - 10, 62, 10, 1);
    R(g, '#1a1a2e', 0, 70, 160, 30); R(g, '#2a2a44', 0, 66, 160, 6);
    R(g, '#2a2a44', 6, 50, 4, 20); R(g, '#2a2a44', 150, 50, 4, 20);
    disc(g, '#1a1a2e', 46, 90, 18); disc(g, '#2a2a44', 46, 90, 14);
    chibi(g, 40, 90, 'juan', { sit: true });
    chibi(g, 118, 90, 'mari', { sit: true });
    bubble(g, 100, 38, 0, 0, '¿...?');
    if (Math.sin(t * 3) > 0) R(g, '#6ab0ff', 44, 78, 2, 3);
    R(g, '#ffffff11', 0, 20, 160, 40);
  },
  // 3. La primera llamada larga: dos teléfonos, historia de un matrimonio falso
  llamada(g, t) {
    R(g, '#1a1650', 0, 0, 160, 100); R(g, '#2a2470', 0, 70, 160, 30);
    disc(g, '#fffbe0', 140, 16, 7);
    chibi(g, 30, 84, 'juan', { bob: bob(t, 8) }); R(g, '#222', 36, 70, 2, 4); R(g, '#6bd6ff', 36, 70, 2, 1);
    chibi(g, 130, 84, 'mari', { bob: bob(t + 1, 8) }); R(g, '#222', 122, 70, 2, 4); R(g, '#6bd6ff', 122, 70, 2, 1);
    for (let i = 0; i < 6; i++) { const p = (t * 0.5 + i / 6) % 1; R(g, '#6bd6ff', 40 + p * 80, 72 + Math.sin(p * 12 + t * 4) * 3, 3, 2); }
    // pensamiento: matrimonio falso
    R(g, '#fff6e6', 14, 20, 46, 26); R(g, '#1a1440', 14, 20, 46, 1); R(g, '#1a1440', 14, 45, 46, 1);
    R(g, '#fff6e6', 22, 48, 3, 3); R(g, '#fff6e6', 18, 52, 2, 2);
    R(g, '#d7b27a', 26, 24, 2, 18); R(g, '#d7b27a', 42, 24, 2, 18); R(g, '#d7b27a', 26, 24, 18, 2);
    R(g, '#ff6b8b', 32, 28, 6, 4); R(g, '#ffe27a', 33, 36, 4, 4);
    bubble(g, 64, 24, 0, 0, '¿FALSO?', '#ffe9a0');
    const s = Math.floor(t * 3) % 60, m = Math.floor(t * 3 / 60) + 1;
    pixText(g, `0${m}:${String(s).padStart(2, '0')}`, 70, 5, '#fff6e6');
    R(g, '#ffffff', 0, 0, 1, 1);
  },
  // 4. San Valentín: osito de peluche y peluche de Hollow Knight (se muestra una versión genérica)
  sanvalentin(g, t) {
    R(g, '#4a1f4a', 0, 0, 160, 100); R(g, '#6a2a5a', 0, 74, 160, 26);
    hearts(g, t, 10, 80, 90, 150, 3);
    const swap = Math.min(1, Math.max(0, (t - 1) / 2));
    chibi(g, 30 + swap * 4, 88, 'juan', { bob: bob(t, 6) }); chibi(g, 130 - swap * 4, 88, 'mari', { bob: bob(t + 1, 6) });
    // osito (de Juan a Mariana)
    const bx = 44 + swap * 66, by = 64 - Math.sin(swap * Math.PI) * 6;
    disc(g, '#a8693a', bx, by, 5); disc(g, '#a8693a', bx - 4, by - 5, 2); disc(g, '#a8693a', bx + 4, by - 5, 2); disc(g, '#c98f5a', bx, by + 1, 3);
    R(g, '#1a1a2e', bx - 2, by - 2, 1, 1); R(g, '#1a1a2e', bx + 1, by - 2, 1, 1); R(g, '#d63a4a', bx - 3, by + 4, 6, 2);
    // peluche de Mariana a Juan: por defecto un peluche genérico (no es el personaje original); si activas USE_CUSTOM_PLUSH se usa tu propio PNG
    const px = 116 - swap * 66, py = 64 - Math.sin(swap * Math.PI) * 6;
    if (customPlush && customPlush.complete && customPlush.naturalWidth) {
      g.drawImage(customPlush, Math.round(px - 9), Math.round(py - 12), 18, 18);
    } else {
      // peluche genérico: bolita gris azulada con orejas redondas, ojitos y bufanda
      disc(g, '#8aa0b8', px, py, 5); disc(g, '#8aa0b8', px - 4, py - 5, 2); disc(g, '#8aa0b8', px + 4, py - 5, 2);
      disc(g, '#b9c8d8', px, py + 1, 3); R(g, '#1a1a2e', px - 2, py - 2, 1, 1); R(g, '#1a1a2e', px + 1, py - 2, 1, 1); R(g, '#e0566a', px - 3, py + 4, 6, 2);
    }
  },
  // 5. El noviazgo: puesta de sol, Juan le pide a Mariana que sea su novia
  noviazgo(g, t) {
    for (let y = 0; y < 70; y++) { const k = y / 70; R(g, `rgb(${Math.round(255 - 40 * k)},${Math.round(120 + 40 * k)},${Math.round(130 + 60 * k)})`, 0, y, 160, 1); }
    disc(g, '#ffe9a0', 80, 52, 16); disc(g, '#fff6c0', 80, 52, 12);
    R(g, '#3a2a6a', 0, 66, 160, 34); for (let x = 0; x < 160; x++) R(g, '#4a3a7a', x, 62 + Math.sin(x / 18) * 3, 1, 8);
    const r = rng(5);
    for (let i = 0; i < 18; i++) { const x = r() * 160, y = 70 + r() * 28; R(g, Math.sin(t * 3 + i) > 0 ? '#ffe27a' : '#ffffff55', x, y, 1, 1); }
    const walk = Math.min(1, t / 2.5);
    chibi(g, 44 + walk * 20, 86, 'juan', { bob: walk < 1 ? bob(t, 12) : 0 });
    const yes = t > 4.5;
    chibi(g, 108, 86, 'mari', { bob: yes ? bob(t, 14, 2) : 0, armUp: yes });
    if (t > 2.6 && t < 4.6) bubble(g, 58, 36, 0, 0, '¿NOVIA?', '#ffd0e0');
    if (t > 2.6 && t < 4.6) { R(g, '#ff6b8b', 66, 51, 3, 2); }
    if (yes) { hearts(g, t, 16, 86, 80, 70, 8); for (let i = 0; i < 10; i++) { const a = t * 2 + i; R(g, '#fff6c0', 86 + Math.cos(a) * (10 + i * 3), 50 + Math.sin(a) * (6 + i * 2), 1, 1); } bubble(g, 104, 40, 0, 0, 'SI!', '#ffd0e0'); }
    frame(g, '#ffd0e0');
  },
  // 6. Honduras: diez días separados
  honduras(g, t) {
    R(g, '#1a8a8a', 0, 0, 80, 100); R(g, '#0a0a2a', 80, 0, 80, 100);
    R(g, '#f2d79a', 0, 76, 80, 24); R(g, '#3a2a5a', 80, 76, 80, 24);
    disc(g, '#ffe27a', 20, 18, 9);
    R(g, '#6a4a2a', 52, 40, 3, 36); for (let i = 0; i < 5; i++) R(g, '#2e9e4f', 40 + i * 5, 36 + Math.abs(i - 2) * 2, 10, 3);
    disc(g, '#fffbe0', 138, 16, 7); disc(g, '#0a0a2a', 141, 13, 6);
    const r = rng(2); for (let i = 0; i < 20; i++) R(g, '#fff6e6', 84 + r() * 70, r() * 60, 1, 1);
    chibi(g, 30, 90, 'juan', { face: 'sad' }); chibi(g, 130, 90, 'mari', { face: 'sad' });
    R(g, '#ff6b8b55', 79, 0, 2, 100);
    for (let y = 0; y < 100; y += 6) R(g, '#fff6e6', 79, y + (t * 14) % 6, 2, 3);
    const day = Math.min(10, 1 + Math.floor(t * 1.4));
    bubble(g, 58, 4, 0, 0, `DIA ${day}/10`, '#fff6e6');
    const px = (t * 25) % 180 - 10; R(g, '#e8e8f8', px, 34, 8, 2); R(g, '#e8e8f8', px + 2, 32, 3, 6); R(g, '#e8e8f8', px - 2, 33, 2, 4);
    if (Math.floor(t * 2) % 2) { R(g, '#6bd6ff', 20, 62, 2, 3); R(g, '#6bd6ff', 138, 62, 2, 3); }
    R(g, '#222', 36, 76, 2, 4); R(g, '#6bd6ff', 36, 76, 2, 1); R(g, '#222', 122, 76, 2, 4); R(g, '#6bd6ff', 122, 76, 2, 1);
  },
  // 7. Punta Cana: viaje juntos
  puntacana(g, t) {
    for (let y = 0; y < 50; y++) R(g, `rgb(${90 + y},${190 + Math.floor(y / 2)},255)`, 0, y, 160, 1);
    disc(g, '#fff6a0', 128, 16, 9);
    for (let y = 44; y < 70; y++) { R(g, y % 2 ? '#2ab8d8' : '#3acae8', 0, y, 160, 1); }
    for (let x = 0; x < 160; x += 6) R(g, '#ffffff', x + ((t * 20 + (x % 12)) % 8), 66 + Math.sin(x + t * 3) * 2, 4, 1);
    for (let i = 0; i < 12; i++) R(g, '#ffffff', 10 + i * 13 + Math.sin(t * 2 + i) * 2, 46 + (i % 3) * 5, 2, 1);
    R(g, '#f2d79a', 0, 70, 160, 30); R(g, '#e3c288', 0, 72, 160, 1);
    R(g, '#6a4a2a', 124, 44, 3, 40 + 0); R(g, '#6a4a2a', 125, 44, 2, 30);
    const sw = Math.sin(t * 1.5) * 1.5; for (let i = 0; i < 6; i++) R(g, '#2e9e4f', 116 + i * 4 + sw * (i % 3) * 0.5, 38 + Math.abs(i - 2.5) * 2, 9, 3);
    R(g, '#6a4a2a', 20, 52, 3, 30); for (let i = 0; i < 6; i++) R(g, '#2e9e4f', 12 + i * 4 - sw * (i % 3) * 0.5, 46 + Math.abs(i - 2.5) * 2, 9, 3);
    const x0 = 40 + (t * 8) % 60;
    chibi(g, x0, 90, 'juan', { bob: bob(t, 10) }); chibi(g, x0 + 14, 90, 'mari', { bob: bob(t + 0.5, 10) });
    R(g, '#c8a868', x0 - 12, 91, 2, 1); R(g, '#c8a868', x0 - 20, 93, 2, 1);
    for (let i = 0; i < 6; i++) { const a = t * 3 + i * 2; R(g, '#ffffff', 10 + ((i * 30 + a * 10) % 140), 48 + (i % 3) * 6, 1, 1); }
  },
  // 8. Amor y Amistad: flores
  amoramistad(g, t) {
    for (let y = 0; y < 100; y++) R(g, `rgb(${255},${Math.round(210 + y * 0.2)},${Math.round(215 - y * 0.4)})`, 0, y, 160, 1);
    R(g, '#b8e0a0', 0, 72, 160, 28);
    const r = rng(9); for (let i = 0; i < 20; i++) { R(g, '#9ad08a', r() * 160, 74 + r() * 24, 1, 2); }
    const walk = Math.min(1, t / 2);
    chibi(g, 40 + walk * 34, 88, 'juan', { bob: walk < 1 ? bob(t, 12) : 0 });
    chibi(g, 106, 88, 'mari', { bob: t > 2.5 ? bob(t, 9) : 0, armUp: t > 3 });
    const fx = 50 + walk * 34 + (t > 2.2 ? Math.min(1, (t - 2.2) / 1) * 30 : 0), fy = 72;
    const cols = ['#ff4d6d', '#ffd23f', '#ff9bd2', '#fff', '#b58cff'];
    R(g, '#2e9e4f', fx, fy + 2, 1, 6);
    for (let i = 0; i < 5; i++) { disc(g, cols[i], fx - 4 + i * 2 + (i % 2), fy - (i % 2) * 2, 2); R(g, '#ffe27a', fx - 4 + i * 2 + (i % 2), fy - (i % 2) * 2, 1, 1); }
    for (let i = 0; i < 14; i++) { const ph = (t * 0.3 + i / 14) % 1; R(g, cols[i % 5], (i * 37) % 160 + Math.sin(t + i) * 4, ph * 90, 2, 2); }
    if (t > 3.2) hearts(g, t, 8, 106, 70, 30, 4);
  },
  // 9. El presente: Juan programando este mismo videojuego
  presente(g, t) {
    const zoom = 1 + Math.min(0.18, t * 0.02);
    g.save(); g.translate(80, 56); g.scale(zoom, zoom); g.translate(-80, -56);
    R(g, '#14103a', -20, -20, 200, 140);
    R(g, '#0d1030', 6, 6, 40, 40); R(g, '#fffbe0', 36, 12, 5, 5); R(g, '#0d1030', 38, 12, 3, 4);
    const r = rng(11); for (let i = 0; i < 7; i++) R(g, '#fff6e6', 8 + r() * 34, 8 + r() * 36, 1, 1);
    R(g, '#4a3326', 0, 70, 160, 40); R(g, '#6a4a36', 0, 66, 160, 6);
    // monitor
    R(g, '#2b2b44', 52, 26, 60, 40); R(g, '#0a0a22', 55, 29, 54, 33); R(g, '#2b2b44', 78, 66, 6, 5); R(g, '#2b2b44', 70, 70, 22, 2);
    // pantalla: mini juego
    R(g, '#2a1a5a', 55, 29, 54, 18); R(g, '#e3ecff', 55, 47, 54, 15);
    for (let i = 0; i < 8; i++) R(g, '#fff', 58 + ((i * 17 + t * 6) % 50), 30 + ((i * 7 + t * 10) % 16), 1, 1);
    chibi(g, 70 + Math.sin(t) * 2, 59, 'juan'); chibi(g, 92, 59, 'mari', { bob: bob(t, 5) });
    if (t > 4) hearts(g, t - 4, 8, 82, 36, 40, 6);
    // teclado y taza
    R(g, '#3a3a5a', 60, 66, 40, 3); R(g, '#e8e0d0', 118, 58, 7, 8); R(g, '#e8e0d0', 125, 60, 2, 4);
    for (let i = 0; i < 3; i++) R(g, '#ffffff66', 120 + Math.sin(t * 2 + i) * 1.5, 52 - i * 3 - ((t * 6) % 3), 1, 2);
    // lámpara
    R(g, '#2b2b44', 138, 40, 2, 28); for (let i = 0; i < 6; i++) R(g, '#ffd86b', 130 + i, 36 + i, 18 - i * 2, 1);
    R(g, '#ffe27a22', 120, 40, 40, 40);
    // Juan sentado de espaldas
    chibi(g, 82, 88, 'juan', { sit: true, bob: bob(t, 14, 1) });
    R(g, '#2b2b44', 70, 80, 24, 3); R(g, '#2b2b44', 80, 83, 4, 8);
    g.restore();
    // texto de código
    for (let i = 0; i < 5; i++) { const w = 6 + ((i * 13 + Math.floor(t * 2)) % 20); R(g, ['#6bd6ff', '#ff9bd2', '#ffe27a', '#9dff6b', '#b58cff'][i], 8, 10 + i * 5, w, 2); }
  },
};

let customPlush = null;
export function initCustomPlush() {
  if (!USE_CUSTOM_PLUSH || customPlush) return;
  customPlush = new Image();
  customPlush.src = CUSTOM_PLUSH_PATH;
}
