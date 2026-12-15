var V="ledger-v15";
var FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return Promise.all(FILES.map(function(f){return fetch(f,{cache:"reload"}).then(function(r){if(r.ok)return c.put(f,r)})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  if(new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(e.request.url,{cache:"no-cache"}).then(function(r){
      if(r.ok){var c=r.clone();caches.open(V).then(function(ch){ch.put(e.request,c)})}
      return r;
    }).catch(function(){
      return caches.match(e.request).then(function(m){return m||caches.match("./index.html")});
    })
  );
});
