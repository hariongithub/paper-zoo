"use strict";
/* =====================================================================
   MAKE ROOM: kitchen, crafts, and dress-up.
   Every recipe is vegetarian and uses no heat. In steps, a leading "!"
   means a grown-up helps. Questions list the right answer first.
   ===================================================================== */
const RECIPES=[
{id:"cup",n:"Rainbow yogurt cup",makes:"Makes 1 cup",al:"milk. Granola often has nuts and wheat.",need:["1/2 cup yogurt","1/4 cup berries","1/4 cup banana slices","2 spoons granola","a clear cup and a spoon"],
 steps:["Wash your hands and the berries.","!Slice the banana. A grown-up can cut, or help you use a butter knife.","Put half of the yogurt in the cup.","Add the berries on top.","Add the rest of the yogurt. Then add the banana.","Sprinkle the granola last, so it stays crunchy."],
 q:[["Why does the granola go on last?",["so it stays crunchy","so it gets soft","so it is hidden","so it melts"],"Granola gets soft when it sits in yogurt."],["You make 2 cups. How much yogurt do you need?",["1 cup","1/2 cup","1/4 cup","4 cups"],"1/2 cup + 1/2 cup = 1 whole cup."]]},
{id:"sand",n:"Cucumber shape sandwiches",makes:"Makes 2 sandwiches",al:"milk and wheat",need:["4 slices of bread","4 spoons cream cheese","1/2 cucumber","a cookie cutter"],
 steps:["Wash your hands and the cucumber.","!Slice the cucumber very thin.","Spread cream cheese on all 4 slices of bread.","Lay cucumber on 2 slices.","Put the other 2 slices on top and press gently.","Push the cookie cutter down hard. Lift out your shape!"],
 q:[["Why do 4 slices of bread make only 2 sandwiches?",["Each sandwich needs 2 slices.","Two slices get lost.","The bread is too big.","Each one needs 4 slices."],"4 ÷ 2 = 2."],["What do you do right after you spread the cream cheese?",["Lay the cucumber on.","Wash the cucumber.","Cut out the shape.","Press the bread."],"Look at the order of the steps."]]},
{id:"nimbu",n:"Nimbu pani",makes:"Makes 4 small glasses",al:"none of the common ones",need:["2 lemons or limes","4 cups cold water","4 spoons sugar","a tiny pinch of salt","a pitcher"],
 steps:["Wash your hands and the lemons.","!Cut the lemons in half.","Squeeze the lemons into the pitcher. Fish out the seeds!","Add the sugar, the salt, and the water.","Stir until you can't see the sugar.","Taste a little. Too sour? Add a bit more sugar."],
 q:[["8 people are coming. How many lemons do you need?",["4","2","8","6"],"2 lemons make 4 glasses. For 8 glasses, double it: 4 lemons."],["How do you know when to stop stirring?",["You can't see the sugar.","The water turns blue.","The lemons float.","The glass is warm."],"When sugar dissolves, it mixes in so well that you can't see it."]]},
{id:"chaat",n:"Fruit chaat",makes:"Makes 3 bowls",al:"none of the common ones. Check the spice box.",need:["1 apple","1 banana","1 orange","1 spoon lemon juice","a pinch of chaat masala","a big bowl"],
 steps:["Wash your hands and the fruit.","!Cut the apple into small pieces.","Peel the banana and the orange. Break them into small pieces.","Put all the fruit in the bowl.","Add the lemon juice. It keeps the apple from turning brown.","Sprinkle on the chaat masala. Mix gently."],
 q:[["What does the lemon juice do?",["keeps the apple from turning brown","makes the fruit hot","peels the orange","makes the bowl shiny"],"The recipe tells you in step 5."],["3 bowls, and each gets 5 pieces of orange. How many pieces is that?",["15","8","10","12"],"3 groups of 5: 5, 10, 15."]]},
{id:"chana",n:"Crunchy chickpea salad",makes:"Makes 4 small bowls",al:"none of the common ones. Chickpeas bother some people.",need:["1 can chickpeas","1 cucumber","1 tomato","1 lemon","a pinch of salt"],
 steps:["Wash your hands and the vegetables.","!Open the can. The lid is sharp, so a grown-up does this.","Pour the chickpeas into a strainer and rinse them.","!Cut the cucumber and tomato into tiny cubes. Cut the lemon in half.","Put it all in a bowl. Squeeze the lemon on top.","Add the salt and stir."],
 q:[["Why does a grown-up open the can?",["The lid is sharp.","The can is hot.","The can is heavy.","It takes too long."],"Step 2 gives the reason."],["You share 20 cubes of cucumber into 4 bowls. How many in each?",["5","4","16","24"],"20 ÷ 4 = 5, because 4 × 5 = 20."]]},
{id:"cat",n:"Banana caterpillar",makes:"Makes 1 caterpillar",al:"peanuts or nuts, if you use nut butter. Use yogurt instead to skip them.",need:["1 banana","3 strawberries","2 raisins","1 spoon thick yogurt or nut butter","a plate"],
 steps:["Wash your hands and the strawberries.","!Slice the banana and the strawberries.","Make a wiggly line: banana, strawberry, banana, strawberry.","Use tiny dabs of yogurt as glue between them.","Put a banana slice at the front for the face.","Stick on 2 raisins for eyes."],
 q:[["What pattern does the caterpillar make?",["banana, strawberry, banana, strawberry","banana, banana, strawberry","strawberry, raisin, strawberry","all banana"],"Step 3 tells you. It is an AB pattern."],["What is the yogurt used for?",["glue","eyes","a hat","a plate"],"Tiny dabs hold the slices together."]]}
];
const CRAFTS=[
{id:"chain",n:"Crochet a chain",makes:"A bracelet",need:["yarn","a crochet hook","scissors"],steps:["Make a loop near the end of the yarn. Pull a new loop through it and snug it onto the hook. This is a slip knot.","Wrap the yarn over the hook from back to front.","Pull the yarn through the loop. That is 1 chain!","Do it again and again. Count each chain out loud.","At 25 chains, wrap it around your wrist. Is it long enough?","!Cut the yarn and pull the end through the last loop."],
 q:[["You make 5 chains each minute. How many in 5 minutes?",["25","10","20","55"],"5 × 5 = 25."]]},
{id:"paper",n:"Pattern paper chain",makes:"A chain for your wall",need:["paper in 3 colors","scissors","tape or glue"],steps:["Cut each paper into strips. Make them about as wide as two fingers.","Pick a pattern, like red, blue, yellow.","Roll the first strip into a ring. Tape it.","Put the next color through the ring. Tape it, too.","Keep your pattern going until you have 12 rings.","Hang it up. Can someone else find your pattern?"],
 q:[["Your pattern is red, blue, yellow. What color is ring 7?",["red","blue","yellow","green"],"It starts over after 3 and after 6. So ring 7 is red."]]},
{id:"leaf",n:"Leaf rubbing",makes:"Nature art",need:["3 different leaves","thin white paper","crayons without wrappers"],steps:["Find 3 leaves on the ground. Pick ones with bumpy lines.","Put a leaf on the table, bumpy side up.","Lay the paper on top and hold it still.","Rub the side of the crayon over the leaf. Watch it appear!","Do the other leaves in new colors.","Write one word next to each leaf that tells how it looks."],
 q:[["Why do you put the bumpy side up?",["so the lines show in the rubbing","so the leaf stays wet","so the paper tears","so the leaf can grow"],"The crayon catches on the bumps."]]},
{id:"wheel",n:"Color mixing wheel",makes:"A painter's helper",need:["red, yellow, and blue paint","a brush and water","paper"],steps:["Draw a big circle. Split it into 6 parts, like a pizza.","Paint one part red. Skip one, then paint yellow. Skip one, then paint blue.","Mix red and yellow. Paint it in the empty part between them.","Wash the brush! Mix yellow and blue for the next empty part.","Wash the brush. Mix blue and red for the last part.","Let it dry. Use it to plan your next painting."],
 q:[["What goes between yellow and blue?",["green","orange","purple","brown"],"Yellow and blue make green."]]},
{id:"ramp",n:"Toy car ramp lab",makes:"A real experiment",need:["a toy car","a flat board or big book","5 books","a ruler or tape measure"],steps:["Make a ramp with 1 book under one end.","Guess how far the car will roll. Write it down.","Let the car go. Don't push! Measure how far it rolled.","Try it 2 more times. Write down each number.","Now use 3 books. Guess first, then test 3 times.","Which ramp sent the car farther? Tell someone why you think so."],
 q:[["Why do you test 3 times?",["One try might be odd.","The car gets tired.","It makes the ramp higher.","To use more books."],"If three tries agree, you can trust the answer more."]]},
{id:"beam",n:"Floor beam course",makes:"A gym at home",need:["tape","3 soft things to step over","open space"],steps:["!Put a long, straight line of tape on the floor. Check that the space is clear.","Walk the line, heel to toe. Arms out!","Walk it backward, very slowly.","Set 3 soft things on the line. Step over each one.","Make a pose at the end and hold it for 5 seconds.","Now teach your course to someone else."],
 q:[["You do the course 3 times, with a pose of 5 seconds each time. How many seconds of posing?",["15","8","10","35"],"3 × 5 = 15."]]}
];
const allMakes=[...RECIPES,...CRAFTS];
function makeMenu(list,title,note){
  S.made=S.made||{};
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},title),btn("Menu",home,"quit")),el("div",{class:"stack"},el("p",{class:"mat-text"},note),
    el("div",{class:"lessons"},list.map((r,i)=>el("button",{type:"button",onclick:()=>makeStart(r,list,title,note)},el("b",{class:"ln"},S.made[r.id]?"★":""+(i+1)),el("span",{},el("strong",{},r.n),el("small",{},r.makes),S.made[r.id]?el("em",{},"Made "+(S.made[r.id]===1?"once":S.made[r.id]+" times")):null))))));
}
function makeStart(r,list,title,note){
  const back=()=>makeMenu(list,title,note),top=()=>el("div",{class:"top"},el("h2",{style:"flex:1"},r.n),btn("All "+title.toLowerCase(),back,"quit")),
    page=(...k)=>show(top(),el("div",{class:"card stack",style:"max-width:760px;margin:0 auto"},...k));
  const go=btn("Start",()=>stepAt(0)),checks=r.need.map(n=>{const b=el("button",{class:"check",type:"button","aria-pressed":"false",onclick:()=>{const on=b.classList.toggle("on");b.setAttribute("aria-pressed",on);b.firstChild.textContent=on?"✓":"";go.disabled=!checks.every(x=>x.classList.contains("on"))}},el("b",{}),n);return b});
  go.disabled=true;
  page(r.al?el("p",{class:"fb"},el("b",{},"Grown-ups, check first: "),"allergies ("+r.al+") For children under 5, cut round or hard food into small pieces."):null,el("h3",{},"Get these ready"),...checks,el("div",{},go));
  const stepAt=i=>{
    if(i>=r.steps.length)return ask(0);
    const help=r.steps[i][0]==="!",t=r.steps[i].replace(/^!/,"");
    page(el("p",{class:"soft"},"Step "+(i+1)+" of "+r.steps.length),help?el("p",{class:"helper"},"✋ Do this one with a grown-up"):null,el("p",{class:"q bigstep"},t),el("div",{},hear("Hear it",(help?"Do this one with a grown-up. ":"")+t)),el("div",{class:"row"},btn(i===r.steps.length-1?"I did it all!":"Done. Next",()=>stepAt(i+1)),i?btn("Back",()=>stepAt(i-1),"btn alt"):null))};
  const ask=k=>{
    if(k>=r.q.length){S.made[r.id]=(S.made[r.id]||0)+1;save();return page(el("h1",{},"You made it!"),el("p",{class:"q"},r.al?"Who will you share it with?":"Show someone what you made."),el("div",{class:"row"},btn("Make something else",back),btn("Menu",home,"btn alt")))}
    const[q,o,why]=r.q[k],box=el("div",{"aria-live":"polite"});
    const bs=shuffle(o).map(x=>{const b=btn(x,()=>{if(x===o[0]){bs.forEach(y=>y.disabled=true);b.classList.add("yes");box.className="fb ok stack";box.replaceChildren(el("p",{},why),el("div",{},btn("Next",()=>ask(k+1))))}else{b.classList.add("no");b.disabled=true;box.className="fb";box.replaceChildren(el("p",{},"Not that one. Think back to the steps."))}},"opt");return b});
    page(el("p",{class:"soft"},"Maker's question"),el("p",{class:"q"},q),el("div",{},hear("Hear it",q)),el("div",{class:"opts"+(o.every(x=>x.length<13)?" two":"")},bs),box)};
}

