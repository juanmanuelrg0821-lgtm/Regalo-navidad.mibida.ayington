import Phaser from 'phaser';
import { BaseScene } from './BaseScene.js';
import { INTRO } from '../config/story.js';
import { dialog } from '../systems/dialog.js';
import { director } from '../systems/director.js';
import { audio } from '../systems/audio.js';

export class Intro extends BaseScene {
  constructor() { super('Intro'); }

  create() {
    this.setupWorld('g-intro', 12, 232);
    this.talked = false; this.leaving = false;
    // casas al fondo
    [['house-a', 70], ['house-b', 175], ['house-c', 335], ['house-a', 430]].forEach(([k, x]) => this.prop(k, x, 118, [-34, -26, 68, 26]));
    // árboles y decoración
    [[24, 150], [455, 175], [30, 296], [445, 300], [226, 306], [330, 303]].forEach(([x, y]) => this.prop('pine', x, y, [-6, -8, 12, 8]));
    this.prop('xtree', 255, 160, [-12, -8, 24, 8]);
    this.glow(255, 112, 0xffd86b, 2.2, 0.5, true);
    this.snowman = this.prop('snowman', 120, 190, [-8, -6, 16, 6]);
    this.prop('gift-a', 224, 168); this.prop('gift-b', 286, 172); this.prop('gift-c', 262, 176);
    [[135, 240], [300, 255], [410, 205], [45, 205]].forEach(([x, y]) => { this.prop('lamp', x, y, [-3, -4, 6, 4]); this.glow(x, y - 40, 0xffe27a, 1.7, 0.55, true); });
    this.prop('bush', 190, 150); this.prop('bush', 340, 160); this.prop('rock', 405, 270); this.prop('bush', 90, 270);
    for (let x = 12; x < 160; x += 16) this.prop('fence', x, 302, null, -4);
    // Duende
    this.duende = this.npc('duende', 172, 236, 'left');
    // Portal
    this.portal = this.add.image(432, 236, 'portal').setOrigin(0.5, 1).setDepth(235).setAlpha(0.35);
    this.portalGlow = this.glow(432, 208, 0xb58cff, 1.9, 0.5).setVisible(false);
    this.tweens.add({ targets: this.portal, scaleX: 1.05, scaleY: 0.97, duration: 800, yoyo: true, repeat: -1 });
    this.portalSparks = this.add.particles(432, 205, 'star', { speed: { min: 8, max: 30 }, lifespan: 1200, frequency: 120, scale: { start: 1, end: 0 }, tint: [0xb58cff, 0xfff6c0], emitting: false }).setDepth(9000);
    this.addSolid(412, 226, 4, 12); this.addSolid(448, 226, 4, 12);
    // Interacciones
    this.interact(172, 236, 34, () => this.talkDuende());
    this.interact(255, 160, 40, () => this.run(() => dialog.say(INTRO.tree)));
    this.interact(120, 190, 28, () => this.run(() => dialog.say(INTRO.snowman)));
    this.interact(262, 176, 36, () => this.run(() => dialog.say(INTRO.gifts)), () => true, 24);
    this.interact(432, 236, 34, () => this.run(() => dialog.say(INTRO.portalEarly)), () => !this.talked, 56);
    this.trigger(422, 215, 20, 26, () => this.enterPortal(), () => this.talked && !this.leaving);
    this.snow();
    this.begin();
  }

  async begin() {
    this.frozen = true;
    await director.ready();
    // La aventura empieza: Juan entra caminando a la plaza
    await this.walkTo(78, 232);
    this.dir = 'right'; this.player.setFrame('right0');
    await new Promise((r) => this.time.delayedCall(350, r));
    this.frozen = false; this.beginPlay();
  }

  async talkDuende() {
    await this.run(async () => {
      this.faceTowardPlayer(this.duende);
      if (!this.talked) {
        await dialog.say(INTRO.talk);
        this.talked = true; audio.sfx('open');
        this.portal.setAlpha(1); this.portalGlow.setVisible(true); this.portalSparks.start();
        this.poof(432, 205);
      } else await dialog.say(INTRO.talkAgain);
    });
  }

  async enterPortal() {
    this.leaving = true; this.frozen = true; audio.sfx('portal');
    await this.walkTo(432, 232);
    this.tweens.add({ targets: this.player, alpha: 0, duration: 500 });
    await new Promise((r) => this.time.delayedCall(550, r));
    await director.next();
  }
}
