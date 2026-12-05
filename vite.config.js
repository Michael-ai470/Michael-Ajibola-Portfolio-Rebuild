import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Home page plus one real page per case study, so each has its own URL (/work/<slug>/).
const cases = ['mide-shotzx', 'el-global', 'sofia', 'motion-kit', 'voiceledger'];

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ...Object.fromEntries(cases.map((c) => [c, resolve(import.meta.dirname, `work/${c}/index.html`)])),
      },
    },
  },
});
