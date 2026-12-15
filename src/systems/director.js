import { ORDER, SCENE_OF } from '../config/game.js';
import { CHAPTERS } from '../config/story.js';
import { save } from './save.js';
import { audio } from './audio.js';
import { ui } from './ui.js';

// Controla el paso entre capítulos: fade, tarjeta de título, música y guardado
export const director = {
  game: null, currentId: null, titleP: Promise.resolve(), going: false, onMenu: null,
  init(game) { this.game = game; },
  ready() { return this.titleP; },

  activeScenes() { return this.game.scene.getScenes(true); },

  async fadeOutCurrent() {
    const cur = this.activeScenes()[0];
    if (cur && cur.cameras && cur.cameras.main) { cur.cameras.main.fadeOut(600, 0, 0, 0); await ui.sleep(650); }
  },
  stopAll() { this.activeScenes().forEach((s) => this.game.scene.stop(s.sys.settings.key)); },

  async start(id) {
    if (this.going) return; this.going = true;
    ui.hold(); ui.showHud(false); document.getElementById('dialog').classList.add('hidden');
    await this.fadeOutCurrent();
    const idx = ORDER.indexOf(id);
    save.unlock(idx);
    this.currentId = id;
    audio.play(id);
    const c = CHAPTERS[id]; ui.titleCard(c.kicker, c.title);
    this.stopAll();
    // La promesa del título se crea ANTES de iniciar la escena: la escena espera a director.ready() en su create()
    this.titleP = (async () => {
      await ui.sleep(3600); await ui.hideTitleCard();
      ui.release(); ui.buildGifts(); ui.showHud(true); this.going = false;
    })();
    this.game.scene.start(SCENE_OF[id]);
  },

  async next() {
    const i = ORDER.indexOf(this.currentId);
    if (i >= 0 && i < ORDER.length - 1) await this.start(ORDER[i + 1]);
  },

  async toMenu() {
    if (this.going) return;
    this.going = true; ui.paused = false; document.getElementById('pause').classList.add('hidden');
    ui.showHud(false); document.getElementById('dialog').classList.add('hidden'); document.getElementById('message').classList.add('hidden');
    document.getElementById('book').classList.add('hidden'); document.getElementById('itembanner').classList.add('hidden');
    ui.busy = 0;
    await this.fadeOutCurrent();
    audio.stop();
    this.stopAll(); this.currentId = null;
    this.game.scene.start('Menu');
    this.going = false;
    if (this.onMenu) this.onMenu();
  },
};
