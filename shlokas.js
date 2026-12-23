"use strict";
/* =====================================================================
   SHLOKAS: listen, repeat, learn the meaning, then two gentle games.
   Never scored and never timed. A finished verse lights a lamp.
   ===================================================================== */
const SCRIPTS={none:"English letters only",te:"+ తెలుగు",hi:"+ हिन्दी"};
const vname=v=>v.id[0]==="S"?v.g:v.id[0]==="D"?({D1:"Opening doha 1",D2:"Opening doha 2",D3:"Closing doha",D4:"Closing cheer"})[v.id]:"Verse "+ +v.id;
const lampOn=id=>!!(S.sh&&S.sh.done&&S.sh.done[id]);
const lampSvg=on=>sv("svg",{viewBox:"0 0 60 60","aria-hidden":"true",class:"lamp"},on?sv("path",{d:"M30 4C40 18 40 26 30 33C20 26 20 18 30 4Z",fill:"#ffb21a",stroke:"#c93a22","stroke-width":2}):sv("path",{d:"M30 24V33",stroke:"#8aa5a1","stroke-width":3}),
  sv("path",{d:"M4 34H56C54 50 42 56 30 56S6 50 4 34Z",fill:on?"#c8643c":"#b9c9c6",stroke:"#15302e","stroke-width":2.5}));
const verseText=(v,cls="")=>{const s=S.sh.script;return el("div",{class:"verse "+cls},v.en.map((x,i)=>el("div",{class:"vl"},el("b",{},x),s&&s!=="none"?el("span",{lang:s},v[s][i]):null)))};
function shlokaMenu(kind="C"){
  stopVoice();S.sh=S.sh||{};S.sh.done=S.sh.done||{};
  const list=kind==="C"?CHALISA:SHLOKAS,next=list.find(v=>!lampOn(v.id)),lit=list.filter(v=>lampOn(v.id)).length;
  const seg=el("div",{class:"seg",style:"background:#fff"},Object.entries(SCRIPTS).map(([k,l])=>{const b=btn(l,()=>{S.sh.script=k;save();shlokaMenu(kind)},"");b.setAttribute("aria-pressed",(S.sh.script||"none")===k);return b}));
  let g="";
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},kind==="C"?"Hanuman Chalisa":"Short shlokas"),btn("Menu",home,"quit")),
    el("div",{class:"stack"},el("p",{class:"mat-text"},lit?lit+" of "+list.length+" lamps are lit.":"Learn a verse to light its lamp. One verse a week is plenty."),seg,
      el("div",{class:"verses"},list.flatMap(v=>{const head=kind==="C"&&v.g!==g?el("h2",{class:"mat-text"},g=v.g):null;
        return[head,el("button",{type:"button",class:v===next?"up":"",onclick:()=>verse(v,kind)},lampSvg(lampOn(v.id)),el("span",{},el("strong",{},vname(v)),el("small",{},v.l||v.en[0]),v===next?el("em",{},lit?"Next →":"Start here →"):null))]}))));
}
function verse(v,kind,i=0){
  stopVoice();
  const steps=[vListen,vRepeat,vMeaning,vOrder,vMissing],next=()=>verse(v,kind,i+1);
  if(i>=steps.length){
    S.sh.done[v.id]=(S.sh.done[v.id]||0)+1;save();
    return show(el("div",{class:"card stack",style:"max-width:640px;margin:40px auto;text-align:center;justify-items:center"},el("div",{style:"width:160px"},lampSvg(true)),el("h1",{},"You lit the lamp!"),el("p",{class:"q"},"Now say it together with someone at home."),verseText(v),
      el("div",{class:"row"},btn("More verses",()=>shlokaMenu(kind)),btn("Listen again",()=>playVoice(v.id),"btn alt"))))}
  const body=el("div",{class:"card stack",style:"max-width:820px;margin:0 auto"});
  show(el("div",{class:"top"},el("h2",{style:"flex:1"},vname(v)),i?btn("← Back",()=>verse(v,kind,i-1),"quit"):null,btn("All verses",()=>shlokaMenu(kind),"quit")),body);
  steps[i](v,body,next);
}
const voiceRow=v=>{const no=el("p",{class:"soft"},"");const go=r=>async()=>{if(!await playVoice(v.id,r))no.textContent="There's no family voice for this verse yet. Ask a grown-up to say it with you."};
  return el("div",{class:"stack",style:"gap:8px"},el("div",{class:"row"},btn("▶ Listen",go(1),"btn"),btn("Slowly",go(.75),"btn alt")),no)};
