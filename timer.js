"use strict";
/* =====================================================================
   DAILY TIME and GROWN-UP CHECK
   Each player has minutes per day (30 unless a grown-up changes it).
   Only real use counts: app on screen, touched in the last 3 minutes,
   and not on a grown-ups page. Everything stays on this device.
   ===================================================================== */
const TKEY="paperzoo.time",PINKEY="paperzoo.pin",LIMIT=30,LIMITS=[10,15,20,30,45,60,0],IDLE=180000,GRACE=90000;
const store=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const fetchKey=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
let TM=(()=>{try{const o=JSON.parse(fetchKey(TKEY));return o&&typeof o==="object"&&!Array.isArray(o)?o:{}}catch(e){return{}}})();
const saveTime=()=>store(TKEY,JSON.stringify(TM));
const dayKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
/* today's record. A new day starts at zero and keeps the last two weeks for the grown-ups page. */
function today(id=PL.cur){
  const k=dayKey();let t=TM[id];
  if(!t||typeof t!=="object")t=TM[id]={day:k,used:0,extra:0,log:{}};
  if(t.day!==k){t.log=t.log||{};if(t.used>=30)t.log[t.day]=Math.round(t.used/60);
    for(const d of Object.keys(t.log).sort().slice(0,-14))delete t.log[d];Object.assign(t,{day:k,used:0,extra:0,w5:0,w1:0})}
  return t;
}
const limitMin=(s=S)=>Number.isFinite(s.limit)?s.limit:LIMIT;           // 0 means no limit
const leftSec=(id=PL.cur,s=S)=>{const m=limitMin(s);if(!m)return Infinity;const t=today(id);return m*60+t.extra-t.used};
const mins=s=>{const m=Math.max(1,Math.round(s/60));return m+(m===1?" minute":" minutes")};

let locked=null,lastTouch=Date.now(),lastTick=Date.now(),lastSave=0,overSince=0;
["pointerdown","keydown","pointermove","input"].forEach(e=>addEventListener(e,()=>{lastTouch=Date.now()},{passive:true,capture:true}));
const adultPage=()=>!!app.querySelector(".parent,.gatecard");
function timeTick(){
  const now=Date.now(),dt=Math.min(5000,Math.max(0,now-lastTick));lastTick=now;
  if(PL.cur==null){overSince=0;return}
  if(locked){if(leftSec()>0&&!locked.asking)unlock();return}             // for example, after midnight
  if(document.hidden||adultPage()||now-lastTouch>IDLE)return;
  const t=today();t.used+=dt/1000;if(now-lastSave>8000){lastSave=now;saveTime()}
  const l=leftSec();
  if(l<=0){if(!overSince)overSince=now;if(now-overSince>GRACE)lock();return}
  overSince=0;
  const m=limitMin()*60+t.extra;
  if(l<=60&&!t.w1&&m>120){t.w1=1;toast("1 minute left. Finish what you're doing.")}
  else if(l<=300&&!t.w5&&m>600&&l>60){t.w5=1;toast("5 minutes left")}
}
setInterval(timeTick,1000);
document.addEventListener("visibilitychange",()=>{lastTick=Date.now();if(document.hidden)saveTime();else{lastTouch=Date.now();timeCheck()}});
addEventListener("pagehide",saveTime);
/* called whenever a new screen appears, so a question is never cut off halfway */
function timeCheck(){if(!locked&&PL.cur!=null&&!adultPage()&&leftSec()<=0)lock()}

