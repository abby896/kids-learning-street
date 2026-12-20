/* Watercolor park motion: high-resolution painted stickers with animated layers. */
(function(){
'use strict';
/* Hand-painted watercolor assets and independent, smoothly animated layers. */
let seq=0;
const ratios={castle:537/562,fountain:506/454,windmill:260/279,swing:527/458};
const art=(name,x,y,w,h)=>'<image href="art/decor-321-'+name+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid meet"/>';
const wrap=(kind,w,h,b)=>'<svg class="pm-facility pm-'+kind+'" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+b+'</svg>';
function fountain(){
 const width=240,height=width*454/506;
 // Fine animated accents travel along the actual painted jets; the textured
 // basin, stone tiers and colored streams never change shape or lose texture.
 const arcs='M112 80Q110 31 85 44Q72 48 67 62 M128 80Q132 31 157 45Q168 50 174 66 M91 79Q67 70 67 139 M150 80Q183 72 181 138';
 const drops=[[-16,-31,-41,-26,-60,60],[17,-31,42,-26,60,60],[-28,-15,-42,14,-60,60],[29,-15,43,14,60,60]];
 const particles=drops.map((v,i)=>[0,1].map(j=>'<g transform="translate(120 79)"><g class="pm-drop" transform="translate('+v[2]+' '+v[3]+')" style="--drop-ax:'+v[0]+'px;--drop-ay:'+v[1]+'px;--drop-bx:'+v[2]+'px;--drop-by:'+v[3]+'px;--drop-cx:'+v[4]+'px;--drop-cy:'+v[5]+'px;--drop-delay:-'+((i*.23+j*.9)%1.9).toFixed(2)+'s"><path d="M0 -3Q-2.6 0 -2 2Q0 4 2 2Q2.6 0 0 -3Z" fill="#d6f4f5" stroke="#78b9c8" stroke-width=".55"/></g></g>').join('')).join('');
 const ripple=[[61,143,10,3],[79,152,13,3],[172,141,12,3],[153,151,13,3],[119,155,12,3]].map(([x,y,rx,ry],i)=>'<g transform="translate('+x+' '+y+')"><ellipse class="pm-ripple" style="--ripple-delay:-'+(i*.49).toFixed(2)+'s" cx="0" cy="0" rx="'+rx+'" ry="'+ry+'" stroke="#f1ffff" stroke-width="1.5" fill="none" opacity=".74"/></g>').join('');
 const splash=[61,181].map((x,i)=>'<g transform="translate('+x+' 139)"><g class="pm-splash" style="--splash-delay:-'+(i*.65)+'s">'+art('splash',-7,-7,14,14*208/321)+'</g></g>').join('');
 return wrap('fountain',width,height,art('fountain',0,0,width,height)+'<g fill="none" stroke="#efffff" stroke-width="1.6" stroke-linecap="round" opacity=".82"><path class="pm-water-flow" d="'+arcs+'" stroke-dasharray="4 13"/></g>'+particles+ripple+splash);
}
function windmill(){
 // The rotor is a separate painted sticker. Rotation is centered on its hub.
 const bw=157,bh=bw*421/402,rw=185,rh=rw*421/433;
 return wrap('windmill',260,279,art('windmillbody',130-bw/2,106,bw,bh)+'<g transform="translate(130 126)"><g class="pm-wind-rotor">'+art('windmillblade',-rw/2,-rh/2,rw,rh)+'</g></g>');
}
function swing(){
 // Both ropes and the wooden seat remain together and hinge at the top beam.
 const w=240,h=w*458/527,seatW=94,seatH=seatW*434/338;
 return wrap('swing',w,h,art('swingframe',0,0,w,h)+'<g transform="translate(120 23)"><g class="pm-swing-seat">'+art('swingseat',-seatW/2,0,seatW,seatH)+'</g></g>');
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
window.StreetParkMotion=Object.freeze({has:id=>Object.hasOwn(ratios,id),ratio:id=>ratios[id]||null,decor:id=>id==='castle'?carousel():id==='fountain'?fountain():id==='windmill'?windmill():id==='swing'?swing():null});
})();
