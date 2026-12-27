/* 小小商店街：同一瀏覽器、同一網站的共用金幣與學習任務。一次性遷移舊兩套餘額。 */
(function(){
'use strict';
const KEY='little-learning-street-shared-wallet-v1',ZH='bopomofo-shopping-street-v1',EN='little-learning-island-english-beta-v1';
const LOCK='little-learning-street-wallet-v1-write';
const n=v=>Number.isFinite(v)&&v>=0?Math.min(Number.MAX_SAFE_INTEGER,Math.floor(v)):0;
const readJSON=k=>{try{const x=localStorage.getItem(k);return x?JSON.parse(x):null}catch(e){return null}};
const sane=x=>x&&x.version===1&&Number.isSafeInteger(x.balance)&&x.balance>=0&&Number.isSafeInteger(x.zhCount)&&x.zhCount>=0&&Number.isSafeInteger(x.enCount)&&x.enCount>=0&&Number.isInteger(x.mission)&&x.mission>=0&&x.mission<5;
const sum=(a,b)=>Math.min(Number.MAX_SAFE_INTEGER,n(a)+n(b));
function legacy(){
 const zh=readJSON(ZH)||{},en=readJSON(EN)||{};
 const enCorrect=Object.values(en.stats||{}).reduce((total,v)=>sum(total,v?.correct),0);
 return {version:1,balance:sum(zh.coins,en.coins),zhCount:n(zh.count),enCount:Math.max(enCorrect,Math.floor(n(en.coins)/10)),mission:n(zh.orders)%5};
}
let memory=readJSON(KEY);
if(!sane(memory)){memory=legacy();try{if(!localStorage.getItem('street-full-restore-pending'))localStorage.setItem(KEY,JSON.stringify(memory))}catch(e){}}
function snapshot(){const x=readJSON(KEY);if(sane(x))memory=x;return {...memory}}
function write(x){if(!sane(x))throw Error('金幣資料無效');localStorage.setItem(KEY,JSON.stringify(x));memory=x;return {...x}}
function notify(){window.dispatchEvent(new CustomEvent('street-wallet-change',{detail:snapshot()}))}
function exclusive(fn){return navigator.locks&&typeof navigator.locks.request==='function'?navigator.locks.request(LOCK,fn):Promise.resolve().then(fn)}
async function transaction(fn,apply){
 const result=await exclusive(()=>{if(localStorage.getItem('street-full-restore-pending'))throw Error('完整遊戲還原中');const prev=snapshot(),next={...prev},result=fn(next);
  if(result===false)return {ok:false,wallet:prev};
  const committed=write(next);
  try{if(apply)apply(committed,result)}catch(e){write(prev);throw e}
  return {ok:true,wallet:committed,...(result||{})};
 });
 if(result.ok)notify();return result;
}
const dayFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'});
function daily(w=snapshot()){
 const date=dayFormat.format(new Date()),old=w.daily?.date===date?w.daily:{};
 const d={date,zh:n(old.zh),en:n(old.en),math:n(old.math),guests:[...(old.guests||[])],review:[...(old.review||[])]};
 const tasks=[['注音商店交貨',d.zh,5],['英文訂單或英文練習',d.en,3],['收銀機結帳',d.math,3],['招待不同動物',d.guests.length,3],['答對不同的英文錯題',d.review.length,3]];
 const done=tasks.filter(([,a,b])=>a>=b).length;
 return {d,tasks,done,pending:n(w.boxes),opened:n(w.opened),stickers:[...(w.stickers||[])],last:w.lastGift}
}
function progress(w,source,detail){
 const {d,done}=daily(w);
 if(source==='zh')d.zh++;else if(source==='math')d.math++;else d.en++;
 if(detail.guest&&!d.guests.includes(detail.guest))d.guests.push(detail.guest);
 if(detail.review&&d.review.length<3&&!d.review.includes(detail.review))d.review.push(detail.review);
 w.daily=d;
 if(done<3&&daily(w).done>=3)w.boxes=sum(w.boxes,1)
}
function openGift(apply){return transaction(w=>{
 if(!n(w.boxes))return false;
 w.boxes--;w.opened=sum(w.opened,1);
 const coins=[20,30,40][Math.floor(Math.random()*3)],stickers=[...(w.stickers||[])];
 const ids=Array.from({length:7},(_,i)=>i).filter(i=>!stickers.includes(i));
 const sticker=ids.length?ids[Math.floor(Math.random()*ids.length)]:null;
 if(sticker!==null)stickers.push(sticker);
 w.stickers=stickers;w.balance=sum(w.balance,coins);
 const decor=w.opened%3===0?['rose','kite','birdhouse','bench','sunflower','lantern','duck'][Math.floor(Math.random()*7)]:null;
 w.lastGift={coins,sticker,decor};return w.lastGift
 },apply)}
function earn(source,mission=true,apply,detail={}){if(source!=='zh'&&source!=='en'&&source!=='manager'&&source!=='math')return Promise.reject(Error('不正確的學習來源'));return transaction(w=>{
 let bonus=0;if(mission){progress(w,source,detail);w.mission=(w.mission+1)%5;if(w.mission===0)bonus=10}
 const earned=source==='manager'?30:10,counter=source==='math'?'mathCount':(source==='en'||source==='manager')?'enCount':'zhCount';w[counter]=sum(w[counter],1);w.balance=sum(w.balance,earned+bonus);return {earned,bonus,total:earned+bonus};
 },apply)}
function spend(amount,apply,guard){if(!Number.isSafeInteger(amount)||amount<0)return Promise.reject(Error('不正確的金幣金額'));return transaction(w=>{if(w.balance<amount||(guard&&!guard()))return false;w.balance-=amount;return {spent:amount}},apply)}
function resetTown(apply){return transaction(w=>{delete w.daily;delete w.opened;delete w.stickers;delete w.boxes;delete w.lastGift;w.balance=0;w.mathCount=0;w.zhCount=0;w.mission=0;return {}},apply)}
window.StreetWallet=Object.freeze({key:KEY,snapshot,earn,daily,openGift,spend,resetTown,isPersisted:()=>sane(readJSON(KEY)),subscribe(fn){window.addEventListener('street-wallet-change',fn);window.addEventListener('storage',e=>{if(e.key===KEY)fn(e)});return fn}});
})();
