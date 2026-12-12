// 화면은 늘 최신으로 받아오고(네트워크 먼저), 인터넷이 끊겼을 때만 저장해 둔 화면을 보여줌. 약·병원 정보(/api)는 저장하지 않음.
const C = 'yak-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['/', '/offline.html', '/er', '/mybox']).catch(() => {}))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname.startsWith('/_vercel/')) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('/offline.html'))));
  }
});
// 약 상자 알림(회수·사용기한) 표시 — 서버가 하루 한 번 보냄
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '이 약, 어디 있지?', { body: d.body || '약 상자를 확인해 주세요.', icon: '/icon-192.png', badge: '/icon-192.png', tag: d.tag || 'yak', data: { url: d.url || '/mybox' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/mybox', location.origin).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { for (const w of ws) { if (w.url.startsWith(location.origin) && 'focus' in w) { w.navigate(url); return w.focus(); } } return clients.openWindow(url); }));
});
