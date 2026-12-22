// Genera dist/sw.js tras el build, con la lista exacta de archivos a guardar.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const worker = `
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const fromCache = () => caches.match(e.request, { ignoreSearch: true, ignoreVary: true });
  // Las páginas se piden primero a la red, para recibir las actualizaciones
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(fromCache));
    return;
  }
  e.respondWith(fromCache().then((hit) => hit || fetch(e.request)));
});
`;

export default function serviceWorker() {
  let base = '';
  return {
    name: 'service-worker',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/$/, '');
      },
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const hash = createHash('sha256');
        const files = [];
        const entries = await readdir(root, { recursive: true, withFileTypes: true });
        for (const entry of entries.filter((e) => e.isFile())) {
          const path = join(entry.parentPath, entry.name);
          const name = relative(root, path).split(sep).join('/');
          if (name === 'sw.js' || name === 'og-v2.png' || name.startsWith('_')  && !name.startsWith('_astro/')) continue;
          files.push({ name, content: await readFile(path) });
        }
        files.sort((a, b) => a.name.localeCompare(b.name));
        for (const f of files) hash.update(f.name).update(f.content);
        const urls = files.map((f) => `${base}/${f.name.replace(/index\.html$/, '')}`);
        const head = `const CACHE = 'tonos-${hash.digest('hex').slice(0, 10)}';\nconst FILES = ${JSON.stringify(urls)};\n`;
        await writeFile(join(root, 'sw.js'), head + worker);
      },
    },
  };
}
