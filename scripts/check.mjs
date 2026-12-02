import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const root = resolve(import.meta.dirname, '../dist');
// Every authored page: the home page and each product page (the built apps under them aren't ours to check).
for (const page of ['index.html', 'xlive/index.html']) {
const dir = resolve(root, page, '..');
const html = await readFile(resolve(root, page), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate HTML ids');
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(ids.includes(url.slice(1)), `Missing anchor: ${url}`);
  else if (/^\.\.?\//.test(url) && !/^\.\.?\/$/.test(url)) await access(resolve(dir, url.replace(/[?#].*$/, '')));
  else if (/^https?:/.test(url)) assert.equal(new URL(url).protocol, 'https:');
}
assert(/<title>[^<]*open\[flow\][^<]*<\/title>/.test(html), 'Missing site title naming open[flow]');
assert(!/https?:[^"\s]+\.(?:css|js|woff2?)/.test(html), 'Unexpected remote runtime asset');
const css = await readFile(resolve(root, 'styles.css'), 'utf8');
for (const [, url] of css.matchAll(/url\(['"]?(\.\/[^)'"]+)['"]?\)/g)) await access(resolve(root, url));
for (const [, script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(script);
}
// apps.json is the family registry each app reads for its More from open[flow] links.
const family = JSON.parse(await readFile(resolve(root, 'apps.json'), 'utf8'));
for (const app of family.apps) {
  assert(app.id && app.name && app.line && app.page, `apps.json: ${app.id ?? '?'} needs id, name, line and page`);
  for (const d of app.downloads ?? []) assert(d.label && (d.url || (d.asset && app.release)), `apps.json: ${app.id} download ${d.label ?? '?'} needs a url, or an asset pattern and a release repo`);
}
console.log('Static site checks passed: local assets, section links, unique ids, metadata and apps.json.');
