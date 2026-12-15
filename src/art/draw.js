// Utilidades mínimas para dibujar pixel art por código
export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  return [c, g];
}
export const R = (g, c, x, y, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export function disc(g, c, cx, cy, r) {
  for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y) + 0.5); R(g, c, cx - w, cy + y, w * 2 + 1, 1); }
}
export function ell(g, c, cx, cy, rx, ry) {
  for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + 0.0001)))); R(g, c, cx - w, cy + y, w * 2 + 1, 1); }
}
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function addTex(scene, key, w, h, fn) {
  if (scene.textures.exists(key)) return;
  const [c, g] = canvas(w, h);
  fn(g, w, h);
  scene.textures.addCanvas(key, c);
}
