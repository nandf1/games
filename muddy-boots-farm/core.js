/* State, sound, speech and the two touch engines: hands() to rub or tap, drop() to drag. */
const F={cow:'Cows have one big stomach with four parts, to help them digest grass.',pig:'Pigs roll in mud to stay cool. Mud works like sunscreen too!',sheep:'A sheep grows a thick woolly coat. Farmers give it a haircut, called shearing.',hen:'A hen can lay an egg almost every day.',duck:'Duck feathers are oily, so water rolls right off.',horse:'Horses can sleep standing up!',goat:'Goats are brilliant climbers and very curious.',bee:'Bees visit flowers and turn the nectar into honey.',
carrot:'We eat the root of the carrot plant. It grows under the soil.',tomato:'A tomato is a fruit, because it has seeds inside.',corn:'Each piece of corn is a seed. An ear of corn has hundreds!',potato:'Potatoes grow under the ground on special stems.',wheat:'Wheat seeds are ground into flour to make bread.',sunflower:'Young sunflowers turn to follow the sun across the sky.',egg:'Baby chicks grow inside some eggs and peck their way out.',honey:'A bee makes only a tiny drop of honey in its whole life.'};

Object.assign(F,{dog:'Farm dogs can help to round up the sheep.',cat:'Farm cats keep mice away from the grain.',rabbit:'A rabbit’s teeth never stop growing, so it loves to chew.',tractor:'A tractor’s big back wheels stop it sinking in the mud.'});
const stickers=Object.keys(F),PER=4;
const N=k=>k[0].toUpperCase()+k.slice(1);
const GAMES={draw:['Art barn','Drawing shapes, holding a pencil, colours and imagination','barn'],wash:['Animal salon','Self-care habits: washing, hair, teeth and nails','yard'],milk:['Milk the cow','Counting, full and empty, what milk makes','barn'],shear:['Woolly sheep','Mixing colours and finishing patterns','meadow'],tractor:['Tractor tracks','Early writing: lines, numbers and letters','field'],feed:['Hungry pets','What animals eat','barn'],honey:['Busy bee','Colours, number order, counting in steps','garden'],eggs:['Count eggs','Counting, adding, taking away, sharing','coop'],grow:['Grow food','What a plant needs, in order','field'],hands:['Wash hands','The steps of good handwashing','yard'],sounds:['Who said moo?','Listening and first reading','meadow'],gives:['Who made it?','Where food and wool come from','shop'],spell:['Mud spelling','Letters, first sounds and spelling','mud']};
const HANDSON=['wash','milk','shear','tractor','honey','hands','feed','grow'];
const LV=[['Little','3 to 4'],['Middle','5 to 6'],['Big','7 to 8']];
const $=i=>document.getElementById(i),view=$('view');
let S={stars:0,lv:0,snd:true,sk:{}},g=null;
const KEY='dirty-farm-1'; /* older name, kept so saved stars still load */
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}bar()};
const rnd=n=>Math.floor(Math.random()*n);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(all,ans,not=[])=>mix([ans,...mix(all.filter(x=>x!==ans&&!not.includes(x))).slice(0,S.lv+1)]);

/* ---------- sound ---------- */
let ac;
const audio=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const tone=(seq,type='triangle',vol=.16)=>{if(!S.snd)return;try{audio();let t=ac.currentTime;for(const [f,d,to] of seq){const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d);t+=d*.75}}catch(e){}};
const yay=()=>tone([[523,.14],[659,.14],[784,.14],[1047,.34]]),splat=()=>tone([[190,.22,60]],'sawtooth',.1),pop=()=>tone([[420,.09,760]],'sine'),buzz=(f,d=.05)=>tone([[f,d,f*.7]],'sine',.1);
/* animal voices: a buzzy tone, bent and filtered. f = pitch points over d seconds, am = wobble */
const VOICE={cow:{f:[125,165,150,105],d:1.300,lp:620},pig:{f:[210,330,170],d:.22,lp:1100,n:3},sheep:{f:[330,350,300],d:.95,lp:1500,am:9},goat:{f:[430,460,390],d:.8,lp:1900,am:11},horse:{f:[950,1100,700,380],d:1.200,lp:2400,am:13},duck:{f:[330,270,220],d:.17,lp:1500,n:3},hen:{f:[520,900,560],d:.11,lp:2200,n:4},bee:{f:[185,215,190,220],d:1.100,lp:1300,am:27},dog:{f:[260,330,120],d:.17,lp:1000,n:2},cat:{f:[480,780,700,420],d:.8,lp:1900},rabbit:{f:[900,1200],d:.06,lp:3000,n:3}};
const cry=k=>{const v=VOICE[k];if(!S.snd||!v)return 0;try{audio();for(let i=0;i<(v.n||1);i++){const t=ac.currentTime+.03+i*(v.d+.09),o=ac.createOscillator(),l=ac.createBiquadFilter(),a=ac.createGain();o.type='sawtooth';v.f.forEach((f,j)=>j?o.frequency.linearRampToValueAtTime(f,t+v.d*j/(v.f.length-1)):o.frequency.setValueAtTime(f,t));l.type='lowpass';l.frequency.value=v.lp;l.Q.value=5;a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(.2,t+v.d*.18);a.gain.setValueAtTime(.2,t+v.d*.7);a.gain.linearRampToValueAtTime(.001,t+v.d);
 if(v.am){const w=ac.createOscillator(),wg=ac.createGain();w.frequency.value=v.am;wg.gain.value=.11;w.connect(wg).connect(a.gain);w.start(t);w.stop(t+v.d)}
 o.connect(l).connect(a).connect(ac.destination);o.start(t);o.stop(t+v.d+.02)}}catch(e){}return ((v.n||1)*(v.d+.09))*1000};
