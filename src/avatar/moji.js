/* Mini Me avatar renderer (ported from the Anderson portfolio) */
function mix(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=amt<0?0:255,k=Math.abs(amt);
  r=Math.round(r+(t-r)*k);g=Math.round(g+(t-g)*k);b=Math.round(b+(t-b)*k);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);}
function blend(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const c=i=>Math.round(((A>>i)&255)*(1-t)+((B>>i)&255)*t);
  return '#'+((1<<24)|(c(16)<<16)|(c(8)<<8)|c(0)).toString(16).slice(1);}
function lum(hex){const n=parseInt(hex.slice(1),16);return (.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;}

export const SKINS=['#FBE3D1','#F3CFB3','#E8B894','#D9A07A','#C58A61','#A9704A','#8E5A3A','#74472D','#5A3622','#40261A'];
export const SKIN_N=['Porcelain','Ivory','Sand','Beige','Honey','Caramel','Cocoa','Chestnut','Espresso','Ebony'];
export const HAIRC=['#1A1412','#3B261C','#6B4229','#A8683A','#D6A45C','#EAD3A2','#C7C9CF','#E85D8E','#4E7FE0'];
export const HAIRC_N=['Black','Dark brown','Brown','Auburn','Honey','Platinum','Silver','Pink','Blue'];
export const EYEC=['#3B2314','#6B3E1F','#8A6A2E','#4F7A3A','#3E78B5','#6E7C86'];
export const EYEC_N=['Dark brown','Brown','Hazel','Green','Blue','Grey'];
export const COLORS=['#7FA6D6','#2B2D33','#F2F2EF','#E9DFCB','#C93C3C','#2F6B4F','#F2B33D','#7A5CC4','#E07AA0','#2E4A8A','#B8733A'];
export const COLORS_N=['Denim','Black','White','Cream','Red','Green','Mustard','Purple','Pink','Navy','Tan'];

/* expression = eyelids + brows + mouth moving together */
export const MOODS={
  grin:{lid:[.3,.3],squint:[.9,.9],brow:[[-3,3,0],[-3,3,0]],mouth:'grin'},
  smile:{lid:[.06,.06],squint:[.2,.2],brow:[[0,0,0],[0,0,0]],mouth:'smile'},
  laugh:{closed:[1,1],brow:[[-7,4,0],[-7,4,0]],mouth:'laugh'},
  wink:{closed:[0,1],lid:[.04,0],brow:[[-5,3,0],[4,-3,3]],mouth:'smile'},
  wow:{lid:[0,0],big:1,brow:[[-15,7,0],[-15,7,0]],mouth:'wow'},
  smirk:{lid:[.3,.3],brow:[[2,-2,3],[-11,5,0]],mouth:'smirk'},
  chill:{lid:[.46,.46],brow:[[3,-5,0],[3,-5,0]],mouth:'chill'}
};

const HEAD='M200 70C272 70 322 120 322 194C322 252 300 300 262 322C244 332 222 338 200 338C178 338 156 332 138 322C100 300 78 252 78 194C78 120 128 70 200 70Z';

const HEAD_R='M200 72C276 72 326 122 326 196C326 262 310 310 268 330C248 340 224 345 200 345C176 345 152 340 132 330C90 310 74 262 74 196C74 122 124 72 200 72Z';
function curlBlob(cx,cy,rx,ry,n,amp){
  const pts=[];for(let i=0;i<n;i++){const a=2*Math.PI*i/n;pts.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]);}
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for(let i=1;i<=n;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i%n],mx=(ax+bx)/2,my=(ay+by)/2;let nx=mx-cx,ny=my-cy;const l=Math.hypot(nx,ny)||1;
    d+=`Q${(mx+nx/l*amp).toFixed(1)} ${(my+ny/l*amp).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;}
  return d+'Z';
}
const bz=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;};
const mirror=x=>`<g transform="translate(400 0) scale(-1 1)">${x}</g>`;

export function moji(s,p,view='-10 -20 420 500',o={}){
  const M=MOODS[o.mood||s.mood]||MOODS.smile;
  const sk=SKINS[s.skin], sh=mix(sk,-.16), dk=mix(sk,-.36), hl=mix(sk,.24), line=mix(sk,-.42);
  const lip=mix(blend(sk,'#B04A52',.38),-.05), lidC=mix(sk,-.04);
  const hc=HAIRC[s.hairColor], hcS=mix(hc,-.42), hcH=mix(hc,.3);
  const brow=mix(hc,-.06), lash='#24150F';
  const ec=EYEC[s.eyeColor];
  const cc=COLORS[s.outfitColor], ccS=mix(cc,-.18), ccH=mix(cc,.16);
  const hw=COLORS[s.hwColor], hwS=mix(hw,-.22), hwH=mix(hw,.24);
  const L=s.hairH/100, HD=s.face==='round'?HEAD_R:HEAD, lipW=s.lips==='full'?5:3;
  const g=(z,inner)=>inner?`<g data-z="${z}">${inner}</g>`:'';

  const defs=`<defs>
