const prefix='ruang-korea-v';
const version=prefix+'9';
const root=new URL('./',self.location.href);
const files=['index.html','style.css?v=9','materi.js','bedah-materi.js?v=9','aturan-materi.js?v=7',
 'contoh-aturan.js?v=7','kcenter.js?v=7','fungsi.js?v=9','bedah.js?v=9','latihan.js',
 'app.js?v=9','ruang-latihan.js?v=3','study-tools.js?v=9','studio.js?v=9','seoul.png',
 'app.webmanifest','seal192.png','seal512.png'];
const urls=files.map(path=>new URL(path,root).href);
self.addEventListener('install',event=>event.waitUntil(
 caches.open(version).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const path=new URL(req.url);
 const home=req.mode==='navigate'&&[root.href,urls[0]].includes(path.origin+path.pathname);
 if(!home&&!urls.includes(req.url))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  try{
   const response=await fetch(req);
   if(response.ok)return response;
   return await cache.match(home?urls[0]:req)||response;
  }catch{
   return await cache.match(home?urls[0]:req)||Response.error();
  }
 })());
});
