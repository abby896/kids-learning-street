/* 錯題練習與累計統計分開：舊紀錄保留，首次答對連續三次才移出錯題庫。 */
(function(root){
'use strict';
function normalize(v){
 if(!v||!Number.isSafeInteger(v.attempts)||!Number.isSafeInteger(v.correct)||v.attempts<0||v.correct<0||v.correct>v.attempts)return null;
 const wasWrong=v.attempts>v.correct;
 const valid=typeof v.reviewPending==='boolean'&&Number.isInteger(v.reviewStreak)&&v.reviewStreak>=0&&v.reviewStreak<=3&&(v.reviewPending?v.reviewStreak<3:(!wasWrong||v.reviewStreak===3));
 return {attempts:v.attempts,correct:v.correct,reviewPending:valid?v.reviewPending:wasWrong,reviewStreak:valid?v.reviewStreak:0};
}
function needsReview(v){return normalize(v)?.reviewPending===true}
function record(v,correct,firstTry=true){
 const s=normalize(v)||{attempts:0,correct:0,reviewPending:false,reviewStreak:0};
 s.attempts=Math.min(Number.MAX_SAFE_INTEGER,s.attempts+1);
 if(!correct){s.reviewPending=true;s.reviewStreak=0;return s}
 s.correct=Math.min(s.attempts,s.correct+1);
 if(s.reviewPending&&firstTry){
  s.reviewStreak=Math.min(3,s.reviewStreak+1);
  if(s.reviewStreak===3)s.reviewPending=false;
 }
 return s;
}
root.StreetReview=Object.freeze({normalize,needsReview,record});
})(window);
