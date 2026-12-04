const $=s=>document.querySelector(s),view=$("#view");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const psi=psiTable(N),inert=inertTable(N);
function plot(c,series,x0,x1){const w=c.width=c.clientWidth*2,h=c.height=460,g=c.getContext("2d");
const pts=series.map(s=>Array.from({length:600},(_,i)=>{const x=x0+(x1-x0)*i/599;return[x,s.f(x)]}));
const ys=pts.flat().map(p=>p[1]),lo=Math.min(0,...ys),hi=Math.max(0,...ys)||1;
const X=x=>(x-x0)/(x1-x0)*w,Y=y=>h-30-(y-lo)/(hi-lo)*(h-60);
g.strokeStyle="#888";g.beginPath();g.moveTo(0,Y(0));g.lineTo(w,Y(0));g.stroke();
pts.forEach((p,i)=>{g.strokeStyle=series[i].c;g.lineWidth=3;g.beginPath();p.forEach(([x,y],j)=>j?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.stroke()});
g.fillStyle="#888";g.font="22px system-ui";g.fillText(hi.toFixed(1),6,22);g.fillText(lo.toFixed(1),6,h-6);g.fillText("x = "+Math.round(x1),w-140,h-6)}
function chart(id,title,text,min,max,val,draw){const d=document.createElement("div");d.className="card";
d.innerHTML=`<h2>${title}</h2><p>${text}</p><canvas id="${id}"></canvas><input type="range" aria-label="${title} range" min="${min}" max="${max}" value="${val}"><p class="mu"></p>`;
view.append(d);const r=d.querySelector("input"),o=d.querySelector("p.mu"),go=()=>o.textContent=draw(d.querySelector("canvas"),+r.value);r.oninput=go;go()}
function graphs(){
chart("pc","1. Counting primes","Purple: primes up to x. Green: Li(x), a smooth estimate. Orange: x / ln x.",100,N,1000,(c,x)=>{
const cnt=new Int32Array(x+1);for(let i=1;i<=x;i++)cnt[i]=cnt[i-1]+isP[i];
plot(c,[{c:"#7f77dd",f:t=>cnt[Math.floor(t)]},{c:"#1d9e75",f:li},{c:"#d85a30",f:t=>t/Math.log(t)}],10,x);
return`x=${x}: primes ${cnt[x]}, Li ${li(x).toFixed(1)}, x/ln x ${(x/Math.log(x)).toFixed(1)}`});
chart("zt","2. Zeros on the critical line","The size of zeta(1/2 + it). Each touch of the axis is a zero. First one: t ≈ 14.135.",15,60,40,(c,T)=>{
plot(c,[{c:"#7f77dd",f:t=>Math.hypot(...zeta(t))}],0,T);return`t from 0 to ${T}`})}
function swap(){
view.innerHTML=`<div class="card"><h2>What "swapping the puzzle" means</h2><p>Replace a question you cannot attack directly with one that implies it, or is equivalent to it.</p><p><b>Classic swap (von Koch, Schoenfeld):</b> RH is equivalent to the error ψ(x) − x never growing much faster than √x, within a factor of ln²x. ψ(x) adds ln p for every prime power up to x.</p></div>`;
chart("ps","The classic swap","(ψ(x) − x) / √x. RH says this stays within about ln²x / 8π.",100,N,5000,(c,x)=>{
const f=t=>(psi[Math.floor(t)]-t)/Math.sqrt(t);plot(c,[{c:"#7f77dd",f}],100,Math.max(x,101));return`value ${f(x).toFixed(3)}, limit ${(Math.log(x)**2/(8*Math.PI)).toFixed(2)}`});
chart("in","Inert primes (a toy)","In the Gaussian integers, primes p ≡ 3 (mod 4) stay prime: they are inert. This plots (sum of ln p over them − x/2) / √x.",100,N,5000,(c,x)=>{
const f=t=>(inert[Math.floor(t)]-t/2)/Math.sqrt(t);plot(c,[{c:"#d85a30",f}],100,Math.max(x,101));return`value ${f(x).toFixed(3)}`});
view.insertAdjacentHTML("beforeend",`<div class="card"><h2>Link to the 2026 proof</h2><p>Rubinstein's outline of the shortened Alpöge–Claude proof reduces RH to a one-sided bound on a sum over primes inert in an imaginary quadratic field. The toy above shows what inert primes are. It is <b>not</b> the weighted sum used in the proof, and no graph can prove a bound for all x.</p><p><a href="https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/">Read the outline</a></p></div>`)}
function map(){const M=[["Primes","Building blocks under multiplication. The Counting graph shows how regular they are on average."],["Zeta function","ζ(s) = Σ 1/nˢ for Re s > 1, also a product over primes, then extended to other s."],["Riemann hypothesis","Every non-trivial zero has real part 1/2."],["Swap the puzzle","Turn a statement about zeros into a bound on a prime sum."],["2026 proof","Announced 20 November 2026 by Levent Alpöge, working with Claude, and written in Lean. Human-readable accounts are still developing."]];
view.innerHTML="<p>Tap each node, top to bottom.</p>"+M.map((m,i)=>`${i?'<div style="text-align:center">↓</div>':""}<details><summary>${m[0]}</summary><p>${m[1]}</p></details>`).join("")}
const Q=[["Which is prime?",["51","57","59"],2,"51 = 3×17 and 57 = 3×19."],["RH says non-trivial zeros have real part…",["0","1/2","1"],1,"That is the critical line."],["Which p is inert in the Gaussian integers?",["5","7","13"],1,"7 ≡ 3 (mod 4). 5 and 13 split."],["Can checking many zeros prove RH?",["Yes","No"],1,"There are infinitely many zeros."],["ψ(10) adds ln p over prime powers up to 10. It equals ln of…",["210","2520","3628800"],1,"It is ln lcm(1…10) = ln 2520."],["Lean is…",["A proof checker","A prime","A graph"],0,"It checks each logical step."]];
function quiz(){const done=store.get("done",{});view.innerHTML=`<div class="card"><h2>Progress: <span id="sc"></span></h2><progress id="pr" max="${Q.length}" style="width:100%"></progress><button class="opt" id="rs">Reset</button></div>`;
const up=()=>{const n=Object.keys(done).length;$("#sc").textContent=`${n} of ${Q.length} solved`;$("#pr").value=n};
Q.forEach((q,i)=>{const d=document.createElement("div");d.className="card";d.innerHTML=`<h2>${q[0]}</h2>`+q[1].map(o=>`<button class="opt">${o}</button>`).join("")+`<p class="mu"></p>`;
d.querySelectorAll("button").forEach((b,j)=>{if(done[i]&&j===q[2])b.classList.add("ok");b.onclick=()=>{const r=j===q[2];b.classList.add(r?"ok":"no");d.querySelector("p").textContent=r?"Correct. "+q[3]:"Not yet, try again.";if(r){done[i]=1;store.set("done",done);up()}}});view.append(d)});
$("#rs").onclick=()=>{store.set("done",{});quiz()};up()}
const G=[["Prime","A whole number above 1 divisible only by 1 and itself."],["Zeta function","The function ζ(s) whose zeros control how primes are spread."],["Non-trivial zero","A zero of ζ with real part between 0 and 1."],["Critical line","The line of complex numbers with real part 1/2."],["Chebyshev ψ","Sum of ln p over all prime powers p^k ≤ x."],["Li(x)","The logarithmic integral, a close estimate of the prime count."],["Inert prime","A prime that stays prime in a larger number system."],["Imaginary quadratic field","Rationals extended by the square root of a negative number."],["One-sided bound","A limit in one direction only, above or below."],["Lean","A language and proof assistant that machine-checks mathematics."]];
function glossary(){view.innerHTML=`<input type="search" placeholder="Search terms" aria-label="Search terms"><div id="gl"></div>`;
const f=s=>$("#gl").innerHTML=G.filter(g=>g.join(" ").toLowerCase().includes(s.toLowerCase())).map(g=>`<div class="card"><h2>${g[0]}</h2>${g[1]}</div>`).join("")||"<p>No match.</p>";view.querySelector("input").oninput=e=>f(e.target.value);f("")}
const tabs={Graphs:graphs,Swap:swap,Map:map,Quiz:quiz,Glossary:glossary};
function show(n){view.innerHTML="";$("#nav").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.textContent===n));tabs[n]();scrollTo(0,0)}
Object.keys(tabs).forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>show(n);$("#nav").append(b)});
show("Graphs");
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
