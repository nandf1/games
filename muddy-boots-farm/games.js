/* The twelve games. */
const SND={cow:'Moo!',pig:'Oink!',sheep:'Baa!',hen:'Cluck!',duck:'Quack!',horse:'Neigh!',bee:'Buzz!',dog:'Woof!',cat:'Miaow!'};
const MADE=[['milk','cow','Farmers milk cows every day.',['goat','sheep']],['egg','hen','Hens lay eggs in a cosy nest.',['duck']],['wool','sheep','Sheep wool is spun into yarn for warm jumpers.',['goat','rabbit']],['honey','bee','Bees make honey from flower nectar.',[]],['bread','wheat','Wheat is ground into flour, and flour becomes bread.',['corn','potato']],['ketchup','tomato','Tomatoes are cooked and squashed to make ketchup.',[]],['popcorn','corn','Dry corn seeds go pop when they get hot!',['wheat']],['chips','potato','Potatoes are sliced and cooked to make chips.',['corn']]];
/* same spots for mud, foam and drops, so the bath feels like one bath */
const spots=()=>{const c=10+S.lv*3;return [...Array(c)].map((_,i)=>{const a=i*2.4+g.seed,r=Math.sqrt((i+.6)/c);return{x:100+Math.cos(a)*r*54,y:108+Math.sin(a)*r*62}})};
const mudAt=(p,i)=>P([...Array(28)].map((_,j)=>{const a=j/28*6.283,z=14*(1+.17*Math.sin(a*3+i)+.09*Math.cos(a*5+i*2));return(j?'L':'M')+(p.x+Math.cos(a)*z).toFixed(1)+' '+(p.y+Math.sin(a)*z).toFixed(1)}).join('')+'z',['#6e3d20','#8a5230','#5a3018'][i%3],`stroke="${['#6e3d20','#8a5230','#5a3018'][i%3]}" stroke-width="5" stroke-linejoin="round" opacity="${1-p.p}"`);
const foamAt=(p,o)=>o>.02?`<g opacity="${o}">${[[0,0,11],[-10,5,8],[10,5,9],[2,-9,7]].map(b=>`<circle cx="${p.x+b[0]}" cy="${p.y+b[1]}" r="${b[2]}" fill="#fff" stroke="#bfe4f2" stroke-width="1.500"/>`).join('')}</g>`:'';
const dropAt=(p,o)=>o>.02?P(`M${p.x} ${p.y-12}q14 20 0 24q-14-4 0-24z`,'#4aa9d8',`opacity="${o}" stroke="#fff" stroke-width="1.500"`):'';
const HEE=['Hee hee!','That tickles!','Ooh!','Lovely!'];
const FULL='0 -14 200 210';
const JOBS=[
()=>{q(`Scrub the muddy ${g.pet}!`,`Scrub the muddy ${g.pet} with the soapy sponge!`);hands({vb:FULL,art:pet(g.pet,0),t:spots(),look:(p,i)=>mudAt(p,i)+foamAt(p,p.p),tool:'sponge',r:22,need:75,joy:HEE,done:()=>right('So bubbly! Soap lifts dirt and germs off skin.')})},
()=>{q('Rinse off the bubbles!');hands({vb:FULL,art:pet(g.pet,0),t:spots(),look:p=>foamAt(p,1-p.p)+dropAt(p,p.p),tool:'shower',r:24,need:45,joy:['Splash!','Brrr!','Wheee!'],done:()=>right('All rinsed. Remember to wash behind your ears too!')})},
()=>{q(`Dry the ${g.pet} with a towel!`);hands({vb:FULL,art:pet(g.pet,0),t:spots(),look:p=>dropAt(p,1-p.p),tool:'towel',r:26,need:50,dry:1,joy:['So warm!','Cosy!'],done:()=>right('Warm and dry! A towel soaks up water.')})},
()=>{const o=PET[g.pet];q('What messy hair! Comb it.');hands({vb:`${o.x-62} ${o.y-52} 124 124`,art:A[g.pet],t:HI.map(i=>({x:o.x+i*8,y:o.y-8,i})),look:p=>L(strand(o,p.i,p.p),o.h,6.500),tool:'comb',r:11,need:70,dry:1,joy:['So smooth!','Swish!'],done:()=>right('Beautiful! Comb gently, and start at the ends to undo knots.')})},
()=>{const o=PET[g.pet];q('Snack time! Drag the food to the mouth.');const at3=[[-46,54],[0,66],[46,54]];hands({vb:`${o.x-70} ${o.y-34} 140 156`,art:pet(g.pet,1)+E(o.x,o.m,13,10,'#7a2230')+E(o.x,o.m+5,8,4,'#f08a94'),t:at3.map(p=>({x:o.x+p[0],y:o.m+p[1]-22})),look:p=>p.p>=1?'':`<g transform="translate(${p.x-17} ${p.y-17}) scale(.17)">${A[o.eat]}</g>`,r:26,need:1,drag:{x:o.x,y:o.m},done:()=>right('Munch, munch! Uh-oh, now there is food on those teeth.')})},
()=>{const o=PET[g.pet];q('Brush the teeth! Chase the germs away.');const T=[...Array(10)].map((_,i)=>({x:62+(i%5)*44,y:i<5?82:142,i}));
 hands({vb:'0 -62 300 262',art:`<g transform="translate(${150-(o.e[0]+o.e[1])/2*3.4} ${-20-o.e[2]*3.4}) scale(3.4)">${pet(g.pet,1)}</g>`+R(20,48,260,132,62,o.l)+R(30,56,240,116,54,'#7a2230')+E(150,150,60,22,'#f08a94'),t:T,look:p=>{const x=p.x-19,y=p.y-24;return R(x,y,38,48,11,'#fff')+`<g opacity="${1-p.p}">${R(x,y,38,48,11,'#efd36a')}${p.i%2?`<g transform="translate(${p.x} ${p.y})">${E(0,0,12,11,'#5cab3a')}${L('M-13-6l-5-5M13-6l5-5M-13 6l-5 5M13 6l5 5','#5cab3a',4)}${E(-4,-2,3,4,'#fff')}${E(5,-2,3,4,'#fff')}${E(-4,-1,1.500,2,D)}${E(5,-1,1.500,2,D)}</g>`:E(p.x+4,p.y+6,8,6,'#b98a2e')}</g>`+(p.p>=1?P(`M${p.x-8} ${p.y-16}l3 6 6 3-6 3-3 6-3-6-6-3 6-3z`,'#8fd6f2'):foamAt(p,Math.min(.8,p.p)))},tool:'tbrush',r:25,need:110,joy:['Bye, germs!','Minty!'],done:()=>right('Sparkling! Brush your own teeth twice a day, for two minutes.')})},
()=>{const o=PET[g.pet],dog=['dog','cat','rabbit'].includes(g.pet),w=dog?'claws':'hooves';q(dog?'Snip the long claws!':'Trim the long hooves!',`Snip, snip! Tap each one to trim the ${w}.`);
 const X=[48,116,184,252];hands({vb:'0 0 300 220',art:dog?P('M70 0h160v60q60 10 58 62q-138 40-276 0q-2-52 58-62z',o.foot)+X.map(x=>E(x,112,33,32,mixc(o.foot,'#ffffff',.3))).join('')+X.map(x=>P(`M${x-11} 132h22v20h-22z`,'#4a3b34')).join(''):X.map(x=>R(x-21,-10,42,110,8,o.foot)+E(x,98,27,13,o.foot)+P(`M${x-25} 102h50l5 48h-60z`,o.hoof)+L(`M${x-14} 112l-3 28`,'#fff4',5)).join(''),
 t:X.map((x,i)=>({x,y:172,i})),look:p=>`<g class="nail${p.p>=1?' off':''}">${dog?P(`M${p.x-11} 151h22q2 18-12 34q-10-14-10-34z`,'#8d7766'):P(`M${p.x-30} 149h60q12 22 2 44l-14-8-12 12-12-10-16 8q-14-22-8-46z`,'#a58d79')}${L(`M${p.x-(dog?14:33)} 150h${dog?28:66}`,'#fff',3).replace('/>',' stroke-dasharray="1 8"/>')}</g>`,tool:'clip',r:34,need:1,tap:1,dry:1,count:1,wait:900,done:()=>right(dog?'Snip snip! Short nails hide less dirt. Ask a grown-up to cut yours.':'Neat feet! Hooves grow just like your nails. Ask a grown-up to cut yours.')})},
()=>{q(`Dress up the ${g.pet}!`,`All clean! Now dress up the ${g.pet}, then take a photo.`);const w=g.wear=g.wear||{};
 const draw=()=>{$('stage').innerHTML=`<svg class="pad bob" viewBox="0 -30 200 230" role="img" aria-label="Clean ${g.pet}">${pet(g.pet,1,w)}</svg>`};draw();
 const cr={head:o=>`${o.x-52} ${o.y-56} 104 80`,eyes:o=>`${o.x-40} ${o.e[2]-32} 80 64`,neck:o=>`${o.x-42} ${o.n-26} 84 72`},o=PET.cow;
 $('tray').innerHTML=Object.entries(WEAR).map(([k,v])=>`<button class="wear" data-w="${k}" aria-pressed="${w[v[0]]===k}" aria-label="${k}"><svg viewBox="${cr[v[0]](o)}">${v[1](o)}</svg></button>`).join('')+'<button class="go" id="snap">Take a photo!</button>';
 $('tray').onclick=e=>{const b=e.target.closest('.wear');if(g.done)return;if(b){const k=b.dataset.w,s=WEAR[k][0];w[s]=w[s]===k?'':k;pop();draw();$('tray').querySelectorAll('.wear').forEach(x=>x.setAttribute('aria-pressed',w[WEAR[x.dataset.w][0]]===x.dataset.w))}
  else if(e.target.closest('#snap')){$('play').classList.add('flash');$('tray').innerHTML='';right(`Click! ${PET[g.pet].joy} What a star!`)}}}];
