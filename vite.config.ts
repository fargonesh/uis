import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const src = (p: string) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

// Docs + showcase site. The library is consumed from source through aliases,
// exactly as a user would import it from the published package.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@fargone\/uis\/rite$/, replacement: src('rite/index.ts') },
      { find: /^@fargone\/uis\/botanical$/, replacement: src('botanical/index.ts') },
      { find: /^@fargone\/uis\/skein$/, replacement: src('skein/index.ts') },
      { find: /^@fargone\/uis\/style\.css$/, replacement: src('styles.css') },
      { find: /^@fargone\/uis\/botanical\/gradient\.webp$/, replacement: src('botanical/images/gradient.webp') },
      { find: /^@fargone\/uis$/, replacement: src('index.ts') },
    ],
  },
  build: { outDir: 'site-dist', chunkSizeWarningLimit: 1600 },
  server: { port: 5173 },
});