const talk=on=>document.querySelector('.mas>svg')?.classList.toggle('talk',on);
let later=0;
const hush=()=>{clearTimeout(later);talk(false);try{speechSynthesis.cancel()}catch(e){}};
const speak=(t,then)=>{hush();const end=()=>{talk(false);then&&(later=setTimeout(then,500))};
 const guess=()=>later=setTimeout(end,900+t.length*62);
 if(!S.snd){if(then)guess();return}
 try{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;u.pitch=1.25;let done=false;const once=()=>{if(!done&&later===mine){done=true;clearTimeout(later);end()}};u.onstart=()=>talk(true);u.onend=once;const mine=later=setTimeout(end,2500+t.length*110);speechSynthesis.speak(u)}catch(e){guess()}};
const SPK='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>';
function bar(){$('stars').textContent=S.stars;$('sound').setAttribute('aria-pressed',S.snd);$('sound').innerHTML=S.snd?SPK:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6m0-6l-6 6" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>'}

/* ---------- game shell ---------- */
const LEN={wash:8,milk:4,shear:4,tractor:4,honey:4};
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4l9 8-9 8"/></svg>';
function start(id,keep){hush();if(id==='draw'){g={id};return artMenu()}g=keep||{id,i:0,ok:0};ask()}
function ask(){
 hush();g.clean=true;g.done=false;const n=LEN[g.id]||5;
 if(g.i>=n)return finish(n);
 view.innerHTML=`<section id="play">${scene(GAMES[g.id][2])}<div class="ask"><button id="again" class="mas" aria-label="Say it again">${mascot}</button><p id="q" aria-live="polite"></p></div><div class="dots" role="img" aria-label="Step ${g.i+1} of ${n}">${[...Array(n)].map((_,i)=>`<i class="${i<g.i?'on':''}"></i>`).join('')}</div><div class="stage" id="stage"></div><div class="tray" id="tray"></div><div class="foot" id="say"></div></section>`;
 PLAY[g.id]();
}
let line='';
const q=(t,s=t)=>{$('q').textContent=t;line=s;speak(s)};
const note=(t,s=t,then)=>{$('q').textContent=t;speak(s,then)};
const confetti=()=>{const c=['#ffc72e','#e4553f','#4fb3e0','#7ed34f','#f9a9b4','#b792e4'];for(let i=0;i<26;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`background:${c[i%6]};--x:${(Math.random()-.5)*620}px;--y:${-60-Math.random()*220+(i%3)*190}px`;$('play').append(e);setTimeout(()=>e.remove(),1250)}};
function wrong(b,hint){g.clean=false;splat();if(b){b.classList.remove('bad');void b.getBoundingClientRect();b.classList.add('bad')}note(hint)}
function right(t){if(g.done)return;g.done=true;yay();confetti();
 const k=S.sk[g.id]=S.sk[g.id]||[0,0];k[1]++;if(g.clean){k[0]++;g.ok++}
 const was=Math.floor(S.stars/PER);S.stars++;if(Math.floor(S.stars/PER)>was&&was<stickers.length)g.won=stickers[was];save();
 $('play').querySelectorAll('.dots i')[g.i].classList.add('on');g.i++;
 const me=g,step=g.i,b=document.createElement('button');b.className='go';b.id='next';b.setAttribute('aria-label','Next');b.innerHTML=ARROW;$('say').append(b);b.focus({preventScroll:true});
 note(t,t,HANDSON.includes(g.id)?()=>{if(g===me&&g.i===step&&$('next')===b)ask()}:null)}
function choices(o,ans,html,hint,fact,after){
 $('tray').innerHTML=o.map(k=>`<button class="opt" data-k="${k}">${html(k)}</button>`).join('');
 $('tray').onclick=e=>{const b=e.target.closest('.opt');if(!b||g.done||b.disabled)return;
  if(b.dataset.k===String(ans)){b.classList.add('good');after?.();right(fact)}else{wrong(b,hint);b.disabled=true}}}
const cardOf=k=>pic(k)+`<span>${N(k)}</span>`;
const fresh=a=>{g.used=g.used||[];let l=a.filter(x=>!g.used.includes(x));if(!l.length){g.used=[];l=a}const x=l[rnd(l.length)];g.used.push(x);return x};
const ENDS={wash:['Squeaky clean!',()=>`The ${g.pet} is clean from nose to toes.`,'Next animal'],shear:['Cosy jumper!',()=>'The sheep loves the jumper you made from its own wool.'],milk:['Moo-llelujah!',()=>'Fresh milk for the whole farm.'],tractor:['Super driver!',()=>'You drew all those tracks yourself.'],honey:['Sweet work!',()=>'The bees filled the jar with honey.'],hands:['Germ free!',()=>'Wash your hands before you eat and after you play.'],feed:['Full tummies!',()=>'Everyone got the right dinner.']};
function finish(n){
 hush();yay();const w=g.won,e=ENDS[g.id],photo=g.id==='wash'?pet(g.pet,1,g.wear||{}):g.id==='shear'&&g.knit?sheepBody+jumper(g.knit)+sheepHead:'';
 view.innerHTML=`<section id="play">${scene(GAMES[g.id][2])}<div class="end">${photo?`<svg class="photo live" viewBox="0 -30 200 230">${photo}</svg>`:pic(w||{milk:'milk',tractor:'tractor',honey:'honey',hands:'soap',feed:'rabbit',maze:'chick',jigsaw:'tractor',memory:'duck',catch:'apple',band:'xylo',kitchen:'pizza'}[g.id]||'pig','bob live')}<h2>${e?e[0]:w?'New sticker!':'Muddy marvellous!'}</h2><p>${e?e[1]():`You finished ${GAMES[g.id][0]}.`} You won ${n} stars${w?` and a ${w} sticker`:''}!</p><div class="row"><button class="go" id="replay">${e?.[2]||'Play again'}</button><button class="go alt" id="tofarm">Farm</button></div></div></section>`;
 confetti();speak(`${e?e[0]+' '+e[1]():'Muddy marvellous! You did it!'}${w?` You won a new sticker: the ${w}!`:''}`)}

/* ---------- touch engines ---------- */
const puffer=pad=>(x,y,txt,here)=>{const m=pad.getScreenCTM(),b=$('stage').getBoundingClientRect(),i=document.createElement('i');i.className=txt?'joy':'bub';if(txt){$('stage').querySelector('.joy')?.remove();i.textContent=txt}else i.style.setProperty('--dx',rnd(60)-30+'px');const side=txt&&!here;i.style.left=side?'20%':x*m.a+m.e-b.left-10+'px';i.style.top=side?'22%':y*m.d+m.f-b.top-10+'px';$('stage').append(i);setTimeout(()=>i.remove(),1050)};
const svgPos=(pad,e)=>{const m=pad.getScreenCTM();return[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]};
const wiggle=el=>{if(!el)return;el.classList.remove('wig');void el.getBoundingClientRect();el.classList.add('wig')};
const capture=(pad,e)=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){}};
function hands(o){
 /* o: vb, art, top, t:[{x,y}], look(t,i)->svg, tool, r, need, tap, drag:{x,y}, joy, done */
 const me=g,step=g.i,t=o.t.map(p=>({...p,p:0}));let last=null,n=0,over=false,held=-1;
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="${o.vb}" role="img" aria-label="${line}"><g id="body">${o.art}</g>${t.map((p,i)=>`<g class="tg" data-i="${i}">${o.look(p,i)}</g>`).join('')}<g pointer-events="none">${o.top||''}</g></svg>${o.tool?`<div class="tool idle" id="tool">${pic(o.tool)}</div>`:''}<div class="meter"><i id="meter"></i></div>`;
 $('tray').className='tray';$('tray').innerHTML='<button class="go alt" id="help">Help me</button>';$('tray').onclick=null;
 const pad=$('pad'),tool=$('tool'),el=[...pad.querySelectorAll('.tg')],puff=puffer(pad);
 const show=i=>{el[i].innerHTML=o.look(t[i],i)};
 const check=()=>{$('meter').style.width=t.reduce((a,p)=>a+p.p,0)/t.length*100+'%';if(!over&&t.every(p=>p.p>=1)){over=true;tool?.classList.add('gone');pad.style.pointerEvents='none';$('tray').innerHTML='';setTimeout(()=>{if(g===me&&g.i===step&&$('pad')===pad)o.done()},o.wait||500)}};
 const finish1=i=>{t[i].p=1;show(i);el[i].classList.add('ok');buzz(500+50*i,.1);const c=t.filter(p=>p.p>=1).length;if(o.count)speak(String(c));if(o.joy&&c%4===2){puff(0,0,o.joy[rnd(o.joy.length)]);wiggle($('body'))}check()};
 const hit=(x,y,d)=>t.forEach((p,i)=>{if(p.p<1&&Math.hypot(p.x-x,p.y-y)<o.r){if(o.tap)return finish1(i);p.p=Math.min(1,p.p+d/o.need);if(p.p>=1)finish1(i);else show(i)}});
 const carry=e=>{if(!tool)return;const b=$('stage').getBoundingClientRect();tool.classList.remove('idle');tool.style.left=e.clientX-b.left+'px';tool.style.top=e.clientY-b.top+'px'};
 pad.onpointerdown=e=>{if(over)return;capture(pad,e);last=svgPos(pad,e);
  if(o.drag){held=-1;let best=o.r;t.forEach((p,i)=>{const d=Math.hypot(p.x-last[0],p.y-last[1]);if(p.p<1&&d<best){best=d;held=i}});return}
  carry(e);hit(...last,o.need*.15);check()};
 pad.onpointermove=e=>{if(!last||over)return;const c=svgPos(pad,e);
  if(o.drag){if(held<0)return;const p=t[held];p.x=c[0];p.y=c[1];show(held);if(Math.hypot(p.x-o.drag.x,p.y-o.drag.y)<20){const i=held;held=-1;puff(o.drag.x,o.drag.y,'Munch!',1);splat();wiggle($('body'));finish1(i)}return}
  carry(e);const d=Math.hypot(c[0]-last[0],c[1]-last[1]),k=Math.max(1,Math.ceil(d/(o.r*.6)));for(let i=1;i<=k;i++)hit(last[0]+(c[0]-last[0])*i/k,last[1]+(c[1]-last[1])*i/k,d/k);last=c;
  if(n++%4===0){if(!o.dry)puff(c[0]+rnd(16)-8,c[1]);buzz(260+rnd(120))}check()};
 pad.onpointerup=pad.onpointercancel=()=>{last=null;held=-1};
 $('help').onclick=()=>{const i=t.findIndex(p=>p.p<1);if(i>=0){if(o.drag){t[i].x=o.drag.x;t[i].y=o.drag.y}finish1(i)}}}
/* drag one thing to the right place. o: vb, art, item, at:[x,y], zones:[{k,x,y}], ans, r, yes(z), no(z) */
function drop(o){
 let pos=[...o.at],held=false,over=false;const me=g,step=g.i;
 $('stage').innerHTML=`<svg class="pad" id="pad" viewBox="${o.vb}" role="img" aria-label="${line}">${o.art}<g id="item"><g class="hint">${o.item}</g></g></svg>`;
 $('tray').className='tray';$('tray').innerHTML='<button class="go alt" id="help">Help me</button>';$('tray').onclick=null;
 const pad=$('pad'),it=$('item'),puff=puffer(pad),put=()=>it.setAttribute('transform',`translate(${pos[0]} ${pos[1]})`);put();
 const land=z=>{if(over)return;if(z.k===o.ans){over=true;it.remove();$('tray').innerHTML='';puff(z.x,z.y,o.yum||'Yum!',1);wiggle($('z_'+z.k));setTimeout(()=>{if(g===me&&g.i===step&&$('pad')===pad)o.yes(z)},600)}else{puff(z.x,z.y,o.yuck||'Yuck!',1);g.clean=false;splat();wiggle($('z_'+z.k));note(o.no(z));pos=[...o.at];held=false;put()}};
 pad.onpointerdown=e=>{if(over)return;capture(pad,e);const c=svgPos(pad,e);held=Math.hypot(c[0]-pos[0],c[1]-pos[1])<(o.grab||60);if(held)pop()};
 pad.onpointermove=e=>{if(!held||over)return;pos=svgPos(pad,e);put()};
 pad.onpointerup=pad.onpointercancel=()=>{if(!held||over)return;held=false;const z=o.zones.map(z=>[z,Math.hypot(z.x-pos[0],z.y-pos[1])]).sort((a,b)=>a[1]-b[1])[0];if(z[1]<o.r)land(z[0]);else{pos=[...o.at];put()}};
 $('help').onclick=()=>land(o.zones.find(z=>z.k===o.ans))}