<radialGradient id="${p}face" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="${hl}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${sh}"/></radialGradient>
<radialGradient id="${p}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}blush" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF4F5E" stop-opacity=".42"/><stop offset="1" stop-color="#FF4F5E" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}nose" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${dk}" stop-opacity=".55"/><stop offset="1" stop-color="${dk}" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}iris" cx=".5" cy=".7" r=".62"><stop offset="0" stop-color="${mix(ec,.5)}"/><stop offset=".55" stop-color="${ec}"/><stop offset="1" stop-color="${mix(ec,-.5)}"/></radialGradient>
<linearGradient id="${p}white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4DAD5"/><stop offset=".42" stop-color="#FFFFFF"/></linearGradient>
<linearGradient id="${p}hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hcH}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${hcS}"/></linearGradient>
<linearGradient id="${p}cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ccH}"/><stop offset=".4" stop-color="${cc}"/><stop offset="1" stop-color="${ccS}"/></linearGradient>
<linearGradient id="${p}hw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hwH}"/><stop offset=".5" stop-color="${hw}"/><stop offset="1" stop-color="${hwS}"/></linearGradient>
<linearGradient id="${p}lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3A44"/><stop offset=".55" stop-color="#08080A"/><stop offset="1" stop-color="#1E1E26"/></linearGradient>
<linearGradient id="${p}ag" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="#C5CAD1"/><stop offset=".6" stop-color="#8A9099"/><stop offset="1" stop-color="#EEF0F2"/></linearGradient>
<linearGradient id="${p}au" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect"><stop offset="0" stop-color="#FFF4C8"/><stop offset=".35" stop-color="#E3B652"/><stop offset=".65" stop-color="#A87A22"/><stop offset="1" stop-color="#F8DC8A"/></linearGradient>
<pattern id="${p}curl" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M1 5q2-3.2 4 0M4.4 1.6q1.7-2.4 3.4 0" stroke="${hcH}" stroke-opacity=".38" stroke-width="1.1" fill="none" stroke-linecap="round"/></pattern>
<pattern id="${p}rib" width="7" height="10" patternUnits="userSpaceOnUse"><rect width="2.4" height="10" fill="#000" opacity=".07"/></pattern>
<pattern id="${p}print" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width="36" height="36" fill="${hw}"/><circle cx="9" cy="9" r="5.5" fill="none" stroke="${lum(hw)>.6?mix(hw,-.5):'#F7EFE2'}" stroke-width="2.2"/><circle cx="9" cy="9" r="1.8" fill="${lum(hw)>.6?mix(hw,-.5):'#F7EFE2'}"/><path d="M27 21l6 6-6 6-6-6z" fill="${lum(hw)>.6?mix(hw,-.35):'#F2B33D'}"/><path d="M0 18h36" stroke="${hwS}" stroke-width="1.4" stroke-dasharray="3 3"/></pattern>
<pattern id="${p}coil" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="${hcH}" opacity=".45"/><circle cx="4.5" cy="4.5" r="1" fill="${hcH}" opacity=".35"/></pattern>
<pattern id="${p}stripe" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-62)"><rect width="22" height="22" fill="${hw}"/><rect y="3" width="22" height="3" opacity=".85" fill="${lum(hw)>.6?mix(hw,-.5):'#F4F4F6'}"/><rect y="11" width="22" height="2" fill="${lum(hw)>.6?mix(hw,-.3):mix(hw,.45)}"/><rect y="16" width="22" height="1.4" fill="${lum(hw)>.6?mix(hw,-.5):'#F4F4F6'}" opacity=".7"/></pattern>
<pattern id="${p}plaid" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="${cc}"/><rect y="14" width="44" height="14" fill="${lum(cc)>.5?mix(cc,-.5):'#F2F2EF'}" opacity=".55"/><rect x="14" width="14" height="44" fill="${lum(cc)>.5?mix(cc,-.5):'#F2F2EF'}" opacity=".45"/><path d="M0 36H44M36 0V44" stroke="#D2334A" stroke-width="2"/><path d="M0 7H44M7 0V44" stroke="${mix(cc,-.45)}" stroke-width="3" opacity=".6"/></pattern>
<pattern id="${p}dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.1" fill="${lum(cc)>.5?mix(cc,-.14):mix(cc,.2)}"/><circle cx="7.5" cy="7.5" r="1.1" fill="${lum(cc)>.5?mix(cc,-.14):mix(cc,.2)}"/></pattern>
<linearGradient id="${p}shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
<clipPath id="${p}hc"><path d="${HD}"/></clipPath>
</defs>`;

  /* ---- hair ---- */
  let back='',drape='',front='',capPath='',scalp='';
  const paint=d=>`<path d="${d}" fill="url(#${p}hair)"/>`;
  const tex=d=>`<path d="${d}" fill="url(#${p}curl)"/>`;
  const shine=(d,w=9,op=.26)=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round"/>`;
  const slick='M84 200C80 118 132 66 200 66C268 66 320 118 316 200L304 198C300 160 270 132 200 130C130 132 100 160 96 198Z';
  const brushed=`<path d="M128 146C140 122 160 106 184 98M160 136C172 116 190 104 210 98M240 136C228 116 210 104 190 98M272 146C260 122 240 106 216 98" stroke="${hcH}" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const roundCap=t=>`M84 200C80 ${t+50} 132 ${t} 200 ${t}C268 ${t} 320 ${t+50} 316 200L304 200C300 164 280 142 200 140C120 142 100 164 96 200Z`;
  const strands=(n,w,len0,x0,x1,y0,kind)=>{let out='';for(let i=0;i<n;i++){const x=n>1?x0+i*(x1-x0)/(n-1):x0,sw=(i%2?1:-1)*(5+(i*3)%5),len=len0*(.86+.14*((i*7)%5)/4);
    const d=`M${x.toFixed(1)} ${y0}q${sw} ${(len*.45).toFixed(1)} ${(-sw*.5).toFixed(1)} ${(len*.72).toFixed(1)}t${(sw*.7).toFixed(1)} ${(len*.28).toFixed(1)}`;
    out+=`<path d="${d}" fill="none" stroke="${i%3?hc:mix(hc,-.14)}" stroke-width="${w}" stroke-linecap="round"/>`+
      (kind==='loc'?`<path d="${d}" fill="none" stroke="${hcS}" stroke-opacity=".55" stroke-width="${w}" stroke-dasharray="2.5 11"/>`
                   :`<path d="${d}" fill="none" stroke="${hcS}" stroke-opacity=".55" stroke-width="${(w*.75).toFixed(1)}" stroke-dasharray="3 5"/>`)+
      `<path d="${d}" fill="none" stroke="${hcH}" stroke-opacity=".4" stroke-width="${(w*.22).toFixed(1)}" stroke-linecap="round" transform="translate(${(-w*.2).toFixed(1)} 0)"/>`;}return out;};
  switch(s.hair){
    case 'crop':{const t=60-L*24;capPath=`M80 198C74 ${t+54} 128 ${t} 200 ${t}C272 ${t} 326 ${t+54} 320 198L308 198C306 172 300 154 290 144C268 152 250 148 236 138C214 152 180 154 160 142C142 152 124 152 110 144C100 156 94 174 92 198Z`;
      front=paint(capPath)+tex(capPath)+shine(`M128 ${t+46}Q166 ${t+16} 214 ${t+16}`);break;}
    case 'fade':{const t=64-L*28;capPath=`M82 196C78 ${t+52} 130 ${t} 200 ${t}C270 ${t} 322 ${t+52} 318 196L306 196L305 160C305 148 297 140 285 140L115 140C103 140 95 148 95 160L94 196Z`;
      front=`<linearGradient id="${p}fade" gradientUnits="userSpaceOnUse" x1="0" y1="${t}" x2="0" y2="198"><stop offset="0" stop-color="${hcH}"/><stop offset=".35" stop-color="${hc}"/><stop offset=".7" stop-color="${hc}"/><stop offset="1" stop-color="${hc}" stop-opacity=".35"/></linearGradient>
