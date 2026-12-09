const C="dilkocu-v15";
const F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","qr.png","css/app.css","js/util.js","js/i18n.js","js/i18n-more.js","js/expl-i18n.js","js/pack-de.js","js/vocab-de-more.js","js/cards-de.js","js/content-de-more.js","js/kurs-de.js","js/audio-de.js","js/stories-de.js","js/app.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F);
  /* ses dosyalarını arka planda önbelleğe al: internetsiz de çalışsın */
  try{const t=await (await fetch("js/audio-de.js")).text();const hs=JSON.parse(t.slice(t.indexOf("["),t.lastIndexOf("]")+1));for(let i=0;i<hs.length;i+=20)await Promise.all(hs.slice(i,i+20).map(h=>c.add("audio/de/"+h+".mp3").catch(()=>{})))}catch(e){}}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
