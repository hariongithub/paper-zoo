"use strict";
/* =====================================================================
   LITTLE KID MODE, part 2: more Find games, and open-ended Play.
   Play has no score and no wrong answers.
   ===================================================================== */
const emo=(e,size=76)=>sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"},sv("text",{x:50,y:78,"text-anchor":"middle","font-size":size},e));
const cap=w=>w[0].toUpperCase()+w.slice(1);
/* ---------- more things to find ---------- */
const SOUNDS={cow:["🐮","moo"],duck:["🦆","quack"],dog:["🐶","woof"],cat:["🐱","meow"],sheep:["🐑","baa"],pig:["🐷","oink"],lion:["🦁","roar"],frog:["🐸","ribbit"],horse:["🐴","neigh"],rooster:["🐓","cock-a-doodle-doo"],bee:["🐝","buzz"],snake:["🐍","hiss"],mouse:["🐭","squeak"],owl:["🦉","hoo hoo"]};
const GO={car:"🚗",bus:"🚌",train:"🚂",airplane:"✈️",boat:"⛵",truck:"🚚",bike:"🚲","fire truck":"🚒",tractor:"🚜",helicopter:"🚁",rocket:"🚀",ambulance:"🚑","police car":"🚓",scooter:"🛴"};
const FOODS={apple:"🍎",banana:"🍌",carrot:"🥕",strawberry:"🍓",corn:"🌽",bread:"🍞",grapes:"🍇",watermelon:"🍉",tomato:"🍅",orange:"🍊",broccoli:"🥦",cheese:"🧀",pineapple:"🍍",mango:"🥭",potato:"🥔",coconut:"🥥"};
const RIDDLES={bed:["🛏️","Where do we sleep?"],umbrella:["☂️","It is raining! What do we need?"],toothbrush:["🪥","What cleans our teeth?"],shoe:["👟","What goes on our feet?"],ball:["⚽","What can we kick?"],key:["🔑","What opens a lock?"],spoon:["🥄","What do we eat soup with?"],book:["📖","What do we read?"],
  moon:["🌙","What shines at night?"],scissors:["✂️","What cuts paper?"],soap:["🧼","What makes dirty hands clean?"],clock:["⏰","What tells us the time?"],hat:["🧢","What goes on your head?"],crayon:["🖍️","What do we color with?"],drum:["🥁","What goes boom, boom, boom?"]};
