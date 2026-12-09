import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Home page plus one real page per case study, so each has its own URL (/work/<slug>/).
const cases = ['el-global', 'mide-shotzx', 'slazor', 'sofia', 'winter-store', 'voiceledger', 'motion-kit'];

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
