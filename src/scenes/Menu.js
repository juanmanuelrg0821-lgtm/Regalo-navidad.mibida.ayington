import Phaser from 'phaser';
import { W, H } from '../config/game.js';

// Fondo del menú principal: noche nevada con Juan y Mariana junto al árbol
export class Menu extends Phaser.Scene {
  constructor() { super('Menu'); }
  create() {
    const cam = this.cameras.main; cam.setBackgroundColor('#070a1c'); cam.fadeIn(500, 0, 0, 0);
    this.add.image(0, 0, 'g-intro').setOrigin(0);
    cam.setScroll(80, 66);
    this.add.image(330, 244, 'xtree').setOrigin(0.5, 1).setDepth(244);
    this.glow(330, 205, 0xffd86b, 2.6);
    this.add.image(120, 250, 'pine').setOrigin(0.5, 1).setDepth(250);
    this.add.image(380, 262, 'pine').setOrigin(0.5, 1).setDepth(262);
    const j = this.add.sprite(232, 258, 'juan', 'down0').setOrigin(0.5, 1).setDepth(258);
    const m = this.add.sprite(250, 258, 'mariana', 'down0').setOrigin(0.5, 1).setDepth(258);
    this.tweens.add({ targets: [j, m], y: '-=1', duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: (t, k, v, i) => i * 250 });
    this.add.particles(0, 0, 'flake', {
      x: { min: 60, max: 420 }, y: 50, lifespan: 7000, speedY: { min: 14, max: 30 }, speedX: { min: -10, max: 4 }, frequency: 90, quantity: 1,
      alpha: { start: 0.95, end: 0.2 },
    }).setDepth(9000);
    const sparks = this.add.particles(0, 0, 'star', { x: { min: 90, max: 410 }, y: { min: 70, max: 130 }, lifespan: 1600, frequency: 220, scale: { start: 1, end: 0 }, alpha: { start: 1, end: 0 } }).setDepth(9000);
    sparks.setBlendMode(Phaser.BlendModes.ADD);
  }
  glow(x, y, color, s) {
    const g = this.add.image(x, y, 'glow').setBlendMode(Phaser.BlendModes.ADD).setTint(color).setScale(s).setAlpha(0.55).setDepth(8000);
    this.tweens.add({ targets: g, alpha: 0.35, duration: 1100, yoyo: true, repeat: -1 });
  }
}
