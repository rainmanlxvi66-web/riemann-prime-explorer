const N=100000;
const isP=new Uint8Array(N+1).fill(1);isP[0]=isP[1]=0;
for(let i=2;i*i<=N;i++)if(isP[i])for(let j=i*i;j<=N;j+=i)isP[j]=0;
function primeCount(x){let c=0;for(let i=2;i<=x;i++)c+=isP[i];return c}
function li(x){const L=Math.log(x);let s=0,t=1;for(let k=1;k<100;k++){t*=L/k;s+=t/k}return 0.5772156649015329+Math.log(L)+s}
function psiTable(max){const a=new Float64Array(max+1);for(let p=2;p<=max;p++)if(isP[p])for(let q=p;q<=max;q*=p)a[q]=Math.log(p);for(let i=1;i<=max;i++)a[i]+=a[i-1];return a}
function inertTable(max){const a=new Float64Array(max+1);for(let i=1;i<=max;i++)a[i]=a[i-1]+(isP[i]&&i%4===3?Math.log(i):0);return a}
function zeta(t){const s=0.5,M=60;let re=0,im=0;
const pw=(n,e)=>{const m=Math.pow(n,-e),g=-t*Math.log(n);return[m*Math.cos(g),m*Math.sin(g)]};
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
for(let n=1;n<M;n++){const v=pw(n,s);re+=v[0];im+=v[1]}
const h=pw(M,s);re+=h[0]/2;im+=h[1]/2;
const d=(s-1)**2+t*t,q=mul(pw(M,s-1),[(s-1)/d,-t/d]);re+=q[0];im+=q[1];
const B=[1/12,-1/720,1/30240,-1/1209600,1/47900160];let r=[s,t];
for(let k=1;k<=5;k++){const v=mul(r,pw(M,s+2*k-1));re+=B[k-1]*v[0];im+=B[k-1]*v[1];r=mul(mul(r,[s+2*k-1,t]),[s+2*k,t])}
return[re,im]}
if(typeof module!=="undefined")module.exports={primeCount,li,psiTable,inertTable,zeta};