const salon=()=>{
 if(!g.pet){g.i=0;q('Who needs a wash?','Who needs a wash? Pick a muddy friend!');$('play').querySelector('.dots').hidden=true;$('stage').hidden=true;
  g.seed=rnd(6);$('tray').classList.add('pets');$('tray').innerHTML=Object.keys(PET).map(k=>`<button class="opt" data-p="${k}"><svg viewBox="${FULL}">${pet(k,0)}${[0,1,2,3,4].map(i=>mudAt({x:62+(i*37+g.seed*9)%80,y:72+(i*29)%76,p:0},i)).join('')}</svg><span>${N(k)}</span></button>`).join('');
  $('tray').onclick=e=>{const b=e.target.closest('[data-p]');if(b){g.pet=b.dataset.p;pop();ask()}};return}
 JOBS[g.i]()};

/* ---------- milk the cow ---------- */
const pailAt=l=>`<clipPath id="pc"><path d="M206 262h112l-12 66H218z"/></clipPath><path d="M206 262h112l-12 66H218z" fill="#d6eef8cc"/><g clip-path="url(#pc)"><rect x="200" y="${328-l*58}" width="124" height="70" fill="#ffffff"/>${E(262,328-l*58,60,5,l?'#e3e9f4':'none')}</g>${L('M206 262h112l-12 66H218z','#5fa6c6',5)}${L('M206 262q56-40 112 0','#8aa4b0',4)}${[1,2,3].map(i=>L(`M${214+i*3} ${262+i*16}h14`,'#5fa6c6',3)).join('')}`;
const TEAT=[222,248,276,302];
const teat=(x,s)=>P(`M${x-8} 238q-2 ${12+s} 2 ${18+s}q6 6 12 0q4-${6} 2-${18+s}z`,'#ef8d8a');
const milkGame=[
()=>{q('A happy cow gives milk. Drag her some hay!');drop({vb:'0 0 420 340',art:`<g id="z_cow">${bigCow}</g>`,item:`<g transform="translate(-50 -50) scale(.5)">${A.hay}</g>`,at:[262,286],zones:[{k:'cow',x:96,y:158}],ans:'cow',r:60,yum:'Munch!',no:()=>'',yes:()=>{cry('cow');right('Cows eat grass and hay, and drink a bathtub of water every day!')}})},
()=>{const need=6+S.lv*2,by=S.lv===2?2:1;q('Pull down to squirt the milk!',by===2?'Pull down to squirt the milk. Each squirt is two cups!':'Pull down to squirt the milk. Let’s count!');let n=0,base=0,armed=false,moved=false,at=-1,over=false;const me=g,step=g.i;
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 0 420 340" role="img" aria-label="Milk the cow">${bigCow}<g id="pail">${pailAt(0)}</g><g id="jet"></g>${TEAT.map((x,i)=>`<g class="tt" data-i="${i}">${teat(x,0)}</g>`).join('')}</svg><div class="count" style="position:absolute;right:12px;top:0"><span class="big" id="cnt">0</span></div>`;
 $('tray').innerHTML='<button class="go alt" id="help">Help me</button>';$('tray').onclick=null;
 const pad=$('pad'),tt=[...pad.querySelectorAll('.tt')],puff=puffer(pad),set=(i,s)=>{tt[i].innerHTML=teat(TEAT[i],s)};
 const squirt=i=>{if(over)return;n++;set(i,14);$('jet').innerHTML=L(`M${TEAT[i]} 268V${326-n/need*50}`,'#ffffff',7);$('pail').innerHTML=pailAt(n/need);$('cnt').textContent=n*by;tone([[900,.12,300]],'sine',.12);speak(String(n*by));setTimeout(()=>{if($('pad')===pad){$('jet').innerHTML='';set(i,0)}},230);
  if(n%4===0){puff(0,0,'Moo!');cry('cow')}
  if(n>=need){over=true;$('tray').innerHTML='';setTimeout(()=>{if(g===me&&g.i===step&&$('pad')===pad)right(`${need*by} ${by===2?'cups':'squirts'}! The bucket is full. Good milking!`)},900)}};
 pad.onpointerdown=e=>{capture(pad,e);const c=svgPos(pad,e);at=TEAT.reduce((b,x,i)=>Math.abs(x-c[0])<Math.abs(TEAT[b]-c[0])?i:b,0);if(Math.abs(TEAT[at]-c[0])>34||c[1]<200||c[1]>330){at=-1;return}base=c[1];armed=true;moved=false;set(at,5)};
 pad.onpointermove=e=>{if(at<0||over)return;const y=svgPos(pad,e)[1];if(armed){if(y<base)base=y;set(at,Math.min(16,Math.max(0,y-base)));if(y>base+14){armed=false;moved=true;base=y;squirt(at)}}else{if(y>base)base=y;if(y<base-9){armed=true;base=y}}};
 pad.onpointerup=pad.onpointercancel=()=>{if(at>=0&&!moved&&!over)squirt(at);at=-1};
 $('help').onclick=()=>squirt(n%4)},
()=>{const all=[[0,'empty'],[.25,'a quarter full'],[.5,'half full'],[.75,'three quarters full'],[1,'full']],use=S.lv===0?[0,4]:S.lv===1?[0,2,4]:[1,2,3,4],a=use[rnd(use.length)];q(`Which bottle is ${all[a][1]}?`);
 $('stage').innerHTML=`<svg viewBox="0 0 420 340" class="pad" style="pointer-events:none">${bigCow}${pailAt(1)}</svg>`;choices(mix(use),a,k=>bottle(all[k][0]),'Look how high the milk goes.',`Yes, that one is ${all[a][1]}.`)},
()=>{const a=['cheese','icecream'][rnd(2)];q('Which one is made from milk?');$('stage').innerHTML=pic('milk','bob');choices(pick(['apple','carrot','bread','fish','corn','tomato'],a),a,k=>pic(k)+`<span>${k==='icecream'?'Ice cream':N(k)}</span>`,'Hmm, not that one. Which one is creamy?',a==='cheese'?'Cheese is made when milk turns thick and solid.':'Ice cream is milk and cream, mixed while it freezes.')}];

