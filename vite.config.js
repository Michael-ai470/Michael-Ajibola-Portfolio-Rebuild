import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Home page plus one real page per case study, so each has its own URL (/work/<slug>/).
export const cases = ['el-global', 'mide-shotzx', 'slazor', 'sofia', 'winter-store', 'voiceledger', 'motion-kit'];

// Fonts in every page's <head>: the @font-face rules (font-display: block, so no stand-in font is
// ever drawn) and preload hints for the faces the first screen uses, so they download straight away.
const PRELOAD = ['syne-800-latin', 'syne-700-latin', 'syne-600-latin', 'montserrat-400-latin', 'montserrat-500-latin', 'montserrat-600-latin'];
const fontsInHead = () => ({
  name: 'fonts-in-head',
  transformIndexHtml(html) {
    const faces = readFileSync(resolve(import.meta.dirname, 'src/fonts.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//, '').trim();
    const tags = PRELOAD.map((f) => `    <link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin />`).join('\n');
    return html.replace('</head>', `${tags}\n    <style>${faces}</style>\n  </head>`);
  },
});

export default defineConfig({
  plugins: [fontsInHead()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        ...Object.fromEntries(cases.map((c) => [c, resolve(import.meta.dirname, `work/${c}/index.html`)])),
      },
    },
  },
});
