/* Original scalable park motion illustrations. All moving pieces are vector paths. */
(function(){
'use strict';
let seq=0;
const ratios={castle:537/562,fountain:240/200};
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
/* Restored watercolor artwork: the original carousel sticker was used as the
   reference for four individually painted, high-resolution transparent layers.
   Only their positions change; no stretching or redrawing of the hand-painted art. */
function carousel(){
 const id='pmc'+(++seq)+'-';
 const files=['pony1','pony2','pony3'];
 const dims=[[490,423],[517,445],[511,443]];
 const img=(file,x,y,w,h)=>'<image href="art/park-320-'+file+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>';
 const phases=[0,-4,-8];
 const poses=['translate(0 -10) scale(.67)','translate(46 5) scale(.87)','translate(-46 5) scale(.87)'];
 const layer=front=>files.map((file,i)=>{
  const w=68,h=w*dims[i][1]/dims[i][0];
  const visible=front?(i!==0):(i===0);
  return '<g transform="translate(120 157)"><g class="pm-orbit '+(front?'pm-front':'pm-back')+'" style="--orbit-delay:'+phases[i]+'s" transform="'+poses[i]+'" opacity="'+(visible?1:0)+'">'+
    '<path d="M0 -46V33" stroke="#c68f54" stroke-width="3.5" stroke-linecap="round" opacity=".9"/><path d="M-.7 -46V33" stroke="#f7d69b" stroke-width="1.5" stroke-linecap="round"/>'+
    '<g class="pm-pony-bob" style="--bob-delay:'+(-i*.6)+'s"><g transform="'+(front?'scale(-1 1)':'scale(1)')+'">'+img(file,-w/2,-h/2,w,h)+'</g></g></g></g>';
 }).join('');
 // Rear horses pass BEHIND the painted pillars; front horses pass IN FRONT.
 // Restore the painted roof and lower pink rim over the moving parts so
 // mounts cannot protrude through the canopy or through the base.
 const shell=img('shell',0,0,240,251.173184);
 return '<svg class="pm-facility pm-carousel" viewBox="0 0 240 251.173184" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="'+id+'trim"><path d="M0 0H240V128H0ZM0 211H240V252H0Z"/></clipPath></defs>'+
  '<g>'+layer(false)+'</g>'+shell+layer(true)+'<g clip-path="url(#'+id+'trim)">'+shell+'</g></svg>';
}
window.StreetParkMotion=Object.freeze({has:id=>Object.hasOwn(ratios,id),ratio:id=>ratios[id]||null,decor:id=>id==='castle'?carousel():id==='fountain'?fountain():null});
})();
