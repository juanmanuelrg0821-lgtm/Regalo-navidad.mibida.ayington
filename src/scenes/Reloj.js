import Phaser from 'phaser';
import { BaseScene } from './BaseScene.js';
import { RELOJ } from '../config/story.js';
import { dialog } from '../systems/dialog.js';
import { director } from '../systems/director.js';
import { audio } from '../systems/audio.js';
import { ui } from '../systems/ui.js';
import { save } from '../systems/save.js';

const ORBS = [[62, 132], [168, 176], [338, 118], [425, 190], [252, 286], [382, 284]];

export class Reloj extends BaseScene {
  constructor() { super('Reloj'); }

  create() {
    this.setupWorld('g-reloj', 40, 200);
    this.got = 0; this.gotWatch = false; this.doorOpen = false; this.collecting = false;
    this.tower = this.prop('tower', 262, 152, [-22, -14, 44, 14]);
    this.relojero = this.npc('relojero', 304, 164, 'left');
    [[168, 210], [350, 222], [58, 186], [430, 256], [200, 120]].forEach(([x, y]) => { this.prop('lamp', x, y, [-3, -4, 6, 4]); this.glow(x, y - 40, 0xffe27a, 1.7, 0.5); });
    [[30, 120], [450, 120], [190, 118], [455, 300], [20, 300]].forEach(([x, y]) => this.prop('treeNight', x, y, [-5, -8, 10, 8]));
    this.prop('bench', 332, 252, [-16, -8, 32, 8]); this.prop('bench', 170, 215, [-16, -8, 32, 8]);
    this.prop('bush', 395, 215); this.prop('bush', 40, 250); this.prop('rock', 235, 232);
    this.billboard = this.prop('billboard', 408, 164, [-24, -6, 48, 6]);
    // El lago es una zona sólida
    this.addSolid(22, 238, 168, 28); this.addSolid(40, 218, 130, 24); this.addSolid(40, 262, 130, 26);
    // Luciérnagas
    this.add.particles(0, 0, 'px', { x: { min: 0, max: 480 }, y: { min: 100, max: 320 }, lifespan: 3500, speed: { min: 3, max: 10 }, frequency: 160, scale: { start: 1, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [0xffe27a, 0x9dff6b], blendMode: 'ADD' }).setDepth(7000);
    // Recuerdos flotantes
    this.orbs = ORBS.map(([x, y], i) => {
      const o = this.add.image(x, y - 14, 'orb').setDepth(y + 50);
      const g = this.glow(x, y - 14, 0xffe9a0, 1.1, 0.7);
      this.tweens.add({ targets: [o, g], y: '-=5', duration: 1100 + i * 90, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      return { o, g, x, y, taken: false };
    });
    this.counter = this.add.text(160, 6, '', { fontFamily: 'VT323', fontSize: '16px', color: '#fff6e6', stroke: '#0a0a2a', strokeThickness: 3 }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(9800).setResolution(3);
    this.updateCounter();
    // Interacciones
    this.interact(304, 164, 34, () => this.talkRelojero());
    this.interact(408, 164, 36, () => this.run(() => dialog.say(RELOJ.billboard)), () => true, 56);
    this.interact(200, 250, 36, () => this.run(() => dialog.say(RELOJ.lake)), () => true, 24);
    this.interact(262, 152, 30, () => this.run(() => dialog.say(RELOJ.tower)), () => true, 112);
    // Puerta oculta
    this.door = this.add.image(445, 236, 'door').setOrigin(0.5, 1).setDepth(236).setAlpha(0);
    this.doorGlow = this.glow(445, 212, 0xfff6c0, 1.7, 0);
    this.trigger(433, 216, 24, 24, () => this.enterDoor(), () => this.doorOpen);
    this.begin();
  }

  updateCounter() { this.counter.setText(`Recuerdos ${this.got}/${ORBS.length}`); }

  async begin() {
    this.frozen = true; await director.ready();
    await dialog.say(RELOJ.start);
    this.frozen = false; this.beginPlay();
  }

  async talkRelojero() {
    await this.run(async () => {
      this.faceTowardPlayer(this.relojero);
      if (this.got < ORBS.length) await dialog.say(RELOJ.relojeroWaiting);
      else await dialog.say(RELOJ.afterText);
    });
  }

  update(t, d) {
    super.update(t, d);
    if (!this.ready || this.frozen || ui.blocked || !this.orbs) return;
    for (const o of this.orbs) {
      if (o.taken) continue;
      if (Math.hypot(this.player.x - o.x, this.player.y - 6 - (o.y - 14)) < 16) { o.taken = true; this.collect(o); break; }
    }
  }

  async collect(o) {
    await this.run(async () => {
      audio.sfx('pick'); this.poof(o.o.x, o.o.y, 'star', 10);
      this.tweens.add({ targets: [o.o, o.g], alpha: 0, y: '-=20', duration: 500 });
      const mem = RELOJ.memories[this.got];
      this.got++; this.updateCounter();
      await ui.sleep(450);
      await dialog.say([{ who: mem.name, text: mem.text, expr: 'neutral' }]);
      if (this.got === ORBS.length) await this.finish();
    });
  }

  async finish() {
    audio.sfx('complete');
    // Se enciende la torre
    this.cameras.main.flash(700, 255, 246, 192);
    this.glow(262, 90, 0xfff6c0, 3, 0.6);
    await ui.sleep(800);
    await ui.message(RELOJ.finalText);
    await dialog.say(RELOJ.afterText);
    this.gotWatch = true; save.giveItem('reloj'); ui.refreshGifts();
    await ui.showItem('reloj');
    await dialog.say(RELOJ.afterWatch);
    this.doorOpen = true; audio.sfx('open');
    this.tweens.add({ targets: this.door, alpha: 1, duration: 700 });
    this.tweens.add({ targets: this.doorGlow, alpha: 0.6, duration: 700 });
    this.poof(445, 220);
  }
}