/* ---------- shear, dye and knit ---------- */
const COL={red:'#e4553f',yellow:'#ffc72e',blue:'#3d8fe0',green:'#5cab3a',orange:'#f5852a',purple:'#8a5cc4',pink:'#f48fa8'};
const MIXES=[['blue','yellow','green'],['red','yellow','orange'],['red','blue','purple']];
const pot=(k,x)=>`<g id="z_${k}">${E(x,214,58,9,'#0003')}${P(`M${x-54} 140h108l-12 68q-42 14-84 0z`,'#8aa4b0')}${E(x,140,54,17,'#5f7681')}${E(x,142,47,13,COL[k])}${E(x-12,139,16,4,'#ffffff88')}</g>`;
const shearGame=[
()=>{q('This wool is too hot for summer. Shave it off!');hands({vb:'14 10 172 182',art:sheepBody,top:sheepHead,t:FLEECE.map(p=>({x:p[0],y:p[1]})),look:p=>p.p>=1?'':`<g opacity="${1-p.p*.6}">${wool(p.x,p.y,24-p.p*8)}</g>`,tool:'shears',r:20,need:55,joy:['Baa! Tickly!','So light!','Brrr!'],done:()=>{cry('sheep');right('All done! Shearing does not hurt. It is just like a haircut.')}})},
()=>{if(S.lv===0){const ks=mix(['red','yellow','blue']).slice(0,2+rnd(2)),a=ks[rnd(ks.length)];g.col=a;q(`Dip the wool in the ${a} pot!`);const xs=ks.length===3?[70,210,350]:[120,300];
  drop({vb:'0 -90 420 320',art:ks.map((k,i)=>pot(k,xs[i])).join(''),item:`<g transform="translate(-46 -46) scale(.46)">${E(100,108,70,66,'#fff8ea')}${L('M44 82q50 6 110-14M36 108q60 10 130-18M42 136q60 6 122-28','#d8c8ac',5)}</g>`,at:[210,-30],zones:ks.map((k,i)=>({k,x:xs[i],y:140})),ans:a,r:75,yum:'Splosh!',yuck:'Oops!',no:z=>`That pot is ${z.k}. Find ${a}!`,yes:()=>right(`Splosh! Lovely ${a} wool.`)});return}
 const m=MIXES[rnd(3)];g.col=m[2];q(`Mix ${m[0]} and ${m[1]}. What colour do we get?`);$('stage').innerHTML=`<svg viewBox="0 100 420 130" class="pad" style="pointer-events:none">${pot(m[0],110)}<text x="210" y="190" font-size="60" text-anchor="middle" font-family="Titan One" fill="#fff" stroke="#6b3b1a" stroke-width="3">+</text>${pot(m[1],310)}</svg>`;
 choices(pick(Object.keys(COL),m[2],[m[0],m[1],'pink']),m[2],k=>yarn(COL[k])+`<span>${N(k)}</span>`,'Not quite. Imagine swirling them together.',`${N(m[0])} and ${m[1]} make ${m[2]}!`)},
()=>{q('Spin the wool into yarn! Rub each ball.');const c=COL[g.col||'red'];hands({vb:'0 0 300 200',art:'',t:[60,150,240].map((x,i)=>({x,y:i===1?70:120})),look:p=>`<g transform="translate(${p.x} ${p.y}) rotate(${p.p*360})">${p.p<1?wool(0,0,40-p.p*6)+`<g opacity="${p.p}">${E(0,0,34,34,c)}</g>`:E(0,0,36,36,c)+L('M-28-14q28 8 56-6M-34 4q34 10 68-8M-26 20q26 6 54-14M-14-32q-10 32 8 64',mixc(c,'#000000',.22),3.500)}</g>`,r:44,need:220,dry:1,joy:['Whirr!','Round and round!'],done:()=>right('Twisting makes fluffy wool into long, strong yarn.')})},
()=>{const cs=mix(Object.keys(COL).filter(k=>k!==g.col)),a=g.col||'red',b=cs[0],c=cs[1],pt=[[a,b],[a,b],S.lv===1?[a,b,c]:[a,a,b]][S.lv===0?0:S.lv===1?2:rnd(2)?2:1];const pat=S.lv===2?(rnd(2)?[a,a,b]:[a,b,b]):S.lv===1?[a,b,c]:pt;
 const seq=[...Array(6)].map((_,i)=>pat[i%pat.length]),ans=seq[5];g.knit=seq.map(k=>COL[k]);q('Knit the last stripe. What comes next?');
 const show=l=>$('stage').innerHTML=`<svg class="pad" style="pointer-events:none" viewBox="14 10 172 182">${sheepBody}${jumper(l)}${sheepHead}</svg>`;show([...g.knit.slice(0,5),'']);
 choices(mix([...new Set([...pat,...cs])]).filter((k,i,l)=>true).sort((x,y)=>(pat.includes(y)?1:0)-(pat.includes(x)?1:0)).slice(0,S.lv+2).sort(()=>Math.random()-.5),ans,k=>yarn(COL[k])+`<span>${N(k)}</span>`,'Say the stripes out loud, from the top.',`${N(ans)}! You finished the pattern.`,()=>show(g.knit))}];

