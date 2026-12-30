/* Six more games: chick maze, farm jigsaw, memory match, apple catch, farm band and pizza kitchen. */
Object.assign(A,{
chick:E(100,186,46,7,'#0002')+L('M84 168v14m-9 4l9-6 9 6M116 168v14m-9 4l9-6 9 6','#ee8a1d',5)+E(100,118,58,56,'#ffdc55')+P('M46 112q-24 10-20 32q20 2 32-14z','#f3c02b')+P('M154 112q24 10 20 32q-20 2-32-14z','#f3c02b')+L('M100 62q-2-14-12-18M100 62q2-16 10-22M100 62q8-8 18-8','#f3c02b',6)+P('M86 112h28l-14 18z','#ee8a1d')+eyes(78,122,98,11),
pin:`<g transform="rotate(-24 100 100)">${R(6,90,188,20,10,'#a5662a')}${R(36,72,128,56,20,'#e0a463')}</g>`,
ladle:L('M150 26L104 110','#87979f',13)+P('M48 104h84q-4 54-42 54t-42-54z','#a9b8c0')+E(90,104,42,13,'#d9412f'),
grater:P('M66 34h68l16 138H50z','#b9c7cf')+L('M78 34q22-30 44 0','#87979f',9)+[0,1,2,3].flatMap(r=>[0,1,2,3].map(c=>E(74+c*17,64+r*28,5,3,'#5f7681'))).join(''),
mushroom:P('M78 104h44l8 62q-30 16-60 0z','#fff3dc')+P('M26 112q0-78 74-78t74 78q-74 22-148 0z','#c9573f')+[[66,76,13],[112,62,15],[142,92,10],[92,98,8]].map(p=>E(p[0],p[1],p[2],p[2]*.8,'#fff8ea')).join(''),
olive:E(100,176,46,7,'#0002')+E(100,108,56,66,'#4d6b2c')+E(100,62,15,10,'#d9412f')+E(76,92,9,20,'#8aa85a','transform="rotate(18 76 92)"'),
xylo:P('M18 60L182 82V128L18 150Z','#a5662a')+['#e4553f','#ffc72e','#5cab3a','#3d8fe0','#8a5cc4'].map((c,i)=>R(28+i*30,54+i*5,24,102-i*10,8,c)).join('')+L('M60 184L112 118','#c98a48',7)+E(114,114,11,11,'#fff3dc')});
const TOP={
tomato:s=>E(0,0,15*s,15*s,'#e2392a')+E(0,0,11*s,11*s,'#f2654f')+[0,120,240].map(a=>E(0,-6*s,2.600*s,4*s,'#ffd9a0',`transform="rotate(${a})"`)).join(''),
corn:s=>[[0,-6],[-7,4],[7,4]].map(p=>E(p[0]*s,p[1]*s,6.500*s,5.500*s,'#ffcf2e')).join(''),
mushroom:s=>P(`M${-13*s} ${2*s}q0 ${-15*s} ${13*s} ${-15*s}t${13*s} ${15*s}h${-8*s}v${10*s}h${-10*s}v${-10*s}z`,'#efe0c8')+L(`M${-8*s} ${-1*s}q${8*s} ${-7*s} ${16*s} 0`,'#a98f70',2*s),
olive:s=>`<circle r="${8*s}" fill="none" stroke="#3c4a2a" stroke-width="${7*s}"/>`,
basil:s=>P(`M0 ${15*s}q${-16*s} ${-12*s} 0 ${-30*s}q${16*s} ${18*s} 0 ${30*s}z`,'#4c9a34')+L(`M0 ${12*s}V${-9*s}`,'#2f6d20',1.500*s)};
const crust=(cheese=1,sauce=1)=>E(150,120,112,104,'#0002')+E(150,112,110,102,'#e2a552')+E(150,112,96,88,'#f6d592')+(sauce?E(150,112,92,84,'#d9412f'):'')+(cheese?E(150,112,87,79,'#ffdc73')+[[104,82,16],[190,92,18],[150,150,20],[118,140,12],[176,62,13]].map(p=>E(p[0],p[1],p[2],p[2]*.7,'#fff0b0')).join(''):'');
A.pizza=`<g transform="translate(-20 8) scale(.8)">${crust()}${[[110,84,'tomato'],[190,84,'tomato'],[150,150,'tomato'],[150,70,'basil'],[104,130,'olive'],[196,134,'mushroom'],[150,112,'corn']].map(p=>`<g transform="translate(${p[0]} ${p[1]})">${TOP[p[2]](1.100)}</g>`).join('')}</g>`;
Object.assign(F,{chick:'A chick breaks out of its egg using a tiny bump on its beak.',mushroom:'A mushroom is not a plant. It is a fungus!',apple:'Apples float in water because they are full of air.',pizza:'Pizza is a farm on a plate: wheat, tomatoes and milk.'});
stickers.push('chick','mushroom','apple','pizza');
Object.assign(GAMES,{maze:['Chick maze','Planning ahead and solving problems','meadow'],jigsaw:['Farm jigsaw','Shapes, space and patience','barn'],memory:['Memory match','Remembering, matching and first words','coop'],catch:['Apple catch','Quick hands, colours, odd and even numbers','meadow'],band:['Farm band','Listening, rhythm and memory','barn'],kitchen:['Pizza kitchen','Following a recipe, counting and fractions','shop']});
const NEWEST=['maze','jigsaw','memory','catch','band','kitchen'];
Object.assign(LEN,{maze:3,jigsaw:3,memory:3,catch:4,band:4,kitchen:5});
HANDSON.push(...NEWEST);
Object.assign(ENDS,{maze:['Safe at home!',()=>'Every chick is back with its mother.','More mazes'],jigsaw:['Puzzle star!',()=>'You put all the pieces in the right place.','More puzzles'],memory:['Super memory!',()=>'You found every pair.'],catch:['Great catching!',()=>'The baskets are full.'],band:['Take a bow!',()=>'The farm band loved playing with you.'],kitchen:['Dinner is ready!',()=>'You cooked a pizza from start to finish.','Another pizza']});
/* true while this same step is still on the screen */
const still=()=>{const me=g,step=g.i,s=$('stage');return()=>g===me&&g.i===step&&$('stage')===s};
const helper=t=>{$('tray').className='tray';$('tray').onclick=null;$('tray').innerHTML=`<button class="go alt" id="help">${t}</button>`};