function vListen(v,b,next){b.append(el("p",{class:"soft"},"Listen and follow along with your finger."),verseText(v,"big"),voiceRow(v),el("div",{},btn("Next",next)))}
function vRepeat(v,b,next){
  const n=v.en.length,said=new Set(),go=btn("Next",next);go.disabled=true;
  b.append(el("p",{class:"q"},"Your turn. Say each line out loud, then tap it."),voiceRow(v),
    ...v.en.map((x,i)=>{const c=el("button",{class:"check vsay",type:"button","aria-pressed":"false",onclick:()=>{const on=c.classList.toggle("on");c.setAttribute("aria-pressed",on);c.firstChild.textContent=on?"✓":"";on?said.add(i):said.delete(i);go.disabled=said.size<n}},el("b",{}),el("span",{},x,S.sh.script&&S.sh.script!=="none"?el("small",{lang:S.sh.script},v[S.sh.script][i]):null));return c}),el("div",{},go));
}
function vMeaning(v,b,next){
  b.append(el("p",{class:"soft"},"What it means"),el("p",{class:"q"},v.m),el("div",{},hear("Hear it",v.m)),el("h3",{},"Words to know"),el("div",{class:"wordlist"},shuffle(v.w).slice(0,5).map(([a,m])=>el("p",{},el("b",{},a),"  "+m))),el("div",{},btn("Next",next)));
}
const kind=(box,ok,t,next)=>{box.className="fb"+(ok?" ok stack":"");box.replaceChildren(el("p",{},t),ok?el("div",{},btn("Next",next)):"");if(ok)box.scrollIntoView({block:"nearest",behavior:"smooth"})};
/* put one line back in order. After a miss the full line is shown to copy. */
function vOrder(v,b,next){
  const line=v.en.filter(x=>x.split(" ").length>=2).sort((a,c)=>c.split(" ").length-a.split(" ").length)[0]||v.en[0],w=line.split(" "),help=el("p",{class:"soft"},"");
  let t=0;const box=el("div",{"aria-live":"polite"});
  const pool=shuffle(w.map((t,id)=>({t,id})));if(pool.length>1&&pool.every((p,i)=>p.t===w[i]))pool.reverse();
  let put=[];const slots=el("div",{class:"slots"}),tray=el("div",{class:"tiles"});
  const check=btn("Check it",()=>{if(put.every((p,i)=>p.t===w[i])){acts.remove();tray.remove();return kind(box,true,"That's the line! "+line,next)}t++;help.textContent=line;put=[];draw();kind(box,false,"Almost. Look at the line and build it again.")}),undo=btn("Undo",()=>{put.pop();draw()},"btn alt small"),acts=el("div",{class:"row"},check,undo);
  const draw=()=>{slots.replaceChildren(...put.map((p,i)=>btn(p.t,()=>{put.splice(i,1);draw()},"tile word")));tray.replaceChildren(...pool.map(p=>{const u=put.includes(p),x=btn(p.t,()=>{put.push(p);draw()},"tile word"+(u?" used":""));x.disabled=u;return x}));check.disabled=put.length<w.length;undo.disabled=!put.length};
  draw();b.append(el("p",{class:"q"},"Build the line."),voiceRow(v),help,slots,tray,acts,box);
}
function vMissing(v,b,next){
  const li=rnd(0,v.en.length-1),ws=v.en[li].split(" "),long=ws.map((x,i)=>i).filter(i=>ws[i].length>2),k=any(long.length?long:[0]),a=ws[k];
  const all=[...new Set([...CHALISA,...SHLOKAS].flatMap(x=>x.en.flatMap(y=>y.split(" "))))].filter(x=>x.length>2&&!v.en.join(" ").split(" ").includes(x));
  const box=el("div",{"aria-live":"polite"}),opts=shuffle([a,...shuffle(all).slice(0,2)]);
  const bs=opts.map(o=>btn(o,()=>{if(o===a){bs.forEach(x=>x.disabled=true);bs[opts.indexOf(o)].classList.add("yes");gap.textContent=a;kind(box,true,"Yes! "+v.en[li],next)}else{bs[opts.indexOf(o)].classList.add("no");bs[opts.indexOf(o)].disabled=true;kind(box,false,"Not that one. Say the line out loud and listen for it.")}},"opt"));
  const gap=el("span",{class:"gap"},"_____");
  b.append(el("p",{class:"soft"},"Which word is missing?"),el("div",{class:"verse big"},v.en.map((x,i)=>el("div",{class:"vl"},el("b",{},i===li?ws.flatMap((y,j)=>[j===k?gap:y," "]):x)))),voiceRow(v),el("div",{class:"opts"},bs),box);
}