/* ---------- feed: who eats what ---------- */
const EATS=[['carrot','rabbit','Rabbits love leaves most. Carrots are a sweet treat.',['cat','dog','duck','hen']],['bone','dog','Dogs chew big bones to play and to clean their teeth.',['cow','sheep','hen','rabbit']],['fish','cat','Cats are meat eaters, and many love fish.',['cow','sheep','rabbit','horse']],['hay','cow','Hay is dried grass. Cows chew it, swallow it, then chew it again!',['cat','dog','duck']],['grain','hen','Hens peck up grain with their beaks. They have no teeth!',['cat','dog']],['apple','pig','Pigs eat almost anything, even windfall apples.',['cat','duck','bee']]];
const mouth={cow:[94,96],pig:[94,98],sheep:[92,90],hen:[36,82],duck:[34,88],horse:[92,108],goat:[93,100],dog:[94,94],cat:[96,92],rabbit:[98,100],bee:[60,124]};
const feedGame=()=>{const f=EATS[fresh([...EATS.keys()])],ks=mix([f[1],...mix(f[3]).slice(0,S.lv===0?1:2)]),w=150;
 q(f[0]==='hay'||f[0]==='grain'?`Who eats ${f[0]}?`:`Who wants the ${f[0]}?`);const X=ks.length===2?[60,250]:[0,155,310];
 drop({vb:'0 20 460 260',art:ks.map((k,i)=>`<g transform="translate(${X[i]} 34)"><g id="z_${k}">${A[k].length?`<g transform="scale(.76)">${A[k]}</g>`:''}</g></g>`).join('')+E(230,262,90,14,'#0003')+E(230,252,84,18,'#c98a48')+E(230,247,70,12,'#e9b765'),item:`<g transform="translate(-42 -48) scale(.42)">${A[f[0]]}</g>`,at:[230,234],zones:ks.map((k,i)=>({k,x:X[i]+mouth[k][0]*.76,y:34+mouth[k][1]*.76})),ans:f[1],r:72,no:z=>`No thanks! That is not dinner for a ${z.k}. Try someone else.`,yes:()=>{cry(f[1]);right(f[2])}})};