<path d="${capPath}" fill="url(#${p}fade)"/>`+tex(capPath)+shine(`M130 ${t+44}Q168 ${t+14} 214 ${t+14}`,8,.22);break;}
    case 'afro':{const cy=120-L*10,ry=98+L*28,blob=curlBlob(200,cy,146+L*38,ry,36,6.5);
      const ag=`<linearGradient id="${p}afro" gradientUnits="userSpaceOnUse" x1="0" y1="${(cy-ry).toFixed(1)}" x2="0" y2="${(cy+ry).toFixed(1)}"><stop offset="0" stop-color="${hcH}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${hcS}"/></linearGradient>`;
      back=ag+`<path d="${blob}" fill="url(#${p}afro)"/>`+tex(blob)+`<ellipse cx="150" cy="${(70-L*34).toFixed(1)}" rx="${46+L*12}" ry="${22+L*6}" fill="#fff" opacity=".1"/>`;
      capPath=roundCap(70);front=`<path d="${capPath}" fill="url(#${p}afro)"/>`+tex(capPath);break;}
    case 'puffs':{const r=54+L*18,cy=96-L*8,b1=curlBlob(108,cy,r,r*.92,22,5),b2=curlBlob(292,cy,r,r*.92,22,5);
      back=paint(b1)+tex(b1)+paint(b2)+tex(b2);capPath=slick;front=paint(slick)+brushed+shine('M140 104Q172 82 216 80');break;}
    case 'bun':{const r=40+L*12,cy=58-L*12;
      back=`<circle cx="200" cy="${cy}" r="${r}" fill="url(#${p}hair)"/><path d="M${200-r*.6} ${cy+4}C${200-r*.5} ${cy-r*.6} ${200+r*.5} ${cy-r*.6} ${200+r*.55} ${cy}" fill="none" stroke="${hcS}" stroke-opacity=".5" stroke-width="3"/>`+shine(`M${200-r*.55} ${cy-r*.35}Q${200-r*.2} ${cy-r*.75} ${200+r*.2} ${cy-r*.72}`,7,.25);
      capPath=slick;front=paint(slick)+brushed+shine('M140 104Q172 82 216 80');break;}
    case 'locs':{back=strands(12,20,240+L*150,92,308,100,'loc');const dr=strands(3,19,260+L*150,62,98,150,'loc');drape=dr+mirror(dr);
      /* locs grow from the crown: each one runs over the skull and ends past the hairline, so the top never reads as a low cut */
      capPath=roundCap(64);
      const hl=u=>{const q=1-u,x=q*q*q*96+3*q*q*u*100+3*q*u*u*120+u*u*u*200,y=q*q*q*200+3*q*q*u*164+3*q*u*u*142+u*u*u*140;return [x,y];};
      let lt='',ltx='';const N=11;
      for(let i=0;i<N;i++){const f=i/(N-1),side=f<.5?-1:1,u=1-Math.abs(f-.5)*2,[hx,hy]=hl(u),ex=side<0?hx:400-hx,ey=hy+1+(1-u)*5,
        sx=200+(f-.5)*44,sy=72+Math.abs(f-.5)*10,cx=200+(ex-200)*1.18,cy=sy+(ey-sy)*.22,
        d=`M${sx.toFixed(1)} ${sy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        lt+=`<path d="${d}" fill="none" stroke="${i%3?hc:mix(hc,-.12)}" stroke-width="19" stroke-linecap="round"/>`;
        ltx+=`<path d="${d}" fill="none" stroke="${hcS}" stroke-opacity=".5" stroke-width="19" stroke-dasharray="2.5 10"/><path d="${d}" fill="none" stroke="${hcH}" stroke-opacity=".35" stroke-width="4" stroke-linecap="round" transform="translate(-3 0)"/>`;}
      front=paint(capPath)+lt+ltx+`<path d="M200 74V96" stroke="${hcS}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`+shine('M134 104Q168 78 214 76',8,.18);break;}
    case 'braids':{back=strands(16,13,250+L*160,92,308,100,'braid');const dr=strands(4,12,270+L*160,60,100,150,'braid');drape=dr+mirror(dr);
      capPath=roundCap(66);front=paint(capPath)+`<path d="M200 68V140" stroke="${hcS}" stroke-width="3" opacity=".7"/>`+
        `<path d="M196 80C160 82 124 110 108 160M204 80C240 82 276 110 292 160M196 110C170 114 140 132 124 160M204 110C230 114 260 132 276 160" stroke="${hcS}" stroke-opacity=".45" stroke-width="2" fill="none"/>`+shine('M134 108Q164 84 194 80',7,.22);break;}
    case 'long':{const B=330+L*130;back=`<path d="M72 190C68 108 128 54 200 54C272 54 332 108 328 190L336 ${B}Q200 ${B+26} 64 ${B}Z" fill="url(#${p}hair)"/>`;
      const dl=`M76 190C66 250 60 ${B-30} 64 ${B}Q92 ${B+16} 122 ${B-4}C116 ${B-70} 108 330 104 260Z`;
      const strandL=`<path d="M82 230C78 290 80 ${B-40} 86 ${B-6}M98 250C96 300 100 ${B-50} 106 ${B-10}" stroke="${hcS}" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
      drape=paint(dl)+strandL+mirror(paint(dl)+strandL);
      capPath='M78 214C70 116 128 58 204 58C278 58 330 114 322 214L308 236C310 186 296 152 268 136C236 158 172 152 132 138C108 158 96 196 94 236Z';
      front=paint(capPath)+`<path d="M204 62C222 90 248 118 268 136M196 62C170 90 150 120 132 138" stroke="${hcS}" stroke-opacity=".35" stroke-width="2" fill="none"/>`+shine('M232 78Q270 92 292 124',8,.24)+shine('M118 120Q140 88 176 74',8,.2);break;}
    case 'bob':{back='<path d="M70 190C66 110 128 56 200 56C272 56 334 110 330 190L334 310Q302 330 270 316L130 316Q98 330 66 310Z" fill="url(#'+p+'hair)"/>';
      capPath='M80 200C74 114 130 58 200 58C270 58 326 114 320 200L322 300Q318 314 306 310C306 236 302 186 294 164C250 154 150 154 106 164C98 186 94 236 94 310Q82 314 78 300Z';
      front=paint(capPath)+`<path d="M130 160L134 118M166 158L168 112M200 157V108M234 158L232 112M270 160L266 118" stroke="${hcS}" stroke-opacity=".3" stroke-width="2"/>`+shine('M118 116Q160 76 230 74',9,.24);break;}
    case 'short':{const t=66-L*14;capPath=`M82 198C78 ${t+52} 130 ${t} 200 ${t}C270 ${t} 322 ${t+52} 318 198L308 198C306 172 298 154 286 147C258 141 230 139 200 139C170 139 142 141 114 147C102 154 94 172 92 198Z`;
      front=paint(capPath)+`<path d="${capPath}" fill="url(#${p}coil)"/>`+tex(capPath)+`<path d="M114 147C142 141 170 139 200 139C230 139 258 141 286 147" stroke="${hc}" stroke-width="3" fill="none" opacity=".6"/>`+shine(`M132 ${t+40}Q168 ${t+14} 212 ${t+14}`,8,.2);break;}
    case 'bald': scalp=`<ellipse cx="168" cy="104" rx="44" ry="17" fill="#fff" opacity=".2" transform="rotate(-12 168 104)"/>`;break;
  }

  /* hair hugs the skull: the caps were drawn for a narrower head, so stretch them sideways to meet the outline (measured per face) */
  const HAIR_FIT={short:[1.074,1.042],fade:[1.074,1.042],crop:[1.056,1.025],afro:[1.092,1.06],puffs:[1.092,1.06],bun:[1.092,1.06],locs:[1.092,1.06],braids:[1.092,1.06]};
  const hk=(HAIR_FIT[s.hair]||[1,1])[s.face==='round'?0:1];
  const fitH=x=>x&&hk!==1?`<g transform="translate(200 0) scale(${hk} 1) translate(-200 0)">${x}</g>`:x;
  front=fitH(front);const capShadeFit=s.headwear==='none'?hk:1;

  /* ---- headwear ---- */
  let hwFront='',hwBack='';
  if(s.headwear!=='none'){front='';if(['crop','fade','afro','puffs','bun','short'].includes(s.hair))back='';}
  if(s.headwear==='durag'){
    capPath='M80 202C76 112 130 60 200 60C270 60 324 112 320 202C312 178 298 164 278 158L122 158C102 164 88 178 80 202Z';
    hwBack=`<path d="M296 138C352 168 366 262 348 336C334 282 316 230 282 188Z" fill="${hwS}"/><path d="M302 160C334 196 344 250 342 300" stroke="#fff" stroke-opacity=".18" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    hwFront=`<path d="${capPath}" fill="url(#${p}hw)"/><path d="M200 62V158" stroke="#000" stroke-opacity=".18" stroke-width="2.5"/>
<path d="M104 176C150 158 250 158 296 176" stroke="${hwH}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
<path d="M132 104C156 82 186 76 210 78" stroke="#fff" stroke-opacity=".32" stroke-width="9" fill="none" stroke-linecap="round"/>`;}
  if(s.headwear==='beanie'){const dome='M74 182C74 94 130 44 200 44C270 44 326 94 326 182Z',cuff='M92 138H308A24 24 0 0 1 308 186H92A24 24 0 0 1 92 138Z';capPath=cuff;
    hwFront=`<path d="${dome}" fill="url(#${p}hw)"/><path d="${dome}" fill="url(#${p}rib)"/><path d="M132 82C156 62 186 56 212 58" stroke="#fff" stroke-opacity=".26" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="${cuff}" fill="${mix(hw,-.06)}"/><path d="${cuff}" fill="url(#${p}rib)"/><path d="M92 142H308" stroke="#fff" stroke-opacity=".2" stroke-width="3"/>`;}
  if(s.headwear==='cap'){capPath='M84 170C84 92 136 56 200 56C264 56 316 92 316 170Z';
    hwFront=`<path d="${capPath}" fill="url(#${p}hw)"/><path d="M200 58V166M150 70C136 98 132 132 134 166M250 70C264 98 268 132 266 166" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>
<circle cx="200" cy="58" r="7" fill="${hwS}"/><path d="M130 86C152 70 178 64 198 64" stroke="#fff" stroke-opacity=".24" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M66 172C128 142 272 142 334 172C338 188 324 198 308 194C258 178 142 178 92 194C76 198 62 188 66 172Z" fill="${hwS}"/><path d="M82 172C136 152 264 152 318 172" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>`;}
  if(s.headwear==='fila'){capPath='M84 186C80 120 104 70 150 52C190 36 250 40 290 62C318 78 334 100 330 128C326 140 318 146 312 150C318 162 318 174 316 186C296 172 256 164 200 164C144 164 104 172 84 186Z';
    const flap='M150 52C190 36 250 40 290 62C318 78 334 100 330 128C326 140 318 146 312 150C262 98 202 70 150 52Z';
    hwFront=`<path d="${capPath}" fill="url(#${p}stripe)"/><path d="${capPath}" fill="url(#${p}shade)"/><path d="${flap}" fill="#000" opacity=".16"/>
<path d="M148 56C202 72 264 100 312 150" stroke="#000" stroke-opacity=".28" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M86 184C104 170 144 162 200 162C256 162 296 170 316 184" stroke="#000" stroke-opacity=".2" stroke-width="4" fill="none"/>
<path d="M114 120C120 96 136 78 158 66" stroke="#fff" stroke-opacity=".28" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M118 132C150 120 184 112 222 112" stroke="#000" stroke-opacity=".12" stroke-width="3" fill="none"/>`;}
  if(s.headwear==='docker'){const dome='M86 174C86 100 136 64 200 64C264 64 314 100 314 174Z',cuff='M100 134H300A22 22 0 0 1 300 178H100A22 22 0 0 1 100 134Z';capPath=cuff;
    hwFront=`<path d="${dome}" fill="url(#${p}hw)"/><path d="${dome}" fill="url(#${p}rib)"/><path d="M138 96C160 80 186 74 210 76" stroke="#fff" stroke-opacity=".24" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="${cuff}" fill="${mix(hw,-.08)}"/><path d="${cuff}" fill="url(#${p}rib)"/><path d="M100 138H300" stroke="#fff" stroke-opacity=".2" stroke-width="3"/><path d="M100 176H300" stroke="#000" stroke-opacity=".15" stroke-width="3"/>`;}
  if(s.headwear==='backcap'){capPath='M86 172C86 94 136 58 200 58C264 58 314 94 314 172C296 164 260 160 200 160C140 160 104 164 86 172Z';
        hwFront=`<path d="${capPath}" fill="url(#${p}hw)"/><path d="M200 60V160M150 72C136 100 132 132 134 162M250 72C264 100 268 132 266 162" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>
<path d="M164 164C164 140 180 128 200 128C220 128 236 140 236 164Z" fill="${hc}"/><path d="M164 164C164 140 180 128 200 128C220 128 236 140 236 164Z" fill="url(#${p}coil)"/>
<path d="M162 146H238" stroke="${hwS}" stroke-width="7" stroke-linecap="round"/><rect x="190" y="141" width="14" height="10" rx="2" fill="url(#${p}ag)"/><circle cx="200" cy="60" r="7" fill="${hwS}"/>
<path d="M130 88C152 72 178 66 198 66" stroke="#fff" stroke-opacity=".22" stroke-width="9" fill="none" stroke-linecap="round"/>`;}
  if(s.headwear==='wrap'){capPath='M72 186C58 96 118 26 200 26C282 26 342 96 328 186C304 166 262 154 200 154C138 154 96 166 72 186Z';
    hwFront=`<path d="M170 50C126 4 190 -32 212 34Z" fill="url(#${p}print)"/><path d="M230 50C274 4 210 -32 188 34Z" fill="url(#${p}print)"/>
<path d="${capPath}" fill="url(#${p}print)"/><path d="${capPath}" fill="url(#${p}glow)" opacity=".5"/>
<path d="M90 150C140 122 260 122 310 150M100 104C150 78 250 78 300 104M150 50C180 70 220 70 250 50" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M170 50C126 4 190 -32 212 34Z" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="2"/><path d="M230 50C274 4 210 -32 188 34Z" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="2"/><ellipse cx="200" cy="36" rx="14" ry="11" fill="url(#${p}print)" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`;}

  /* headwear fit: each hat is widened just enough that its crown covers the head silhouette (measured per head shape) */
  const HW_FIT={fila:[1.095,1.06],docker:[1.105,1.065],backcap:[1.1,1.065],durag:[1.06,1.03],beanie:[1.008,1],cap:[1.075,1.045]};
  const fitK=(HW_FIT[s.headwear]||[1,1])[s.face==='round'?0:1];
  const fitG=x=>x&&fitK!==1?`<g transform="translate(200 0) scale(${fitK} 1) translate(-200 0)">${x}</g>`:x;
  hwFront=fitG(hwFront);hwBack=fitG(hwBack);
  /* ---- torso ---- */
  const BODY='M36 480C40 418 92 382 162 372Q200 392 238 372C308 382 360 418 364 480Z';
  const neck=`<path d="M170 312L168 378Q200 396 232 378L230 312Z" fill="${sk}"/><path d="M170 312L170 352Q200 368 230 352L230 312Z" fill="${dk}" opacity=".42"/>`;
  const folds=`<path d="M104 480C108 448 114 424 124 406M296 480C292 448 286 424 276 406" stroke="${ccS}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const body=`<path d="${BODY}" fill="url(#${p}cloth)"/>`;
  const trim=lum(cc)>.62?mix(cc,-.55):'#FFFFFF';
  let pre='',top='',open=false;
  switch(s.outfit){
    case 'shirt':{open=true;const tie='#2A1D24',tieH='#4A3540';
      const collar=`<path d="M158 366L174 410L199 388L172 362Z" fill="${ccH}" stroke="${ccS}" stroke-width="1.6" stroke-linejoin="round"/>`;
      top=body+folds+`<path d="M186 384H214L216 380Q200 392 184 380Z" fill="${ccS}"/>`+
        `<path d="M193 398L207 398L215 466L200 482L185 466Z" fill="${tie}"/><path d="M196 402L200 476" stroke="${tieH}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`+
        `<path d="M189 380H211L207 400H193Z" fill="${tieH}"/><path d="M189 380H211L207 400H193Z" fill="${tie}" opacity=".55"/>`+
        collar+mirror(collar);break;}
    case 'tee': top=body+folds+`<path d="M162 372Q200 392 238 372L244 381Q200 404 156 381Z" fill="${ccS}"/>`;break;
    case 'knit':{const col='M158 370Q200 392 242 370L250 386Q200 412 150 386Z';
      top=body+`<path d="${BODY}" fill="url(#${p}rib)"/>`+folds+`<path d="${col}" fill="${ccS}"/><path d="${col}" fill="url(#${p}rib)"/>`;break;}
    case 'hoodie': pre=`<path d="M136 384C116 352 136 326 168 330L232 330C264 326 284 352 264 384Z" fill="${ccS}"/>`;
      top=body+folds+`<path d="M150 376Q200 414 250 376" stroke="${cc}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M146 380Q200 422 254 380" stroke="${ccS}" stroke-width="2" fill="none" opacity=".7"/>
<path d="M186 400C186 416 184 430 182 446M214 400C214 416 216 430 218 446" stroke="${trim}" stroke-width="3.4" stroke-linecap="round" fill="none"/><rect x="179" y="444" width="6" height="12" rx="2" fill="url(#${p}ag)"/><rect x="215" y="444" width="6" height="12" rx="2" fill="url(#${p}ag)"/>`;break;
    case 'denim':{open=true;const side=`<path d="M36 480C40 418 92 382 162 372C170 404 176 442 180 480Z" fill="url(#${p}cloth)"/><path d="M162 372C170 404 176 442 180 480L168 480C162 444 156 406 150 376Z" fill="${ccS}" opacity=".6"/>
<path d="M58 438C92 424 128 418 158 418" stroke="${ccH}" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/><path d="M104 480C108 448 114 424 124 406" stroke="${ccS}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M162 370C146 378 132 392 124 406L166 430C166 408 168 390 166 372Z" fill="${cc}"/><path d="M124 406L166 430" stroke="${ccS}" stroke-width="2.2" stroke-linecap="round"/>`;
      top=`<path d="${BODY}" fill="#F4F4F2"/><path d="M162 372Q200 392 238 372L240 379Q200 400 160 379Z" fill="#DADAD5"/>`+side+mirror(side)+`<circle cx="226" cy="446" r="5.5" fill="url(#${p}ag)"/><circle cx="223" cy="472" r="5.5" fill="url(#${p}ag)"/>`;break;}
    case 'kaftan':{const col='M164 370Q200 390 236 370L239 380Q200 401 161 380Z';
      top=body+`<path d="${BODY}" fill="url(#${p}dots)"/>`+folds+`<path d="${col}" fill="${ccS}"/>
<path d="M192 388H208V480H192Z" fill="none" stroke="${ccS}" stroke-width="1.8"/><circle cx="200" cy="406" r="3.6" fill="${mix(cc,-.6)}"/><circle cx="200" cy="440" r="3.6" fill="${mix(cc,-.6)}"/><circle cx="200" cy="472" r="3.6" fill="${mix(cc,-.6)}"/>
<path d="M234 414H276V452Q276 460 268 460H242Q234 460 234 452Z" fill="none" stroke="${ccS}" stroke-width="2"/><path d="M234 414H276V424H234Z" fill="${ccS}" opacity=".55"/>`;break;}
    case 'plaid':{open=true;const v='M176 372L200 404L224 372Q200 388 176 372Z';const collar=`<path d="M160 366L178 412L198 392L176 364Z" fill="url(#${p}plaid)"/><path d="M160 366L178 412L198 392L176 364Z" fill="url(#${p}shade)" stroke="${ccS}" stroke-width="1.5"/>`;
      top=`<path d="${BODY}" fill="url(#${p}plaid)"/><path d="${BODY}" fill="url(#${p}shade)"/>`+folds+`<path d="${v}" fill="${sk}"/><path d="${v}" fill="${dk}" opacity=".3"/><path d="M200 404V480" stroke="${ccS}" stroke-width="2"/><circle cx="206" cy="430" r="3" fill="#F2F2EF"/><circle cx="206" cy="462" r="3" fill="#F2F2EF"/>`+collar+mirror(collar);break;}
    case 'jersey':{open=true;const v='M170 372L200 420L230 372Q200 390 170 372Z';
      top=body+folds+`<path d="${v}" fill="${sk}"/><path d="${v}" fill="${dk}" opacity=".28"/><path d="M164 370L200 428L236 370" stroke="${trim}" stroke-width="7" fill="none" stroke-linejoin="round"/>
<path d="M76 414C84 432 90 454 92 480M324 414C316 432 310 454 308 480" stroke="${trim}" stroke-width="6" fill="none"/>`;break;}
  }
  let chain='';
  if(s.chain==='beads'){const y0=380,y1=open?432:410,cols=['#F4F4F2','#F2D04B','#B7E3A0','#F4F4F2','#8FC9EC'];
    for(let i=0;i<19;i++){const t=.03+i*.052,x=(1-t)*(1-t)*164+2*(1-t)*t*200+t*t*236,y=(1-t)*(1-t)*y0+2*(1-t)*t*y1+t*t*y0;
      chain+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${cols[i%5]}" stroke="#000" stroke-opacity=".15" stroke-width=".6"/><circle cx="${(x-1).toFixed(1)}" cy="${(y-1).toFixed(1)}" r="1" fill="#fff" opacity=".8"/>`;}}
  else if(s.chain!=='none'){const m=s.chain==='gold'?'au':'ag',y0=382,y1=open?440:414;
    for(let i=0;i<12;i++){const t=.05+i*.082,x=(1-t)*(1-t)*166+2*(1-t)*t*200+t*t*234,y=(1-t)*(1-t)*y0+2*(1-t)*t*y1+t*t*y0;
      chain+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle cx="-2.9" r="2.9" fill="url(#${p}${m})"/><circle cx="2.9" r="2.9" fill="url(#${p}${m})"/><circle cy="-2.9" r="2.9" fill="url(#${p}${m})"/><circle cy="2.9" r="2.9" fill="url(#${p}${m})"/><circle r="1.3" fill="#fff"/></g>`;}}
  const torso=pre+neck+top+chain;

  /* ---- ears + earrings ---- */
  const ear=`<path d="M92 196C70 182 54 200 58 224C62 248 80 262 98 250Z" fill="${sk}"/><path d="M86 208C76 206 70 216 72 228C74 238 80 242 86 240" stroke="${dk}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>`;
  const ears=ear+mirror(ear).replace(`fill="${sk}"`,`fill="${sh}"`);
  let rings='';
  for(const x of [74,326]){const y=254;
    if(s.earring==='stud') rings+=`<circle cx="${x}" cy="${y}" r="5" fill="url(#${p}ag)"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.4" fill="#fff"/>`;
    if(s.earring==='hoop') rings+=`<circle cx="${x}" cy="${y+10}" r="10" fill="none" stroke="url(#${p}au)" stroke-width="3.4"/>`;
    if(s.earring==='cross') rings+=`<path d="M${x} ${y}V${y+8}" stroke="#BFC4CB" stroke-width="1.8"/><rect x="${x-2.6}" y="${y+7}" width="5.2" height="22" rx="1.4" fill="url(#${p}ag)"/><rect x="${x-7.5}" y="${y+12.5}" width="15" height="4.8" rx="1.4" fill="url(#${p}ag)"/>`;}

  /* ---- head ---- */
  const head=`<path d="${HD}" fill="url(#${p}face)"/>
<g clip-path="url(#${p}hc)">
<path d="M266 92C334 140 342 266 280 330C320 268 318 160 266 92Z" fill="${sh}" opacity=".55"/>
${capPath?`<path d="${capPath}" transform="translate(200 9) scale(${capShadeFit} 1) translate(-200 0)" fill="${dk}" opacity=".3"/>`:''}
<ellipse cx="200" cy="352" rx="124" ry="36" fill="${sh}" opacity=".55"/>
</g>
<path d="${HD}" fill="none" stroke="${line}" stroke-opacity=".35" stroke-width="1.4"/>
<ellipse cx="172" cy="132" rx="54" ry="26" fill="url(#${p}glow)"/><ellipse cx="126" cy="230" rx="24" ry="14" fill="url(#${p}glow)" opacity=".7"/>${scalp}`;

  /* ---- face details ---- */
  let face=`<ellipse cx="126" cy="258" rx="26" ry="15" fill="url(#${p}blush)" opacity="${s.detail==='blush'?1:s.skin>=6?.3:.5}"/><ellipse cx="274" cy="258" rx="26" ry="15" fill="url(#${p}blush)" opacity="${s.detail==='blush'?1:s.skin>=6?.3:.5}"/>`;
  if(s.detail==='freckles'){const f=[[124,246],[136,252],[114,256],[130,262],[146,246],[120,268],[142,262]];
    for(const [x,y] of f) face+=`<circle cx="${x}" cy="${y}" r="1.8" fill="${dk}" opacity=".55"/><circle cx="${400-x}" cy="${y}" r="1.8" fill="${dk}" opacity=".55"/>`;}
  if(s.detail==='mole') face+=`<circle cx="240" cy="290" r="2.8" fill="${mix(sk,-.55)}"/>`;

  /* ---- eyes + brows ---- */
  const alm=s.eyeShape==='almond', k=alm?.76:1, eW=alm?25:28, ir=alm?13.5:15.5, ctl=212-24*k;
  const eye=(cx,side)=>{
    if(M.closed&&M.closed[side]) return `<path d="M${cx-25} 216Q${cx} 196 ${cx+25} 216" stroke="${lash}" stroke-width="5" fill="none" stroke-linecap="round"/>`+
      (s.lashes==='on'?`<path d="M${side?cx+24:cx-24} 215l${side?7:-7} -2" stroke="${lash}" stroke-width="3" stroke-linecap="round"/>`:'');
    const lid=(M.lid||[0,0])[side], sq=(M.squint||[0,0])[side], Ly=ctl+lid*30*k, Sy=212+18*k-sq*15*k;
    const sh_=`M${cx-eW} 212C${cx-eW+2} ${ctl} ${cx+eW-2} ${ctl} ${cx+eW} 212C${cx+eW-2} ${212+24*k} ${cx-eW+2} ${212+24*k} ${cx-eW} 212Z`;
    const P=[[cx-eW-2,213],[cx-eW+6,Ly-1],[cx+eW-6,Ly-1],[cx+eW+2,211]];
    let lashes='';
    if(s.lashes==='on'){for(const t of side?[.97,.88,.78]:[.03,.12,.22]){const x=bz(P[0][0],P[1][0],P[2][0],P[3][0],t),y=bz(P[0][1],P[1][1],P[2][1],P[3][1],t);
      let nx=x-cx,ny=y-216;const l=Math.hypot(nx,ny);nx/=l;ny/=l;lashes+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(nx*8).toFixed(1)} ${(ny*8).toFixed(1)}" stroke="${lash}" stroke-width="2.6" stroke-linecap="round"/>`;}}
    const ic=cx+1;
    const inner=`<clipPath id="${p}e${side}"><path d="${sh_}"/></clipPath><path d="${sh_}" fill="url(#${p}white)"/>
<g clip-path="url(#${p}e${side})"><g class="iris"><circle cx="${ic}" cy="214" r="${ir}" fill="url(#${p}iris)"/><circle cx="${ic}" cy="214" r="${ir}" fill="none" stroke="${mix(ec,-.6)}" stroke-width="1.6" opacity=".6"/><circle cx="${ic}" cy="214" r="${(ir*.45).toFixed(1)}" fill="#0A0605"/>
<circle cx="${(ic+ir*.38).toFixed(1)}" cy="${(214-ir*.45).toFixed(1)}" r="${(ir*.32).toFixed(1)}" fill="#fff"/><circle cx="${(ic-ir*.36).toFixed(1)}" cy="${(214+ir*.38).toFixed(1)}" r="${(ir*.14).toFixed(1)}" fill="#fff" opacity=".85"/></g>
<path d="M${cx-eW-4} 213C${cx-eW+6} ${Ly} ${cx+eW-6} ${Ly} ${cx+eW+4} 212L${cx+eW+4} 180L${cx-eW-4} 180Z" fill="${lidC}"/>
${sq?`<path d="M${cx-eW-4} 246L${cx-eW-4} ${Sy+4}C${cx-eW/2} ${Sy-6} ${cx+eW/2} ${Sy-6} ${cx+eW+4} ${Sy+4}L${cx+eW+4} 246Z" fill="${lidC}"/>`:''}
<path d="M${cx-eW-2} 214C${cx-eW+6} ${Ly+2} ${cx+eW-6} ${Ly+2} ${cx+eW+2} 213" stroke="#000" stroke-opacity=".12" stroke-width="7" fill="none"/></g>
<path d="M${P[0][0]} ${P[0][1]}C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}" stroke="${lash}" stroke-width="4.4" fill="none" stroke-linecap="round"/>${lashes}
${sq?`<path d="M${cx-eW+3} ${Sy+2}C${cx-eW/2} ${Sy-5} ${cx+eW/2} ${Sy-5} ${cx+eW-3} ${Sy+2}" stroke="${dk}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/><path d="M${cx-eW/1.6} ${Sy+9}C${cx-6} ${Sy+12} ${cx+6} ${Sy+12} ${cx+eW/1.6} ${Sy+9}" stroke="${dk}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".3"/>`
  :`<path d="M${cx-20} ${212+18*k}C${cx-8} ${217+18*k} ${cx+8} ${217+18*k} ${cx+20} ${212+18*k}" stroke="${dk}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".4"/>`}`;
    return M.big?`<g transform="translate(${cx} 212) scale(1.12) translate(${-cx} -212)">${inner}</g>`:inner;};
  const browP=(t,right)=>{const [dy,arch,inDy]=t,X=x=>right?400-x:x;
    return `<path d="M${X(120)} ${182+dy}Q${X(148)} ${164+dy-arch} ${X(178)} ${176+dy+inDy}" stroke="${brow}" stroke-width="9.5" fill="none" stroke-linecap="round"/>`;};
  const brows=browP(M.brow[0],0)+browP(M.brow[1],1);

  /* ---- nose ---- */
  const nose=s.nose==='broad'?`<path d="M206 222C208 236 210 246 212 252" stroke="${sh}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>
<ellipse cx="200" cy="264" rx="26" ry="14" fill="url(#${p}nose)"/><ellipse cx="197" cy="255" rx="7" ry="4" fill="#fff" opacity=".4"/>
<path d="M183 256C174 260 174 272 186 275M217 256C226 260 226 272 214 275" stroke="${dk}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
<ellipse cx="191" cy="271" rx="4.6" ry="2.6" fill="${mix(sk,-.55)}" opacity=".75"/><ellipse cx="209" cy="271" rx="4.6" ry="2.6" fill="${mix(sk,-.55)}" opacity=".75"/>`
  :`<path d="M206 222C208 236 210 246 212 254" stroke="${sh}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>
<ellipse cx="200" cy="263" rx="17" ry="11" fill="url(#${p}nose)"/><ellipse cx="196" cy="256" rx="6" ry="3.4" fill="#fff" opacity=".42"/>
<path d="M189 267q4 3.4 8 1.2M211 267q-4 3.4 -8 1.2" stroke="${dk}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>`;

  /* ---- mouth ---- */
  const dark='#3D1416', teeth='#FFFFFF', tongue='#E57C88';
  const openM=(d,ty,trx,try_,band)=>`<clipPath id="${p}m"><path d="${d}"/></clipPath><path d="${d}" fill="${dark}"/>
<g clip-path="url(#${p}m)"><path d="M150 280H250V${band}Q200 ${band+7} 150 ${band}Z" fill="${teeth}"/><ellipse cx="200" cy="${ty}" rx="${trx}" ry="${try_}" fill="${tongue}"/></g>
<path d="${d}" fill="none" stroke="${lip}" stroke-width="${lipW}"/>`;
  const MOUTH={
    grin:openM('M156 290Q200 300 244 290C238 314 222 323 200 323C178 323 162 314 156 290Z',344,10,4,308)+
      `<path d="M178 297v9M192 298v10M208 298v10M222 297v9" stroke="#000" stroke-opacity=".07" stroke-width="1.4"/><path d="M188 327Q200 331 212 327" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M150 284q-7 4 -5 13M250 284q7 4 5 13" stroke="${dk}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".5"/>`,
    smile:openM('M172 292Q200 298 228 292C228 312 216 322 200 322C184 322 172 312 172 292Z',322,15,8,300)+
      `<path d="M190 325Q200 328 210 325" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M168 288q-4 3 -3 8M232 288q4 3 3 8" stroke="${dk}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>`,
    laugh:openM('M162 288Q200 296 238 288C238 320 222 336 200 336C178 336 162 320 162 288Z',334,19,11,300)+
      `<path d="M158 284q-5 4 -4 10M242 284q5 4 4 10" stroke="${dk}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>`,
    wow:`<ellipse cx="200" cy="306" rx="13" ry="16" fill="${dark}"/><ellipse cx="200" cy="316" rx="8" ry="5" fill="${tongue}"/><ellipse cx="200" cy="306" rx="13" ry="16" fill="none" stroke="${lip}" stroke-width="4"/>`,
    smirk:`<path d="M186 307Q200 313 214 305" stroke="${lip}" stroke-width="${lipW+2}" fill="none" stroke-linecap="round" opacity=".75"/><path d="M178 301Q202 306 226 292" stroke="${dark}" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M230 287q4 3 3 8" stroke="${dk}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".45"/>`,
    chill:`<path d="M190 307Q200 311 210 307" stroke="${lip}" stroke-width="${lipW+2}" fill="none" stroke-linecap="round" opacity=".75"/><path d="M182 299Q200 307 218 299" stroke="${dark}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`
  };

  /* ---- facial hair ---- */
  const must='M166 290C174 276 190 272 200 280C210 272 226 276 234 290C224 285 212 284 200 287C188 284 176 285 166 290Z';
  const full='M84 222C86 292 132 344 200 352C268 344 314 292 316 222L304 224C300 268 280 298 250 304C234 296 166 296 150 304C120 298 100 268 96 224Z';
  const chin='M178 320C186 330 214 330 222 320C228 338 216 354 200 356C184 354 172 338 178 320Z';
  const hairy=d=>`<path d="${d}" fill="url(#${p}hair)"/><path d="${d}" fill="url(#${p}curl)"/>`;
  let fhB='',fhT='';
  if(s.beard==='goatee'){fhB=`<path d="M168 292C162 306 166 318 176 326M232 292C238 306 234 318 224 326" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`+hairy(chin);fhT=`<g transform="translate(0 -4)">${hairy(must)}</g>`;}
  if(s.beard==='full'){fhB=hairy(full);fhT=`<g transform="translate(0 -4)">${hairy(must)}</g>`;}
  if(s.beard==='stubble'){fhB=`<g clip-path="url(#${p}hc)"><path d="${full}" fill="${hc}" opacity=".24"/></g>`;fhT=`<g opacity=".4" transform="translate(0 -4)"><path d="${must}" fill="${hc}"/></g>`;}
  if(s.beard==='light'){const cy=s.face==='round'?334:328;fhB=`<path d="M188 ${cy}C192 ${cy+5} 208 ${cy+5} 212 ${cy}C214 ${cy+9} 208 ${cy+15} 200 ${cy+15}C192 ${cy+15} 186 ${cy+9} 188 ${cy}Z" fill="${hc}" opacity=".75"/><path d="M188 ${cy}C192 ${cy+5} 208 ${cy+5} 212 ${cy}C214 ${cy+9} 208 ${cy+15} 200 ${cy+15}C192 ${cy+15} 186 ${cy+9} 188 ${cy}Z" fill="url(#${p}coil)"/>`;
    fhT=`<path d="M170 289C180 281 192 280 200 284C208 280 220 281 230 289C220 287 210 287 200 289C190 287 180 287 170 289Z" fill="${hc}" opacity=".7" transform="translate(0 -3)"/>`;}
  if(s.beard==='mustache'){fhT=`<g transform="translate(0 -4)">${hairy(must)}</g>`;}

  /* ---- eyewear ---- */
  let ew='',showEyes=true;
  // slim professional frames: thin dark rims, narrow rectangular lenses, a fine bridge
  if(s.eyewear==='slim'){ew=`<path d="M114 204L84 201M286 204L316 201" stroke="#17171A" stroke-width="3" stroke-linecap="round"/>
<rect x="114" y="191" width="74" height="44" rx="13" fill="#fff" fill-opacity=".08" stroke="#17171A" stroke-width="3.4"/><rect x="212" y="191" width="74" height="44" rx="13" fill="#fff" fill-opacity=".08" stroke="#17171A" stroke-width="3.4"/>
<path d="M188 205Q200 198 212 205" stroke="#17171A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M124 201l12-4M222 201l12-4" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>`;}
  if(s.eyewear==='round'){ew=`<path d="M118 208L84 202M282 208L316 202" stroke="url(#${p}au)" stroke-width="3.6" stroke-linecap="round"/>
<circle cx="150" cy="212" r="32" fill="#fff" fill-opacity=".1" stroke="url(#${p}au)" stroke-width="4"/><circle cx="250" cy="212" r="32" fill="#fff" fill-opacity=".1" stroke="url(#${p}au)" stroke-width="4"/>
<path d="M182 208Q200 198 218 208" stroke="url(#${p}au)" stroke-width="3.6" fill="none"/><path d="M132 196q8-8 20-9M232 196q8-8 20-9" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>`;}
  if(s.eyewear==='square'){ew=`<path d="M112 206L84 202M288 206L316 202" stroke="#1D1D1F" stroke-width="5" stroke-linecap="round"/>
<rect x="110" y="184" width="80" height="58" rx="18" fill="#fff" fill-opacity=".1" stroke="#1D1D1F" stroke-width="5.5"/><rect x="210" y="184" width="80" height="58" rx="18" fill="#fff" fill-opacity=".1" stroke="#1D1D1F" stroke-width="5.5"/>
<path d="M190 206Q200 198 210 206" stroke="#1D1D1F" stroke-width="5" fill="none"/><path d="M122 196l12-5M222 196l12-5" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>`;}
  if(s.eyewear==='shades'){showEyes=false;const lens=cx=>`M${cx-38} 194Q${cx} 186 ${cx+38} 194Q${cx+40} 224 ${cx+22} 238Q${cx} 246 ${cx-22} 238Q${cx-40} 224 ${cx-38} 194Z`;
    ew=`<path d="M112 200L84 202M288 200L316 202" stroke="#121214" stroke-width="5" stroke-linecap="round"/><path d="${lens(150)}" fill="url(#${p}lens)" stroke="#111" stroke-width="3"/><path d="${lens(250)}" fill="url(#${p}lens)" stroke="#111" stroke-width="3"/>
<path d="M188 198Q200 192 212 198" stroke="#111" stroke-width="4" fill="none"/><path d="M124 200q14-6 30-5M224 200q14-6 30-5" stroke="#fff" stroke-opacity=".55" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;}
  if(s.eyewear==='wayfarer'){showEyes=false;const lens=cx=>`M${cx-42} 190H${cx+42}Q${cx+45} 191 ${cx+43} 202L${cx+36} 232Q${cx+32} 242 ${cx+20} 242H${cx-22}Q${cx-35} 242 ${cx-38} 230L${cx-44} 200Q${cx-45} 190 ${cx-42} 190Z`;
    ew=`<path d="M108 196L82 200M292 196L318 200" stroke="#0E0E10" stroke-width="6" stroke-linecap="round"/><path d="${lens(150)}" fill="url(#${p}lens)" stroke="#0E0E10" stroke-width="5"/><path d="${lens(250)}" fill="url(#${p}lens)" stroke="#0E0E10" stroke-width="5"/>
<path d="M106 191H194M206 191H294" stroke="#0E0E10" stroke-width="8" stroke-linecap="round"/><path d="M192 200Q200 194 208 200" stroke="#0E0E10" stroke-width="5" fill="none"/>
<path d="M118 204q16-5 34-4M218 204q16-5 34-4" stroke="#fff" stroke-opacity=".5" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="110" cy="194" r="2" fill="url(#${p}ag)"/><circle cx="290" cy="194" r="2" fill="url(#${p}ag)"/>`;}
  if(s.eyewear==='shield'){showEyes=false;ew=`<path d="M88 200L76 208M312 200L324 208" stroke="#121214" stroke-width="5" stroke-linecap="round"/>
<path d="M86 196C130 182 270 182 314 196L310 226C288 244 236 244 214 232Q200 226 186 232C164 244 112 244 90 226Z" fill="url(#${p}lens)" stroke="#000" stroke-width="1.4"/>
<path d="M106 198C150 190 250 190 294 198" stroke="#fff" stroke-opacity=".55" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M226 226C246 230 268 228 286 220" stroke="#fff" stroke-opacity=".18" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;}

  const eyes=`<g class="eyes">${eye(150,0)}${eye(250,1)}</g>`;
  return `<svg viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" overflow="visible">${defs}
${g(.2,back+hwBack)}${g(.1,torso)}${g(.3,ears+rings)}${g(.3,drape)}${g(.4,head)}
${g(.8,face)}${g(.85,fhB+MOUTH[M.mouth]+fhT)}${g(1.15,nose)}${g(1,(showEyes?eyes:'')+brows)}
${g(.5,front+hwFront)}${g(1.05,ew)}
</svg>`;
}
