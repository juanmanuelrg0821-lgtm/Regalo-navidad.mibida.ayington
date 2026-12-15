import { R, disc } from './draw.js';

// Iconos 16x16 de los tres regalos
export function drawItemIcon(cv, key) {
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, 16, 16);
  if (key === 'zapatos') {
    R(g, '#8a2a3a', 2, 5, 5, 7); R(g, '#d63a4a', 2, 5, 4, 6); R(g, '#d63a4a', 2, 11, 12, 3); R(g, '#8a2a3a', 2, 13, 12, 1);
    R(g, '#e8e0d0', 2, 14, 12, 1); R(g, '#d63a4a', 6, 8, 6, 3); R(g, '#fff6e6', 4, 6, 2, 1); R(g, '#fff6e6', 4, 8, 2, 1);
  } else if (key === 'reloj') {
    R(g, '#6a4a2a', 6, 0, 4, 4); R(g, '#6a4a2a', 6, 12, 4, 4);
    disc(g, '#f5d04a', 8, 8, 5); disc(g, '#fff6e6', 8, 8, 4); R(g, '#1a1a2e', 8, 5, 1, 4); R(g, '#1a1a2e', 8, 8, 3, 1);
    R(g, '#d6a82a', 13, 7, 1, 2);
  } else if (key === 'libro') {
    R(g, '#8a1f2f', 2, 2, 12, 12); R(g, '#d63a4a', 3, 2, 11, 11); R(g, '#f2e6d0', 4, 12, 9, 2); R(g, '#f5d04a', 6, 4, 5, 3); R(g, '#8a1f2f', 7, 5, 3, 1);
  } else {
    R(g, '#d63a4a', 2, 6, 12, 8); R(g, '#f5d04a', 7, 6, 2, 8); R(g, '#e85a5a', 1, 4, 14, 3); R(g, '#f5d04a', 7, 4, 2, 3);
  }
}
