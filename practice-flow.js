/* Session-only queue diversity; no game progress or answer statistics stored here. */
(function(root){
'use strict';
function createHistory(limit=4){
 const recent=new Map();
 function remember(scope,value){
  const old=recent.get(scope)||[];recent.set(scope,[value,...old.filter(x=>x!==value)].slice(0,limit));
 }
 function prioritize(items,scope,key=x=>x){
  const history=recent.get(scope)||[],unique=new Set(items.map(key));
  const avoid=history.filter(x=>unique.has(x)).slice(0,Math.max(0,unique.size-1));
  const deferred=items.filter(x=>avoid.includes(key(x))).sort((a,b)=>avoid.indexOf(key(b))-avoid.indexOf(key(a)));
  return [...items.filter(x=>!avoid.includes(key(x))),...deferred];
 }
 return Object.freeze({remember,prioritize});
}
root.StreetPractice=Object.freeze({createHistory});
})(window);
