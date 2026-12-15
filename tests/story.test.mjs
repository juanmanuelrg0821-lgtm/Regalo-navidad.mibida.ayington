// Pruebas rápidas de contenido: verifican que los textos exactos y el orden de los recuerdos no se rompan.
import assert from 'node:assert/strict';
import { CHAPTERS, GAME_TITLE, RELOJ, LIBRO, EPILOGO } from '../src/config/story.js';
import { ORDER, TRACKS } from '../src/config/game.js';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

assert.equal(GAME_TITLE, 'Regalo de navidad de mí para tu con mucho amor');
assert.equal(CHAPTERS.intro.title, 'Regalo de navidad de mí para tu con mucho amor');
assert.equal(CHAPTERS.zapatos.title, 'En tus zapatos de Santiago Cruz');
assert.equal(CHAPTERS.reloj.title, 'Qué película mierda es La Empleada');
assert.equal(CHAPTERS.libro.title, 'Mido 1.85 y compré un libro de literatura feminista');
assert.equal(CHAPTERS.epilogo.title, 'El título del epílogo es la palabra que más dijimos en el año');

assert.equal(RELOJ.finalText, 'Odio separarme de ti, tener que despedirme, tener que colgarte para irme a dormir y saber que no podré estar contigo todos los días en los que quisiera estarlo, pero por eso mismo, valoro cada segundo que paso a tu lado.');
assert.equal(RELOJ.memories.length, 6);

assert.deepEqual(LIBRO.memories.map((m) => m.id), ['fiesta', 'primera-cita', 'llamada', 'san-valentin', 'noviazgo', 'honduras', 'punta-cana', 'amor-amistad', 'presente']);
assert.equal(new Set(LIBRO.memories.map((m) => m.scene)).size, 9);

assert.equal(EPILOGO.lights.length, 7);
assert.equal(EPILOGO.finalParagraphs, `He pasado todo este tiempo buscando tres regalos para ti. Algo que pudieras abrir, tocar y conservar. Pero al llegar aquí entendí que estaba buscando algo mucho más grande.

Este es nuestro primer diciembre juntos. Y no quiero que sea el único. Quiero que sean tantos como la vida nos permita compartir.`);
assert.equal(EPILOGO.finalLine, 'Te amo, corazoncito.');

for (const id of ORDER) {
  assert.ok(TRACKS[id], `falta la pista de ${id}`);
  assert.ok(existsSync(join(root, 'public', TRACKS[id])), `no existe el archivo de audio ${TRACKS[id]}`);
}
console.log('Pruebas de contenido: todo en orden');
