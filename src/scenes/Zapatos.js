import Phaser from 'phaser';
import { BaseScene } from './BaseScene.js';
import { ZAPATOS } from '../config/story.js';
import { dialog } from '../systems/dialog.js';
import { director } from '../systems/director.js';
import { audio } from '../systems/audio.js';
import { ui } from '../systems/ui.js';
import { save } from '../systems/save.js';

const SPOTS = [[62, 226], [150, 284], [330, 272], [430, 208], [372, 150]];

export class Zapatos extends BaseScene {
  constructor() { super('Zapatos'); }

  create() {
    this.setupWorld('g-zapatos', 40, 190);
    this.shopTalked = false; this.done = new Array(SPOTS.length).fill(false); this.empathy = 0; this.gotShoes = false; this.doorOpen = false;
    // El mundo empieza en gris y recupera el color con cada acto de empatía
    this.cm = this.cameras.main.postFX.addColorMatrix();
    this.setColor(0);

    this.prop('shop', 100, 128, [-50, -42, 100, 42]);
    this.prop('house-b', 330, 104, [-34, -26, 68, 26]); this.prop('house-a', 425, 104, [-34, -26, 68, 26]);
    this.prop('fountain', 250, 206, [-20, -12, 40, 12]);
    [[28, 112], [452, 150], [34, 270], [448, 296]].forEach(([x, y]) => this.prop('bare', x, y, [-4, -8, 8, 8]));
    this.prop('bench', 318, 142, [-16, -8, 32, 8]); this.prop('bench', 190, 262, [-16, -8, 32, 8]);
    [[190, 160], [300, 235], [90, 205]].forEach(([x, y]) => { this.prop('lamp', x, y, [-3, -4, 6, 4]); });
    this.prop('bush', 20, 220); this.prop('bush', 460, 248); this.prop('rock', 245, 290);
    this.prop('poster', 172, 122, [-9, -4, 18, 4]);
    this.zapatero = this.npc('zapatero', 100, 146, 'down');

    // Huellas brillantes (cada una es una situación)
    this.spots = SPOTS.map(([x, y], i) => {
      const f = this.add.image(x, y, 'footprint').setDepth(y - 2).setAlpha(0.2);
      const g = this.glow(x, y - 4, 0xffe27a, 0.9, 0.0);
      this.interact(x, y, 24, () => this.situation(i), () => this.shopTalked && !this.done[i], 18);
      return { f, g };
    });

    // Interacciones fijas
    this.interact(100, 146, 34, () => this.talkShop());
    this.interact(172, 122, 30, () => this.run(() => dialog.say(ZAPATOS.poster)), () => true, 34);
    this.interact(250, 206, 40, () => this.run(() => dialog.say(ZAPATOS.fountain)), () => true, 24);

    // Puerta oculta que aparece al recibir los zapatos
    this.door = this.add.image(240, 106, 'door').setOrigin(0.5, 1).setDepth(106).setAlpha(0);
    this.doorGlow = this.glow(240, 82, 0xfff6c0, 1.7, 0.0);
    this.trigger(228, 88, 24, 22, () => this.enterDoor(), () => this.doorOpen);
    this.snow(220);
    this.begin();
  }

  setColor(p) { this.cm.reset(); this.cm.saturate(-1 + p); this.cm.brightness(0.8 + 0.2 * p, true); }

  async begin() {
    this.frozen = true;
    await director.ready();
    await dialog.say(ZAPATOS.start);
    this.frozen = false; this.beginPlay();
  }

  async talkShop() {
    await this.run(async () => {
      this.faceTowardPlayer(this.zapatero);
      if (!this.shopTalked) {
        await dialog.say(ZAPATOS.shopkeeper1);
        this.shopTalked = true; audio.sfx('open');
        this.spots.forEach((s, i) => { this.tweens.add({ targets: s.f, alpha: 1, duration: 600 }); this.tweens.add({ targets: s.g, alpha: 0.5, duration: 600 }); });
      } else if (this.empathy < SPOTS.length) {
        await dialog.say(ZAPATOS.shopkeeperWaiting);
      } else if (!this.gotShoes) {
        await dialog.say(ZAPATOS.shoesGive);
        this.gotShoes = true; save.giveItem('zapatos'); ui.refreshGifts();
        await ui.showItem('zapatos');
        await dialog.say(ZAPATOS.afterShoes);
        this.openDoor();
      } else {
        await dialog.say(ZAPATOS.afterShoes);
      }
    });
  }

  openDoor() {
    this.doorOpen = true; audio.sfx('open');
    this.tweens.add({ targets: this.door, alpha: 1, duration: 700 });
    this.tweens.add({ targets: this.doorGlow, alpha: 0.6, duration: 700 });
    this.poof(240, 90);
  }

  async situation(i) {
    await this.run(async () => {
      const s = ZAPATOS.situations[i]; const [x, y] = SPOTS[i];
      const m = this.add.sprite(x + 18, y, 'mariana', 'left0').setOrigin(0.5, 1).setDepth(y + 18).setAlpha(0);
      this.tweens.add({ targets: m, alpha: 1, duration: 450 });
      await ui.sleep(500);
      await dialog.say(s.intro);
      const disabled = new Set();
      for (;;) {
        const idx = await dialog.choose({ who: 'Juan', expr: 'neutral', text: s.prompt }, s.options.map((o) => o.text), disabled);
        const opt = s.options[idx];
        if (!opt.good) { audio.sfx('bad'); this.cameras.main.shake(120, 0.003); }
        await dialog.say(opt.reply);
        if (opt.good) break;
        disabled.add(idx);
      }
      // Empatía: el escenario recupera el color
      audio.sfx('good'); this.done[i] = true; this.empathy++;
      this.tweens.add({ targets: this.spots[i].f, alpha: 0, duration: 600 }); this.tweens.add({ targets: this.spots[i].g, alpha: 0, duration: 600 });
      this.poof(this.player.x, this.player.y - 10, 'heart', 12);
      const from = (this.empathy - 1) / SPOTS.length, to = this.empathy / SPOTS.length;
      this.tweens.addCounter({ from, to, duration: 1400, onUpdate: (t) => this.setColor(t.getValue()) });
      await ui.sleep(900);
      this.tweens.add({ targets: m, alpha: 0, duration: 500, onComplete: () => m.destroy() });
      await ui.sleep(600);
      if (this.empathy === SPOTS.length) { this.cameras.main.flash(500, 255, 246, 192); }
    });
  }
}
