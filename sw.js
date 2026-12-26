const name='velos-pedya-247-live-code-updates',files=["save-guard-v2.js","save-guard.js","item185-armor.png","cars-186-c.png","obstacles-186-b.png","update-244.jpg","update-39.jpg","item185-crystal.png","update-1819.jpg","update-1818.jpg","update-201.jpg","update-41.jpg","update-25.jpg","cocoa241.svg","worlds-187.jpg","update-26.jpg","update-28.jpg","update-212.jpg","infinity213.svg","armor212.svg","item-decoy.png","item-luck.png","update-185.jpg","cars-186-f.png","update-243.jpg","update-200.jpg","roof245.css","update-242.jpg","update-221.jpg","update-37.jpg","update-42.jpg","update-187.jpg","update-1811.jpg","item185-med.png","laboratory-poster.jpg","pack3.svg","update-234.jpg","update-1824.jpg","update-211.jpg","item-points.png","update-189.jpg","cars-186-e.png","update-1820.jpg","update-235.jpg","winter247.css","update-43.jpg","heart213.svg","experiment-2-poster.jpg","blaster213.svg","update-183.jpg","minis247.css","update-1810.jpg","item185-energy.png","update-40.jpg","item-med.png","item185-decoy.png","item185-points.png","pack2.svg","update-230g.jpg","update-1814.jpg","worlds-186.jpg","update-1827.jpg","bag247.css","fortress241.svg","update-238.jpg","update-182.jpg","update-239.jpg","wings214.svg","update-27.jpg","update-24.jpg","item185-key.png","cars-186-d.png","update-18.jpg","cars-186.png","worlds-185.jpg","update-21.jpg","update-190.jpg","update-1822.jpg","obstacles-186-a.png","shop-poster.jpg","item-key.png","update-237.jpg","cars-186-b.png","update-1825.jpg","frost241.svg","item185-guard.png","index.html","item-spring.png","pedya-run-100.png","update-240.jpg","update-245.jpg","update-1828.jpg","velos-run-100.png","pedya-poses.png","item-guard.png","update-232.jpg","star213.svg","update-1823.jpg","item-crystal.png","update-1816.jpg","cookie241.svg","update-181-first.jpg","update-36.jpg","update-1815.jpg","update-213.jpg","update-1826.jpg","update-210.jpg","update-233.jpg","update-247.jpg","item-energy.png","winter.js","frost247.svg","item185-spring.png","worlds-188.jpg","update-231.jpg","item185-gun.png","costume242.png","update-186.jpg","update-1813.jpg","pack1.svg","update-220.jpg","outfits245.css","update-1821.jpg","item-gun.png","velos-poses.png","update-38.jpg","item185-chest.png","update-236.jpg","update-1812.jpg","item-armor.png","update-1817.jpg","winter.css","npc-1821.png","update-191.jpg","worlds-1810.jpg","update-246.jpg","update-188.jpg","item185-luck.png","update-181.jpg","costumes.js","update-184.jpg","update-192.jpg"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 for(let i=0;i<files.length;i+=6)await c.addAll(files.slice(i,i+6));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith('.mp4'))return;
 const key=u.pathname.endsWith('/')?'index.html':u.href.slice(self.registration.scope.length).split('?')[0];
 if(!files.includes(key))return;
 // Code and navigation prefer the newest release; offline play uses the cached copy.
 if(/\.(html|js|css)$/.test(key)){
  e.respondWith(caches.open(name).then(async c=>{
   try{const response=await fetch(e.request,{cache:'no-cache'});if(response.ok){await c.put(key,response.clone());return response}}catch{}
   return (await c.match(key))||fetch(e.request);
  }));return;
 }
 e.respondWith(caches.open(name).then(async c=>(await c.match(key))||fetch(e.request)));
});
