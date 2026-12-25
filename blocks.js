"use strict";
/* =====================================================================
   BLOCK PICTURES (Little Kid mode): build a picture from pattern blocks.
   1 star:  colored picture, every block is already turned the right way
   2 stars: colored picture, tap a block to turn it
   3 stars: gray picture with lines, tap to turn
   4 stars: only the outside shape. Any blocks that fill it are right.
   A picture is a list of blocks: kind, turn (steps of 30 degrees), and the
   first corner x,y. One unit is one block side, and y goes up.
   S.blk = {lv, up, done:{"level name": times}}
   ===================================================================== */
const BLK={H:["yellow hexagon","#ffcf24",[0,2,4,6,8,10],2],Z:["red trapezoid","#d9342b",[0,0,4,6,8],12],D:["blue diamond","#2f6fe0",[0,2,6,8],6],T:["green triangle","#2e9e44",[0,4,8],4],S:["orange square","#ff8a1c",[0,3,6,9],3],N:["tan diamond","#e3c48d",[0,1,6,7],6]};
const BPICS=[
  [1,"boat","Z6,2,0 D6,3,0 Z0,0.5,0 T0,1,0.866"],
  [1,"house","S0,0,0 S0,1,0 Z0,0,1 T0,0.5,1.866"],
  [1,"ice cream","H0,0,0 Z6,1.5,0 T6,1,-0.866 T0,0,1.7321"],
  [1,"fish","H0,0,0 T8,1.5,0.866 T10,1,1.7321 T0,0,1.7321"],
  [1,"tree","S0,1,-1 Z0,0,0 D4,3,0 Z0,0.5,0.866 T0,1,1.7321"],
  [1,"star","H0,0,0 T6,1,0 T8,1.5,0.866 T10,1,1.7321 T0,0,1.7321 T2,-0.5,0.866 T4,0,0"],
  [2,"monster truck","S0,0,0 S0,1,0 S0,2,0 S0,3,0 Z0,1,1 H0,0,-1.7321 H0,3,-1.7321"],
  [2,"rocket","S0,0,0 S0,0,1 S0,0,2 T0,0,3 D9,1,1 D7,0,1 T6,1,0"],
  [2,"turtle","H0,0,0 T6,1,0 T8,1.5,0.866 T10,1,1.7321 T2,-0.5,0.866 T4,0,0 S0,0,1.7321"],
  [2,"butterfly","D2,0,0 H0,0.5,0.866 H0,-1.5,0.866 D0,0,0 D4,0,0 T6,0.5,2.5981"],
  [2,"flower","H0,0,2 T8,1.5,2.866 T10,1,3.7321 T0,0,3.7321 T2,-0.5,2.866 T4,0,2 S0,0,1 S0,0,0 N2,1,0 N3,0,0"],
  [3,"robot","S0,0,0 S0,0,1 S0,1,0 S0,1,1 S0,0.5,2 T0,0.5,3 D9,2,2 D7,0,2 S0,0,-1 S0,1,-1"],
  [3,"castle","S0,0,0 S0,0,1 S0,0,2 S0,3,0 S0,3,1 S0,3,2 S0,1,0 S0,1,1 S0,2,0 S0,2,1 T0,0,3 T0,3,3 Z0,1,2"],
  [3,"caterpillar","H0,0,0 H0,1.5,-0.866 H0,3,0 H0,4.5,-0.866 T6,1,0 T6,2.5,-0.866 T6,4,0 T6,5.5,-0.866 T10,5.5,0.866 T0,4.5,0.866"],
  [3,"snowflake","H0,0,0 T6,1,0 T8,1.5,0.866 T10,1,1.7321 T0,0,1.7321 T2,-0.5,0.866 T4,0,0 D4,0.5,-0.866 D6,2,0 D8,2,1.7321 D10,0.5,2.5981 D0,-1,1.7321 D2,-1,0"],
  [3,"sunflower","H0,0,0 S6,1,0 S8,1.5,0.866 S10,1,1.7321 S0,0,1.7321 S2,-0.5,0.866 S4,0,0 T7,0,0 T9,1,0 T11,1.5,0.866 T1,1,1.7321 T3,0,1.7321 T5,-0.5,0.866"],
  [4,"bunny","H0,0,0 D2,1.5,0.866 D2,-0.5,0.866"],
  [4,"mountain","T0,0,0 T2,1,0 T0,1,0 T2,2,0 T0,2,0 T0,0.5,0.866 T2,1.5,0.866 T0,1.5,0.866 T0,1,1.7321"],
  [4,"star","H0,0,0 T6,1,0 T8,1.5,0.866 T10,1,1.7321 T0,0,1.7321 T2,-0.5,0.866 T4,0,0"],
  [4,"sailboat","T6,1,0 T6,2,0 T6,3,0 T6,4,0 T8,1,0 T8,2,0 T8,3,0 T0,1,0 T2,2,0 T0,2,0 T0,1.5,0.866"],
  [4,"heart","T6,1,0 T8,1,0 T6,2,0 T8,2,0 T6,3,0 T8,3,0 T6,4,0 T6,1.5,-0.866 T8,1.5,-0.866 T6,2.5,-0.866 T8,2.5,-0.866 T6,3.5,-0.866 T6,2,-1.7321 T8,2,-1.7321 T6,3,-1.7321 T6,2.5,-2.5981 Z0,0,0 Z0,2,0"]
].map(([lv,name,s])=>({lv,name,id:lv+" "+name,p:s.split(" ").map(b=>{const[r,x,y]=b.slice(1).split(",").map(Number);return{t:b[0],r,x,y}})}));
const bturn=(t,r)=>((r%BLK[t][3])+BLK[t][3])%BLK[t][3];            // turns that look the same count as one
function bpts(t,r,x=0,y=0){return BLK[t][2].map(d=>{const p=[x,y],a=(d+r)*Math.PI/6;x+=Math.cos(a);y+=Math.sin(a);return p})}
const bmid=P=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);return[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]};
/* the small triangles a block covers (not squares or tan diamonds, which never appear at 4 stars) */
function bcells(t,P){
  const c=[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
  const tri={T:()=>[P],D:()=>[[P[0],P[1],P[3]],[P[1],P[2],P[3]]],Z:()=>[[P[0],P[1],P[4]],[P[1],P[3],P[4]],[P[1],P[2],P[3]]],H:()=>P.map((p,i)=>[p,P[(i+1)%6],c])}[t]();
  return tri.map(q=>({q,k:Math.round((q[0][0]+q[1][0]+q[2][0])/3*20)+","+Math.round((q[0][1]+q[1][1]+q[2][1])/3*20)}));
}
const blkSvg=(ids,vb="0 0 100 100")=>{const pic=BPICS.find(p=>p.id===ids),P=pic.p.map(b=>bpts(b.t,b.r,b.x,b.y)),A=P.flat(),x0=Math.min(...A.map(p=>p[0])),x1=Math.max(...A.map(p=>p[0])),y0=Math.min(...A.map(p=>p[1])),y1=Math.max(...A.map(p=>p[1])),k=92/Math.max(x1-x0,y1-y0);
  return sv("svg",{viewBox:vb,"aria-hidden":"true"},...P.map((q,i)=>sv("polygon",{points:q.map(([x,y])=>(50+(x-(x0+x1)/2)*k).toFixed(1)+","+(50-(y-(y0+y1)/2)*k).toFixed(1)).join(" "),fill:BLK[pic.p[i].t][1],stroke:"#15302e","stroke-width":2,"stroke-linejoin":"round"})))};
const blkBook=()=>{const b=S.blk=S.blk||{};b.lv=[1,2,3,4].includes(b.lv)?b.lv:1;b.up=b.up||0;b.done=b.done||{};return b};

function blocksPlay(last="",harder=false){
  const B=blkBook(),lv=B.lv,all=BPICS.filter(p=>p.lv===lv&&p.id!==last),least=Math.min(...all.map(p=>B.done[p.id]||0)),pic=any(all.filter(p=>(B.done[p.id]||0)===least)),free=lv===4;
  const slots=pic.p.map(b=>{const P=bpts(b.t,b.r,b.x,b.y);return{...b,r:bturn(b.t,b.r),P,m:bmid(P),full:false}});
  const cells=new Map();if(free)slots.forEach(s=>bcells(s.t,s.P).forEach(c=>cells.set(c.k,{q:c.q,on:null})));
  const corners=[...new Map([...cells.values()].flatMap(c=>c.q).map(p=>[p.map(v=>v.toFixed(2)).join(),p])).values()];
  const kinds=free?["H","Z","D","T"]:["H","Z","D","T","S","N"].filter(t=>slots.some(s=>s.t===t));
  const placed=[],turns={},at={},miss={};let done=false,helps=0,drag=null,glow="",s=1,ox=0,oy=0,tray={};
  /* tapping walks through only the turns this picture needs, plus one that is wrong, so little ones never tap for long */
  for(const t of kinds){const n=BLK[t][3];let a;
    if(free)a=[...new Set([0,2,4,6,8,10].map(r=>bturn(t,r)))];
    else{a=[...new Set(slots.filter(x=>x.t===t).map(x=>x.r))];if(lv>1&&a.length===1&&t!=="H"&&t!=="S")a.unshift(bturn(t,a[0]+(t==="Z"?6:2)))}
    turns[t]=a;at[t]=0;miss[t]=0}
  const spots=(t,r)=>{                                         // every place this block can go right now
    if(!free)return slots.filter(x=>x.t===t&&!x.full&&(r==null||x.r===r));
    return corners.map(([x,y])=>{const P=bpts(t,r,x,y),c=bcells(t,P);return c.every(q=>cells.has(q.k)&&!cells.get(q.k).on)?{t,r,P,m:bmid(P),c}:null}).filter(Boolean)};
  const usable=t=>free?turns[t].some(r=>spots(t,r).length):spots(t).length>0;
  const turnOf=t=>lv===1?(spots(t)[0]||{r:turns[t][0]}).r:turns[t][at[t]%turns[t].length];
  const box=sv("svg",{class:"lblk",role:"group","aria-label":"Block picture: "+pic.name});
  const px=([x,y])=>(ox+x*s).toFixed(1)+","+(oy-y*s).toFixed(1),shape=(P,o)=>sv("polygon",{points:P.map(px).join(" "),"stroke-linejoin":"round",...o});
  const A=slots.flatMap(x=>x.P),x0=Math.min(...A.map(p=>p[0])),x1=Math.max(...A.map(p=>p[0])),y0=Math.min(...A.map(p=>p[1])),y1=Math.max(...A.map(p=>p[1])),bw=x1-x0,bh=y1-y0;
  function layout(){                                           // try the tray on the right and below, keep whichever makes blocks biggest
    const W=box.clientWidth||800,H=box.clientHeight||560,n=kinds.length,c=2.2;let best=null;
    for(let cols=1;cols<=n;cols++){const rows=Math.ceil(n/cols);
      for(const side of[true,false]){const k=Math.min(110,side?Math.min(W/(bw+cols*c+1),H/Math.max(bh+.5,rows*c)):Math.min(W/Math.max(bw+.5,cols*c),H/(bh+rows*c+.8)));if(!best||k>best.k+.5)best={k,cols,rows,side}}}
    s=best.k;const tw=best.cols*c*s,th=best.rows*c*s,cx=best.side?(W-tw)/2:W/2,cy=best.side?H/2:(H-th)/2;
    ox=cx-(x0+x1)/2*s;oy=cy+(y0+y1)/2*s;tray={};
    kinds.forEach((t,i)=>{const r=Math.floor(i/best.cols),inRow=Math.min(best.cols,n-r*best.cols),q=i%best.cols,bx=best.side?W-tw:(W-inRow*c*s)/2,by=best.side?(H-th)/2:H-th;tray[t]={x:bx+q*c*s,y:by+r*c*s,z:c*s}});
    box.setAttribute("viewBox",`0 0 ${W} ${H}`);return best.side?{x:W-tw,y:0,width:tw,height:H}:{x:0,y:H-th,width:W,height:th};
  }
  const around=(t,r,X,Y)=>{const P=bpts(t,r),m=bmid(P);return P.map(([x,y])=>(X+(x-m[0])*s).toFixed(1)+","+(Y-(y-m[1])*s).toFixed(1)).join(" ")};
  function draw(){
    const T=layout(),K=[sv("rect",{...T,fill:"#e4eceb"})],line={stroke:"#15302e","stroke-width":2.5};
    if(free)slots.forEach(x=>K.push(shape(x.P,{fill:"#9fb0ad",stroke:"#9fb0ad","stroke-width":3})));
    else slots.forEach(x=>K.push(shape(x.P,x.full?{fill:BLK[x.t][1],...line}:{fill:lv===3?"#dfe6e4":BLK[x.t][1],"fill-opacity":lv===3?1:.28,stroke:"#7d908d","stroke-width":2.5,class:glow===x.t?"glow":""})));
    placed.forEach(b=>{const e=shape(b.P,{fill:BLK[b.t][1],...line,class:"put"});e.addEventListener("click",()=>{if(done)return;b.c.forEach(c=>cells.get(c.k).on=null);placed.splice(placed.indexOf(b),1);tone(260,"sine",.15,.2);draw()});K.push(e)});
    if(!done)kinds.forEach(t=>{const q=tray[t],ok=usable(t),g=sv("g",{class:"tray"+(ok?"":" out"),"data-t":t,role:"button",tabindex:ok?0:-1,"aria-disabled":!ok,"aria-label":BLK[t][0]},sv("rect",{x:q.x,y:q.y,width:q.z,height:q.z,fill:"transparent"}),
        sv("polygon",{points:around(t,turnOf(t),q.x+q.z/2,q.y+q.z/2),fill:BLK[t][1],...line,"stroke-linejoin":"round"}));
      if(ok){g.addEventListener("pointerdown",e=>grab(e,t));
        g.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();const r=turns[t].find(r=>spots(t,r).length);put(spots(t,r)[0]);const n=box.querySelector(`[data-t=${t}]`);if(n)n.focus()})}
      K.push(g)});
    if(drag)K.push(drag.e);box.replaceChildren(...K);
  }
  const where=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top-(e.pointerType==="touch"?s*.4:0)]};   // held a little above the finger
  function grab(e,t){
    if(drag||done||e.button)return;e.preventDefault();const r=turnOf(t);
    drag={t,r,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,e:sv("polygon",{fill:BLK[t][1],stroke:"#15302e","stroke-width":3,"stroke-linejoin":"round","pointer-events":"none",class:"held",visibility:"hidden"})};
    box.append(drag.e);try{box.setPointerCapture(e.pointerId)}catch(_){}
  }
  box.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<12)return;drag.moved=true;drag.at=where(e);drag.e.setAttribute("points",around(drag.t,drag.r,...drag.at));drag.e.setAttribute("visibility","visible")});
  box.addEventListener("pointercancel",e=>{if(drag&&e.pointerId===drag.id){drag=null;draw()}});
  box.addEventListener("pointerup",e=>{
    if(!drag||e.pointerId!==drag.id)return;const{t,r,moved,at:p}=drag;drag=null;
    if(!moved){if(lv>1&&turns[t].length>1){at[t]++;tone(480,"sine",.1,.2)}else say(BLK[t][0]+"!");return draw()}
    const far=x=>Math.hypot(ox+x.m[0]*s-p[0],oy-x.m[1]*s-p[1])/s,near=l=>l.map(x=>[far(x),x]).sort((a,b)=>a[0]-b[0])[0];
    const hit=near(spots(t,lv===1?null:r));if(hit&&hit[0]<.75)return put(hit[1]);
    const over=near(slots.filter(x=>free||!x.full));
    if(!over||over[0]>1.1)return draw();                       // let go away from the picture: nothing happens
    helps++;
    if(free){say("That does not fit there.");return draw()}
    const same=near(spots(t));
    if(same&&same[0]<.75){if(++miss[t]>=3){miss[t]=0;return put(same[1])}say("Turn it! Tap the block.")}   // third try: it turns by itself
    else{glow=t;after(1800,()=>{glow="";if(!drag)draw()});say("Not there. Look at the shape.")}
    draw();
  });
  function put(x){
    if(free){placed.push(x);x.c.forEach(c=>cells.get(c.k).on=x)}else x.full=true;
    const n=free?placed.length:slots.filter(q=>q.full).length;tone(330+n*30);
    done=free?[...cells.values()].every(c=>c.on):slots.every(q=>q.full);
    if(!done){say(BLK[x.t][0]+"!");return draw()}
    B.done[pic.id]=(B.done[pic.id]||0)+1;let up=false;if(helps<=3&&++B.up>=3&&lv<4){B.lv++;B.up=0;up=true}save();
    draw();box.classList.add("win");after(400,yaySound);after(700,()=>say(`You built the ${pic.name}!`));after(4000,()=>blocksPlay(pic.id,up));
  }
  const stars=el("div",{class:"lstars",role:"group","aria-label":"How hard"},[1,2,3,4].map(n=>{const b=navBtn("lstar",n+(n===1?" star":" stars"),()=>{B.lv=n;B.up=0;save();blocksPlay()},el("b",{},String(n)),el("span",{},"⭐"));b.setAttribute("aria-pressed",n===lv);return b}));
  const ask=free?`Fill the ${pic.name}! You can use any blocks.`:lv===1?`Build the ${pic.name}! Drag the blocks.`:`Build the ${pic.name}! Tap a block to turn it.`;
  let first=harder;playPage(box,()=>{const t=(first?"Harder blocks now! ":"")+ask;first=false;return t},stars);draw();
  if(window.ResizeObserver){let w=box.clientWidth,h=box.clientHeight;const o=new ResizeObserver(()=>{if(!box.isConnected)return o.disconnect();if(box.clientWidth!==w||box.clientHeight!==h){w=box.clientWidth;h=box.clientHeight;draw()}});o.observe(box)}
}
PLAYS.splice(PLAYS.findIndex(p=>p.name==="Shape puzzle")+1,0,{name:"Block pictures",icon:()=>blkSvg("2 rocket"),go:()=>blocksPlay()});