/* ---------- tractor: tracing ---------- */
const TR=[[['the hills','M40 230Q90 40 150 200T260 190T360 90'],['the zigzag','M40 230L105 70L170 230L235 70L300 230L360 80'],['the big circle','M200 45C70 45 70 255 200 255C330 255 330 45 200 45'],['the snail','M210 150C210 120 250 120 250 155C250 215 150 215 150 145C150 60 320 50 325 160C325 230 280 262 220 264'],['the bumpy road','M40 180Q75 80 110 180T180 180T250 180T320 180T365 130']],
[['number 1','M150 95L212 42L212 262'],['number 2','M130 105C130 20 270 20 270 105C270 165 130 205 130 260L280 260'],['number 3','M135 72C180 8 282 46 256 110C246 138 215 146 188 146C302 146 290 268 200 266C162 264 142 246 128 222'],['number 5','M266 45L150 45L142 138C200 98 276 128 270 196C264 272 160 282 128 224'],['number 6','M256 48C150 66 124 160 134 206C150 282 266 276 266 202C266 128 160 128 136 192'],['number 7','M128 46L274 46L182 264'],['number 8','M264 88C246 24 136 28 136 90C136 152 270 150 270 208C270 280 130 280 130 208C130 150 264 152 264 88'],['number 9','M264 108C264 28 138 28 138 108C138 176 264 176 264 108L248 264'],['number 0','M200 40C108 40 108 262 200 262C292 262 292 40 200 40']],
[['letter c','M270 96C205 26 118 78 122 152C126 236 212 276 274 206'],['letter s','M264 80C222 16 128 48 144 106C160 152 268 144 264 208C256 280 158 278 128 220'],['letter e','M130 158L272 158C272 34 128 34 128 158C128 268 232 280 274 216'],['letter u','M130 56L130 182C134 284 268 284 268 182L268 56L268 262'],['letter w','M86 56L142 258L200 90L258 258L314 56'],['letter z','M128 52L274 52L128 256L278 256'],['letter m','M92 256L92 80C104 36 198 40 198 118L198 256L198 118C208 40 312 40 312 118L312 256'],['letter o','M200 44C100 44 100 260 200 260C300 260 300 44 200 44'],['letter v','M110 56L200 258L290 56']]];
const tractorGame=()=>{const T=TR[S.lv],t=T[fresh([...T.keys()])],me=g,step=g.i;q(`Drive along ${t[0]}!`);
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 0 400 300" role="img" aria-label="Track of ${t[0]}"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${t[1]}" stroke="#3b1e0e" stroke-width="46"/><path d="${t[1]}" stroke="#c28d5c" stroke-width="38"/><path d="${t[1]}" stroke="#fff3dc" stroke-width="5" stroke-dasharray="2 14"/><path id="trail" d="${t[1]}" stroke="#4b2611" stroke-width="30"/></g><g id="crops"></g><g id="flag"></g><g id="trac"></g></svg>`;
 $('tray').innerHTML='<button class="go alt" id="help">Help me</button>';$('tray').onclick=null;
 const pad=$('pad'),tr=$('trail'),len=tr.getTotalLength(),end=tr.getPointAtLength(len);let s=0,face=1,down=false,over=false,crops=0,k=0;const crop=['carrot','tomato','corn','sunflower'][rnd(4)];
 $('flag').innerHTML=`<g class="hint">${bloom(end.x,end.y,'#ffc72e',13)}</g>`;
 const draw=()=>{const p=tr.getPointAtLength(s),n=tr.getPointAtLength(Math.min(len,s+6));if(n.x-p.x>1)face=1;else if(n.x-p.x<-1)face=-1;tr.style.strokeDasharray=`${s} ${len+50}`;$('trac').innerHTML=`<g transform="translate(${p.x} ${p.y}) scale(${face*.37} .37) translate(-100 -150)">${A.tractor}</g>`;
  while(crops*34+17<s-26&&crops*34+17<len){const c=tr.getPointAtLength(crops*34+17);$('crops').insertAdjacentHTML('beforeend',`<g transform="translate(${c.x-15} ${c.y-22}) scale(.155)">${A[crop]}</g>`);crops++;pop()}};draw();
 const go_=v=>{s=Math.min(len,v);if(k++%4===0)buzz(95+rnd(20),.09);draw();if(s>=len-5&&!over){over=true;s=len+60;$('tray').innerHTML='';while(crops*34+17<len){const c=tr.getPointAtLength(crops*34+17);$('crops').insertAdjacentHTML('beforeend',`<g transform="translate(${c.x-15} ${c.y-22}) scale(.155)">${A[crop]}</g>`);crops++}setTimeout(()=>{if(g===me&&g.i===step&&$('pad')===pad)right(`Brilliant driving! You made ${t[0]}, and ${crop==='corn'?'corn':crop+(/o$/.test(crop)?'es':'s')} grew all along it.`)},500)}};
 pad.onpointerdown=e=>{capture(pad,e);down=true;const c=svgPos(pad,e),p=tr.getPointAtLength(s);if(Math.hypot(c[0]-p.x,c[1]-p.y)>70){down=false;wiggle($('trac'));note('Start on the tractor!')}};
 pad.onpointermove=e=>{if(!down||over)return;const c=svgPos(pad,e);for(let r=0;r<12;r++){let best=s,bd=1e9;for(let v=s;v<=Math.min(len,s+44);v+=3){const p=tr.getPointAtLength(v),d=Math.hypot(p.x-c[0],p.y-c[1]);if(d<bd){bd=d;best=v}}const e2=tr.getPointAtLength(len);if(Math.hypot(e2.x-c[0],e2.y-c[1])<14&&len-s<30)best=len;if(bd<34&&best>s+1)go_(best);else break;if(over)break}};
 pad.onpointerup=pad.onpointercancel=()=>{down=false};
 $('help').onclick=()=>go_(s+len/6)};

/* ---------- honey: fly the bee ---------- */
const FP=[[62,86],[150,54],[246,70],[340,56],[94,184],[196,160],[300,172],[352,246],[150,258],[246,262]];
const blossom=(x,y,c,t)=>L(`M${x} ${y+12}v44`,'#3f8a26',6)+leaf(x,y+48,-10)+[...Array(8)].map((_,i)=>E(x,y-19,9,14,c,`transform="rotate(${i*45} ${x} ${y})"`)).join('')+E(x,y,14,14,c==='#ffc72e'?'#8a5230':'#ffe07a')+(t!==undefined?`<text x="${x}" y="${y+7}" font-size="${String(t).length>2?14:19}" text-anchor="middle" font-family="Titan One" fill="#3b1e0e">${t}</text>`:'');
const honeyGame=()=>{
 if(g.i===3){q('The hive is full! Rub the honeycomb.');const hx=[...Array(12)].map((_,i)=>({x:75+(i%4)*50+(Math.floor(i/4)%2)*25,y:50+Math.floor(i/4)*44})),hex=(p,r)=>`M${p.x} ${p.y-r}l${r*.87} ${r/2}v${r}l${-r*.87} ${r/2}l${-r*.87} ${-r/2}v${-r}z`;
  hands({vb:'0 0 330 200',art:R(28,8,264,176,22,'#a5662a')+R(40,20,240,152,14,'#7d4a1e'),t:hx,look:p=>P(hex(p,26),'#ffc72e')+(p.p>0?P(hex(p,20*p.p),'#e88a0c')+E(p.x-6,p.y-7,6*p.p,4*p.p,'#fff3b0'):P(hex(p,21),'#f7dc94')),tool:'dipper',r:24,need:60,dry:1,joy:['Yummy!','Sticky!','Buzz!'],done:()=>right('Golden honey! Bees store it to eat in the winter.')});return}
 const cs=['red','yellow','blue','purple','pink'],step=S.lv===2?[2,5,10][g.i%3]:1;let want=[],spots_=mix(FP).slice(0,S.lv===0?7:S.lv===1?6:7),fl;
 if(S.lv===0){const a=fresh(cs),n=2+rnd(3),o=cs.filter(c=>c!==a);fl=spots_.map((p,i)=>({x:p[0],y:p[1],c:i<n?a:o[i%o.length],ok:i<n}));q(`Fly the bee to ${n} ${a} flowers!`)}
 else{fl=spots_.map((p,i)=>({x:p[0],y:p[1],c:cs[i%5],t:(i+1)*step}));q(step===1?'Visit the flowers in order, from 1!':`Count in ${step}s! Start at ${step}.`)}
 const me=g,st=g.i;let pos=[200,112],down=false,over=false,n=0,bad=-1;const need=S.lv?fl.length:fl.filter(f=>f.ok).length;
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="0 0 400 320" role="img" aria-label="${line}">${fl.map((f,i)=>`<g id="f${i}">${blossom(f.x,f.y,COL[f.c],f.t)}</g>`).join('')}<g id="bee"></g></svg><div class="count" style="position:absolute;right:12px;bottom:4px">${pic('honey')}<span class="big" id="cnt">0</span></div>`;
 $('tray').innerHTML='<button class="go alt" id="help">Help me</button>';$('tray').onclick=null;const pad=$('pad'),puff=puffer(pad);
 const put=()=>$('bee').innerHTML=`<g transform="translate(${pos[0]-29} ${pos[1]-34}) scale(.29)">${A.bee}</g>`;put();
 const land=i=>{const f=fl[i];if(f.done||over)return;const ok=S.lv?f.t===(n+1)*step:f.ok;if(ok){f.done=true;n++;bad=-1;$('cnt').textContent=S.lv?f.t:n;$('f'+i).insertAdjacentHTML('beforeend',E(f.x,f.y,34,34,'none','stroke="#fff" stroke-width="5"'));wiggle($('f'+i));pop();puff(f.x,f.y-20,'Sip!',1);speak(String(S.lv?f.t:n));if(n>=need){over=true;$('tray').innerHTML='';setTimeout(()=>{if(g===me&&g.i===st&&$('pad')===pad){cry('bee');right(S.lv?`Perfect order! ${fl.map((_,j)=>(j+1)*step).join(', ')}.`:`You found ${need}! Bees sip nectar and carry pollen from flower to flower.`)}},900)}}
  else if(bad!==i){bad=i;wrong($('f'+i),S.lv?`Which number comes ${n?`after ${n*step}`:'first'}?`:`That one is ${f.c}. Look for the others!`)}};
 pad.onpointerdown=e=>{capture(pad,e);down=true;pos=svgPos(pad,e);put();touch()};
 const touch=()=>{const i=fl.findIndex(f=>Math.hypot(f.x-pos[0],f.y-pos[1])<26);if(i>=0)land(i);else bad=-1};
 pad.onpointermove=e=>{if(!down||over)return;pos=svgPos(pad,e);put();touch()};
 pad.onpointerup=pad.onpointercancel=()=>{down=false};
 $('help').onclick=()=>{const i=fl.findIndex(f=>!f.done&&(S.lv?f.t===(n+1)*step:f.ok));if(i>=0){pos=[fl[i].x,fl[i].y];put();land(i)}}};

