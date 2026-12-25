"use strict";
/* =====================================================================
   LESSONS: multiplication and division (fractions are in fractions.js)
   Each lesson has 10 steps, so finishing one folds one animal:
     3 "watch" slides, 2 hands-on builds, 5 questions.
   Real things first, then pictures, then numbers.
   Watch slides and builds are never scored.
   ===================================================================== */
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const adds=(n,times)=>Array(times).fill(n).join(" + ");
const counts=(s,n)=>range(1,n).map(i=>i*s).join(", ");
/* fractions are read as words: 3/4 is "three fourths" */
const sayFrac=t=>t.replace(/\b(\d+)\/(\d+)\b/g,(m,k,n)=>DEN[n]&&NUMS[k]?fw(+k,+n):m);
const sayMath=t=>sayFrac(t).replace(/−/g," minus ").replace(/×/g," times ").replace(/÷/g," divided by ").replace(/\+/g," plus ").replace(/=/g," equals ");

/* ---------- pictures (used by picture() in math.js) ---------- */
const LPIC={
  /* plates with things on them */
  plates(g,e,c=CORAL){const per=e>5?2:1,w=Math.max(80,Math.min(e,5)*22+26),cols=Math.min(g,5),rows=Math.ceil(g/cols),H=per*24+40,k=[];
    for(let i=0;i<g;i++){const x=6+(i%cols)*(w+10),y=6+(i/cols|0)*(H+8);k.push(sv("ellipse",{cx:x+w/2,cy:y+H/2,rx:w/2,ry:H/2,fill:"#fff",stroke:"#8aa5a1","stroke-width":3}));
      for(let j=0;j<e;j++){const inRow=Math.min(5,e-(j/5|0)*5);k.push(sv("circle",{cx:x+w/2+(j%5-(inRow-1)/2)*20,cy:y+H/2+((j/5|0)-(per-1)/2)*22,r:8.5,fill:c}))}}
    return lsvg(cols*(w+10)+4,rows*(H+8)+6,`${g} plates with ${e} on each`,k)},
  /* rows of dots; a cut after row k makes two colors */
  rows(r,c,cut){const d=r>6?21:26,gap=cut?12:0,k=[];for(let i=0;i<r;i++)for(let j=0;j<c;j++)k.push(sv("circle",{cx:8+d/2+j*d,cy:6+d/2+i*d+(cut&&i>=cut?gap:0),r:d*.37,fill:cut&&i>=cut?BLUE:CORAL}));
    if(cut)k.push(sv("line",{x1:2,x2:c*d+14,y1:6+cut*d+gap/2,y2:6+cut*d+gap/2,stroke:INK,"stroke-width":3,"stroke-dasharray":"7 5"}));
    return lsvg(c*d+16,r*d+12+gap,`${r} rows of ${c}`+(cut?`, cut after row ${cut}`:""),k)},
  /* hops along a number line */
  hops(n,s,done=n){const u=Math.min(56,520/n),k=[sv("line",{x1:14,x2:n*u+26,y1:62,y2:62,stroke:INK,"stroke-width":3})];
    for(let i=0;i<=n;i++){const x=20+i*u;k.push(sv("line",{x1:x,x2:x,y1:55,y2:69,stroke:INK,"stroke-width":3}));if(i<=done)k.push(sv("text",{x,y:88,"text-anchor":"middle","font-size":17,"font-weight":700,fill:i===done?"#c93a22":INK},""+i*s));
      if(i<done)k.push(sv("path",{d:`M${x} 54Q${x+u/2} 4 ${x+u} 54`,fill:"none",stroke:CORAL,"stroke-width":4}))}
    return lsvg(n*u+42,96,`${done} hops of ${s}`,k)},
  /* a line of beads with rings around equal groups */
  rings(n,e,made=n/e){const per=12,k=[],d=34,pos=i=>[20+(i%per)*d,28+(i/per|0)*50];
    for(let i=0;i<n;i++){const[x,y]=pos(i),g=i/e|0;k.push(sv("circle",{cx:x,cy:y,r:10,fill:g<made?(g%2?BLUE:CORAL):"#c9d6d4"}))}
    for(let g=0;g<made;g++){let run=[];for(let i=g*e;i<g*e+e;i++){const p=pos(i);if(run.length&&run[0][1]!==p[1]){k.push(ring(run));run=[]}run.push(p)}k.push(ring(run))}
    return lsvg(Math.min(n,per)*d+8,(Math.ceil(n/per))*50+8,`${n} beads, ${made} groups of ${e}`,k)},
  pile(n){const per=10,k=range(0,n-1).map(i=>sv("circle",{cx:18+(i%per)*28,cy:18+(i/per|0)*28,r:10,fill:CORAL}));return lsvg(Math.min(n,per)*28+8,Math.ceil(n/per)*28+8,n+" cookies",k)},
  /* fact family triangle: total on top, the two partners below */
  family(a,b,hide){const t=(x,y,n,h)=>[sv("circle",{cx:x,cy:y,r:27,fill:h?SUN:"#fff",stroke:INK,"stroke-width":3}),sv("text",{x,y:y+9,"text-anchor":"middle","font-size":25,"font-weight":700,fill:INK},h?"?":""+n)];
    return lsvg(240,186,"fact family triangle",[sv("polygon",{points:"120,34 206,150 34,150",fill:"#d9f0e6",stroke:INK,"stroke-width":3}),...t(120,34,a*b,hide==="t"),...t(34,150,a,hide==="a"),...t(206,150,b,hide==="b"),sv("text",{x:120,y:158,"text-anchor":"middle","font-size":26,"font-weight":700,fill:INK},"×")])}
};
const ring=ps=>{const a=ps[0],z=ps[ps.length-1];return sv("rect",{x:a[0]-15,y:a[1]-17,width:z[0]-a[0]+30,height:34,rx:17,fill:"none",stroke:INK,"stroke-width":3})};
const lsvg=(w,h,label,kids)=>sv("svg",{viewBox:`0 0 ${w} ${h}`,role:"img","aria-label":label,class:"pic",style:`max-width:${Math.round(w*1.3)}px;max-height:250px`},...kids);

