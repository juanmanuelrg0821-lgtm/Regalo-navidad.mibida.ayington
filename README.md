# Regalo de navidad de mí para tu con mucho amor

Videojuego 2D en pixel art hecho con Phaser 3 + Vite. Se juega en el navegador (computador y celular), sin instalar nada, y se publica gratis en GitHub Pages.

Esta guía asume que no sabes programar. Sigue los pasos en orden.

---

## 1. Qué contiene el proyecto

| Carpeta o archivo | Para qué sirve |
|---|---|
| `src/config/story.js` | **Todos los textos del juego** (diálogos, títulos, los nueve recuerdos, mensajes). Aquí editas lo que quieras. |
| `src/config/game.js` | Qué canción suena en cada capítulo y otros ajustes técnicos. |
| `public/assets/audio/` | Las cinco canciones. |
| `src/scenes/` | Un archivo por capítulo (Intro, Zapatos, Reloj, Libro, Epilogo) y el menú. |
| `src/minigames/book.js` | El minijuego de ordenar las nueve páginas. |
| `src/art/` | Todo el pixel art, dibujado por código: personajes, objetos, escenarios y las nueve escenas animadas de los recuerdos. |
| `src/systems/` | Diálogos, audio, controles, guardado y transiciones. |
| `.github/workflows/deploy.yml` | La receta que publica el juego automáticamente en GitHub Pages. |
| `tests/story.test.mjs` | Prueba que verifica que los textos exactos no se hayan alterado. |

Las canciones están asociadas así:

| Capítulo | Archivo | Canción |
|---|---|---|
| Introducción | `intro-radio-bershy.mp3` | Radio (Bershy) |
| Zapatos | `cap1-the-only-exception.mp3` | The Only Exception (Paramore) |
| Reloj | `cap2-lago-en-el-cielo.mp3` | Lago en el cielo (Cerati) |
| Libro | `cap3-dia-de-enero.mp3` | Día de enero (Shakira) |
| Epílogo | `cap4-love-story.mp3` | Love Story (Lana Del Rey) |

---

## 2. Probarlo en tu computador (opcional, pero recomendado)

1. Entra a https://nodejs.org y descarga la versión **LTS**. Instálala aceptando todo por defecto.
2. Abre una terminal dentro de la carpeta del proyecto.
   - Windows: abre la carpeta, haz clic en la barra de direcciones, escribe `cmd` y pulsa Enter.
   - Mac: clic derecho sobre la carpeta, "Nueva terminal en la carpeta".
3. Escribe `npm install` y pulsa Enter. Tarda uno o dos minutos y solo se hace una vez.
4. Escribe `npm run dev` y pulsa Enter.
5. La terminal muestra una dirección parecida a `http://localhost:5173/`. Ábrela en el navegador y juega.
6. Para probarlo en tu iPhone: con el computador y el celular en la misma red Wi-Fi, abre en el celular la dirección que dice `Network` en la terminal.
7. Para detenerlo, pulsa `Ctrl + C` en la terminal.

Para comprobar la versión final tal como se publicará: `npm run build` y luego `npm run preview`.

Para correr las pruebas de contenido: `npm test`.

---

## 3. Publicarlo en internet con GitHub Pages

### 3.1 Crear la cuenta y el programa

1. Crea una cuenta gratuita en https://github.com.
2. Descarga **GitHub Desktop** desde https://desktop.github.com, instálalo e inicia sesión con tu cuenta.

### 3.2 Subir el proyecto

1. En GitHub Desktop: menú **File → Add local repository…** y elige la carpeta del proyecto.
2. Te dirá que no es un repositorio. Pulsa **create a repository**.
3. Ponle un nombre sin espacios, por ejemplo `regalo-navidad`. Deja el resto como está y pulsa **Create repository**.
4. Abajo a la izquierda escribe un mensaje, por ejemplo `Primera versión`, y pulsa **Commit to main**.
5. Pulsa **Publish repository**. Desmarca "Keep this code private" (GitHub Pages gratis necesita repositorio público) y pulsa **Publish repository**.

Importante: la rama debe llamarse `main`. GitHub Desktop la crea así por defecto.

### 3.3 Activar GitHub Pages

