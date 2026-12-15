import './style.css';
import Phaser from 'phaser';
import { W, H, ORDER } from './config/game.js';
import { GAME_TITLE, UI } from './config/story.js';
import { Boot } from './scenes/Boot.js';
import { Menu } from './scenes/Menu.js';
import { Intro } from './scenes/Intro.js';
import { Zapatos } from './scenes/Zapatos.js';
import { Reloj } from './scenes/Reloj.js';
import { Libro } from './scenes/Libro.js';
import { Epilogo } from './scenes/Epilogo.js';
import { input } from './systems/input.js';
import { audio } from './systems/audio.js';
import { save } from './systems/save.js';
import { ui } from './systems/ui.js';
import { dialog } from './systems/dialog.js';
import { director } from './systems/director.js';

const $ = (id) => document.getElementById(id);

async function start() {
  try { await Promise.race([document.fonts.load('26px VT323'), new Promise((r) => setTimeout(r, 1500))]); } catch (e) { /* sin fuente: usa monospace */ }
  input.init();

  // ---------- menú principal ----------
  $('mm-title').textContent = GAME_TITLE;
  $('mm-hint').textContent = UI.menuHint;
  const showMenu = () => {
    $('btn-continue').classList.toggle('hidden', !save.hasProgress());
    $('mainmenu').classList.remove('hidden'); ui.showHud(false);
  };
  director.onMenu = showMenu;
  const begin = (id) => { audio.unlock(); $('mainmenu').classList.add('hidden'); director.start(id); };
  const newGame = () => { save.start(); begin('intro'); };
  $('btn-new').addEventListener('click', () => {
    audio.unlock();
    if (save.hasProgress()) $('newconfirm').classList.remove('hidden'); else newGame();
  });
  $('btn-new-yes').addEventListener('click', () => { $('newconfirm').classList.add('hidden'); newGame(); });
  $('btn-new-no').addEventListener('click', () => $('newconfirm').classList.add('hidden'));
  $('btn-continue').addEventListener('click', () => begin(ORDER[Math.min(save.data.unlocked, ORDER.length - 1)]));

  // ---------- pausa ----------
  const pause = (on) => { ui.paused = on; $('pause').classList.toggle('hidden', !on); $('confirm').classList.add('hidden'); };
  $('menubtn').addEventListener('click', () => pause(true));
  $('btn-close').addEventListener('click', () => pause(false));
  $('vol').value = Math.round(audio.volume * 100);
  $('vol').addEventListener('input', (e) => audio.setVolume(e.target.value / 100));
  const muteLbl = () => { $('btn-mute').textContent = audio.muted ? 'Activar sonido' : 'Silenciar'; };
  muteLbl();
  $('btn-mute').addEventListener('click', () => { audio.setMuted(!audio.muted); muteLbl(); });
  $('btn-title').addEventListener('click', () => director.toMenu());
  $('btn-reset').addEventListener('click', () => $('confirm').classList.remove('hidden'));
  $('btn-no').addEventListener('click', () => $('confirm').classList.add('hidden'));
  $('btn-yes').addEventListener('click', async () => { save.reset(); await director.toMenu(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('hud').classList.contains('hidden')) pause(!ui.paused); });

  // cuando Phaser termina de generar los gráficos se quita la pantalla de carga y se muestra el menú
  window.addEventListener('rn-ready', () => { $('loading').classList.add('hidden'); showMenu(); }, { once: true });
  // el primer gesto en cualquier parte desbloquea el audio (restricciones del navegador)
  window.addEventListener('pointerdown', () => audio.unlock(), { once: true });
  window.addEventListener('keydown', () => audio.unlock(), { once: true });

  // ---------- el juego ----------
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: W, height: H, backgroundColor: '#070a1c',
    pixelArt: true, roundPixels: true, antialias: false,
    physics: { default: 'arcade', arcade: { debug: false } },
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [Boot, Menu, Intro, Zapatos, Reloj, Libro, Epilogo],
    audio: { noAudio: true }, // el audio lo maneja systems/audio.js
  });
  director.init(game);
  window.__rn = { game, director, save, ui, audio, dialog }; // útil para pruebas
  // en móvil, cuando aparecen los controles táctiles hay que reajustar el tamaño
  new MutationObserver(() => game.scale.refresh()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

start();