/* ---------- chick maze ---------- */
const mazeGame=()=>{
 const n=[4,6,8][S.lv]+(g.i===2?1:0),C=300/n,on=still(),open=[...Array(n*n)].map(()=>new Set()),nb=i=>[i%n?i-1:-1,i%n<n-1?i+1:-1,i-n,i+n<n*n?i+n:-1].filter(j=>j>=0);
 const seen_=new Set([0]),st_=[0];while(st_.length){const c=st_[st_.length-1],o=nb(c).filter(j=>!seen_.has(j));if(!o.length){st_.pop();continue}const d=o[rnd(o.length)];open[c].add(d);open[d].add(c);seen_.add(d);st_.push(d)}
 const path=(a,b)=>{const from={[a]:-1},Q=[a];while(Q.length){const c=Q.shift();if(c===b)break;for(const d of open[c])if(!(d in from)){from[d]=c;Q.push(d)}}const r=[];for(let c=b;c!==a;c=from[c])r.unshift(c);return r};
 const end=n*n-1,X=i=>(i%n+.5)*C,Y=i=>(Math.floor(i/n)+.5)*C,sol=path(0,end),want=Math.min(3+S.lv,sol.length-1),corn=new Set([...Array(want)].map((_,k)=>sol[Math.floor((k+1)*sol.length/(want+1))-0]).filter(c=>c!==end)),all=corn.size;
 let walls='M0 0H300V300H0Z';for(let i=0;i<n*n;i++){const x=i%n*C,y=Math.floor(i/n)*C;if(i%n<n-1&&!open[i].has(i+1))walls+=`M${x+C} ${y}v${C}`;if(i+n<n*n&&!open[i].has(i+n))walls+=`M${x} ${y+C}h${C}`}
 const w=Math.max(7,C*.2);q('Help the chick get home to Mum!','Help the chick get home to its mum! Drag it along the path, and eat the corn on the way.');
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="-14 -14 328 328" role="img" aria-label="Maze"><rect x="-6" y="-6" width="312" height="312" rx="14" fill="#ecd09c"/><path id="trail" fill="none" stroke="#fff3c4" stroke-width="${C*.42}" stroke-linecap="round" stroke-linejoin="round"/>${[['#2f6d20',w+4,2.500],['#4f9a2c',w,0],['#86c94a',w*.38,-1.500]].map(([c,k,dy])=>`<path d="${walls}" transform="translate(0 ${dy})" fill="none" stroke="${c}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${[...corn].map(c=>`<g id="k${c}" transform="translate(${X(c)} ${Y(c)})">${TOP.corn(C/52)}</g>`).join('')}<g id="mum" transform="translate(${X(end)-C*.42} ${Y(end)-C*.44}) scale(${C*.0043})"><g class="bob">${A.hen}</g></g><g id="me" style="transition:transform .11s linear">${`<g transform="translate(${-C*.36} ${-C*.38}) scale(${C*.0036})">${A.chick}</g>`}</g></svg>`;
 helper('Help me');const pad=$('pad'),puff=puffer(pad);let cur=0,down=false,over=false,ate=0,d=`M${X(0)} ${Y(0)}`;
 const put=()=>$('me').setAttribute('style',`transition:transform .11s linear;transform:translate(${X(cur)}px,${Y(cur)}px)`);put();
 const step=c=>{cur=c;d+=`L${X(c)} ${Y(c)}`;$('trail').setAttribute('d',d);put();buzz(420+rnd(80),.05);if(corn.delete(c)){$('k'+c).remove();ate++;pop();speak(String(ate))}
  if(c===end&&!over){over=true;$('tray').innerHTML='';cry('hen');wiggle($('mum'));puff(X(end),Y(end)-20,'Cheep!',1);setTimeout(()=>{if(on())right(ate===all?`Home at last, with ${ate} pieces of corn in its tummy!`:'Home at last! Mum is so happy.')},650)}};
 const go_=e=>{const p=svgPos(pad,e),cx=Math.floor(p[0]/C),cy=Math.floor(p[1]/C);if(cx<0||cy<0||cx>=n||cy>=n)return;const r=path(cur,cy*n+cx);if(r.length&&r.length<=3)for(const c of r){if(over)break;step(c)}};
 pad.onpointerdown=e=>{if(over)return;capture(pad,e);const p=svgPos(pad,e);down=Math.hypot(p[0]-X(cur),p[1]-Y(cur))<C*1.300;if(!down){wiggle($('me').firstElementChild);puff(X(cur),Y(cur)-12,'Start here!',1)}};
 pad.onpointermove=e=>{if(down&&!over)go_(e)};pad.onpointerup=pad.onpointercancel=()=>{down=false};
 $('help').onclick=()=>{for(const c of path(cur,end).slice(0,3))if(!over)step(c)}};

/* ---------- farm jigsaw ---------- */
const g_=(k,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${typeof k==='string'&&A[k]?A[k]:k}</g>`;
const land_=(top,mid)=>`<rect width="400" height="300" fill="${top}"/>${E(338,52,52,52,'#ffe9a0')}${g_(CLOUD(0,0,1.700),40,66,1)}${g_(CLOUD(0,0,1.300),200,50,1)}${P('M0 150Q90 96 200 134T400 116V300H0z','#9fd06a')}${P('M0 190Q130 150 260 178T400 166V300H0z',mid)}`;
const SCENES=[
['the barnyard',()=>land_('#8fd6f2','#7cbd4c')+g_(BARN,30,28,.95)+g_('cow',170,120,.86)+g_('hen',10,196,.5)+g_('sheep',306,176,.56)+g_('sun',292,8,.44)],
['the duck pond',()=>land_('#a5e0f5','#86c653')+E(200,244,170,52,'#4fb3e0')+E(190,236,140,36,'#7ccdf0')+g_('duck',90,130,.62)+g_('duck',206,150,.5)+g_('chick',318,176,.42)+tree(48,196,.95)+g_('rabbit',300,96,.5)+[[30,262],[372,268],[352,232]].map(p=>bloom(p[0],p[1],'#f9a9b4',10)).join('')],
['the tractor',()=>land_('#ffd9a0','#c28d5c')+[0,1,2,3].map(i=>L(`M0 ${222+i*24}Q200 ${204+i*24} 400 ${218+i*24}`,'#8a5230',7)).join('')+g_(HOUSE,6,26,.72)+g_('tractor',140,96,1)+g_('dog',22,176,.56)+g_('sunflower',330,112,.6)],
['the vegetable garden',()=>land_('#8fd6f2','#8a5230')+P('M0 200Q200 170 400 196V300H0z','#6e3d20')+['corn','sunflower','carrot','tomato'].map((k,i)=>g_(k,14+i*96,i<2?96:148,i<2?.7:.5)).join('')+g_('pig',250,72,.56)+g_('bee',150,40,.4)+g_('rabbit',120,176,.56)+g_('can',318,206,.42)],
['night on the farm',()=>`<rect width="400" height="300" fill="#24336e"/>`+[[40,30],[110,60],[180,26],[250,54],[330,92],[380,40],[70,100]].map(p=>E(p[0],p[1],2.500,2.500,'#ffe9a8')).join('')+E(316,52,30,30,'#ffe9a8')+P('M0 160Q110 110 220 146T400 130V300H0z','#35605a')+P('M0 206Q150 170 400 196V300H0z','#2a5040')+g_(HOUSE,190,68,.9)+g_('cat',26,144,.66)+g_('sheep',116,174,.56)+g_('chick',300,206,.4)]];
const jigsawGame=async()=>{
 const on=still(),sc=SCENES[fresh([...SCENES.keys()])],[cs,rs]=[[2,2],[3,2],[4,3]][S.lv];q(`Build ${sc[0]}!`,`Drag the pieces to build ${sc[0]}!`);helper('Help me');
 const wide=$('stage').clientWidth>$('stage').clientHeight*1.150,BX=wide?6:20,BY=wide?18:6,W=wide?320:300,H=W*.75,pw=W/cs,ph=H/rs,VW=wide?560:340,VH=wide?H+36:H+230,k=3;
 const art=sc[1]();/* drawn first, so its colours are in the list below */let im;try{im=await toImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="${W*k}" height="${H*k}"><defs>${new XMLSerializer().serializeToString($('gd')).replace(/^<defs[^>]*>|<\/defs>$/g,'')}</defs>${art}</svg>`)}catch(e){}
 if(!on())return;
 /* knobs: one random sign for each inside edge */
 const vert=[...Array(rs)].map(()=>[...Array(cs-1)].map(()=>rnd(2)?1:-1)),hor=[...Array(rs-1)].map(()=>[...Array(cs)].map(()=>rnd(2)?1:-1)),kn=Math.min(pw,ph)*.2,m=kn*1.400;
 const edge=(x,ax,ay,bx,by,s)=>{if(!s){x.lineTo(bx,by);return}const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=uy*s,ny=-ux*s,pt=(t,h)=>[ax+ux*t+nx*h,ay+uy*t+ny*h],c=l/2;x.lineTo(...pt(c-kn*.45,0));x.bezierCurveTo(...pt(c-kn*.2,kn*.35),...pt(c-kn*.95,kn*.5),...pt(c-kn*.62,kn*.95));x.bezierCurveTo(...pt(c-kn*.35,kn*1.350),...pt(c+kn*.35,kn*1.350),...pt(c+kn*.62,kn*.95));x.bezierCurveTo(...pt(c+kn*.95,kn*.5),...pt(c+kn*.2,kn*.35),...pt(c+kn*.45,0));x.lineTo(bx,by)};
 const ps=[];for(let r=0;r<rs;r++)for(let c=0;c<cs;c++){const cv=document.createElement('canvas');cv.width=(pw+m*2)*k;cv.height=(ph+m*2)*k;const x=cv.getContext('2d');x.scale(k,k);x.translate(m,m);x.beginPath();x.moveTo(0,0);
  edge(x,0,0,pw,0,r?-hor[r-1][c]:0);edge(x,pw,0,pw,ph,c<cs-1?vert[r][c]:0);edge(x,pw,ph,0,ph,r<rs-1?hor[r][c]:0);edge(x,0,ph,0,0,c?-vert[r][c-1]:0);x.closePath();x.save();x.clip();x.drawImage(im,-c*pw,-r*ph,W,H);x.restore();x.strokeStyle='#fff8ea';x.lineWidth=2.200;x.stroke();ps.push({hx:BX+c*pw,hy:BY+r*ph,src:cv.toDataURL()})}
 /* spread the loose pieces over the free space */
 const N_=cs*rs,ax=wide?W+20:4,ay=wide?6:H+16,aw=wide?VW-W-26:VW-8,ah=wide?VH-12:VH-H-22,gc=Math.max(1,Math.min(N_,Math.round(Math.sqrt(N_*aw/ah*ph/pw)))),gr=Math.ceil(N_/gc);
 mix([...Array(N_).keys()]).forEach((i,j)=>{ps[i].x=ax+(j%gc+.5)*aw/gc-pw/2;ps[i].y=ay+(Math.floor(j/gc)+.5)*ah/gr-ph/2});
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Jigsaw"><rect x="${BX-6}" y="${BY-6}" width="${W+12}" height="${H+12}" rx="10" fill="#6b3b1a"/><rect x="${BX}" y="${BY}" width="${W}" height="${H}" fill="#f3dfbd"/><image href="${(()=>{const c=document.createElement('canvas');c.width=W*2;c.height=H*2;c.getContext('2d').drawImage(im,0,0,W*2,H*2);return c.toDataURL('image/jpeg',.7)})()}" x="${BX}" y="${BY}" width="${W}" height="${H}" opacity="${[.38,.24,.12][S.lv]}"/>${ps.map((p,i)=>`<image class="pc" id="p${i}" href="${p.src}" width="${pw+m*2}" height="${ph+m*2}"/>`).join('')}</svg>`;
 const pad=$('pad'),puff=puffer(pad),put=i=>$('p'+i).setAttribute('transform',`translate(${ps[i].x-m} ${ps[i].y-m})`);ps.forEach((_,i)=>put(i));let held=-1,off=[0,0],left=N_;
 const snap=i=>{const p=ps[i];p.x=p.hx;p.y=p.hy;p.ok=true;put(i);$('pad').insertBefore($('p'+i),$('pad').querySelector('.pc'));pop();left--;puff(p.hx+pw/2,p.hy+ph/2,['Click!','Yes!','It fits!'][left%3],1);if(!left){$('tray').innerHTML='';setTimeout(()=>{if(on())right(`You built ${sc[0]}! ${['Beautiful.','Every piece fits.','What a picture!'][g.i%3]}`)},600)}};
 pad.onpointerdown=e=>{capture(pad,e);const p=svgPos(pad,e);held=-1;let best=1e9;ps.forEach((s,i)=>{if(s.ok)return;const dx=Math.abs(p[0]-s.x-pw/2),dy=Math.abs(p[1]-s.y-ph/2),d=Math.hypot(dx,dy);if(dx<pw*.62&&dy<ph*.62&&d<best){best=d;held=i}});if(held>=0){off=[p[0]-ps[held].x,p[1]-ps[held].y];pad.append($('p'+held));buzz(380)}};
 pad.onpointermove=e=>{if(held<0)return;const p=svgPos(pad,e);ps[held].x=p[0]-off[0];ps[held].y=p[1]-off[1];put(held)};
 pad.onpointerup=pad.onpointercancel=()=>{if(held<0)return;const i=held,p=ps[i];held=-1;if(Math.hypot(p.x-p.hx,p.y-p.hy)<Math.min(pw,ph)*.42)snap(i);else{p.x=Math.max(-pw*.2,Math.min(VW-pw*.8,p.x));p.y=Math.max(-ph*.2,Math.min(VH-ph*.8,p.y));put(i)}};
 $('help').onclick=()=>{const i=ps.findIndex(p=>!p.ok);if(i>=0)snap(i)}};