function toast(text){
  document.querySelector(".toast")?.remove();const t=el("div",{class:"toast",role:"status"},"⏰ "+text);document.body.append(t);
  if(S.little)say(text);setTimeout(()=>t.remove(),7000);
}
const BREAKS=["Get a drink of water.","Draw something you saw today.","Go outside and find 3 different leaves.","Build a tower taller than your knee.","Help someone at home with one small job.","Read a real book in a cozy spot.","Dance to one whole song.","Look out of a window. What is moving?"];
function lock(){
  if(locked)return;overSince=0;saveTime();
  const card=el("div",{class:"card stack lockcard"}),box=el("div",{class:"breakbox",role:"dialog","aria-modal":"true","aria-label":"Time for a break"},card);locked={box,asking:false};
  if(typeof stopRec==="function")stopRec();stopVoice();if(canTalk)speechSynthesis.cancel();
  app.inert=true;document.body.append(box);document.querySelector(".toast")?.remove();
  const idea=any(BREAKS),line=`You've played for ${mins(today().used)} today. Nice work, ${S.name}!`;
  const main=()=>{locked.asking=false;card.replaceChildren(el("div",{class:"lockart"},S.zoo.length?zooPic(S.zoo[S.zoo.length-1]):animal(7,1)),el("h1",{},"Time for a break"),el("p",{class:"q"},line),el("p",{},"Try this: "+idea),
      el("p",{class:"soft"},"Everything is saved. If you want to keep playing, ask a grown-up."),el("div",{},btn("I'm a grown-up",ask,"btn alt")))};
  const ask=()=>{locked.asking=true;card.replaceChildren(...gateParts(more,main))};
  const add=m=>{const t=today();t.extra=Math.max(t.extra,t.used-limitMin()*60)+m*60;t.w1=t.w5=0;saveTime();unlock()};
  const more=()=>card.replaceChildren(el("h2",{},"More time for "+S.name+"?"),el("p",{},"Played today: "+mins(today().used)+". Daily time: "+limitMin()+" minutes."),
    el("div",{class:"row"},[5,10,15,30].map(m=>btn("+"+m+" min",()=>add(m),"btn small"))),
    el("div",{class:"row"},btn("No limit today",()=>add(1440),"btn alt small"),btn("Settings",()=>{unlock();parent()},"btn alt small"),PL.list.length>1?btn("Switch player",()=>{unlock();PL.cur=null;players()},"btn alt small"):null),
    el("div",{},btn("No more today",main,"btn alt small")));
  main();card.querySelector("button").focus({preventScroll:true});
  if(S.little)say(`Time for a break! ${idea} Ask a grown-up if you want to play more.`,false,true);
}
function unlock(){if(!locked)return;locked.box.remove();locked=null;app.inert=false;overSince=0;lastTick=lastTouch=Date.now()}

/* ---------- grown-up check: a PIN if one is set, or a multiplication question ---------- */
const getPin=()=>{const p=fetchKey(PINKEY);return/^\d{4}$/.test(p||"")?p:null};
function gateParts(then,back){
  const pin=getPin(),box=el("p",{"aria-live":"polite"}),out=[];let test,ask,tries=0;
  const a=6+(Math.random()*4|0),b=12+(Math.random()*7|0);
  if(pin){ask="Enter your 4-digit PIN.";test=v=>v===pin}else{ask="What is "+a+" × "+b+"?";test=v=>+v===a*b}
  const inp=el("input",{type:"text",inputmode:"numeric",autocomplete:"off",maxlength:6,class:pin?"pin":"","aria-label":pin?"PIN":"Answer"});
  const go=()=>{if(test(inp.value.trim()))return then();inp.value="";tries++;box.textContent="Not quite. Try again.";
    if(tries>=5){tries=0;inp.disabled=open.disabled=true;box.textContent="Too many tries. Wait 30 seconds.";setTimeout(()=>{inp.disabled=open.disabled=false;box.textContent=""},30000)}};
  const open=btn("Open",go,"btn small");inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
  const q=el("p",{},ask);
  const forgot=pin?btn("Forgot the PIN?",()=>{const x=rnd(23,89),y=rnd(23,89);q.textContent=`Solve this to remove the PIN: ${x} × ${y}`;inp.className="";inp.setAttribute("aria-label","Answer");inp.value="";box.textContent="";test=v=>{if(+v!==x*y)return false;store(PINKEY,null);return true};forgot.remove()},"link"):null;
  out.push(el("h2",{},"Grown-ups only"),q,inp,box,el("div",{class:"row"},open,btn("Back",back,"btn alt small")),forgot);
  return out.filter(Boolean);
}
/* ---------- settings ---------- */
function timeSettings(tr){
  const t=today(),lim=limitMin(),msg=el("p",{"aria-live":"polite"});
  const seg=el("div",{class:"seg",style:"flex-wrap:wrap;justify-self:start",role:"group","aria-label":"Daily time"},LIMITS.map(m=>{const b=btn(m?m+" min":"No limit",()=>{S.limit=m;t.w1=t.w5=0;save();saveTime();parent(tr)},"");b.setAttribute("aria-pressed",m===lim);return b}));
  const past=Object.keys(t.log||{}).sort().slice(-6),day=d=>{const[y,m,x]=d.split("-");return new Date(y,m-1,x).toLocaleDateString(undefined,{weekday:"short"})};
  const pin=getPin(),inp=el("input",{type:"text",inputmode:"numeric",autocomplete:"off",maxlength:4,class:"pin",style:"max-width:210px","aria-label":"New 4-digit PIN",placeholder:"4 digits"});
  return el("section",{class:"card"},el("h3",{},"Screen time"),
    el("p",{},"Daily time for "+S.name+":"),seg,
    el("p",{},el("b",{},"Today: "+(t.used<30?"just started":mins(t.used))),past.length?".  Before: "+past.map(d=>day(d)+" "+t.log[d]).join(", ")+" (minutes)":""),
    t.extra>0?el("p",{class:"soft"},t.extra>=86400?"No limit for the rest of today.":"Extra time given today: "+mins(t.extra)+"."):null,
    el("p",{class:"soft"},"Only active time counts. It pauses when the app is closed or untouched for 3 minutes. Each child has a separate limit, and it starts over at midnight."),
    el("h3",{},"Grown-up PIN"),el("p",{},pin?"A PIN is on. It opens this page and adds time.":"Right now a multiplication question opens this page. If your child can solve it, use a PIN."),
    el("div",{class:"row"},inp,btn(pin?"Change PIN":"Set PIN",()=>{const v=inp.value.trim();if(!/^\d{4}$/.test(v)){msg.textContent="Use exactly 4 digits.";return}store(PINKEY,v);if(getPin()!==v){msg.textContent="The PIN couldn't be saved on this device.";return}parent(tr)},"btn small"),
      pin?btn("Remove PIN",()=>{store(PINKEY,null);parent(tr)},"btn alt small"):null),msg);
}

