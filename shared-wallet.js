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
if(!sane(memory)){memory=legacy();try{localStorage.setItem(KEY,JSON.stringify(memory))}catch(e){}}
function snapshot(){const x=readJSON(KEY);if(sane(x))memory=x;return {...memory}}
function write(x){if(!sane(x))throw Error('金幣資料無效');localStorage.setItem(KEY,JSON.stringify(x));memory=x;return {...x}}
function notify(){window.dispatchEvent(new CustomEvent('street-wallet-change',{detail:snapshot()}))}
function exclusive(fn){return navigator.locks&&typeof navigator.locks.request==='function'?navigator.locks.request(LOCK,fn):Promise.resolve().then(fn)}
async function transaction(fn,apply){
 const result=await exclusive(()=>{const prev=snapshot(),next={...prev},result=fn(next);
  if(result===false)return {ok:false,wallet:prev};
  const committed=write(next);
  try{if(apply)apply(committed,result)}catch(e){write(prev);throw e}
  return {ok:true,wallet:committed,...(result||{})};
 });
 if(result.ok)notify();return result;
}
function earn(source,mission=true,apply){if(source!=='zh'&&source!=='en'&&source!=='manager'&&source!=='math')return Promise.reject(Error('不正確的學習來源'));return transaction(w=>{
 let bonus=0;if(mission){w.mission=(w.mission+1)%5;if(w.mission===0)bonus=10}
 const earned=source==='manager'?30:10,counter=source==='math'?'mathCount':source==='en'?'enCount':'zhCount';w[counter]=sum(w[counter],1);w.balance=sum(w.balance,earned+bonus);return {earned,bonus,total:earned+bonus};
 },apply)}
function spend(amount,apply,guard){if(!Number.isSafeInteger(amount)||amount<0)return Promise.reject(Error('不正確的金幣金額'));return transaction(w=>{if(w.balance<amount||(guard&&!guard()))return false;w.balance-=amount;return {spent:amount}},apply)}
function resetTown(apply){return transaction(w=>{w.balance=0;w.mathCount=0;w.zhCount=0;w.mission=0;return {}},apply)}
window.StreetWallet=Object.freeze({key:KEY,snapshot,earn,spend,resetTown,isPersisted:()=>sane(readJSON(KEY)),subscribe(fn){window.addEventListener('street-wallet-change',fn);window.addEventListener('storage',e=>{if(e.key===KEY)fn(e)});return fn}});
})();