/* ---------- question makers ---------- */
const byTimes=(a,b,o={})=>({q:`${a} × ${b} = ?`,a:a*b,help:["rows",a,b],trap:{[a+b]:`That is ${a} plus ${b}. This one is ${a} rows of ${b}.`,...(o.trap||{})},why:o.why||`${a} rows of ${b} is ${a*b}.`,fact:"x"+[a,b].sort((x,y)=>x-y).join("×")});
const byDivide=(n,g,o={})=>({q:o.q||`${n} ÷ ${g} = ?`,a:n/g,help:o.help||["rings",n,g],trap:{[n-g]:"That is take away. Divide means make equal groups.",[n*g]:"The answer should be smaller than the total, because we are splitting it up."},why:o.why||`Think times: ${g} × ${n/g} = ${n}. So ${n} ÷ ${g} = ${n/g}.`,fact:`d${n}÷${g}`});
const doubleWhy=(a,b)=>a===4?`Double ${b} is ${2*b}. Double ${2*b} is ${4*b}.`:`Double ${b} is ${2*b}. One more ${b} makes ${3*b}.`;
const cutWhy=(a,b)=>a===9?`10 × ${b} = ${10*b}. Take away one ${b}: ${9*b}.`:`5 × ${b} = ${5*b}, and ${a-5} × ${b} = ${(a-5)*b}. Together: ${a*b}.`;
/* facts she has missed come up more often */
const factRec=f=>(S.facts||{})[f];
const shaky=f=>{const r=factRec(f);return r&&(!r.last||r.y/r.n<.7)};
const pickFact=all=>{
  const c=S.curs&&S.curs.lessons,used=c&&c.asked||[];                    // never the same fact twice in a row,
  let list=all.filter(m=>!used.slice(-4).includes(m.fact));             // or within the last four questions
  if(!list.length)list=all;
  const bad=list.filter(m=>shaky(m.fact));return bad.length&&Math.random()<.5?any(bad):any(list)};
const timesList=(as,bs)=>as.flatMap(a=>bs.map(b=>byTimes(a,b,a===3||a===4?{why:doubleWhy(a,b)}:a>5&&a<10?{why:cutWhy(a,b)}:{})));