/* ---------- memory match ---------- */
const MEM=['cow','pig','sheep','hen','duck','horse','goat','dog','cat','rabbit','bee','chick','tractor','carrot','tomato','sunflower'];
const memoryGame=()=>{
 const on=still(),n=[[3,3,4],[4,5,6],[6,6,8]][S.lv][g.i],kind=S.lv===1?'goes':S.lv===2?'word':'same',use=kind==='goes'?mix(MADE).slice(0,n).map(m=>[m[0],m[1],m[2]]):mix(MEM).slice(0,n).map(k=>[k,k,'']);
 q(kind==='goes'?'Match each food to who makes it!':kind==='word'?'Match each picture to its word!':'Find two the same!',kind==='goes'?'Match each thing to the animal or plant it comes from!':undefined);helper('Peek!');
 const cards=mix(use.flatMap((u,i)=>[{i,k:u[0],w:false},{i,k:u[1],w:kind==='word'}])),c=cards.length,sw=$('stage').clientWidth-24,sh=$('stage').clientHeight-12;let cols=2,best=0;for(let k=2;k<=c;k++){if(c%k&&c>6)continue;const s=Math.min(sw/k,sh/Math.ceil(c/k));if(s>best){best=s;cols=k}}
 const size=Math.min(170,Math.floor(best)-10);$('stage').innerHTML=`<div class="mem" style="grid-template-columns:repeat(${cols},${size}px);--z:${size}px">${cards.map((d,i)=>`<button class="card" data-i="${i}" aria-label="Card ${i+1}"><span class="bk"><svg viewBox="0 0 100 100" aria-hidden="true">${g_('sunflower',14,10,.38)}${''}</svg></span><span class="ft">${d.w?`<b style="font-size:${Math.min(26,size*1.550/d.k.length)}px">${N(d.k)}</b>`:pic(d.k)}</span></button>`).join('')}</div>`;
 let up=[],lock=false,left=n;const el=[...$('stage').querySelectorAll('.card')];
 $('stage').onclick=e=>{const b=e.target.closest('.card');if(!b||lock)return;const i=+b.dataset.i;if(up.includes(i)||b.classList.contains('hit'))return;b.classList.add('up');b.setAttribute('aria-label',N(cards[i].k));up.push(i);pop();if(up.length<2){speak(N(cards[i].k==='bee'?'bee':cards[i].k));return}
  const [a,z]=up;if(cards[a].i===cards[z].i){up=[];left--;el[a].classList.add('hit');el[z].classList.add('hit');yay();if(VOICE[cards[z].k])cry(cards[z].k);else if(VOICE[cards[a].k])cry(cards[a].k);const f=use[cards[a].i][2];if(left)note(f||`A pair! ${N(cards[a].k)}!`);else{$('tray').innerHTML='';setTimeout(()=>{if(on())right(f?`${f} You found all the pairs!`:'You found all the pairs!')},700)}}
  else{lock=true;setTimeout(()=>{if(!on())return;el[a].classList.remove('up');el[z].classList.remove('up');el[a].setAttribute('aria-label',`Card ${a+1}`);el[z].setAttribute('aria-label',`Card ${z+1}`);up=[];lock=false},1000)}};
 $('help').onclick=()=>{if(lock||up.length)return;lock=true;el.forEach(x=>x.classList.add('up'));setTimeout(()=>{if(!on())return;el.forEach(x=>x.classList.contains('hit')||x.classList.remove('up'));lock=false},1400)}};