/* =====================================================================
   LEARN FIRST: chosen rooms stay shut until one Learn session is finished
   that day, or a grown-up opens them. Not used in Little Kid mode.
   S.learn = {off, rooms:[shut rooms], until:"2026-12-31" (open through that day)}
   ===================================================================== */
const ROOMN={play:"Play",make:"Make",shlokas:"Shlokas"},EARN=["read","math","lessons"];
const learnRule=()=>{const l=S.learn&&typeof S.learn==="object"?S.learn:{};return{off:!!l.off,rooms:Array.isArray(l.rooms)?l.rooms.filter(k=>ROOMN[k]):["play","make"],until:typeof l.until==="string"?l.until:""}};
const setRule=o=>{S.learn={...learnRule(),...o};save()};
const learnedToday=()=>S.log.some(l=>EARN.includes(l.t)&&!l.e&&dayKey(new Date(l.d))===dayKey());
const openByAdult=()=>learnRule().until>=dayKey();
const shutRooms=()=>{const l=learnRule();return S.little||l.off||openByAdult()||learnedToday()?[]:l.rooms};
const roomLocked=k=>shutRooms().includes(k);
const plusDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return dayKey(d)};
const niceDay=k=>{const[y,m,d]=k.split("-");return new Date(y,m-1,d).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})};
/* what a child sees on a shut room */
function roomSign(k,name){
  const c=EARN.map(t=>S.curs[t]).filter(x=>x&&x.i>0).sort((a,b)=>b.i-a.i)[0];
  return el("div",{class:"card stack sign"},el("h2",{},name+" opens after you learn"),
    el("p",{},c?`You're close! Finish your Learn animal. It has ${c.i} of 10 folds.`:"Fold one animal in Learn, and this opens for the rest of the day."),
    el("div",{class:"row"},btn("Go to Learn",()=>{S.room="learn";save();home()}),btn("Ask a grown-up",()=>gate(()=>openPage(k)),"btn alt")));
}
const openChoices=done=>el("div",{class:"row"},[["Today",0],["3 days",2],["1 week",6],["2 weeks",13]].map(([l,n])=>btn(l,()=>{setRule({until:plusDays(n)});done()},"btn small")));
function openPage(k){
  show(el("div",{class:"card stack gatecard",style:"max-width:560px;margin:60px auto"},el("h2",{},"Open every room for "+S.name+"?"),el("p",{},"Good for trips and holidays. The daily time limit still counts."),
    openChoices(()=>{S.room=k;save();home()}),el("div",{},btn("Not now",home,"btn alt small"))));
}
function learnSettings(tr){
  const l=learnRule(),again=()=>parent(tr);
  const tick=(on,t,fn)=>{const b=el("button",{class:"check"+(on?" on":""),type:"button","aria-pressed":on,onclick:fn},el("b",{},on?"✓":""),t);return b};
  return el("section",{class:"card"},el("h3",{},"Learn first"),
    tick(!l.off,"Keep rooms shut until "+S.name+" finishes one Learn session each day",()=>{setRule({off:!l.off});again()}),
    l.off?null:el("p",{},"Rooms to keep shut:"),l.off?null:el("div",{class:"row"},Object.keys(ROOMN).filter(k=>k!=="shlokas"||S.sh&&S.sh.on).map(k=>{const b=tick(l.rooms.includes(k),ROOMN[k],()=>{setRule({rooms:l.rooms.includes(k)?l.rooms.filter(x=>x!==k):[...l.rooms,k]});again()});b.style.width="auto";return b})),
    l.off?null:el("p",{},el("b",{},openByAdult()?"Every room is open through "+niceDay(l.until)+".":learnedToday()?"Open today. A Learn session is done.":l.rooms.length?"Shut right now.":"No rooms are shut.")),
    l.off?null:openByAdult()?el("div",{},btn("Go back to Learn first",()=>{setRule({until:""});again()},"btn alt small")):el("div",{class:"stack",style:"gap:8px"},el("p",{},"Trip or holiday? Open every room for:"),openChoices(again)));
}