/* ---------- wash your hands ---------- */
const palm=(x,m)=>`<g transform="translate(${x} 0) scale(${m} 1)">${R(-34,150,64,420,16,'#3d8fe0')}${R(-38,146,72,20,9,'#ffffff')}${[[-34,52,-10],[-12,30,-3],[11,34,4],[32,54,12]].map(f=>`<g transform="rotate(${f[2]} ${f[0]} 100)">${R(f[0]-10,f[1],20,76,10,'#b9784a')}${R(f[0]-6,f[1]+4,12,13,6,'#f3c9a5')}</g>`).join('')}<g transform="rotate(44 44 118)">${R(36,78,21,58,10,'#b9784a')}</g>${R(-44,92,86,66,28,'#b9784a')}${L('M-26 122q22-14 46 2M-22 138q18-8 34 2','#8f5630',3)}</g>`;
const PALMS=palm(92,1)+palm(228,-1),HP=[[60,72],[82,52],[104,56],[126,76],[70,116],[98,134],[148,100]].flatMap(p=>[{x:p[0],y:p[1]},{x:320-p[0],y:p[1]}]);
const GAP=[[69,80],[92,72],[114,80],[128,108]].flatMap(p=>[{x:p[0],y:p[1]},{x:320-p[0],y:p[1]}]);
const germ=p=>`<g transform="translate(${p.x} ${p.y}) scale(${1-p.p*.6})" opacity="${1-p.p}">${L('M-12-8l-6-5M12-8l6-5M-12 8l-6 5M12 8l6 5M0-13v-7M0 13v6','#5cab3a',4)}${E(0,0,13,12,'#6cc24a')}${E(-5,-2,4,5,'#fff')}${E(5,-2,4,5,'#fff')}${E(-5,-1,2,2.500,D)}${E(5,-1,2,2.500,D)}${L('M-4 7q4-4 8 0',D,2)}</g>`;
const handDirt=(p,i)=>`<g opacity="${1-p.p}">${mudAt({x:0,y:0,p:0},i).replace('<path','<path transform="translate('+p.x+' '+p.y+') scale(.62)"')}</g>`;
const HVB='14 4 292 210';
const handGame=[
()=>{q('Muddy hands! Wet them first.');hands({vb:HVB,art:PALMS,t:HP,look:(p,i)=>handDirt({...p,p:0},i)+dropAt(p,p.p),tool:'shower',r:26,need:45,joy:['Splash!','Ooh, cool!'],done:()=>right('Water first, so the soap can get bubbly.')})},
()=>{q('Rub on the soap!');hands({vb:HVB,art:PALMS,t:HP,look:(p,i)=>handDirt(p,i)+foamAt(p,p.p),tool:'soap',r:24,need:70,joy:['Slippery!','Bubbles!'],done:()=>right('Rub, rub, rub! Soap pulls the mud and germs away.')})},
()=>{q('Germs hide between your fingers. Scrub them!');hands({vb:HVB,art:PALMS,t:GAP,look:germ,r:22,need:110,joy:['Bye, germs!','Got you!'],done:()=>right('Scrub for 20 seconds. That is singing Happy Birthday twice.')})},
()=>{q('Rinse all the bubbles off!');hands({vb:HVB,art:PALMS,t:HP,look:p=>foamAt(p,1-p.p)+dropAt(p,p.p*.8),tool:'shower',r:26,need:45,joy:['Whoosh!'],done:()=>right('Down the drain go the germs!')})},
()=>{q('Now dry them well!');hands({vb:HVB,art:PALMS,t:HP,look:p=>dropAt(p,1-p.p),tool:'towel',r:28,need:50,dry:1,joy:['Cosy!'],done:()=>right('Clean and dry! Wet hands pick up germs more easily.')})}];

