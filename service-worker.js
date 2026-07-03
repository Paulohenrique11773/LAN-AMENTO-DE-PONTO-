/* Service worker do app de Ponto — Cariacica/ES
   Guarda o app em cache para abrir offline e permitir a instalação no celular. */
var CACHE = "ponto-cariacica-v1";
var ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-180.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(cache){ return cache.addAll(ASSETS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET"){ return; }
  var url = new URL(req.url);
  // só faz cache do próprio app (mesma origem). Chamadas externas (mapas, geocodificação,
  // IP) vão direto para a rede e falham normalmente se estiver offline.
  if(url.origin !== self.location.origin){ return; }
  e.respondWith(
    caches.match(req).then(function(cached){
      if(cached){ return cached; }
      return fetch(req).then(function(resp){
        return caches.open(CACHE).then(function(cache){
          try{ cache.put(req, resp.clone()); }catch(err){}
          return resp;
        });
      }).catch(function(){
        // se offline e não estiver em cache, devolve a página principal
        return caches.match("./index.html");
      });
    })
  );
});
