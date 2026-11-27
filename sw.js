var C='balance-v4';
var F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){
  return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){return c.put(u,r)})}))
 }));
 self.skipWaiting();
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));
 self.clients.claim();
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(
  fetch(e.request.url,{cache:'no-cache'}).then(function(r){
   var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)});return r
  }).catch(function(){return caches.match(e.request)})
 );
});
