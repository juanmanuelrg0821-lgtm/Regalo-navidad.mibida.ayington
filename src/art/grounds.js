import { canvas, R, ell, disc, rng } from './draw.js';

export const WW = 480;
export const WH = 320;

function sky(g, w, h, c1, c2, stars = 40, seed = 1) {
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
    const mix = (s) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    R(g, `rgb(${mix(16)},${mix(8)},${mix(0)})`, 0, y, w, 1);
  }
  const r = rng(seed);
  for (let i = 0; i < stars; i++) R(g, r() > 0.5 ? '#fff6e6' : '#ffe9a0', r() * w, r() * h * 0.8, 1, 1);
}

function speckle(g, w, y0, h, cols, n, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) R(g, cols[Math.floor(r() * cols.length)], r() * w, y0 + r() * h, 1 + Math.floor(r() * 3), 1);
}

export function buildGrounds(scene) {
  const make = (key, fn) => {
    if (scene.textures.exists(key)) return;
    const [c, g] = canvas(WW, WH);
    fn(g);
    scene.textures.addCanvas(key, c);
  };

  // ------------------- INTRO: plaza nevada -------------------
  make('g-intro', (g) => {
    sky(g, WW, 90, '#14123e', '#6a3a8a', 60, 11);
    // montañas
    for (let x = 0; x < WW; x++) { const h = 22 + Math.sin(x / 30) * 10 + Math.sin(x / 11) * 4; R(g, '#3a2a6a', x, 90 - h, 1, h); if (h > 30) R(g, '#c9c8f0', x, 90 - h, 1, 3); }
    R(g, '#e3ecff', 0, 78, WW, WH - 78);
    speckle(g, WW, 80, WH - 80, ['#d2dff8', '#f4f9ff', '#c4d4f2'], 500, 5);
    speckle(g, WW, 80, WH - 80, ['#ffffff'], 80, 6);
    // camino empedrado
    const r = rng(9);
    for (let x = 0; x < WW; x += 2) { const yc = 215 + Math.sin(x / 50) * 8; for (let y = -16; y < 16; y += 4) { if ((x + y) % 6 < 3) R(g, r() > 0.5 ? '#b9a98a' : '#a89878', x, yc + y, 6, 3); } }
    for (let i = 0; i < 25; i++) R(g, '#7a6a52', 20 + r() * 440, 200 + r() * 30, 2, 1);
  });

  // ------------------- ZAPATOS: plaza de adoquines -------------------
  make('g-zapatos', (g) => {
    sky(g, WW, 70, '#2a2a7a', '#f2a07a', 20, 21);
    for (let x = 0; x < WW; x++) { const h = 14 + Math.sin(x / 25) * 6; R(g, '#5a4a8a', x, 70 - h, 1, h); }
    R(g, '#b8e0a0', 0, 62, WW, WH - 62); // césped
    speckle(g, WW, 62, WH - 62, ['#9ad08a', '#c8ecb0', '#8ac47a'], 400, 3);
    // plaza de adoquines
    const r = rng(4);
    for (let y = 100; y < 300; y += 5) for (let x = 20 + ((y / 5) % 2) * 5; x < 460; x += 10) {
      const d = Math.hypot((x - 240) / 220, (y - 200) / 100);
      if (d < 1) R(g, ['#d9c7a8', '#cdb892', '#e3d3b4'][Math.floor(r() * 3)], x, y, 9, 4);
    }
    for (let i = 0; i < 12; i++) { const x = r() * WW, y = 70 + r() * 240; R(g, '#ff9bd2', x, y, 2, 2); R(g, '#ffe27a', x + 1, y + 1, 1, 1); }
  });

  // ------------------- RELOJ: parque de noche -------------------
  make('g-reloj', (g) => {
    sky(g, WW, 100, '#0a0a2a', '#2a2a6a', 70, 31);
    // luna
    disc(g, '#fffbe0', 410, 28, 12); disc(g, '#e8e0b8', 405, 24, 3);
    // ciudad al fondo
    const r = rng(8);
    for (let x = 0; x < WW; x += 0) {
      const w = 14 + Math.floor(r() * 22), h = 20 + Math.floor(r() * 40);
      R(g, '#15153a', x, 96 - h, w, h);
      for (let wy = 96 - h + 4; wy < 92; wy += 6) for (let wx = x + 3; wx < x + w - 3; wx += 5) if (r() > 0.45) R(g, '#ffd86b', wx, wy, 2, 3);
      x += w + 1;
    }
    R(g, '#1c4a3c', 0, 96, WW, WH - 96);
    speckle(g, WW, 96, WH - 96, ['#235a48', '#173c30', '#2a6a54'], 500, 2);
    // camino
    for (let x = 0; x < WW; x += 4) { const yc = 210 + Math.sin(x / 55) * 10; for (let y = -12; y < 12; y += 4) R(g, (x + y) % 8 < 4 ? '#4a5a78' : '#56668a', x, yc + y, 5, 3); }
    // lago
    ell(g, '#10305a', 105, 255, 88, 42); ell(g, '#1a4a82', 105, 253, 82, 37); ell(g, '#2a62a8', 105, 251, 70, 29);
    for (let i = 0; i < 24; i++) R(g, '#9ac8ff', 50 + r() * 110, 238 + r() * 30, 3 + r() * 5, 1);
    R(g, '#fffbe0', 120, 240, 2, 14); R(g, '#fffbe0', 118, 244, 6, 1);
    ell(g, '#b8a878', 105, 255, 92, 46); ell(g, '#10305a', 105, 255, 88, 42); ell(g, '#1a4a82', 105, 253, 82, 37); ell(g, '#2a62a8', 105, 251, 70, 29);
    for (let i = 0; i < 24; i++) R(g, '#9ac8ff', 50 + r() * 110, 238 + r() * 30, 3 + r() * 5, 1);
    R(g, '#fffbe0', 120, 240, 2, 14); R(g, '#fffbe0', 118, 244, 6, 1);
    for (let i = 0; i < 16; i++) R(g, ['#ff9bd2', '#ffe27a', '#fff'][i % 3], r() * WW, 110 + r() * 200, 2, 2);
  });

  // ------------------- LIBRO: biblioteca -------------------
  make('g-libro', (g) => {
    // pared
    R(g, '#6a3a5a', 0, 0, WW, 96);
    for (let x = 0; x < WW; x += 12) R(g, '#7a4a6a', x, 0, 6, 74);
    R(g, '#4a2a3a', 0, 74, WW, 22); for (let x = 0; x < WW; x += 24) R(g, '#5a3548', x + 2, 77, 20, 16);
    R(g, '#d7b27a', 0, 72, WW, 3);
    // suelo de madera
    R(g, '#a56b3a', 0, 96, WW, WH - 96);
    const r = rng(12);
    for (let y = 96; y < WH; y += 10) { R(g, '#8a5428', 0, y, WW, 1); for (let x = ((y / 10) % 3) * 30; x < WW; x += 90) R(g, '#8a5428', x, y, 1, 10); }
    for (let i = 0; i < 260; i++) R(g, r() > 0.5 ? '#b57b44' : '#96602f', r() * WW, 96 + r() * (WH - 96), 3 + r() * 6, 1);
  });

  // ------------------- EPÍLOGO: oscuro y luego iluminado -------------------
  make('g-epi-dark', (g) => {
    R(g, '#05061a', 0, 0, WW, WH);
    const r = rng(40);
    for (let i = 0; i < 400; i++) R(g, '#0b0d2c', r() * WW, 90 + r() * 230, 3 + r() * 6, 1);
    R(g, '#080a22', 0, 85, WW, 2);
  });
  make('g-epi-lit', (g) => {
    sky(g, WW, 100, '#0c0a3a', '#7a3a9a', 110, 41);
    for (let x = 0; x < WW; x++) { const h = 18 + Math.sin(x / 28) * 9 + Math.sin(x / 9) * 3; R(g, '#3a2a7a', x, 98 - h, 1, h); if (h > 26) R(g, '#d0d0ff', x, 98 - h, 1, 3); }
    R(g, '#e6efff', 0, 90, WW, WH - 90);
    const r = rng(42);
    speckle(g, WW, 90, WH - 90, ['#d2dff8', '#f4f9ff', '#c4d4f2'], 520, 5);
    for (let x = 0; x < WW; x += 4) { const yc = 240 + Math.sin(x / 50) * 8; for (let y = -12; y < 12; y += 4) if ((x + y) % 8 < 4) R(g, '#cdb892', x, yc + y, 5, 3); }
    for (let i = 0; i < 60; i++) R(g, ['#ff9bd2', '#ffe27a', '#9ae0ff'][i % 3], r() * WW, 100 + r() * 210, 2, 2);
  });
}
