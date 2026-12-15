import Phaser from 'phaser';
import { buildCharacterTextures } from '../art/chars.js';
import { buildPropTextures } from '../art/props.js';
import { buildGrounds } from '../art/grounds.js';

// Genera todo el pixel art por código (no hay imágenes externas) y pasa al menú
export class Boot extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    buildCharacterTextures(this);
    buildPropTextures(this);
    buildGrounds(this);
    this.scene.start('Menu');
    window.dispatchEvent(new Event('rn-ready'));
  }
}
