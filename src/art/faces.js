import { LOOKS } from './chars.js';

// Retratos de 16x16 «píxeles» (dibujados al doble) para el cuadro de diálogo.
export function drawFace(cv, who, expr = 'neutral') {
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, 32, 32);
  const key = (who || '').toLowerCase();
  const L = LOOKS[key];
  if (!L) return false;
  const P = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x * 2, y * 2, w * 2, h * 2); };
  const dark = '#1a1a2e';

  if (L.style === 'curly') { P(2, 2, 12, 13, L.hair); P(1, 5, 1, 6, L.hair); P(14, 5, 1, 6, L.hair); P(2, 13, 3, 3, L.hair); P(11, 13, 3, 3, L.hair); }
  P(3, 13, 10, 3, L.shirt);
  P(7, 12, 2, 2, L.skin);
  P(4, 3, 8, 9, L.skin);
  P(3, 6, 1, 3, L.skin); P(12, 6, 1, 3, L.skin);
  // pelo
  if (L.style === 'hat') {
    P(3, 2, 10, 2, L.hat); P(5, -1, 6, 4, L.hat); P(7, -2, 3, 2, L.hat); P(10, -1, 1, 1, L.hat); P(11, 0, 1, 1, L.hat2); P(3, 3, 10, 1, L.hat2);
    P(5, 0, 6, 3, L.hat);
  } else {
    P(4, 2, 8, 3, L.hair); P(3, 3, 1, 4, L.hair); P(12, 3, 1, 4, L.hair);
    if (L.style === 'wavy') { P(5, 1, 3, 1, L.hair); P(9, 1, 3, 1, L.hair); P(4, 5, 1, 1, L.hair); P(11, 5, 1, 1, L.hair); }
    if (L.style === 'curly') { P(4, 1, 3, 1, L.hair); P(9, 1, 3, 1, L.hair); P(3, 7, 1, 4, L.hair); P(12, 7, 1, 4, L.hair); P(6, 4, 4, 1, L.hair); }
  }
  // cejas y ojos según expresión
  const eyeY = 7;
  const brow = (dxL, dyL, dxR, dyR) => { P(5 + dxL, 5 + dyL, 2, 1, dark); P(9 + dxR, 5 + dyR, 2, 1, dark); };
  const eyes = () => { P(5, eyeY, 2, 2, '#fff'); P(9, eyeY, 2, 2, '#fff'); P(6, eyeY, 1, 2, dark); P(9, eyeY, 1, 2, dark); };
  const lookDown = () => { P(5, eyeY, 2, 2, '#fff'); P(9, eyeY, 2, 2, '#fff'); P(6, eyeY + 1, 1, 1, dark); P(9, eyeY + 1, 1, 1, dark); };
  switch (expr) {
    case 'happy': P(5, eyeY + 1, 2, 1, dark); P(9, eyeY + 1, 2, 1, dark); P(5, eyeY, 1, 1, dark); P(10, eyeY, 1, 1, dark); break;
    case 'sad': lookDown(); brow(1, 0, -1, 0); P(5, 5, 1, 1, dark); P(10, 5, 1, 1, dark); P(5, 9, 1, 2, '#6ab0ff'); break;
    case 'surprised': P(5, 6, 2, 3, '#fff'); P(9, 6, 2, 3, '#fff'); P(6, 7, 1, 1, dark); P(9, 7, 1, 1, dark); brow(0, -1, 0, -1); break;
    case 'worried': eyes(); brow(1, 0, -1, 0); P(5, 4, 1, 1, dark); P(10, 4, 1, 1, dark); P(13, 5, 1, 2, '#6ab0ff'); break;
    case 'smug': eyes(); P(5, 5, 2, 1, dark); P(9, 4, 2, 1, dark); break;
    default: eyes();
  }
  if (L.glasses) { P(4, 6, 4, 1, '#333'); P(8, 6, 4, 1, '#333'); P(4, 9, 4, 1, '#333'); P(8, 9, 4, 1, '#333'); P(4, 7, 1, 2, '#333'); P(7, 7, 2, 1, '#333'); P(11, 7, 1, 2, '#333'); }
  // boca / barba
  const mouth = (kind) => {
    const c = L.beard && !L.mustacheOnly ? '#f8f0e0' : '#9a4a4a';
    if (kind === 'happy') { P(6, 10, 4, 1, '#fff'); P(5, 9, 1, 1, dark); P(10, 9, 1, 1, dark); }
    else if (kind === 'sad') { P(7, 10, 2, 1, dark); P(6, 11, 1, 1, dark); P(9, 11, 1, 1, dark); }
    else if (kind === 'surprised') { P(7, 10, 2, 2, dark); }
    else if (kind === 'worried') { P(6, 10, 1, 1, dark); P(7, 11, 2, 1, dark); P(9, 10, 1, 1, dark); }
    else if (kind === 'smug') { P(7, 10, 3, 1, dark); P(10, 9, 1, 1, dark); }
    else { P(7, 10, 2, 1, c === '#f8f0e0' ? dark : c); }
  };
  if (L.beard && !L.mustacheOnly) {
    P(4, 9, 8, 3, L.beard); P(4, 8, 1, 1, L.beard); P(11, 8, 1, 1, L.beard);
    P(6, 10, 4, 1, expr === 'happy' ? '#f8f0e0' : '#6a3a3a');
    if (expr === 'sad') P(6, 10, 4, 1, L.beard), P(7, 10, 2, 1, '#6a3a3a');
    if (expr === 'surprised') P(7, 10, 2, 2, dark);
  } else {
    if (L.beard) P(5, 9, 6, 1, L.beard);
    mouth(expr);
  }
  return true;
}
