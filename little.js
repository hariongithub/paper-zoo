"use strict";
/* =====================================================================
   LITTLE KID MODE (about age 3-4)
   Everything is spoken. Big targets. A wrong tap gets a friendly nudge and
   more help, never a fail. Five short rounds fold one animal.
   To add an item, add a line to one of the lists below. New items join
   a few at a time, in the order listed.
   ===================================================================== */
const COLORS=[["red","#e02d2d"],["blue","#2f6fe0"],["yellow","#ffd21f"],["green","#2e9e44"],["orange","#ff8a1c"],["purple","#8a45d0"],["pink","#ff86b8"],["brown","#8a5a34"],["black","#1d1d1d"],["white","#ffffff"]];
const SHAPES3={circle:'<circle cx="50" cy="50" r="40"/>',square:'<rect x="13" y="13" width="74" height="74"/>',triangle:'<path d="M50 10L92 86H8Z"/>',star:'<path d="M50 5L63 36L96 39L71 61L79 94L50 76L21 94L29 61L4 39L37 36Z"/>',
  heart:'<path d="M50 90C-6 52 10 12 33 12C43 12 49 20 50 27C51 20 57 12 67 12C90 12 106 52 50 90Z"/>',rectangle:'<rect x="5" y="27" width="90" height="46"/>',oval:'<ellipse cx="50" cy="50" rx="46" ry="29"/>',diamond:'<path d="M50 5L84 50L50 95L16 50Z"/>'};
