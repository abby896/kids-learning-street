/* Reproducible stability checks, no browser data or external packages. */
const fs=require('node:fs'), path=require('node:path');
async function runStabilityTests(files,log=console.log){
const results=[],check=(condition,label)=>{if(!condition)throw Error('FAIL: '+label);results.push(label)};
function mockEnvironment(initial={},voiceInitial=[]){
 const storage=new Map(Object.entries(initial));
 const records=new Map(voiceInitial.map(c=>[c.line,{role:c.role,audio:c.audio}]));
 let failLocal=null,failIDB=null;
 const localStorage={
 getItem:k=>storage.has(k)?storage.get(k):null,
 setItem(k,v){if(failLocal===k){failLocal=null;throw Error('quota failure')}storage.set(k,String(v))},
 removeItem:k=>storage.delete(k)
 };
 const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));
 const db={
 objectStoreNames:{contains:()=>true},close(){},
 transaction(name,mode){
  const staged=new Map([...records.entries()].map(([k,v])=>[k,clone(v)])),write=mode==='readwrite';
  let pending=0,finished=false,scheduled=false;
  const tx={
   onerror:null,onabort:null,oncomplete:null,error:null,
   abort(){if(finished)throw Error('finished');finished=true;setTimeout(()=>tx.onabort?.(),0)},
   objectStore(){
    const request=(run)=>{
     const q={result:undefined,onsuccess:null,onerror:null};pending++;
     setTimeout(()=>{if(finished)return;try{q.result=run();q.onsuccess?.()}catch(e){tx.error=e;tx.abort()}finally{pending--;finishSoon()}},0);return q;
    };
    return {
     get:k=>request(()=>clone(staged.get(k))),
     put:(v,k)=>request(()=>{if(failIDB==='put'){failIDB=null;throw Error('idb quota')}staged.set(k,clone(v));return k}),
     delete:k=>request(()=>staged.delete(k)),
     clear:()=>request(()=>{if(failIDB==='clear'){failIDB=null;throw Error('idb abort')}staged.clear()}),
     openCursor(){let i=0;const entries=[...staged.entries()],q={result:null,onsuccess:null};
      function advance(){pending++;setTimeout(()=>{if(finished)return;const item=entries[i++];q.result=item?{key:item[0],value:clone(item[1]),continue:advance}:null;try{q.onsuccess?.()}finally{pending--;finishSoon()}},0)}
      advance();return q;
     }
    };
   }
  };
  function finishSoon(){if(finished||pending||scheduled)return;scheduled=true;setTimeout(()=>{scheduled=false;if(finished||pending)return;finished=true;if(write){records.clear();for(const [k,v] of staged)records.set(k,clone(v))}tx.oncomplete?.()},0)}
  finishSoon();return tx;
 }
 };
 const indexedDB={open(){const q={result:db,onsuccess:null,onerror:null};setTimeout(()=>q.onsuccess?.(),0);return q}};
 const win={navigator:{},indexedDB,addEventListener(){},dispatchEvent(){}};
 return {win,storage,records,localStorage,failNextLocal:k=>{failLocal=k},failNextIDB:k=>{failIDB=k}};
}
const run=(source,env)=>new Function('window','localStorage','navigator','CustomEvent','setTimeout',source)(env.win,env.localStorage,env.win.navigator,class{},setTimeout);
const town='bopomofo-shopping-street-v1',wallet='little-learning-street-shared-wallet-v1',eng='little-learning-island-english-beta-v1',mark='street-full-restore-pending',journal='\u0000street-full-restore-journal';
const w0={version:1,balance:91,zhCount:7,enCount:9,mission:1,mathCount:2,boxes:1,opened:2,stickers:[1,3],daily:{date:'2026-12-27',zh:2,en:3,math:1,guests:['小兔'],review:['mug']},lastGift:{coins:20,sticker:3,decor:null}};
const t0={coins:91,count:7,collected:['早餐店-蛋餅'],owned:['bench~1','swanboat~1','lake~gift-swanboat~1'],unlocked:['toy'],orders:7,plots:['bench',null],positions:{'bench~1':{x:.3,y:.5},'swanboat~1':{x:.5,y:.6},'lake~gift-swanboat~1':{x:.5,y:.6}},docks:{'swanboat~1':'lake~gift-swanboat~1'},worldSize:3,worldLayout:2,business:{breakfast:{level:2,sales:7,edition:337,last:1,served:[0,1],recent:[1,0],lastRole:'小熊',lastForm:2,turn:3,dialogue:{蛋餅:3}}}};
const e0={words:[{word:'mug',zh:'馬克杯',unit:'Week 10',phonics:'Short U',family:'-ug',image:'data:image/png;base64,AAAA',audio:'data:audio/mpeg;base64,AAAA'},{word:'bun',zh:'小麵包',unit:'Week 10'}],coins:0,walletLinked:true,curriculumVersion:18,stats:{mug:{attempts:5,correct:4,reviewPending:true,reviewStreak:1}}};
const a0={line:'I want some corn.',role:0,audio:'data:audio/mpeg;base64,'+'A'.repeat(800)},a1={line:'Can I try some corn?',role:1,audio:'data:audio/mpeg;base64,'+'B'.repeat(800)};
const env=mockEnvironment({[town]:JSON.stringify(t0),[wallet]:JSON.stringify(w0),[eng]:JSON.stringify(e0),'street-roles-1':'[0.6,0.9,0.75,0.7,0.7,0.7]','street-duo':'Lauren','street-visits-1':'[["bench~1",null,null,null,null,null,null]]','street-answer-sound':'off','other-site-key':'keep me'},[a0]);
run(files['full-backup.js'],env);let backup=env.win.StreetBackup;await backup.ready;
const saved=await backup.capture();
check(saved.storage[wallet]===JSON.stringify(w0)&&saved.storage[town]===JSON.stringify(t0)&&saved.storage[eng]===JSON.stringify(e0)&&saved.voiceClips[0].audio===a0.audio,'backup preserves wallet, park, upgrades, gifts, custom English data and role voice');
check(!Object.hasOwn(saved.storage,'other-site-key'),'backup excludes unrelated localStorage keys');
const changed=JSON.parse(JSON.stringify(saved));const nw={...w0,balance:300};changed.storage[wallet]=JSON.stringify(nw);changed.voiceClips=[a1];
await backup.restore(changed);const round=await backup.capture();
check(round.storage[wallet]===changed.storage[wallet]&&round.voiceClips.length===1&&round.voiceClips[0].line===a1.line&&env.localStorage.getItem('other-site-key')==='keep me','restore exact snapshot and atomically replace old role voice; unrelated key preserved');
let refused=false;try{await backup.restore({...changed,version:99})}catch{refused=true}
check(refused&&env.localStorage.getItem(wallet)===changed.storage[wallet],'invalid backup refused without writing');
env.failNextLocal(eng);refused=false;try{await backup.restore(saved)}catch{refused=true}
check(refused&&env.localStorage.getItem(wallet)===changed.storage[wallet]&&env.records.has(a1.line)&&!env.records.has(a0.line)&&!env.localStorage.getItem(mark)&&!env.records.has(journal),'quota failure restores all old localStorage and old voice entries');
env.failNextIDB('clear');refused=false;try{await backup.restore(saved)}catch{refused=true}
check(refused&&env.localStorage.getItem(wallet)===changed.storage[wallet]&&env.records.has(a1.line)&&!env.records.has(journal),'IndexedDB transaction abort restores previous localStorage');
env.records.set(journal,{storage:changed.storage});env.localStorage.setItem(mark,'1');env.localStorage.removeItem(town);env.localStorage.setItem(wallet,JSON.stringify(w0));
run(files['full-backup.js'],env);backup=env.win.StreetBackup;
check(await backup.ready===true&&env.localStorage.getItem(town)===changed.storage[town]&&env.localStorage.getItem(wallet)===changed.storage[wallet]&&!env.records.has(journal)&&!env.localStorage.getItem(mark),'interrupted restore recovers prior complete snapshot on startup');
env.localStorage.setItem(mark,'1');run(files['full-backup.js'],env);
check(await env.win.StreetBackup.ready===true&&!env.localStorage.getItem(mark)&&env.localStorage.getItem(wallet)===changed.storage[wallet],'interruption after commit preserves committed snapshot');
run(files['review-progress.js'],env);const R=env.win.StreetReview;
let s=R.normalize({attempts:8,correct:7});
check(s.reviewPending&&s.reviewStreak===0&&s.attempts===8&&s.correct===7,'legacy wrong-answer history retained');
s=R.record(s,false);s=R.record(s,true,false);
check(s.reviewStreak===0&&s.reviewPending,'repeating a just-missed question does not earn a mastery streak');
s=R.record(s,true,true);s=R.record(s,true,true);check(s.reviewPending&&s.reviewStreak===2,'two first-try answers still in review');
s=R.record(s,true,true);check(!s.reviewPending&&s.reviewStreak===3&&s.attempts===13&&s.correct===11,'three consecutive first-try answers clear review without erasing lifetime statistics');
s=R.record(s,false);check(s.reviewPending&&s.reviewStreak===0&&s.attempts===14,'new error returns word to review');
const env2=mockEnvironment({[wallet]:JSON.stringify({version:1,balance:0,zhCount:5,enCount:2,mission:0})});
run(files['shared-wallet.js'],env2);const W=env2.win.StreetWallet;
const mgr=await W.earn('manager');check(mgr.wallet.balance===30&&mgr.wallet.zhCount===5&&mgr.wallet.enCount===3&&W.daily().d.en===1,'manager order contributes English only from now on, old values unchanged');
for(let i=0;i<5;i++)await W.earn('zh',true,null,{guest:'小兔'});
for(let i=0;i<3;i++)await W.earn('math',true,null,{guest:['小兔','小熊','小貓'][i]});
check(W.daily().pending===1&&W.daily().done>=3,'three daily tasks award one chest');
const g=await W.openGift(),dup=await W.openGift();check(g.ok&&!dup.ok,'chest cannot be opened twice');
let amount=W.snapshot().balance;try{await W.spend(10,()=>{throw Error('simulated storage failure')})}catch{}
check(W.snapshot().balance===amount,'wallet reverses failed purchase');
check(!(await W.spend(amount+1)).ok,'insufficient currency cannot purchase');
const main=files['index.html'],english=files['english/index.html'];
for(const p of ['index.html','english/index.html'])for(const m of files[p].matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(!m[1].includes('src='))new Function(m[2]);
for(const p of ['shared-wallet.js','review-progress.js','full-backup.js','offline.js','sw.js','practice-flow.js'])new Function(files[p]);
check(true,'main and English inline scripts and all new/changed JS compile');
const a=main.indexOf('function playRecording('),b=main.indexOf('function sayAll(',a);
const testAudio=new Function("let recordingToken=0,lastSpeechText='',page='shop',fallbacks=[];const status={textContent:''},$=()=>status,window={SHOP_AUDIO:{luo2:'x',gao:'x'}},stopRecording=()=>{recordingToken++},speak=(t,opts)=>fallbacks.push({t,opts});"+main.slice(a,b)+";return {run:(ids,text,seg)=>{playRecording(ids,text,seg);return {status:status.textContent,fallbacks:[...fallbacks]}}}")();
let clip=testAudio.run(['luo2','bo5','gao'],'蘿蔔糕',true);check(clip.fallbacks[0].opts.requireTaiwan&&clip.fallbacks[0].t==='蘿蔔糕','missing isolated syllable routes whole word to labeled Taiwan Mandarin fallback');
clip=testAudio.run(['bo5'],'蔔',false);check(clip.fallbacks.length===1&&clip.status.includes('ㄅㄛ˙'),'isolated missing light syllable stays as correct hint without misleading audio');
const start=main.indexOf('function planAnimalVisits('),end=main.indexOf('function renderAnimals(',start),plan=new Function("let visitLog=[],lastVisitTime=0;const customers=Array(7).fill(null),localStorage={setItem(){}},fittedDecorScale=()=>[1,1],shuffle=a=>[...a];"+main.slice(start,end)+";return planAnimalVisits;")();
const targets=[{id:'swing',type:'swing',pos:{x:.1,y:.1}},{id:'slide',type:'slide',pos:{x:.8,y:.1}},{id:'bench',type:'bench',pos:{x:.8,y:.8}}];
const visits=Array.from({length:7},()=>plan(targets,false,1000,1000).map(t=>t?.id??null));
check(targets.every(t=>new Set(visits.map(v=>v.indexOf(t.id))).size===7)&&visits.every(v=>new Set(v.filter(Boolean)).size===v.filter(Boolean).length),'park has a different visitor on each of 7 rounds without simultaneous overlap');
const base='https://example.test/game/',handlers={},cacheMap=new Map(),cache={match:async r=>cacheMap.get(typeof r==='string'?r:r.url),put:async(r,res)=>cacheMap.set(typeof r==='string'?r:r.url,res)};
const self={registration:{scope:base},addEventListener:(name,cb)=>handlers[name]=cb,clients:{claim:async()=>{}}};
const caches={open:async()=>cache,keys:async()=>[],delete:async()=>true};
const fakeResponse={ok:true,status:200,headers:{get:()=> 'text/html'},clone(){return this},text:async()=>'<html data-street-version="356">'};
let online=true;const fetch=async()=>{if(!online)throw Error('offline');return fakeResponse};
const URLCtor=globalThis.URL||class{constructor(value,baseValue){const abs=/^https?:\/\//.test(value)?value:(baseValue||'').replace(/[^/]*$/,'')+value;this.href=abs;const m=abs.match(/^(https?:\/\/[^/]+)([^?#]*)/);this.origin=m[1];this.pathname=m[2]||'/'}};
new Function('self','caches','fetch','URL','Response','AbortController','setTimeout','clearTimeout',files['sw.js'])(self,caches,fetch,URLCtor,globalThis.Response||class{},globalThis.AbortController||class{constructor(){this.signal={}}abort(){}},setTimeout,clearTimeout);
const req=(path,mode='navigate')=>({url:base+path,method:'GET',mode,headers:{has:()=>false}});
async function event(request){let p;handlers.fetch({request,respondWith:v=>p=v});return p?await p:undefined}
await event(req('?v=356'));await event(req('english/?view=review&v=356'));
online=false;
check(await event(req('?view=gift&v=999'))===fakeResponse&&await event(req('english/?v=999&view=daily'))===fakeResponse,'offline service worker navigates root and English view URLs through canonical cached HTML');
check(await event(req('unknown-page'))===undefined,'offline worker does not intercept unrelated pages');
// Exercise the worker's real install/activate/fetch event handlers with independent cache storage.
const offlineCore=JSON.parse(files['sw.js'].match(/const CORE=(\[.*?\]),VOICES=/)[1]);
function workerFixture(failure=''){
 const buckets=new Map(),events={},calls=[];let isOnline=true,claimed=0,mismatchAfter=false;
 const resp=(body,type='text/html',status=200)=>({ok:status>=200&&status<300,status,headers:{get:()=>type},clone(){return this},text:async()=>body});
 const key=x=>typeof x==='string'?x:x.url;
 const cacheFor=name=>{if(!buckets.has(name))buckets.set(name,new Map());const m=buckets.get(name);return {keys:async()=>[...m.keys()].map(url=>({url})),match:async k=>m.get(key(k)),put:async(k,v)=>m.set(key(k),v),delete:async k=>m.delete(key(k))}};
 const c={open:async n=>cacheFor(n),keys:async()=>[...buckets.keys()],delete:async n=>buckets.delete(n)};
 const MIME=p=>p.endsWith('.js')?'text/javascript':p.endsWith('.css')?'text/css':p.endsWith('.webp')?'image/webp':p.endsWith('.json')?'application/json':'text/html';
 const network=async request=>{
  const u=key(request),p=new URLCtor(u).pathname;calls.push(u);
  if(!isOnline||failure==='interrupted'&&u.includes('offline.js?v=356-2'))throw Error('network interrupted');
  const html=p.endsWith('.html')||p.endsWith('/');return html?resp('<html data-street-version="'+(mismatchAfter||failure==='mismatch'&&p.endsWith('english/index.html')?'355':'356')+'">'):resp('asset',MIME(p));
 };
 const w={registration:{scope:base,update:async()=>{}},addEventListener:(n,f)=>events[n]=f,clients:{claim:async()=>{claimed++}}};
 const R=class{constructor(body,o){Object.assign(this,resp(body,o?.headers?.['content-type'],o?.status))}};
 new Function('self','caches','fetch','URL','Response','AbortController','setTimeout','clearTimeout',files['sw.js'])(w,c,network,URLCtor,R,globalThis.AbortController||class{constructor(){this.signal={}}abort(){}},setTimeout,clearTimeout);
 const trigger=async name=>{let p;events[name]({waitUntil:x=>p=x});return await p};
 const navigate=async(path,mode='navigate')=>{let p;events.fetch({request:req(path,mode),respondWith:x=>p=x});return await p};
 const seed=async()=>{
  const old=await c.open('street-offline-355');
  await old.put(base+'index.html',resp('<html data-street-version="355">'));
  await old.put(base+'english/index.html',resp('<html data-street-version="355">'));
  for(const p of offlineCore.filter(p=>!p.endsWith('.html')&&!p.startsWith('offline.js?')))await old.put(base+p,resp('old compatible asset',MIME(p.split('?')[0])));
  await old.put(base+'offline.js?v=355',resp('old changed asset','text/javascript'));
  await old.put(base+'voices334/0.json',resp('old voice','application/json'));
 };
 return {buckets,c,calls,trigger,navigate,seed,goOffline:()=>{isOnline=false},mismatchAfter:()=>{mismatchAfter=true},claimed:()=>claimed};
}
const migration=workerFixture();await migration.seed();await migration.trigger('install');
check(migration.buckets.has('street-offline-355')&&migration.claimed()===0,'old cache remains during successful staged install and before activation');
const updated=await migration.c.open('street-offline-356-2');
check((await updated.match(base+'index.html')).status===200&&(await updated.match(base+'english/index.html')).status===200&&!!await updated.match(base+'offline.js?v=356-2'),'staged candidate validates both pages and updated loader before activation');
check(await (await updated.match(base+'voices334/0.json')).text()==='old voice'&&!migration.calls.includes(base+'voices334/0.json'),'compatible optional AI voices reused without download');
await migration.trigger('activate');
check(!migration.buckets.has('street-offline-355')&&migration.claimed()===1,'old cache retired only after complete new worker activation');
await migration.navigate('?v=356');migration.goOffline();
const englishAfter=await migration.navigate('english/?view=review&v=356');
check(englishAfter.status===200&&(await englishAfter.text()).includes('data-street-version="356"'),'only town visited online after upgrade, English offline opens matching v356 page instead of 503');
for(const kind of ['mismatch','interrupted']){
 const broken=workerFixture(kind);await broken.seed();let rejected=false;
 try{await broken.trigger('install')}catch{rejected=true}
 const old=await broken.c.open('street-offline-355');
 check(rejected&&broken.claimed()===0&&broken.buckets.has('street-offline-355')&&(await (await old.match(base+'english/index.html')).text()).includes('data-street-version="355"')&&!!await old.match(base+'voices334/0.json')&&!broken.buckets.has('street-offline-356-2-staging'),'failed '+kind+' install preserves previous version pages and voices without activating');
}
const stale=workerFixture();await stale.seed();const interruptedCache=await stale.c.open('street-offline-356-2-staging');await interruptedCache.put(base+'english/index.html',{ok:false,status:500,headers:{get:()=> 'text/html'},clone(){return this},text:async()=>''});await stale.trigger('install');await stale.trigger('activate');check((await stale.navigate('english/?v=356')).status===200,'stale interrupted staging cache is replaced safely on next install');
stale.mismatchAfter();const stalePage=await stale.navigate('english/?v=356');check((await stalePage.text()).includes('data-street-version="356"'),'active worker never substitutes mismatched network HTML for a validated cached page');
const evicted=workerFixture();await evicted.seed();await evicted.trigger('install');await (await evicted.c.open('street-offline-356-2')).delete(base+'voices334/0.json');await evicted.trigger('activate');evicted.goOffline();check(evicted.buckets.has('street-offline-355')&&(await (await evicted.navigate('voices334/0.json','cors')).text())==='old voice','if compatible AI voice disappears before activation, retain old cache and recover voice offline without using old HTML');
const fresh=workerFixture();await fresh.trigger('install');await fresh.trigger('activate');check(fresh.calls.length===3&&fresh.claimed()===1,'first install stages both pages and changed loader without automatic full audio/core download');
const practiceWindow={};new Function('window',files['practice-flow.js'])(practiceWindow);const H=practiceWindow.StreetPractice.createHistory();
H.remember('a','one');H.remember('a','two');
check(H.prioritize(['two','three','one'],'a').join(',')==='three,one,two','recent practice items deferred, preserving all questions and oldest first');
check(H.prioritize(['two'],'a')[0]==='two'&&H.prioritize(['one','two'],'b').join(',')==='one,two','single-word review never stuck; independent scopes preserve priority');
check(H.prioritize(['new1','new2','two'],'a').join(',')==='new1,new2,two','non-recent newly unlocked questions preserve their priority');
const managerStart=main.indexOf('function beginOrder('),managerEnd=main.indexOf('let feedbackToneId',managerStart);
const startManager=new Function("let economyBusy=false,job=null;const reloadTownData=()=>{},openShop=()=>true,manager=()=>{},ledger=()=>({level:1,sales:8}),nextTicket=()=>({word:'玉米',others:['豆漿','蛋餅'],turn:3}),shuffle=a=>a,shopRiddles={玉米:'riddle'},drawOrder=()=>{},window={scrollTo(){}};"+main.slice(managerStart,managerEnd)+";return style=>{beginOrder({id:'breakfast',items:[{w:'玉米',z:['ㄩˋ','ㄇㄧˇ']},{w:'豆漿'},{w:'蛋餅'}]},style);return job}")();
const normal=startManager('normal'), listening=startManager('listening');
check(normal.style==='normal'&&normal.riddle==='riddle'&&normal.options.length===3,'normal manager keeps original riddle and distractors');
check(listening.style==='listening'&&!listening.englishShown&&!listening.chineseShown&&listening.riddle===null&&listening.check===null&&listening.options.length===3,'listening manager starts without written clues or yes/no shortcut, same choice count');
check(main.includes('hideEnglish=listening&&pick&&!job.englishShown')&&main.includes('aria-controls="orderEnglish orderTextTools"')&&main.includes('job.chineseShown=$')&&main.includes('beginOrder(s,order.style)'),'listening scaffold is optional and next order preserves selected mode');
const requestText=main.match(/const requests=(\{.*?\}),voicePaths=/)[1],shopText=main.match(/const shops=(\[.*\]);/)[1],productText=main.match(/const productEnglish=(\{.*\});/)[1],trackText=main.match(/const streetTracks=new Map\((\[.*\])\.map/)[1];
const tracks=new Map(JSON.parse(trackText)),requests=JSON.parse(requestText),shops=JSON.parse(shopText),productEnglish=JSON.parse(productText);
const orderStart=main.indexOf('function orderLines('),orderEnd=main.indexOf('\n}',orderStart)+2,lines=new Function('requests','productEnglish',main.slice(orderStart,orderEnd)+';return orderLines')(requests,productEnglish);
const allLines=shops.flatMap(s=>requests[s.id].flatMap((_,i)=>lines(s,i).map(x=>x[1])));check(allLines.length===660&&allLines.every(l=>tracks.has(l)),'all 660 listening order lines map to existing character audio tracks');
const required=[...main.matchAll(/<script[^>]*src="([^"]*)"/g)].map(x=>x[1]);
check(required.every(p=>files['offline.js'].includes(JSON.stringify(p)))&&files['offline.js'].includes('voices334/41.json')&&files['offline.js'].includes('words336/9.js'),'offline manifest includes main scripts and all AI voice chunk ranges');
check(files['offline.js'].includes('park-motion.css?v=322')&&files['offline.js'].includes('art/decor-347-lake.webp')&&files['offline.js'].includes('art/park-320-shell.webp')&&files['sw.js'].includes('art/decor-321-swingseat.webp'),'offline manifest includes park CSS, decor images and animation layers');
const ofs=files['offline.js'],oa=ofs.indexOf('async function verify('),ob=ofs.indexOf('async function prepare(',oa);const verify=new Function('const VERSION="356";'+ofs.slice(oa,ob)+';return verify')();for(const [p,ty] of [['voices334/41.json','application/json'],['words336/9.js','text/javascript'],['park-motion.css?v=322','text/css'],['art/decor-347-lake.webp','image/webp']])await verify({ok:true,headers:{get:()=>ty}},p);check(true,'offline downloader accepts correct JS/JSON/CSS/WebP MIME types without treating JSON as JS');
for(const r of results)log('PASS '+r);
return results;
}
const files=Object.fromEntries(['index.html','english/index.html','shared-wallet.js','review-progress.js','full-backup.js','offline.js','sw.js','practice-flow.js'].map(p=>[p,fs.readFileSync(path.join(__dirname,'..',p),'utf8')]));
runStabilityTests(files).then(r=>console.log(r.length+' checks passed')).catch(e=>{console.error(e);process.exitCode=1});
