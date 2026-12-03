
import { defineConfig } from 'vite';
import { resolve } from 'path';
import injectHTML from 'vite-plugin-html-inject';
import FullReload from 'vite-plugin-full-reload';
import SortCss from 'postcss-sort-media-queries';

export default defineConfig(({ command }) => ({
  root: 'src/public',
  publicDir: false,
  base: command === 'serve' ? '/' : '/goit-js-hw-10/',

  build: {
    sourcemap: true,
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(process.cwd(), 'src/public/index.html'),
        timer: resolve(process.cwd(), 'src/public/01.timer.html'),
        snackbar: resolve(process.cwd(), 'src/public/02-snackbar.html'),
      },
    },
  },

  plugins: [
    injectHTML(),
    FullReload(['./src/public/**/*.html']),
    SortCss({ sort: 'mobile-first' }),
  ],
}));