const FEEL={happy:"😀",sad:"😢",angry:"😠",sleepy:"😴",surprised:"😮",silly:"🤪",scared:"😨",sick:"🤒"};
const shadow=k=>{const s=animal(ONE.indexOf(k),0);s.querySelectorAll("polygon,circle").forEach(p=>{p.setAttribute("fill","#1b2b2a");p.style.stroke="#1b2b2a"});return s};
const sized=(k,z)=>{const s=sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"}),g=sv("g",{transform:`translate(${50-z/2} ${50-z/2}) scale(${z/204})`}),i=ONE.indexOf(k);g.append(...animal(i,i%PAPERS.length).childNodes);s.append(g);return s};
Object.assign(GAMES,{
  numbers:{name:"Numbers",items:()=>range(1,10).map(String),draw:k=>letterSvg(k,"#c93a22"),ask:k=>`Find the number ${k}!`,yes:k=>`Yes! ${k}!`,no:k=>`That is ${k}.`,cue:k=>knows(book("numbers").it[k])&&canTalk?null:letterSvg(k,"#c93a22"),icon:()=>letterSvg("3","#ffd21f")},
  sounds:{name:"Animal sounds",items:()=>Object.keys(SOUNDS),draw:k=>emo(SOUNDS[k][0]),ask:k=>`Who says ${SOUNDS[k][1]}?`,yes:k=>`Yes! The ${k} says ${SOUNDS[k][1]}!`,no:k=>`The ${k} says ${SOUNDS[k][1]}.`,icon:()=>emo("🐮")},
  go:{name:"Things that go",items:()=>Object.keys(GO),draw:k=>emo(GO[k]),ask:k=>`Find the ${k}!`,yes:k=>`Yes! ${an(k)}! Vroom!`,no:k=>`That is ${an(k)}.`,icon:()=>emo("🚒")},
  food:{name:"Food",items:()=>Object.keys(FOODS),draw:k=>emo(FOODS[k]),ask:k=>`Find the ${k}!`,yes:k=>`Yum! ${cap(k)}!`,no:k=>`That is ${k}.`,icon:()=>emo("🍓")},
  think:{name:"What do we need?",items:()=>Object.keys(RIDDLES),draw:k=>emo(RIDDLES[k][0]),ask:k=>RIDDLES[k][1],yes:k=>`Yes! The ${k}!`,no:k=>`That is the ${k}.`,icon:()=>emo("☂️")},
  feel:{name:"Feelings",items:()=>Object.keys(FEEL),draw:k=>emo(FEEL[k]),ask:k=>`Who is ${k}?`,yes:k=>`Yes! ${cap(k)}! Can you make a ${k} face?`,no:k=>`That one is ${k}.`,icon:()=>emo("😮")},
  shadows:{name:"Shadows",items:()=>ONE,draw:k=>animal(ONE.indexOf(k),ONE.indexOf(k)%PAPERS.length),ask:()=>"Whose shadow is this?",yes:k=>`Yes! It is the ${k}!`,no:k=>`That is the ${k}. Look at the shadow.`,cue:shadow,icon:()=>shadow("rabbit")},
  size:{name:"Big and small",max:4,items:()=>["biggest","smallest"],opts:(k,n)=>{const a=any(ONE);return shuffle([95,62,38,78].slice(0,Math.max(2,n))).map(z=>({k:a,z}))},right:(k,o)=>{const z=o.map(x=>x.z);return z.indexOf(k==="biggest"?Math.max(...z):Math.min(...z))},
    draw:o=>o.z?sized(o.k,o.z):sized("fox",90),ask:k=>`Find the ${k} one!`,yes:k=>`Yes! The ${k} one!`,no:()=>"Look at them all.",icon:()=>{const s=sv("svg",{viewBox:"0 0 150 100"});const a=sized("owl",95),b=sized("owl",45);b.setAttribute("x",95);b.setAttribute("y",22);[a,b].forEach(x=>{x.setAttribute("width",100);x.setAttribute("height",100)});s.append(a,b);return s}},
  odd:{name:"Which is different?",items:()=>ONE,opts:(k,n)=>{const a=any(ONE.filter(x=>x!==k)),o=Array(Math.max(3,n)-1).fill(a);o.splice(rnd(0,o.length),0,k);return o},draw:k=>animal(ONE.indexOf(k),ONE.indexOf(k)%PAPERS.length),ask:()=>"Which one is different?",yes:k=>`Yes! The ${k} is different!`,no:k=>`There are lots like that ${k}.`,icon:()=>el("div",{class:"lcount"},animal(3,3),animal(3,3),animal(7,2))}
});
GAMES.shadows.no=k=>`That is the ${k}.`;
Object.assign(LTIPS,{numbers:"Point to numbers on doors, elevators, and clocks.",sounds:"Take turns making a sound for the other person to guess.",go:"Look out of the car window and name what goes by.",food:"Name the foods while you shop or cook.",think:"Ask silly ones: \"Do we wear soap on our feet?\"",
  feel:"Name your own feeling out loud today, and ask about theirs.",shadows:"Make hand shadows with a flashlight at bedtime.",size:"Line up shoes from smallest to biggest.",odd:"Put three spoons and a fork together. Ask which one is different."});

/* ---------- sound: soft notes, made on the device ---------- */
let AC=null;
function wakeSound(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume()}catch(e){}}
function tone(f,type="triangle",len=.5,vol=.25,to){
  if(!AC)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len+.05)}catch(e){}
}
const popSound=()=>tone(420,"sine",.12,.3,900),yaySound=()=>[523,659,784].forEach((f,i)=>after(i*110,()=>tone(f)));
let raf=0;const stopPlay=()=>{cancelAnimationFrame(raf);raf=0;if(typeof stopVoice==="function")stopVoice()};
function playPage(body,speak,extra){
  stopPlay();run++;
  show(el("div",{class:"ltop"},navBtn("lbtn","Home",()=>home(),el("span",{},"🏠")),extra||null,speak?navBtn("lbtn","Say it again",()=>say(typeof speak==="function"?speak():speak),el("span",{},"🔊")):el("span",{style:"width:88px"})),body);
  if(speak)say(typeof speak==="function"?speak():speak);
}
const bigNext=(t,fn,icon="▶")=>navBtn("lbtn wide go",t,fn,el("span",{},icon));

