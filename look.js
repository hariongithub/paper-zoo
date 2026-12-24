"use strict";
/* =====================================================================
   MY LOOK: icon styles and background colors, chosen by each child.
   S.look = {icons:"paper|sticker|squish|chalk|neon", mat:"teal|..."}
   Everything is free to use. Looks are for fun, not a reward.
   ===================================================================== */
const ICONS={paper:"Paper",sticker:"Stickers",squish:"Squishy",chalk:"Chalk",neon:"Neon"};
const MATS={teal:["Teal","#17605c","#2b7570"],navy:["Night blue","#1f3a6e","#32508a"],purple:["Purple","#54357f","#6a4b97"],berry:["Berry","#8a2453","#a03c6a"],forest:["Forest","#2c5a2e","#407043"],cocoa:["Cocoa","#5d3d2b","#74523e"]};
const lookOf=(s=S)=>{const l=s.look||{};return{icons:ICONS[l.icons]?l.icons:"paper",mat:MATS[l.mat]?l.mat:"teal"}};
function applyLook(){
  const m=MATS[PL.cur==null?"teal":lookOf().mat],r=document.documentElement.style;
  r.setProperty("--mat",m[1]);r.setProperty("--mat-line",m[2]);document.querySelector('meta[name="theme-color"]').content=m[1];
}
/* card name: [emoji, color, body shape] */
const FACE={Reading:["📖","#ff8a5c",0],Math:["🔢","#4aa8ff",1],Lessons:["🍪","#ffc53d",2],Chess:["♞","#a583ee",3],"Pawn race":["🏁","#5ccf8f",0],"Memory match":["🐾","#ff86b8",1],"Fox and owl":["🦊","#ffa94d",2],Patterns:["🔷","#4fd0d6",3],
  Kitchen:["🍓","#ff7a7a",2],Crafts:["🧶","#b18cff",1],"Dress-up":["👑","#ff9fd0",3],"Hanuman Chalisa":["🪔","#ffb347",0],"Short shlokas":["🌸","#ff9db0",2]};
