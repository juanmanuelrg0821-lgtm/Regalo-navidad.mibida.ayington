// Teclado + controles táctiles (joystick y botón A)
class InputSystem {
  constructor() {
    this.keys = {}; this.touch = { x: 0, y: 0 }; this.listeners = new Set(); this.keyListeners = new Set(); this.ready = false;
  }
  init() {
    if (this.ready) return; this.ready = true;
    const MOVE = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', a: 'l', d: 'r', w: 'u', s: 'd', A: 'l', D: 'r', W: 'u', S: 'd' };
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' && e.target.type === 'range')) return;
      if (MOVE[e.key]) { this.keys[MOVE[e.key]] = true; e.preventDefault(); }
      if (e.key === ' ' || e.key === 'e' || e.key === 'E' || e.key === 'Enter') {
        if (e.target && e.target.tagName === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return; // deja que los botones reaccionen solos
        e.preventDefault(); if (!e.repeat) this.emit();
      }
      this.keyListeners.forEach((fn) => fn(e));
    });
    window.addEventListener('keyup', (e) => { if (MOVE[e.key]) this.keys[MOVE[e.key]] = false; });
    window.addEventListener('blur', () => { this.keys = {}; this.touch = { x: 0, y: 0 }; });

    const isTouch = (navigator.maxTouchPoints > 0) || window.matchMedia('(pointer: coarse)').matches;
    const setTouch = () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); window.dispatchEvent(new Event('resize')); } };
    if (isTouch) setTouch();
    window.addEventListener('touchstart', setTouch, { passive: true, once: true });

    const joy = document.getElementById('joy'); const knob = document.getElementById('knob');
    let pid = null; const R = 46;
    const upd = (e) => {
      const b = joy.getBoundingClientRect(); let dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
      const d = Math.hypot(dx, dy); if (d > R) { dx = (dx / d) * R; dy = (dy / d) * R; }
      knob.style.transform = `translate(${dx}px,${dy}px)`;
      const m = Math.hypot(dx, dy) / R; this.touch = m < 0.25 ? { x: 0, y: 0 } : { x: dx / R, y: dy / R };
    };
    joy.addEventListener('pointerdown', (e) => { pid = e.pointerId; joy.setPointerCapture(pid); upd(e); e.preventDefault(); });
    joy.addEventListener('pointermove', (e) => { if (e.pointerId === pid) upd(e); });
    const end = (e) => { if (e.pointerId === pid) { pid = null; knob.style.transform = ''; this.touch = { x: 0, y: 0 }; } };
    joy.addEventListener('pointerup', end); joy.addEventListener('pointercancel', end);
    const a = document.getElementById('abtn');
    a.addEventListener('pointerdown', (e) => { e.preventDefault(); this.emit(); });
  }
  get move() {
    let x = (this.keys.r ? 1 : 0) - (this.keys.l ? 1 : 0), y = (this.keys.d ? 1 : 0) - (this.keys.u ? 1 : 0);
    if (!x && !y) { x = this.touch.x; y = this.touch.y; }
    const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
    return { x, y };
  }
  emit() { [...this.listeners].forEach((fn) => fn()); } // copia: un oyente nuevo no recibe la pulsación que lo creó
  onAction(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  onKey(fn) { this.keyListeners.add(fn); return () => this.keyListeners.delete(fn); }
}
export const input = new InputSystem();
