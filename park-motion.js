/* Original scalable park motion illustrations. All moving pieces are vector paths. */
(function(){
'use strict';
let seq=0;
const ratios={castle:240/220,fountain:240/200};
const defs=(id,stops)=>Object.entries(stops).map(([key,colors])=>'<linearGradient id="'+id+key+'" x1="0" y1="0" x2=".24" y2="1">'+colors.map((c,i)=>'<stop offset="'+Math.round(i/(colors.length-1)*100)+'%" stop-color="'+c+'"/>').join('')+'</linearGradient>').join('');
const fill=(id,key)=>'url(#'+id+key+')';
function fountain(){
 const id='pmf'+(++seq)+'-',g=k=>fill(id,k);
 const drops=[[-37,-23,-64,-12,-77,63],[-21,-39,-49,-22,-59,57],[-12,-42,-27,-22,-34,52],[37,-23,64,-12,77,63],[21,-39,49,-22,59,57],[12,-42,27,-22,34,52],[0,-49,0,-25,1,60]];
 const jets=drops.map((v,i)=>[0,1].map(j=>'<g transform="translate(120 65)"><g class="pm-drop" transform="translate('+v[2]+' '+v[3]+')" style="--drop-ax:'+v[0]+'px;--drop-ay:'+v[1]+'px;--drop-bx:'+v[2]+'px;--drop-by:'+v[3]+'px;--drop-cx:'+v[4]+'px;--drop-cy:'+v[5]+'px;--drop-delay:-'+((i*.19+j*.91)%1.9).toFixed(2)+'s"><path d="M0 -5Q-4 0 -3 3Q0 7 3 3Q4 0 0 -5Z" fill="#e9fbfa" stroke="#70aac1" stroke-width=".9"/><circle cx="-1" cy="1" r=".9" fill="#fff"/></g></g>').join('')).join('');
 const ripples=[[-58,-5,18,5],[-26,9,15,4],[32,7,18,4],[61,-4,16,4],[0,-3,25,6]].map(([x,y,rx,ry],i)=>'<g transform="translate('+(120+x)+' '+(137+y)+')"><ellipse class="pm-ripple" style="--ripple-delay:-'+(i*.52).toFixed(2)+'s" cx="0" cy="0" rx="'+rx+'" ry="'+ry+'" stroke="#f5fff6" stroke-width="2" fill="none" opacity=".72"/></g>').join('');
 return '<svg class="pm-facility pm-fountain" viewBox="0 0 240 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+defs(id,{stone:['#fff2d4','#edceab','#d3a78e'],rim:['#fff8e4','#edd9b3','#e3b998'],water:['#87cbd8','#bce8e7','#70b7c8'],pedestal:['#fff6dc','#f4d6b2','#d9ab90'],bowl:['#fff9e7','#f2d8bc','#d3a98f'],jet:['#96d1e4','#c1ecf3','#6aaecb']})+'</defs>'+
 '<ellipse cx="120" cy="182" rx="91" ry="11" fill="#9f8a70" opacity=".17"/>'+
 '<g stroke="#fffdf6" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"><path d="M21 137Q20 117 46 106Q78 94 120 95Q165 95 194 106Q220 118 219 138L217 155Q214 181 120 186Q27 181 23 155Z" fill="'+g('stone')+'"/><path d="M108 111Q112 106 111 99L104 91Q85 89 79 78Q74 70 86 64L113 58Q105 49 108 39L120 22 132 39Q135 49 127 58L154 64Q166 70 161 78Q155 89 136 91L129 99Q128 106 132 111Z" fill="'+g('pedestal')+'"/></g>'+
 '<path d="M22 136Q23 114 52 105Q84 95 120 96Q160 96 190 105Q218 115 218 136L216 154Q213 180 120 184Q29 180 24 154Z" fill="'+g('stone')+'" stroke="#b18d72" stroke-width="2.6"/>'+
 '<path d="M26 155Q36 175 120 178Q202 175 214 154" fill="none" stroke="#cda78a" stroke-width="2.1"/><path d="M34 158Q61 172 100 172M139 173Q182 170 205 158" stroke="#fff2d8" stroke-width="3" stroke-linecap="round" fill="none"/>'+
 '<ellipse cx="120" cy="133" rx="98" ry="38" fill="'+g('rim')+'" stroke="#b68d72" stroke-width="2.4"/><ellipse cx="120" cy="133" rx="86" ry="29" fill="'+g('water')+'" stroke="#9fb9b4" stroke-width="2"/><path d="M45 128Q66 113 93 111M149 111Q184 113 196 127" fill="none" stroke="#d8f3eb" stroke-width="3" stroke-linecap="round"/>'+
 ripples+
 '<ellipse cx="120" cy="137" rx="23" ry="9" fill="#5a9eaf" opacity=".28"/>'+
 '<path d="M102 135Q114 120 110 108L101 91H139L130 108Q126 120 138 135Q120 146 102 135Z" fill="'+g('pedestal')+'" stroke="#b98e75" stroke-width="2.2"/><path d="M113 104Q116 118 109 131" fill="none" stroke="#fff3da" stroke-width="3" stroke-linecap="round"/>'+
 '<g fill="none" stroke-linecap="round"><path d="M120 62Q79 18 43 128M120 62Q161 18 197 128M120 60Q98 6 65 121M120 60Q142 6 175 121M120 61Q120 16 121 31" stroke="#65b0cf" stroke-width="9" opacity=".25"/><path d="M120 62Q79 18 43 128M120 62Q161 18 197 128M120 60Q98 6 65 121M120 60Q142 6 175 121M120 61Q120 16 121 31" stroke="'+g('jet')+'" stroke-width="5.6"/><path class="pm-water-flow" d="M120 62Q79 18 43 128M120 62Q161 18 197 128M120 60Q98 6 65 121M120 60Q142 6 175 121M120 61Q120 16 121 31" stroke="#ecffff" stroke-width="2.2" stroke-dasharray="4 13"/></g>'+
 '<g stroke="#a9826f" stroke-width="2.2" stroke-linejoin="round"><path d="M80 78Q82 91 103 97Q120 103 137 97Q158 91 160 78Z" fill="'+g('bowl')+'"/><ellipse cx="120" cy="77" rx="40" ry="13" fill="'+g('rim')+'"/><ellipse cx="120" cy="77" rx="32" ry="8" fill="#9ad7df" stroke="#96b6b3" stroke-width="1.2"/><path d="M115 76L115 52Q107 48 110 38L120 25 130 38Q133 48 125 52L125 76Q120 80 115 76Z" fill="'+g('pedestal')+'"/><circle cx="120" cy="24" r="6" fill="#edd39b" stroke="#c5a278" stroke-width="1.5"/></g>'+
 '<g stroke="#f2ffff" stroke-width="2.1" fill="none" stroke-linecap="round"><path class="pm-water-flow pm-water-fall" d="M90 82Q85 101 72 129M150 82Q155 101 168 129M101 89Q96 106 94 142M139 89Q144 106 146 142" stroke-dasharray="3 11"/></g>'+jets+
 '<g stroke="#e6ffff" stroke-width="2" stroke-linecap="round"><path d="M43 130l-5 -6m5 6l6 -6M197 130l-5 -6m5 6l5 -6M64 124l-4 -4m4 4l4 -4M176 124l-4 -4m4 4l4 -4" fill="none"/></g>'+
 '<g fill="#fff9e9" opacity=".9"><circle cx="37" cy="150" r="1.5"/><circle cx="53" cy="160" r="1.7"/><circle cx="188" cy="161" r="1.7"/><circle cx="204" cy="150" r="1.5"/></g></svg>';
}
function pony(id,body,mane,saddle,i){
 const g=k=>fill(id,k+i);
 const outline='#a98471';
 return '<g stroke="'+outline+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55">'+
 // A fluffy, curved tail; stubby little legs tucked beneath the plush body.
 '<path d="M-25 -3C-35 -20 -47 -11 -46 -2C-46 6 -42 12 -45 23C-33 23 -30 15 -32 9Q-27 14 -22 7Z" fill="'+g('ponyMane')+'"/>'+
 '<path d="M-38 -6Q-43 -3 -39 5Q-36 13 -41 18M-34 -3Q-33 0 -33 4" stroke="#fff2e3" opacity=".65" fill="none" stroke-width="1.8"/>'+
 '<path d="M-12 13Q-10 22 -12 27Q-11 30 -6 30L1 29Q4 27 1 23L0 12M15 12Q18 22 18 26Q18 29 23 29H29Q32 27 29 23L27 10" fill="'+g('ponyBody')+'" opacity=".77"/>'+
 '<path d="M-17 12Q-17 23 -22 27Q-22 32 -16 32H-9Q-5 31 -5 26L-6 13M10 12Q15 21 13 27Q12 32 18 32H25Q29 30 25 24L23 8" fill="'+g('ponyBody')+'"/>'+
 '<path d="M-22 27Q-14 26 -6 27L-6 30Q-10 34 -20 31Z M13 27Q20 26 26 26L27 30Q22 34 14 31Z" fill="'+mane+'" stroke="none"/>'+
 // Soft round body and a short, cuddly neck.
 '<path d="M-30 -1C-30 -16 -18 -21 -5 -19C5 -19 11 -15 16 -10L20 -18Q34 -18 33 -2C33 13 15 23 -3 22C-19 23 -31 16 -30 -1Z" fill="'+g('ponyBody')+'"/>'+
 '<ellipse cx="-17" cy="-7" rx="8" ry="5" fill="#fff9ee" opacity=".48" stroke="none"/>'+
 // Saddle with a scalloped blanket edged in cream and a little heart.
 '<path d="M-18 -15Q-7 -22 6 -15Q10 -9 9 4Q3 10 -3 5Q-9 9 -16 3Q-20 -3 -18 -15Z" fill="'+g('ponySaddle')+'"/>'+
 '<path d="M-17 -12Q-7 -17 6 -12L6 -8Q-6 -12 -17 -8Z" fill="#fff2cf" stroke="none" opacity=".95"/>'+
 '<path d="M-8 -3C-12 -8 -17 -1 -8 4C1 -1 -4 -8 -8 -3Z" fill="#fff8e5" stroke="none"/>'+
 // Fluffy scalloped mane behind an oversized baby-pony head.
 '<path d="M14 7C7 8 1 3 3 -4C-3 -2 -5 -10 1 -15C0 -22 4 -27 10 -32C5 -42 16 -49 23 -43C31 -50 39 -43 37 -37C45 -35 43 -25 37 -23L32 -9Q22 9 14 7Z" fill="'+g('ponyMane')+'"/>'+
 '<path d="M14 -26Q8 -33 16 -36M11 -23Q5 -13 10 -7Q15 -2 12 4" stroke="#fff3e7" stroke-width="2" opacity=".55" fill="none"/>'+
 // A pair of short rounded ears, with rosy centres.
 '<path d="M17 -36C11 -44 13 -52 16 -50Q24 -48 25 -36M30 -38C32 -46 37 -51 39 -48Q42 -39 36 -32" fill="'+g('ponyBody')+'"/>'+
 '<path d="M17 -46Q21 -43 21 -38M35 -40L37 -45" stroke="#f1b4aa" stroke-width="3.1" fill="none"/>'+
 // Plump forehead, tiny muzzle, cheek and eye. The short round nose keeps the
 // silhouette recognisably equine, rather than a generic round animal face.
 '<path d="M13 -28C14 -39 24 -43 34 -39C43 -36 45 -27 44 -22C53 -20 54 -9 47 -5C38 1 24 -3 18 -10C11 -15 10 -21 13 -28Z" fill="'+g('ponyBody')+'"/>'+
 '<path d="M36 -18C43 -21 50 -19 51 -13C52 -7 46 -4 39 -5C33 -6 30 -12 36 -18Z" fill="#fff0df" stroke="#d0a991" stroke-width="1.1"/>'+
 '<path d="M12 -28C11 -36 19 -43 28 -41C34 -41 38 -37 37 -33C35 -27 28 -25 25 -32C24 -26 18 -25 16 -30C14 -28 12 -28 12 -28Z" fill="'+g('ponyMane')+'"/>'+
 '<path d="M17 -35Q22 -39 27 -36M29 -37Q32 -36 33 -34" stroke="#fff4e7" stroke-width="1.8" opacity=".72" fill="none"/>'+
 '<ellipse cx="29.7" cy="-23.1" rx="4.6" ry="5.8" fill="#654939" stroke="none"/>'+
 '<circle cx="28.4" cy="-25.5" r="1.65" fill="#fffdf3" stroke="none"/><circle cx="31.3" cy="-21.1" r=".82" fill="#f7d7bc" stroke="none"/>'+
 '<path d="M26 -28L24 -30M30 -29L30 -31" stroke="#735140" stroke-width="1.2" fill="none"/>'+
 '<ellipse cx="25" cy="-14.9" rx="4.7" ry="2.9" fill="#eda5a2" opacity=".62" stroke="none"/>'+
 '<circle cx="46" cy="-14.3" r="1.2" fill="#ba8c76" stroke="none"/>'+
 '<path d="M45 -9Q41 -6.2 37.5 -9" stroke="#a77c65" stroke-width="1.25" fill="none"/>'+
 // A miniature bow brings the original pastel shop-sticker aesthetic back.
 '<path d="M11 -10Q5 -16 4 -11Q2 -5 11 -6Q13 -2 18 0Q23 -4 16 -9Q23 -12 20 -16Q14 -17 11 -10Z" fill="'+saddle+'" stroke="#b68772" stroke-width="1.1"/>'+
 '<circle cx="12.5" cy="-8.5" r="2.7" fill="#fff3cf" stroke="#c49a79" stroke-width=".9"/>'+
 '<path d="M-10 19Q-5 20 -1 19" stroke="#fff6e3" stroke-width="1.6" fill="none" opacity=".8"/>'+
 '</g>';
}
function carousel(){
 const id='pmc'+(++seq)+'-',g=k=>fill(id,k),colors=[['#fff0cd','#d9a677','#f0aeb4'],['#ffd9dd','#c28d75','#f3d59c'],['#d9eedc','#9cbeae','#e9b89e'],['#e9d9f1','#b79eba','#f0c788']];
 const ponyColors=[
  [['#fffdf2','#fff0d2','#e8cda5'],['#f2d8ac','#dbb17e','#bc895e'],['#fbd6d7','#eaa3ad','#d9989f']],
  [['#fff1ef','#ffd9dc','#e9b1b4'],['#f2ceb3','#d7a78e','#b98069'],['#fff1c7','#f0cf8e','#d7af7d']],
  [['#f4fff0','#d9eedc','#b6d7bf'],['#d0e6cd','#a5c9ad','#88ad98'],['#fde5d2','#f2bd9f','#dca68c']],
  [['#fcf3ff','#eadbf4','#cdb9dd'],['#e0cde9','#bba2c6','#a58bac'],['#ffedbf','#f0cb92','#d6af7b']]
 ];
 const ponyGradients=Object.fromEntries(ponyColors.flatMap((c,i)=>[['ponyBody'+i,c[0]],['ponyMane'+i,c[1]],['ponySaddle'+i,c[2]]]));
 const phases=[0,-3,-6,-9];
 // Separate rear and front twins share orbit and phase so the pillars and ponies
 // pass correctly behind the center post and in front of it.
 const group=(front)=>colors.map((c,i)=>{
  const stage=(4-i)%4,staticTransforms=['translate(0 -10) scale(.67)','translate(57 0) scale(.78)','translate(0 12) scale(.96)','translate(-57 0) scale(.78)'];
  const staticVisible=(front?(stage===1||stage===2):(stage===0||stage===3))?1:0;
  return '<g transform="translate(120 137)"><g class="pm-orbit '+(front?'pm-front':'pm-back')+'" style="--orbit-delay:'+phases[i]+'s" transform="'+staticTransforms[stage]+'" opacity="'+staticVisible+'"><path d="M0 -72V48" stroke="#b7834e" stroke-width="5" stroke-linecap="round"/><path d="M-1 -72V48" stroke="#f5d18a" stroke-width="2" stroke-linecap="round"/><g class="pm-pony-bob" style="--bob-delay:'+(-i*.45)+'s"><g transform="'+(front?'scale(-.86 .86)':'scale(.86)')+'">'+pony(id,...c,i)+'</g></g></g></g>';
 }).join('');
 const bulbs=Array.from({length:13},(_,i)=>'<circle class="pm-bulb" cx="'+(25+i*15.8).toFixed(1)+'" cy="'+(191+6*Math.sin(i/12*Math.PI)).toFixed(1)+'" r="3.2" fill="#fff3bb" stroke="#c58674" stroke-width="1" style="--bulb-delay:-'+(i*.19).toFixed(2)+'s"/>').join('');
 return '<svg class="pm-facility pm-carousel" viewBox="0 0 240 220" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+defs(id,{roof:['#ffd8d2','#f2a0a5','#d98589'],cream:['#fff8df','#fce6bd','#dfb578'],red:['#f8c6b5','#e6a39b','#d78883'],gold:['#ffedab','#ecc178','#bb864e'],deck:['#fff2cd','#e5c294','#dbab85'],pole:['#fff0b7','#dfad67','#bd915e'],floor:['#f5d8b8','#efc1a6','#e3a592'],...ponyGradients})+'</defs>'+
 '<ellipse cx="120" cy="203" rx="105" ry="11" fill="#9a866c" opacity=".18"/>'+
 '<path d="M11 181Q11 160 44 149Q79 136 120 136Q161 136 196 149Q229 160 229 181L230 193Q226 210 120 213Q14 210 10 193Z" fill="'+g('red')+'" stroke="#fffdf5" stroke-width="9" stroke-linejoin="round"/>'+
 '<path d="M14 180Q14 162 47 152Q79 140 120 140Q161 140 193 152Q226 162 226 180L226 193Q222 209 120 211Q18 208 14 193Z" fill="'+g('red')+'" stroke="#b27d65" stroke-width="2.4"/><ellipse cx="120" cy="173" rx="106" ry="32" fill="'+g('deck')+'" stroke="#b68c65" stroke-width="2.5"/><ellipse cx="120" cy="171" rx="95" ry="24" fill="'+g('floor')+'" stroke="#ddab80" stroke-width="1.8"/>'+
 '<g fill="none" stroke="#fce6c0" stroke-width="1.8" opacity=".9"><path d="M120 171L35 163M120 171L72 151M120 171L154 149M120 171L203 161M120 171L187 184M120 171L74 189"/></g>'+
 '<g opacity=".81">'+group(false)+'</g>'+
 '<g stroke="#bb8b5d" stroke-width="2"><path d="M112 69H128L131 176Q120 182 109 176Z" fill="'+g('pole')+'"/><ellipse cx="120" cy="178" rx="13" ry="5" fill="'+g('gold')+'"/><path d="M116 83V169" stroke="#fff3cf" stroke-width="3" stroke-linecap="round"/></g>'+
 group(true)+
 '<path d="M19 187Q58 205 120 205Q182 205 221 187" fill="none" stroke="#f8cfb2" stroke-width="3" stroke-linecap="round"/>'+bulbs+
 '<g stroke-linejoin="round" stroke-linecap="round"><path d="M12 70Q44 57 120 16Q196 57 228 70Q236 84 220 89L20 89Q4 84 12 70Z" fill="'+g('roof')+'" stroke="#fffdf5" stroke-width="10"/><path d="M12 69Q59 50 120 16Q181 50 228 69Q236 82 220 88H20Q4 82 12 69Z" fill="'+g('roof')+'" stroke="#b67c68" stroke-width="2.6"/>'+
 '<path d="M120 17Q82 48 56 70Q60 78 76 80Q101 49 120 17Z" fill="'+g('cream')+'" stroke="#e0b28a" stroke-width="1.5"/><path d="M120 17Q139 49 164 80Q180 78 184 70Q158 48 120 17Z" fill="'+g('cream')+'" stroke="#dfad85" stroke-width="1.5"/>'+
 '<path d="M18 70Q69 82 120 80Q171 82 222 70L225 76Q228 85 216 88Q207 101 192 90Q177 104 162 92Q143 105 120 93Q97 105 78 92Q63 104 48 90Q33 101 24 88Q12 85 15 76Z" fill="'+g('gold')+'" stroke="#c18d63" stroke-width="2.2"/>'+
 '<path d="M22 76Q64 91 120 88Q176 91 218 76" stroke="#fff1c5" fill="none" stroke-width="2.8"/><path d="M32 65Q72 46 112 23M132 26Q169 46 207 65" stroke="#ffded5" stroke-width="3" fill="none" opacity=".85"/>'+
 '<path d="M120 4L124 10 132 11 126 17 128 25 120 21 112 25 114 17 108 11 116 10Z" fill="'+g('gold')+'" stroke="#bd8654" stroke-width="2"/><circle cx="120" cy="13" r="2.4" fill="#fff3d6" stroke="none"/></g>'+
 '<g fill="#fff9e2" opacity=".9"><circle cx="33" cy="84" r="2.2"/><circle cx="59" cy="88" r="2.3"/><circle cx="89" cy="91" r="2.2"/><circle cx="120" cy="92" r="2.3"/><circle cx="151" cy="91" r="2.2"/><circle cx="181" cy="88" r="2.3"/><circle cx="207" cy="84" r="2.2"/></g></svg>';
}
window.StreetParkMotion=Object.freeze({has:id=>Object.hasOwn(ratios,id),ratio:id=>ratios[id]||null,decor:id=>id==='castle'?carousel():id==='fountain'?fountain():null});
})();