/* ---- finger paint ---- */
function paintPlay(){
  const cv=el("canvas",{class:"lpaint","aria-label":"Painting page"}),dots=el("div",{class:"ldots"});let col="#e02d2d",hue=0,stamp=null;const on=new Map();
  const INKS=["#e02d2d","#ff8a1c","#ffd21f","#2e9e44","#2f6fe0","#8a45d0","#ff86b8","#1d1d1d","rainbow"],ST=["⭐","❤️","🌸","🐾","🚗"];
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  const pen=()=>{const g=cv.getContext("2d");g.lineCap="round";g.lineJoin="round";g.lineWidth=26*cv.width/cv.clientWidth;g.strokeStyle=col==="rainbow"?`hsl(${hue=(hue+7)%360} 85% 55%)`:col;return g};
  cv.addEventListener("pointerdown",e=>{e.preventDefault();const p=at(e);if(stamp){const g=cv.getContext("2d");g.font=90*cv.width/cv.clientWidth+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(stamp,...p);popSound();return}
    try{cv.setPointerCapture(e.pointerId)}catch(_){}on.set(e.pointerId,p);const g=pen();g.beginPath();g.moveTo(...p);g.lineTo(p[0]+.1,p[1]);g.stroke()});
  cv.addEventListener("pointermove",e=>{const a=on.get(e.pointerId);if(!a)return;const p=at(e),g=pen();g.beginPath();g.moveTo(...a);g.lineTo(...p);g.stroke();on.set(e.pointerId,p)});
  ["pointerup","pointercancel"].forEach(t=>cv.addEventListener(t,e=>on.delete(e.pointerId)));
  const blank=()=>{const g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,cv.width,cv.height)};
  const paint=()=>dots.replaceChildren(...INKS.map(c=>{const b=el("button",{type:"button",class:"ldot"+(c===col&&!stamp?" on":""),"aria-label":c==="rainbow"?"rainbow":COLORS.find(x=>x[1]===c)?.[0]||"black",style:"background:"+(c==="rainbow"?"conic-gradient(red,orange,yellow,green,blue,violet,red)":c),onclick:()=>{col=c;stamp=null;paint();say(b.getAttribute("aria-label"))}});return b}),
    ...ST.map(s=>el("button",{type:"button",class:"ldot st"+(stamp===s?" on":""),"aria-label":"Stamp "+s,onclick:()=>{stamp=s;paint()}},s)));
  playPage(el("div",{class:"stack"},cv,dots),"Paint with your fingers!",navBtn("lbtn","New page",()=>{blank();say("A new page!")},el("span",{},"📄")));
  const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=r.width*d;cv.height=r.height*d;blank();paint();
}
/* ---- color an animal, one fold at a time ---- */
function colorPlay(i=rnd(0,7)){
  const A=ANIMALS[i],cols=COLORS.slice(0,8);let col=cols[0];const left=new Set(range(0,9)),s=sv("svg",{viewBox:"0 0 204 200",class:"lcolor"}),dots=el("div",{class:"ldots"});let done=false;
  A.p.forEach(([pts],n)=>{const g=sv("polygon",{points:pts,fill:"#fff",stroke:"#15302e","stroke-width":2.5,"stroke-linejoin":"round"});
    g.addEventListener("pointerdown",()=>{g.setAttribute("fill",col[1]);left.delete(n);tone(330+n*40,"triangle",.25);if(!left.size&&!done){done=true;yaySound();after(500,()=>say(`You colored the ${ONE[i]}! It is beautiful!`))}});s.append(g)});
  A.e.forEach(([x,y])=>s.append(sv("circle",{cx:x,cy:y,r:6,fill:"#15302e","pointer-events":"none"})));
  const paint=()=>dots.replaceChildren(...cols.map(c=>el("button",{type:"button",class:"ldot"+(c===col?" on":""),"aria-label":c[0],style:"background:"+c[1],onclick:()=>{col=c;paint();say(c[0])}})));
  paint();playPage(el("div",{class:"stack",style:"justify-items:center"},s,dots),`Color the ${ONE[i]}!`,bigNext("Next animal",()=>colorPlay((i+1)%8)));
}
/* ---- animal band ---- */
function bandPlay(){
  const N=[262,294,330,392,440,523,587,659],W=["triangle","sine","triangle","square"];let song=[],busy=false;
  const hit=i=>{tone(N[i],W[i%4],.55,W[i%4]==="square"?.09:.28);const b=bs[i];b.classList.remove("bop");void b.offsetWidth;b.classList.add("bop")};
  const bs=ONE.map((k,i)=>tapBtn("lnote",k+" note",()=>{hit(i);if(!busy){song.push([i,Date.now()]);song=song.slice(-40)}},animal(i,i%PAPERS.length)));
  const again=()=>{if(!song.length||busy)return say("Tap the animals first!");busy=true;const t0=song[0][1];let last=0,shift=0,prev=t0;
    song.forEach(([i,t])=>{shift+=Math.max(0,t-prev-900);prev=t;last=t-t0-shift;after(last,()=>hit(i))});after(last+700,()=>{busy=false;song=[];say("What a great song!")})};
  playPage(el("div",{class:"lband"},bs),"Tap the animals to make music!",bigNext("Play my song",again,"🎵"));
}
/* ---- bubbles: every pop says a word ---- */
function bubblePlay(){
  const box=el("div",{class:"lbub"}),B=[];const pool=()=>{const r=Math.random();
    if(r<.25){const c=any(COLORS.slice(0,7));return[c[0],null,c[1]]}if(r<.45){const k=any(Object.keys(GAMES.numbers.items()));return[String(+k+1),letterSvg(String(+k+1)),null]}
    if(r<.65){const l=any(GAMES.letters.items().slice(0,12));return[l,letterSvg(l),null]}const m=any([SOUNDS,GO,FOODS]),k=any(Object.keys(m));return[k,emo(Array.isArray(m[k])?m[k][0]:m[k]),null]};
  const make=(b,first)=>{const[w,pic,c]=pool(),z=rnd(110,170);b.z=z;b.x=Math.random()*Math.max(1,box.clientWidth-z);b.y=first?Math.random()*box.clientHeight:box.clientHeight+rnd(10,260);b.v=rnd(28,60);b.p=Math.random()*6;b.dead=false;
    b.e.className="lbubble";b.e.style.width=b.e.style.height=z+"px";b.e.style.background=c?c:"";b.e.setAttribute("aria-label",w);b.e.replaceChildren(...(pic?[pic]:[]));b.w=w};
  for(let i=0;i<8;i++){const b={};b.e=tapBtn("lbubble","",()=>{if(b.dead)return;b.dead=true;popSound();say(b.w+"!");b.e.classList.add("popped");after(350,()=>make(b))});B.push(b);box.append(b.e)}
  playPage(box,"Pop the bubbles!");B.forEach(b=>make(b,true));
  let t0=performance.now();const slow=matchMedia("(prefers-reduced-motion:reduce)").matches?.4:1;
  const tick=t=>{const d=Math.min(.05,(t-t0)/1000);t0=t;for(const b of B){if(!b.dead){b.y-=b.v*d*slow;if(b.y<-b.z)make(b)}b.e.style.transform=`translate(${b.x+Math.sin(t/900+b.p)*14*slow}px,${b.y}px)`}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
}
/* ---- feed the animal ---- */
const MENU={0:["strawberry","strawberries","🍓"],2:["corn cob","corn cobs","🌽"],3:["carrot","carrots","🥕"],4:["leaf","leaves","🌿"],5:["leaf","leaves","🥬"],6:["flower","flowers","🌸"],7:["apple","apples","🍎"]};
function feedPlay(last=-1){
  const i=any(Object.keys(MENU).map(Number).filter(x=>x!==last)),[one,many,pic]=MENU[i],n=rnd(1,5),ask=`The ${ONE[i]} is hungry! Give it ${NUMS[n]} ${n===1?one:many}!`;let fed=0;
  const z=el("div",{class:"lfeed"},animal(i,i%PAPERS.length)),num=el("div",{class:"lnum","aria-live":"polite"}," ");
  const bs=range(1,n+2).map(()=>tapBtn("lsnack",one,b=>{if(b.disabled||fed>=n)return;b.disabled=true;b.classList.add("gone");fed++;num.textContent=fed;tone(300+fed*60,"sine",.18,.3);z.classList.remove("bop");void z.offsetWidth;z.classList.add("bop");
    if(fed<n)say(NUMS[fed]);else{say(`${NUMS[fed]}! Yum yum! The ${ONE[i]} is full!`);after(500,yaySound);after(3200,()=>feedPlay(i))}},emo(pic)));
  playPage(el("div",{class:"stack",style:"justify-items:center"},z,num,el("div",{class:"lsnacks"},bs)),ask);
}
/* ---- put the shapes in their holes ---- */
function puzzlePlay(n=3){
  const ks=shuffle(Object.keys(SHAPES3).filter(k=>k!=="oval"&&k!=="rectangle").concat("rectangle")).slice(0,n),cols=shuffle(COLORS.slice(0,7));let left=n;
  const holes=ks.map(k=>{const h=el("div",{class:"lhole","data-k":k},shapeSvg(SHAPES3[k],"#0f4643"));return h});
  const bits=shuffle(ks).map(k=>{const c=cols[ks.indexOf(k)],b=el("button",{type:"button",class:"lbit","aria-label":c[0]+" "+k},shapeSvg(SHAPES3[k],c[1]));let s=null;
    const fit=h=>{b.style.transform="";b.disabled=true;b.classList.add("gone");h.replaceChildren(shapeSvg(SHAPES3[k],c[1]));h.classList.add("in");tone(600);say(`${c[0]} ${k}!`);if(!--left){after(900,()=>{yaySound();say("You did the puzzle!")});after(3000,()=>puzzlePlay(Math.min(6,n+1)))}};
    b.addEventListener("pointerdown",e=>{if(b.disabled)return;s=[e.clientX,e.clientY];b.classList.add("held");try{b.setPointerCapture(e.pointerId)}catch(_){}});
    b.addEventListener("pointermove",e=>{if(s)b.style.transform=`translate(${e.clientX-s[0]}px,${e.clientY-s[1]}px) scale(1.08)`});
    const drop=e=>{if(!s)return;s=null;b.classList.remove("held");const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;b.style.transform="";
      const h=holes.find(h=>{const q=h.getBoundingClientRect();return Math.hypot(q.left+q.width/2-cx,q.top+q.height/2-cy)<q.width*.62});if(!h)return;
      if(h.dataset.k===k)fit(h);else{b.classList.remove("no");void b.offsetWidth;b.classList.add("no");say(`That is the ${h.dataset.k} hole.`)}};
    b.addEventListener("pointerup",drop);b.addEventListener("pointercancel",()=>{s=null;b.style.transform="";b.classList.remove("held")});
    b.addEventListener("click",e=>{if(e.detail===0&&!b.disabled)fit(holes[ks.indexOf(k)])});return b});        // keyboard and screen readers
  playPage(el("div",{class:"stack",style:"gap:36px"},el("div",{class:"lholes"},holes),el("div",{class:"lholes"},bits)),"Drag each shape into its hole!");
}
/* ---- peekaboo: which box is it hiding in? ---- */
function peekPlay(streak=0,last=-1){
  const i=any(range(0,7).filter(x=>x!==last)),swaps=Math.min(4,Math.floor(streak/2));let at=rnd(0,2),ready=false,miss=false;const pos=[0,1,2];
  const box=range(0,2).map(k=>{const b=tapBtn("lbox","Box",()=>{if(!ready)return;
    if(k===at){ready=false;b.classList.add("open");yaySound();say(`Peekaboo! You found the ${ONE[i]}!`);after(2600,()=>peekPlay(miss?streak:streak+1,i))}
    else{miss=true;b.classList.remove("no");void b.offsetWidth;b.classList.add("no");say("Not in there!")}},el("span",{class:"lid"},emo("🎁",84)),el("span",{class:"who"},k===at?animal(i,i%PAPERS.length):""));return b});
  const place=()=>box.forEach((b,k)=>b.style.left=pos[k]*33.4+"%");place();box[at].classList.add("open");
  playPage(el("div",{class:"lpeek"},box),()=>ready?`Where is the ${ONE[i]}?`:`Watch the ${ONE[i]}!`);
  after(1900,()=>box[at].classList.remove("open"));
  let t=2600;for(let s=0;s<swaps;s++){after(t,()=>{const[a,b]=shuffle([0,1,2]);[pos[a],pos[b]]=[pos[b],pos[a]];place();tone(260,"sine",.2,.2,380)});t+=900}
  after(t,()=>{ready=true;say(`Where is the ${ONE[i]}?`)});
}
/* ---- move your body ---- */
const MOVES=[["🐰","Hop like a bunny!","hop"],["🐘","Stomp like an elephant!","stomp"],["🦋","Flap your wings like a butterfly!","flap"],["🦒","Stretch up tall like a giraffe!","tall"],["🐸","Jump like a frog!","hop"],["🦩","Stand on one foot like a flamingo!","sway"],["🐍","Wiggle like a snake!","sway"],["🐻","Walk slowly like a bear!","stomp"],["🐭","Tiptoe like a quiet mouse!","sway"],["🌪️","Spin around one time!","spin"],["⛄","Freeze like a snowman!",""],["🐧","Waddle like a penguin!","sway"],["🐵","Swing your arms like a monkey!","flap"],["🧘","Sit down and take a big, slow breath.","tall"]];
function movePlay(order=shuffle(MOVES.slice(0,-1)).slice(0,6).concat([MOVES[MOVES.length-1]]),n=0){
  if(n>=order.length)return movePlay();
  const[e,t,m]=order[n];
  playPage(el("div",{class:"lmove"},el("div",{class:"mv "+m},emo(e,84)),el("p",{class:"mat-text"},t),bigNext("Next move",()=>movePlay(order,n+1))),t);
}
/* ---- goodnight zoo: a calm way to stop ---- */
function nightPlay(){
  const pick=shuffle(range(0,7)).filter(i=>i!==6).slice(0,6);let awake=pick.length;
  const moon=el("div",{class:"lmoon"},emo("🌙")),end=el("p",{class:"mat-text",style:"text-align:center;font-size:30px;min-height:46px"},"");
  const bs=pick.map(i=>{const b=tapBtn("lsleep",ONE[i],()=>{if(b.classList.contains("zz"))return say("Shh.");b.classList.add("zz");
    b.querySelectorAll("circle").forEach(c=>c.replaceWith(sv("path",{d:`M${+c.getAttribute("cx")-7} ${c.getAttribute("cy")}q7 7 14 0`,fill:"none",stroke:"#15302e","stroke-width":3,"stroke-linecap":"round"})));
    tone(392-awake*14,"sine",.9,.15);say(`Good night, ${ONE[i]}.`);if(!--awake)after(2400,()=>{page.classList.add("dark");end.textContent="Good night, "+S.name+".";say(`Everyone is asleep. Good night, ${S.name}. Time to rest.`)})},animal(i,i%PAPERS.length));return b});
  const page=el("div",{class:"lnight"},moon,el("div",{class:"lsleepers"},bs),end);playPage(page,"The animals are sleepy. Tap each one to say good night.");
}
/* ---- shlokas for little ones: just listen ---- */
async function littleListen(){
  run++;const r=run,have=new Set([...await vkeys(),...VOICE_FILES]),L=[...SHLOKAS,...CHALISA].filter(v=>have.has(v.id));if(r!==run)return;
  const bs=L.map(v=>{const b=tapBtn("lsleep lampb",vname(v),async()=>{bs.forEach(x=>x.classList.remove("win"));b.classList.add("win");await playVoice(v.id,1,()=>b.classList.remove("win"))},lampSvg(true));b.append(el("span",{class:"mat-text"},vname(v)));return b});
  playPage(L.length?el("div",{class:"lsleepers"},bs):el("p",{class:"card"},"There are no recordings yet. A grown-up can add them in For grown-ups, Settings, Record the shlokas."),L.length?"Tap a lamp to listen.":"Ask a grown-up to record the shlokas.");
}
const PLAYS=[
  {name:"Paint",icon:()=>emo("🎨"),go:paintPlay},{name:"Bubbles",icon:()=>emo("🫧"),go:bubblePlay},{name:"Animal band",icon:()=>emo("🥁"),go:bandPlay},
  {name:"Feed me",icon:()=>el("div",{class:"lcount"},animal(3,3),emo("🥕")),go:()=>feedPlay()},{name:"Peekaboo",icon:()=>emo("🎁"),go:()=>peekPlay()},{name:"Color me",icon:()=>animal(7,2),go:()=>colorPlay()},
  {name:"Shape puzzle",icon:()=>GAMES.shapes.icon(),go:()=>puzzlePlay()},{name:"Move with me",icon:()=>emo("🐸"),go:()=>movePlay()},{name:"Goodnight Zoo",icon:()=>emo("🌙"),go:nightPlay}];