const LESSONS=[
{id:"groups",skill:"times",b:2.4,name:"Equal groups",line:"What × really means",
 watch:[["Here are 3 plates. Each plate has 2 cookies. The groups are equal, because every plate has the same number.",["plates",3,2]],
  ["How many cookies in all? Count by twos: 2, 4, 6. That is 2 + 2 + 2 = 6.",["plates",3,2]],
  ["There is a short way to write it: 3 × 2 = 6. Read it like this: 3 groups of 2 makes 6.",["plates",3,2]]],
 build:()=>fillBuild(rnd(3,4),rnd(2,4)),
 ask:i=>{const g=rnd(2,5);let e=rnd(2,5);if(e===g)e=g===5?3:e+1;
  if(i%2===0)return{q:"Which one matches the picture?",a:`${g} × ${e}`,o:[`${g} + ${e}`,`${g} × ${e+1}`,`${g+1} × ${e}`],v:["plates",g,e],why:`${g} plates with ${e} on each is ${g} groups of ${e}: ${g} × ${e}.`};
  return{...byTimes(g,e),q:`${g} plates. ${e} cookies on each. How many cookies in all?`,v:["plates",g,e],help:null,why:`${adds(e,g)} = ${g*e}. So ${g} × ${e} = ${g*e}.`}}},
{id:"rows",skill:"times",b:2.7,name:"Rows and twins",line:"Turn it and it stays the same",
 watch:[["Neat rows make counting easy. Here are 3 rows with 4 dots in each row. 3 × 4 = 12.",["rows",3,4]],
  ["Now turn it on its side. It is 4 rows of 3. Did any dots go away? No! 4 × 3 = 12, too.",["rows",4,3]],
  ["So every times fact has a twin. If you know 2 × 9, you already know 9 × 2.",["rows",2,9]]],
 build:()=>rowBuild(rnd(3,5),rnd(3,6)),
 ask:i=>{let a=rnd(2,5),b=rnd(3,6);if(a===b)b++;
  if(i%2)return{q:`${a} × ${b} is the twin of which fact?`,a:`${b} × ${a}`,o:[`${a} + ${b}`,`${b} × ${a+1}`,`${b+1} × ${a}`],why:`Turn the rows on their side. ${a} × ${b} and ${b} × ${a} are both ${a*b}.`};
  return{...byTimes(a,b),v:["rows",a,b],help:null}}},
{id:"skip",skill:"times",b:2.9,name:"Hop by 2s, 5s, and 10s",line:"Count in big steps",
 watch:[["4 × 5 means 4 hops of 5. Hop along: 5, 10, 15, 20. You land on 20!",["hops",4,5]],
  ["Times 10 is quick. 3 hops of 10: 10, 20, 30. So 3 × 10 = 30.",["hops",3,10]],
  ["Times 2 is just a double. 6 × 2 is 6 + 6. That is 12.",["hops",6,2]]],
 build:n=>hopBuild(rnd(4,7),n?5:2),
 ask:()=>{const m=pickFact(timesList(range(2,9),[2,5,10])),[a,s]=m.q.match(/\d+/g).map(Number);return{...m,help:["hops",a,s],why:`${a} hops of ${s}: ${counts(s,a)}.`}}},
{id:"double",skill:"times",b:3.2,name:"Times 3 and times 4",line:"Double, and a little more",
 watch:[["You know 2 × 6 is a double: 12. Doubles are your secret helper.",["rows",2,6]],
  ["For 4 × 6, double it again! 2 rows make 12. 2 more rows make another 12. 12 + 12 = 24.",["rows",4,6,2]],
  ["For 3 × 7, start with the double, 14. Then add one more row of 7. 14 + 7 = 21.",["rows",3,7,2]]],
 build:n=>cutBuild(n?4:3,rnd(4,8),2),
 ask:()=>{const m=pickFact(timesList([3,4],range(3,9))),[a,b]=m.q.match(/\d+/g).map(Number);return{...m,help:["rows",a,b,2]}}},
{id:"cut",skill:"times",b:3.6,name:"Break up big facts",line:"Cut a hard one into two easy ones",
 watch:[["6 × 7 looks hard. But you can cut it into facts you know.",["rows",6,7]],
  ["Cut after row 5. The top is 5 × 7 = 35. The bottom is 1 × 7 = 7. Put them together: 35 + 7 = 42.",["rows",6,7,5]],
  ["Times 9 has a trick, too. For 9 × 6, think 10 × 6 = 60. Then take away one 6. 60 − 6 = 54.",["rows",9,6]]],
 build:n=>cutBuild(n?8:7,rnd(4,7),5),
 ask:()=>{const m=pickFact(timesList([6,7,8,9],range(3,9))),[a,b]=m.q.match(/\d+/g).map(Number);return{...m,help:a===9?["rows",9,b]:["rows",a,b,5]}}},
{id:"share",skill:"divide",b:2.6,name:"Fair shares",line:"What ÷ really means",
 watch:[["Here are 12 cookies for 3 friends. Everyone must get the same. How can we do it?",["pile",12]],
  ["Give one to each friend. Then go around again, and again, until the cookies are gone. Each friend gets 4.",["plates",3,4]],
  ["We write it like this: 12 ÷ 3 = 4. Read it like this: 12 shared by 3 is 4 each.",["plates",3,4]]],
 build:()=>dealBuild(rnd(2,4),rnd(2,4)),
 ask:()=>{const g=rnd(2,5),e=rnd(2,5),n=g*e,t=any(["cookies","stickers","toy cars","crayons"]);return{...byDivide(n,g,{q:`${n} ${t} shared by ${g} friends. How many does each friend get?`,help:["plates",g,e]}),v:["pile",n],why:`${n} ÷ ${g} = ${e}. Check it: ${g} × ${e} = ${n}.`}}},
{id:"rings",skill:"divide",b:2.9,name:"How many groups?",line:"Another way to divide",
 watch:[["You have 12 beads. One bracelet needs 3 beads. How many bracelets can you make?",["rings",12,3,0]],
  ["Put a ring around 3 beads, then 3 more. Keep going. There are 4 groups, so you can make 4 bracelets.",["rings",12,3]],
  ["That is 12 ÷ 3 = 4, too. You can divide by sharing, or by making groups. The answer is the same.",["rings",12,3]]],
 build:()=>ringBuild(rnd(3,5),rnd(2,4)),
 ask:()=>{const e=rnd(2,5),g=rnd(2,6),n=e*g,[w,x]=any([["beads","bracelet"],["wheels","toy car"],["balls of yarn","hat"],["petals","paper flower"]]);
  return{...byDivide(n,e,{q:`You have ${n} ${w}. Each ${x} needs ${e}. How many can you make?`}),v:["rings",n,e,0],why:`${n} ÷ ${e} = ${g}. There are ${g} groups of ${e}.`}}},
{id:"family",skill:"divide",b:3.4,name:"Think times",line:"Use × to solve ÷",
 watch:[["Look at 3 rows of 4. There are 12 dots. 3 × 4 = 12. And 12 split into 3 rows is 4 in each: 12 ÷ 3 = 4.",["rows",3,4]],
  ["3, 4, and 12 are a family. They make 3 × 4 = 12, 4 × 3 = 12, 12 ÷ 3 = 4, and 12 ÷ 4 = 3.",["family",3,4]],
  ["So when you divide, think times. 20 ÷ 5? Ask: 5 times what makes 20? 5 × 4 = 20. So the answer is 4.",["family",5,4,"b"]]],
 build:n=>n?ringBuild(rnd(3,5),5):dealBuild(3,rnd(3,5)),
 ask:i=>{const m=pickFact(range(2,6).concat(10).flatMap(g=>range(2,9).map(e=>byDivide(g*e,g)))),[n,g]=m.q.match(/\d+/g).map(Number),e=n/g;
  if(i%2===0)return{...m,q:`${g} × ? = ${n}`,v:["family",g,e,"b"],trap:{[n-g]:"That is take away. How many groups make the total?"},help:null,why:`${g} × ${e} = ${n}. So ${n} ÷ ${g} = ${e}, too.`};
  return{...m,help:["family",g,e,"b"]}}},
{id:"mix",skill:"times",b:3.6,name:"Fact workout",line:"10 mixed facts. Tricky ones come back.",workout:true,
 ask:()=>{const m=pickFact([...timesList(range(2,9),range(2,9)),...range(2,9).flatMap(g=>range(2,9).map(e=>byDivide(g*e,g)))]);
  return m}}
];
const lessonOf=id=>LESSONS.find(l=>l.id===id);
const lessonDone=id=>{const r=(S.les||{})[id];return!!(r&&r.best/r.m>=.8)};
const nextLesson=()=>LESSONS.find(l=>!lessonDone(l.id))||LESSONS[LESSONS.length-1];

