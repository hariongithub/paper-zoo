"use strict";
/* =====================================================================
   FRACTIONS: math questions (Grades 1 to 4) and 4 lessons.
   Follows the Texas order. Grade 2: halves, fourths, and eighths, in words.
   Grade 3: 2, 3, 4, 6, and 8 parts, written as numbers, on number lines,
   compared, and as equal fractions.
   ===================================================================== */
const DEN={2:["half","halves"],3:["third","thirds"],4:["fourth","fourths"],5:["fifth","fifths"],6:["sixth","sixths"],8:["eighth","eighths"],9:["ninth","ninths"],10:["tenth","tenths"],12:["twelfth","twelfths"],16:["sixteenth","sixteenths"]};
const parts=n=>DEN[n][1],fw=(k,n)=>NUMS[k]+" "+DEN[n][k===1?0:1],fr=(k,n)=>k+"/"+n;
/* the right answer plus the first three different wrong ones */
const wrongs=(a,...o)=>[...new Set(o)].filter(x=>x!==a).slice(0,3);

/* ---------- pictures ---------- */
const UNEVEN={2:[.28,.72],4:[.12,.38,.18,.32],8:[.06,.2,.09,.15,.08,.17,.07,.18]};
/* the parts of one shape. on: how many are colored, or a Set. tap: makes parts tappable */
function fracParts(shape,on,n,x,y,w,o={}){
  const cut=o.uneven?UNEVEN[n]:Array(n).fill(1/n),k=[];let at=0;
  cut.forEach((f,i)=>{const lit=on instanceof Set?on.has(i):i<on,c={fill:lit?(o.color||SUN):"#fff",stroke:INK,"stroke-width":3,"stroke-linejoin":"round"};let e;
    if(shape==="bar")e=sv("rect",{x:x+at*w,y,width:f*w,height:o.h||50,...c});
    else{const r=w/2,p=a=>[(x+r+r*Math.sin(a*2*Math.PI)).toFixed(1),(y+r-r*Math.cos(a*2*Math.PI)).toFixed(1)];
      e=n===1?sv("circle",{cx:x+r,cy:y+r,r,...c}):sv("path",{d:`M${x+r} ${y+r}L${p(at)}A${r} ${r} 0 ${f>.5?1:0} 1 ${p(at+f)}Z`,...c})}
    if(o.tap){e.setAttribute("role","button");e.setAttribute("tabindex",0);e.setAttribute("aria-label",`Part ${i+1}, ${lit?"colored":"not colored"}`);e.style.cursor="pointer";
      e.addEventListener("click",()=>o.tap(i));e.addEventListener("keydown",v=>{if(v.key==="Enter"||v.key===" "){v.preventDefault();o.tap(i,true)}})}
    k.push(e);at+=f});
  return k;
}
Object.assign(LPIC,{
  part:(shape,k,n)=>shape==="bar"?lsvg(340,62,`a bar in ${n} equal parts, ${k} colored`,fracParts("bar",k,n,6,6,328)):lsvg(170,170,`a circle in ${n} equal parts, ${k} colored`,fracParts("pie",k,n,5,5,160)),
  uneven:(shape,n)=>shape==="bar"?lsvg(340,62,`a bar in ${n} parts that are not equal`,fracParts("bar",0,n,6,6,328,{uneven:1})):lsvg(170,170,`a circle in ${n} parts that are not equal`,fracParts("pie",0,n,5,5,160,{uneven:1})),
  /* a row of circles, each one its own fraction */
  pies:(...L)=>lsvg(L.length*150,146,L.map(([k,n])=>`a circle in ${n} parts with ${k} colored`).join(", "),L.flatMap(([k,n],i)=>fracParts("pie",k,n,i*150+7,5,136))),
  /* bars of the same length, one under the other */
  bars:(...L)=>lsvg(340,L.length*52+6,L.map(([k,n])=>`a bar in ${n} parts with ${k} colored`).join(", "),L.flatMap(([k,n],i)=>fracParts("bar",k,n,6,5+i*52,328,{h:42,color:i%2?"#8ec5f5":SUN}))),
  /* 0 to 1 in n equal hops, with a star at k. "names" writes the fractions */
  fline(k,n,names){const u=400/n,g=[sv("line",{x1:12,x2:448,y1:52,y2:52,stroke:INK,"stroke-width":3})];
    for(let i=0;i<=n;i++){const x=30+i*u,end=i===0||i===n;g.push(sv("line",{x1:x,x2:x,y1:end?38:43,y2:end?66:61,stroke:INK,"stroke-width":end?4:3}));
      if(end||names&&i<=k)g.push(sv("text",{x,y:86,"text-anchor":"middle","font-size":17,"font-weight":700,fill:INK},i===0?"0":i===n?"1":fr(i,n)))}
    if(names)for(let i=0;i<k;i++)g.push(sv("path",{d:`M${30+i*u} 40Q${30+(i+.5)*u} 2 ${30+(i+1)*u} 40`,fill:"none",stroke:CORAL,"stroke-width":4}));
    else g.push(sv("text",{x:30+k*u,y:34,"text-anchor":"middle","font-size":30},"⭐"));
    return lsvg(460,96,names?`a number line from 0 to 1, with ${k} of ${n} equal hops made`:`a number line from 0 to 1 in ${n} equal parts, with a star on mark ${k}`,g)},
  some(k,n){const g=[];for(let i=0;i<n;i++)g.push(sv("circle",{cx:22+i*38,cy:24,r:15,fill:i<k?"#ff8a1c":"#3d86dc"}));return lsvg(n*38+8,48,`${n} dots, ${k} orange and ${n-k} blue`,g)}
});

