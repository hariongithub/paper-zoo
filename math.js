"use strict";
/* =====================================================================
   MATH: problems are made fresh each time, so they never run out.
   Each line is [difficulty, name, maker]. A maker returns:
     q     the question
     a     the answer: a number (she types it) or text (needs o)
     o     wrong choices, for multiple choice
     why   short teaching note
     v     optional picture, e.g. ["clock",3,30]
     trap  optional {wrongAnswer: "hint for exactly that mistake"}
   ===================================================================== */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const NAMES=["Mia","Leo","Anya","Ben","Zoe","Omar","Priya","Sam","Lily","Kai"];
const THINGS=["stickers","marbles","shells","books","grapes","beads","crayons","pinecones"];
const two=()=>shuffle(NAMES).slice(0,2);
const cents=n=>n+"¢";
const clockText=(h,m)=>h+":"+String(m).padStart(2,"0");
const hr=h=>(h-1+12)%12+1;
const near=(a,...x)=>[...new Set(x)].filter(n=>n!==a&&n>=0).slice(0,3);
const digits=n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];

const MATH={
add:[
[1.0,"add to 10",()=>{const a=rnd(2,6),b=rnd(1,10-a);return{q:`${a} + ${b} = ?`,a:a+b,v:["dots",a,b],why:`Start at ${a} and count up ${b} more. You land on ${a+b}.`}}],
[1.2,"take away from 10",()=>{const a=rnd(5,10),b=rnd(1,a-1);return{q:`${a} − ${b} = ?`,a:a-b,v:["cross",a,b],why:`${a} dots, cross out ${b}. ${a-b} are left.`}}],
[1.5,"make ten",()=>{const a=rnd(2,8);return{q:`${a} + ? = 10`,a:10-a,v:["ten",a],why:`${a} and ${10-a} are partners that make 10.`}}],
[1.7,"add to 20",()=>{const a=rnd(6,9),b=rnd(11-a,9);return{q:`${a} + ${b} = ?`,a:a+b,why:`Make a ten first: ${a} + ${10-a} = 10. Then add the ${b-(10-a)} that is left: ${a+b}.`}}],
[1.9,"take away to 20",()=>{const b=rnd(4,9),a=rnd(11,10+b-1);return{q:`${a} − ${b} = ?`,a:a-b,why:`Go back to 10 first: ${a} − ${a-10} = 10. Then take away ${b-(a-10)} more: ${a-b}.`}}],
[2.0,"add tens",()=>{const a=rnd(12,49),b=rnd(1,4)*10;return{q:`${a} + ${b} = ?`,a:a+b,trap:{[a+b/10]:`${b} is ${b/10} tens, not ${b/10} ones.`},why:`Only the tens change. The ones stay ${a%10}.`}}],
[2.2,"add two-digit numbers",()=>{const a=rnd(1,4)*10+rnd(1,4),b=rnd(1,4)*10+rnd(1,5);return{q:`${a} + ${b} = ?`,a:a+b,why:`Ones: ${a%10} + ${b%10} = ${a%10+b%10}. Tens: ${a-a%10} + ${b-b%10} = ${a-a%10+b-b%10}. Together: ${a+b}.`}}],
[2.4,"add and trade for a ten",()=>{const x=rnd(5,9),y=rnd(11-x,9),a=rnd(1,4)*10+x,b=rnd(1,4)*10+y;return{q:`${a} + ${b} = ?`,a:a+b,trap:{[a+b-10]:`The ones make ${x+y}. Did you add the extra ten?`},why:`Ones: ${x} + ${y} = ${x+y}. That is 1 ten and ${(x+y)%10} ones. Add the extra ten to get ${a+b}.`}}],
[2.5,"take away two-digit numbers",()=>{const x=rnd(4,9),y=rnd(1,x-1),t=rnd(4,9),u=rnd(1,t-1),a=t*10+x,b=u*10+y;return{q:`${a} − ${b} = ?`,a:a-b,why:`Ones: ${x} − ${y} = ${x-y}. Tens: ${t*10} − ${u*10} = ${(t-u)*10}. Together: ${a-b}.`}}],
[2.7,"take away and open a ten",()=>{const x=rnd(0,6),y=rnd(x+1,9),t=rnd(4,9),u=rnd(1,t-2),a=t*10+x,b=u*10+y;return{q:`${a} − ${b} = ?`,a:a-b,trap:{[(t-u)*10+(y-x)]:`You can't flip the ones around. ${x} is smaller than ${y}, so open a ten.`,[a-b+10]:"You opened a ten. Did you take it away from the tens?"},why:`Open a ten: ${a} is ${(t-1)*10} and ${10+x}. ${10+x} − ${y} = ${10+x-y}, and ${(t-1)*10} − ${u*10} = ${(t-1-u)*10}. That makes ${a-b}.`}}],
[2.9,"find the missing number",()=>{const b=rnd(15,45),a=rnd(12,50);return{q:`? + ${b} = ${a+b}`,a,trap:{[a+2*b]:"The big number is the total. What goes with the part you know?"},why:`Take away the part you know: ${a+b} − ${b} = ${a}.`}}],
[3.0,"add three-digit numbers",()=>{const a=rnd(120,480),b=rnd(115,480);return{q:`${a} + ${b} = ?`,a:a+b,why:`Add ones, then tens, then hundreds. Trade when you get 10 or more. ${a} + ${b} = ${a+b}.`}}],
[3.3,"take away three-digit numbers",()=>{const a=rnd(420,980),b=rnd(130,390);return{q:`${a} − ${b} = ?`,a:a-b,why:`Check it by adding: ${a-b} + ${b} = ${a}.`}}],
[3.8,"take away across zeros",()=>{const a=rnd(3,9)*100,b=rnd(112,289);return{q:`${a} − ${b} = ?`,a:a-b,why:`Trick: ${a-1} − ${b-1} gives the same answer with no trading. It is ${a-b}.`}}],
[4.2,"add four-digit numbers",()=>{const a=rnd(1200,4800),b=rnd(1200,4800);return{q:`${a} + ${b} = ?`,a:a+b,why:`Work from the ones up to the thousands. ${a} + ${b} = ${a+b}.`}}],
[4.6,"take away four-digit numbers",()=>{const a=rnd(5000,9000),b=rnd(1300,4800);return{q:`${a} − ${b} = ?`,a:a-b,why:`Check it by adding: ${a-b} + ${b} = ${a}.`}}]],
place:[
[1.1,"what comes next",()=>{const a=rnd(11,98);return{q:`What number comes right after ${a}?`,a:a+1,trap:{[a-1]:"That one comes before. Count forward."},why:`Count up one: ${a}, ${a+1}.`}}],
[1.3,"read tens and ones",()=>{const t=rnd(1,6),o=rnd(1,9);return{q:"What number do the blocks show?",a:t*10+o,v:["blocks",0,t,o],trap:{[t+o]:"Each long bar is 10, not 1.",[o*10+t]:"Look again. The long bars are the tens."},why:`${t} tens is ${t*10}. Add ${o} ones: ${t*10+o}.`}}],
[1.6,"compare two numbers",()=>{const t=rnd(2,7),o=rnd(t+1,9),a=o*10+t,b=t*10+o;return{q:"Which number is the greatest?",a:""+a,o:[""+b,""+(b+1),""+(b-3)],why:`Look at the tens first. ${a} has ${o} tens, which is the most.`}}],
[1.9,"skip count",()=>{const s=[2,5,10][rnd(0,2)],a=s*rnd(2,7);return{q:`What comes next? ${a}, ${a+s}, ${a+2*s}, ?`,a:a+3*s,why:`It goes up by ${s} each time. ${a+2*s} + ${s} = ${a+3*s}.`}}],
[2.1,"odd and even",()=>{const e=rnd(6,45)*2,x=near(0,e+1,e+7,e-5,e+13);return{q:"Which number is even?",a:""+e,o:x.map(String),why:`Even numbers end in 0, 2, 4, 6, or 8. ${e} ends in ${e%10}.`}}],
[2.2,"read hundreds, tens, and ones",()=>{const h=rnd(1,4),t=rnd(0,6),o=rnd(1,8);return{q:"What number do the blocks show?",a:h*100+t*10+o,v:["blocks",h,t,o],trap:{[h*10+o]:t?"":"No tens? Then write a 0 in the tens spot."},why:`${h} hundreds, ${t} tens, ${o} ones. That is ${h*100+t*10+o}.`}}],
[2.4,"value of a digit",()=>{const d=shuffle([2,3,4,5,6,7,8,9]).slice(0,3),n=d[0]*100+d[1]*10+d[2],i=rnd(0,1),val=d[i]*(i?10:100);return{q:`In ${n}, how much is the ${d[i]} worth?`,a:val,trap:{[d[i]]:"Think about where it sits. Is it hundreds, tens, or ones?"},why:`The ${d[i]} is in the ${i?"tens":"hundreds"} spot, so it is worth ${val}.`}}],
[2.5,"put a number together",()=>{const h=rnd(2,9),t=rnd(1,9),o=rnd(1,9);return{q:`${h*100} + ${t*10} + ${o} = ?`,a:h*100+t*10+o,why:`${h} hundreds, ${t} tens, ${o} ones is ${h*100+t*10+o}.`}}],
[2.6,"100 more, 10 less",()=>{const n=rnd(210,780),k=[["10 more than",10],["10 less than",-10],["100 more than",100],["100 less than",-100]][rnd(0,3)];return{q:`What is ${k[0]} ${n}?`,a:n+k[1],trap:{[n-k[1]]:"Did you go the right way? More means up. Less means down."},why:`Only change the ${Math.abs(k[1])===10?"tens":"hundreds"}: ${n+k[1]}.`}}],
[2.8,"greatest three-digit number",()=>{const h=rnd(2,8),a=h*100+90+rnd(1,8);return{q:"Which number is the greatest?",a:""+a,o:[""+(h*100+89),""+(h*100+rnd(10,79)),""+((h-1)*100+99)],why:"Compare hundreds first, then tens, then ones."}}],
[3.1,"round to the nearest 10",()=>{let n=rnd(12,98);if(n%10===0)n+=3;const a=Math.round(n/10)*10;return{q:`Round ${n} to the nearest 10.`,a,why:`${n} sits between ${Math.floor(n/10)*10} and ${Math.floor(n/10)*10+10}. It is ${n%10===5?"right in the middle, so we round up to":"closer to"} ${a}.`}}],
[3.5,"round to the nearest 100",()=>{let n=rnd(110,980);if(n%100===0)n+=20;const a=Math.round(n/100)*100;return{q:`Round ${n} to the nearest 100.`,a,trap:{[Math.round(n/10)*10]:"That is the nearest 10. Find the nearest 100."},why:`Look at the tens digit, ${digits(n)[1]}. ${digits(n)[1]>=5?"5 or more rounds up":"4 or less rounds down"} to ${a}.`}}],
[3.9,"digits in big numbers",()=>{const d=shuffle([2,3,4,5,6,7,8,9]).slice(0,4),n=+d.join(""),i=rnd(0,1),v=d[i]*(i?100:1000);return{q:`In ${n}, how much is the ${d[i]} worth?`,a:v,why:`The ${d[i]} is in the ${i?"hundreds":"thousands"} spot, so it is worth ${v}.`}}],
[4.3,"round to the nearest 1,000",()=>{let n=rnd(1100,8900);if(n%1000===0)n+=300;const a=Math.round(n/1000)*1000;return{q:`Round ${n} to the nearest 1,000.`,a,why:`Look at the hundreds digit, ${Math.floor(n/100)%10}. That tells you to go to ${a}.`}}],
[4.6,"find the pattern rule",()=>{const m=rnd(2,3),p=rnd(1,4),s=rnd(2,4),f=x=>x*m+p,b=f(s),c=f(b),d=f(c);return{q:`Each number follows the same two-step rule. What comes next? ${s}, ${b}, ${c}, ?`,a:d,why:`The rule is times ${m}, then add ${p}. ${c} × ${m} + ${p} = ${d}.`}}]],
story:[
[1.2,"joining story",()=>{const[n]=two(),t=any(THINGS),a=rnd(2,6),b=rnd(1,4);return{q:`${n} has ${a} ${t}. Then ${n} gets ${b} more. How many ${t} now?`,a:a+b,v:["dots",a,b],why:`More means join: ${a} + ${b} = ${a+b}.`}}],
[1.4,"giving away story",()=>{const[n,m]=two(),t=any(THINGS),a=rnd(6,10),b=rnd(2,5);return{q:`${n} has ${a} ${t}. ${n} gives ${b} to ${m}. How many does ${n} have left?`,a:a-b,trap:{[a+b]:"Giving away makes it less, not more."},why:`Giving away means take away: ${a} − ${b} = ${a-b}.`}}],
[1.9,"how many more",()=>{const[n,m]=two(),t=any(THINGS),b=rnd(3,8),d=rnd(3,8);return{q:`${n} has ${b+d} ${t}. ${m} has ${b}. How many more does ${n} have?`,a:d,trap:{[2*b+d]:"You found them all together. The question asks how many MORE."},why:`Find the gap: ${b+d} − ${b} = ${d}.`}}],
[2.2,"bigger joining story",()=>{const t=any(THINGS),a=rnd(18,45),b=rnd(17,40);return{q:`A class finds ${a} ${t} on Monday and ${b} on Tuesday. How many ${t} in all?`,a:a+b,why:`In all means add: ${a} + ${b} = ${a+b}.`}}],
[2.5,"the start is missing",()=>{const[n]=two(),t=any(THINGS),b=rnd(12,28),l=rnd(14,40);return{q:`${n} had some ${t}. ${n} gave away ${b}. Now ${l} are left. How many did ${n} start with?`,a:b+l,trap:{[Math.abs(l-b)]:"Think back to the start. Were there more, or fewer?"},why:`Put them back: ${l} + ${b} = ${b+l}.`}}],
[2.7,"two-step story",()=>{const a=rnd(20,45),b=rnd(6,15),c=rnd(5,18);return{q:`A bus has ${a} people. ${b} get off. Then ${c} get on. How many people are on the bus now?`,a:a-b+c,trap:{[a-b]:"Good first step! Don't forget the people who got on."},why:`First ${a} − ${b} = ${a-b}. Then ${a-b} + ${c} = ${a-b+c}.`}}],
[3.0,"equal groups",()=>{const g=rnd(3,5),e=[2,5,10,3][rnd(0,3)];return{q:`There are ${g} nests. Each nest has ${e} eggs. How many eggs in all?`,a:g*e,v:["groups",g,e],trap:{[g+e]:"Each nest has its own eggs. Try adding the same number again and again."},why:`${g} groups of ${e}: ${Array(g).fill(e).join(" + ")} = ${g*e}.`}}],
[3.3,"sharing story",()=>{const g=rnd(2,6),e=rnd(3,8),t=any(THINGS);return{q:`${g} friends share ${g*e} ${t} so each one gets the same. How many does each friend get?`,a:e,why:`${g*e} ÷ ${g} = ${e}, because ${g} × ${e} = ${g*e}.`}}],
[3.7,"groups and extras",()=>{const g=rnd(3,8),e=rnd(4,8),x=rnd(3,12);return{q:`${g} boxes hold ${e} pencils each. There are ${x} more pencils on the desk. How many pencils in all?`,a:g*e+x,trap:{[g*e]:"Good first step! Now add the pencils on the desk."},why:`${g} × ${e} = ${g*e}. Then ${g*e} + ${x} = ${g*e+x}.`}}],
[4.2,"what about the leftovers",()=>{const c=rnd(4,6),f=rnd(4,8),r=rnd(1,c-1),n=c*f+r;return{q:`${n} kids are going on a trip. Each van holds ${c} kids. How many vans do they need so nobody is left behind?`,a:f+1,trap:{[f]:`${f} vans hold only ${f*c} kids. What about the other ${r}?`},why:`${f} vans hold ${f*c} kids. ${r===1?"1 kid still needs":r+" kids still need"} a ride, so they need ${f+1} vans.`}}],
[4.6,"three-step story",()=>{const p=rnd(3,8),n=rnd(3,6),pay=Math.ceil((p*n+5)/10)*10;return{q:`Tickets cost $${p} each. Dad buys ${n} tickets and pays with $${pay}. Then he spends $2 of the change on a snack. How many dollars are left?`,a:pay-p*n-2,why:`${n} × $${p} = $${p*n}. $${pay} − $${p*n} = $${pay-p*n}. Then take away $2: $${pay-p*n-2}.`}}]],
measure:[
[1.2,"tell time to the hour",()=>{const h=rnd(1,12);return clockQ(h,0,[[hr(h+1),0],[hr(h+3),0],[12===h?6:12,0===h?0:30]])}],
[1.4,"count dimes and pennies",()=>{const d=rnd(1,4),p=rnd(1,4);return{q:"How many cents?",a:d*10+p,v:["coins",0,d,0,p],trap:{[d+p]:"A dime is worth 10 cents, not 1."},why:`${d} dimes is ${d*10}¢. Add ${p} pennies: ${d*10+p}¢.`}}],
[1.7,"tell time to the half hour",()=>{const h=rnd(1,12);return clockQ(h,30,[[hr(h+1),30],[h,0],[6===h?7:6,5*h%60]])}],
[2.1,"tell time to 15 minutes",()=>{const h=rnd(1,12),m=[15,45][rnd(0,1)];return clockQ(h,m,[[hr(h+1),m],[h,60-m],[m/5,h*5%60]])}],
[2.2,"count mixed coins",()=>{const q=rnd(1,2),d=rnd(1,2),n=rnd(1,2),p=rnd(0,3),t=q*25+d*10+n*5+p;return{q:"How many cents?",a:t,v:["coins",q,d,n,p],why:`Start with the biggest: ${[...Array(q).fill(25),...Array(d).fill(10),...Array(n).fill(5),...Array(p).fill(1)].join(" + ")} = ${t}¢.`}}],
[2.4,"measure with a ruler",()=>{const s=rnd(1,3),l=rnd(3,6);return{q:"How many inches long is the ribbon? Look at where it starts!",a:l,v:["ruler",s,s+l],trap:{[s+l]:`The ribbon starts at ${s}, not at 0.`},why:`It goes from ${s} to ${s+l}. ${s+l} − ${s} = ${l} inches.`}}],
[2.5,"tell time to 5 minutes",()=>{const h=rnd(1,12),m=[5,10,20,25,35,40,50,55][rnd(0,7)];return clockQ(h,m,[[hr(h+1),m],[h,(m+10)%60],[m/5,h*5%60]])}],
[2.9,"tell time to the minute",()=>{const h=rnd(1,12),m=rnd(6,54)+0;const mm=m%5?m:m+1;return clockQ(h,mm,[[hr(h+1),mm],[h,mm+5>59?mm-5:mm+5],[h,mm-1]])}],
[3.0,"change from a dollar",()=>{const c=rnd(5,18)*5;return{q:`A toy costs ${cents(c)}. You pay with $1. How many cents do you get back?`,a:100-c,why:`$1 is 100¢. 100 − ${c} = ${100-c}¢.`}}],
[3.3,"how long did it take",()=>{const h=rnd(1,11),m=rnd(0,4)*5,d=rnd(3,6)*5;return{q:`Art class starts at ${clockText(h,m)} and ends at ${clockText(h,m+d)}. How many minutes long is it?`,a:d,why:`Count by fives from ${clockText(h,m)} to ${clockText(h,m+d)}: ${d} minutes.`}}],
[3.6,"time past the hour",()=>{const h=rnd(1,11),m=rnd(8,11)*5,d=rnd(5,9)*5,e=m+d-60;return{q:`A movie starts at ${clockText(h,m)} and ends at ${clockText(h+1,e)}. How many minutes long is it?`,a:d,why:`${60-m} minutes to ${clockText(h+1,0)}, then ${e} more. ${60-m} + ${e} = ${d}.`}}],
[3.9,"perimeter",()=>{const w=rnd(3,9),l=w+rnd(1,6);return{q:`A garden is ${l} feet long and ${w} feet wide. How many feet of fence go all the way around?`,a:2*(l+w),v:["rect",l,w],trap:{[l+w]:"That is only two sides. A garden has four.",[l*w]:"That is the space inside. The fence goes around the edge."},why:`${l} + ${w} + ${l} + ${w} = ${2*(l+w)} feet.`}}],
[4.3,"feet to inches",()=>{const f=rnd(2,6),i=rnd(1,11);return{q:`1 foot is 12 inches. How many inches are in ${f} feet ${i} inches?`,a:f*12+i,why:`${f} × 12 = ${f*12}. Add ${i}: ${f*12+i} inches.`}}],
[4.6,"find the missing side",()=>{const w=rnd(3,8),l=w+rnd(2,7);return{q:`A rectangle is ${l} inches long. All the way around is ${2*(l+w)} inches. How many inches wide is it?`,a:w,why:`Two long sides are ${2*l}. ${2*(l+w)} − ${2*l} = ${2*w}. Split it between two sides: ${w}.`}}]],
shapes:[
[1.1,"name the shape",()=>{const s=[["triangle",3],["square",4],["hexagon",6],["circle",0]],k=rnd(0,3);return{q:"What shape is this?",a:s[k][0],o:s.filter((_,i)=>i!==k).map(x=>x[0]),v:["poly",s[k][1]],why:s[k][1]?`It has ${s[k][1]} sides, so it is a ${s[k][0]}.`:"It is round with no corners. It is a circle."}}],
[1.4,"count the sides",()=>{const n=[3,4,5,6,8][rnd(0,4)];return{q:"How many sides does this shape have?",a:n,v:["poly",n],why:`Touch each side as you count: ${n}.`}}],
[1.7,"find one half",()=>({q:"How much of the bar is colored?",a:"one half",o:["one whole","one third","one fourth"],v:["bar",1,2],why:"2 equal parts, so each part is one half."})],
[2.0,"name the equal part",()=>{const n=[3,4,8][rnd(0,2)],w={3:"one third",4:"one fourth",8:"one eighth"};return{q:"How much of the bar is colored?",a:w[n],o:["one half",...Object.values(w).filter(x=>x!==w[n])],v:["bar",1,n],why:`${n} equal parts. Each part is ${w[n]}.`}}],
[2.3,"count rows",()=>{const r=rnd(2,4),c=rnd(3,5);return{q:`There are ${r} rows with ${c} dots in each row. How many dots?`,a:r*c,v:["array",r,c],trap:{[r+c]:"Count every row, not just one row and one side."},why:`${Array(r).fill(c).join(" + ")} = ${r*c}.`}}],
[2.6,"add it again and again",()=>{const g=rnd(3,5),e=[2,5,10][rnd(0,2)];return{q:`Which one means the same as ${Array(g).fill(e).join(" + ")}?`,a:`${g} × ${e}`,o:near(0,1,2,3).map((_,i)=>[`${g} + ${e}`,`${g+1} × ${e}`,`${e} × ${e+g}`][i]),why:`There are ${g} groups of ${e}. That is ${g} × ${e}.`}}],
[2.9,"times 2, 5, and 10",()=>{const a=[2,5,10][rnd(0,2)],b=rnd(3,9);return{q:`${b} × ${a} = ?`,a:a*b,why:`Count by ${a}s, ${b} times. You land on ${a*b}.`}}],
[3.2,"name the fraction",()=>{const n=[3,4,6,8][rnd(0,3)],k=rnd(2,n-1),f=(a,b)=>a+"/"+b;return{q:"What fraction is colored?",a:f(k,n),o:[f(n,k),f(1,n),f(k,n+1)],v:["bar",k,n],why:`${n} equal parts and ${k} are colored: ${k}/${n}.`}}],
[3.4,"times tables",()=>{const a=rnd(3,9),b=rnd(3,9);return{q:`${a} × ${b} = ?`,a:a*b,trap:{[a+b]:"That is plus. This is times."},why:`${a} rows of ${b} is ${a*b}.`}}],
[3.7,"division facts",()=>{const a=rnd(3,9),b=rnd(3,9);return{q:`${a*b} ÷ ${a} = ?`,a:b,why:`Think: ${a} times what makes ${a*b}? ${a} × ${b} = ${a*b}.`}}],
[4.0,"equal fractions",()=>{const[a,b]=[[1,2],[1,3],[2,3],[1,4],[3,4]][rnd(0,4)],k=rnd(2,4);return{q:`${a}/${b} = ?/${b*k}`,a:a*k,v:["bar",a,b],why:`Cut each part into ${k}. ${a} × ${k} = ${a*k}, so ${a}/${b} = ${a*k}/${b*k}.`}}],
[4.3,"compare fractions",()=>{const b=shuffle([2,3,4,6,8]).slice(0,4).sort((x,y)=>x-y);return{q:"Which fraction is the biggest?",a:"1/"+b[0],o:b.slice(1).map(x=>"1/"+x),why:`Fewer parts means bigger parts. 1/${b[0]} is the biggest piece.`}}],
[4.6,"area",()=>{const w=rnd(4,9),l=rnd(11,16);return{q:`A room is ${l} feet long and ${w} feet wide. How many square feet of carpet does it need?`,a:w*l,v:["rect",l,w],trap:{[2*(w+l)]:"That is around the edge. Carpet covers the inside."},why:`Break it up: 10 × ${w} = ${10*w}, and ${l-10} × ${w} = ${(l-10)*w}. Together: ${w*l}.`}}]]
};
function clockQ(h,m,wrong){
  const a=clockText(h,m),o=[...new Set(wrong.map(([x,y])=>clockText(x||12,y)))].filter(t=>t!==a);
  for(let k=2;o.length<3;k++){const t=clockText(hr(h+k),(m+15*(k%2))%60);if(t!==a&&!o.includes(t))o.push(t)}
  return{q:"What time is it?",a,o:o.slice(0,3),v:["clock",h,m],why:`The short hand shows the hour, ${m>30?"almost "+hr(h+1)+", so it is still "+h:h}. The long hand shows ${m} minutes.`};
}
/* ---------- pictures ---------- */
const SVGNS="http://www.w3.org/2000/svg";
function sv(tag,at,...kids){const e=document.createElementNS(SVGNS,tag);for(const k in at)if(at[k]!=null)e.setAttribute(k,at[k]);e.append(...kids);return e}
const INK="#15302e",BLUE="#3d86dc",SUN="#ffc53d",CORAL="#f26b3a",PALE="#e6eeec";
function picture(v){
  /* place-value colors follow the Montessori stamp game: ones green, tens blue, hundreds red */
  const[k,...p]=v,g=[];let w=300,h=110,label="picture";
  const dot=(x,y,c,r=11)=>g.push(sv("circle",{cx:x,cy:y,r,fill:c}));
  const txt=(x,y,t,s=16)=>g.push(sv("text",{x,y,"text-anchor":"middle","font-size":s,"font-weight":700,fill:INK},""+t));
  if(k==="board")return boardPicture(...p);
  if(LPIC[k])return LPIC[k](...p);
  if(k==="dots"){const[a,b]=p;h=70;w=Math.max((a+b)*30+40,120);for(let i=0;i<a+b;i++)dot(22+i*30+(i>=a?20:0),35,i<a?BLUE:CORAL);label=a+" dots and "+b+" dots"}
  else if(k==="cross"){const[a,b]=p;h=60;w=a*30+20;for(let i=0;i<a;i++){const x=22+i*30;dot(x,30,i<a-b?BLUE:"#c9d6d4");if(i>=a-b)g.push(sv("path",{d:`M${x-11} 19l22 22m0-22l-22 22`,stroke:INK,"stroke-width":3}))}label=a+" dots, "+b+" crossed out"}
  else if(k==="ten"){w=190;h=84;for(let i=0;i<10;i++){const x=6+i%5*36,y=6+(i/5|0)*36;g.push(sv("rect",{x,y,width:36,height:36,fill:"#fff",stroke:INK,"stroke-width":2}));if(i<p[0])dot(x+18,y+18,BLUE)}label="ten frame with "+p[0]+" dots"}
  else if(k==="blocks"){const[H,T,O]=p;let x=6;h=112;const cell=(x,y,c)=>g.push(sv("rect",{x,y,width:10,height:10,fill:c,stroke:"#fff","stroke-width":1}));
    for(let i=0;i<H;i++){for(let a=0;a<100;a++)cell(x+a%10*10,6+(a/10|0)*10,"#d23b2f");x+=110}
    for(let i=0;i<T;i++){for(let a=0;a<10;a++)cell(x,6+a*10,BLUE);x+=16}x+=8;
    for(let i=0;i<O;i++)cell(x+(i/5|0)*16,6+(i%5)*18,"#2e9e44");w=x+40;label=[H&&H+" hundreds",T+" tens",O+" ones"].filter(Boolean).join(", ")}
  else if(k==="groups"||k==="array"){const[r,c]=p;if(k==="groups"){h=80;const s=Math.max(64,Math.min(c,5)*18+16);w=r*(s+8)+8;for(let i=0;i<r;i++){const x=8+i*(s+8);g.push(sv("rect",{x,y:8,width:s,height:64,rx:20,fill:PALE,stroke:"#8aa5a1","stroke-width":2}));for(let j=0;j<c;j++)dot(x+17+j%5*18,c>5?28+(j/5|0)*24:40,CORAL,7)}}
    else{const d=r>5?20:26;w=c*d+16;h=r*d+12;for(let i=0;i<r;i++)for(let j=0;j<c;j++)dot(8+d/2+j*d,6+d/2+i*d,i%2?BLUE:CORAL,d*.36)}label=r+(k==="array"?" rows":" groups")+" of "+c}
  else if(k==="clock"){const[H,M]=p;w=h=210;g.push(sv("circle",{cx:105,cy:105,r:98,fill:"#fff",stroke:INK,"stroke-width":5}));
    for(let i=0;i<60;i++){const a=i*Math.PI/30,q=i%5?92:88;g.push(sv("line",{x1:105+Math.sin(a)*q,y1:105-Math.cos(a)*q,x2:105+Math.sin(a)*96,y2:105-Math.cos(a)*96,stroke:INK,"stroke-width":i%5?1:3}))}
    for(let i=1;i<=12;i++){const a=i*Math.PI/6;txt(105+Math.sin(a)*74,111-Math.cos(a)*74,i,19)}
    const hand=(a,l,s,c)=>g.push(sv("line",{x1:105,y1:105,x2:105+Math.sin(a)*l,y2:105-Math.cos(a)*l,stroke:c,"stroke-width":s,"stroke-linecap":"round"}));
    hand((H%12+M/60)*Math.PI/6,38,8,CORAL);hand(M*Math.PI/30,60,5,BLUE);dot(105,105,INK,6);label="a clock"}
  else if(k==="coins"){const t=[[25,"quarter",30,"#cfd8dc"],[10,"dime",19,"#dfe6e9"],[5,"nickel",25,"#c3ccd0"],[1,"penny",21,"#dd9a63"]];let x=6;h=88;p.forEach((n,i)=>{for(let j=0;j<n;j++){const r=t[i][2];g.push(sv("circle",{cx:x+r,cy:36,r,fill:t[i][3],stroke:INK,"stroke-width":2}));txt(x+r,41,t[i][0]+"¢",13);g.push(sv("text",{x:x+r,y:82,"text-anchor":"middle","font-size":11,fill:INK},t[i][1]));x+=r*2+8}});w=x+2;label=p.map((n,i)=>n?n+" × "+t[i][1]:"").filter(Boolean).join(", ")}
  else if(k==="ruler"){const[a,b]=p;w=420;h=96;g.push(sv("rect",{x:20+a*38,y:10,width:(b-a)*38,height:18,fill:CORAL}),sv("rect",{x:10,y:34,width:400,height:52,fill:"#ffe9ab",stroke:INK,"stroke-width":2}));for(let i=0;i<=10;i++){g.push(sv("line",{x1:20+i*38,y1:34,x2:20+i*38,y2:54,stroke:INK,"stroke-width":2}));txt(20+i*38,76,i)}label="a ribbon above a ruler, from "+a+" to "+b}
  else if(k==="poly"){w=h=150;const n=p[0];if(!n)dot(75,75,CORAL,60);else g.push(sv("polygon",{points:Array.from({length:n},(_,i)=>{const a=(i+(n%2?0:.5))*2*Math.PI/n;return[75+66*Math.sin(a),(n===3?86:75)-66*Math.cos(a)].map(z=>z.toFixed(1)).join()}).join(" "),fill:CORAL,stroke:INK,"stroke-width":3}));label="a shape"}
  else if(k==="bar"){const[c,n]=p;w=340;h=64;for(let i=0;i<n;i++)g.push(sv("rect",{x:6+i*328/n,y:6,width:328/n,height:52,fill:i<c?SUN:"#fff",stroke:INK,"stroke-width":3}));label="a bar in "+n+" equal parts, "+c+" colored"}
  else if(k==="gram"){w=h=110;label={noun:"a large black triangle",verb:"a large red circle",adjective:"a dark blue triangle",adverb:"a small orange circle",pronoun:"a tall purple triangle",preposition:"a green crescent",conjunction:"a pink bar"}[p[0]];
    g.push({noun:()=>sv("polygon",{points:"55,8 104,98 6,98",fill:"#1d1d1d"}),verb:()=>sv("circle",{cx:55,cy:55,r:47,fill:"#d8322a"}),adjective:()=>sv("polygon",{points:"55,20 94,92 16,92",fill:"#1f3f9c"}),adverb:()=>sv("circle",{cx:55,cy:55,r:31,fill:"#ff8a1c"}),
      pronoun:()=>sv("polygon",{points:"55,5 84,101 26,101",fill:"#7a3fb5"}),preposition:()=>sv("path",{d:"M10 68A46 46 0 0 1 100 68A56 46 0 0 0 10 68Z",fill:"#2e9e44"}),conjunction:()=>sv("rect",{x:8,y:42,width:94,height:26,rx:3,fill:"#f27fb0"})}[p[0]]())}
  else if(k==="rect"){const[a,b]=p,s=Math.min(210/a,100/b);w=300;h=b*s+46;g.push(sv("rect",{x:20,y:10,width:a*s,height:b*s,fill:"#d9f0e6",stroke:INK,"stroke-width":3}));txt(20+a*s/2,b*s+34,a+" ft");g.push(sv("text",{x:28+a*s,y:16+b*s/2,"font-size":16,"font-weight":700,fill:INK},b+" ft"))}
  return sv("svg",{viewBox:`0 0 ${w} ${h}`,role:"img","aria-label":label,class:"pic",style:`max-width:${Math.round(w*1.25)}px;max-height:${k==="clock"?250:210}px`},...g);
}
/* ---------- the question screen ---------- */
Object.keys(MATH).forEach(s=>{BANK[s]=MATH[s].map(([b,name,mk])=>({id:"m:"+s+":"+name,k:"math",b,name,mk,fresh:true}))});
const mathSpoken=q=>q.replace(/−/g,"minus").replace(/×/g,"times").replace(/÷/g,"divided by").replace(/\+/g,"plus").replace(/=\s*\?/g,"equals what").replace(/=/g,"equals").replace(/\?\s*plus/,"what plus").replace(/plus \? /,"plus what ").replace(/, \?/,"");
function mathQ(it,skill){
  const m=it.mk();
  const spoken=mathSpoken(m.q);
  const label=it.name+": "+m.q+" → "+m.a,head=[el("p",{class:"q"},m.q),m.v?picture(m.v):null,el("div",{},hear("Hear the question",spoken))];
  if(m.o)return frame([...head,...choices(it,[m.a,...m.o],skill,label,m.why,"Not that one. Look closely and try once more.",m.q,m.v)]);
  const box=el("div",{"aria-live":"polite"}),out=el("div",{class:"numout","aria-label":"Your answer"});
  let val="",t=1,first=null;
  const ans=String(m.a),max=Math.max(3,ans.length+1);
  const check=btn("Check it",()=>{
    if(!val)return;
    if(+val===m.a)return end(t);
    if(t===1){t=2;first=val;const tip=m.trap&&m.trap[+val];val="";draw();nudge(box,tip||(m.help?"Not yet. Let this picture help you.":"Not yet. Go one small step at a time, then try again."));if(m.help)box.append(picture(m.help))}
    else end(0);
  });
  const undo=btn("Undo",()=>{val=val.slice(0,-1);draw()},"btn alt small"),clear=btn("Clear all",()=>{val="";draw()},"btn alt small");
  const keys=el("div",{class:"keys"},[1,2,3,4,5,6,7,8,9,0].map(n=>btn(""+n,()=>{if(val.length<max){val=val==="0"?""+n:val+n;draw()}},"tile")));
  const acts=el("div",{class:"row"},check,undo,clear);
  const draw=()=>{out.textContent=val||" ";check.disabled=undo.disabled=clear.disabled=!val};
  const end=n=>{val=ans;draw();out.classList.add("right");keys.remove();acts.remove();record(it,skill,n,.02,label,{q:m.q,a:ans,f:first,w:m.why,v:m.v});feedback(box,n,m.why)};
  draw();frame([...head,out,keys,acts,box]);
}