/* ---------- screens ---------- */
function lessonMenu(){
  const c=S.curs.lessons,now=c&&c.i>0?lessonOf(c.les):null,nx=nextLesson();
  const tile=(l,n)=>{const r=(S.les||{})[l.id],on=now===l;
    return el("button",{type:"button",class:on||(!now&&l===nx)?"up":"",onclick:()=>startLesson(l.id)},
      el("b",{class:"ln"},lessonDone(l.id)?"★":""+n),el("span",{},el("strong",{},l.name),el("small",{},l.line),
        el("em",{},on?c.i+" of 10 folds. Keep going →":!now&&l===nx?"Start here →":r?"Best: "+r.best+" of "+r.m:"")))};
  const part=(t,ls)=>[el("h2",{class:"mat-text"},t),el("div",{class:"lessons"},ls.map(l=>tile(l,LESSONS.indexOf(l)+1)))];
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},"Lessons"),btn("Menu",home,"quit")),
    el("div",{class:"stack"},...part("Multiplication ×",LESSONS.filter(l=>l.skill==="times"&&!l.workout)),...part("Division ÷",LESSONS.filter(l=>l.skill==="divide")),...part("Fractions",LESSONS.filter(l=>l.skill==="fractions")),...part("Practice",LESSONS.filter(l=>l.workout))));
}
function startLesson(id){
  let c=S.curs.lessons;
  if(!c||c.les!==id)S.curs.lessons=c={...(c?{a:c.a,c:c.c}:nextAnimal()),i:0,pid:null,first:0,tries:0,les:id,m:lessonOf(id).workout?10:5};
  save();step();
}
function lessonStep(){
  const c=S.curs.lessons,L=lessonOf(c.les);
  if(c.i>=10){S.les=S.les||{};const r=S.les[L.id];
    if(!r||c.first/c.m>=r.best/r.m)S.les[L.id]={best:c.first,m:c.m,d:Date.now()};return finish()}
  if(!L.workout&&c.i<3)return watchStep(L,c.i);
  if(!L.workout&&c.i<5)return L.build(c.i-3);
  const m=L.ask(L.workout?c.i:c.i-5);
  if(m.fact)c.asked=[...(c.asked||[]),m.fact].slice(-4);
  mathQ({id:"l:"+L.id,b:L.b,name:L.name,fresh:true,mk:()=>m,fact:m.fact},m.fact&&m.fact[0]==="d"?"divide":L.skill);
}
const fold=()=>{S.curs.lessons.i++;save();step()};
function watchStep(L,i){
  const[t,p]=L.watch[i];
  frame([el("p",{class:"soft"},"Lesson: "+L.name),picture(p),el("p",{class:"q"},t.replace(/ ([×÷=+−]) /g,"\u00a0$1\u00a0")),el("div",{class:"row"},btn("Next",fold),hear("Hear it",sayMath(t)))]);
  say(sayMath(t));
}
/* ---------- hands-on builds: no score, no wrong ending ---------- */
function buildFrame(q,area,acts,box){
  frame([el("p",{class:"soft"},"Your turn to build"),el("p",{class:"q"},q),el("div",{},hear("Hear it",sayMath(q))),area,acts,box]);say(sayMath(q));
}
function builtIt(box,text){
  box.className="fb ok stack";box.replaceChildren(el("h3",{},"You built it!"),el("p",{},text),el("div",{class:"row"},btn("Add my fold",fold),hear("Hear it",sayMath(text))));
  box.scrollIntoView({block:"nearest",behavior:"smooth"});say(sayMath(text));
}
const liveBox=()=>el("div",{"aria-live":"polite"});
const plateSvg=n=>LPIC.plates(1,n);
/* tap plates to put things on them */
function fillBuild(g,e){
  const on=Array(g).fill(0),box=liveBox(),area=el("div",{class:"plates"});let log=[];
  const check=btn("Check it",()=>{
    const off=on.findIndex(x=>x!==e);
    if(off<0){area.inert=true;acts.remove();return builtIt(box,`${g} groups of ${e}. ${adds(e,g)} = ${g*e}. So ${g} × ${e} = ${g*e}.`)}
    nudge(box,on[off]>e?`One plate has ${on[off]}. That is too many. Tap Undo.`:`Look at each plate. Does every one have ${e}?`)});
  const undo=btn("Undo",()=>{on[log.pop()]--;draw()},"btn alt small"),acts=el("div",{class:"row"},check,undo);
  const draw=()=>{area.replaceChildren(...on.map((n,i)=>el("button",{type:"button",class:"plate","aria-label":`Plate ${i+1}, ${n} cookies`,onclick:()=>{if(on[i]<9){on[i]++;log.push(i);draw()}}},plateSvg(n),el("span",{},""+n))));check.disabled=undo.disabled=!log.length};
  draw();buildFrame(`Make ${g} × ${e}. Tap the plates to put ${e} cookies on each one.`,area,acts,box);
}
/* add rows, then turn the picture */
function rowBuild(r,c){
  if(r===c)c++;
  let n=0,turned=false;const box=liveBox(),area=el("div",{}),num=el("p",{class:"q"});
  const add=btn("+ Add a row",()=>{if(n<8){n++;draw()}},"btn"),undo=btn("Undo",()=>{n--;draw()},"btn alt small"),
    turn=btn("↻ Turn it",()=>{turned=true;acts.remove();draw();builtIt(box,`${r} rows of ${c} turned into ${c} rows of ${r}. No dots went away! ${r} × ${c} = ${c} × ${r} = ${r*c}.`)},"btn");
  const acts=el("div",{class:"row"},add,undo,turn);
  const draw=()=>{area.replaceChildren(n?LPIC.rows(...(turned?[c,n]:[n,c])):el("div",{style:"height:40px"}));num.textContent=n?(turned?counts(n,c):counts(c,n)):" ";undo.disabled=!n;turn.style.display=n===r&&!turned?"":"none";add.disabled=n>=r;add.className=n>=r?"btn alt small":"btn"};
  draw();buildFrame(`Build ${r} rows of ${c}. Then turn it!`,el("div",{class:"stack"},area,num),acts,box);
}
function hopBuild(n,s){
  let at=0;const box=liveBox(),area=el("div",{});
  const hop=btn(`Hop ${s}`,()=>{at++;draw();say(""+at*s)}),undo=btn("Undo",()=>{at--;draw()},"btn alt small"),
    check=btn("Check it",()=>{if(at===n){acts.remove();return builtIt(box,`${n} hops of ${s} lands on ${n*s}. So ${n} × ${s} = ${n*s}.`)}nudge(box,`You made ${at} ${at===1?"hop":"hops"}. You need ${n}.`)},"btn alt small");
  const acts=el("div",{class:"row"},hop,undo,check);
  const draw=()=>{area.replaceChildren(LPIC.hops(n+2,s,at));undo.disabled=check.disabled=!at;hop.disabled=at>=n+2};
  draw();buildFrame(`Show ${n} × ${s}. Make ${n} hops of ${s}.`,area,acts,box);
}
/* choose where to cut an array */
function cutBuild(r,c,at){
  let cut=0;const box=liveBox(),area=el("div",{}),part=el("p",{class:"q"});
  const row=el("div",{class:"row"},el("span",{},"Cut after row:"),...range(1,r-1).map(k=>btn(""+k,()=>{cut=k;draw()},"tile")));
  const check=btn("Check it",()=>{
    if(cut===at){row.remove();acts.remove();return builtIt(box,`${at} × ${c} = ${at*c}. ${r-at} × ${c} = ${(r-at)*c}. Together, ${at*c} + ${(r-at)*c} = ${r*c}. So ${r} × ${c} = ${r*c}.`)}
    nudge(box,`That cut works, but there is an easier one. We want ${at} rows on top.`)});
  const acts=el("div",{class:"row"},check);
  const draw=()=>{area.replaceChildren(LPIC.rows(r,c,cut||undefined));part.textContent=cut?`${cut} × ${c}  and  ${r-cut} × ${c}`:" ";check.disabled=!cut};
  draw();buildFrame(`${r} × ${c} is big. Cut it so the top part is ${at} × ${c}.`,el("div",{class:"stack"},area,part,row),acts,box);
}
/* deal things out fairly */
function dealBuild(g,e){
  const n=g*e,on=Array(g).fill(0),box=liveBox(),area=el("div",{class:"stack"});let log=[];
  const check=btn("Check it",()=>{
    if(on.every(x=>x===e)){area.inert=true;acts.remove();return builtIt(box,`${n} shared by ${g} is ${e} each. ${n} ÷ ${g} = ${e}. Check: ${g} × ${e} = ${n}.`)}
    nudge(box,"Is it fair? Count each plate. Every friend should have the same.")});
  const undo=btn("Undo",()=>{on[log.pop()]--;draw()},"btn alt small"),acts=el("div",{class:"row"},check,undo);
  const draw=()=>{const left=n-log.length;area.replaceChildren(left?el("div",{style:"min-height:60px"},LPIC.pile(left)):el("p",{class:"soft",style:"min-height:60px"},"All shared!"),
    el("div",{class:"plates"},on.map((k,i)=>el("button",{type:"button",class:"plate","aria-label":`Friend ${i+1}, ${k} cookies`,onclick:()=>{if(log.length<n&&on[i]<9){on[i]++;log.push(i);draw()}}},plateSvg(k),el("span",{},""+k)))));
    check.disabled=left>0;undo.disabled=!log.length};
  draw();buildFrame(`Share ${n} cookies with ${g} friends. Tap a plate to give one cookie. Make it fair!`,area,acts,box);
}
/* ring equal groups until nothing is left */
function ringBuild(g,e){
  const n=g*e;let made=0;const box=liveBox(),area=el("div",{});
  const make=btn(`Ring a group of ${e}`,()=>{made++;draw();if(made===g){acts.remove();builtIt(box,`You made ${g} groups of ${e}. So ${n} ÷ ${e} = ${g}. Check: ${g} × ${e} = ${n}.`)}else say(""+made)}),undo=btn("Undo",()=>{made--;draw()},"btn alt small"),acts=el("div",{class:"row"},make,undo),num=el("p",{class:"q"});
  const draw=()=>{area.replaceChildren(LPIC.rings(n,e,made));num.textContent=made?`Groups: ${made}. Beads left: ${n-made*e}`:" ";undo.disabled=!made};
  draw();buildFrame(`${n} ÷ ${e}. How many groups of ${e} are in ${n}? Ring them and see.`,el("div",{class:"stack"},area,num),acts,box);
}
/* ---------- fact history and grown-ups ---------- */
function tallyFact(f,ok){S.facts=S.facts||{};const r=S.facts[f]=S.facts[f]||{y:0,n:0};r.n++;if(ok)r.y++;r.last=ok}
function lessonReport(){
  const F=Object.entries(S.facts||{}),bad=F.filter(([k])=>shaky(k)).sort((a,b)=>a[1].y/a[1].n-b[1].y/b[1].n).slice(0,16),good=F.filter(([k,r])=>!shaky(k)&&r.n>=2);
  const chips=a=>el("div",{class:"bank"},a.map(([k])=>el("span",{},k.slice(1))));
  return[el("section",{class:"card"},el("h3",{},"Lessons"),LESSONS.map((l,i)=>{const r=(S.les||{})[l.id];return el("p",{},(i+1)+". "+l.name+": ",el("b",{},r?r.best+" of "+r.m+(lessonDone(l.id)?" ★":""):"not finished yet"))}),
      el("p",{class:"soft"},"A star means at least 4 out of 5 right on the first try. Your child can repeat any lesson, and the numbers change.")),
    el("section",{class:"card"},el("h3",{},"Facts to practice"),bad.length?chips(bad):el("p",{class:"soft"},"None yet."),good.length?el("div",{},el("b",{},"Getting solid"),chips(good)):null)];
}
HANDS.lessons=["Deal 12 cards or beans to 3 people. Is it fair?","Put 2 grapes on each of 4 plates. Say the times fact.","Find things in rows at home, like eggs or windows. Say the times fact.","Make 3 crochet chains with 5 loops each. How many loops in all?","Line up toy cars in equal rows. Then turn the rows on their side.","Ask someone at home to give you 20 small things. Make groups of 4."];