/* ---------- questions ---------- */
const EQ=[[1,2,4],[1,2,6],[1,2,8],[1,3,6],[2,3,6],[1,4,8],[3,4,8]];
const pieOrBar=()=>any(["pie","bar"]),thing=s=>s==="bar"?"bar":"circle";
MATH.fractions=[
[1.4,"count equal parts",()=>{const n=rnd(2,4),s=pieOrBar();return{q:`How many equal parts does this ${thing(s)} have?`,a:n,v:["part",s,0,n],why:`Touch each part as you count. There are ${n}, and they are all the same size.`}}],
[1.7,"find one half",()=>{const s=pieOrBar();return{q:`How much of the ${thing(s)} is colored?`,a:"one half",o:["one whole","one third","one fourth"],v:["part",s,1,2],why:"2 equal parts, so each part is one half."}}],
/* Grade 2: words, not numbers */
[2.0,"name the equal part",()=>{const n=any([2,4,8]),s=pieOrBar();return{q:`How much of the ${thing(s)} is colored?`,a:fw(1,n),o:wrongs(fw(1,n),"one half","one fourth","one eighth","one whole"),v:["part",s,1,n],why:`${n} equal parts. Each part is ${fw(1,n)}.`}}],
[2.2,"equal parts or not",()=>{const n=any([2,4,8]),s=pieOrBar(),k=any(["yes","yes","uneven",n===2?"many":n===8?"few":any(["many","few"])]),m=k==="many"?n*2:k==="few"?n/2:n,
  A={yes:"Yes",uneven:"No. The parts are not equal.",many:"No. There are too many parts.",few:"No. There are not enough parts."};
  return{q:`Does this ${thing(s)} show ${parts(n)}?`,a:A[k],o:Object.values(A).filter(x=>x!==A[k]),v:k==="uneven"?["uneven",s,n]:["part",s,0,m],why:k==="uneven"?`There are ${n} parts, but some are bigger. ${cap(parts(n))} must all be the same size.`:`It has ${m} equal parts. ${cap(parts(n))} means ${n} equal parts.`}}],
[2.35,"parts in a whole",()=>{const n=any([2,4,8]),s=pieOrBar();return{q:`How many ${parts(n)} make one whole?`,a:n,v:["part",s,0,n],why:`One whole cut into ${parts(n)} has ${n} equal parts. All ${n} together make the whole.`}}],
[2.5,"more parts, smaller parts",()=>{const big=rnd(0,1),a=big?"halves":"eighths";return{q:`These pizzas are the same size. Which one has the ${big?"biggest":"smallest"} pieces?`,a:`the one cut into ${a}`,o:[...["halves","fourths","eighths"].filter(x=>x!==a).map(x=>`the one cut into ${x}`),"The pieces are all the same size."],v:["pies",[0,4],[0,2],[0,8]],why:big?"Only 2 parts, so each piece is big. Fewer parts means bigger pieces.":"8 parts means lots of cuts. More parts means smaller pieces."}}],
[2.65,"name the colored part",()=>{const n=any([4,8]),k=rnd(2,n-1),s=pieOrBar(),a=fw(k,n);return{q:`How much of the ${thing(s)} is colored?`,a,o:wrongs(a,fw(k,12-n),fw(n-k,n),fw(1,n),fw(k+1,n)),v:["part",s,k,n],why:`${n} equal parts, so they are ${parts(n)}. ${k} are colored: ${a}.`}}],
[2.8,"how many more to a whole",()=>{const n=any([4,8]),k=rnd(1,n-1);return{q:`${cap(fw(k,n))} of the bar is colored. How many more ${parts(n)} make one whole?`,a:n-k,v:["part","bar",k,n],trap:{[k]:"That is how many are colored. Count the empty ones.",[n]:"That is the whole bar. Some parts are colored already."},why:`${n} ${parts(n)} make a whole. ${n} − ${k} = ${n-k}.`}}],
[2.9,"count past one whole",()=>{const n=any([2,4,4,8]),k=rnd(n+1,2*n-1);return{q:`Each circle is one whole. How many ${parts(n)} are colored in all?`,a:k,v:["pies",[n,n],[k-n,n]],trap:{[k-n]:"That is only the second circle. Count the first one, too.",[2*n]:"Count only the colored parts."},why:`The first circle has ${n} ${parts(n)}. Add ${k-n} more: ${k} ${parts(n)}.`}}],
/* Grade 3: numbers */
[3.0,"name the fraction",()=>{const n=any([3,4,6,8]),k=rnd(2,n-1),s=pieOrBar(),a=fr(k,n);return{q:`What fraction of the ${thing(s)} is colored?`,a,o:wrongs(a,fr(n,k),fr(k,n-k),fr(n-k,n),fr(1,n),fr(k,n+1)),v:["part",s,k,n],why:`${n} equal parts and ${k} are colored: ${a}.`}}],
[3.1,"what the numbers mean",()=>{const n=any([3,4,6,8]),k=rnd(1,n-1),bot=rnd(0,1),A=["how many parts we have","how many equal parts are in the whole"];return{q:`Look at ${fr(k,n)}. What does the ${bot?n+" on the bottom":k+" on the top"} tell you?`,a:A[bot],o:[A[1-bot],"how many wholes there are","how big the shape is"],v:["part","bar",k,n],why:`Bottom: ${n} equal parts in the whole. Top: we have ${k} of them.`}}],
[3.2,"fraction of a group",()=>{const n=any([3,4,6,8]),k=rnd(1,n-1),a=fr(k,n);return{q:"What fraction of the dots are orange?",a,o:wrongs(a,fr(k,n-k),fr(n-k,n),fr(n,k),fr(k,n+1)),v:["some",k,n],why:`${n} dots in all, and ${k} ${k===1?"is":"are"} orange: ${a}.`}}],
[3.3,"fractions on a number line",()=>{const n=any([2,3,4,6,8]),k=rnd(1,n-1),a=fr(k,n);return{q:"What number is the star on?",a,o:wrongs(a,fr(k,n+1),fr(k+1,n),fr(n,k),fr(k+1,n+1)),v:["fline",k,n],why:`From 0 to 1 there are ${n} equal spaces. The star is ${k} ${k===1?"space":"spaces"} from 0: ${a}.`}}],
[3.4,"build with one-part fractions",()=>{const n=any([3,4,6,8]),k=rnd(2,Math.min(5,n-1)),a=fr(k,n);return{q:`${Array(k).fill(fr(1,n)).join(" + ")} = ?`,a,o:wrongs(a,fr(k,k*n),fr(1,n),fr(n,k),fr(1,k*n)),v:["part","bar",0,n],why:`${k} pieces that are each 1/${n} make ${a}. The parts stay the same size, so the ${n} does not change.`}}],
[3.5,"compare: same bottom number",()=>{const n=any([6,8]),K=shuffle(range(1,n-1)).slice(0,4).sort((x,y)=>y-x),big=rnd(0,1),L=big?K:[...K].reverse();return{q:`Which fraction is the ${big?"greatest":"least"}?`,a:fr(L[0],n),o:L.slice(1).map(k=>fr(k,n)),why:`All the parts are the same size, so ${big?"more":"fewer"} parts is ${big?"more":"less"}. ${L[0]} is the ${big?"most":"fewest"}.`}}],
[3.6,"fair shares",()=>{const n=any([3,4,6,8]),k=rnd(1,n===3?2:3),a=fr(k,n),w=k===1?"sandwich":"sandwiches";return{q:`${n} friends share ${k} ${w} equally. How much does each friend get?`,a,o:wrongs(a,fr(n,k),fr(1,n),fr(k,n+1),fr(k+1,n)),v:["bars",...Array(k).fill([0,n])],why:`Cut each sandwich into ${n} equal parts. Each friend gets 1 part from ${k===1?"it":"each"}: ${a}.`}}],
[3.7,"compare: same top number",()=>{const k=rnd(1,2),D=(k===1?shuffle([2,3,4,6,8]).slice(0,4):[3,4,6,8]).sort((x,y)=>x-y),big=rnd(0,1),L=big?D:[...D].reverse();return{q:`Which fraction is the ${big?"greatest":"least"}?`,a:fr(k,L[0]),o:L.slice(1).map(n=>fr(k,n)),why:`Same number of parts, so look at their size. ${big?"Fewer cuts means bigger":"More cuts means smaller"} parts, so ${fr(k,L[0])} is the ${big?"greatest":"least"}.`}}],
[3.8,"equal fractions with bars",()=>{const[a,b,c]=any(EQ),x=a*c/b;return{q:`${a}/${b} = ?/${c}`,a:x,v:["bars",[a,b],[0,c]],trap:{[a]:`The bottom parts are smaller, so it takes more of them to match.`},why:`Look straight down from the colored part. ${x} of the ${parts(c)} ${x===1?"is":"are"} just as long: ${a}/${b} = ${x}/${c}.`}}],
[3.9,"another name",()=>{const[a,b,c]=any(EQ),x=a*c/b,v=a/b,all=[2,3,4,6,8].flatMap(n=>range(1,n-1).map(k=>[k,n])).filter(([k,n])=>Math.abs(k/n-v)>.01);return{q:`Which fraction is the same amount as ${x}/${c}?`,a:fr(a,b),o:shuffle(all.filter(([,n])=>n<=4)).slice(0,3).map(([k,n])=>fr(k,n)),v:["part","bar",x,c],why:`Join the ${parts(c)} in groups of ${c/b}. ${x}/${c} is the same as ${a}/${b}.`}}],
/* Grade 4 */
[4.1,"equal fractions",()=>{const[a,b]=any([[1,2],[1,3],[2,3],[1,4],[3,4]]),k=rnd(2,4);return{q:`${a}/${b} = ?/${b*k}`,a:a*k,v:["part","bar",a,b],why:`Cut each part into ${k}. ${a} × ${k} = ${a*k}, so ${a}/${b} = ${a*k}/${b*k}.`}}],
[4.35,"add fractions",()=>{const n=any([5,6,8,10]),a=rnd(1,n-3),b=rnd(1,n-1-a),s=fr(a+b,n);return{q:`${a}/${n} + ${b}/${n} = ?`,a:s,o:wrongs(s,fr(a+b,2*n),fr(Math.abs(a-b)||n,n),fr(a+b+1,n),fr(a+b,n+1)),why:`The parts are all ${parts(n)}, so just count them: ${a} and ${b} is ${a+b}. The ${n} stays.`}}],
[4.6,"compare to one half",()=>{const F=n=>range(1,n-1).map(k=>[k,n]),all=[3,4,5,6,8,10].flatMap(F),hi=any(all.filter(([k,n])=>2*k>n)),lo=shuffle(all.filter(([k,n])=>2*k<n)).slice(0,3);return{q:"Which fraction is more than one half?",a:fr(...hi),o:lo.map(x=>fr(...x)),why:`Double the top number. ${hi[0]} + ${hi[0]} = ${2*hi[0]}, and that is more than ${hi[1]}. So ${fr(...hi)} is more than half.`}}]
];
BANK.fractions=MATH.fractions.map(([b,name,mk])=>({id:"m:fractions:"+name,k:"math",b,name,mk,fresh:true}));
const fracAsk=(...names)=>{const L=names.map(n=>MATH.fractions.find(q=>q[1]===n)[2]);return i=>L[i%L.length]()};

