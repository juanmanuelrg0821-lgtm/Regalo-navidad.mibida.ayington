import { defineConfig } from 'vite';

// base './' hace que TODAS las rutas (audio, fuentes, scripts) sean relativas.
// Así el juego funciona igual en https://usuario.github.io/nombre-repo/ que en un dominio propio.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', chunkSizeWarningLimit: 2000 },
  server: { host: true, port: 5173 },
});
