import { fileURLToPath, URL } from 'node:url';
import { cpSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeProjectPages } from './scripts/project-pages';

export default defineConfig(({ mode }) => ({
  base: '/',
  server: { watch: { ignored: ['**/.verify/**'] } },
  plugins: [
    react(),
    {
      name: 'portfolio-public-files',
      apply: 'build',
      writeBundle(options) {
        if (!options.dir) {
          throw new Error('A portfolio build needs an output directory.');
        }
        // Vite's default public folder copy also includes ignored local exports.
        const source = resolve('public');
        cpSync(source, options.dir, {
          recursive: true,
          filter(path) {
            const name = relative(source, path).split(sep).join('/');
            return name !== 'models' && name !== 'media/kampung' && name !== 'media/synced/.sync-cache.json';
          },
        });
        if (mode === 'candidate') {
          writeProjectPages(options.dir);
        }
      },
    },
  ],
  build: {
    copyPublicDir: false,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        hire: fileURLToPath(new URL('./hire/index.html', import.meta.url)),
      },
    },
  },
}));
