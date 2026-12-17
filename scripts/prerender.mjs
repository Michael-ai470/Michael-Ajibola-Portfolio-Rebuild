// Runs after `vite build`. Renders the home page and every case study with the same markup code the
// browser uses (src/page-home.js, src/page-case.js) and writes it into the built HTML files, so each
// page's text, links and images are in the HTML itself. Search engines, AI tools such as Gemini,
// link previews and readers without JavaScript then see the whole page, not an empty shell.
// In the browser, the scripts render the same markup again and bring it to life.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');
const server = await createServer({ root, configFile: resolve(root, 'vite.config.js'), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });

try {
  const { homeMarkup } = await server.ssrLoadModule('/src/page-home.js');
  const { caseMarkup } = await server.ssrLoadModule('/src/page-case.js');
  const { cases } = await server.ssrLoadModule('/vite.config.js');

  const pages = [['dist/index.html', homeMarkup()], ...cases.map((c) => [`dist/work/${c}/index.html`, caseMarkup(c)])];
  for (const [file, markup] of pages) {
    const path = resolve(root, file);
    const html = readFileSync(path, 'utf8');
    if (!html.includes('<div id="app"></div>')) throw new Error(`no empty #app in ${file}`);
    writeFileSync(path, html.replace('<div id="app"></div>', `<div id="app">${markup}</div>`));
    console.log(`prerendered ${file} (${Math.round(markup.length / 1024)} KB of markup)`);
  }
} finally {
  await server.close();
}
