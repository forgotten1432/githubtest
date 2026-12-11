// Üst klasördeki Kartlık önbelleği bu sayfayı tutmasın: istekler doğrudan ağa gider.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