/* ---------- dress-up: decorate the animals she has earned ---------- */
/* each sticker is drawn in a 100 by 100 box. All original designs. */
const O='stroke="#15302e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
const STICKERS={
bow:`<path d="M50 50L12 26V74ZM50 50L88 26V74Z" fill="#ff86b8" ${O}/><circle cx="50" cy="50" r="11" fill="#e5557f" ${O}/>`,
star:`<path d="M50 8L62 37L94 40L70 60L78 92L50 75L22 92L30 60L6 40L38 37Z" fill="#ffd21f" ${O}/>`,
glasses:`<path d="M8 40H44V62Q26 76 10 60ZM56 40H92L90 60Q74 76 56 62Z" fill="#2a2a35" ${O}/><path d="M44 46H56" fill="none" ${O}/>`,
yarn:`<circle cx="48" cy="48" r="34" fill="#a583ee" ${O}/><path d="M20 34Q50 50 78 30M16 52Q50 70 82 50M30 74Q48 56 46 15M76 68Q90 90 60 92" fill="none" ${O}/>`,
crown:`<path d="M12 78V30L32 50L50 20L68 50L88 30V78Z" fill="#ffc53d" ${O}/><circle cx="50" cy="64" r="7" fill="#e02d2d"/>`,
phones:`<path d="M18 62V50Q18 16 50 16T82 50V62" fill="none" stroke="#2f6fe0" stroke-width="10"/><rect x="8" y="54" width="20" height="30" rx="8" fill="#ff86b8" ${O}/><rect x="72" y="54" width="20" height="30" rx="8" fill="#ff86b8" ${O}/>`,
mic:`<circle cx="62" cy="32" r="22" fill="#b9c6d1" ${O}/><path d="M46 46L14 84L22 92L60 58Z" fill="#8a45d0" ${O}/><path d="M48 22L76 44M56 14L82 34" fill="none" ${O}/>`,
flower:`<g fill="#ff8a1c" ${O}><circle cx="50" cy="24" r="16"/><circle cx="75" cy="42" r="16"/><circle cx="66" cy="72" r="16"/><circle cx="34" cy="72" r="16"/><circle cx="25" cy="42" r="16"/></g><circle cx="50" cy="51" r="14" fill="#ffd21f" ${O}/>`,
note:`<path d="M36 72V20L78 12V62" fill="none" stroke="#15302e" stroke-width="8"/><ellipse cx="26" cy="74" rx="13" ry="10" fill="#e02d2d" ${O}/><ellipse cx="68" cy="64" rx="13" ry="10" fill="#e02d2d" ${O}/>`,
cap:`<path d="M16 58Q18 20 50 20T84 58Z" fill="#2e9e44" ${O}/><path d="M50 58H96Q92 72 70 68L50 64Z" fill="#1c7430" ${O}/>`,
heart:`<path d="M50 88C-4 52 12 14 34 14C44 14 50 22 50 28C50 22 56 14 66 14C88 14 104 52 50 88Z" fill="#e02d2d" ${O}/>`,
scarf:`<path d="M10 30Q50 52 90 30L88 50Q50 70 12 50Z" fill="#2f6fe0" ${O}/><path d="M60 54L72 92L88 86L78 50Z" fill="#2f6fe0" ${O}/>`,
medal:`<path d="M30 8L50 46L70 8Z" fill="#e02d2d" ${O}/><circle cx="50" cy="64" r="26" fill="#ffc53d" ${O}/><path d="M50 50V78M42 56L50 50" fill="none" ${O}/>`,
wand:`<path d="M20 90L58 46" stroke="#8a5a34" stroke-width="9" fill="none"/><path d="M66 8L73 26L92 28L78 41L82 60L66 50L50 60L54 41L40 28L59 26Z" fill="#ffd21f" ${O}/>`};
const STICK=Object.keys(STICKERS);
const starCount=()=>Object.keys(S.les||{}).filter(lessonDone).length+Object.keys(S.made||{}).length+Math.floor(Object.keys(S.sh&&S.sh.done||{}).length/2);
const unlocked=()=>Math.min(STICK.length,4+Math.floor(S.zoo.length/2)+starCount());
function stickerG([k,x,y,s]){const g=sv("g",{transform:`translate(${+x||0} ${+y||0}) scale(${(+s||50)/100}) translate(-50 -50)`});g.innerHTML=STICKERS[k];return g}
/* an animal with its look: paper or squishy, stage lights, and stickers */
function zooPic(z){
  const s=animal(z.a,z.c),P=PAPERS[z.c];
  if(z.q){
    s.querySelectorAll("polygon").forEach(p=>{p.removeAttribute("class");p.setAttribute("stroke",p.getAttribute("fill"));p.setAttribute("stroke-width",13);p.setAttribute("stroke-linejoin","round")});
    s.querySelectorAll("circle").forEach(c=>c.remove());
    const E=z.a===6?[[92,62],[108,62]]:ANIMALS[z.a].e;                 // the butterfly gets a face, too
    E.forEach(([x,y])=>s.append(sv("circle",{cx:x,cy:y,r:9,fill:"#1d1d28"}),sv("circle",{cx:x-3,cy:y-3,r:3,fill:"#fff"}),sv("ellipse",{cx:x,cy:y+15,rx:8,ry:5,fill:"#ff86b8",opacity:.8})));
  }
  if(z.b)s.prepend(sv("rect",{x:0,y:0,width:204,height:200,rx:14,fill:"#2a1a55"}),sv("path",{d:"M30 0L-10 200H90ZM174 0L114 200H214Z",fill:"#ffd21f",opacity:.28}),sv("ellipse",{cx:102,cy:184,rx:92,ry:16,fill:"#ff86b8",opacity:.55}));
  for(const w of z.w||[])if(STICKERS[w[0]])s.append(stickerG(w));
  return s;
}
function dressMenu(){
  if(!S.zoo.length)return show(el("div",{class:"card stack",style:"max-width:520px;margin:60px auto"},el("h2",{},"Your zoo is empty"),el("p",{},"Fold your first animal in the Learn room. Then come back and dress it up."),el("div",{},btn("Menu",home))));
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},"Dress-up"),btn("Menu",home,"quit")),el("p",{class:"mat-text",style:"margin-bottom:16px"},"Pick an animal to dress up."),
    el("div",{class:"shelf"},S.zoo.map((z,i)=>btn([zooPic(z),ANIMALS[z.a].n],()=>dressUp(i),"")).reverse()));
}
function dressUp(i){
  const z=S.zoo[i];z.w=z.w||[];let sel=-1,drag=null;
  const stage=el("div",{class:"dress"}),have=unlocked(),tools=el("div",{class:"row"});
  const pt=e=>{const r=stage.firstChild.getBoundingClientRect();return[(e.clientX-r.left)/r.width*204,(e.clientY-r.top)/r.height*200]};
  const draw=()=>{const s=zooPic(z);if(sel>=0){const[,x,y,q]=z.w[sel];s.append(sv("circle",{cx:x,cy:y,r:q*.62,fill:"none",stroke:"#c93a22","stroke-width":2,"stroke-dasharray":"5 4"}))}stage.replaceChildren(s);
    const on=sel>=0;tools.replaceChildren(...[["Bigger",()=>z.w[sel][3]=Math.min(130,z.w[sel][3]+12)],["Smaller",()=>z.w[sel][3]=Math.max(20,z.w[sel][3]-12)],["Take off",()=>{z.w.splice(sel,1);sel=-1}]].map(([l,f])=>{const b=btn(l,()=>{f();save();draw()},"btn alt small");b.disabled=!on;return b}))};
  stage.addEventListener("pointerdown",e=>{const[x,y]=pt(e);sel=-1;for(let k=z.w.length-1;k>=0;k--){const w=z.w[k];if(Math.hypot(w[1]-x,w[2]-y)<Math.max(16,w[3]*.55)){sel=k;break}}
    if(sel>=0){drag=[x-z.w[sel][1],y-z.w[sel][2]];try{stage.setPointerCapture(e.pointerId)}catch(_){}}draw()});
  stage.addEventListener("pointermove",e=>{if(!drag||sel<0)return;const[x,y]=pt(e);z.w[sel][1]=Math.round(clamp(x-drag[0],0,204));z.w[sel][2]=Math.round(clamp(y-drag[1],0,200));draw()});
  const up=()=>{if(drag){drag=null;save()}};stage.addEventListener("pointerup",up);stage.addEventListener("pointercancel",up);
  const looks=el("div",{class:"row"}),paint=()=>looks.replaceChildren(...[["q","Squishy"],["b","Stage lights"]].map(([k,l])=>{const b=btn((z[k]?"✓ ":"")+l,()=>{z[k]=z[k]?0:1;save();paint();draw()},"btn small"+(z[k]?"":" alt"));b.setAttribute("aria-pressed",!!z[k]);return b}));
  paint();draw();
  const tray=el("div",{class:"stickers"},STICK.map((k,n)=>{const open=n<have,b=el("button",{type:"button","aria-label":open?"Add "+k:"Locked",onclick:()=>{if(z.w.length>=12)return;z.w.push([k,102,60+rnd(-10,30),50]);sel=z.w.length-1;save();draw()}},open?(()=>{const s=sv("svg",{viewBox:"0 0 100 100","aria-hidden":"true"});s.innerHTML=STICKERS[k];return s})():el("span",{},"?"));b.disabled=!open;return b}));
  show(el("div",{class:"top"},el("h1",{style:"flex:1"},"Dress-up"),btn("All animals",dressMenu,"quit"),btn("Menu",home,"quit")),
    el("div",{class:"dressgrid"},el("div",{class:"stack"},stage,tools),el("div",{class:"card stack"},el("h3",{},"Look"),looks,el("h3",{},"Stickers"),el("p",{class:"soft"},"Tap one to add it. Drag it where you want."),tray,
      have<STICK.length?el("p",{class:"soft"},"Open more by finishing animals, earning lesson stars, or making something."):null)));
}