1. En github.com abre tu repositorio.
2. Ve a **Settings → Pages**.
3. En **Build and deployment → Source** elige **GitHub Actions**.
4. Ve a la pestaña **Actions**. Verás una ejecución llamada "Publicar en GitHub Pages". Espera a que termine con una marca verde (unos dos minutos). Si ya había terminado antes de activar Pages, entra a ella y pulsa **Re-run all jobs**.

### 3.4 Obtener el enlace

El enlace final tiene esta forma:

`https://TU-USUARIO.github.io/regalo-navidad/`

También aparece en **Settings → Pages** y al final de la ejecución de Actions. Ese enlace es el que le envías a Mariana. En iPhone puede abrirlo en Safari. Si quiere un icono en la pantalla de inicio: botón compartir → "Añadir a pantalla de inicio".

### 3.5 Actualizar el juego después

1. Cambia lo que quieras (textos, canciones, etc.).
2. En GitHub Desktop aparecerán los cambios. Escribe un mensaje y pulsa **Commit to main**.
3. Pulsa **Push origin**.
4. En uno o dos minutos la página se actualiza sola. Si Mariana ya tenía el juego abierto, que recargue la página.

---

## 4. Cómo cambiar cosas

**Textos.** Abre `src/config/story.js` con el Bloc de notas o cualquier editor. Todo está en español y comentado. Cada línea de diálogo tiene este formato:

`{ who: 'Juan', text: 'Lo que dice', expr: 'happy' }`

Las expresiones posibles son `neutral`, `happy`, `sad`, `surprised`, `worried` y `smug`. Los textos marcados `EXACTO` son los que pediste tal cual; no los toques.

**Los nueve recuerdos.** Están en `LIBRO.memories`. Para añadir detalles personales edita el campo `text` de cada uno. El orden de la lista es el orden cronológico correcto, así que no lo cambies. El campo `hint` es la pista corta que se ve en cada página.

**Canciones.** Reemplaza el archivo dentro de `public/assets/audio/` usando exactamente el mismo nombre, o cambia el nombre en `src/config/game.js` (sección `TRACKS`).

**Peluche de Hollow Knight.** Ver la sección de limitaciones: en la escena del San Valentín el juego dibuja un peluche genérico. Si tienes tu propio dibujo en pixel art, guárdalo como `public/assets/sprites/peluche-hollow-knight.png` y en `src/config/game.js` cambia `USE_CUSTOM_PLUSH` a `true`.

---

## 5. Controles

| | Computador | Celular |
|---|---|---|
| Moverse | Flechas o W A S D | Joystick en pantalla |
| Interactuar / avanzar texto | Barra espaciadora, E o Enter | Botón A, o tocar el cuadro de texto |
| Elegir respuesta | Teclas 1, 2, 3 o flechas + E | Tocar la opción |
| Pausa, volumen, reinicio | Esc o botón ☰ | Botón ☰ |
| Minijuego del libro | Clic en una página y luego en otra para intercambiarlas | Tocar una página y luego otra |

La música empieza al pulsar "Nueva partida" (los navegadores exigen una interacción antes de reproducir sonido).

El progreso se guarda automáticamente en el navegador al entrar a cada capítulo. Si se cierra el juego, "Continuar" retoma desde el último capítulo alcanzado, desde su inicio. El guardado es local: vive en el navegador de ese dispositivo.

---

## 6. Limitaciones conocidas

- No recibí la fotografía de ustedes. Diseñé a Juan y a Mariana solo con tu descripción escrita. Si quieres ajustar peinado, ropa o colores, está en `src/art/chars.js` (objeto `LOOKS`) y en `src/art/faces.js`.
- El peluche de Hollow Knight es un peluche genérico dibujado por mí, no el personaje. El texto del recuerdo sí dice "peluche de Hollow Knight". La opción de usar tu propio dibujo está explicada arriba.
- Los escenarios están dibujados por código, no son mapas hechos con un editor como Tiled. Funcionan igual, pero para cambiar la posición de objetos hay que editar los archivos de `src/scenes/`.
- Probé el juego completo en un Chromium automatizado en computador y con una pantalla emulada de iPhone. No lo he podido probar en un iPhone real ni en Safari real. Recomiendo hacer una vuelta completa en el celular de Mariana (o el tuyo) antes de enviarlo.
- Las canciones se reproducen desde los archivos que subiste. No incluí letras en el juego.
