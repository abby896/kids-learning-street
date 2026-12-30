/* v3.56：只有家長要求時才準備完整離線資源，進度仍存在原本的瀏覽器。 */
(function(root){
'use strict';
const VERSION='356',BUILD='356-2',CACHE='street-offline-'+BUILD;
const CORE=["index.html","english/index.html","offline.js?v=356-2","practice-flow.js?v=355","full-backup.js?v=353","shared-wallet.js?v=353","audio/part1.js","audio/part2.js","audio/part3.js","audio/part4a.js","audio/part4b.js","audio/extra1.js","audio/extra2.js","audio/extra3.js","audio/extra4.js","audio/extra5.js","audio/extra6.js","audio/extra7.js","audio/extra8.js","audio/extra9.js","audio/extra10.js","audio/extra11.js","audio/shop-v313-1.js?v=313","audio/shop-v313-2.js?v=313","audio/shop-v313-3.js?v=313","audio/shop-v313-4.js?v=313","audio/shop-v313-5.js?v=313","audio/shop-v313-6.js?v=313","audio/shop-v313-7.js?v=313","audio/shop-v314-1.js?v=314","audio/shop-v314-2.js?v=314","audio/shop-v314-3.js?v=314","audio/shop-v314-4.js?v=314","audio/shop-v314-5.js?v=314","audio/shop-v314-6.js?v=314","audio/shop-v314-7.js?v=314","audio/shop-v314-8.js?v=314","audio/shop-v314-9.js?v=314","audio/shop-v314-10.js?v=314","sticker-complete-v39.js","art/word-art-314-1.js?v=314","art/word-art-314-2.js?v=314","art/word-art-314-3.js?v=314","art/word-art-314-4.js?v=314","art/word-art-314-5.js?v=314","art/word-art-314-6.js?v=314","art/word-art-314-7.js?v=314","art/word-art-314-8.js?v=314","art/word-art-314-9.js?v=314","art/word-art-314-10.js?v=314","art/word-art-314-11.js?v=314","art/word-art-314-12.js?v=314","art/word-art-314-13.js?v=314","art/word-art-314-14.js?v=314","art/word-art-314-15.js?v=314","park-motion.js?v=322","street-art.js?v=347","review-progress.js?v=353","english-house.js?v=1","english/stickers-v02.js","english/word-art-short-v011a.js","english/word-art-short-v011b.js","english/word-art-magic-v012a.js","english/word-art-magic-v012b.js","english/word-art-blend-v013a.js","english/word-art-pattern-v013b.js","english/word-art-pattern-v013c.js","english/word-art-pattern-v013d.js","english/word-art-pattern-v013e.js","english/word-art-pattern-v013f.js","english/word-art-original-v014.js","english/words.js?v=2","english/week16-art-1.js?v=16","english/week16-art-2.js?v=16","english/week16-art-3.js?v=16","english/week16-art-4.js?v=16","english/week16-art-5.js?v=16","english/week16-art-6.js?v=16","english/week16-art-7.js?v=16","english/week16-data.js?v=16","english/week10-art.js","english/finals-art-0.js","english/finals-art-5.js","english/finals-art-10.js","english/finals-art-15.js","english/finals-art-20.js","english/finals-art-25.js","english/finals-art-30.js","english/finals-art-35.js","english/finals-art-40.js","english/finals-art-45.js","park-motion.css?v=322","art/decor-321-arch.webp","art/decor-321-bicycle.webp","art/decor-321-birdhouse.webp","art/decor-321-climber.webp","art/decor-321-clocktower.webp","art/decor-321-foodtruck.webp","art/decor-321-fountain.webp","art/decor-321-greenhouse.webp","art/decor-321-phonebooth.webp","art/decor-321-scarecrow.webp","art/decor-321-seesaw.webp","art/decor-321-splash.webp","art/decor-321-swingframe.webp","art/decor-321-swingseat.webp","art/decor-321-telescope.webp","art/decor-321-tent.webp","art/decor-321-train.webp","art/decor-321-trampoline.webp","art/decor-321-vegetable.webp","art/decor-321-well.webp","art/decor-321-windmillblade.webp","art/decor-321-windmillbody.webp","art/decor-322-balloon.webp","art/decor-322-basketball.webp","art/decor-322-beehive.webp","art/decor-322-birdbath.webp","art/decor-322-bookexchange.webp","art/decor-322-busstop.webp","art/decor-322-cinema.webp","art/decor-322-easel.webp","art/decor-322-ferriswheel.webp","art/decor-322-flowercart.webp","art/decor-322-gazebo.webp","art/decor-322-grill.webp","art/decor-322-kite.webp","art/decor-322-maze.webp","art/decor-322-musicstage.webp","art/decor-322-newsstand.webp","art/decor-322-pirateship.webp","art/decor-322-recycling.webp","art/decor-322-ringtoss.webp","art/decor-322-soccer.webp","art/decor-322-swanboat.webp","art/decor-322-teacups.webp","art/decor-322-toolsrack.webp","art/decor-322-trafficlight.webp","art/decor-345-restroom.webp","art/decor-347-lake.webp","art/park-320-pony1.webp","art/park-320-pony2.webp","art/park-320-pony3.webp","art/park-320-shell.webp"],VOICES=["words336/0.js","words336/1.js","words336/2.js","words336/3.js","words336/4.js","words336/5.js","words336/6.js","words336/7.js","words336/8.js","words336/9.js","voices334/0.json","voices334/1.json","voices334/2.json","voices334/3.json","voices334/4.json","voices334/5.json","voices334/6.json","voices334/7.json","voices334/8.json","voices334/9.json","voices334/10.json","voices334/11.json","voices334/12.json","voices334/13.json","voices334/14.json","voices334/15.json","voices334/16.json","voices334/17.json","voices334/18.json","voices334/19.json","voices334/20.json","voices334/21.json","voices334/22.json","voices334/23.json","voices334/24.json","voices334/25.json","voices334/26.json","voices334/27.json","voices334/28.json","voices334/29.json","voices334/30.json","voices334/31.json","voices334/32.json","voices334/33.json","voices334/34.json","voices334/35.json","voices334/36.json","voices334/37.json","voices334/38.json","voices334/39.json","voices334/40.json","voices334/41.json"];
const base=new URL('.',document.currentScript.src),url=p=>new URL(p,base).href,worker=url('sw.js?v='+BUILD);
const supported='serviceWorker' in navigator&&'caches' in root&&root.isSecureContext!==false;
let registration=null,running=false,appReady=false,failedAssets=0,registerError='';
function paintLoad(){
 const target=document.getElementById('streetLoadStatus');if(!target)return;
 if(!appReady&&target.textContent.startsWith('無法安全啟動遊戲'))return;
 if(failedAssets)target.textContent='有部分圖片或語音資源未能載入。可先連線，再重新整理；已儲存的進度不需要清除。';
 else if(!appReady)target.textContent='正在載入遊戲圖片與語音…';
 else target.textContent=navigator.onLine?'遊戲已就緒｜可在家長專區準備離線資源。':'離線遊玩中｜未事先下載的語音可能無法播放。';
}
root.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT'&&e.target.src){failedAssets++;paintLoad()}},true);
function markReady(){appReady=true;paintLoad()}
function paintNetwork(){paintLoad();if(!running)checkStatus().catch(()=>{})}
root.addEventListener('online',paintNetwork);root.addEventListener('offline',paintNetwork);
function state(text){const node=document.getElementById('offlineState');if(node)node.textContent=text}
function availableWorker(){return registration?.active?.scriptURL===worker&&navigator.serviceWorker.controller?.scriptURL===worker}
async function checkStatus(){
 const core=document.getElementById('offlineCore'),voices=document.getElementById('offlineVoices');if(!core||!voices)return;
 if(!supported){core.disabled=voices.disabled=true;state('這個瀏覽器不支援離線遊戲下載，請使用 HTTPS 網站與 Safari 或 Chrome。');return}
 if(registerError){core.disabled=voices.disabled=true;state('離線支援尚未啟用：'+registerError);return}
 if(!availableWorker()){
  core.disabled=voices.disabled=true;state('離線支援初始化中。如果持續顯示此訊息，請關閉其他遊戲分頁後重新整理。');return
 }
 try{
  const cache=await caches.open(CACHE),saved=new Set((await cache.keys()).map(req=>req.url));
  const count=paths=>paths.filter(p=>saved.has(url(p))).length,c=count(CORE),v=count(VOICES);
  core.disabled=voices.disabled=running||!navigator.onLine;
  state((c===CORE.length?'遊戲資源已下載，離線前仍建議試開一次。':'遊戲資源 '+c+' / '+CORE.length+' 已儲存。')+' AI 配音 '+v+' / '+VOICES.length+' 已儲存。'+(navigator.onLine?'':' 目前離線，未下載的項目需要連線補齊。'));
 }catch(e){state('無法查看離線資源，請確認瀏覽器的儲存空間。')}
}
async function activate(){
 if(!supported){await checkStatus();return}
 try{
  registration=await navigator.serviceWorker.register(worker,{scope:base.pathname});
  const watchUpdate=()=>{const candidate=registration.installing;if(!candidate)return;const changed=()=>{if(candidate.state==='redundant')registerError='更新未完成，原本離線資料已保留；請連線後重新整理再試。';else if(candidate.state==='activated')registerError='';if(!running)checkStatus().catch(()=>{})};candidate.addEventListener('statechange',changed);changed()};
  registration.addEventListener('updatefound',watchUpdate);watchUpdate();
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!running)checkStatus().catch(()=>{})});
  navigator.serviceWorker.ready.then(()=>checkStatus()).catch(()=>{});
 }catch(e){registerError='請確認網路、瀏覽器設定與網站版本。'}
 await checkStatus();
}
async function verify(response,p){
 if(!response.ok)throw Error('HTTP '+response.status);
 const type=response.headers.get('content-type')||'';
 if(p.endsWith('.html')){
  if(!type.includes('text/html')||!(await response.clone().text()).includes('data-street-version="'+VERSION+'"'))throw Error('遊戲版本不同，請重新整理');
 }else{
  const ext=p.split('?')[0];
  if(ext.endsWith('.js')&&!/javascript|ecmascript|text\/plain/i.test(type))throw Error('程式檔案格式不符');
  if(ext.endsWith('.json')&&!/json|text\/plain/i.test(type))throw Error('配音檔案格式不符');
  if(ext.endsWith('.css')&&!/text\/css/i.test(type))throw Error('樣式檔案格式不符');
  if(ext.endsWith('.webp')&&!/image\/webp/i.test(type))throw Error('公園插畫格式不符');
 }
}
async function prepare(paths,label){
 if(running||!navigator.onLine||!availableWorker())return;
 running=true;
 const core=document.getElementById('offlineCore'),voices=document.getElementById('offlineVoices');
 core.disabled=voices.disabled=true;
 let done=0,ok=0,next=0,failures=[];
 try{
  const cache=await caches.open(CACHE);
  const work=async()=>{while(next<paths.length){
   const p=paths[next++];
   try{
    const request=url(p),already=await cache.match(request);
    if(already){try{await verify(already,p)}catch{await cache.delete(request);const response=await fetch(request,{cache:'reload'});await verify(response,p);await cache.put(request,response)}}else{const response=await fetch(request,{cache:'reload'});await verify(response,p);await cache.put(request,response)}
    ok++;
   }catch(e){failures.push(p)}
   done++;state('下載'+label+' '+done+' / '+paths.length+'（已完成 '+ok+'），請保持此分頁開啟。');
  }};
  await Promise.all([work(),work(),work()]);
  if(failures.length)state(label+'未完全下載：'+ok+' / '+paths.length+'。請確認網路及剩餘儲存空間後再次下載，已完成的項目不必重下載。');
  else state(label+'下載完成！'+ok+' / '+paths.length+'。瀏覽器仍可能自行清除快取，離線前請測試。');
 }catch(e){state('無法儲存離線資源，請確認網路及剩餘儲存空間後再試。')}
 finally{running=false;core.disabled=voices.disabled=!navigator.onLine||!availableWorker()}
}
function init(){
 const core=document.getElementById('offlineCore'),voices=document.getElementById('offlineVoices');
 if(core&&voices){core.disabled=voices.disabled=true;core.onclick=()=>prepare(CORE,'遊戲資源');voices.onclick=()=>prepare(VOICES,'AI 配音')}
 activate().catch(()=>{state('離線功能暫時無法啟用。')});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
root.StreetOffline=Object.freeze({markReady});
})(window);
