import { canvas, R } from './draw.js';

// Apariencia de cada personaje. 'top' = qué tan abajo empieza la cabeza (más alto = más bajito).
export const LOOKS = {
  juan: {
    skin: '#c98e60', hair: '#2a1c1a', style: 'wavy', beard: '#2a1c1a', shirt: '#d63a4a', shirt2: '#f2e6d0',
    pants: '#2d3d6e', shoe: '#3b2b25', top: 0, torso: 7, slim: true,
  },
  mariana: {
    skin: '#d19c70', hair: '#2a1a17', style: 'curly', beard: null, shirt: '#2f9a78', shirt2: '#f5d04a',
    pants: '#4a3b7a', shoe: '#6b3b3b', top: 2, torso: 6, slim: false,
  },
  duende: {
    skin: '#e3b48f', hair: '#7a3b1d', style: 'hat', hat: '#2e9e4f', hat2: '#d63a4a', shirt: '#2e9e4f', shirt2: '#f5d04a',
    pants: '#d63a4a', shoe: '#f5d04a', top: 6, torso: 4, slim: false,
  },
  zapatero: {
    skin: '#d9a67c', hair: '#4a3020', style: 'short', beard: '#4a3020', mustacheOnly: true, shirt: '#c9a46a', shirt2: '#7a4b2a',
    pants: '#554433', shoe: '#2b211c', top: 2, torso: 6, slim: false,
  },
  relojero: {
    skin: '#e0bd9a', hair: '#c9c9d4', style: 'short', beard: '#c9c9d4', glasses: true, shirt: '#5b4a8a', shirt2: '#2b2b44',
    pants: '#2b2b44', shoe: '#222222', top: 3, torso: 6, slim: false,
  },
};

const DIRS = ['down', 'up', 'left', 'right'];

