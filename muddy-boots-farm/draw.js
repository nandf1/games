/* The Art barn: learn to draw step by step, colour a picture, draw freely, and hang art on the wall. */
const SZ=900,INK='#3b1e0e';
const COLOURS=[['Red','#e4392b'],['Orange','#f5852a'],['Yellow','#ffcf2e'],['Lime','#9bd13a'],['Green','#3f9a35'],['Teal','#25a69a'],['Sky blue','#63c6f2'],['Blue','#2f6fd0'],['Purple','#8a5cc4'],['Pink','#f58fb0'],['Peach','#f8c9a0'],['Tan','#c98f56'],['Brown','#7a4526'],['Grey','#9aa3ad'],['Black','#2b2320'],['White','#ffffff']];

/* ---------- pictures ---------- */
const HOUSE=P('M126 30h20v44h-20z','#a5662a')+P('M44 92h112v84H44z','#ffe3b0')+P('M28 96L100 36L172 96Z','#d9412f')+E(100,74,11,11,'#8fd6f2')+P('M86 176v-36q14-16 28 0v36z','#2f8f86')+E(108,160,2.600,2.600,'#ffc72e')+[54,122].map(x=>P(`M${x} 108h24v24h-24z`,'#8fd6f2')+L(`M${x+12} 108v24M${x} 120h24`,'#ffffff',2)).join('')+[[32,176],[168,176]].map(p=>E(p[0],p[1]-6,18,13,'#5cab3a')).join('')+P('M88 176h24l14 24H74z','#e2bf86');
const BARN=P('M150 176V84q14-22 30 0v92z','#a9b8c0')+P('M34 90h112v86H34z','#d9412f')+P('M24 94q12-46 66-58q54 12 66 58z','#8a4a24')+P('M76 60h28v24H76z','#ffe07a')+P('M58 176v-58h64v58z','#fff3dc')+L('M58 118l32 58M90 118l-32 58M90 118l32 58M122 118l-32 58M90 118v58','#a5662a',2.500);
const PAGES={cow:0,pig:0,sheep:0,horse:0,hen:0,duck:0,goat:0,dog:0,cat:0,rabbit:0,bee:1,tractor:0,house:2,barn:2,sunflower:1,farm:3};
const NAME=k=>({house:'farm house',barn:'red barn',farm:'whole farm'}[k]||k);
const SUN=(x,y,r)=>[...Array(8)].map((_,i)=>P(`M${x-4} ${y-r-3}L${x} ${y-r-13}L${x+4} ${y-r-3}Z`,'#f5a81c',`transform="rotate(${i*45} ${x} ${y})"`)).join('')+E(x,y,r,r,'#ffc72e');
const CLOUD=(x,y,s=1)=>P(`M${x} ${y}q${-12*s} ${-1*s} ${-10*s} ${-11*s}q${2*s} ${-9*s} ${12*s} ${-7*s}q${8*s} ${-13*s} ${19*s} ${-3*s}q${14*s} ${-3*s} ${13*s} ${9*s}q${1*s} ${11*s} ${-11*s} ${12*s}z`,'#ffffff');
const FLOWER=(x,y)=>L(`M${x} ${y}v16`,'#3f8a26',2)+[0,72,144,216,288].map(a=>E(x,y-5,3.600,4.600,'#f9a9b4',`transform="rotate(${a} ${x} ${y})"`)).join('')+E(x,y,3,3,'#ffc72e');
const HILLS=L('M0 132Q50 104 104 126T200 114','#3f8a26',2)+L('M0 152Q60 138 200 150','#3f8a26',2);
/* turn a coloured drawing into black lines on white, ready to colour in */
const hexOf=f=>{const m=/^url\(#c([0-9a-f]{6})\)$/i.exec(f||'');return m?'#'+m[1]:f};
function lines(markup,w=2.300){
 const d=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`,'image/svg+xml').documentElement;
 for(const n of [...d.querySelectorAll('ellipse,path,rect,circle')]){
  const f=hexOf(n.getAttribute('fill')),t=n.tagName;
  if(f==='none'){const sw=+n.getAttribute('stroke-width')||2;n.setAttribute('stroke',INK);if(sw>=5){const c=n.cloneNode();n.setAttribute('stroke-width',sw+w);c.setAttribute('stroke','#ffffff');c.setAttribute('stroke-width',sw-w*.8);n.after(c)}else n.setAttribute('stroke-width',Math.min(w,Math.max(1.400,sw*.7)));continue}
  if(!/^#[0-9a-f]{6}$/i.test(f)||n.hasAttribute('opacity')){n.remove();continue}
  const [r,g,b]=rgb(f),l=(r*3+g*6+b)/2550,rx=+n.getAttribute('rx'),ry=+n.getAttribute('ry');
  if(f==='#8a4b22'&&n.parentNode.getAttribute('class')==='eye'){n.remove();continue}
  if(l<.13){n.setAttribute('fill',INK);continue}
  n.setAttribute('fill','#ffffff');
  if((t==='ellipse')&&rx*ry<14&&f==='#ffffff'){n.removeAttribute('stroke');continue}
  n.setAttribute('stroke',INK);n.setAttribute('stroke-width',w);n.setAttribute('stroke-linejoin','round')}
 return d.innerHTML.replaceAll(' xmlns="http://www.w3.org/2000/svg"','')}
const page=k=>{const t=PAGES[k];
 if(t===3)return lines(SUN(34,30,13)+CLOUD(140,28,1),2)+lines(L('M0 84Q50 62 104 80T200 70','#3f8a26',2),2)+[[HOUSE,-2,34,.52],[BARN,96,26,.54]].map(([m,x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${lines(m,2/s)}</g>`).join('')+[['tractor',4,122,.36],['cow',66,112,.42],['sheep',134,126,.36]].map(([a,x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${lines(A[a],1.700/s)}</g>`).join('');
 const m=k==='house'?HOUSE:k==='barn'?BARN:A[k];
 return lines((t===1?CLOUD(20,34)+CLOUD(158,30,.8)+L('M0 160Q60 146 200 156','#3f8a26',2)+FLOWER(24,166)+FLOWER(180,168):t===2?SUN(24,24,11)+CLOUD(172,30,.8)+L('M0 150Q60 140 200 148','#3f8a26',2):SUN(172,28,12)+CLOUD(22,30)+HILLS+FLOWER(16,164)+FLOWER(186,160)))
  +`<g transform="translate(${t===1||t===2?0:8} ${t===1||t===2?0:6}) scale(${t===1||t===2?1:.94})">${lines(m)}</g>`};

/* ---------- learn to draw: each step is a line to trace; z says which shape sits in front ---------- */
const O=(x,y,a,b=a)=>`M${x} ${y-b}A${a} ${b} 0 1 0 ${x} ${y+b}A${a} ${b} 0 1 0 ${x} ${y-b}Z`;
const leg=(x,y,w=15,h=26)=>`M${x} ${y}V${y+h}H${x+w}V${y}`;
const LEARN={
duck:['yellow duck',[['Draw a big egg shape for the body.',[[O(112,128,52,36),0]]],['Now a circle for the head.',[[O(66,72,29),1]]],['A triangle makes the beak.',[['M43 64L14 78L44 90Z',2]]],['Dot the eye.',[[O(62,64,5),3,1]]],['Give the duck a wing.',[['M92 120Q112 158 150 122Q120 104 92 120Z',1]]],['A pointy tail!',[['M154 108L186 92L162 136',-1]]],['Two legs with flat feet.',[['M100 160V184H84',-1,2],['M126 160V184H110',-1,2]]]]],
pig:['pink pig',[['Draw a big round body.',[[O(112,124,58,42),0]]],['A circle for the head.',[[O(74,92,38,36),1]]],['A small oval for the snout.',[[O(66,102,18,13),2]]],['Two dots for the nostrils.',[[O(60,102,3,4.500),3,1],[O(72,102,3,4.500),3,1]]],['Dot the eyes.',[[O(56,80,4.500),3,1],[O(88,80,4.500),3,1]]],['Triangles for the ears.',[['M50 68L42 38L70 58Z',.5],['M82 57L108 40L102 70Z',.5]]],['Four short legs.',[[leg(70,156),-1],[leg(94,162,15,20),-1],[leg(122,162,15,20),-1],[leg(140,156),-1]]],['And a curly tail!',[['M168 114Q188 112 182 98Q172 90 170 102Q174 116 194 108',-2,2]]]]],
sheep:['fluffy sheep',[['Draw a bumpy cloud. That is the wool!',[['M66 94Q56 72 78 70Q86 50 108 62Q128 46 142 66Q168 64 166 90Q184 104 166 120Q168 146 142 144Q128 160 110 148Q88 160 80 142Q54 144 60 120Q44 106 66 94Z',0]]],['An oval for the face.',[[O(56,104,21,27),1]]],['Two floppy ears.',[['M40 88Q18 80 20 98Q30 108 38 100Z',.5],['M72 88Q94 80 92 98Q82 108 74 100Z',.5]]],['A fluffy fringe on top.',[['M38 86Q34 68 48 70Q56 58 66 70Q80 70 74 86Q56 94 38 86Z',2]]],['Dot the eyes and add a smile.',[[O(49,100,4),3,1],[O(65,100,4),3,1],['M49 116Q57 124 65 116',3,2]]],['Four straight legs.',[[leg(76,142,12,38),-1],[leg(94,148,12,34),-1],[leg(124,148,12,34),-1],[leg(144,140,12,40),-1]]]]],
rabbit:['bouncy rabbit',[['Draw an egg shape for the body.',[[O(100,148,40,36),0]]],['A circle for the head.',[[O(100,88,36,32),1]]],['Two very long ears!',[[O(80,36,12,32),.5],[O(120,36,12,32),.5]]],['Dot the eyes.',[[O(86,82,4.500),3,1],[O(114,82,4.500),3,1]]],['A tiny triangle nose and a smile.',[['M94 94H106L100 101Z',3],['M86 104Q93 112 100 104Q107 112 114 104',3,2]]],['Whiskers! Three on each side.',[['M80 92L52 84',3,2],['M80 97L50 98',3,2],['M80 102L54 111',3,2],['M120 92L148 84',3,2],['M120 97L150 98',3,2],['M120 102L146 111',3,2]]],['Big feet for jumping.',[[O(78,182,19,9),2],[O(122,182,19,9),2]]]]],
cow:['spotty cow',[['Draw a long box with round corners.',[['M70 88H158Q172 88 172 102V130Q172 146 156 146H78Q64 146 64 130V96Q64 88 70 88Z',0]]],['The head is like a tall cup.',[['M32 58Q32 46 56 46Q80 46 80 58L76 96Q72 112 56 112Q40 112 36 96Z',1]]],['An oval for the big nose.',[[O(56,100,25,15),2]]],['Two dots for nostrils and two for eyes.',[[O(47,100,3,4),3,1],[O(65,100,3,4),3,1],[O(46,68,4.500),3,1],[O(66,68,4.500),3,1]]],['Ears that stick out.',[['M34 60Q12 50 10 66Q22 78 35 70Z',.5],['M78 60Q100 50 102 66Q90 78 77 70Z',.5]]],['Two curved horns.',[['M40 50Q28 38 36 24Q42 36 52 47Z',.5],['M72 50Q84 38 76 24Q70 36 60 47Z',.5]]],['Splotchy spots.',[['M108 89Q100 116 122 116Q144 112 140 89Z',.2],['M146 145Q144 126 158 126Q171 128 170 138Q164 146 146 145Z',.2],['M84 126Q90 112 102 124Q104 138 92 138Q82 136 84 126Z',.2]]],['Four strong legs.',[[leg(72,144,14,40),-1],[leg(92,144,14,40),-1],[leg(130,144,14,40),-1],[leg(150,142,14,42),-1]]],['A swishy tail.',[['M171 100Q192 108 186 142',-2,2],[O(186,150,5,9),-1]]]]],
house:['farm house',[['Draw a big square for the walls.',[['M46 94V180H154V94Z',0]]],['A triangle for the roof.',[['M100 34L30 94H170Z',1]]],['A tall rectangle for the door.',[['M88 180V138H112V180',2]]],['Two square windows.',[['M56 108V130H78V108Z',2],['M122 108V130H144V108Z',2]]],['Cross lines in the windows.',[['M67 108V130',3,2],['M56 119H78',3,2],['M133 108V130',3,2],['M122 119H144',3,2]]],['A chimney on the roof.',[['M126 70V34H146V80',.5]]],['A round sun in the sky.',[[O(28,30,14),1]]],['And grass along the ground.',[['M6 180H46',0,2],['M154 180H194',0,2]]]]],
tractor:['farm tractor',[['Draw one very big wheel.',[[O(64,144,36),2]]],['And one small wheel.',[[O(154,157,23),2]]],['A long rectangle for the engine.',[['M88 92V146H168V92Z',0]]],['A tall box for the driver.',[['M38 46V130H92V46Z',.5]]],['A square window.',[['M48 56V88H82V56Z',1]]],['A pipe for the smoke.',[['M132 92V56H142V92',-1]]],['Small circles inside the wheels.',[[O(64,144,14),3],[O(154,157,9),3]]],['Puffs of smoke!',[[O(144,40,9),0],[O(160,26,11),0]]]]]};
const inkOf=(k,upto=99)=>LEARN[k][1].slice(0,upto).flatMap(s=>[...s[1]]).sort((a,b)=>a[1]-b[1]).map(p=>`<path d="${p[0]}" fill="${p[2]===1?INK:p[2]===2?'none':'#ffffff'}" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');

/* ---------- wall of finished art, kept on this device ---------- */
const WALL='muddy-art-1',WMAX=24;
let pics=[];try{pics=JSON.parse(localStorage.getItem(WALL)||'[]')}catch(e){}
const keep=()=>{try{localStorage.setItem(WALL,JSON.stringify(pics));return true}catch(e){return false}};
const box=(k,b)=>`<svg viewBox="0 0 200 200" aria-hidden="true">${b}</svg>`;

/* ---------- menu ---------- */
let st=null;
function artMenu(msg){
 st=null;hush();$('home').setAttribute('aria-label','Back to the farm');
 const sec=(t,h)=>h?`<h2>${t}</h2><div class="cards">${h}</div>`:'';
 view.innerHTML=`<section id="play" class="art">${scene('barn')}<div class="ask"><button id="again" class="mas" aria-label="Say it again">${mascot}</button><p id="q" aria-live="polite"></p></div><div class="shelf">
 ${sec('Learn to draw',Object.keys(LEARN).map(k=>`<button class="opt" data-learn="${k}">${box(k,inkOf(k))}<span>${N(k)}</span></button>`).join(''))}
 ${sec('Colour a picture',`<button class="opt" data-page="blank">${box('',P('M50 24h84l18 18v134H50z','#ffffff')+L('M50 24h84l18 18v134H50z',INK,4)+L('M100 76v48M76 100h48','#4f9a2c',11))}<span>Blank page</span></button>`+Object.keys(PAGES).map(k=>`<button class="opt" data-page="${k}">${box(k,page(k))}<span>${N(NAME(k)).replace('Whole f','F').replace('Red b','B')}</span></button>`).join(''))}
 ${sec('My art wall',pics.map((w,i)=>`<button class="frame" data-wall="${i}" aria-label="Picture ${i+1}, ${w.n}"><img src="${w.d}" alt=""></button>`).join(''))}</div></section>`;
 q(msg||'What shall we draw today?');
 view.querySelector('.shelf').onclick=e=>{const b=e.target.closest('button');if(!b)return;pop();if(b.dataset.learn)learn(b.dataset.learn);else if(b.dataset.page)colour(b.dataset.page);else if(b.dataset.wall)look(+b.dataset.wall)}}
function look(i){const w=pics[i];let sure=false;hush();
 st={menu:true};view.innerHTML=`<section id="play">${scene('barn')}<div class="end art-look"><img src="${w.d}" alt="${w.n}"><div class="row"><button class="go" id="wkeep">Save picture</button><button class="go alt" id="wdown">Take it down</button><button class="go alt" id="wback">Back</button></div><p id="wnote" aria-live="polite"></p></div></section>`;
 $('wback').onclick=()=>artMenu();
 $('wdown').onclick=()=>{if(!sure){sure=true;$('wdown').textContent='Really remove?';return}pics.splice(i,1);keep();artMenu('Taken down. What shall we draw next?')};
 $('wkeep').onclick=async()=>{const name='muddy-boots-art.jpg';try{const b=await(await fetch(w.d)).blob(),f=new File([b],name,{type:'image/jpeg'});
  if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){await navigator.share({files:[f]});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);$('wnote').textContent='Saved to your downloads.'}catch(e){if(e.name!=='AbortError')$('wnote').textContent='That did not save. Take a screenshot instead.'}}}

/* ---------- studio ---------- */
const IC={
crayon:`<path d="M30 6l12 12-24 24-14 2 2-14z" fill="var(--c)" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/><path d="M24 12l12 12" stroke="#3b1e0e" stroke-width="3"/>`,
paint:`<path d="M42 5L22 27l5 5L46 9z" fill="#c98a48" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/><path d="M20 28q-12 0-12 10-1 5-5 6 18 4 22-10z" fill="var(--c)" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/>`,
rainbow:`<g fill="none" stroke-width="5.500"><path d="M6 38a18 18 0 0 1 36 0" stroke="#e4392b"/><path d="M11.500 38a12.500 12.500 0 0 1 25 0" stroke="#ffcf2e"/><path d="M17 38a7 7 0 0 1 14 0" stroke="#2f6fd0"/></g>`,
fill:`<path d="M20 8l20 20-16 14L6 24z" fill="#dfe7ec" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/><path d="M8 25h29L24 40z" fill="var(--c)"/><path d="M42 30q7 10 0 13-7-3 0-13z" fill="var(--c)" stroke="#3b1e0e" stroke-width="2.500"/>`,
stamp:`<path d="M24 5l5.500 12 13 1.500-9.500 9 2.500 13L24 34l-11.500 6.500 2.500-13-9.500-9 13-1.500z" fill="#ffc72e" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/>`,
rubber:`<path d="M28 6l14 14-20 22H14L5 32z" fill="#f58fb0" stroke="#3b1e0e" stroke-width="3" stroke-linejoin="round"/><path d="M15 20l14 14" stroke="#3b1e0e" stroke-width="3"/>`,
magic:`<path d="M8 42L30 20" stroke="#3b1e0e" stroke-width="7" stroke-linecap="round"/><path d="M34 4l2.500 7.500L44 14l-7.500 2.500L34 24l-2.500-7.500L24 14l7.500-2.500z" fill="#ffc72e" stroke="#3b1e0e" stroke-width="2.500" stroke-linejoin="round"/>`,
undo:`<path d="M18 8L6 19l12 11M7 19h20q14 0 14 12 0 10-12 11" fill="none" stroke="#3b1e0e" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>`,
clear:`<path d="M10 14h28l-3 30H13zM7 13h34M18 12V6h12v6" fill="#fff" stroke="#3b1e0e" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/>`,
hang:`<path d="M10 25l10 10 19-23" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`};
const ico=k=>`<svg viewBox="0 0 48 48" aria-hidden="true">${IC[k]}</svg>`;
const TOOLS=[['crayon','Crayon'],['paint','Paint brush'],['rainbow','Rainbow brush'],['fill','Fill'],['stamp','Stickers'],['rubber','Rubber']];
const STAMPS=['sunflower','hen','egg','carrot','bee','duck','apple','pig'];
const SIZES=[14,30,58];
const mk=()=>{const c=document.createElement('canvas');c.width=c.height=SZ;return c};
const toImg=svg=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const wrap=(b,defs='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${SZ}" height="${SZ}"><defs>${defs}</defs>${b}</svg>`;
const stampImg={};
const loadStamp=async k=>stampImg[k]=stampImg[k]||await toImg(wrap(A[k],new XMLSerializer().serializeToString($('gd')).replace(/^<defs[^>]*>|<\/defs>$/g,'')));

function shell(title){
 hush();$('home').setAttribute('aria-label','Back to the pictures');
 view.innerHTML=`<section id="play" class="studio">${scene('barn')}<div class="ask"><button id="again" class="mas" aria-label="Say it again">${mascot}</button><p id="q" aria-live="polite"></p></div><div class="paperbox"><div class="paper" id="paper" role="img" aria-label="${title}"></div></div><div class="tools" id="tools"></div><div class="cols" id="cols"></div></section>`}
const paperPos=e=>{const b=$('paper').getBoundingClientRect();return[(e.clientX-b.left)/b.width*SZ,(e.clientY-b.top)/b.height*SZ]};
const twinkle=(x,y)=>{const b=$('play').getBoundingClientRect(),p=$('paper').getBoundingClientRect();for(let i=0;i<5;i++){const s=document.createElement('i');s.className='conf';s.style.cssText=`left:${p.left-b.left+x/SZ*p.width}px;top:${p.top-b.top+y/SZ*p.height}px;background:${COLOURS[rnd(10)][1]};--x:${rnd(120)-60}px;--y:${rnd(120)-60}px`;$('play').append(s);setTimeout(()=>s.remove(),1200)}};

/* trace a drawing one shape at a time */
function learn(k){
 const [name,steps]=LEARN[k];let i=0,down=null,busy=false;shell(name);
 const me=st={learn:k};const cv=mk(),x=cv.getContext('2d');x.lineCap=x.lineJoin='round';x.strokeStyle='#2f6fd0';x.lineWidth=20;
 $('paper').innerHTML='<svg id="gsv" viewBox="0 0 200 200" aria-hidden="true"></svg>';$('paper').append(cv);
 $('tools').innerHTML='<div class="meter still"><i id="meter"></i></div><button class="go alt" id="help">Help me</button>';$('cols').remove();$('play').classList.add('tracing');
 let pts=[];const reach=[15,12,9.500][S.lv],need=[.75,.85,.92][S.lv];
 const show=()=>{busy=false;x.clearRect(0,0,SZ,SZ);const s=steps[i];
  $('gsv').innerHTML=inkOf(k,i)+s[1].map(p=>`<path class="guide" d="${p[0]}" fill="none" stroke="#f5852a" stroke-width="3.500" stroke-dasharray="1 7" stroke-linecap="round"/>`).join('')+'<g id="gdot"></g>';
  pts=[...$('gsv').querySelectorAll('.guide')].map(p=>{const L_=p.getTotalLength(),n=Math.max(3,Math.round(L_/5));return [...Array(n+1)].map((_,j)=>{const q=p.getPointAtLength(L_*j/n);return{x:q.x,y:q.y,ok:false}})});dot();
  $('meter').style.width=i/steps.length*100+'%';q(s[0],i?s[0]:`Let’s draw a ${name}! Trace the dots. ${s[0]}`)};
 const dot=()=>{const p=pts.find(p=>p.filter(a=>a.ok).length/p.length<need),a=p?.find(a=>!a.ok);$('gdot').innerHTML=a?`<g transform="translate(${a.x} ${a.y})"><g class="hint">${E(0,0,6.500,6.500,'#4f9a2c')}${P('M-2-3.500L4 0L-2 3.500Z','#ffffff')}</g></g>`:''};
 const next=()=>{if(busy)return;busy=true;down=null;yay();i++;$('gsv').innerHTML=inkOf(k,i);x.clearRect(0,0,SZ,SZ);const m=steps[i-1][1][0][0].match(/[\d.]+/g);twinkle(+m[0]*SZ/200,+m[1]*SZ/200);$('meter').style.width=i/steps.length*100+'%';
  setTimeout(()=>{if(st!==me)return;if(i<steps.length)show();else{confetti();$('tools').innerHTML='<button class="go" id="incol">Colour it in!</button>';note(`You drew a ${name}, all by yourself!`,undefined,()=>{if(st===me&&$('incol'))colour(k,true)});$('incol').onclick=()=>colour(k,true)}},650)};
 const mark=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/18));for(let j=0;j<=n;j++){const u=(a[0]+(b[0]-a[0])*j/n)/SZ*200,v=(a[1]+(b[1]-a[1])*j/n)/SZ*200;for(const p of pts)for(const s of p)if(!s.ok&&Math.hypot(s.x-u,s.y-v)<reach)s.ok=true}};
 const all=()=>pts.every(p=>p.filter(a=>a.ok).length/p.length>=need);
 cv.onpointerdown=e=>{if(busy||down)return;capture(cv,e);down={id:e.pointerId,p:paperPos(e)};x.beginPath();x.moveTo(...down.p);x.lineTo(down.p[0]+.1,down.p[1]);x.stroke();mark(down.p,down.p);buzz(500)};
 cv.onpointermove=e=>{if(!down||busy||e.pointerId!==down.id)return;for(const c of e.getCoalescedEvents?.()||[e]){const p=paperPos(c);x.beginPath();x.moveTo(...down.p);x.lineTo(...p);x.stroke();mark(down.p,p);down.p=p}dot();if(all()&&steps[i][1].length===1&&steps[i][1][0][2]!==1)done_()};
 /* wait for the finger to lift, so the line is finished off neatly */
 const done_=()=>{down.full=true};
 cv.onpointerup=cv.onpointercancel=e=>{if(!down||e.pointerId!==down.id)return;down=null;if(!busy){dot();if(all())next()}};
 $('help').onclick=()=>next();
 show()}

/* colour in, or draw freely */
async function colour(k,learnt){
 const blank=k==='blank',name=blank?'picture':learnt?LEARN[k][0]:NAME(k);shell(name);
 const me=st={edit:true,name,used:false,saved:false};
 const paint=mk(),live=mk(),line=mk(),px=paint.getContext('2d',{willReadFrequently:true}),lx=live.getContext('2d'),kx=line.getContext('2d',{willReadFrequently:true});
 $('paper').append(paint,live,line);
 let tool=blank?'crayon':S.lv?'crayon':'fill',col=COLOURS[blank?7:{cow:12,pig:9,duck:2,sheep:6,house:0,tractor:7,barn:0,rabbit:11,hen:1,goat:11,horse:12,sunflower:2,bee:2,dog:11,cat:13,farm:4}[k]??0],size=1,stamp=STAMPS[0],magic=!blank,down=null,hue=0,wallMask=null,undo=[];
 /* line art, turned into clear paper with dark lines */
 if(!blank){try{const im=await toImg(wrap(learnt?inkOf(k):page(k)));if(st!==me)return;kx.fillStyle='#fff';kx.fillRect(0,0,SZ,SZ);kx.drawImage(im,0,0,SZ,SZ);const d=kx.getImageData(0,0,SZ,SZ),a=d.data;wallMask=new Uint8Array(SZ*SZ);for(let i=0,j=0;i<a.length;i+=4,j++){const v=255-(a[i]*3+a[i+1]*6+a[i+2])/10,t=Math.min(255,v*1.180);a[i]=59;a[i+1]=30;a[i+2]=14;a[i+3]=t;if(t>120)wallMask[j]=1}kx.putImageData(d,0,0)}catch(e){}}
 const snap=()=>{const c=undo.length>=10?undo.shift():mk(),y=c.getContext('2d');y.clearRect(0,0,SZ,SZ);y.drawImage(paint,0,0);undo.push(c)};
 /* everything joined to one spot, up to the black lines (or a change of colour on a blank page) */
 const region=(sx,sy)=>{sx=Math.max(0,Math.min(SZ-1,sx|0));sy=Math.max(0,Math.min(SZ-1,sy|0));const m=new Uint8Array(SZ*SZ);let wallAt;
  if(wallMask){if(wallMask[sy*SZ+sx]){let f=null;for(let r=2;r<16&&!f;r+=2)for(let t=0;t<12&&!f;t++){const X=Math.round(sx+Math.cos(t*.524)*r),Y=Math.round(sy+Math.sin(t*.524)*r);if(X>=0&&Y>=0&&X<SZ&&Y<SZ&&!wallMask[Y*SZ+X])f=[X,Y]}if(!f)return null;[sx,sy]=f}wallAt=i=>wallMask[i]}
  else{const d=px.getImageData(0,0,SZ,SZ).data,o=(sy*SZ+sx)*4,A_=d[o+3]/255,c=[0,1,2].map(j=>d[o+j]*A_+255*(1-A_));wallAt=i=>{const p=i*4,a=d[p+3]/255;return Math.abs(d[p]*a+255*(1-a)-c[0])+Math.abs(d[p+1]*a+255*(1-a)-c[1])+Math.abs(d[p+2]*a+255*(1-a)-c[2])>110}}
  const s=[sy*SZ+sx];while(s.length){let i=s.pop();if(m[i]||wallAt(i))continue;const row=i-i%SZ;let l=i,r=i;while(l>row&&!m[l-1]&&!wallAt(l-1))l--;while(r<row+SZ-1&&!m[r+1]&&!wallAt(r+1))r++;let u=false,v=false;for(let j=l;j<=r;j++){m[j]=1;const a=j-SZ,b=j+SZ;if(a>=0){const f=!m[a]&&!wallAt(a);if(f&&!u)s.push(a);u=f}if(b<SZ*SZ){const f=!m[b]&&!wallAt(b);if(f&&!v)s.push(b);v=f}}}
  /* grow a little so colour tucks under the lines */
  for(let n=0;n<3;n++){const e=[];for(let i=SZ;i<SZ*SZ-SZ;i++)if(!m[i]&&(m[i-1]||m[i+1]||m[i-SZ]||m[i+SZ]))e.push(i);for(const i of e)m[i]=1}
  return m};
 const maskCanvas=(m,c)=>{const o=mk(),y=o.getContext('2d'),d=y.createImageData(SZ,SZ),a=new Uint32Array(d.data.buffer),[r,g_,b]=rgb(c),v=(255<<24|b<<16|g_<<8|r)>>>0;for(let i=0;i<m.length;i++)if(m[i])a[i]=v;y.putImageData(d,0,0);return o};
 const dab=(a,b)=>{const w=SIZES[size],d=Math.hypot(b[0]-a[0],b[1]-a[1]),t=tool==='rubber'?px:lx;t.save();
  if(tool==='rubber'){t.globalCompositeOperation='destination-out';t.lineCap='round';t.lineWidth=w*1.500;t.beginPath();t.moveTo(...a);t.lineTo(b[0]+.1,b[1]);t.stroke();t.restore();return}
  t.beginPath();const pad=w+4,x0=Math.min(a[0],b[0])-pad,y0=Math.min(a[1],b[1])-pad;t.rect(x0,y0,d+pad*2+2,d+pad*2+2);t.clip();
  if(tool==='crayon'){t.fillStyle=col[1];const n=Math.ceil(d/3)+1,q_=Math.round(w*.9)+6;for(let i=0;i<n;i++){const X=a[0]+(b[0]-a[0])*i/n,Y=a[1]+(b[1]-a[1])*i/n;for(let j=0;j<q_;j++){const r=Math.sqrt(Math.random())*w/2,h=Math.random()*6.283;t.globalAlpha=.35+Math.random()*.5;t.fillRect(X+Math.cos(h)*r-1.500,Y+Math.sin(h)*r-1.500,3+Math.random()*2,3)}}}
  else{t.lineCap='round';t.lineWidth=w;if(tool==='rainbow'){hue=(hue+d*.45+1)%360;t.strokeStyle=`hsl(${hue} 88% 58%)`}else t.strokeStyle=col[1];t.beginPath();t.moveTo(...a);t.lineTo(b[0]+.1,b[1]);t.stroke()}
  if(down?.mask){t.globalAlpha=1;t.globalCompositeOperation='destination-in';t.drawImage(down.mask,0,0)}t.restore()};
 const settle=()=>{px.drawImage(live,0,0);lx.clearRect(0,0,SZ,SZ)};
 const touched=()=>{me.used=true;me.saved=false;bits()};
 line.onpointerdown=e=>{if(down||e.button>0)return;capture(line,e);const p=paperPos(e);
  if(tool==='fill'){const m=region(...p);if(!m)return;snap();px.drawImage(maskCanvas(m,col[1]),0,0);pop();twinkle(...p);touched();return}
  if(tool==='stamp'){const im=stampImg[stamp];if(!im)return;snap();const w=[110,190,300][size];px.drawImage(im,p[0]-w/2,p[1]-w/2,w,w);if(!cry(stamp))pop();touched();return}
  snap();down={id:e.pointerId,p};if(magic&&wallMask&&tool!=='rubber'){const m=region(...p);if(m)down.mask=maskCanvas(m,'#000000')}dab(p,p);touched()};
 let n=0;
 line.onpointermove=e=>{if(!down||e.pointerId!==down.id)return;for(const c of e.getCoalescedEvents?.()||[e]){const p=paperPos(c);if(Math.hypot(p[0]-down.p[0],p[1]-down.p[1])<1.500)continue;dab(down.p,p);down.p=p}if(n++%9===0)buzz(tool==='rubber'?170:300+rnd(90),.03)};
 line.onpointerup=line.onpointercancel=e=>{if(!down||e.pointerId!==down.id)return;down=null;settle()};
 const tb=(id,label,on)=>`<button class="tb" data-t="${id}" aria-label="${label}" ${on===undefined?'':`aria-pressed="${on}"`}>${ico(id)}</button>`;
 function bits(){const u=view.querySelector('[data-t=undo]');if(u)u.disabled=!undo.length}
 const ui=()=>{$('play').style.setProperty('--c',col[1]);
  $('tools').innerHTML=TOOLS.map(t=>tb(t[0],t[1],tool===t[0])).join('')+(blank?'':tb('magic','Stay inside the lines',magic))+SIZES.map((s,i)=>`<button class="tb" data-s="${i}" aria-label="${['Small','Medium','Large'][i]}" aria-pressed="${size===i}"><i style="width:${10+i*10}px;height:${10+i*10}px"></i></button>`).join('')+tb('undo','Undo')+tb('clear','Start again')+'<button class="tb hang" data-t="hang" aria-label="Finished! Hang it on the wall">'+ico('hang')+'</button>';
  $('cols').innerHTML=tool==='stamp'?STAMPS.map(k=>`<button class="tb st" data-k="${k}" aria-label="${N(k)}" aria-pressed="${stamp===k}">${pic(k)}</button>`).join(''):COLOURS.map((c,i)=>`<button class="sw" data-c="${i}" aria-label="${c[0]}" aria-pressed="${col===c}" style="--s:${c[1]}"></button>`).join('');bits()};
 $('cols').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){stamp=b.dataset.k;speak(N(stamp))}else{col=COLOURS[+b.dataset.c];if(tool==='rubber'||tool==='rainbow')tool='crayon';speak(col[0])}ui()};
 $('tools').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
  if(b.dataset.s){size=+b.dataset.s;pop()}
  else if(t==='undo'){const c=undo.pop();if(c){px.clearRect(0,0,SZ,SZ);px.drawImage(c,0,0);splat()}}
  else if(t==='clear'){snap();px.clearRect(0,0,SZ,SZ);splat();note('All clear! Tap undo if you want it back.')}
  else if(t==='hang'){hang();return}
  else if(t==='magic'){magic=!magic;note(magic?'Magic lines on. Your colour stays inside!':'Magic lines off. Colour anywhere!')}
  else{tool=t;if(t==='stamp')STAMPS.forEach(k=>loadStamp(k).catch(()=>{}));speak(TOOLS.find(x=>x[0]===t)[1])}
  ui()};
 me.shot=()=>{if(down){down=null;settle()}const o=document.createElement('canvas');o.width=o.height=640;const y=o.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,640,640);y.drawImage(paint,0,0,640,640);y.drawImage(line,0,0,640,640);return o.toDataURL('image/jpeg',.82)};
 me.store=()=>{if(!me.used||me.saved)return 'none';if(me.slot){me.slot.d=me.shot();me.saved=true;return keep()?'ok':'full'}if(pics.length>=WMAX)return 'full';const w={n:name,d:me.shot()};pics.unshift(w);if(!keep()){pics.shift();return 'full'}me.slot=w;me.saved=true;return 'ok'};
 const hang=()=>{const r=me.store();if(r==='none'&&!me.used){note('Add some colour first!');return}if(r==='full'){note('The art wall is full. Take one picture down, then try again.');return}
  yay();confetti();if(!me.star){me.star=true;const t=S.sk.draw=S.sk.draw||[0,0];t[0]++;t[1]++;const was=Math.floor(S.stars/PER);S.stars++;const w=Math.floor(S.stars/PER)>was&&was<stickers.length?stickers[was]:'';save();note(`Beautiful! It is on your wall, and you won a star.${w?` You also won the ${w} sticker!`:''}`)}else note('Your picture on the wall is up to date!')};
 ui();q(blank?'Draw anything you like! Maybe your own farm.':learnt?`Now colour your ${name}!`:`Colour the ${name}! What colour will it be?`)}
/* leaving with unsaved colouring hangs it on the wall, so nothing is lost */
const artLeave=()=>{const s=st;st=null;return s?.store?s.store():''};
/* true when the back button was used to go from a picture to the menu */
const artBack=()=>{if(!st)return false;const r=artLeave();artMenu(r==='ok'?'I hung your picture on the wall. What next?':r==='full'?'The art wall is full, so that one was not kept. Take one down to make room.':'');return true};
addEventListener('pagehide',()=>{if(st?.store)st.store()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st?.store)st.store()});
