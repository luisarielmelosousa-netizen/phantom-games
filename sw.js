const CACHE="phantom-games-v12";
const ASSETS=["./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./parkour-smilephantom.html","./corrida-smilephantom.html","./smilephantom-rpg.html","./mansao-vasconcelos.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  const game=url.pathname.endsWith("parkour-smilephantom.html")?"./parkour-smilephantom.html":url.pathname.endsWith("corrida-smilephantom.html")?"./corrida-smilephantom.html":url.pathname.endsWith("smilephantom-rpg.html","mansao-vasconcelos.html")?"./smilephantom-rpg.html":null;
  if(e.request.mode==="navigate" || url.pathname.endsWith("phantom-games.html") || game || url.pathname.endsWith("/phantom-games/")){
    const key=game||"./phantom-games.html";
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{
      if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c));}
      return r;
    }).catch(()=>caches.match(key)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