/* ---------- apple catch ---------- */
const APPLE=(c,t)=>E(0,3,21,20,c)+L('M0-14q0-9 6-13','#6e3d20',4)+P('M4-20q14-8 20 2q-12 8-20-2z','#4c9a34')+(t===undefined?E(-8,-4,4,7,'#ffffff88','transform="rotate(20)"'):`<text y="11" font-size="${String(t).length>1?19:23}" text-anchor="middle" font-family="Titan One" fill="#fff" stroke="#3b1e0e" stroke-width=".8">${t}</text>`);
const catchGame=()=>{
 const on=still(),lv=S.lv,need=[5,6,6][lv];let ok,make,ask_,no;
 if(lv===0){const c=['red','green','yellow'][g.i%3],h={red:'#e2392a',green:'#6fb52c',yellow:'#ffc72e'},o=Object.keys(h).filter(k=>k!==c);ask_=g.i?`Catch ${need} ${c} apples!`:`Catch ${need} apples!`;make=good=>{const k=good?c:o[rnd(2)];return g.i?{v:k,a:APPLE(h[k])}:{v:c,a:APPLE(h[['red','green','yellow'][rnd(3)]])}};ok=v=>v===c;no=v=>`That one is ${v}!`}
 else if(lv===1){const ks=mix(['carrot','tomato','corn','egg','apple']),t=ks[0];ask_=`Catch ${need} ${t==='corn'?'corn':t+(/o$/.test(t)?'es':'s')}. Miss the rest!`;make=good=>{const k=good?t:ks[1+rnd(4)];return{v:k,a:`<g transform="translate(-25 -25) scale(.25)">${A[k]}</g>`}};ok=v=>v===t;no=v=>`Oops, ${v}!`}
 else{const r=mix([['even numbers',v=>v%2===0],['odd numbers',v=>v%2===1],['numbers bigger than 10',v=>v>10],['numbers you say counting in 5s',v=>v%5===0]].filter(x=>!(g.used||[]).includes(x[0])))[0];(g.used=g.used||[]).push(r[0]);ask_=`Catch ${need} ${r[0]}!`;ok=r[1];make=good=>{let v;do v=1+rnd(20);while(ok(v)!==good);return{v,a:APPLE(['#e2392a','#d9532f','#c93a4a'][rnd(3)],v)}};no=v=>`Not ${v}!`}
 q(ask_);helper('Slower');const W=400,H=Math.max(230,Math.min(560,W*$('stage').clientHeight/$('stage').clientWidth));
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ask_}">${P(`M172 ${H-4}Q192 ${H*.6} 182 34H218Q208 ${H*.6} 228 ${H-4}z`,'#8a5230')}<g id="drops"></g><g pointer-events="none">${[[30,20,60,34],[100,6,70,38],[200,14,84,42],[300,6,70,38],[372,20,60,34]].map(p=>E(...p,'#4f9a2c')).join('')}${[[70,4,50,26],[160,-2,60,28],[250,0,60,28],[336,2,50,26]].map(p=>E(...p,'#72bd3f')).join('')}</g><g id="bk"></g></svg><div class="count" style="position:absolute;right:10px;top:0"><span class="big" id="cnt">0</span></div>`;
 const pad=$('pad'),puff=puffer(pad),drops=[];let x=W/2,n=0,over=false,wait=.5,last=0,slow=1,since=0;
 const put=()=>$('bk').innerHTML=`<g transform="translate(${x-46} ${H-70}) scale(.46)">${A.basket}</g>`;put();
 const move=v=>{x=Math.max(36,Math.min(W-36,v));put()};
 pad.onpointerdown=e=>{capture(pad,e);move(svgPos(pad,e)[0])};pad.onpointermove=e=>{if(e.pressure>0||e.pointerType!=='touch')move(svgPos(pad,e)[0])};
 $('help').onclick=()=>{slow=slow===1?.55:1;$('help').textContent=slow===1?'Slower':'Faster'};
 const frame=t=>{if(!on()||over)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;wait-=dt*slow;
  if(wait<=0){wait=[1.250,1.050,1.150][lv];const good=since>=2||Math.random()<.56;since=good?0:since+1;const m=make(good),e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=m.a;e.dataset.ok=ok(m.v)?1:0;$('drops').append(e);let nx;do nx=34+rnd(W-68);while(drops.length&&Math.abs(nx-drops[drops.length-1].x)<56);drops.push({x:nx,y:26,r:rnd(40)-20,v:m.v,e,s:0})}
  for(const d of [...drops]){d.s=Math.min([92,112,104][lv],d.s+dt*130);d.y+=d.s*dt*slow*(H/300);d.e.setAttribute('transform',`translate(${d.x} ${d.y})`);const hit=d.y>H-62&&d.y<H-22&&Math.abs(d.x-x)<44;
   if(hit||d.y>H+20){drops.splice(drops.indexOf(d),1);d.e.remove();if(hit){if(ok(d.v)){n++;$('cnt').textContent=n;pop();speak(String(n));wiggle($('bk'));if(n>=need){over=true;$('drops').innerHTML='';$('tray').innerHTML='';setTimeout(()=>{if(on())right(`${need} in the basket! Brilliant catching.`)},600)}}else{g.clean=false;splat();puff(x,H-80,no(d.v),1)}}}}
  requestAnimationFrame(frame)};requestAnimationFrame(t=>{last=t;frame(t)})};

