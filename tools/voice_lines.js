()=>{ // every fixed line the app can say
 const T=new Set(),A=(...x)=>x.flat(9).forEach(t=>t&&T.add(String(t)));
 S.name='Zzname';
 // little kid mode
 A(NUMS,range(0,100).map(String),COLORS.map(c=>c[0]),'rainbow','black',ONE.map(k=>an(k)+'!'),ONE.map(k=>`You made ${an(k)}! Good playing!`),'Play','Find');
 for(const g in GAMES){const G=GAMES[g];if(g==='count')continue;for(const k of G.items()){A(G.ask(k),G.yes(k));if(g==='size')A(G.no());else A(G.no(k,k))}}
 A(LETTERS.map(l=>`Find the letter ${l}! Yes! ${l}! That is ${l}.`),'That is your letter!');
 PLURAL.forEach((p,i)=>{A(`Tap and count the ${p}!`,`How many ${p}?`);range(1,10).forEach(n=>A(`Yes! ${NUMS[n]} ${n===1?ONE[i]:p}!`))});range(1,12).forEach(n=>A(`That is ${NUMS[n]||n}.`));
 for(const m of [SOUNDS,GO,FOODS])A(Object.keys(m).map(k=>k+'!'));
 A('Paint with your fingers!','A new page!','Tap the animals to make music!','Tap the animals first!','What a great song!','Pop the bubbles!','Drag each shape into its hole!','You did the puzzle!','Not in there!','Shh.','It is beautiful!','The animals are sleepy. Tap each one to say good night.','Everyone is asleep. Good night. Time to rest.','Tap a lamp to listen.','Ask a grown-up to record the shlokas.');
 ONE.forEach(k=>A(`You colored the ${k}! Color the ${k}! Peekaboo! You found the ${k}! Where is the ${k}? Watch the ${k}! Good night, ${k}.`));
 for(const i in MENU){const[o,m]=MENU[i];range(1,5).forEach(n=>A(`The ${ONE[i]} is hungry! Give it ${NUMS[n]} ${n===1?o:m}! ${NUMS[n]}! Yum yum! The ${ONE[i]} is full!`))}
 COLORS.slice(0,7).forEach(c=>Object.keys(SHAPES3).filter(k=>k!=='oval').forEach(k=>A(`${c[0]} ${k}!`)));Object.keys(SHAPES3).forEach(k=>A(`That is the ${k} hole.`));A(MOVES.map(m=>m[1]));
 A(Object.values(BLK).map(b=>b[0]+'!'),BPICS.map(p=>`Build the ${p.name}! Fill the ${p.name}! You built the ${p.name}!`),'Drag the blocks. Tap a block to turn it. You can use any blocks. That does not fit there. Turn it! Tap the block. Not there. Look at the shape. Harder blocks now!');
 A('5 minutes left',"1 minute left. Finish what you're doing.",BREAKS.map(b=>`Time for a break! ${b} Ask a grown-up if you want to play more.`),'This is how fast I talk.');
 // reading
 for(const it of BANK.words.concat(BANK.sentences.filter(x=>x.k==='choice')))A(it.q,it.why);
 for(const it of BANK.sentences.filter(x=>x.k==='order'))A(it.s);A('Put the words in order to make a sentence.');
 for(const it of BANK.spelling)A(it.w,it.s);
 for(const p of BANK.reading){A(p.x);p.q.forEach(q=>A(q[1],q[3]));p.x.join(' ').split(' ').forEach(w=>A(w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g,'')))}
 for(const it of BANK.writing)A(it.q,it.goal);
 A(ANIMALS.map(a=>a.f),Object.values(HANDS),Object.values(ASK),Object.values(HOW),SHLOKAS.map(v=>v.m),CHALISA.map(v=>v.m));
 // chess answers and star hunts
 for(const it of [...BANK.capture,...BANK.mate,...BANK.tactics]){const b=boardOf(it.fen),p=PIECE[b[it.line[0][0]].toUpperCase()];
  A({check:`The ${p} attacks the king. Black has to stop and save the king.`,free:`The ${p} takes the ${PIECE[(b[it.line[0][1]]||'p').toUpperCase()]}. Nothing can take back. Always look for pieces with no guard.`,mate1:`The ${p} attacks the king. It can't run, block, or take back. That is checkmate!`,fork:`The ${p} attacks the king and another piece together. The king must be saved first, so you win the other one.`,mate2:'The first check leaves the king almost no place to go. The second one is checkmate.'}[it.kind])}
 STARS.forEach(([b,p,n])=>range(1,6).forEach(N=>{const nm=PIECE[p];if(N===1)A(`Tap the ${nm}. Then tap the star it can reach.`);else if(N>=n&&N<=n+1||n===1&&N===2)A(`Catch ${n===1?'the star':(n===2?'both':'all '+n)+' stars'} with the ${nm} in ${N} moves.`)}));
 // make
 for(const r of allMakes){r.steps.forEach(s=>{const h=s[0]==='!';A((h?'Do this one with a grown-up. ':'')+s.replace(/^!/,''))});r.q.forEach(q=>A(q[0]))}
 // lessons
 for(const n of[4,8])for(let k=2;k<n;k++)A(`Color ${fw(k,n)} of the ${n===4?'circle':'bar'}. Tap the parts. You colored ${fw(k,n)}. The ${n===4?'circle':'bar'} has ${n} equal parts, and ${k} are colored.`);
 for(const n of[4,8])A(`Fold the paper until it has ${n} equal parts. Watch the size of one part. Now there are ${n} equal parts. Each part is ${fw(1,n)}. More folds, more parts, and smaller parts!`);A('2 halves','4 fourths');
 A("1/6");for(let k=2;k<6;k++)A(`${k}/6`,`Start at 0. Hop to ${k}/6.`,`${k} hops of 1/6 lands on ${k}/6.`);
 for(const[a,b,c]of EQ)A(`The top bar shows ${a}/${b}. Color the bottom bar to match it.`,`${a}/${b} = ${a*c/b}/${c}. Same amount, new name!`);
 LESSONS.forEach(L=>{(L.watch||[]).forEach(w=>A(sayMath(w[0])));for(let i=0;i<9000;i++){S.curs.lessons=null;const m=L.ask(i%10);A(mathSpoken(m.q),sayMath(m.why))}});
 const B=[];const nn=(a,b)=>range(a,b);
 for(const g of nn(3,4))for(const e of nn(2,4))B.push(`${g} groups of ${e}. ${adds(e,g)} = ${g*e}. So ${g} × ${e} = ${g*e}.`,`Make ${g} × ${e}. Tap the plates to put ${e} cookies on each one.`);
 for(const r of nn(3,5))for(let c of nn(3,6)){if(r===c)c++;B.push(`${r} rows of ${c} turned into ${c} rows of ${r}. No dots went away! ${r} × ${c} = ${c} × ${r} = ${r*c}.`,`Build ${r} rows of ${c}. Then turn it!`)}
 for(const n of nn(4,7))for(const s of[2,5])B.push(`${n} hops of ${s} lands on ${n*s}. So ${n} × ${s} = ${n*s}.`,`Show ${n} × ${s}. Make ${n} hops of ${s}.`);
 for(const[r,at,a,z]of[[3,2,4,8],[4,2,4,8],[7,5,4,7],[8,5,4,7]])for(const c of nn(a,z))B.push(`${at} × ${c} = ${at*c}. ${r-at} × ${c} = ${(r-at)*c}. Together, ${at*c} + ${(r-at)*c} = ${r*c}. So ${r} × ${c} = ${r*c}.`,`${r} × ${c} is big. Cut it so the top part is ${at} × ${c}.`);
 for(const g of nn(2,4))for(const e of nn(2,g===3?5:4)){const n=g*e;B.push(`${n} shared by ${g} is ${e} each. ${n} ÷ ${g} = ${e}. Check: ${g} × ${e} = ${n}.`,`Share ${n} cookies with ${g} friends. Tap a plate to give one cookie. Make it fair!`)}
 for(const g of nn(3,5))for(const e of nn(2,5)){const n=g*e;B.push(`You made ${g} groups of ${e}. So ${n} ÷ ${e} = ${g}. Check: ${g} × ${e} = ${n}.`,`${n} ÷ ${e}. How many groups of ${e} are in ${n}? Ring them and see.`)}
 A(B);
 // math: only question types with few possible wordings
 const small=[],big=[];for(const s in MATH)for(const[b,n,mk]of MATH[s]){const U=new Set();for(let i=0;i<4000&&U.size<=90;i++){const m=mk();[mathSpoken(m.q)].forEach(t=>voiceSplit(t).forEach(x=>U.add(x)))}if(U.size<=90){small.push(s+':'+n);A([...U])}else big.push(s+':'+n)}
 const K=new Map();for(const t of T)for(const x of voiceSplit(t)){const k=voiceKey(x);if(k&&!/zzname|undefined|\$\{/.test(k)&&!K.has(k))K.set(k,x)}return{segs:[...K].map(([k,x])=>[voiceId(k),x]),small,big}
}