const PLURAL=["foxes","whales","birds","rabbits","fish","turtles","butterflies","owls"];
const ONE=["fox","whale","bird","rabbit","fish","turtle","butterfly","owl"];
const NUMS=["zero","one","two","three","four","five","six","seven","eight","nine","ten"];
const LETTERS=[..."SAMTOBECRPNIDHLFGUKJWYVXZQ"];
const an=w=>(/^[aeiou]/.test(w)?"an ":"a ")+w;
const shapeSvg=(inner,fill)=>{const s=sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"});const g=sv("g",{fill,stroke:"#15302e","stroke-width":3,"stroke-linejoin":"round"});g.innerHTML=inner;s.append(g);return s};
const letterSvg=(c,fill="#15302e")=>sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"},sv("text",{x:50,y:82,"text-anchor":"middle","font-size":92,"font-weight":700,"font-family":'Futura,"Century Gothic","Trebuchet MS",sans-serif',fill},c));

/* each game: items in teaching order, how to draw one, and what to say */
const GAMES={
  colors:{name:"Colors",items:()=>COLORS.map(c=>c[0]),draw:k=>shapeSvg(SHAPES3.circle,COLORS.find(c=>c[0]===k)[1]),
    ask:k=>`Find ${k}!`,yes:k=>`Yes! ${k}!`,no:k=>`That is ${k}.`,icon:()=>shapeSvg('<circle cx="32" cy="36" r="24" fill="#e02d2d"/><circle cx="68" cy="36" r="24" fill="#2f6fe0"/><circle cx="50" cy="68" r="24" fill="#ffd21f"/>',"none")},
  count:{name:"Counting"},
  animals:{name:"Animals",items:()=>ONE,draw:k=>{const i=ONE.indexOf(k);return animal(i,i%PAPERS.length)},ask:k=>`Where is the ${k}?`,yes:k=>`Yes! ${an(k)}!`,no:k=>`That is ${an(k)}.`,icon:()=>animal(4,4)},
  shapes:{name:"Shapes",items:()=>Object.keys(SHAPES3),draw:k=>shapeSvg(SHAPES3[k],"#ff8a1c"),ask:k=>`Find the ${k}!`,yes:k=>`Yes! ${an(k)}!`,no:k=>`That is ${an(k)}.`,icon:()=>shapeSvg(SHAPES3.star,"#ffd21f")},
  letters:{name:"Letters",items:()=>{const f=(S.name[0]||"").toUpperCase();return LETTERS.includes(f)?[f,...LETTERS.filter(x=>x!==f)]:LETTERS},draw:k=>letterSvg(k),
    ask:k=>`Find the letter ${k}!`,yes:k=>k===(S.name[0]||"").toUpperCase()?`Yes! ${k}! That is your letter!`:`Yes! ${k}!`,no:k=>`That is ${k}.`,icon:()=>letterSvg((S.name[0]||"A").toUpperCase(),"#ffd21f")}
};
const ROUNDS=5;
let run=0;                                              // stops old timers when a screen changes
const book=g=>{S.lk=S.lk||{};return S.lk[g]=S.lk[g]||{lv:g==="count"?3:2,up:0,down:0,it:{}}};
const knows=r=>r&&r.n>=3&&r.y/r.n>=.75;
function tally(g,k,first){
  const b=book(g),r=b.it[k]=b.it[k]||{y:0,n:0},max=g==="count"?10:6,min=2;
  if(r.n>=8){r.y*=.75;r.n*=.75}                         // recent tries count more
  r.n++;if(first)r.y++;
  if(first){b.down=0;if(++b.up>=2&&b.lv<max){b.lv++;b.up=0}}else{b.up=0;if(++b.down>=2&&b.lv>min){b.lv--;b.down=0}}
  save();
}
/* fires on touch, so a sliding little finger still counts */
function tapBtn(cls,label,fn,...kids){
  const b=el("button",{type:"button",class:cls,"aria-label":label},...kids);let at=0;
  b.addEventListener("pointerdown",e=>{if(e.button)return;at=Date.now();fn(b)});
  b.addEventListener("click",()=>{if(Date.now()-at>900)fn(b)});       // keyboard and screen readers
  return b;
}
/* buttons that change the screen wait for the finger to lift, so one tap can't press two things */
const navBtn=(cls,label,fn,...kids)=>el("button",{type:"button",class:cls,"aria-label":label,onclick:fn},...kids);
const after=(ms,fn)=>{const r=run;setTimeout(()=>{if(r===run)fn()},ms)};

function littleHome(){
  run++;stopPlay();
  const find=S.lroom==="find",tab=(k,icon,t)=>{const b=navBtn("ltab",t,()=>{S.lroom=k;save();say(t);littleHome()},el("span",{},icon),t);b.setAttribute("aria-pressed",(k==="find")===find);return b};
  const card=(name,pic,fn)=>el("button",{type:"button",onclick:fn},el("div",{class:"art"},pic),el("h2",{},name));
  show(el("div",{class:"row mat-text",style:"justify-content:space-between;margin:8px 0 16px"},el("h1",{style:"overflow-wrap:anywhere"},"Hi, "+S.name+"!"),
      btn(PL.list.length>1?"Switch player":"Add a player",()=>gate(PL.list.length>1?players:welcome),"quit")),
    el("div",{class:"ltabs"},tab("play","🎈","Play"),tab("find","🔍","Find")),
    el("nav",{class:"lmenu","aria-label":"Pick a game"},find?Object.keys(GAMES).map(g=>card(GAMES[g].name,g==="count"?el("div",{class:"lcount"},[0,0,0].map(()=>animal(0,0))):GAMES[g].icon(),()=>littlePlay(g)))
      :[...PLAYS.map(p=>card(p.name,p.icon(),()=>{run++;wakeSound();p.go()})),S.sh&&S.sh.on?card("Shlokas",lampSvg(true),littleListen):null]),
    S.zoo.length?el("div",{class:"shelf",style:"margin-top:28px"},S.zoo.slice(-12).map(z=>btn([animal(z.a,z.c)],()=>say(an(ONE[z.a])+"!"),"")).reverse()):null,
    el("div",{style:"margin-top:28px;text-align:right"},btn("For grown-ups",()=>gate(),"quit")));
}
function littlePlay(g){
  run++;wakeSound();
  const me={g,i:0,first:0,...nextAnimal(),last:null};
  (g==="count"?countRound:findRound)(me);
}
function littleFrame(me,prompt,body,cue){
  show(el("div",{class:"ltop"},navBtn("lbtn","Home",()=>home(),el("span",{},"🏠")),
      el("div",{class:"lanimal"},animal(me.a,me.c,me.i*2,-1)),
      navBtn("lbtn","Say it again",()=>say(prompt()),el("span",{},"🔊"))),
    cue?el("div",{class:"lcue"},cue):null,body);
  say(prompt());
}
function next(me,first,k,words){
  tally(me.g,k,first);if(first)me.first++;me.i++;me.last=k;
  const box=document.querySelector(".lanimal");if(box)box.replaceChildren(animal(me.a,me.c,me.i*2,me.i*2-1));
  say(words);
  after(2300,()=>me.i>=ROUNDS?littleDone(me):(me.g==="count"?countRound:findRound)(me));
}
/* ---- find the right picture ---- */
function findRound(me){
  const G=GAMES[me.g],b=book(me.g),all=G.items(),known=all.filter(k=>knows(b.it[k])).length;
  const pool=all.slice(0,Math.min(all.length,4+known));
  const w=k=>k===me.last?0:knows(b.it[k])?1:3;           // mostly things still being learned
  let r=Math.random()*pool.reduce((a,k)=>a+w(k),0),k=pool.find(x=>(r-=w(x))<0)||pool.find(x=>x!==me.last);
  const n=Math.min(b.lv,G.max||6),wide=all.length>pool.length?all.slice(0,Math.max(pool.length,n+1)):pool;
  const opts=G.opts?G.opts(k,n):shuffle([k,...shuffle(wide.filter(x=>x!==k)).slice(0,n-1)]);
  const right=G.right?G.right(k,opts):opts.indexOf(k);
  let miss=0,done=false;
  const bs=opts.map((o,oi)=>{const e=tapBtn("lopt",String(o.k||o),()=>{
    if(done)return;
    if(oi===right){done=true;bs.forEach(x=>{if(x!==e)x.classList.add("gone")});e.classList.remove("help");e.classList.add("win");next(me,!miss,k,G.yes(k))}
    else{miss++;e.classList.remove("no");void e.offsetWidth;e.classList.add("no");say(G.no(o,k)+" "+G.ask(k));
      if(miss>=2){bs[right].classList.add("help");bs.forEach((x,i)=>{if(i!==right)x.classList.add("dim")})}}
  },G.draw(o));if(oi===right)e.dataset.r="1";return e});
  /* letters show the one to match until the child knows it. With no voice, always show it. */
  const cue=G.cue?G.cue(k):(me.g==="letters"&&!knows(b.it[k]))||!canTalk?G.draw(k):null;
  littleFrame(me,()=>G.ask(k),el("div",{class:"lopts n"+opts.length},bs),cue);
}
/* ---- tap each one and count along ---- */
function countRound(me){
  const b=book("count"),top=b.lv;let n;do n=rnd(Math.max(1,top-2),top);while(n===me.last&&top>1);
  const a=rnd(0,7),c=rnd(0,4),name=x=>x===1?ONE[a]:PLURAL[a];
  let got=0;
  const num=el("div",{class:"lnum","aria-live":"polite"}," ");
  const bs=Array.from({length:n},(_,i)=>tapBtn("lthing",ONE[a]+" "+(i+1),e=>{
    if(e.dataset.n)return;                               // already counted
    e.dataset.n=++got;e.classList.add("win");e.append(el("b",{},""+got));num.textContent=got;
    if(got<n)say(NUMS[got]);
    else{say(NUMS[got]);after(900,()=>askHow())}
  },animal(a,c)));
  /* then: how many? shows whether counting means "that many" yet */
  function askHow(){
    const near=shuffle([n-1,n+1,n+2].filter(x=>x>0&&x<=12)).slice(0,1+(top>3)),opts=[n,...near].sort((x,y)=>x-y);let miss=0,done=false;
    const q="How many "+PLURAL[a]+"?";
    const os=opts.map(o=>{const e=tapBtn("lopt num",""+o,()=>{if(done)return;
      if(o===n){done=true;os.forEach(x=>{if(x!==e)x.classList.add("gone")});e.classList.add("win");next(me,!miss,""+n,`Yes! ${NUMS[n]} ${name(n)}!`)}
      else{miss++;e.classList.remove("no");void e.offsetWidth;e.classList.add("no");say(`That is ${NUMS[o]||o}. ${q}`);if(miss>=1)os[opts.indexOf(n)].classList.add("help")}},letterSvg(o));return e});
    num.replaceWith(el("div",{class:"lopts nums"},os));say(q);
  }
  littleFrame(me,()=>got<n?`Tap and count the ${PLURAL[a]}!`:"How many "+PLURAL[a]+"?",el("div",{class:"lcountbox"},el("div",{class:"lthings"},bs),num));
}
function littleDone(me){
  run++;S.zoo.push({a:me.a,c:me.c,d:Date.now()});S.sess++;S.log.push({t:"little",g:me.g,d:Date.now(),f:me.first});if(S.log.length>300)S.log.shift();save();
  const line=`You made ${an(ONE[me.a])}! Good playing!`;
  show(el("div",{class:"ldone"},tapBtn("lbig","Paper "+ONE[me.a],()=>say(an(ONE[me.a])+"!"),animal(me.a,me.c,10,9)),
    el("div",{class:"row",style:"justify-content:center;gap:28px"},navBtn("lbtn wide","Home",()=>home(),el("span",{},"🏠")),navBtn("lbtn wide go","Play again",()=>littlePlay(me.g),el("span",{},"▶")))));
  say(line);
}
/* ---- grown-ups ---- */
const LTIPS={colors:"Pick one color and hunt for it around the house. Three things is plenty.",count:"Count stairs, grapes, or socks out loud. Then ask, \"So how many?\"",animals:"Make the animal's sound or move like it together.",
  shapes:"Find circles and squares on a walk or on dinner plates.",letters:"Point to the first letter of the family's names on mail and signs. One letter at a time."};
function littleReport(){
  const logs=S.log.filter(l=>l.t==="little"),today=logs.filter(l=>new Date(l.d).toDateString()===new Date().toDateString()).length;
  return[el("section",{class:"card"},el("h3",{},"How it's going"),el("p",{},"Animals made: "+S.zoo.length+". Today: "+today+"."),
      el("p",{},"Only the Find games are counted. The Play games have no right answers, so just watch what your child enjoys."),el("p",{class:"soft"},"\"Usually gets\" means right on the first tap at least 3 times out of 4. With only a few pictures to pick from, some of that is luck. This is play, not a test.")),
    ...Object.keys(GAMES).filter(g=>Object.keys((S.lk&&S.lk[g]||{it:{}}).it).length).map(g=>{const it=(S.lk&&S.lk[g]||{it:{}}).it,ks=Object.keys(it),yes=ks.filter(k=>knows(it[k])),no=ks.filter(k=>!knows(it[k]));
      const chips=a=>el("div",{class:"bank"},a.map(k=>el("span",{},k)));
      return el("section",{class:"card"},el("h3",{},GAMES[g].name),ks.length?null:el("p",{class:"soft"},"Not played yet."),
        yes.length?el("div",{},el("b",{},"Usually gets"),chips(yes)):null,no.length?el("div",{},el("b",{},"Still learning"),chips(no)):null,
        ks.length&&LTIPS[g]?el("p",{},el("b",{},"Try together: "),LTIPS[g]):null)}),
    S.blk&&Object.keys(S.blk.done||{}).length?el("section",{class:"card"},el("h3",{},"Block pictures"),el("p",{},`Pictures built: ${Object.values(S.blk.done).reduce((a,n)=>a+n,0)}. Playing now at ${S.blk.lv} of 4 stars. 1: colored, blocks ready to place. 2: colored, turn the blocks. 3: gray with lines. 4: only the outside shape. Tap the stars in the game to change it.`),el("p",{},el("b",{},"Try together: "),"Ask, \"Can you make that shape with different blocks?\" Two green triangles make a blue diamond.")):null,
    el("section",{class:"card"},el("h3",{},"Tips for this age"),el("p",{},"Sit together and talk about what you see. One or two animals is a good sitting. Goodnight Zoo is a gentle way to stop."),
      el("p",{},"To keep little fingers inside the app, turn on Guided Access: iPad Settings, then Accessibility, then Guided Access. Open Paper Zoo and press the top button (or Home button) three times to start it.")) ];
}
addEventListener("contextmenu",e=>{if(S.little&&e.target.closest("button"))e.preventDefault()});