/* original squishy characters: a round body, a sleepy-happy face, and something to hold */
const BODY=["M50 10C78 8 94 30 92 56C90 82 74 92 50 92S10 82 8 56C6 30 22 12 50 10Z","M24 14C34 4 66 4 76 14C96 22 96 78 80 88C66 96 34 96 20 88C4 78 4 22 24 14Z","M50 8C62 24 92 40 92 64C92 84 74 93 50 93S8 84 8 64C8 40 38 24 50 8Z","M22 30C10 8 30 4 38 18C46 14 54 14 62 18C70 4 90 8 78 30C94 44 96 78 78 88C64 95 36 95 22 88C4 78 6 44 22 30Z"];
function squish(name){
  const[e,c,b]=FACE[name],s=sv("svg",{viewBox:"-24 0 148 100","aria-hidden":"true"});
  s.append(sv("path",{d:BODY[b],fill:c,stroke:"#15302e","stroke-width":3}),sv("ellipse",{cx:36,cy:28,rx:13,ry:6,fill:"#fff",opacity:.45,transform:"rotate(-24 36 28)"}),
    ...[33,67].flatMap(x=>[sv("circle",{cx:x,cy:52,r:6.5,fill:"#1d1d28"}),sv("circle",{cx:x-2,cy:50,r:2.2,fill:"#fff"}),sv("ellipse",{cx:x+(x<50?-7:7),cy:64,rx:6.5,ry:4,fill:"#ff4f7b",opacity:.5})]),
    sv("path",{d:"M44 60Q50 67 56 60",fill:"none",stroke:"#1d1d28","stroke-width":3,"stroke-linecap":"round"}),sv("text",{x:98,y:92,"text-anchor":"middle","font-size":38},e));
  return s;
}
function sticker(name){
  const[e]=FACE[name],t=o=>sv("text",{x:50,y:77,"text-anchor":"middle","font-size":72,...o},e);
  return sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"},t({class:"stk"}));
}
/* the picture on a home card, in the child's style. Chalk and neon redraw the paper picture with lines. */
function cardArt(name,paper){
  const k=lookOf().icons,f=FACE[name],box=el("div",{class:"art i-"+k},f&&k==="squish"?squish(name):f&&k==="sticker"?sticker(name):paper);
  if(f)box.style.setProperty("--c",f[1]);return box;
}
/* ---------- progress ---------- */
function pbar(v,max,label){
  const p=Math.max(0,Math.min(1,max?v/max:0));
  return el("span",{class:"pbar"+(p>=1?" full":""),role:"progressbar","aria-label":label,"aria-valuemin":0,"aria-valuemax":max,"aria-valuenow":Math.min(v,max)},el("i",{style:"width:"+(p*100).toFixed(1)+"%"}));
}
function cardProgress(name){
  const c=t=>{const x=S.curs[t];return[x?x.i:0,10,"folds"]},made=l=>[l.filter(r=>(S.made||{})[r.id]).length,l.length,"made"],lamps=l=>[l.filter(v=>lampOn(v.id)).length,l.length,"lamps lit"];
  return({Reading:()=>c("read"),Math:()=>c("math"),Chess:()=>c("chess"),Lessons:()=>[LESSONS.filter(l=>lessonDone(l.id)).length,LESSONS.length,"stars"],Kitchen:()=>made(RECIPES),Crafts:()=>made(CRAFTS),
    "Dress-up":()=>[unlocked(),STICK.length,"stickers open"],"Hanuman Chalisa":()=>lamps(CHALISA),"Short shlokas":()=>lamps(SHLOKAS)}[name]||(()=>null))();
}
/* today's learning, and which days this week had some. Days are never "lost". */
function todayStrip(){
  const done=learnedToday(),best=Math.max(0,...EARN.map(t=>S.curs[t]?S.curs[t].i:0)),v=done?10:best;
  const days=new Set(S.log.filter(l=>EARN.includes(l.t)).map(l=>dayKey(new Date(l.d)))),now=new Date(),sun=new Date(now.getFullYear(),now.getMonth(),now.getDate()-now.getDay());
  const wk=range(0,6).map(i=>{const d=new Date(sun);d.setDate(sun.getDate()+i);return[dayKey(d),"SMTWTFS"[i]]}),n=wk.filter(([k])=>days.has(k)).length;
  return el("section",{class:"today","aria-label":"Today"},el("div",{class:"tbar"},el("b",{},done?"⭐ Today's learning is done!":best?`Today's learning: ${best} of 10 folds`:"Today's learning: fold one animal"),pbar(v,10,"Today's learning")),
    el("div",{class:"week",role:"img","aria-label":n+(n===1?" day":" days")+" of learning this week"},wk.map(([k,l])=>el("span",{class:(days.has(k)?"on":"")+(k===dayKey()?" now":"")},days.has(k)?"★":l))));
}
/* ---------- picker ---------- */
function lookPage(){
  const set=o=>{S.look={...lookOf(),...o};save();applyLook();lookPage()},l=lookOf(),y=scrollY;
  const demo=k=>{const old=S.look;S.look={...l,icons:k};const a=cardArt("Reading",animal(0,0));const b=cardArt("Chess",sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"},piece("N",0,0)));S.look=old;return el("div",{class:"demo"},a,b)};
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},"My look"),btn("Done",home,"quit")),
    el("div",{class:"card stack"},el("h2",{},"Icons"),el("div",{class:"looks",role:"group","aria-label":"Icon style"},Object.entries(ICONS).map(([k,n])=>{const b=el("button",{type:"button",onclick:()=>set({icons:k})},demo(k),el("b",{},n));b.setAttribute("aria-pressed",k===l.icons);return b})),
      el("h2",{},"Background"),el("div",{class:"mats",role:"group","aria-label":"Background color"},Object.entries(MATS).map(([k,[n,c]])=>{const b=el("button",{type:"button",onclick:()=>set({mat:k})},el("i",{style:"background:"+c}),n);b.setAttribute("aria-pressed",k===l.mat);return b})),el("div",{},btn("Done",home))));
  scrollTo(0,y);
}
