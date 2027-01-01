/* KPICS 1.0.1 — flat package, network-first navigation */
const PREFIX = 'kpics-';
const CACHE = 'kpics-v1.0.1-flat';
const ROOT = self.registration.scope;
const INDEX = new URL('index.html', ROOT).href;
const ASSETS = ['index.html','manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install', event => {
  // Do not depend on obsolete assets/ or vendor/ directories.
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith(PREFIX)&&key!==CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||!url.href.startsWith(ROOT))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const res=await fetch(req,{cache:'no-cache'});
        if(res.ok){ await cache.put(INDEX,res.clone()); return res; }
        return res;
      }catch(err){
        return (await cache.match(INDEX))||Response.error();
      }
    })());
    return;
  }
  // Only cache the assets that belong to the new flat distribution.
  if(!ASSETS.includes(url.href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const res=await fetch(req,{cache:'no-cache'});
      if(res.ok)await cache.put(req,res.clone());
      return res;
    }catch(err){return (await cache.match(req))||Response.error()}
  })());
});
