import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: {
        index: 'src/index.ts',
        rite: 'src/rite/index.ts',
        botanical: 'src/botanical/index.ts',
        skein: 'src/skein/index.ts',
      },
      formats: ['es', 'cjs'],
      fileName: (format, name) => `${name}.${format === 'es' ? 'js' : 'cjs'}`,
      cssFileName: 'uis',
    },
    rollupOptions: {
      external: [
        /^react(?:\/.*)?$/,
        /^react-dom(?:\/.*)?$/,
        'lucide-react',
        'chart.js',
        'react-chartjs-2',
        'fast-average-color',
        /^highlight\.js(?:\/.*)?$/,
      ],
    },
  },
});
