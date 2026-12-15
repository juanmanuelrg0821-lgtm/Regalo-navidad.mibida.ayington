// Constantes técnicas del juego
export const W = 320;
export const H = 240;
export const SAVE_KEY = 'regalo-navidad-juan-mariana-v1';

// Orden de capítulos: el índice se usa en el guardado
export const ORDER = ['intro', 'zapatos', 'reloj', 'libro', 'epilogo'];
export const SCENE_OF = { intro: 'Intro', zapatos: 'Zapatos', reloj: 'Reloj', libro: 'Libro', epilogo: 'Epilogo' };

// Música: cada capítulo con su pista (archivos en public/assets/audio/)
export const TRACKS = {
  intro:   'assets/audio/intro-radio-bershy.mp3',
  zapatos: 'assets/audio/cap1-the-only-exception.mp3',
  reloj:   'assets/audio/cap2-lago-en-el-cielo.mp3',
  libro:   'assets/audio/cap3-dia-de-enero.mp3',
  epilogo: 'assets/audio/cap4-love-story.mp3',
};

// Si algún día quieres usar TU propio pixel art para el peluche de Hollow Knight (San Valentín),
// guarda un PNG en public/assets/sprites/peluche-hollow-knight.png y cambia esto a true.
export const USE_CUSTOM_PLUSH = false;
export const CUSTOM_PLUSH_PATH = 'assets/sprites/peluche-hollow-knight.png';