/* ---------- farm band ---------- */
const BAND=[['cow','#e4553f',293.660],['pig','#f5a81c',329.630],['sheep','#5cab3a',392],['duck','#3d8fe0',440],['cat','#8a5cc4',493.880]];
const bandGame=()=>{
 const on=still(),song=g.i===3,tune=song?[2,2,2,0,1,1,0,4,4,3,3,2]:[...Array([[2,3,3],[3,4,5],[4,5,6]][S.lv][g.i])].reduce(a=>[...a,(()=>{let k;do k=rnd(5);while(a.length&&k===a[a.length-1]);return k})()],[]);
 q(song?'Follow the lights to play Old MacDonald!':'Listen, then play it back!',song?'Now follow the lights, to play Old MacDonald!':'Listen to the band. Then play the same tune!');
 $('stage').innerHTML=`<div class="bandrow">${BAND.map((b,i)=>`<button class="bell" data-b="${i}" aria-label="${N(b[0])}" style="--b:${b[1]};--h:${100-i*7}%">${pic(b[0])}<i></i></button>`).join('')}</div><div class="notes" id="notes" aria-hidden="true">${tune.map(k=>`<i style="--b:${BAND[k][1]}"></i>`).join('')}</div>`;
 helper(song?'Play it for me':'Hear it again');const el=[...$('stage').querySelectorAll('.bell')],dots=[...$('notes').children];let at_=0,busy=true,over=false,tries=0;
 const ring=(i,d=.55)=>{const f=BAND[i][2];tone([[f,d]],'triangle',.3);tone([[f*2,d*.7]],'sine',.1);el[i].classList.remove('hitb');void el[i].offsetWidth;el[i].classList.add('hitb')};
 const guide=()=>{el.forEach((b,i)=>b.classList.toggle('glow',song&&!busy&&!over&&i===tune[at_]))};
 const play=()=>{if(over)return;busy=true;at_=0;dots.forEach(d=>d.classList.remove('on'));guide();const gap=song?430:620;tune.forEach((k,j)=>setTimeout(()=>{if(on()&&busy)ring(k,.45)},j*gap+150));setTimeout(()=>{if(!on())return;busy=false;guide();if(!song)note('Your turn!')},tune.length*gap+250)};
 const begin=()=>{if(!on())return;if(song){busy=false;guide()}else play()};setTimeout(begin,S.snd?2700:700);
 $('stage').onclick=e=>{const b=e.target.closest('.bell');if(!b||over)return;const i=+b.dataset.b;if(busy){if(song)ring(i);return}hush();ring(i);
  if(i===tune[at_]){dots[at_].classList.add('on');at_++;guide();if(at_===tune.length){over=true;guide();$('tray').innerHTML='';setTimeout(()=>{if(on())right(song?'E, I, E, I, O! You played a whole song.':'Perfect! That is just how the band played it.')},700)}}
  else if(!song){g.clean=false;tries++;busy=true;setTimeout(()=>{if(on()){note('Nearly! Listen again.');setTimeout(()=>on()&&play(),1500)}},450)}};
 $('help').onclick=()=>{hush();if(!over)play()}};

