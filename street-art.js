/* Original SVG illustrations for 小小商店街. No external image services. */
(function(){
const ink='#795a48', cream='#fff2d6', green='#82aa79', pink='#e98e90', gold='#edbc65', blue='#87b8c8', brown='#b78051';
const r=(x,y,w,h,f,rx=5,s=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+s+'" stroke-width="2.2"/>';
const e=(x,y,rx,ry,f,s=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="2.2"/>';
const c=(x,y,rr,f,s=ink)=>e(x,y,rr,rr,f,s);
const p=(d,f,s=ink,w=2.2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const l=(d,s=ink,w=2.2)=>p(d,'none',s,w);
const g=(t,b)=>'<g transform="'+t+'">'+b+'</g>';
const dots=(coords,f,rad=2)=>coords.map(([x,y])=>c(x,y,rad,f,'none')).join('');
const svg=(b,shadow=true)=>'<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+(shadow?e(60,87,40,6,'#c0aa8f','none'):'')+b+'</svg>';
const leaf=(x,y,rot=0)=>g('translate('+x+' '+y+') rotate('+rot+')',p('M0 0 Q-21 -19 -35 -2 Q-17 13 0 0',green));
const star=(x,y,f=gold)=>g('translate('+x+' '+y+')',p('M0 -10 L3 -3 10 -3 5 2 7 9 0 5 -7 9 -5 2 -10 -3 -3 -3Z',f));
const bun=(round=true)=>p(round?'M19 61Q14 39 33 25L60 10 86 25Q106 39 101 61Q99 80 60 81Q21 80 19 61Z':'M18 61V39Q18 18 44 18H77Q102 18 102 39V61Q102 79 80 79H40Q18 79 18 61Z',cream)+l(round?'M60 14Q42 30 45 49M60 14V43M60 14Q78 29 75 49':'M29 32Q57 18 85 31','#d7b88d',3);
const bread=(toast=false)=>toast?p('M23 78V34Q10 14 33 12H87Q110 14 97 34V78Z',brown)+p('M30 70V34Q19 20 35 19H85Q101 20 90 34V70Z',cream):g('rotate(-24 60 48)',r(9,27,102,42,brown,21)+l('M29 34l9 20M48 34l9 20M67 34l9 20M86 34l9 20','#f6d7a4',5));
const apple=(f='#df7568')=>p('M60 29Q29 11 18 44Q9 70 35 83Q48 89 60 80Q74 89 88 81Q110 63 102 41Q91 15 60 29Z',f)+l('M60 32Q62 18 67 13',ink,4)+leaf(64,19,160)+l('M28 43q-7 12 -3 21','#ffe4d4',4);
const citrus=(f)=>c(60,51,34,f)+leaf(64,18,158)+l('M39 34q-9 8 -9 20','#fff2c2',4)+dots([[77,58],[80,65],[69,70]],'#c28a49',1.2);
const cup=(f,straw=false,pearls=false)=>p('M34 26H86L79 82H41Z',f)+e(60,26,26,6,'#f7ead7')+(straw?l('M67 29L80 5','#ca7869',6):'')+(pearls?dots([[47,69],[57,75],[67,68],[73,76],[58,64]],'#6b5149',4):'')+l('M43 38l4 29','#fff9eb',3);
const mug=(f,body='#fff0d6')=>p('M82 38Q107 30 105 51Q103 70 82 64Z','none',ink,5)+r(27,30,57,49,body,10)+e(55,31,28,7,f)+l('M40 18q-7 -10 0 -15M60 18q-7 -10 0 -15','#bca18c',2.5);
const carton=(f,label)=>p('M32 29L45 11H77L88 29V82H32Z',f)+p('M32 29H88L77 11H45Z','#fff8e6')+l('M45 11L45 29M77 11L77 29')+r(39,40,42,28,'#fffaf0',4,'none')+label;
const berry=()=>p('M26 33Q60 18 94 33Q97 55 60 85Q23 55 26 33Z','#e87575')+p('M60 35L40 18 52 20 60 9 68 20 82 18Z',green)+dots([[42,42],[60,48],[77,42],[50,60],[69,60],[60,72]],'#ffe9a8',2.1);
const cake=()=>p('M17 48L76 19 105 35 105 78 17 78Z','#ebc18a')+p('M17 48L76 19 105 35 45 61Z','#ffe6dd')+p('M17 59L45 70 105 48V58L45 80 17 69Z','#e89c9a')+g('translate(62 21) scale(.32)',berry());
const pencil=(f=gold)=>g('rotate(32 60 50)',p('M51 15H69V72L60 89 51 72Z',f)+r(51,9,18,11,pink,3)+p('M51 72H69L60 89Z','#e9c7a1')+p('M57 83H63L60 89Z',ink)+l('M57 22v46','#fff3cd',3));
const book=(f=blue)=>g('rotate(-7 60 50)',r(25,16,70,72,f,6)+r(33,20,59,61,'#fff8e5',3)+r(26,16,65,63,f,5)+l('M35 17v62','#fff5d7',2.8)+r(45,30,36,21,'#fff8e5',3,'none')+l('M50 37h26M50 44h18','#b7a08b',2));
const ball=()=>c(60,49,35,gold)+p('M60 14Q28 50 60 84Q92 50 60 14Z',pink)+p('M25 50Q60 35 95 50Q60 65 25 50Z',blue)+l('M60 14Q28 50 60 84','#fff6d8',3);
/* Soft sculpted sticker faces, expressive features and individually drawn details. */
const animalKinds={'小兔':'rabbit','小熊':'bear','小貓':'cat','小狗':'dog','狐狸':'fox','熊貓':'panda','無尾熊':'koala'};
const animalCoats={rabbit:'#fff0dd',bear:'#c3976e',cat:'#e6c6a8',dog:'#f5d7a6',fox:'#e3a167',panda:'#fff4df',koala:'#c0cdca'};
const face=(kind='bear',coat=animalCoats[kind]||'#c3976e')=>{
let ears='',patch='',detail='',head=coat;
if(kind==='rabbit'){ears=p('M34 39Q17 8 28 1Q39 -5 48 15L55 34Z',head)+p('M65 34Q72 -2 86 2Q99 5 84 40Z',head)+p('M34 29Q26 11 31 7Q37 4 43 21L45 31Z','#efb3b5','none')+p('M73 30Q77 7 84 8Q90 11 82 32Z','#efb3b5','none');detail=p('M79 33Q62 16 65 13Q72 10 79 20Q87 7 94 13Q96 19 84 33Z','#ef9aa7')+e(80,24,6,5,'#f7bfc3')}
else if(kind==='cat'||kind==='fox'){ears=p('M26 48Q17 23 20 6Q35 11 49 33Z',head)+p('M72 33Q85 10 101 7Q104 25 94 48Z',head)+p('M26 13L43 34 29 39Z','#efb6ad','none')+p('M95 14L77 34 92 38Z','#efb6ad','none');if(kind==='fox')patch=p('M20 56Q38 41 60 62Q82 41 100 56Q98 84 60 89Q22 84 20 56Z','#fff2dc','none');else detail=p('M43 30q5 13 9 5l2 -12M62 24l2 12q4 7 8 -6','#b99a7f','none')+l('M24 66l-8 -3M24 72l-8 2M96 66l8 -3M96 72l8 2','#987861',1.7)}
else if(kind==='dog'){ears=p('M37 31Q8 22 10 48Q10 76 27 77Q42 70 37 31Z','#b98252')+p('M83 31Q112 22 110 48Q110 76 93 77Q78 70 83 31Z','#b98252');patch=e(76,50,15,19,'#e5ae79','none');detail=p('M25 28Q27 9 61 9Q89 9 94 31Q66 38 25 28Z','#e9bb75')+p('M22 27Q60 20 98 29L95 36Q61 41 22 34Z','#c99659')+l('M36 19q22 -8 42 0','#f9e3b6',3)}
else if(kind==='panda'){ears=c(29,29,16,'#6e625e')+c(91,29,16,'#6e625e')+c(29,28,8,'#9b8279','none')+c(91,28,8,'#9b8279','none');patch=g('rotate(22 42 54)',e(42,54,14,17,'#766966','none'))+g('rotate(-22 78 54)',e(78,54,14,17,'#766966','none'))}
else if(kind==='koala'){ears=p('M40 47Q12 56 6 30Q2 9 24 9Q43 10 44 33Z',head)+p('M80 47Q108 56 114 30Q118 9 96 9Q77 10 76 33Z',head)+e(24,28,13,15,'#eed0c6','none')+e(96,28,13,15,'#eed0c6','none');detail=p('M51 28q-10 -11 -3 -18q7 3 12 12q7 -13 13 -9q3 7 -7 15Z',head)}
else{ears=c(25,28,16,head)+c(95,28,16,head)+c(25,28,9,'#e9b3a0','none')+c(95,28,9,'#e9b3a0','none');detail=l('M44 29q12 -7 24 -3','#e5b994',3.5)}
const outline=p('M20 49Q20 29 43 27Q50 24 60 26Q71 24 79 28Q101 32 101 52Q111 73 89 84Q78 91 60 90Q42 91 28 83Q10 73 20 49Z',head);
const muzzle=(kind==='bear'||kind==='dog')?e(60,67,19,13,'#f9e3bd','none'):'';
const eyes=[42,78].map(x=>'<g class="blink-eye">'+e(x,55,4.6,6.3,'#654a3d','none')+c(x-1.3,52.9,1.6,'#fffaf2','none')+'</g>').join('');
const mouth=kind==='koala'?e(60,60,6.5,10,'#6c5650')+l('M55 72q5 4 10 0',ink,1.8):p('M55 61Q60 58 65 61Q65 66 60 67Q55 66 55 61Z','#7d5447','none')+p('M52 68Q60 75 68 68Q65 81 60 78Q55 80 52 68Z','#925c4b')+e(60,75,4,2.4,'#f5a5a4','none');
return ears+outline+patch+muzzle+e(30,67,9,5,'#f0aaa5','none')+e(90,67,9,5,'#f0aaa5','none')+eyes+mouth+detail+l('M29 45q2 -9 12 -12','#fff3de',3.5);
};
const bear=()=>e(60,65,22,22,'#ba936b')+e(37,76,10,11,'#ba936b')+e(83,76,10,11,'#ba936b')+g('translate(15 -1) scale(.75)',face())+p('M52 63L60 67 68 63V73L60 69 52 73Z',pink);
const A={
'蛋餅':g('rotate(-12 60 50)',r(13,29,80,44,brown,17)+l('M24 38q24 -9 53 0M24 54q22 -8 49 0','#f8d99a',5)+e(91,51,16,22,gold)+e(91,51,10,15,'#fff1ae')+l('M89 41l7 17M86 51l12 -5',green,3)),
'豆漿':cup('#f4e1b0',true)+e(54,52,7,4,'#d5b678')+e(65,59,7,4,'#d5b678'),
'飯糰':p('M14 74Q9 61 22 46L48 15Q60 4 72 15L98 46Q111 61 106 74Q100 85 60 85Q20 85 14 74Z','#fff9e6')+r(40,48,40,36,'#546d57',4)+dots([[33,46],[57,26],[70,35],[90,58]],'#d8c7a8',1.5),
'吐司':bread(true),'麵包':bread(),'包子':bun(),'饅頭':bun(false),
'油條':g('rotate(-18 60 48)',r(9,25,102,23,'#c68742',12)+r(11,43,100,24,'#e3a052',12)+l('M20 35h80M24 54h72','#f9ce87',4)),
'煎蛋':p('M16 50Q10 26 31 24Q44 10 62 23Q90 11 101 37Q119 57 99 74Q88 92 64 80Q38 92 21 75Q9 67 16 50Z','#fffaf0')+c(62,50,21,'#f4bf4c')+l('M48 45q1 -9 12 -9','#ffdd84',4),
'燒餅':g('rotate(-14 60 50)',r(12,23,96,56,'#ce9458',13)+r(17,24,86,49,'#e8b978',10)+dots([[31,35],[50,30],[73,39],[90,33],[37,57],[62,60],[83,55]],'#fff4ce',2.6)),
'漢堡':p('M16 41Q20 10 60 9Q100 10 104 41Z',gold)+dots([[38,24],[56,19],[74,24],[87,32]],'#fff4d4',2.5)+p('M15 45Q29 37 42 46Q58 38 73 46Q91 36 105 45L101 55H19Z',green)+r(18,53,84,13,'#886044',5)+p('M18 66H102Q104 83 84 84H36Q16 83 18 66Z',gold)+p('M27 54L59 63 83 54Z','#ffe27a'),
'蘋果':apple(),'香蕉':p('M17 29Q31 70 72 62Q91 59 101 26L111 31Q109 73 77 83Q34 96 13 43Z','#f3c95a')+p('M29 24Q46 53 72 52Q94 51 100 21L108 25Q103 66 72 70Q40 76 21 33Z','#f6d77a')+l('M99 22l7 -10',ink,5),
'西瓜':p('M13 32Q60 90 107 32Q103 82 60 84Q17 82 13 32Z','#6e9f70')+p('M19 33Q60 76 101 33Q94 68 60 70Q26 68 19 33Z','#f6dba7')+p('M23 34H97Q90 63 60 64Q30 63 23 34Z','#e97779')+dots([[37,42],[51,53],[66,46],[82,41]],ink,2.3),
'橘子':citrus('#eda859'),'草莓':berry(),'葡萄':leaf(64,20,155)+l('M60 27l5 -14',ink,4)+[[40,36],[60,32],[80,36],[32,53],[52,51],[72,51],[90,53],[43,69],[64,70],[81,69],[58,83]].map(([x,y])=>c(x,y,12,'#a48bc5')).join(''),
'芒果':g('rotate(25 60 50)',p('M60 12Q99 7 99 47Q98 80 55 87Q24 85 24 52Q24 23 60 12Z','#f2b45f')+p('M63 14Q93 12 96 37Q83 32 76 48Q60 36 63 14Z','#e69669','none')+leaf(70,16,160)),
'桃子':p('M60 27Q40 7 22 33Q3 65 37 83Q53 91 60 87Q70 91 86 80Q116 56 97 31Q79 10 60 27Z','#f2b0a2')+l('M60 29q16 20 0 54','#d98d80',3)+leaf(60,26,160),
'梨子':p('M60 18Q77 17 78 41Q104 60 90 79Q80 91 60 91Q40 91 29 79Q16 60 42 41Q43 17 60 18Z','#d2cc79')+l('M60 22l7 -12',ink,4)+leaf(65,13,170),
'木瓜':g('rotate(-22 60 50)',e(60,48,30,42,'#82a76b')+e(60,48,26,37,'#efad62')+e(60,48,12,25,'#f8d195')+dots([[55,36],[65,39],[60,47],[54,55],[65,60],[58,67]],'#6e5145',3.4)),
'檸檬':g('rotate(-20 60 50)',p('M17 50Q20 23 53 20Q63 8 72 20Q103 25 105 50Q103 75 69 80Q60 92 51 80Q18 75 17 50Z','#f4d268')+l('M34 36q-9 6 -11 17','#fff4b6',4)+leaf(75,21,155)),
'牛奶':carton('#9abed0',p('M48 57q12 -20 24 0q-12 18 -24 0Z',blue,'none')),'紅茶':cup('#be7959',false)+l('M41 36l5 31','#eab89a',3),'果汁':carton('#edb05f',c(60,54,10,'#f4c55c')+leaf(63,43,140)),
'可可':mug('#895d48','#dba48a'),'奶茶':cup('#dec09b',true),'綠茶':cup('#a8bc7c',false)+leaf(67,43,145),'汽水':r(36,13,48,70,'#e29576',9)+e(60,14,23,6,'#d2d3c6')+r(45,35,30,25,'#fff3cd',9,'none')+dots([[54,44],[67,51],[61,40]],'#cf886d',2),'開水':p('M47 10H73V26Q86 37 86 49V82H34V49Q34 37 47 26Z','#d9eff0')+r(45,8,30,12,blue,3)+r(39,47,42,21,'#fff9e8',3,'none')+p('M60 49Q47 63 60 65Q73 63 60 49Z',blue,'none'),
'冰水':cup('#d0ebed')+r(43,36,16,15,'#fffefe',3,'#8ab9c2')+r(60,42,17,16,'#f7ffff',3,'#8ab9c2'),'咖啡':mug('#87543c','#d9bca5')+e(55,32,12,4,'#e7c39a','none'),'珍珠奶茶':cup('#d7b18b',true,true),
'蛋糕':cake(),'布丁':e(60,77,45,9,'#e6d7ba')+p('M34 24Q60 17 86 24L100 71Q60 83 20 71Z','#f4cd7c')+e(60,25,26,8,'#b87c51')+l('M38 33l-8 28','#ffe5b0',5),
'餅乾':g('rotate(-12 60 50)',c(60,49,35,'#d6a36e')+dots([[39,33],[65,29],[80,47],[47,58],[70,67],[33,50]],'#795840',4)),
'糖果':p('M15 33L42 42 42 61 15 73 22 53Z',blue)+p('M105 33L78 42 78 61 105 73 98 53Z',pink)+e(60,52,28,23,'#f5c76e')+p('M45 32L62 73 71 72 54 31Z','#fff1d1','none'),
'果凍':e(60,77,43,8,'#cad7b4')+p('M36 21Q60 12 84 21L99 69Q60 82 21 69Z','#91c47a')+e(60,22,25,8,'#ccebad')+l('M40 30l-8 28M77 30l9 28','#bde7a1',5),
'巧克力':g('rotate(-12 60 50)',r(24,12,72,75,'#925f48',5)+[0,1,2].flatMap(i=>[0,1].map(j=>r(29+j*31,17+i*23,28,20,'#ad7658',3,'#784c3b'))).join('')),
'甜甜圈':p('M60 11a37 37 0 1 0 0 74a37 37 0 1 0 0 -74M60 35a13 13 0 1 1 0 26a13 13 0 1 1 0 -26','#dca468')+p('M60 15a33 33 0 1 0 0 66a33 33 0 1 0 0 -66M60 32a16 16 0 1 1 0 32a16 16 0 1 1 0 -32',pink)+dots([[36,35],[46,22],[80,32],[82,64],[43,70],[66,73]],'#fff5c4',2.5),
'鬆餅':g('rotate(-12 60 50)',r(20,18,80,66,'#d99e5b',12)+[34,50,66,82].map(x=>l('M'+x+' 23v56','#f6ce88',4)).join('')+[34,50,66].map(y=>l('M25 '+y+'h70','#f6ce88',4)).join('')+r(50,37,20,16,'#ffe5a1',3)),
'冰淇淋':p('M36 48H84L60 91Z','#d7a467')+l('M44 57l24 22M56 55l15 14M76 56L52 78','#9b7149',2)+p('M29 46Q25 25 42 25Q40 7 60 7Q80 7 78 25Q95 25 91 46Q83 57 72 49Q60 58 48 49Q37 57 29 46Z','#edaaa0'),
'積木':r(11,48,48,31,'#d88972',3)+r(64,43,44,36,blue,3)+p('M28 44L57 12 86 44Z',gold),
'氣球':e(60,39,26,32,pink)+p('M60 70l-6 7h12Z',pink)+l('M60 77q-12 7 2 14',ink,2)+l('M45 25q-7 8 -5 16','#ffe8d1',4),
'拼圖':p('M26 20H53Q45 7 60 7Q75 7 67 20H94V46Q108 38 108 54Q108 70 94 62V84H67Q75 72 60 72Q45 72 53 84H26V62Q14 70 14 54Q14 38 26 46Z',blue),
'風箏':p('M60 7L101 42 60 76 19 42Z',gold)+p('M60 7L60 76 19 42Z',pink)+p('M60 7L101 42 60 42Z',blue)+l('M60 7v69M19 42h82')+l('M60 76q-10 10 6 17')+p('M57 83l-10 -3 4 9 9 -4 9 5 4 -9Z',pink),
'小熊':bear(),'皮球':ball(),'玩具車':r(15,42,90,27,pink,9)+p('M31 42L45 24H76L90 42Z',blue)+l('M60 25v17')+c(35,72,11,'#635d59')+c(85,72,11,'#635d59')+c(35,72,4,cream)+c(85,72,4,cream),
'娃娃':p('M38 45Q60 31 82 45L99 79H21Z',pink)+e(60,32,22,24,'#f6ceaa')+p('M37 32Q33 6 60 7Q87 6 84 34L72 19 64 26 52 18Z','#9c6e50')+c(52,34,2.5,ink,'none')+c(68,34,2.5,ink,'none')+l('M55 43q5 5 10 0')+r(40,78,14,10,brown,3)+r(66,78,14,10,brown,3),
'跳繩':l('M27 24Q-7 77 56 83Q117 82 93 24',pink,7)+g('rotate(-28 26 24)',r(18,9,16,31,blue,6))+g('rotate(28 94 24)',r(86,9,16,31,blue,6)),
'鉛筆':pencil(),'剪刀':p('M57 49L24 10Q15 7 18 18L44 61Z','#b8c6c7')+p('M57 49L96 10Q105 7 102 18L70 61Z','#b8c6c7')+c(36,70,17,pink)+c(36,70,8,cream)+c(84,70,17,pink)+c(84,70,8,cream)+c(60,49,4,ink),
'尺':g('rotate(-24 60 50)',r(12,35,96,29,gold,3)+Array.from({length:10},(_,i)=>l('M'+(20+i*9)+' 36v'+(i%2===0?13:8),ink,1.5)).join('')),
'書':book(),'書包':p('M45 25V15Q45 5 60 5Q75 5 75 15V25Z','none',ink,4)+r(26,22,68,61,blue,13)+r(33,46,54,31,'#6e9cb5',8)+r(45,50,30,8,cream,3)+l('M26 34h68','#d6eced',3),
'膠水':r(38,28,44,52,'#f3e7a5',9)+r(44,13,32,18,pink,3)+p('M52 13L60 4 68 13',brown)+r(42,45,36,22,cream,3,'none')+p('M60 49q-12 12 0 15q12 -3 0 -15',blue,'none'),
'橡皮擦':g('rotate(-18 60 50)',r(15,31,90,39,pink,8)+r(53,31,52,39,blue,5)+r(56,36,43,29,'#f0f4de',4,'none')+l('M65 47h25M65 55h15','#84a6a5',2)),
'彩色筆':g('translate(-18 4) rotate(-15 60 50) scale(.86)',pencil(pink))+g('translate(3 0) scale(.92)',pencil(blue))+g('translate(18 5) rotate(20 60 50) scale(.86)',pencil(green)),
'筆記本':book('#d9a0a1')+Array.from({length:5},(_,i)=>l('M25 '+(26+i*11)+'q-10 -5 -10 2q0 7 10 2',ink,2.8)).join('')
};
const D={
flower:p('M17 65H103L94 85H26Z',brown)+[31,60,89].map((x,i)=>l('M'+x+' 67V39',green,4)+c(x,33,12,i===1?gold:pink)+c(x,33,4,cream,'none')).join(''),
bench:r(15,37,90,14,brown,3)+r(15,55,90,13,gold,3)+r(23,66,8,19,brown,2)+r(89,66,8,19,brown,2)+l('M25 33v34M95 33v34',ink,4),
tree:r(53,51,14,35,brown,4)+c(40,39,23,green)+c(72,33,25,'#9bbb80')+c(59,19,18,'#94b57a'),
lamp:l('M60 14v72M47 86h26',ink,5)+p('M40 24H80L73 47H47Z',gold)+r(37,17,46,8,brown,3),
fountain:e(60,78,47,9,blue)+p('M15 67Q60 80 105 67L98 80Q60 91 22 80Z','#c9c4ad')+e(60,65,45,7,'#c8e7e5')+l('M60 65V30M60 31Q33 10 30 54M60 31Q87 10 90 54',blue,4),
castle:p('M17 34L60 8 103 34Z',pink)+r(21,34,78,9,gold,3)+l('M32 43v34M60 43v34M88 43v34',ink,3)+e(60,81,47,7,brown)+p('M35 60q14 -15 28 0l-6 10H38Z',cream)+p('M69 61q14 -15 23 0l-5 10H72Z',blue)
};

Object.assign(D,{
rose:p('M32 66H88L80 87H40Z','#c58c68')+[42,60,78].map((x,i)=>l('M'+x+' 67V'+(i===1?24:35),green,4)+c(x,i===1?24:35,13,'#d9829a')+l('M'+(x-5)+' '+(i===1?24:35)+'q0-9 9-4q6 8-3 9','#f9c9c8',3)).join(''),
sunflower:l('M60 83V32',green,5)+leaf(59,61,20)+leaf(61,70,160)+Array.from({length:10},(_,i)=>g('rotate('+i*36+' 60 29)',e(60,10,8,13,gold))).join('')+c(60,29,15,'#a5794d')+dots([[56,26],[64,26],[60,34]],'#e3b878',2),
shrub:e(60,73,43,11,'#9db38a','none')+c(30,58,20,green)+c(58,45,26,'#91b580')+c(85,58,21,'#7da773')+dots([[28,53],[60,41],[83,56]],'#fff1d6',3),
pine:r(53,65,14,22,brown,3)+p('M60 7L91 46H77L101 72H19L43 46H29Z','#719b79')+l('M60 21L42 43M60 45L38 64','#9dbb8a',4),
cherry:r(53,48,14,38,brown,4)+l('M60 57l-20-17M60 52l22-17',brown,5)+c(37,37,22,'#e9a4b2')+c(80,35,24,'#eab0ba')+c(58,20,21,'#efbac1')+dots([[31,28],[55,16],[82,31],[70,43]],'#fff2dc',3),
mushroom:r(47,47,26,34,'#f6e5bc',9)+p('M17 52Q15 13 60 11Q105 13 103 52Q60 64 17 52Z','#d88375')+e(44,28,9,6,cream,'none')+e(79,42,11,7,cream,'none')+e(67,20,6,4,cream,'none'),
fence:[17,43,69,95].map(x=>p('M'+(x-7)+' 83V29L'+x+' 16 '+(x+7)+' 29V83Z','#f5e5c9')).join('')+r(8,42,104,10,'#e1c39d',2)+r(8,64,104,10,'#e1c39d',2),
signpost:r(54,27,12,61,brown,3)+p('M20 17H83L105 32 83 47H20Z',gold)+l('M33 28h42M33 35h30','#966d48',3),
mailbox:r(54,48,12,39,brown,3)+p('M25 49V30Q25 14 47 14H74Q94 14 94 36V49Z',blue)+r(31,22,47,25,'#a5c9d2',6)+l('M40 33h28',ink,4)+p('M91 20V5H108V20Z',pink),
streetlight:l('M60 87V16Q60 7 73 7H81',ink,5)+p('M72 13H94L101 32H65Z',gold)+e(60,86,18,5,brown)+l('M70 34h27','#f5d88e',3),
paving:[0,1,2].map(i=>e(27+i*33,60-(i%2)*15,20,12,'#c6c6b1')).join('')+l('M14 59l15-5M50 44l15-4M83 59l15-5','#e6e4d0',2),
bridge:p('M9 68Q60 11 111 68L104 85Q60 38 16 85Z','#b78758')+l('M14 62Q60 7 106 62M14 69Q60 15 106 69','#f1d5a5',5)+[20,40,60,80,100].map((x,i)=>l('M'+x+' '+(i===2?29:i===1||i===3?36:55)+'v25',ink,3)).join(''),
pond:e(60,58,50,26,'#8cc5ce')+e(60,58,45,20,'#b5dce0','none')+p('M28 53Q17 39 39 40Q57 43 43 59L36 50Z',green)+p('M82 68Q66 51 89 51Q108 55 96 74L88 65Z',green)+c(37,43,5,pink)+l('M51 67q10-5 20 0','#f1fbeb',2),
duck:p('M17 60Q30 54 46 61Q67 52 70 34Q74 12 91 19Q105 28 97 44L111 44 101 52 93 50Q103 80 55 81Q26 80 17 60Z',gold)+c(90,30,3,ink,'none')+p('M40 60Q57 52 70 64Q54 78 40 60Z','#f7d78a'),
picnic:p('M10 42H110L100 55H20Z',brown)+l('M37 55L22 83M83 55L98 83M36 60h48',ink,6)+r(15,64,90,10,gold,3)+r(43,25,34,18,pink,3)+p('M50 27l10-9 10 9',cream),
umbrella:l('M60 22v65M47 87h26',ink,5)+p('M9 44Q12 10 60 10Q108 10 111 44Q94 32 77 44Q60 32 43 44Q26 32 9 44Z',pink)+p('M43 44Q43 17 60 10Q77 17 77 44Q60 32 43 44Z',cream)+r(35,62,50,8,brown,3),
swing:l('M17 87L32 16H88L103 87M25 49h70',brown,6)+l('M44 17v48M76 17v48',ink,3)+r(35,65,50,9,gold,3),
slide:l('M20 87V23H56M20 42h22M20 57h22M20 72h22',ink,5)+p('M40 25H59Q60 67 111 72V84Q48 79 40 25Z',pink)+l('M52 30Q57 65 102 77','#f9c5b7',4),
sandbox:p('M10 46L60 24 110 46 105 77 60 91 15 77Z',brown)+p('M19 47L60 31 101 47 60 66Z','#f1d092')+p('M45 54l9-16 12 16Z',pink)+l('M82 48l9-16',blue,4),
balloonstand:r(54,65,12,20,brown,3)+l('M60 70L34 34M60 70L60 22M60 70L86 35',ink,2)+e(31,22,15,19,pink)+e(60,16,15,18,gold)+e(88,23,15,19,blue),
bunting:l('M12 87V12M108 87V12M12 15Q60 58 108 15',ink,4)+[0,1,2,3,4].map(i=>g('translate('+(21+i*18)+' '+(i===2?34:i===1||i===3?30:22)+')',p('M-8 0H8L0 18Z',[pink,gold,blue,green,pink][i]))).join(''),
windmill:p('M46 87L51 40H69L74 87Z',cream)+c(60,35,6,brown)+[0,90,180,270].map(a=>g('rotate('+a+' 60 35)',p('M60 35L53 6 64 3 67 29Z',pink))).join(''),
doghouse:p('M20 40L60 9 100 40V84H20Z','#dfb88c')+p('M12 42L60 4 108 42 99 48 60 17 21 48Z','#cc8973')+p('M46 84V60Q46 43 60 43Q74 43 74 60V84Z','#86634a')+r(46,29,28,9,cream,3),
statue:r(34,73,52,13,'#c6c6b8',3)+r(43,65,34,9,'#deddd0',3)+g('translate(13 2) scale(.8)',face('bear','#c8c6b7'))
});

const shop=(color,word,locked=false)=>'<svg viewBox="0 0 180 150" aria-hidden="true">'+e(90,139,77,7,'#b5c1a2','none')+r(24,38,132,96,'#f9e9cd',5)+p('M15 42L36 14H144L165 42Z',color)+l('M45 19h91','#ffecd6',3)+r(39,49,102,19,'#fff8ea',3)+p('M24 72H156L165 94Q153 103 142 94Q130 103 118 94Q106 103 94 94Q82 103 70 94Q58 103 46 94Q34 103 15 94Z',color)+[0,2,4].map(i=>p('M'+(24+22*i)+' 72h22l1 22q-11 9 -23 0Z','#fff8e8','none')).join('')+r(36,98,48,29,'#d7e9df',3)+r(99,96,37,38,'#b99772',4)+c(128,117,2.8,cream,'none')+l('M60 99v26M36 111h48','#fffaf0',3)+r(46,52,88,13,color,3,'none')+(locked?g('translate(70 89)',r(0,12,40,27,'#a5a196',5)+p('M8 12V5Q8 -7 20 -7Q32 -7 32 5V12','none','#77766d',5)+c(20,25,4,cream,'none')):g('translate(50 47) scale(.37)',A[word]||''))+'</svg>';
const bag=(word)=>svg(p('M25 34H95L101 88H19Z','#d5b084')+p('M43 36V23Q43 8 60 8Q77 8 77 23V36','none',ink,4)+r(43,48,34,26,'#fff5dc',5,'none')+g('translate(46 49) scale(.23)',A[word]||''));
const animal=(name)=>{const kinds={'小兔':'rabbit','小熊':'bear','小貓':'cat','小狗':'dog','狐狸':'fox','熊貓':'panda','無尾熊':'koala'};return svg(face(kinds[name]),false)};
/* Independently illustrated full-body sticker dolls with outfits and accessories. */
const resident=(name)=>{
 const kind=animalKinds[name]||'bear',coat=animalCoats[kind],cloth={rabbit:'#e7a0ad',bear:'#82b6ce',cat:'#b9a5d6',dog:'#e9bc75',fox:'#98b98a',panda:'#e5a98a',koala:'#92bcb8'}[kind];
 const tail=kind==='fox'?p('M81 99Q119 83 115 111Q107 129 79 116Z',coat)+p('M104 94Q122 95 115 111Q111 120 102 120Q111 108 104 94Z',cream,'none'):kind==='cat'?l('M82 111q35 4 28 -19',coat,10):kind==='dog'?p('M78 103Q104 85 104 103Q100 120 79 115Z','#b98252'):kind==='rabbit'?c(83,111,10,coat):'';
 const feet=p('M34 112Q24 120 32 126Q44 130 51 121L51 112Z',coat)+p('M69 112V121Q78 130 90 126Q98 120 86 112Z',coat);
 const body=p('M42 79Q29 91 32 108Q36 119 60 119Q84 119 88 108Q91 91 78 79Z',cloth);
 const arms=p('M37 84Q22 88 23 101Q27 110 36 102L42 92Z',coat)+p('M83 84Q98 88 97 101Q93 110 84 102L78 92Z',coat);
 let outfit='';
 if(kind==='bear')outfit=p('M38 82L48 83 48 98H72V83L82 82 85 114Q60 123 35 114Z','#739dbd')+r(48,100,24,13,'#9cc6d8',5)+c(45,91,2.8,gold)+c(75,91,2.8,gold);
 else if(kind==='rabbit')outfit=p('M40 86L80 86 91 116Q60 125 29 116Z','#edb4bd')+l('M43 104q17 7 34 0','#fff1df',2.5)+c(60,97,4,cream,'none');
 else if(kind==='dog')outfit=p('M40 83L60 92 80 83 68 104 60 98 52 104Z','#f9e5b6')+p('M49 93L60 97 71 93 70 103 60 100 50 103Z','#b78957')+r(79,105,14,11,'#b78957',4);
 else if(kind==='cat')outfit=p('M40 86L80 86 85 106Q60 113 35 106Z',cloth)+l('M40 95q20 10 40 0','#f5eadb',3)+p('M48 84L60 96 72 84Z','#f5eadb');
 else if(kind==='fox')outfit=p('M42 83L60 95 78 83 70 103 60 100 50 103Z','#f4ebce')+r(50,104,20,9,'#b0c995',3);
 else if(kind==='panda')outfit=p('M43 83L60 91 77 83 82 115Q60 120 38 115Z','#edb894')+p('M51 97q9-12 18 0q-9 14 -18 0Z','#fff0d5','none');
 else outfit=p('M39 83L60 94 81 83 77 112Q60 117 43 112Z','#9bc8be')+r(48,100,24,12,'#e1efe0',4);
 return '<svg viewBox="-5 -6 130 145" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="walker">'+tail+feet+body+arms+outfit+g('translate(5 -1) scale(.92)',face(kind))+'</g></svg>';
};
let stickerSeq=0;
function sticker(raw){
 const id='st'+(++stickerSeq),defs=[],fills=new Map();
 const shade=(hex,k)=>'#'+[1,3,5].map(n=>{const v=parseInt(hex.slice(n,n+2),16);return Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')}).join('');
 let s=raw.replace(/fill="(#[0-9a-fA-F]{6})"/g,(all,col)=>{const rgb=[1,3,5].map(n=>parseInt(col.slice(n,n+2),16));if(Math.max(...rgb)<145)return all;if(!fills.has(col)){const gid=id+'g'+fills.size;fills.set(col,gid);defs.push('<linearGradient id="'+gid+'" x1="0" y1="0" x2=".55" y2="1"><stop offset="0%" stop-color="'+shade(col,.23)+'"/><stop offset="57%" stop-color="'+col+'"/><stop offset="100%" stop-color="'+shade(col,-.09)+'"/></linearGradient>')}return 'fill="url(#'+fills.get(col)+')"'}); 
 const m=s.match(/^<svg[^>]*>/);if(!m)return raw;
 const open=m[0].replace(/viewBox="0 0 120 100"/,'viewBox="-5 -5 130 110"').replace(/viewBox="0 0 180 150"/,'viewBox="-5 -5 190 160"');
 return open+'<defs>'+defs.join('')+'<filter id="'+id+'outline" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.7" result="wide"/><feFlood flood-color="#fffdf5" result="white"/><feComposite in="white" in2="wide" operator="in" result="border"/><feMerge><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#'+id+'outline)">'+s.slice(m[0].length,-6)+'</g></svg>';
}
/* Optional transparent watercolor sticker assets. SVG fallback remains available offline. */
const shopKeys={'蛋餅':'breakfast','蘋果':'fruit','牛奶':'drink','蛋糕':'dessert','積木':'toy','鉛筆':'stationery'};
const raster=(key,w,h,bodyClass='',locked=false)=>{
 const b64=window.StickerAssets&&window.StickerAssets[key];
 if(typeof b64!=='string'||!/^[A-Za-z0-9+/]+={0,2}$/.test(b64)||b64.length<100)return null;
 const im='<image href="data:image/webp;base64,'+b64+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet" '+(locked?'opacity=".62"':'')+'/>';
 const lock=locked?'<g transform="translate('+(w/2-18)+' '+(h/2-19)+')"><rect x="3" y="17" width="30" height="24" rx="6" fill="#8c7a66" stroke="#fff8e6" stroke-width="2"/><path d="M10 17V11Q10 0 18 0Q26 0 26 11V17" fill="none" stroke="#8c7a66" stroke-width="5"/><circle cx="18" cy="28" r="3" fill="#fff8e6"/></g>':'';
 return '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g'+(bodyClass?' class="'+bodyClass+'"':'')+'>'+im+'</g>'+lock+'</svg>';
};
/* Fit each original sticker to its actual WebP pixel aspect, not an arbitrary box. */
const stickerSizeCache=new Map();
function bitmapSize(key){
 const b64=window.StickerAssets?.[key];if(typeof b64!=='string'||!b64.startsWith('UklGR'))return null;
 if(stickerSizeCache.has(key))return stickerSizeCache.get(key);
 try{const a=atob(b64.slice(0,64)),u=i=>a.charCodeAt(i),u16=i=>u(i)+(u(i+1)<<8),u24=i=>u16(i)+(u(i+2)<<16);let width=0,height=0;
  const tag=a.slice(12,16);
  if(tag==='VP8X'){width=u24(24)+1;height=u24(27)+1}
  else if(tag==='VP8L'&&u(20)===47){const bits=(u(21)|(u(22)<<8)|(u(23)<<16)|(u(24)<<24))>>>0;width=1+(bits&0x3fff);height=1+((bits>>>14)&0x3fff)}
  else if(tag==='VP8 '&&u(23)===157&&u(24)===1&&u(25)===42){width=u16(26)&0x3fff;height=u16(28)&0x3fff}
  if(width>0&&height>0){const size=[width,height];stickerSizeCache.set(key,size);return size}
 }catch(e){}return [120,100]
}
function decorBitmap(id){for(const key of ['decor:'+id,id]){const size=bitmapSize(key);if(size)return {key,size}}return null}
// New high-resolution watercolor stickers, each with its native aspect ratio.
const extraDecor={"arch":[405,386],"vegetable":[423,263],"greenhouse":[436,387],"scarecrow":[376,415],"bicycle":[414,339],"foodtruck":[444,372],"phonebooth":[341,415],"clocktower":[354,416],"tent":[432,392],"birdhouse":[287,407],"telescope":[322,380],"well":[368,384],"seesaw":[422,298],"train":[475,312],"trampoline":[401,284],"climber":[461,388]};
const extraDecor322={"beehive":[392,393],"toolsrack":[398,385],"birdbath":[350,351],"flowercart":[413,323],"gazebo":[398,403],"maze":[430,375],"busstop":[421,352],"newsstand":[422,399],"bookexchange":[352,421],"trafficlight":[269,427],"recycling":[427,335],"musicstage":[441,396],"easel":[396,411],"balloon":[385,418],"cinema":[440,370],"grill":[380,412],"kite":[373,405],"swanboat":[414,340],"ferriswheel":[383,409],"teacups":[417,387],"pirateship":[435,396],"soccer":[441,284],"basketball":[420,409],"ringtoss":[443,401]};
Object.assign(extraDecor,extraDecor322,{restroom:[640,459],lake:[880,534]});
function extraDecorArt(id){
 const size=extraDecor[id];if(!size)return null;
 const [w,h]=size;
 return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="art/decor-'+(id==='lake'?'347':id==='restroom'?'345':Object.hasOwn(extraDecor322,id)?'322':'321')+'-'+id+'.webp" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/></svg>';
}
function decorRatio(id){const extra=extraDecor[id];if(extra)return extra[0]/extra[1];const vector=window.StreetParkMotion?.ratio(id);if(vector)return vector;const a=decorBitmap(id);return a?a.size[0]/a.size[1]:130/110}
function decorArt(id){
 const animated=window.StreetParkMotion?.decor(id);if(animated)return animated;const extra=extraDecorArt(id);if(extra)return extra;const a=decorBitmap(id);
 return (a?raster(a.key,...a.size):null)||(D[id]?sticker(svg(D[id])):'')
}
window.StreetArt={item:(word)=>raster('item:'+word,120,100)||(A[word]?sticker(svg(A[word])):null),has:word=>Object.hasOwn(A,word),count:Object.keys(A).length,animal:name=>raster(animalKinds[name],120,130)||sticker(animal(name)),resident:name=>raster(animalKinds[name],130,145,'walker')||sticker(resident(name)),shop:(color,word,locked)=>raster(shopKeys[word],180,150,'',locked)||sticker(shop(color,word,locked)),decor:decorArt,decorRatio,hasExtraDecor:id=>Object.hasOwn(extraDecor,id),bag:word=>sticker(bag(word))};
})();