/* ---------- lessons ---------- */
LESSONS.splice(LESSONS.findIndex(l=>l.workout),0,
{id:"fequal",skill:"fractions",b:2.2,name:"Equal parts",line:"Halves, fourths, and eighths",
 watch:[["Here is a pizza. It is cut into 2 parts that are the same size. Each part is one half.",["part","pie",1,2]],
  ["Look out! This pizza has 2 parts, too. But one is bigger. These are not halves, because halves must be equal.",["uneven","pie",2]],
  ["Cut a pizza into 4 equal parts, and each part is one fourth. Cut it into 8 equal parts, and each part is one eighth.",["pies",[1,4],[1,8]]]],
 build:n=>n?shadeBuild(rnd(3,6),8,"bar",true):shadeBuild(rnd(2,3),4,"pie",true),
 ask:fracAsk("name the equal part","equal parts or not","name the colored part","equal parts or not","name the colored part")},
{id:"fsize",skill:"fractions",b:2.6,name:"More parts, smaller parts",line:"Why an eighth is less than a half",
 watch:[["Would you like one half of a cookie, or one eighth? 8 is more than 2. So is one eighth a bigger piece?",["pies",[0,2],[0,8]]],
  ["No! More parts means more cuts, and every piece gets smaller. One half is much bigger than one eighth.",["bars",[1,2],[1,4],[1,8]]],
  ["You can count parts past one whole, too. Here are five fourths. That is 1 whole circle and one fourth more.",["pies",[4,4],[1,4]]]],
 build:n=>foldBuild(n?8:4),
 ask:fracAsk("more parts, smaller parts","parts in a whole","how many more to a whole","count past one whole","more parts, smaller parts")},
{id:"fwrite",skill:"fractions",b:3.1,name:"Write a fraction",line:"What the top and bottom mean",
 watch:[["This is 3/4. The bottom number, 4, says how many equal parts are in the whole. The top number, 3, says how many parts we have.",["part","bar",3,4]],
  ["It takes three pieces of 1/4 to make 3/4. 1/4 + 1/4 + 1/4 = 3/4.",["part","pie",3,4]],
  ["A fraction is a number, so it has a spot on the number line. Make 4 equal hops from 0 to 1. After 3 hops, you are at 3/4.",["fline",3,4,true]]],
 build:n=>n?fhopBuild(rnd(2,5),6):shadeBuild(rnd(2,7),8,"bar"),
 ask:fracAsk("name the fraction","what the numbers mean","fractions on a number line","build with one-part fractions","fractions on a number line")},
{id:"fsame",skill:"fractions",b:3.6,name:"Same amount, new name",line:"Equal fractions, and which is bigger",
 watch:[["The top bar shows 1/2. Cut each part in two, and you get the bottom bar. The colored part is just as long, but now its name is 2/4.",["bars",[1,2],[2,4]]],
  ["Cut again, and it is 4/8. So 1/2, 2/4, and 4/8 are the same amount with different names.",["bars",[1,2],[2,4],[4,8]]],
  ["Which is bigger, 2/3 or 2/6? Both have 2 parts, but thirds are bigger than sixths. So 2/3 is bigger.",["bars",[2,3],[2,6]]]],
 build:n=>n?matchBuild(2,3,6):matchBuild(...any([[1,2,4],[1,2,6],[1,2,8]])),
 ask:fracAsk("equal fractions with bars","compare: same bottom number","compare: same top number","another name","equal fractions with bars")});

