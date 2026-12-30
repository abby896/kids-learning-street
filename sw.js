/* v3.56 離線快取：只攔截此遊戲的靜態資源，不快取個人資料。 */
'use strict';
const VERSION='356',BUILD='356-2',CACHE='street-offline-'+BUILD,BASE=self.registration.scope;
const CORE=["index.html","english/index.html","offline.js?v=356-2","practice-flow.js?v=355","full-backup.js?v=353","shared-wallet.js?v=353","audio/part1.js","audio/part2.js","audio/part3.js","audio/part4a.js","audio/part4b.js","audio/extra1.js","audio/extra2.js","audio/extra3.js","audio/extra4.js","audio/extra5.js","audio/extra6.js","audio/extra7.js","audio/extra8.js","audio/extra9.js","audio/extra10.js","audio/extra11.js","audio/shop-v313-1.js?v=313","audio/shop-v313-2.js?v=313","audio/shop-v313-3.js?v=313","audio/shop-v313-4.js?v=313","audio/shop-v313-5.js?v=313","audio/shop-v313-6.js?v=313","audio/shop-v313-7.js?v=313","audio/shop-v314-1.js?v=314","audio/shop-v314-2.js?v=314","audio/shop-v314-3.js?v=314","audio/shop-v314-4.js?v=314","audio/shop-v314-5.js?v=314","audio/shop-v314-6.js?v=314","audio/shop-v314-7.js?v=314","audio/shop-v314-8.js?v=314","audio/shop-v314-9.js?v=314","audio/shop-v314-10.js?v=314","sticker-complete-v39.js","art/word-art-314-1.js?v=314","art/word-art-314-2.js?v=314","art/word-art-314-3.js?v=314","art/word-art-314-4.js?v=314","art/word-art-314-5.js?v=314","art/word-art-314-6.js?v=314","art/word-art-314-7.js?v=314","art/word-art-314-8.js?v=314","art/word-art-314-9.js?v=314","art/word-art-314-10.js?v=314","art/word-art-314-11.js?v=314","art/word-art-314-12.js?v=314","art/word-art-314-13.js?v=314","art/word-art-314-14.js?v=314","art/word-art-314-15.js?v=314","park-motion.js?v=322","street-art.js?v=347","review-progress.js?v=353","english-house.js?v=1","english/stickers-v02.js","english/word-art-short-v011a.js","english/word-art-short-v011b.js","english/word-art-magic-v012a.js","english/word-art-magic-v012b.js","english/word-art-blend-v013a.js","english/word-art-pattern-v013b.js","english/word-art-pattern-v013c.js","english/word-art-pattern-v013d.js","english/word-art-pattern-v013e.js","english/word-art-pattern-v013f.js","english/word-art-original-v014.js","english/words.js?v=2","english/week16-art-1.js?v=16","english/week16-art-2.js?v=16","english/week16-art-3.js?v=16","english/week16-art-4.js?v=16","english/week16-art-5.js?v=16","english/week16-art-6.js?v=16","english/week16-art-7.js?v=16","english/week16-data.js?v=16","english/week10-art.js","english/finals-art-0.js","english/finals-art-5.js","english/finals-art-10.js","english/finals-art-15.js","english/finals-art-20.js","english/finals-art-25.js","english/finals-art-30.js","english/finals-art-35.js","english/finals-art-40.js","english/finals-art-45.js","park-motion.css?v=322","art/decor-321-arch.webp","art/decor-321-bicycle.webp","art/decor-321-birdhouse.webp","art/decor-321-climber.webp","art/decor-321-clocktower.webp","art/decor-321-foodtruck.webp","art/decor-321-fountain.webp","art/decor-321-greenhouse.webp","art/decor-321-phonebooth.webp","art/decor-321-scarecrow.webp","art/decor-321-seesaw.webp","art/decor-321-splash.webp","art/decor-321-swingframe.webp","art/decor-321-swingseat.webp","art/decor-321-telescope.webp","art/decor-321-tent.webp","art/decor-321-train.webp","art/decor-321-trampoline.webp","art/decor-321-vegetable.webp","art/decor-321-well.webp","art/decor-321-windmillblade.webp","art/decor-321-windmillbody.webp","art/decor-322-balloon.webp","art/decor-322-basketball.webp","art/decor-322-beehive.webp","art/decor-322-birdbath.webp","art/decor-322-bookexchange.webp","art/decor-322-busstop.webp","art/decor-322-cinema.webp","art/decor-322-easel.webp","art/decor-322-ferriswheel.webp","art/decor-322-flowercart.webp","art/decor-322-gazebo.webp","art/decor-322-grill.webp","art/decor-322-kite.webp","art/decor-322-maze.webp","art/decor-322-musicstage.webp","art/decor-322-newsstand.webp","art/decor-322-pirateship.webp","art/decor-322-recycling.webp","art/decor-322-ringtoss.webp","art/decor-322-soccer.webp","art/decor-322-swanboat.webp","art/decor-322-teacups.webp","art/decor-322-toolsrack.webp","art/decor-322-trafficlight.webp","art/decor-345-restroom.webp","art/decor-347-lake.webp","art/park-320-pony1.webp","art/park-320-pony2.webp","art/park-320-pony3.webp","art/park-320-shell.webp"],VOICES=["words336/0.js","words336/1.js","words336/2.js","words336/3.js","words336/4.js","words336/5.js","words336/6.js","words336/7.js","words336/8.js","words336/9.js","voices334/0.json","voices334/1.json","voices334/2.json","voices334/3.json","voices334/4.json","voices334/5.json","voices334/6.json","voices334/7.json","voices334/8.json","voices334/9.json","voices334/10.json","voices334/11.json","voices334/12.json","voices334/13.json","voices334/14.json","voices334/15.json","voices334/16.json","voices334/17.json","voices334/18.json","voices334/19.json","voices334/20.json","voices334/21.json","voices334/22.json","voices334/23.json","voices334/24.json","voices334/25.json","voices334/26.json","voices334/27.json","voices334/28.json","voices334/29.json","voices334/30.json","voices334/31.json","voices334/32.json","voices334/33.json","voices334/34.json","voices334/35.json","voices334/36.json","voices334/37.json","voices334/38.json","voices334/39.json","voices334/40.json","voices334/41.json"];
const url=p=>new URL(p,BASE).href,allowed=new Set([...CORE,...VOICES].map(url));
const rootPath=new URL(BASE).pathname;
const STAGING=CACHE+'-staging',PAGES=['index.html','english/index.html'],MIN_CORE=[...PAGES,'offline.js?v='+BUILD];
const olderCache=n=>/^street-offline-\d+(?:-\d+)?$/.test(n)&&n!==CACHE;
async function olderNames(){return (await caches.keys()).filter(olderCache).sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}))}
async function validAsset(response,request){
 if(!response||!response.ok)return false;
 if(canonical(request))return goodHtml(response);
 const type=response.headers.get('content-type')||'',p=new URL(request.url).pathname;
 return p.endsWith('.js')?/javascript|ecmascript|text\/plain/i.test(type):p.endsWith('.json')?/json|text\/plain/i.test(type):p.endsWith('.css')?/text\/css/i.test(type):p.endsWith('.webp')?/image\/webp/i.test(type):false;
}
const requestAt=p=>({url:url(p)});
async function complete(cache,paths){
 for(const p of paths){const key=url(p),response=await cache.match(key);if(!await validAsset(response,requestAt(p)))return false}
 return true;
}
async function installVersion(){
 // 先在獨立暫存建立候選版本；舊 worker 仍可使用自己的完整快取。
 // 任何失敗均拒絕 install，不觸碰舊版本快取或遊戲存檔。
 const previous=await olderNames(),required=previous.length?CORE:MIN_CORE;
 await caches.delete(STAGING);
 const staged=await caches.open(STAGING);
 try{
  for(const name of previous){
   const old=await caches.open(name);
   for(const req of await old.keys()){
    if(!allowed.has(req.url)||canonical(req)||await staged.match(req))continue;
    const response=await old.match(req);
    if(await validAsset(response,req))await staged.put(req,response);
   }
  }
  // 頁面永遠重新取得並檢查版本；既有完整資源只須下載新/缺少檔案。
  let next=0,failure=null;const download=async()=>{try{while(!failure&&next<required.length){
   const p=required[next++],key=url(p),req=requestAt(p);
   if(!PAGES.includes(p)&&await validAsset(await staged.match(key),req))continue;
   const response=await fetch(key,{cache:'reload'});
   if(!await validAsset(response,req))throw Error('Unexpected offline resource version or type: '+p);
   await staged.put(key,response);
  }}catch(e){failure=e}};
  await Promise.all([download(),download(),download(),download()]);
  if(failure)throw failure;
  if(!await complete(staged,required))throw Error('Incomplete offline candidate');
  // 核對成功才寫入正式新版本快取，舊版直到 activate 完成前不刪除。
  const target=await caches.open(CACHE);
  for(const req of await staged.keys()){
   const response=await staged.match(req);
   if(!response)throw Error('Missing staged resource');
   await target.put(req,response);
  }
  if(!await complete(target,required))throw Error('Incomplete committed offline candidate');
 }finally{await caches.delete(STAGING)}
}
self.addEventListener('install',e=>e.waitUntil(installVersion()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // 只在新版本兩個頁面及遷移所需完整核心均存在時，才退役舊版。
 // 若瀏覽器在 install/activate 之間清除資料，保留舊快取等候再修復。
 const previous=await olderNames(),target=await caches.open(CACHE);
 if(!await complete(target,previous.length?CORE:MIN_CORE))return;
 await self.clients.claim();
 for(const name of previous)try{
  const old=await caches.open(name);let safe=true;
  for(const req of await old.keys()){
   if(!allowed.has(req.url)||canonical(req)||!await validAsset(await old.match(req),req))continue;
   if(!await validAsset(await target.match(req),req)){safe=false;break}
  }
  if(safe)await caches.delete(name);
 }catch{}
})()));
function canonical(request){
 const p=new URL(request.url).pathname;
 if(p===rootPath||p===rootPath+'index.html')return url('index.html');
 if(p===rootPath+'english/'||p===rootPath+'english'||p===rootPath+'english/index.html')return url('english/index.html');
 return null;
}
async function goodHtml(r){return r.ok&&/text\/html/i.test(r.headers.get('content-type')||'')&&(await r.clone().text()).includes('data-street-version="'+VERSION+'"')}
async function put(cache,key,response){try{await cache.put(key,response.clone())}catch{}return response}
async function nav(request,key){
 const cache=await caches.open(CACHE),cached=await cache.match(key),control=cached?new AbortController():null;
 const timer=control?setTimeout(()=>control.abort(),6000):null;
 try{
  const r=await fetch(request,control?{signal:control.signal}:undefined);
  if(await goodHtml(r)){await put(cache,key,r);return r}
  if(cached){if(r.ok)self.registration.update?.().catch(()=>{});return cached}
  return r;
 }catch(e){
  if(cached)return cached;
  return new Response('<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>尚未下載離線遊戲</title><p>目前無法連線，而且這個遊戲頁面尚未下載。請恢復網路，在家長專區選擇「下載離線遊戲」。已儲存的遊戲進度不需要清除。</p></html>',{status:503,headers:{'content-type':'text/html;charset=utf-8'}});
 }finally{if(timer)clearTimeout(timer)}
}
async function compatiblePrevious(request,target){
 if(canonical(request)||!allowed.has(request.url))return null;
 for(const name of await olderNames()){
  const old=await caches.open(name),response=await old.match(request);
  if(await validAsset(response,request)){await put(target,request,response);return response}
 }
 return null;
}
async function asset(request){
 const cache=await caches.open(CACHE),html=canonical(request);
 if(request.cache!=='reload'&&request.cache!=='no-store'&&!html){const hit=await cache.match(request);if(hit)return hit;const previous=await compatiblePrevious(request,cache);if(previous)return previous}
 try{
  const r=await fetch(request);
  const valid=await validAsset(r,request);
  if(valid)await put(cache,html||request,r);
  else if(html){const previous=await cache.match(html);if(previous)return previous}
  return r;
 }catch(e){const hit=await cache.match(html||request);if(hit)return hit;const previous=await compatiblePrevious(request,cache);if(previous)return previous;throw e}
}
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||req.headers.has('range'))return;
 const u=new URL(req.url),base=new URL(BASE);if(u.origin!==base.origin||!u.pathname.startsWith(rootPath))return;
 const key=canonical(req);
 if(req.mode==='navigate'&&key)event.respondWith(nav(req,key));
 else if(allowed.has(req.url))event.respondWith(asset(req));
});