/* ---------- pizza kitchen ---------- */
const pizzaAt=[...Array(24)].map((_,i)=>{const a=i*2.400,r=Math.sqrt((i+.5)/24);return[150+Math.cos(a)*r*76,112+Math.sin(a)*r*68]});
const toppings=(l,s=.95)=>l.map((k,i)=>`<g class="tp" data-j="${i}" transform="translate(${pizzaAt[i][0]} ${pizzaAt[i][1]})">${TOP[k](s)}</g>`).join('');
const board=E(150,132,142,112,'#0002')+E(150,122,140,114,'#c98a48')+E(150,118,134,108,'#e0a463');
const wedge=(cuts,gone=0)=>{const t=2*Math.PI,pt=(a,r)=>[100+Math.sin(a)*r,100-Math.cos(a)*r],out=[];for(let i=0;i<cuts.length;i++){if(i<gone)continue;const a=cuts[i]*t,b=(cuts[i+1]??1)*t,m=(a+b)/2,o=pt(m,4),big=b-a>Math.PI?1:0,seg=(r,c)=>{const p=pt(a,r),z=pt(b,r);return cuts.length===1?E(100,100,r,r,c):P(`M100 100L${p}A${r} ${r} 0 ${big} 1 ${z}Z`,c)};out.push(`<g transform="translate(${o[0]-100} ${o[1]-100})">${seg(84,'#e2a552')}${seg(74,'#ffdc73')}${[.3,.7].map(f=>{const p=pt(a+(b-a)*f,50);return E(p[0],p[1],9,9,'#e2392a')}).join('')}</g>`)}return`<svg viewBox="0 0 200 200" aria-hidden="true">${E(100,104,92,90,'#c98a48')}${out.join('')}</svg>`};
const eq=n=>[...Array(n)].map((_,i)=>i/n);
const kitchenGame=[
()=>{q('Roll the dough flat!');hands({vb:'0 -6 300 250',art:board+E(150,112,104,94,'#f3d9a4'),t:[[106,78],[150,66],[196,80],[92,116],[150,112],[208,118],[112,152],[156,160],[194,148]].map(p=>({x:p[0],y:p[1]})),look:p=>`<g opacity="${1-p.p*.96}">${E(p.x,p.y+3,27+p.p*8,24-p.p*8,'#d9b06a')}${E(p.x,p.y-4+p.p*5,25+p.p*9,21-p.p*4,'#fbe8c0')}</g>`,tool:'pin',r:30,need:70,dry:1,joy:['Squish!','Flat as a pancake!'],done:()=>right('Smooth and round. Dough is made from flour, and flour comes from wheat.')})},
()=>{q('Spread the tomato sauce!');hands({vb:'0 -6 300 250',art:board+crust(0,0),t:pizzaAt.filter((_,i)=>i%2===0||i>16).map(p=>({x:p[0],y:p[1]})),look:p=>p.p?E(p.x,p.y,30*Math.sqrt(p.p),27*Math.sqrt(p.p),'#d9412f'):`<circle cx="${p.x}" cy="${p.y}" r="4" fill="#d9412f66"/>`,tool:'ladle',r:27,need:45,dry:1,joy:['Splodge!','Yummy!'],done:()=>right('Saucy! Tomatoes grow on the vine until they are red and juicy.')})},
()=>{q('Sprinkle on the cheese!');hands({vb:'0 -6 300 250',art:board+crust(0),t:pizzaAt.filter((_,i)=>i%2===1||i>16).map((p,i)=>({x:p[0],y:p[1],i})),look:p=>[0,1,2,3,4,5,6].map(j=>j/7<p.p?R(p.x-22+(j*17)%40,p.y-16+(j*11+p.i*7)%32,17,5,2.500,j%2?'#ffdc73':'#fff0b0').replace('/>',` transform="rotate(${(j*47+p.i*31)%180} ${p.x} ${p.y})"/>`):'').join(''),tool:'grater',r:27,need:45,dry:1,joy:['Snow!','Cheesy!'],done:()=>right('So cheesy! Remember, cheese is made from milk.')})},
()=>{const ks=mix(Object.keys(TOP)),want=S.lv===0?[[ks[0],2+rnd(4)]]:S.lv===1?[[ks[0],2+rnd(4)],[ks[1],2+rnd(3)]]:[[ks[0],3+rnd(4)],[ks[1],2+rnd(4)],[ks[2],3+rnd(4)]],pl=(k,n)=>`${n} ${k==='corn'||k==='basil'?k:n===1?k:k+(k==='tomato'?'es':'s')}`,say=want.map(w=>pl(...w)).join(', ').replace(/, ([^,]*)$/,' and $1'),show=S.lv?ks.slice(0,S.lv+2):ks.slice(0,2);g.top=[];const on=still();
 q(`Order: ${say}, please!`,`A customer wants ${say}, please!`);
 const draw=()=>{$('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 -6 300 250" role="img" aria-label="Pizza">${board}${crust()}${toppings(g.top)}</svg><div class="order" aria-hidden="true">${want.map(([k,n])=>`<span><b>${n}</b><svg viewBox="-20 -20 40 40">${TOP[k](1.100)}</svg></span>`).join('')}</div>`};draw();
 $('tray').innerHTML=mix(show).map(k=>`<button class="opt top" data-k="${k}"><svg viewBox="-20 -20 40 40" aria-hidden="true">${TOP[k](1.100)}</svg><span>${N(k)}</span></button>`).join('')+'<button class="go" id="bake">Bake it!</button>';
 $('tray').onclick=e=>{const b=e.target.closest('button');if(!b||g.done)return;if(b.dataset.k){if(g.top.length>=pizzaAt.length){note('The pizza is full! Tap a topping to take it off.');return}g.top.push(b.dataset.k);draw();pop();speak(String(g.top.filter(k=>k===b.dataset.k).length));return}
  const c=k=>g.top.filter(t=>t===k).length,bad=want.find(([k,n])=>c(k)!==n),ex=g.top.find(k=>!want.some(w=>w[0]===k));if(ex){wrong(null,`The customer did not ask for ${ex}. Tap it to take it off.`);return}if(bad){wrong(null,c(bad[0])<bad[1]?`We need more ${bad[0]}. The order says ${bad[1]}.`:`Too much ${bad[0]}! The order says ${bad[1]}. Tap one to take it off.`);return}
  $('tray').innerHTML='';$('pad').classList.add('bake');tone([[180,.5,240],[240,.5,330]],'sine',.12);setTimeout(()=>{if(on()){tone([[1320,.5]],'sine',.2);right(`Ding! ${N(say)}, just right.`)}},1300)};
 $('stage').onclick=e=>{const t=e.target.closest('.tp');if(t&&!g.done&&$('bake')){g.top.splice(+t.dataset.j,1);draw();splat()}}},
()=>{const lv=S.lv,A_=lv===0?[['half','two equal slices',wedge(eq(2)),[wedge([0,.22]),wedge(eq(4)),wedge([0,.7])]]]:lv===1?[['quarters','four equal slices',wedge(eq(4)),[wedge([0,.1,.5,.7]),wedge(eq(3)),wedge(eq(6)),wedge(eq(2))]],['thirds','three equal slices',wedge(eq(3)),[wedge([0,.15,.6]),wedge(eq(4)),wedge(eq(2)),wedge(eq(6))]]]:[['3/4','three quarters',wedge(eq(4),1),[wedge(eq(4),2),wedge(eq(3),1),wedge(eq(4),3),wedge(eq(8),4)]],['1/4','one quarter',wedge(eq(4),3),[wedge(eq(4),1),wedge(eq(3),2),wedge(eq(2),1)]],['2/3','two thirds',wedge(eq(3),1),[wedge(eq(3),2),wedge(eq(4),1),wedge(eq(2),1)]]],a=A_[rnd(A_.length)];
 q(lv===2?`Which pizza has ${a[0]} left?`:`Which pizza is cut in${lv?'to':''} ${a[0]}?`,lv===2?`Which pizza has ${a[1]} left?`:undefined);const w=[a[2],...mix(a[3]).slice(0,lv+1)];$('stage').innerHTML=`<svg class="pad" style="pointer-events:none" viewBox="0 -6 300 250">${board}${crust()}${toppings(g.top||['tomato','basil','corn','olive','tomato'])}</svg>`;
 choices(mix([...w.keys()]),0,i=>w[i],lv===2?'Count all the slices it was cut into first.':'Every slice must be the same size.',lv===2?`Yes, ${a[1]} left. Dinner time!`:`Yes! ${N(a[0]==='half'?'half':a[0])} means ${a[1]}. Dinner time!`)}];
Object.assign(PLAY,{maze(){mazeGame()},jigsaw(){jigsawGame()},memory(){memoryGame()},catch(){catchGame()},band(){bandGame()},kitchen(){kitchenGame[g.i]()}});

/* ---------- places on the map ---------- */
const MORE={
maze:()=>P('M10 142L38 54H162L190 142Z','#ecd09c')+[['#2f6d20',13],['#5cab3a',8]].map(([c,w],i)=>P('M12 140L38 56H160L188 140H122M62 56L56 98H102L104 120M136 56L140 98H124M28 118H74L70 140','none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${-i*3})"`)).join('')+at('chick',74,54,.34,'bob')+at('hen',132,84,.34),
jigsaw:()=>E(100,146,90,12,'#0002')+[['#4fb3e0',38,34,-6],['#ffc72e',102,28,7],['#e4553f',42,86,5],['#5cab3a',104,84,-4]].map(([c,x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r} 28 28)">${P('M0 0h20q-6-15 8-15t8 15h20v20q15-6 15 8t-15 8v20h-56v-20q-14 6-14-8t14-8z',c,'stroke="#fff8ea" stroke-width="3"')}</g>`).join('')+at('pig',58,46,.4,'bob'),
memory:()=>E(100,146,88,12,'#0002')+[['#2f8f86',18,40,-10,'?'],['#fff8ea',72,26,0,'duck'],['#fff8ea',122,40,10,'duck']].map(([c,x,y,r,k])=>`<g transform="rotate(${r} ${x+30} ${y+45})">${R(x,y,60,94,9,'#6b3b1a')}${R(x+4,y+4,52,86,7,c)}${k==='?'?`<text x="${x+30}" y="${y+63}" font-size="48" text-anchor="middle" font-family="Titan One" fill="#fff8ea">?</text>`:at(k,x+7,y+26,.23)}</g>`).join(''),
catch:()=>ground()+P('M88 140q8-40 2-72h20q-6 32 2 72z','#8a5230')+E(66,54,42,34,'#4f9a2c')+E(134,54,42,34,'#4f9a2c')+E(100,34,52,34,'#72bd3f')+[[60,52],[96,34],[138,50],[112,62],[36,92],[164,98]].map(p=>g_(APPLE('#e2392a'),p[0],p[1],.5)).join('')+at('basket',124,96,.26,'bob')+at('basket',10,102,.24),
band:()=>ground()+R(12,118,176,24,5,'#a5662a')+R(8,112,184,12,4,'#c98a48')+at('cow',6,28,.46,'bob')+at('xylo',66,58,.36)+at('cat',116,30,.44)+[[62,20],[104,10],[176,22]].map(p=>L(`M${p[0]} ${p[1]+14}v-16l12-4v16`,'#3b1e0e',3.500)+E(p[0]-4,p[1]+14,5,4,'#3b1e0e')+E(p[0]+8,p[1]+10,5,4,'#3b1e0e')).join(''),
kitchen:()=>ground()+P('M34 142V84q0-58 66-58t66 58v58z','#c9573f')+[[46,96],[46,120],[140,96],[140,120],[58,62],[124,58],[90,36]].map(p=>R(p[0],p[1],17,9,2,'#a8402c')).join('')+P('M62 142V96q0-32 38-32t38 32v46z','#4a2118')+P('M72 140q4-26 14-32q4 12 10 14q2-20 10-26q6 22 14 26q6 6 6 18z','#ffb52e')+P('M88 140q4-16 12-22q8 8 12 22z','#ffe07a')+at('pizza',108,76,.42,'bob')};
