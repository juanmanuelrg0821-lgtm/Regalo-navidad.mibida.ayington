import { TRACKS } from '../config/game.js';

// Música (HTMLAudio + WebAudio para poder hacer fade también en iPhone) y efectos de sonido sintetizados.
class AudioSystem {
  constructor() {
    this.ctx = null; this.master = null; this.musicGain = null; this.sfxGain = null;
    this.els = {}; this.nodes = {}; this.current = null;
    this.volume = 0.8; this.muted = false; this.unlocked = false;
    try { const v = localStorage.getItem('rn-vol'); if (v !== null) this.volume = Math.min(1, Math.max(0, parseFloat(v))); this.muted = localStorage.getItem('rn-mute') === '1'; } catch (e) { /* ignorar */ }
    this.log = [];
  }

  // Debe llamarse dentro de un gesto del usuario (clic / toque / tecla)
  unlock() {
    if (this.unlocked) { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); return; }
    this.unlocked = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain(); this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain(); this.sfxGain.gain.value = 0.5; this.sfxGain.connect(this.master);
    this.applyVolume();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    // Crear los 5 elementos y «desbloquearlos» para que iOS permita reproducirlos luego sin gesto
    for (const [k, url] of Object.entries(TRACKS)) {
      const el = new Audio(); el.src = url; el.loop = true; el.preload = 'auto'; el.setAttribute('playsinline', '');
      let node = null, gain = null;
      try { node = this.ctx.createMediaElementSource(el); gain = this.ctx.createGain(); gain.gain.value = 0; node.connect(gain); gain.connect(this.musicGain); } catch (e) { /* fallback abajo */ }
      this.els[k] = el; this.nodes[k] = gain;
      const p = el.play(); if (p && p.then) p.then(() => { if (this.current !== k) el.pause(); }).catch(() => {});
    }
  }

  applyVolume() {
    if (!this.master) return;
    this.master.gain.value = this.muted ? 0 : this.volume;
  }
  setVolume(v) { this.volume = v; try { localStorage.setItem('rn-vol', String(v)); } catch (e) { /* ignorar */ } this.applyVolume(); }
  setMuted(m) { this.muted = m; try { localStorage.setItem('rn-mute', m ? '1' : '0'); } catch (e) { /* ignorar */ } this.applyVolume(); }

  fade(gainNode, el, to, secs, onEnd) {
    const start = performance.now(); const from = gainNode ? gainNode.gain.value : el.volume;
    const step = () => {
      const k = Math.min(1, (performance.now() - start) / (secs * 1000));
      const v = from + (to - from) * k;
      if (gainNode) gainNode.gain.value = v; else el.volume = Math.max(0, Math.min(1, v * (this.muted ? 0 : this.volume)));
      if (k < 1) requestAnimationFrame(step); else if (onEnd) onEnd();
    };
    step();
  }

  // Cambia de pista con fade out de la anterior y fade in de la nueva
  play(key) {
    if (this.current === key) return;
    const prev = this.current; this.current = key; this.log.push(key);
    if (prev && this.els[prev]) { const pe = this.els[prev]; this.fade(this.nodes[prev], pe, 0, 1.2, () => { if (this.current !== prev) pe.pause(); }); }
    const el = this.els[key]; if (!el) return;
    try { el.currentTime = 0; } catch (e) { /* ignorar */ }
    if (this.nodes[key]) this.nodes[key].gain.value = 0; else el.volume = 0;
    const p = el.play(); if (p && p.catch) p.catch(() => {});
    this.fade(this.nodes[key], el, 1, 2.0);
  }
  stop() {
    const prev = this.current; this.current = null;
    if (prev && this.els[prev]) { const pe = this.els[prev]; this.fade(this.nodes[prev], pe, 0, 1.0, () => { if (this.current !== prev) pe.pause(); }); }
  }

  // ---- efectos de sonido sintetizados ----
  tone(freq, dur, type = 'square', vol = 0.25, slideTo = null, delay = 0) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.sfxGain); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  sfx(name) {
    this.log.push('sfx:' + name);
    if (!this.ctx) return;
    switch (name) {
      case 'pick': this.tone(660, 0.1, 'square', 0.2); this.tone(990, 0.16, 'square', 0.2, null, 0.08); break;
      case 'select': this.tone(520, 0.06, 'square', 0.15); break;
      case 'confirm': this.tone(440, 0.08, 'square', 0.2); this.tone(660, 0.1, 'square', 0.2, null, 0.07); break;
      case 'bad': this.tone(220, 0.18, 'sawtooth', 0.2, 150); break;
      case 'good': [523, 659, 784].forEach((f, i) => this.tone(f, 0.14, 'triangle', 0.25, null, i * 0.08)); break;
      case 'door': this.tone(180, 0.25, 'sawtooth', 0.2, 90); this.tone(120, 0.3, 'triangle', 0.25, 60, 0.12); break;
      case 'open': [392, 523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, 'triangle', 0.22, null, i * 0.07)); break;
      case 'item': [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.22, 'square', 0.18, null, i * 0.1)); break;
      case 'complete': [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.28, null, i * 0.12)); break;
      case 'talk': this.tone(300 + Math.random() * 60, 0.04, 'square', 0.08); break;
      case 'swap': this.tone(400, 0.05, 'square', 0.15); this.tone(500, 0.05, 'square', 0.15, null, 0.05); break;
      case 'light': this.tone(880, 0.35, 'sine', 0.25, 1760); this.tone(1320, 0.4, 'sine', 0.15, null, 0.1); break;
      case 'portal': this.tone(200, 0.6, 'sine', 0.25, 900); break;
      case 'step': this.tone(120, 0.03, 'square', 0.04); break;
      default: break;
    }
  }
}

export const audio = new AudioSystem();
