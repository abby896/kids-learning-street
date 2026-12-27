/* 手動全遊戲備份，資料僅存於本機。還原日誌放在既有配音資料庫中，
 * 還原失敗或中途關閉網頁時可回復舊的 localStorage；音檔替換本身由 IndexedDB 原子交易處理。 */
(function(root){
'use strict';
const FORMAT='little-learning-street-full',VERSION=1,MAX_FILE=200*1024*1024;
const TOWN='bopomofo-shopping-street-v1',WALLET='little-learning-street-shared-wallet-v1',EN='little-learning-island-english-beta-v1';
const KEYS=[TOWN,WALLET,EN,'street-roles-1','street-rate','street-answer-sound','street-duo','street-visits-1'];
const MARK='street-full-restore-pending',JOURNAL='\u0000street-full-restore-journal',LOCK='little-learning-street-wallet-v1-write';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),nat=v=>Number.isSafeInteger(v)&&v>=0;
const range=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max,whole=(v,min,max)=>Number.isSafeInteger(v)&&range(v,min,max);
const str=(v,max=300)=>typeof v==='string'&&v.length<=max;
const require=(yes,what)=>{if(!yes)throw Error('備份格式不正確：'+what)};
const strings=(v,max=10000)=>Array.isArray(v)&&v.length<=max&&v.every(s=>str(s));
const ints=(v,max=500)=>Array.isArray(v)&&v.length<=max&&v.every(n=>whole(n,-1,999));
const values=(v,check)=>obj(v)&&Object.keys(v).length<=10000&&Object.entries(v).every(([k,x])=>k!=='__proto__'&&check(x,k));
const names=new Set(["breakfast","fruit","drink","dessert","toy","stationery"]),decorNames=new Set(["lake","restroom","flower","rose","sunflower","shrub","tree","pine","cherry","mushroom","bench","lamp","fence","signpost","mailbox","streetlight","paving","bridge","fountain","pond","duck","picnic","umbrella","windmill","doghouse","statue","castle","swing","slide","sandbox","balloonstand","bunting","arch","vegetable","greenhouse","scarecrow","bicycle","foodtruck","phonebooth","clocktower","tent","birdhouse","telescope","well","seesaw","train","trampoline","climber","beehive","toolsrack","birdbath","flowercart","gazebo","maze","busstop","newsstand","bookexchange","trafficlight","recycling","musicstage","easel","balloon","cinema","grill","kite","swanboat","ferriswheel","teacups","pirateship","soccer","basketball","ringtoss"]);
const decorId=v=>str(v,100)&&/^[a-z][a-z0-9]*(?:~[a-z0-9~-]+)?$/i.test(v)&&decorNames.has(v.split('~')[0]);
const word=v=>str(v,200)&&/^[a-z]+(?:[-'][a-z]+)*$/.test(v);
const dataUri=(v,re,max)=>v==null||(str(v,max)&&re.test(v));
function safeTree(v,depth=0){
 if(depth>20)return false;
 if(v===null||typeof v==='string'||typeof v==='boolean'||Number.isFinite(v))return true;
 if(Array.isArray(v))return v.length<=12000&&v.every(x=>safeTree(x,depth+1));
 return obj(v)&&Object.keys(v).length<=12000&&Object.entries(v).every(([k,x])=>k!=='__proto__'&&safeTree(x,depth+1));
}
function validTown(t){
 require(obj(t)&&nat(t.coins)&&nat(t.count)&&strings(t.collected),'商店街進度');
 if(t.owned!=null)require(Array.isArray(t.owned)&&t.owned.length<=10000&&t.owned.every(x=>typeof x==='string'&&str(x,100)), '擁有裝飾');
 if(t.plots!=null)require(Array.isArray(t.plots)&&t.plots.length<=10000&&t.plots.every(x=>x===null||str(x,100)), '舊版裝飾配置');
 if(t.unlocked!=null)require(strings(t.unlocked)&&t.unlocked.every(x=>names.has(x)),'開店紀錄');
 if(t.orders!=null)require(nat(t.orders),'訂單紀錄');
 if(t.worldSize!=null)require(whole(t.worldSize,1,20),'公園土地');
 if(t.worldLayout!=null)require(whole(t.worldLayout,1,2),'公園配置版本');
 if(t.positions!=null)require(values(t.positions,(p,k)=>decorId(k)&&obj(p)&&range(p.x,0,1)&&range(p.y,0,1)),'裝飾位置');
 if(t.docks!=null)require(values(t.docks,(p,k)=>decorId(k)&&decorId(p)),'船與湖配置');
 if(t.business!=null)require(values(t.business,(b,k)=>{
  if(!names.has(k)||!obj(b)||!whole(b.level,1,5)||!nat(b.sales))return false;
  if(b.edition===337&&!ints(b.served))return false;
  if(b.edition===327&&!ints(b.queue))return false;
  for(const k of ['served','recent','queue'])if(b[k]!=null&&!ints(b[k]))return false;
  for(const k of ['turn','oldLevel','edition','lastForm'])if(b[k]!=null&&!nat(b[k]))return false;
  if(b.last!=null&&!whole(b.last,-1,999))return false;
  if(b.lastRole!=null&&!str(b.lastRole))return false;
  if(b.dialogue!=null&&!values(b.dialogue,(n)=>whole(n,0,4)))return false;
  return true;
 }),'商店升級與訂單紀錄');
}
function validWallet(w){
 require(obj(w)&&w.version===1&&nat(w.balance)&&nat(w.zhCount)&&nat(w.enCount)&&whole(w.mission,0,4),'共用金幣');
 for(const k of ['mathCount','boxes','opened'])if(w[k]!=null)require(nat(w[k]),k);
 if(w.stickers!=null)require(Array.isArray(w.stickers)&&w.stickers.every(x=>whole(x,0,6))&&new Set(w.stickers).size===w.stickers.length,'動物貼紙');
 if(w.daily!=null){
  const d=w.daily;require(obj(d)&&str(d.date,20)&&/^\d{4}-\d{2}-\d{2}$/.test(d.date),'每日任務日期');
  for(const k of ['zh','en','math'])require(nat(d[k]||0),'每日任務次數');
  for(const k of ['guests','review'])require(strings(d[k]||[],1000),'每日任務紀錄');
 }
 if(w.lastGift!=null){const g=w.lastGift;require(obj(g)&&nat(g.coins)&&(g.sticker===null||whole(g.sticker,0,6))&&(g.decor===null||decorNames.has(g.decor)),'上次寶箱紀錄')}
}
function validEnglish(e){
 require(obj(e)&&Array.isArray(e.words)&&e.words.length>0&&e.words.length<=2000,'英文題庫');
 const seen=new Set();
 for(const w of e.words){
  require(obj(w)&&word(w.word)&&!seen.has(w.word)&&str(w.zh,1000)&&w.zh.trim()&&str(w.unit,300)&&w.unit.trim(),'英文單字');
  seen.add(w.word);
  for(const k of ['phonics','family','icon','asset'])if(w[k]!=null)require(str(w[k],1000),'單字分類');
  require(dataUri(w.image,/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/,180000),'自訂圖片');
  require(dataUri(w.audio,/^data:audio\/(?:mpeg|wav|mp4|aac);base64,[A-Za-z0-9+/]+={0,2}$/,280000),'自訂單字錄音');
 }
 if(e.coins!=null)require(nat(e.coins),'舊版英文金幣');
 if(e.curriculumVersion!=null)require(nat(e.curriculumVersion),'英文題庫版本');
 if(e.walletLinked!=null)require(typeof e.walletLinked==='boolean','英文共用錢包狀態');
 if(e.stats!=null)require(values(e.stats,(s,k)=>{
  if(!word(k)||!obj(s)||!nat(s.attempts)||!nat(s.correct)||s.correct>s.attempts)return false;
  if(s.reviewPending!=null&&typeof s.reviewPending!=='boolean')return false;
  if(s.reviewStreak!=null&&!whole(s.reviewStreak,0,3))return false;
  return true;
 }),'英文練習紀錄');
}
function validateMap(storage){
 require(obj(storage)&&Object.keys(storage).length===KEYS.length&&KEYS.every(k=>own(storage,k)),'存檔欄位');
 for(const k of KEYS){
  const raw=storage[k];
  if(raw===null){require(k!==WALLET,'缺少共用金幣');continue}
  require(str(raw,30000000),'存檔欄位大小');
  if(k==='street-answer-sound'){require(['on','off'].includes(raw),'答題音效');continue}
  if(k==='street-duo'){require(['Brian','Lauren','original'].includes(raw),'英文音色');continue}
  if(k==='street-rate'){require(range(Number(raw),.6,1),'舊版播放語速');continue}
  let v;try{v=JSON.parse(raw)}catch{throw Error('備份格式不正確：'+k)}
  require(safeTree(v),k);
  if(k===TOWN)validTown(v);
  else if(k===WALLET)validWallet(v);
  else if(k===EN)validEnglish(v);
  else if(k==='street-roles-1')require(Array.isArray(v)&&v.length===6&&v.every(x=>[.6,.65,.7,.75,.8,.85,.9,.95,1].includes(x)),'六位角色語速');
  else if(k==='street-visits-1')require(Array.isArray(v)&&v.length<=80&&v.every(a=>Array.isArray(a)&&a.length===7&&a.every(x=>x===null||decorId(x))),'設施拜訪紀錄');
 }
 return storage;
}
function validateClips(clips){
 require(Array.isArray(clips)&&clips.length<=661,'自訂角色配音');
 const seen=new Set();
 for(const c of clips){
  require(obj(c)&&str(c.line,500)&&c.line.length>0&&!/[\u0000-\u001f]/.test(c.line)&&!seen.has(c.line)&&whole(c.role,0,5)&&typeof c.audio==='string'&&c.audio.length>=500&&dataUri(c.audio,/^data:audio\/mpeg;base64,[A-Za-z0-9+/]+={0,2}$/,1400000),'角色配音檔');
  seen.add(c.line);
 }
 return clips;
}
function validate(x){require(obj(x)&&x.format===FORMAT&&x.version===VERSION&&str(x.createdAt,100)&&Number.isFinite(Date.parse(x.createdAt)),'完整備份檔案版本');validateMap(x.storage);validateClips(x.voiceClips);return x}
function rawMap(){return Object.fromEntries(KEYS.map(k=>[k,localStorage.getItem(k)]))}
function writeMap(storage){
 // 先只移除遊戲自己的欄位，避免新舊檔案同時佔滿 localStorage。
 for(const k of KEYS)localStorage.removeItem(k);
 for(const k of KEYS)if(storage[k]!==null)localStorage.setItem(k,storage[k]);
}
function exclusive(fn){return root.navigator?.locks?.request?root.navigator.locks.request(LOCK,fn):Promise.resolve().then(fn)}
function openDB(){
 return new Promise((resolve,reject)=>{
  if(!root.indexedDB){reject(Error('瀏覽器不支援配音資料庫。'));return}
  const q=root.indexedDB.open('street-sentences',1);
  q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('audio'))q.result.createObjectStore('audio')};
  q.onsuccess=()=>resolve(q.result);
  q.onerror=()=>reject(q.error||Error('無法讀取配音資料庫'));
  q.onblocked=()=>reject(Error('配音資料庫被其他分頁使用，請先關閉其他遊戲分頁。'));
 });
}
function transact(db,mode,work){
 return new Promise((resolve,reject)=>{
  let result,why;
  const tx=db.transaction('audio',mode),store=tx.objectStore('audio');
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(why||tx.error||Error('配音資料庫交易未完成'));
  tx.onerror=()=>{};
  const fail=e=>{why=e;try{tx.abort()}catch{}};
  try{work(store,x=>{result=x},fail)}catch(e){fail(e)}
 });
}
const getJournal=db=>transact(db,'readonly',(s,out)=>{const q=s.get(JOURNAL);q.onsuccess=()=>out(q.result)});
const putJournal=(db,prev)=>transact(db,'readwrite',s=>s.put({storage:prev},JOURNAL));
const clearJournal=db=>transact(db,'readwrite',s=>s.delete(JOURNAL));
function readClips(db){
 return transact(db,'readonly',(s,out,fail)=>{
  const result=[],q=s.openCursor();
  q.onsuccess=()=>{
   const c=q.result;
   if(!c){out(result);return}
   if(c.key!==JOURNAL){
    result.push({line:c.key,role:c.value?.role,audio:c.value?.audio});
    if(result.length>661){fail(Error('自訂配音超過備份上限'));return}
   }
   c.continue();
  }
 });
}
async function recover(){
 // 不需要在每次開啟遊戲時打開 IndexedDB；小標記只在還原進行中存在。
 if(!localStorage.getItem(MARK))return false;
 return exclusive(async()=>{
  if(!localStorage.getItem(MARK))return false;
  const db=await openDB();
  try{
   const j=await getJournal(db);
   if(j){
    require(obj(j.storage)&&KEYS.every(k=>own(j.storage,k)&&(j.storage[k]===null||typeof j.storage[k]==='string')),'還原日誌');
    writeMap(j.storage);
    await clearJournal(db);
   }
   // journal 不在：之前的配音交易已提交，localStorage 寫入已完成。
   localStorage.removeItem(MARK);
   return true;
  }finally{db.close()}
 });
}
let busy=false;
async function capture(){
 return exclusive(async()=>{
  if(localStorage.getItem(MARK))throw Error('請先重新整理，完成上一個還原流程。');
  const storage=rawMap(),db=await openDB();
  try{return validate({format:FORMAT,version:VERSION,createdAt:new Date().toISOString(),storage,voiceClips:await readClips(db)})}
  finally{db.close()}
 });
}
async function restore(input){
 const x=validate(input);
 return exclusive(async()=>{
  if(localStorage.getItem(MARK))throw Error('請先重新整理，完成上一個還原流程。');
  const db=await openDB(),prev=rawMap();
  let journal=false,marked=false,committed=false;
  try{
   await putJournal(db,prev);journal=true;
   localStorage.setItem(MARK,'1');marked=true;
   // IndexedDB 的 clear/put 是原子交易。舊 localStorage 已另存於日誌，
   // 只有新配音與同步寫入全部成功時，日誌才隨清除操作一起提交。
   await transact(db,'readwrite',(s)=>{
    s.clear();for(const {line,role,audio} of x.voiceClips)s.put({role,audio},line);
    writeMap(x.storage);
   });
   committed=true;
   localStorage.removeItem(MARK);
   return true;
  }catch(e){
   if(committed)throw Error('新備份已儲存，請重新整理以完成還原。');
   if(marked){
    try{writeMap(prev);await clearJournal(db);localStorage.removeItem(MARK)}
    catch{throw Error('還原未完成，已保留舊資料的復原日誌。請不要清除瀏覽器資料，重新整理再試。')}
   }else if(journal)try{await clearJournal(db)}catch{}
   throw Error('還原未完成，原本進度已保留。請檢查瀏覽器的儲存空間。');
  }finally{db.close()}
 });
}
function describe(x){
 const t=x.storage[TOWN]?JSON.parse(x.storage[TOWN]):null,w=JSON.parse(x.storage[WALLET]),e=x.storage[EN]?JSON.parse(x.storage[EN]):null;
 return '金幣 '+w.balance+' 枚／裝飾 '+(t?.owned?.length||0)+' 件／英文單字 '+(e?.words?.length||0)+' 個自訂與內建題庫紀錄／角色配音 '+x.voiceClips.length+' 段';
}
function download(x){
 const url=URL.createObjectURL(new Blob([JSON.stringify(x)],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='little-learning-street-full-'+new Date().toISOString().slice(0,10)+'.json';a.style.display='none';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function install(canRun=()=>true){
 const make=document.getElementById('fullExport'),file=document.getElementById('fullImport'),status=document.getElementById('fullBackupStatus');
 if(!make||!file||!status)return;
 const guard=()=>{if(busy||!canRun()){status.textContent='請先完成目前的操作或布置，再使用備份。';return false}return true};
 function lock(text){
  busy=true;const main=document.querySelector('main');if(main)main.inert=true;
  const overlay=document.createElement('div');overlay.setAttribute('role','status');overlay.textContent=text;
  overlay.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff8e9ed;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-size:20px;color:#684f3c';document.body.append(overlay);
  return ()=>{overlay.remove();if(main)main.inert=false;busy=false};
 }
 make.onclick=async()=>{
  if(!guard())return;const unlock=lock('正在整理完整備份，請稍候，不要關閉遊戲。');
  try{const x=await capture();download(x);status.textContent='備份已整理完成：'+describe(x)+'。請確認檔案已存到「檔案」或下載資料夾。'}
  catch(e){status.textContent='無法匯出：'+e.message}finally{unlock()}
 };
 file.onchange=async()=>{
  const f=file.files?.[0];if(!f||!guard()){file.value='';return}
  const unlock=lock('正在驗證備份，請稍候。');
  try{
   if(f.size>MAX_FILE)throw Error('完整備份檔案過大（上限 200 MB）。');
   const x=validate(JSON.parse(await f.text()));
   if(!root.confirm('即將還原：'+describe(x)+'。\\n\\n會取代這台裝置現有的商店街、英文題庫、金幣、裝飾、每日任務與配音。請先另存本機原進度並關閉其他遊戲分頁。確定還原？'.replace(/\\n/g,'\n')))return;
   await restore(x);status.textContent='還原完成，正在重新開啟遊戲。';root.location.reload();
  }catch(e){status.textContent='無法還原：'+e.message}finally{file.value='';unlock()}
 };
}
// 先排除上次還原中斷，再啟動任何會寫入進度的遊戲程式。
const ready=(async()=>{try{return await recover()}catch(e){throw Error('無法安全完成上次還原：'+e.message)}})();
root.addEventListener?.('storage',event=>{if(event.key!==MARK)return;const main=document.querySelector('main');if(event.newValue){if(main)main.inert=true;const target=document.getElementById('streetLoadStatus');if(target)target.textContent='另一個分頁正在還原遊戲，請勿操作。';}else root.location.reload()});
root.StreetBackup=Object.freeze({format:FORMAT,version:VERSION,keys:KEYS.slice(),validate,capture,restore,ready,install,describe});
})(window);
