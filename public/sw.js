// Central do Assinante Megalink: guarda a central para abrir rápido e funcionar mesmo com a internet instável.
// Busca sempre a versão mais nova primeiro; usa a cópia guardada só se estiver sem conexão.
const VERSAO = 'megalink-central-v2';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png', './logo-branco.png', './logo-marinho.png', './favicon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => { const copia = res.clone(); caches.open(VERSAO).then(c => c.put(r, copia)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
