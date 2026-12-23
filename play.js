"use strict";
/* =====================================================================
   PLAY ROOM: memory match, tic-tac-toe, patterns, pawn race.
   Games don't fold animals, so they stay games and not a shortcut.
   ===================================================================== */
let gameNo=0;                                              // stops old timers when a screen changes
const later=(ms,fn)=>{const g=gameNo;setTimeout(()=>{if(g===gameNo)fn()},ms)};
function gamePage(title,...kids){gameNo++;show(el("div",{class:"top"},el("h1",{style:"flex:1"},title),btn("Menu",()=>{gameNo++;home()},"quit")),el("div",{class:"card stack",style:"max-width:900px;margin:0 auto"},...kids))}
const picker=(opts,cur,fn)=>el("div",{class:"seg",style:"justify-self:start"},opts.map(([k,l])=>{const b=btn(l,()=>fn(k),"");b.setAttribute("aria-pressed",k===cur);return b}));
const party=(t,again)=>el("div",{class:"fb ok stack"},el("h3",{},t),el("div",{},btn("Play again",again)));

/* ---- memory ---- */
function memoryGame(mode="pics"){
  const pairs=mode==="pics"?shuffle(range(0,7)).slice(0,6).map(i=>[["pic",i],["pic",i]])
    :(()=>{const seen=new Set(),o=[];while(o.length<6){const a=rnd(2,9),b=rnd(2,9);if(!seen.has(a*b)){seen.add(a*b);o.push([["txt",a+" × "+b],["txt",""+a*b]])}}return o})();
  const cards=shuffle(pairs.flatMap((p,i)=>p.map(f=>({i,f}))));let open=[],left=6,turns=0,lock=false;
  const info=el("p",{class:"soft"},"Turn over two cards. Find the pairs."),end=el("div",{"aria-live":"polite"});
  const face=([k,v])=>k==="pic"?animal(v,v%PAPERS.length):el("b",{},v),label=([k,v])=>k==="pic"?ANIMALS[v].n:v;
  const bs=cards.map((c,n)=>{const b=el("button",{type:"button",class:"mem","aria-label":"Card "+(n+1),onclick:()=>{
    if(lock||open.includes(n)||b.classList.contains("got"))return;
    b.classList.add("up");b.replaceChildren(face(c.f));b.setAttribute("aria-label",label(c.f));open.push(n);
    if(open.length<2)return;turns++;info.textContent="Turns: "+turns;const[x,y]=open;
    if(cards[x].i===cards[y].i){[x,y].forEach(k=>bs[k].classList.add("got"));open=[];if(!--left)end.append(party("You found them all!",()=>memoryGame(mode)))}
    else{lock=true;later(1100,()=>{[x,y].forEach(k=>{bs[k].classList.remove("up");bs[k].replaceChildren();bs[k].setAttribute("aria-label","Card "+(k+1))});open=[];lock=false})}}});return b});
  gamePage("Memory match",picker([["pics","Animals"],["math","Times facts"]],mode,memoryGame),info,el("div",{class:"memgrid"},bs),end);
}
/* ---- tic-tac-toe ---- */
const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const won3=b=>LINES3.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]));
function tttPick(b){                                       // wins or blocks when it can, but misses some
  const free=range(0,8).filter(i=>!b[i]),hit=p=>free.find(i=>{const c=[...b];c[i]=p;return won3(c)});
  if(Math.random()<.75){const w=hit("O");if(w!=null)return w;const k=hit("X");if(k!=null)return k}
  return!b[4]&&Math.random()<.5?4:any(free);
}
function tttGame(mode="ipad"){
  const b=Array(9).fill("");let turn="X",over=false;const info=el("p",{class:"q","aria-live":"polite"},""),end=el("div",{});
  const mark=p=>p==="X"?animal(0,0):animal(7,1);           // foxes and owls
  const name=p=>p==="X"?"Fox":"Owl";
  const put=i=>{if(over||b[i])return;b[i]=turn;cells[i].replaceChildren(mark(turn));cells[i].setAttribute("aria-label",name(turn));
    const w=won3(b);if(w){over=true;w.forEach(k=>cells[k].classList.add("win"));info.textContent=name(turn)+" wins!";end.append(party(mode==="ipad"&&turn==="O"?"Good game. Want to try again?":"Three in a row!",()=>tttGame(mode)));return}
    if(b.every(Boolean)){over=true;info.textContent="It's a tie!";end.append(party("Nobody could be tricked.",()=>tttGame(mode)));return}
    turn=turn==="X"?"O":"X";tell();if(mode==="ipad"&&turn==="O")later(700,()=>put(tttPick(b)))};
  const tell=()=>info.textContent=mode==="ipad"?(turn==="X"?"Your turn. You are the fox.":"The owl is thinking."):name(turn)+"'s turn";
  const cells=range(0,8).map(i=>el("button",{type:"button",class:"cell","aria-label":"Empty square "+(i+1),onclick:()=>{if(mode==="ipad"&&turn==="O")return;put(i)}}));
  tell();gamePage("Fox and owl",picker([["ipad","Play the iPad"],["two","Two players"]],mode,tttGame),info,el("div",{class:"ttt"},cells),end);
}
/* ---- patterns ---- */
const PAT=[["AB",[0,1]],["ABC",[0,1,2]],["AAB",[0,0,1]],["ABB",[0,1,1]],["ABCB",[0,1,2,1]],["AABB",[0,0,1,1]],["ABAC",[0,1,0,2]]];
function patternGame(round=0,lv=0){
  const unit=PAT[Math.min(PAT.length-1,lv)][1],kinds=shuffle(Object.keys(SHAPES3).filter(k=>k!=="rectangle"&&k!=="oval")),cols=shuffle(COLORS.slice(0,6));
  const items=range(0,3).map(i=>[kinds[i],cols[i][1]]),n=unit.length*2+rnd(1,unit.length-1||1),seq=range(0,n-1).map(i=>items[unit[i%unit.length]]),ans=items[unit[n%unit.length]];
  const draw=([k,c])=>shapeSvg(SHAPES3[k],c);
  const opts=shuffle([ans,...shuffle([...items.filter(x=>x!==ans),[ans[0],cols[4][1]],[kinds[4],ans[1]]]).slice(0,3)]);
  let miss=0;const box=el("div",{"aria-live":"polite"}),q=el("span",{class:"pslot"},"?");
  const bs=opts.map(o=>el("button",{type:"button",class:"popt","aria-label":cols.find(c=>c[1]===o[1])[0]+" "+o[0],onclick:e=>{const b=e.currentTarget;
    if(o===ans){bs.forEach(x=>x.disabled=true);b.classList.add("win");q.replaceChildren(draw(ans));q.classList.add("on");
      box.replaceChildren(round>=4?party("Five patterns solved!",()=>patternGame(0,Math.min(lv,3))):el("div",{class:"fb ok stack"},el("h3",{},"You found the rule!"),el("div",{},btn("Next pattern",()=>patternGame(round+1,miss?Math.max(0,lv):lv+1)))))}
    else{miss++;b.disabled=true;b.classList.add("gone");box.replaceChildren(el("p",{class:"fb"},"Say the pattern out loud from the start. Where does it begin again?"))}}},draw(o)));
  gamePage("What comes next?",el("p",{class:"soft"},"Pattern "+(round+1)+" of 5"),el("div",{class:"pseq"},seq.map(x=>el("span",{class:"pslot on"},draw(x))),q),el("div",{class:"popts"},bs),box);
}
/* ---- pawn race: only pawns, first one across wins ---- */
const pawnMoves=(b,w)=>b.flatMap((c,s)=>c&&isW(c)===w?reach(b,s).map(t=>[s,t]):[]);
const step2=(b,[a,z])=>{const n=[...b];n[z]=n[a];n[a]="";return n};
const across=(b,w)=>w?b.slice(0,8).includes("P"):b.slice(56).includes("p");
function pawnScore(b){let v=0;b.forEach((c,s)=>{const r=s>>3;if(c==="p")v+=10+r*r;else if(c==="P")v-=10+(7-r)*(7-r)});return v}
function pawnBest(b,w,d,lo=-1e9,hi=1e9){
  if(across(b,!w))return(w?1:-1)*(9000+d);                 // the side that just moved got across
  const ms=pawnMoves(b,w);if(!ms.length)return 0;if(!d)return pawnScore(b);
  let best=w?1e9:-1e9;
  for(const m of ms){const v=pawnBest(step2(b,m),!w,d-1,lo,hi);if(w){best=Math.min(best,v);hi=Math.min(hi,v)}else{best=Math.max(best,v);lo=Math.max(lo,v)}if(lo>=hi)break}
  return best;
}
function pawnPick(b,depth){
  const ms=shuffle(pawnMoves(b,false)),win=ms.find(m=>across(step2(b,m),false));if(win)return win;
  if(depth<2&&Math.random()<.35)return ms[0];
  let best=ms[0],bv=-1e9;for(const m of ms){const v=pawnBest(step2(b,m),true,depth);if(v>bv){bv=v;best=m}}return best;
}
function pawnGame(mode="easy"){
  let b=boardOf("8/pppppppp/8/8/8/8/PPPPPPPP/8"),white=true,sel=null,last=[],over=false,hist=[];
  const holder=el("div",{}),info=el("p",{class:"q","aria-live":"polite"},""),end=el("div",{});
  const undo=btn("Undo",()=>{const h=hist.pop();if(h){b=h;white=true;sel=null;last=[];draw()}},"btn alt small");
  const move=m=>{b=step2(b,m);last=m;sel=null;
    if(across(b,white)){over=true;draw();info.textContent=(white?"White":"Black")+" gets across and wins!";end.append(party(white||mode==="two"?"What a race!":"So close. Try blocking with your pawns.",()=>pawnGame(mode)));return}
    white=!white;draw();
    if(!pawnMoves(b,white).length){over=true;draw();info.textContent="Nobody can move. It's a tie!";end.append(party("All blocked up!",()=>pawnGame(mode)));return}
    if(mode!=="two"&&!white)later(600,()=>move(pawnPick(b,mode==="easy"?1:4)))};
  const draw=()=>{const mine=!over&&(mode==="two"||white);
    holder.replaceChildren(drawBoard(b,{sel,last,dots:sel!=null?reach(b,sel):[],tap:mine?s=>{if(sel!=null&&reach(b,sel).includes(s)){if(white||mode==="two")hist.push(b);return move([sel,s])}sel=b[s]&&isW(b[s])===white&&s!==sel?s:null;draw()}:null}));
    undo.disabled=over||!hist.length||mode==="two"||!white;info.textContent=over?info.textContent:mode==="two"?(white?"White's turn":"Black's turn"):white?"Your turn. You are white.":"The iPad is thinking."};
  draw();gamePage("Pawn race",picker([["easy","Easy"],["hard","Harder"],["two","Two players"]],mode,pawnGame),el("div",{class:"chess"},holder,el("div",{class:"stack"},info,el("p",{class:"soft"},"Pawns step forward one square, or two from the start. They take corner to corner. First pawn across the board wins."),mode==="two"?null:el("div",{},undo),end)));
}