function person(g, ox, oy, L, dir, f) {
  const t = L.top;
  const X = (x, y, w, h, c) => R(g, c, ox + x, oy + y, w, h);
  const tb = t + 10; // inicio del torso
  const tl = L.torso;
  const ly = tb + tl; // inicio de las piernas
  const liftL = f === 1 ? 1 : 0;
  const liftR = f === 3 ? 1 : 0;
  const swing = f === 1 ? 1 : f === 3 ? -1 : 0;
  X(3, 22, 10, 2, 'rgba(0,0,0,0.28)');

  if (dir === 'down' || dir === 'up') {
    const back = dir === 'up';
    // pelo largo/rizado por detrás
    if (L.style === 'curly') {
      X(3, t + 2, 10, 12, L.hair);
      X(2, t + 4, 1, 5, L.hair); X(13, t + 4, 1, 5, L.hair);
      X(2, t + 10, 2, 5, L.hair); X(12, t + 10, 2, 5, L.hair);
      X(3, t + 14, 3, 2, L.hair); X(10, t + 14, 3, 2, L.hair);
    }
    // piernas
    const legH = Math.max(1, 21 - ly);
    X(5, ly, 2, legH - liftL, L.pants); X(9, ly, 2, legH - liftR, L.pants);
    X(5, 21 - liftL, 3, 2, L.shoe); X(8, 21 - liftR, 3, 2, L.shoe);
    // torso
    const tw = L.slim ? 6 : 8; const tx = (16 - tw) / 2;
    X(tx, tb, tw, tl, L.shirt);
    if (L.style === 'hat') X(tx, tb + 2, tw, 1, L.shirt2);
    if (L.shirt2 && L.style !== 'hat' && !back) X(7, tb, 2, Math.min(3, tl), L.shirt2); // cuello / bufanda
    if (L.shirt2 === '#7a4b2a' && !back) X(tx + 1, tb + 2, tw - 2, tl - 2, L.shirt2); // delantal
    if (L.shirt2 === '#2b2b44' && !back) { X(tx, tb, 2, tl, L.shirt2); X(tx + tw - 2, tb, 2, tl, L.shirt2); }
    // brazos
    X(tx - 1, tb + (swing > 0 ? 1 : 0), 1, tl - 1, L.shirt); X(tx + tw, tb + (swing < 0 ? 1 : 0), 1, tl - 1, L.shirt);
    X(tx - 1, tb + tl - 1 + (swing > 0 ? 1 : 0), 1, 1, L.skin); X(tx + tw, tb + tl - 1 + (swing < 0 ? 1 : 0), 1, 1, L.skin);
    if (L.style === 'curly' && !back) X(tx, tb + tl - 2, tw, 2, L.shirt); // falda
    // cabeza
    X(4, t + 3, 8, 7, L.skin);
    X(3, t + 5, 1, 2, L.skin); X(12, t + 5, 1, 2, L.skin);
    if (back) {
      X(3, t + 1, 10, 8, L.hair); X(4, t + 9, 8, 1, L.hair);
    } else {
      // pelo frontal
      X(4, t + 1, 8, 3, L.hair); X(3, t + 2, 1, 4, L.hair); X(12, t + 2, 1, 4, L.hair);
      if (L.style === 'wavy') { X(5, t, 2, 1, L.hair); X(8, t, 3, 1, L.hair); X(4, t + 4, 1, 1, L.hair); X(11, t + 4, 1, 1, L.hair); }
      if (L.style === 'curly') { X(4, t, 3, 1, L.hair); X(9, t, 3, 1, L.hair); X(3, t + 6, 1, 3, L.hair); X(12, t + 6, 1, 3, L.hair); X(6, t + 3, 4, 1, L.hair); }
      if (L.style === 'short') { X(4, t + 1, 8, 2, L.hair); }
      if (L.style === 'hat') {
        X(3, t + 1, 10, 2, L.hat); X(5, t - 3, 6, 4, L.hat); X(7, t - 5, 3, 2, L.hat); X(10, t - 4, 1, 1, L.hat); X(11, t - 3, 1, 1, L.hat2);
        X(3, t + 2, 10, 1, L.hat2);
      }
      // ojos
      X(5, t + 6, 2, 2, '#ffffff'); X(9, t + 6, 2, 2, '#ffffff');
      X(6, t + 6, 1, 2, '#1a1a2e'); X(9, t + 6, 1, 2, '#1a1a2e');
      if (L.glasses) { X(4, t + 5, 4, 1, '#333'); X(8, t + 5, 4, 1, '#333'); X(4, t + 8, 4, 1, '#333'); X(8, t + 8, 4, 1, '#333'); }
      // barba / boca
      if (L.beard && !L.mustacheOnly) {
        X(4, t + 8, 8, 2, L.beard); X(4, t + 7, 1, 1, L.beard); X(11, t + 7, 1, 1, L.beard);
        X(6, t + 8, 4, 1, '#f8f0e0'); // sonrisa amplia
      } else if (L.beard) {
        X(5, t + 8, 6, 1, L.beard); X(7, t + 9, 2, 1, '#8a3b3b');
      } else {
        X(7, t + 8, 2, 1, '#9a4a4a');
      }
    }
  } else {
    // vista lateral (izquierda). La derecha se genera espejando.
    // pelo por detrás
    if (L.style === 'curly') { X(9, t + 2, 5, 13, L.hair); X(8, t + 3, 1, 4, L.hair); X(12, t + 14, 2, 2, L.hair); }
    // piernas
    const legH = Math.max(1, 21 - ly);
    const fwd = f === 1 ? -1 : f === 3 ? 1 : 0;
    X(6 + fwd, ly, 2, legH, L.pants); X(8 - fwd, ly, 2, legH, L.pants);
    X(5 + fwd, 21, 3, 2, L.shoe); X(8 - fwd, 21, 3, 2, L.shoe);
    // torso
    X(6, tb, 5, tl, L.shirt);
    if (L.shirt2 === '#7a4b2a') X(6, tb + 2, 3, tl - 2, L.shirt2);
    if (L.style === 'curly') X(5, tb + tl - 2, 7, 2, L.shirt);
    // brazo
    X(7 - fwd, tb + 1, 2, tl - 2, L.shirt); X(7 - fwd, tb + tl - 1, 2, 1, L.skin);
    // cabeza
    X(5, t + 3, 7, 7, L.skin); X(4, t + 6, 1, 2, L.skin);
    X(5, t + 1, 8, 3, L.hair); X(9, t + 3, 4, 6, L.hair);
    if (L.style === 'wavy') { X(6, t, 3, 1, L.hair); X(10, t, 2, 1, L.hair); }
    if (L.style === 'curly') { X(6, t, 4, 1, L.hair); X(5, t + 4, 1, 4, L.hair); }
    if (L.style === 'hat') { X(4, t + 1, 9, 2, L.hat); X(5, t - 3, 6, 4, L.hat); X(8, t - 5, 3, 2, L.hat); X(11, t - 4, 1, 1, L.hat); X(12, t - 3, 1, 1, L.hat2); X(4, t + 2, 9, 1, L.hat2); }
    X(6, t + 6, 1, 2, '#1a1a2e');
    if (L.glasses) { X(5, t + 5, 3, 1, '#333'); X(5, t + 8, 3, 1, '#333'); X(7, t + 5, 1, 4, '#333'); }
    if (L.beard && !L.mustacheOnly) { X(5, t + 8, 7, 2, L.beard); X(5, t + 7, 1, 1, L.beard); X(5, t + 9, 1, 1, '#f8f0e0'); }
    else if (L.beard) X(5, t + 8, 3, 1, L.beard);
    else X(5, t + 8, 1, 1, '#9a4a4a');
  }
}

export function buildCharacterTextures(scene) {
  for (const [name, L] of Object.entries(LOOKS)) {
    if (scene.textures.exists(name)) continue;
    const [cv, g] = canvas(64, 96);
    ['down', 'up', 'left'].forEach((d, r) => { for (let f = 0; f < 4; f++) person(g, f * 16, r * 24, L, d, f); });
    for (let f = 0; f < 4; f++) {
      g.save(); g.translate(f * 16 + 16, 72); g.scale(-1, 1);
      g.drawImage(cv, f * 16, 48, 16, 24, 0, 0, 16, 24); g.restore();
    }
    const tex = scene.textures.addCanvas(name, cv);
    DIRS.forEach((d, r) => { for (let f = 0; f < 4; f++) tex.add(`${d}${f}`, 0, f * 16, r * 24, 16, 24); });
    DIRS.forEach((d) => {
      scene.anims.create({
        key: `${name}-${d}`, frameRate: 8, repeat: -1,
        frames: [1, 0, 3, 0].map((f) => ({ key: name, frame: `${d}${f}` })),
      });
    });
  }
}
