import Phaser from 'phaser';
import { BaseScene } from './BaseScene.js';
import { EPILOGO } from '../config/story.js';
import { dialog } from '../systems/dialog.js';
import { director } from '../systems/director.js';
import { audio } from '../systems/audio.js';
import { ui } from '../systems/ui.js';
import { save } from '../systems/save.js';

const LIGHTS = [[84, 142], [176, 254], [255, 138], [332, 268], [56, 266], [200, 196], [448, 262]];

export class Epilogo extends BaseScene {
  constructor() { super('Epilogo'); }

  create() {
    this.setupWorld('g-epi-dark', 60, 290);
    this.lit = 0; this.finished = false; this.talkingTree = false; this.glows = [];
    // Mundo iluminado (se va revelando con cada luz)
    this.litGround = this.add.image(0, 0, 'g-epi-lit').setOrigin(0).setDepth(-900).setAlpha(0);
    // Árbol de Navidad (sin ninguna caja debajo)
    this.add.image(400, 188, 'xtree-off').setOrigin(0.5, 1).setDepth(188);
    this.treeOn = this.add.image(400, 188, 'xtree').setOrigin(0.5, 1).setDepth(189).setAlpha(0);
    this.addSolid(388, 178, 24, 10);
    this.treeGlow = this.glow(400, 130, 0xffd86b, 3, 0).setAlpha(0); this.glows = [];
    // Elementos que aparecen por etapas
    this.stars = []; for (let i = 0; i < 60; i++) { const s = this.add.image(Math.random() * 480, 4 + Math.random() * 80, 'star').setDepth(-800).setAlpha(0).setScale(0.6 + Math.random() * 0.6); this.stars.push(s); }
    this.pines = [[28, 150], [455, 130], [140, 120], [330, 118], [30, 300], [452, 304], [250, 306]].map(([x, y]) => { const p = this.add.image(x, y, 'pine').setOrigin(0.5, 1).setDepth(y).setAlpha(0); this.addSolid(x - 6, y - 8, 12, 8); return p; });
    this.lamps = [[120, 230], [300, 210], [420, 266], [220, 150]].map(([x, y]) => { const l = this.add.image(x, y, 'lamp').setOrigin(0.5, 1).setDepth(y).setAlpha(0); const g = this.glow(x, y - 40, 0xffe27a, 1.8, 0.55).setAlpha(0); g.baseA = 0.55; this.addSolid(x - 3, y - 4, 6, 4); return { l, g }; });
    this.strings = this.add.graphics().setDepth(7500);
    this.aurora = this.add.graphics().setDepth(-700).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    for (let i = 0; i < 4; i++) { this.aurora.fillStyle([0x4dffb0, 0x6a8aff, 0xc86aff, 0x4dd2ff][i], 0.18); this.aurora.fillRect(0, 6 + i * 14, 480, 18); }
    this.sparkles = this.add.particles(0, 0, 'px', { x: { min: 0, max: 480 }, y: { min: 60, max: 320 }, lifespan: 3000, speed: { min: 3, max: 12 }, frequency: 90, scale: { start: 1, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [0xffe27a, 0xff9bd2, 0x9ae0ff], blendMode: 'ADD' }).setDepth(7000);
    this.sparkles.stop();
    // Luces para recoger
    this.orbs = LIGHTS.map(([x, y], i) => {
      const o = this.add.image(x, y - 14, 'orb').setDepth(y + 60);
      const g = this.glow(x, y - 14, 0xffe9a0, 1.4, 0.8);
      this.tweens.add({ targets: [o, g], y: '-=6', duration: 1000 + i * 110, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      return { o, g, x, y, taken: false };
    });
    this.label = this.add.text(160, 200, '', { fontFamily: 'VT323', fontSize: '18px', color: '#fff6e6', stroke: '#0a0a2a', strokeThickness: 4, align: 'center', wordWrap: { width: 240 } }).setOrigin(0.5).setScrollFactor(0).setDepth(9800).setResolution(3).setAlpha(0);
    this.counter = this.add.text(160, 6, '', { fontFamily: 'VT323', fontSize: '16px', color: '#fff6e6', stroke: '#0a0a2a', strokeThickness: 3 }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(9800).setResolution(3);
    this.updateCounter();
    this.interact(400, 188, 44, () => this.talkTree(), () => !this.finished, 100);
    this.snowEm = null;
    this.begin();
  }

  updateCounter() { this.counter.setText(`Luces ${this.lit}/${LIGHTS.length}`); }

  async begin() {
    this.frozen = true; await director.ready();
    await dialog.say(EPILOGO.start);
    this.frozen = false; this.beginPlay();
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
      audio.sfx('light'); this.poof(o.o.x, o.o.y, 'star', 14);
      const text = EPILOGO.lights[this.lit];
      this.lit++; this.updateCounter();
      this.tweens.add({ targets: [o.o, o.g], alpha: 0, scale: 2.4, duration: 600 });
      this.label.setText(text).setAlpha(0); this.tweens.add({ targets: this.label, alpha: 1, duration: 400, yoyo: true, hold: 1800 });
      this.stage(this.lit);
      await ui.sleep(2600);
      if (this.lit === LIGHTS.length) { await dialog.say(EPILOGO.allLit); }
    });
  }

  // El escenario se transforma con cada luz
  stage(n) {
    const T = (targets, props, dur = 1400) => this.tweens.add({ targets, duration: dur, ...props });
    T(this.litGround, { alpha: Math.min(1, n * 0.15 + (n === LIGHTS.length ? 0.1 : 0)) });
    this.cameras.main.flash(350, 255, 246, 192);
    // sobre la nieve iluminada los halos aditivos «queman» la imagen: se cambian por un halo cálido suave
    if (n === 3) this.orbs.forEach((o) => { if (!o.taken) o.g.setBlendMode(Phaser.BlendModes.NORMAL).setTint(0xffd070).setAlpha(0.3); });
    if (n === 1) this.stars.forEach((s, i) => { this.tweens.add({ targets: s, alpha: 0.9, duration: 800, delay: i * 40 }); this.tweens.add({ targets: s, alpha: 0.3, duration: 700 + (i % 5) * 200, yoyo: true, repeat: -1, delay: 2500 + i * 30 }); });
    if (n === 2) { this.snow(140); }
    if (n === 3) this.pines.forEach((p, i) => T(p, { alpha: 1 }, 900 + i * 150));
    if (n === 4) this.lamps.forEach((l, i) => { T(l.l, { alpha: 1 }, 800 + i * 150); l.g.setBlendMode(Phaser.BlendModes.NORMAL).setTint(0xffd070); T(l.g, { alpha: 0.28 }, 900 + i * 150); });
    if (n === 5) { this.sparkles.start(); this.drawStrings(); }
    if (n === 6) T(this.aurora, { alpha: 1 }, 2000);
    if (n === 7) { T(this.treeOn, { alpha: 1 }, 1800); this.treeGlow.setBlendMode(Phaser.BlendModes.NORMAL).setTint(0xffd070); T(this.treeGlow, { alpha: 0.3 }, 1800); this.sparkles.setFrequency(40); }
  }

  drawStrings() {
    const g = this.strings; g.clear();
    const cols = [0xff4d6d, 0xffd23f, 0x4dd2ff, 0x9dff6b];
    const lines = [[120, 190, 300, 170], [300, 170, 420, 226], [220, 110, 400, 100]];
    lines.forEach(([x1, y1, x2, y2]) => { for (let i = 0; i <= 14; i++) { const k = i / 14; const x = x1 + (x2 - x1) * k, y = y1 + (y2 - y1) * k + Math.sin(k * Math.PI) * 12; g.fillStyle(cols[i % 4], 1); g.fillRect(Math.round(x), Math.round(y), 2, 2); } });
    this.tweens.add({ targets: g, alpha: 0.5, duration: 600, yoyo: true, repeat: -1 });
  }

  async talkTree() {
    await this.run(async () => {
      if (this.lit < LIGHTS.length) { await dialog.say(EPILOGO.treeEarly); return; }
      await dialog.say(EPILOGO.noBox);
      await ui.message(EPILOGO.finalParagraphs);
      // Pantalla separada con el mensaje final. No aparece nada después.
      this.finished = true; save.finish();
      ui.showHud(false);
      ui.finalCard(EPILOGO.finalLine);
    });
  }
}
