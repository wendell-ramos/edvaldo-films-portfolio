import assert from 'node:assert/strict';
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { publicFiles } from './public-files.js';
import { securityHeaders } from './security-headers.js';

const preview = process.env.PAGES_PREVIEW === 'true';
const html = readFileSync('dist/index.html', 'utf8');
assert.equal(html.includes('<meta name="robots" content="noindex"'), preview, 'Indexação incorreta');
assert.ok(html.includes('id="works"') && html.includes('id="contact"'), 'HTML incompleto');

const expected = new Set(['index.html', ...publicFiles()]);
if (!preview) expected.add('_headers');
const assets = readdirSync('dist/assets');
for (const asset of assets) {
  assert.match(asset, /^[\w-]+-[\w-]{8}\.(js|css|woff2)$/, 'Asset sem versão ou tipo inesperado: ' + asset);
  expected.add('assets/' + asset);
}
for (const type of ['js', 'css']) {
  assert.ok(assets.some(file => file.endsWith('.' + type) && html.includes('./assets/' + file)),
    'Referência de ' + type + ' ausente');
}
for (const entry of readdirSync('dist', { recursive: true })) {
  const path = entry.replaceAll('\\', '/');
  const file = lstatSync('dist/' + path);
  if (file.isDirectory() && ['assets', 'media'].includes(path)) continue;
  assert.ok(file.isFile() && expected.delete(path), 'Arquivo indevido: ' + path);
  assert.ok(file.size > 0, 'Arquivo vazio: ' + path);
}
assert.equal(expected.size, 0, 'Arquivos ausentes: ' + [...expected].join(', '));
if (!preview) {
  const rules = readFileSync('dist/_headers', 'utf8').split('\n\n')[0].split('\n');
  assert.equal(rules[0], '/*');
  for (const [name, value] of Object.entries(securityHeaders)) {
    assert.ok(rules.includes('  ' + name + ': ' + value), 'Cabeçalho ausente: ' + name);
  }
}
console.log('Build validado:', preview ? 'GitHub Pages' : 'Cloudflare');
