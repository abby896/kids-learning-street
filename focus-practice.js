/* 注音小小商店街 3.12：易混音小郵局。題組以同聲調、同其餘音素的最小對立音節配對；原商店題庫不變。 */
(function(){
'use strict';
const groups=[{"id":"retro","label":"ㄔ・ㄘ","desc":"翹舌音和不翹舌音","pairs":[["cha","ㄔㄚ","插","ca","ㄘㄚ","擦"],["chai2","ㄔㄞˊ","柴","cai2","ㄘㄞˊ","才"],["chao","ㄔㄠ","抄","cao","ㄘㄠ","操"],["chao3","ㄔㄠˇ","吵","cao3","ㄘㄠˇ","草"],["chi2","ㄔˊ","池","ci2","ㄘˊ","詞"],["chi3","ㄔˇ","尺","ci3","ㄘˇ","此"],["chi4","ㄔˋ","翅","ci4","ㄘˋ","刺"],["chan2","ㄔㄢˊ","纏","can2","ㄘㄢˊ","蠶"],["chan3","ㄔㄢˇ","產","can3","ㄘㄢˇ","慘"],["cheng2","ㄔㄥˊ","成","ceng2","ㄘㄥˊ","層"],["chu","ㄔㄨ","出","cu","ㄘㄨ","粗"],["chu4","ㄔㄨˋ","處","cu4","ㄘㄨˋ","醋"],["chui","ㄔㄨㄟ","吹","cui","ㄘㄨㄟ","催"],["chun","ㄔㄨㄣ","春","cun","ㄘㄨㄣ","村"],["chong","ㄔㄨㄥ","充","cong","ㄘㄨㄥ","聰"],["chong2","ㄔㄨㄥˊ","蟲","cong2","ㄘㄨㄥˊ","從"]]},{"id":"nasal","label":"ㄣ・ㄥ","desc":"練習前鼻音和後鼻音（含ㄧㄣ、ㄧㄥ）","pairs":[["zhen","ㄓㄣ","真","zheng","ㄓㄥ","睜"],["fen","ㄈㄣ","分","feng","ㄈㄥ","風"],["pen2","ㄆㄣˊ","盆","peng2","ㄆㄥˊ","朋"],["men2","ㄇㄣˊ","門","meng2","ㄇㄥˊ","萌"],["shen","ㄕㄣ","伸","sheng","ㄕㄥ","生"],["shen2","ㄕㄣˊ","神","sheng2","ㄕㄥˊ","繩"],["chen2","ㄔㄣˊ","沉","cheng2","ㄔㄥˊ","成"],["chen4","ㄔㄣˋ","趁","cheng4","ㄔㄥˋ","秤"],["zhen4","ㄓㄣˋ","振","zheng4","ㄓㄥˋ","正"],["gen","ㄍㄣ","根","geng","ㄍㄥ","耕"],["yin","ㄧㄣ","因","ying","ㄧㄥ","英"],["yin2","ㄧㄣˊ","銀","ying2","ㄧㄥˊ","營"],["jin4","ㄐㄧㄣˋ","近","jing4","ㄐㄧㄥˋ","靜"],["jin","ㄐㄧㄣ","金","jing","ㄐㄧㄥ","京"],["xin","ㄒㄧㄣ","心","xing","ㄒㄧㄥ","星"],["xin4","ㄒㄧㄣˋ","信","xing4","ㄒㄧㄥˋ","姓"],["qin","ㄑㄧㄣ","親","qing","ㄑㄧㄥ","青"],["qin2","ㄑㄧㄣˊ","琴","qing2","ㄑㄧㄥˊ","晴"],["min2","ㄇㄧㄣˊ","民","ming2","ㄇㄧㄥˊ","名"],["lin2","ㄌㄧㄣˊ","林","ling2","ㄌㄧㄥˊ","鈴"],["yin3","ㄧㄣˇ","引","ying3","ㄧㄥˇ","影"]]},{"id":"vowel","label":"ㄜ・ㄡ","desc":"單韻母與複韻母","pairs":[["ge","ㄍㄜ","哥","gou","ㄍㄡ","勾"],["ge4","ㄍㄜˋ","個","gou4","ㄍㄡˋ","夠"],["ke4","ㄎㄜˋ","刻","kou4","ㄎㄡˋ","扣"],["ke3","ㄎㄜˇ","可","kou3","ㄎㄡˇ","口"],["he2","ㄏㄜˊ","河","hou2","ㄏㄡˊ","猴"],["he4","ㄏㄜˋ","賀","hou4","ㄏㄡˋ","厚"],["che","ㄔㄜ","車","chou","ㄔㄡ","抽"],["che3","ㄔㄜˇ","扯","chou3","ㄔㄡˇ","醜"],["che4","ㄔㄜˋ","撤","chou4","ㄔㄡˋ","臭"],["she4","ㄕㄜˋ","社","shou4","ㄕㄡˋ","售"],["she3","ㄕㄜˇ","捨","shou3","ㄕㄡˇ","手"],["zhe4","ㄓㄜˋ","這","zhou4","ㄓㄡˋ","皺"],["zhe","ㄓㄜ","遮","zhou","ㄓㄡ","粥"],["re4","ㄖㄜˋ","熱","rou4","ㄖㄡˋ","肉"],["le4","ㄌㄜˋ","樂","lou4","ㄌㄡˋ","漏"]]}];
const questions=groups.flatMap(g=>g.pairs.flatMap(p=>[0,1].map(side=>{
 const a=side*3,b=(1-side)*3;
 return {id:g.id+':'+p[0]+':'+p[3]+':'+side,group:g.id,label:g.label,correct:{audio:p[a],z:p[a+1],word:p[a+2]},other:{audio:p[b],z:p[b+1],word:p[b+2]}};
})));
const qbyid=new Map(questions.map(q=>[q.id,q]));
const get=id=>document.getElementById(id);
const nav=document.createElement('button');nav.id='navFocus';nav.type='button';nav.textContent='易混音練習';get('navDecor').before(nav);
const style=document.createElement('style');style.textContent=`
.nav{grid-template-columns:repeat(5,minmax(0,1fr))}
@media(max-width:440px){.nav{grid-template-columns:repeat(3,minmax(0,1fr))}}
#focusPage{padding:20px 18px 24px;margin-bottom:14px;background:linear-gradient(#fffdf4,#fbf2df)}
#focusPage h2{margin:0;color:#527460;font-size:clamp(25px,4vw,32px)}
.fp-heading{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:16px}
.fp-heading p{margin:6px 0 0;color:#746653}
.fp-animal{width:86px;height:86px;flex:none;background:#f0e8d4;border:2px solid #dfcfb3;border-radius:50%;display:grid;place-items:center}
.fp-animal svg{width:75px;height:75px}
.fp-level{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:14px}
.fp-level select{background:#fffdf7;border:2px solid #d7c3a4;border-radius:10px;min-height:42px;padding:8px;font-weight:700}
.fp-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.fp-group{background:#fffdf6;border:2px solid #d9c6a7;border-bottom-width:4px;border-radius:14px;padding:16px 7px;text-align:center;color:#4e6551;min-height:105px}
.fp-group strong{display:block;font-size:clamp(24px,4vw,34px);line-height:1.35}
.fp-group span{display:block;font-size:14px;color:#746653;margin:5px 0 0}
.fp-group:disabled{opacity:.5;cursor:default}
.fp-group.alt{background:#e8edd9;border-color:#b4c4a0}
.fp-group.alt strong{font-size:clamp(19px,3vw,26px)}
.fp-roundtop{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.fp-track{display:flex;gap:5px;margin-bottom:14px}
.fp-track span{height:8px;flex:1;border-radius:20px;background:#e7dbc8}
.fp-track span.on{background:#81a478}
.fp-track span.current{background:#dfb26d}
.fp-question{text-align:center;background:#fffdf7;border:2px solid #dccbb0;border-radius:20px;padding:18px 10px;max-width:700px;margin:0 auto}
.fp-question h3{font-size:24px;margin:0 0 12px;color:#456650}
.fp-sound{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:18px;padding:13px 22px;border:2px solid #92ad82;font-size:23px;font-weight:800;background:#e2edd1;color:#426b50;min-height:56px;box-shadow:0 3px 0 #b8c9a2}
.fp-sound svg{width:29px;height:29px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fp-status{font-size:14px;min-height:21px;color:#756751;margin:8px 0 12px}
.fp-options{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:480px;margin:12px auto}
.fp-opt{font-size:clamp(35px,8vw,48px);font-weight:700;min-height:94px;border:3px solid #cdb58e;border-bottom-width:5px;border-radius:18px;background:#fff6df;letter-spacing:.015em}
.fp-opt:disabled{cursor:default;opacity:.65}
.fp-opt.correct{background:#dbe9cf;border-color:#82a276;color:#365c43;opacity:1}
.fp-opt.incorrect{border-color:#c99c7d;background:#fff0de}
.fp-input{height:68px;display:flex;align-items:center;justify-content:center;font-size:40px;letter-spacing:.08em;border:2px dashed #d4c5ac;border-radius:12px;max-width:360px;margin:10px auto;color:#405e48;background:#faf6eb}
.fp-input:empty:before{content:'請拼出注音';font-size:19px;letter-spacing:0;color:#8c826e}
.fp-keys{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;max-width:520px;margin:10px auto}
.fp-key{font-size:clamp(19px,4vw,26px);height:46px;border-radius:10px;border:2px solid #d4c1a0;background:#fff9ec;font-weight:700}
.fp-key:disabled{opacity:.5}
.fp-tools{display:flex;justify-content:center;flex-wrap:wrap;gap:7px}
.fp-feedback{min-height:35px;font-size:18px;margin:12px 0 3px;font-weight:700;color:#836449}
.fp-feedback.right{color:#46784f}
.fp-feedback.wrong{color:#94634f}
.fp-reveal{padding:14px 6px;background:#edf2e2;border:1px solid #c2d3b8;border-radius:15px;margin:10px auto;max-width:540px}
.fp-reveal strong{font-size:26px;color:#356248}
.fp-compare{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;margin:10px 0 0}
.fp-next{background:#527460!important;color:#fffdf7!important;border-color:#3e634c!important;font-size:20px!important;min-width:150px;margin-top:12px}
.fp-summary{text-align:center;font-size:18px;padding:24px 8px}
.fp-summary h3{font-size:29px;color:#527460;margin:0 0 12px}
.fp-summary .btn{margin:8px 4px}
@media(max-width:600px){#focusPage{padding:15px 12px}.fp-groups{grid-template-columns:repeat(2,minmax(0,1fr))}.fp-animal{width:64px;height:64px}.fp-animal svg{width:58px;height:58px}.fp-question{padding:14px 8px}.fp-key{height:42px}}
`;document.head.append(style);
const panel=document.createElement('section');panel.id='focusPage';panel.className='panel';panel.hidden=true;
panel.innerHTML=`
<div class="fp-heading"><div><h2>易混音小教室</h2><p>仔細聽，找出正確的注音。</p></div><div class="fp-animal" id="fpAnimal" aria-hidden="true"></div></div>
<div id="fpMenu"><div class="fp-level"><label for="fpMode">練習方式</label><select id="fpMode"><option value="choice">聽音二選一</option><option value="spell">聽音拼完整注音</option></select></div><div id="fpLoad" class="fp-status" role="status" hidden></div><div id="fpGroups" class="fp-groups"></div></div>
<div id="fpRound" hidden><div class="fp-roundtop"><button class="btn" id="fpReturn" type="button">返回選題</button><strong id="fpNumber"></strong></div><div class="fp-track" id="fpTrack" aria-hidden="true"></div>
<div class="fp-question"><h3 id="fpInstruction">聽一聽，是哪個音？</h3><button class="fp-sound" id="fpPlay" type="button" aria-label="播放題目錄音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM15 9c1.8 1.8 1.8 4.2 0 6M18 6c3.3 3.3 3.3 8.7 0 12"/></svg> 聽題目</button><div class="fp-status" id="fpStatus" role="status">按喇叭聽題目</div>
<div class="fp-options" id="fpOptions"></div>
<div id="fpSpell" hidden><div class="fp-input" id="fpInput" aria-label="目前輸入的注音" role="status"></div><div class="fp-keys" id="fpKeys"></div><div class="fp-tools"><button class="btn" id="fpBack" type="button">退格</button><button class="btn" id="fpClear" type="button">清除</button><button class="btn" id="fpCheck" type="button">確認送出</button></div></div>
<div class="fp-feedback" id="fpFeedback" role="status" aria-live="polite"></div><div class="fp-reveal" id="fpReveal" hidden><strong id="fpAnswer"></strong><div class="fp-compare"><button class="btn" id="fpHearCorrect" type="button"></button><button class="btn" id="fpHearOther" type="button"></button></div></div>
<button type="button" class="btn fp-next" id="fpNext" hidden>下一題</button></div></div>
<div class="fp-summary" id="fpSummary" hidden><h3>這一輪完成了！</h3><p id="fpScore"></p><p id="fpEarned"></p><button class="btn fp-next" id="fpAgain" type="button">再玩一輪</button><button class="btn" id="fpMenuBack" type="button">選其他練習</button></div>
`;
get('albumPage').after(panel);
try{get('fpAnimal').innerHTML=window.StreetArt.animal('小兔')}catch(e){}
let activeGroup='',activeMode='choice',deck=[],index=0,typed='',answered=false,madeMistake=false,heard=false,firstPass=0,options=[],player=null,playToken=0,queues={},screen='menu',loadState='idle';
const record=()=>{if(!data.focusMistakes||typeof data.focusMistakes!=='object'||Array.isArray(data.focusMistakes))data.focusMistakes={};return data.focusMistakes};
const missed=()=>Object.keys(record()).filter(id=>qbyid.has(id)&&record()[id]>0);
function stopFocus(){playToken++;if(player){try{player.pause();player.onended=null;player.onerror=null;player.onplaying=null;player.src='';}catch(e){}player=null;}}
function focusAudioURL(id){
 const v=window.SHOP_AUDIO&&window.SHOP_AUDIO[id];
 return v?'data:audio/mpeg;base64,'+v:'https://raw.githubusercontent.com/danibram/pwa-jiayou/ca4ebdb213810fa011a0164a6ef83a2679bfd11b/apps/web/public/audio/f/'+encodeURIComponent(id)+'.mp3';
}
function sound(x,isQuestion){
 if(page!=='focus'||!x)return;
 stopRecording();stopFocus();try{if(window.speechSynthesis)window.speechSynthesis.cancel()}catch(e){}
 let token=playToken;let a=new Audio();player=a;a.preload='auto';a.setAttribute('playsinline','');
 get('fpStatus').textContent='準備播放錄音…';
 a.onplaying=()=>{if(token!==playToken)return;get('fpStatus').textContent='播放中…';if(isQuestion&&!answered){heard=true;syncInput()}};
 a.onended=()=>{if(token!==playToken)return;get('fpStatus').textContent='播放完畢，可以再聽一次。'};
 a.onerror=()=>{if(token!==playToken)return;get('fpStatus').textContent='錄音未載入，請再點一次喇叭。';};
 a.src=focusAudioURL(x.audio);a.play().catch(()=>{if(token!==playToken)return;get('fpStatus').textContent='錄音暫時無法播放，請重試。'});
}
function showScreen(s){
 stopFocus();screen=s;get('fpMenu').hidden=s!=='menu';get('fpRound').hidden=s!=='round';get('fpSummary').hidden=s!=='summary';
}
function loadRecordings(){
 if(loadState!=='idle')return;
 loadState='loading';
 const files=["audio/focus1.js","audio/focus2.js","audio/focus3.js","audio/focus4.js","audio/focus5.js","audio/focus6.js","audio/focus7.js","audio/focus8.js","audio/focus9.js","audio/focus10.js","audio/focus11.js","audio/focus12.js","audio/focus13.js","audio/focus14.js"];
 const timer=setTimeout(()=>{if(loadState==='loading'){loadState='partial';if(page==='focus'&&screen==='menu')menu()}},12000);
 Promise.allSettled(files.map(path=>new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=path+'?v=312';script.onload=resolve;script.onerror=reject;document.head.append(script);
 }))).then(()=>{
  clearTimeout(timer);loadState=questions.every(q=>window.SHOP_AUDIO?.[q.correct.audio])?'ready':'partial';
  if(page==='focus'&&screen==='menu')menu();
 });
}
function groupButton(label,sub,id,alt=false,disabled=false){
 const b=document.createElement('button');b.type='button';b.className='fp-group'+(alt?' alt':'');b.disabled=disabled||loadState==='loading';
 const a=document.createElement('strong');a.textContent=label;const c=document.createElement('span');c.textContent=sub;b.append(a,c);b.onclick=()=>start(id);return b;
}
function menu(){
 showScreen('menu');const notice=get('fpLoad');notice.hidden=loadState==='ready'||loadState==='idle';notice.textContent=loadState==='loading'?'正在準備國語錄音，請稍候…':loadState==='partial'?'部分內建錄音未載入，會嘗試原始錄音來源。':'';const grid=get('fpGroups');grid.replaceChildren();groups.forEach(g=>grid.append(groupButton(g.label,g.pairs.length*2+' 題',g.id)));
 grid.append(groupButton('混合練習',questions.length+' 題・隨機抽題','all',true),groupButton('錯題再練',missed().length+' 題待複習','mistakes',true,missed().length===0));
}
function take(group){
 if(group==='mistakes')return shuffle(missed().map(id=>qbyid.get(id))).slice(0,10);
 const bank=group==='all'?questions:questions.filter(q=>q.group===group);
 const q=queues[group]&&queues[group].length?queues[group]:shuffle(bank);
 const next=q.splice(0,10);queues[group]=q;return next;
}
function start(group){
 const next=take(group);if(!next.length){menu();return}
 activeGroup=group;activeMode=get('fpMode').value;deck=next;index=0;firstPass=0;showScreen('round');newQuestion();
}
function makeOption(x){
 const el=document.createElement('button');el.className='fp-opt';el.type='button';el.textContent=x.z;el.disabled=!heard;el.addEventListener('click',()=>answer(x.z,el));return el;
}
function syncInput(){
 get('fpOptions').querySelectorAll('button').forEach(b=>b.disabled=!heard||answered);
 get('fpKeys').querySelectorAll('button').forEach(b=>b.disabled=!heard||answered);
 get('fpBack').disabled=!heard||answered||!typed;get('fpClear').disabled=!heard||answered||!typed;get('fpCheck').disabled=!heard||answered||!typed;
 get('fpInput').textContent=typed;
}
function setTyped(s){if(!heard||answered)return;typed=s.slice(0,5);get('fpFeedback').textContent='';get('fpFeedback').className='fp-feedback';syncInput()}
function newQuestion(){
 stopFocus();const q=deck[index];if(!q)return;
 typed='';answered=false;madeMistake=false;heard=false;options=shuffle([q.correct,q.other]);
 get('fpNumber').textContent=q.label+'　第 '+(index+1)+' / '+deck.length+' 題';
 get('fpTrack').replaceChildren(...deck.map((_,i)=>{let e=document.createElement('span');e.className=i<index?'on':i===index?'current':'';return e}));
 get('fpInstruction').textContent=activeMode==='spell'?'聽一聽，拼出完整注音':'聽一聽，是哪個音？';
 get('fpStatus').textContent='按喇叭聽題目';get('fpFeedback').className='fp-feedback';get('fpFeedback').textContent='';
 get('fpReveal').hidden=true;get('fpAnswer').textContent='';get('fpHearCorrect').textContent='';get('fpHearOther').textContent='';
 get('fpNext').hidden=true;get('fpNext').textContent=index===deck.length-1?'看本輪成果':'下一題';
 get('fpOptions').hidden=activeMode!=='choice';get('fpOptions').replaceChildren(...(activeMode==='choice'?options.map(makeOption):[]));get('fpSpell').hidden=activeMode!=='spell';
 syncInput();sound(q.correct,true);
}
function answer(z,el){
 if(!heard||answered||!deck[index])return;const q=deck[index],feedback=get('fpFeedback');
 if(z!==q.correct.z){
  if(!madeMistake){record()[q.id]=(Number(record()[q.id])||0)+1;save();}
  madeMistake=true;feedback.className='fp-feedback wrong';feedback.textContent='再聽一次，試試看！';
  if(el){el.classList.add('incorrect');setTimeout(()=>el.classList.remove('incorrect'),550)}return;
 }
 answered=true;stopFocus();feedback.className='fp-feedback right';feedback.textContent='答對了！獲得 10 枚金幣。';get('fpStatus').textContent='可以重聽兩個音，比較看看。';
 if(!madeMistake){firstPass++;delete record()[q.id]}
 data.count++;data.coins+=10;save();updateMeta();
 get('fpAnswer').textContent=q.correct.word+'　'+q.correct.z;get('fpReveal').hidden=false;
 get('fpHearCorrect').textContent='聽 '+q.correct.z;get('fpHearOther').textContent='聽 '+q.other.z;
 get('fpOptions').querySelectorAll('button').forEach(b=>{if(b.textContent===q.correct.z)b.classList.add('correct')});get('fpTrack').children[index].className='on';
 get('fpNext').hidden=false;syncInput();
}
function next(){
 if(!answered)return;if(index+1<deck.length){index++;newQuestion();return;}
 showScreen('summary');get('fpScore').textContent='第一次就答對 '+firstPass+' / '+deck.length+' 題';get('fpEarned').textContent='獲得 '+deck.length*10+' 枚金幣，待複習 '+missed().length+' 題。';
}
for(const key of [...symbols,...Array.from(tone)]){
 const b=document.createElement('button');b.className='fp-key';b.type='button';b.textContent=key;b.onclick=()=>setTyped(typed+key);get('fpKeys').append(b);
}
get('fpBack').onclick=()=>setTyped(typed.slice(0,-1));get('fpClear').onclick=()=>setTyped('');get('fpCheck').onclick=()=>answer(typed);get('fpPlay').onclick=()=>sound(deck[index]?.correct,true);
get('fpHearCorrect').onclick=()=>{if(answered)sound(deck[index]?.correct,false)};
get('fpHearOther').onclick=()=>{if(answered)sound(deck[index]?.other,false)};
get('fpNext').onclick=next;get('fpReturn').onclick=menu;get('fpMenuBack').onclick=menu;get('fpAgain').onclick=()=>activeGroup==='mistakes'&&!missed().length?menu():start(activeGroup);
document.addEventListener('keydown',e=>{if(page!=='focus'||screen!=='round'||activeMode!=='spell'||answered||!heard||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||['INPUT','SELECT'].includes(document.activeElement.tagName))return;if(e.key==='Backspace'){e.preventDefault();setTyped(typed.slice(0,-1))}else if(e.key==='Enter'){if(document.activeElement.tagName==='BUTTON')return;e.preventDefault();answer(typed)}else if(keyMap[e.key.toLowerCase()]){e.preventDefault();setTyped(typed+keyMap[e.key.toLowerCase()])}else if([...symbols,...tone].includes(e.key)){e.preventDefault();setTyped(typed+e.key)}});
const previousShow=showPage;
showPage=function(p){stopFocus();previousShow(p);panel.hidden=p!=='focus';nav.className=p==='focus'?'active':'';nav.setAttribute('aria-current',p==='focus'?'page':'false');if(p==='focus'){loadRecordings();menu()}};
nav.onclick=()=>showPage('focus');
menu();
})();