/* ---------- hands-on builds ---------- */
/* tap parts to color them */
function shadeBuild(k,n,shape,inWords){
  const on=new Set(),box=liveBox(),area=el("div",{}),name=inWords?fw(k,n):fr(k,n),w=thing(shape);
  const check=btn("Check it",()=>{if(on.size===k){area.inert=true;acts.remove();return builtIt(box,`You colored ${name}. The ${w} has ${n} equal parts, and ${k} are colored.`)}
    nudge(box,`You colored ${on.size}. You need ${k}. Tap a part again to clear it.`)}),acts=el("div",{class:"row"},check);
  const tap=(i,kb)=>{on.has(i)?on.delete(i):on.add(i);draw();if(kb)area.querySelectorAll("[role=button]")[i].focus({preventScroll:true})};
  const draw=()=>{area.replaceChildren(shape==="bar"?lsvg(480,102,`a bar in ${n} equal parts`,fracParts("bar",on,n,6,6,468,{h:90,tap})):lsvg(230,230,`a circle in ${n} equal parts`,fracParts("pie",on,n,5,5,220,{tap})));check.disabled=!on.size};
  draw();buildFrame(`Color ${name} of the ${w}. Tap the parts.`,area,acts,box);
}
/* fold paper in half, again and again */
function foldBuild(goal){
  let n=1;const box=liveBox(),area=el("div",{}),num=el("p",{class:"q"});
  const f=btn("Fold it in half",()=>{n*=2;draw();if(n===goal){acts.remove();builtIt(box,`Now there are ${n} equal parts. Each part is ${fw(1,n)}. More folds, more parts, and smaller parts!`)}else say(`${n} ${parts(n)}`)}),acts=el("div",{class:"row"},f);
  const draw=()=>{area.replaceChildren(lsvg(480,102,n===1?"a whole sheet of paper":`paper in ${n} equal parts`,fracParts("bar",n===1?0:1,n,6,6,468,{h:90})));num.textContent=n===1?"1 whole":`${n} ${parts(n)}`};
  draw();buildFrame(`Fold the paper until it has ${goal} equal parts. Watch the size of one part.`,el("div",{class:"stack"},area,num),acts,box);
}
/* hop along the number line from 0 */
function fhopBuild(k,n){
  let at=0;const box=liveBox(),area=el("div",{});
  const hop=btn(`Hop ${fr(1,n)}`,()=>{at++;draw();say(fr(at,n))}),undo=btn("Undo",()=>{at--;draw()},"btn alt small"),
    check=btn("Check it",()=>{if(at===k){acts.remove();return builtIt(box,`${k} hops of 1/${n} lands on ${fr(k,n)}.`)}nudge(box,`You are at ${fr(at,n)}. Can you get to ${fr(k,n)}?`)},"btn alt small"),acts=el("div",{class:"row"},hop,undo,check);
  const draw=()=>{area.replaceChildren(LPIC.fline(at,n,true));undo.disabled=check.disabled=!at;hop.disabled=at>=n-1};
  draw();buildFrame(`Start at 0. Hop to ${fr(k,n)}.`,area,acts,box);
}
/* color the bottom bar until it is as long as the top one */
function matchBuild(a,b,c){
  const x=a*c/b,box=liveBox(),area=el("div",{});let k=0;
  const check=btn("Check it",()=>{if(k===x){area.inert=true;acts.remove();return builtIt(box,`${a}/${b} = ${x}/${c}. Same amount, new name!`)}nudge(box,k<x?"The bottom one is too short. Color more.":"The bottom one is too long. Color less.")}),acts=el("div",{class:"row"},check);
  const tap=(i,kb)=>{k=i+1===k?i:i+1;draw();if(kb)area.querySelectorAll("[role=button]")[i].focus({preventScroll:true})};
  const draw=()=>{area.replaceChildren(lsvg(480,156,`${a}/${b} on top, and a bar in ${c} parts below`,[...fracParts("bar",a,b,6,6,468,{h:66}),...fracParts("bar",k,c,6,82,468,{h:66,tap,color:"#8ec5f5"})]));check.disabled=!k};
  draw();buildFrame(`The top bar shows ${a}/${b}. Color the bottom bar to match it.`,area,acts,box);
}
HANDS.lessons.push("Fold a sheet of paper in half three times. How many parts will you see when you open it?","Cut a sandwich into fourths. How many fourths make the whole sandwich?","Measure one half cup of water. How many one fourth cups fill it?");
