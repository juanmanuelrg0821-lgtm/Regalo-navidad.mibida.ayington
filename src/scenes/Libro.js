import Phaser from 'phaser';
import { BaseScene } from './BaseScene.js';
import { LIBRO } from '../config/story.js';
import { dialog } from '../systems/dialog.js';
import { director } from '../systems/director.js';
import { audio } from '../systems/audio.js';
import { ui } from '../systems/ui.js';
import { save } from '../systems/save.js';
import { playBook } from '../minigames/book.js';

export class Libro extends BaseScene {
  constructor() { super('Libro'); }

  create() {
    this.setupWorld('g-libro', 240, 290);
    this.gotBook = false; this.doorOpen = false; this.playing = false;
    // pared: ventanas y estantes
    this.add.image(190, 74, 'window').setOrigin(0.5, 1).setDepth(-500); this.add.image(290, 74, 'window').setOrigin(0.5, 1).setDepth(-500);
    this.glow(190, 50, 0xbfd8ff, 1.5, 0.25); this.glow(290, 50, 0xbfd8ff, 1.5, 0.25);
    [[40, 'shelf1'], [86, 'shelf2'], [132, 'shelf3'], [352, 'shelf1'], [398, 'shelf2'], [444, 'shelf3']].forEach(([x, k]) => {
      this.prop('shelf', x, 108, [-20, -14, 40, 14]);
      this.interact(x, 108, 30, () => this.run(() => dialog.say(LIBRO[k])), () => true, 62);
    });
    this.add.image(240, 176, 'rug').setDepth(-400);
    this.pedestal = this.prop('pedestal', 240, 182, [-12, -8, 24, 8]);
    this.bookSprite = this.add.image(240, 152, 'book').setOrigin(0.5, 1).setDepth(190);
    this.bookGlow = this.glow(240, 144, 0xfff6c0, 1.6, 0.7);
    this.tweens.add({ targets: [this.bookSprite], y: '-=3', duration: 1000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.prop('desk', 68, 232, [-22, -14, 44, 14]); this.prop('plant', 100, 236);
    this.interact(68, 232, 38, () => this.run(() => dialog.say(LIBRO.desk)), () => true, 40);
    [[150, 160], [330, 160], [30, 290], [452, 290]].forEach(([x, y]) => { if (y < 200) { this.prop('floorlamp', x, y, [-3, -4, 6, 4]); this.glow(x, y - 32, 0xffd86b, 1.8, 0.45); } else this.prop('plant', x, y, [-5, -8, 10, 8]); });
    this.prop('bench', 360, 250, [-16, -8, 32, 8]);
    this.interact(240, 182, 40, () => this.openBook(), () => !this.gotBook, 50);
    // Puerta oculta
    this.door = this.add.image(446, 244, 'door').setOrigin(0.5, 1).setDepth(244).setAlpha(0);
    this.doorGlow = this.glow(446, 220, 0xfff6c0, 1.7, 0);
    this.trigger(434, 224, 24, 24, () => this.enterDoor(), () => this.doorOpen);
    this.add.particles(0, 0, 'px', { x: { min: 0, max: 480 }, y: { min: 90, max: 320 }, lifespan: 4000, speed: { min: 2, max: 8 }, frequency: 220, scale: { start: 1, end: 0 }, alpha: { start: 0.5, end: 0 }, tint: 0xffe9a0 }).setDepth(7000);
    this.begin();
  }

  async begin() {
    this.frozen = true; await director.ready();
    await dialog.say(LIBRO.start);
    this.frozen = false; this.beginPlay();
  }

  async openBook() {
    await this.run(async () => {
      await dialog.say(LIBRO.bookIntro);
      await playBook();
      this.gotBook = true; this.bookSprite.setVisible(false); this.bookGlow.setVisible(false);
      this.poof(240, 150, 'star', 16);
      save.giveItem('libro'); ui.refreshGifts();
      await ui.showItem('libro');
      await dialog.say(LIBRO.bookDone);
      this.doorOpen = true; audio.sfx('open');
      this.tweens.add({ targets: this.door, alpha: 1, duration: 700 });
      this.tweens.add({ targets: this.doorGlow, alpha: 0.6, duration: 700 });
      this.poof(446, 228);
    });
  }
}
