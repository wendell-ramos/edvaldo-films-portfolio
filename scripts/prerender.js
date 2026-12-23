import { readFile, writeFile } from 'node:fs/promises';
import { copyPublicFiles } from './public-files.js';
import { securityHeaders } from './security-headers.js';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { build } from 'vite';

// Keep the server bundle out of the static site served by Cloudflare.
await build({
  build: {
    ssr: 'src/App.jsx',
    outDir: 'node_modules/.vite/portfolio-ssr',
    rollupOptions: { output: { entryFileNames: 'app.mjs' } },
  },
});
const { default: App } = await import('../node_modules/.vite/portfolio-ssr/app.mjs');
let html = await readFile('dist/index.html', 'utf8');
if (process.env.PAGES_PREVIEW === 'true') {
  html = html.replace('</head>', '<meta name="robots" content="noindex" /></head>');
}
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error('Raiz do portfólio não encontrada.');
const markup = renderToString(createElement(App));
await copyPublicFiles();
if (process.env.PAGES_PREVIEW !== 'true') {
  const rules = Object.entries(securityHeaders).map(([name, value]) => '  ' + name + ': ' + value);
  // Only Vite's fingerprinted bundles live under /assets/. Media URLs are reused.
  await writeFile('dist/_headers', [
    '/*', ...rules, '',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n'));
}
await writeFile('dist/index.html', html.replace(root, () => `<div id="root">${markup}</div>`));