const egg=(c='')=>`<svg viewBox="40 20 120 172" aria-hidden="true" class="${c}">${A.egg}</svg>`;
const PLAY={
eggs(){
 if(S.lv===0){const n=1+rnd(8)+(g.i>2?1:0);let c=0;
  q(`Put ${n} egg${n>1?'s':''} in the basket.`);
  $('stage').innerHTML=`<div class="count">${pic('basket')}<span class="big" id="cnt">0</span></div><div class="eggs">${[...Array(10)].map((_,i)=>`<button aria-pressed="false" aria-label="Egg ${i+1}">${egg()}</button>`).join('')}</div>`;
  $('tray').innerHTML='<button class="go" id="done">All done</button>';
  $('stage').onclick=e=>{const b=e.target.closest('.eggs button');if(!b||g.done)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);c+=on?1:-1;$('cnt').textContent=c;pop();speak(String(c))};
  $('done').onclick=()=>{if(g.done)return;c===n?right(`Yes! ${n} egg${n>1?'s':''}. Great counting!`):wrong(null,c<n?`You have ${c}. We need some more to make ${n}.`:`You have ${c}. That is too many. Tap an empty nest to put one back.`)};return}
 const near=x=>mix([x,...mix([x-2,x-1,x+1,x+2].filter(v=>v>=0)).slice(0,S.lv+1)]);
 const nest=(a,gone=0)=>`<div class="nest">${[...Array(a)].map((_,i)=>egg(i>=a-gone?'gone':'')).join('')}</div>`;
 const num=k=>`<span class="big">${k}</span>`;let ans;
 if(S.lv===1){
  if(g.i%2){const a=4+rnd(6),b=1+rnd(a-1);ans=a-b;q(`${a} eggs. The farmer takes ${b}. How many are left?`);$('stage').innerHTML=nest(a,b);choices(near(ans),ans,num,'Count only the bright eggs.',`${a} take away ${b} is ${ans}.`)}
  else{const a=1+rnd(5),b=1+rnd(5);ans=a+b;q(`${a} egg${a>1?'s':''} and ${b} more. How many altogether?`);$('stage').innerHTML=nest(a)+'<span class="big sign">+</span>'+nest(b);choices(near(ans),ans,num,'Try counting every egg.',`${a} and ${b} make ${ans}.`)}
 }else if(g.i%2){const b=2+rnd(4),r=2+rnd(4),a=b*r;ans=r;q(`Share ${a} eggs into ${b} boxes. How many in each box?`);$('stage').innerHTML=`<div class="nest" style="width:min(290px,90%)">${egg().repeat(a)}</div>`;choices(near(ans),ans,num,`What number times ${b} makes ${a}?`,`${a} shared by ${b} is ${r}.`)}
 else{const a=2+rnd(4),b=2+rnd(5);ans=a*b;q(`${a} nests with ${b} eggs in each. How many eggs?`);$('stage').innerHTML=nest(b).repeat(a);choices(near(ans),ans,num,`Count up in ${b}s.`,`${a} times ${b} is ${ans}.`)}},
gives(){const m=MADE[fresh([...MADE.keys()].slice(0,S.lv?8:4))];
 q(`Where does ${m[0]==='egg'?'an egg':m[0]} come from?`,`Where ${m[0]==='chips'?'do':'does'} ${m[0]==='egg'?'an egg':m[0]} come from?`);if(m[0]==='chips')$('q').textContent=line;
 $('stage').innerHTML=pic(m[0],'bob');
 const pool=S.lv?['cow','hen','sheep','bee','horse','pig','wheat','tomato','corn','potato']:['cow','hen','sheep','bee','horse','pig'];
 choices(pick(pool,m[1],m[3]),m[1],cardOf,'Not that one. Have another look!',m[2])},
sounds(){const k=fresh(Object.keys(SND)),say=()=>{hush();const ms=cry(k);later=setTimeout(()=>speak(`Who says ${SND[k]}`),ms+150)};q('Who says that?','');line=`Who says ${SND[k]}`;say();
 $('stage').innerHTML=`<button class="bubble big" id="snd" aria-label="Hear ${SND[k]}">${SND[k]}</button>`;$('snd').onclick=say;
 choices(pick(Object.keys(SND),k),k,cardOf,`Listen again: ${SND[k]}`,`${SND[k]} says the ${k}. ${F[k]}`,()=>cry(k))},
