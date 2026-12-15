import Phaser from 'phaser';
import { W, H } from '../config/game.js';
import { input } from '../systems/input.js';
import { ui } from '../systems/ui.js';
import { audio } from '../systems/audio.js';
import { director } from '../systems/director.js';

export const WORLD_W = 480;
export const WORLD_H = 320;
const SPEED = 78;

// Base común de los capítulos: mundo, jugador, colisiones, interacciones y utilidades
export class BaseScene extends Phaser.Scene {
  setupWorld(groundKey, spawnX, spawnY) {
    this.ready = false; this.frozen = false; this.auto = null; this.dir = 'down'; this.stepT = 0;
    this.interacts = []; this.triggers = []; this.npcs = [];
    this.add.image(0, 0, groundKey).setOrigin(0).setDepth(-1000);
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);
    this.solids = this.physics.add.staticGroup();
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.cameras.main.setBackgroundColor('#05061a');
    this.player = this.physics.add.sprite(spawnX, spawnY, 'juan', 'down0').setOrigin(0.5, 1);
    this.player.body.setSize(8, 5).setOffset(4, 18);
    this.player.setCollideWorldBounds(true);
    this.physics.add.collider(this.player, this.solids);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setRoundPixels(true);
    this.bang = this.add.image(0, 0, 'bang').setDepth(9500).setVisible(false);
    this.offAction = input.onAction(() => this.onAction());
    this.events.once('shutdown', () => { this.offAction && this.offAction(); });
    this.events.once('destroy', () => { this.offAction && this.offAction(); });
    this.cameras.main.fadeIn(600, 0, 0, 0);
  }

  addSolid(x, y, w, h) {
    const z = this.add.zone(x + w / 2, y + h / 2, w, h);
    this.physics.add.existing(z, true); this.solids.add(z); return z;
  }
  prop(key, x, y, solid = null, depthOffset = 0) {
    const s = this.add.image(x, y, key).setOrigin(0.5, 1).setDepth(y + depthOffset);
    if (solid) this.addSolid(x + solid[0], y + solid[1], solid[2], solid[3]);
    return s;
  }
  // Resplandor. En escenas de nieve (fondo claro) se usa un halo cálido normal en vez de aditivo para que no «queme» la imagen.
  // Solo pulsa el tamaño; el alpha queda libre para poder animarlo desde fuera (aparecer, desaparecer).
  glow(x, y, color, scale = 1.4, alpha = 0.5, soft = false) {
    const g = this.add.image(x, y, 'glow').setScale(scale).setDepth(8000);
    if (soft) { g.setTint(0xffd070).setAlpha(alpha * 0.5); } else { g.setBlendMode(Phaser.BlendModes.ADD).setTint(color).setAlpha(alpha); }
    this.tweens.add({ targets: g, scale: scale * 0.9, duration: 900 + Math.random() * 600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    return g;
  }
  npc(look, x, y, dir = 'down') {
    const n = this.add.sprite(x, y, look, `${dir}0`).setOrigin(0.5, 1).setDepth(y);
    this.addSolid(x - 5, y - 4, 10, 5);
    n.look = look; this.npcs.push(n); return n;
  }
  faceTowardPlayer(n) {
    const dx = this.player.x - n.x, dy = this.player.y - n.y;
    const d = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
    n.setFrame(`${d}0`);
  }
  interact(x, y, r, fn, active = () => true, bangY = 30) { const it = { x, y, r, fn, active, bangY }; this.interacts.push(it); return it; }
  trigger(x, y, w, h, fn, active = () => true) { const t = { x, y, w, h, fn, active, fired: false }; this.triggers.push(t); return t; }

  snow(n = 130) {
    this.add.particles(0, 0, 'flake', {
      x: { min: 0, max: W }, y: -4, lifespan: 6500, speedY: { min: 14, max: 30 }, speedX: { min: -10, max: 4 },
      frequency: n, quantity: 1, alpha: { start: 0.95, end: 0.2 }, scale: { min: 0.7, max: 1.2 },
    }).setScrollFactor(0).setDepth(9000);
  }
  poof(x, y, key = 'star', n = 14) {
    const e = this.add.particles(x, y, key, { speed: { min: 25, max: 85 }, lifespan: 650, scale: { start: 1.3, end: 0 }, emitting: false }).setDepth(9400);
    e.explode(n); this.time.delayedCall(900, () => e.destroy());
  }

  // Camina hasta un punto ignorando el control del jugador
  walkTo(x, y) { return new Promise((res) => { this.auto = { x, y, res }; }); }

  nearest() {
    let best = null, bd = 1e9;
    for (const it of this.interacts) {
      if (!it.active()) continue;
      const d = Math.hypot(this.player.x - it.x, this.player.y - it.y);
      if (d < it.r && d < bd) { best = it; bd = d; }
    }
    return best;
  }
  onAction() {
    if (!this.ready || this.frozen || ui.blocked) return;
    const it = this.nearest(); if (it) it.fn();
  }
  // Ejecuta un guion bloqueando el movimiento
  async run(fn) {
    if (this.frozen) return; this.frozen = true;
    try { await fn(); } finally { this.frozen = false; }
  }
  beginPlay() { this.ready = true; }

  update(time, delta) {
    if (!this.player) return;
    const body = this.player.body; const p = this.player;
    let vx = 0, vy = 0;
    if (this.auto) {
      const dx = this.auto.x - p.x, dy = this.auto.y - p.y; const d = Math.hypot(dx, dy);
      if (d < 2) { const r = this.auto.res; this.auto = null; r(); } else { vx = (dx / d) * SPEED * 0.8; vy = (dy / d) * SPEED * 0.8; }
    } else if (this.ready && !this.frozen && !ui.blocked) {
      const m = input.move; vx = m.x * SPEED; vy = m.y * SPEED;
    }
    body.setVelocity(vx, vy);
    if (vx || vy) {
      this.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'left' : 'right') : (vy < 0 ? 'up' : 'down');
      p.anims.play(`juan-${this.dir}`, true);
      this.stepT += delta; if (this.stepT > 320) { this.stepT = 0; audio.sfx('step'); }
    } else { p.anims.stop(); p.setFrame(`${this.dir}0`); }
    p.setDepth(p.y);
    // indicador de interacción y disparadores
    if (this.ready && !this.frozen && !ui.blocked) {
      const it = this.nearest();
      if (it) this.bang.setPosition(it.x, it.y - it.bangY + Math.sin(time / 180) * 1.5).setVisible(true); else this.bang.setVisible(false);
      for (const t of this.triggers) {
        if (!t.active() || t.fired) continue;
        if (p.x > t.x && p.x < t.x + t.w && p.y > t.y && p.y < t.y + t.h) { t.fired = true; t.fn(); }
      }
    } else this.bang.setVisible(false);
  }

  // Transición de puerta al siguiente capítulo
  async enterDoor() {
    this.frozen = true; audio.sfx('door');
    await director.next();
  }
}