grow(){
 g.crop=g.crop||['carrot','tomato','corn','sunflower'][rnd(4)];const c=g.crop,s=g.i,T=['spade','seeds','can','sun','basket'];
 const nm=['Spade','Seeds','Water','Sun','Basket'],tell=['Dig the soil with the spade.','Now plant the seeds.','The seeds are thirsty. Give them water.','The little plant needs sunshine.','It is ready! Get the basket to pick it.'];
 const fact=['Digging makes soil soft, so roots can push through. Say hello to the worm!','A seed has a tiny baby plant asleep inside it.','Water wakes the seed up. A root grows down and a shoot grows up.','Leaves use sunlight, air and water to make food for the plant.',F[c]];
 const why=['Seeds need soft soil first.','The hole is empty. What goes in it?','What does a dry seed need to wake up?','The leaves want light and warmth.','It is fully grown. How will we carry it?'];
 q(S.lv?`Let’s grow ${c==='corn'?c:'a '+c}. What comes next?`:tell[s]);
 const sc=n=>`<svg class="pad" viewBox="0 0 300 220" role="img" aria-label="The ${c} patch">${MOUND}${n>0?E(150,154,40,17,'#3b1e0e')+E(150,158,34,12,'#2a140a'):''}${n===1?L('M206 176q12-14 22 0t22 0','#f2a0a0',8)+E(208,172,1.500,2,D):''}${n>1&&n<4?[136,150,164].map(x=>E(x,152,5,8,'#e8b45c')).join(''):''}${n===3?L('M150 150V96M150 160q-6 18-12 30M150 160q6 16 14 28','#8bcf57',6)+leaf(150,110,0)+leaf(150,108,90)+L('M60 60v14M90 40v14M220 50v14M246 74v14','#4aa9d8',5):''}${n>=4?(n===4?at('sun',220,2,.38):'')+at(c,78,n===4?2:-6,.78,n>4?'bob':''):''}${n===5?at('basket',196,100,.5):''}</svg>`;
 $('stage').innerHTML=sc(s);
 const work=()=>{const act=['Rub the soil to dig!','Tap to drop in the seeds!','Rub to water the seeds!','Move the sun over the little plants!',`Tap each one to pick it!`][s];g.clean0=g.clean;yay();q(act);
  const X=[80,150,220].map(x=>({x,y:150})),ground=MOUND,hole=p=>E(p.x,152,25,12,'#2a140a'),seed=p=>E(p.x,150,6,9,'#e8b45c');
  const lk=[p=>(p.p>0?E(p.x,152,25*p.p,12*p.p,'#2a140a'):'')+`<g opacity="${1-p.p}">${P(`M${p.x-30} 156q30-46 60 0z`,'#a86a40')}${E(p.x-8,144,4,3,'#6e3d20')}${E(p.x+9,148,4,3,'#6e3d20')}</g>`,p=>hole(p)+(p.p>=1?seed(p):`<circle cx="${p.x}" cy="150" r="13" fill="none" stroke="#ffc72e" stroke-width="3" stroke-dasharray="5 5"/>`),p=>hole(p)+seed(p)+(p.p>0?`<g transform="translate(${p.x} 146) scale(${p.p*.7})">${leaf(0,0,0)}${leaf(0,0,90)}</g>`:''),p=>`<g transform="translate(${p.x} 154) scale(${.7+p.p*.9})">${L('M0 0V-24','#4c9a34',6)}${leaf(0,-20,0)}${leaf(0,-20,90)}</g>`,p=>p.p>=1?`<g transform="translate(${p.x-16} 172) scale(.16)">${A[c]}</g>`:`<g transform="translate(${p.x-34} 84) scale(.36)">${A[c]}</g>`][s];
  hands({vb:'0 0 300 220',art:ground,t:X,look:lk,tool:T[s],r:s===3?48:38,need:150,tap:s===1||s===4,dry:s!==2,count:s===1||s===4,done:()=>{$('stage').innerHTML=sc(s+1);g.clean=g.clean0;right(fact[s])}})};
 $('tray').innerHTML=(S.lv?T.map((t,i)=>[t,i]).sort((a,b)=>a[0]<b[0]?-1:1):T.map((t,i)=>[t,i])).map(([t,i])=>`<button class="opt" data-n="${i}">${pic(t)}<span>${nm[i]}</span></button>`).join('');
 $('tray').classList.add('tools5');$('tray').onclick=e=>{const b=e.target.closest('.opt');if(!b||g.done)return;if(+b.dataset.n===s){work()}else wrong(b,why[s])}},
wash(){salon()},milk(){milkGame[g.i]()},shear(){shearGame[g.i]()},feed(){feedGame()},tractor(){tractorGame()},honey(){honeyGame()},hands(){handGame[g.i]()},
spell(){const W=S.lv===2?['sheep','horse','carrot','tomato','potato','wheat','honey','bread']:S.lv?['cow','pig','hen','bee','duck','goat','corn','milk','egg']:['cow','pig','hen','duck','goat','sheep','horse','bee','milk','tomato'];
 const w=fresh(W),AB=[...'abcdefghiklmnoprstuw'];
 if(!S.lv){q(`Which letter starts ${N(w)}?`);$('stage').innerHTML=pic(w)+`<div class="slots"><b class="next">?</b>${[...w.slice(1)].map(c=>`<b>${c}</b>`).join('')}</div>`;
  choices(pick(AB,w[0],w[0]==='c'?['k','s']:[]),w[0],k=>`<span class="big">${k.toUpperCase()} ${k}</span>`,`Say it slowly: ${w}.`,`${w[0].toUpperCase()} is for ${w}!`);return}
 let n=0;q(`Spell ${w} in the mud.`);if(S.lv===2)$('q').textContent='Spell it in the mud.';
 const slots=()=>$('sl').innerHTML=[...w].map((c,i)=>`<b class="${i===n?'next':''}">${i<n?c:''}</b>`).join('');
 $('stage').innerHTML=pic(w)+'<div class="slots" id="sl"></div>';slots();
 $('tray').innerHTML=mix([...w,...(S.lv===2?mix(AB.filter(c=>!w.includes(c))).slice(0,2):[])]).map(c=>`<button class="mudl" data-c="${c}">${c}</button>`).join('');
 $('tray').onclick=e=>{const b=e.target.closest('.mudl');if(!b||g.done||b.disabled)return;if(b.dataset.c===w[n]){n++;b.disabled=true;pop();slots();if(n===w.length)right(`${[...w.toUpperCase()].join(' ')} spells ${w}!`)}else wrong(b,`Not yet. Say it slowly: ${w}. What sound comes next?`)}}
};
