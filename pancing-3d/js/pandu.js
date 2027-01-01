// pandu.js — pandu sendiri: kenderaan darat mengikut jalan raya ke kampung atau penanda pilihan.
import {jalan,LOKASI,NOD,klem,jalanDi,tinggiDi,lokasiDekat} from './dunia.js';
import {JENISK} from './kenderaan.js';
const jrk=(a,b,c,d)=>Math.hypot(a-c,b-d),pj=P=>{let L=0;for(let i=1;i<P.length;i++)L+=jrk(P[i].x,P[i].z,P[i-1].x,P[i-1].z);return L};
const titikDekat=(x,z)=>{let b=null,bd=1e9;jalan.forEach((r,ri)=>r.p.forEach((q,i)=>{const d=(q.x-x)**2+(q.z-z)**2;if(d<bd){bd=d;b=[ri,i]}}));return{r:b[0],i:b[1],d:Math.sqrt(bd)}};
// laluan terpendek di sepanjang jalan antara dua titik jalan
function cariLaluan(A,B){const rA=jalan[A.r],rB=jalan[B.r],pilihan=[];if(A.r==B.r)pilihan.push(A.i<=B.i?rA.p.slice(A.i,B.i+1):rA.p.slice(B.i,A.i+1).reverse());
  const mula={[rA.a]:rA.p.slice(0,A.i+1).reverse(),[rA.b]:rA.p.slice(A.i)},J={},P={},Q=new Set(Object.keys(NOD));for(const k of Q)J[k]=1e9;for(const k in mula){const l=pj(mula[k]);if(l<J[k]){J[k]=l;P[k]=mula[k]}}
  while(Q.size){let u=null;for(const k of Q)if(u===null||J[k]<J[u])u=k;Q.delete(u);if(J[u]>=1e9)break;for(const r of jalan){const v=r.a==u?r.b:r.b==u?r.a:null;if(!v||!Q.has(v))continue;const d=J[u]+pj(r.p);if(d<J[v]){J[v]=d;P[v]=P[u].concat(r.a==u?r.p:r.p.slice().reverse())}}}
  if(P[rB.a])pilihan.push(P[rB.a].concat(rB.p.slice(0,B.i+1)));if(P[rB.b])pilihan.push(P[rB.b].concat(rB.p.slice(B.i).reverse()));pilihan.sort((a,b)=>pj(a)-pj(b));return pilihan[0]||null}
export class PanduSendiri{
  constructor(G,tuju,nama){const k=G.kend;this.G=G;this.nama=nama;let B;if(typeof tuju=='string'){const l=NOD[tuju];B=titikDekat(...(l.pinggir||l.parkir[1]))}else B=titikDekat(tuju[0],tuju[1]);const A=titikDekat(k.p.x,k.p.z);const L=cariLaluan(A,B)||[jalan[A.r].p[A.i]];
    this.p=L.filter((q,i)=>!i||jrk(q.x,q.z,L[i-1].x,L[i-1].z)>.5);const Lp=typeof tuju=='string'?null:null;this.S=[0];for(let i=1;i<this.p.length;i++)this.S.push(this.S[i-1]+jrk(this.p[i].x,this.p[i].z,this.p[i-1].x,this.p[i-1].z));this.i=0;this.ts=0;this.und=0;this.gagal=0;this.baki=this.S.at(-1)+A.d;k.hb=false;this.siap=false}
  // titik sasaran di lorong kiri (Malaysia memandu di kiri)
  pada(s){const S=this.S,P=this.p;let i=this.i;while(i<S.length-2&&S[i+1]<s)i++;const a=P[i],b=P[Math.min(P.length-1,i+1)],l=S[Math.min(S.length-1,i+1)]-S[i]||1,t=klem((s-S[i])/l),dx=(b.x-a.x)/l,dz=(b.z-a.z)/l;return[a.x+(b.x-a.x)*t+dz*1.45,a.z+(b.z-a.z)*t-dx*1.45,Math.atan2(dx,dz)]}
  kemas(dt){const k=this.G.kend,P=this.p,S=this.S,n=P.length,x=k.p.x,z=k.p.z;let b=this.i,bd=1e9;for(let i=Math.max(0,this.i-2);i<Math.min(n,this.i+14);i++){const d=(P[i].x-x)**2+(P[i].z-z)**2;if(d<bd){bd=d;b=i}}this.i=b;const jr=Math.sqrt(bd),kn=P[Math.min(n-1,b+1)],a=P[b],l=jrk(a.x,a.z,kn.x,kn.z)||1,s=S[b]+klem(((x-a.x)*(kn.x-a.x)+(z-a.z)*(kn.z-a.z))/l,-4,l);this.baki=Math.max(0,S[n-1]-s)+Math.max(0,jr-4);
    const v=k.v,jauh=jr>8,T=this.pada(Math.min(S[n-1],Math.max(0,s)+5+Math.abs(v)*.8));if(jauh&&b==0){T[0]=a.x;T[1]=a.z}
    let e=Math.atan2(T[0]-x,T[1]-z)-k.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));let bl=0,y0=null;for(let q=0;q<=48;q+=8){const y=this.pada(Math.min(S[n-1],s+q))[2];if(y0!==null)bl+=Math.abs(Math.atan2(Math.sin(y-y0),Math.cos(y-y0)));y0=y}
    const maks={motor:12.5,kereta:15.5,preve:16.5,myvi:16,pacuan:14}[k.id]||12;let vt=klem(maks-bl*7.5,5.5,maks);if(jauh)vt=Math.min(vt,4.5);if(Math.abs(e)>.6)vt=Math.min(vt,3.2);vt=Math.min(vt,Math.sqrt(3.4*Math.max(0,this.baki-3))+.4);
    const o={x:klem(-e*2.1,-1,1),y:0,brek:false,lompat:false};/* sudah sampai di sisi titik akhir (contoh selepas simpang tajam): berhenti, jangan berpusing mencarinya */if(this.baki<6&&b>=n-3||this.baki<20&&jrk(x,z,P[n-1].x,P[n-1].z)<8){o.brek=true;if(Math.abs(v)<.4){this.siap=true;k.hb=true}return o}
    /* sasaran berada di dalam bulatan pusingan: undur dan betulkan arah */if(Math.abs(e)>1&&v>1&&!this.und)this.pu=(this.pu||0)+dt;else if(Math.abs(e)<.6)this.pu=0;if(this.pu>3.5){this.pu=0;this.und=1.6}
    if(this.und>0){this.und-=dt;o.y=-1;o.x=-o.x;return o}
    if(v<vt-.25)o.y=klem((vt-v)*.55,.22,1);else if(v>vt+1.2)o.brek=true;
    if(Math.abs(v)<.55){this.ts+=dt;if(this.ts>2.2){this.ts=0;this.und=1.5;if(++this.gagal>=3){this.gagal=0;const j=Math.min(n-1,b+(b?2:0)),q=P[j],w=P[Math.min(n-1,j+1)];this.und=0;this.letak={x:q.x,z:q.z,yaw:Math.atan2(w.x-q.x,w.z-q.z)}}}}else if(v>2){this.ts=0;if(v>5)this.gagal=0}
    return o}
}

// bot pandu sendiri: cari laluan air yang cukup dalam dan jauh dari tebing, ke tengah perairan atau balik ke jeti
export class BotSendiri{
  constructor(G,jenis){const k=G.kend,id=lokasiDekat(k.p.x,k.p.z).id,l=LOKASI[id],J=l[k.id+'J'];this.J=J;this.G=G;this.jenis=jenis;this.l=l;this.nama=jenis=='jeti'?'jeti '+l.nama:'tengah '+l.nama;this.i=0;this.ts=this.und=this.gagal=0;this.siap=false;
    const x0=Math.min(k.p.x,J[0],l.pusat[0])-110,x1=Math.max(k.p.x,J[0],l.pusat[0])+110,z0=Math.min(k.p.z,J[1],l.pusat[1])-110,z1=Math.max(k.p.z,J[1],l.pusat[1])+110,S=Math.max(4,Math.max(x1-x0,z1-z0)/130),W=Math.ceil((x1-x0)/S),T=Math.ceil((z1-z0)/S),n=W*T;
    const jr=new Float32Array(n).fill(1e9);for(let j=0;j<T;j++)for(let i=0;i<W;i++){const x=x0+i*S,z=z0+j*S;if(tinggiDi(x,z)>-.75||!i||!j||i==W-1||j==T-1)jr[j*W+i]=0}
    for(const q of G.jetiKaki){const i=Math.round((q[0]-x0)/S),j=Math.round((q[1]-z0)/S);if(i>=0&&j>=0&&i<W&&j<T)jr[j*W+i]=0}
    // jarak ke tebing (dua laluan)
    for(let j=1;j<T-1;j++)for(let i=1;i<W-1;i++){const c=j*W+i;jr[c]=Math.min(jr[c],jr[c-1]+1,jr[c-W]+1,jr[c-W-1]+1.41,jr[c-W+1]+1.41)}for(let j=T-2;j>0;j--)for(let i=W-2;i>0;i--){const c=j*W+i;jr[c]=Math.min(jr[c],jr[c+1]+1,jr[c+W]+1,jr[c+W+1]+1.41,jr[c+W-1]+1.41)}
    const sel=(x,z)=>{const a=Math.round((x-x0)/S),b=Math.round((z-z0)/S);let m=-1,d=1e9;for(let j=b-4;j<=b+4;j++)for(let i=a-4;i<=a+4;i++)if(i>0&&j>0&&i<W-1&&j<T-1&&jr[j*W+i]>0){const q=(i-a)**2+(j-b)**2;if(q<d){d=q;m=j*W+i}}return m},A=sel(k.p.x,k.p.z);if(A<0)return;
    // Dijkstra berbaldi: elak tebing
    const g=new Float32Array(n).fill(1e9),pr=new Int32Array(n).fill(-1),B=[[A]];g[A]=0;for(let b=0;b<B.length;b++)for(let u=0;u<(B[b]?.length||0);u++){const c=B[b][u];if((g[c]*2|0)<b)continue;for(const[d,w]of[[1,1],[-1,1],[W,1],[-W,1],[W+1,1.41],[W-1,1.41],[1-W,1.41],[-W-1,1.41]]){const q=c+d;if(!(jr[q]>0))continue;const v=g[c]+w*(1+2.5/jr[q]);if(v<g[q]-1e-4){g[q]=v;pr[q]=c;const e=v*2|0;(B[e]||=[]).push(q)}}}
    let e=-1;if(jenis=='jeti')e=sel(...J);else{let m=-1e9;for(let c=0;c<n;c++)if(g[c]<1e9){const d=jrk(x0+(c%W)*S,z0+(c/W|0)*S,J[0],J[1]);if(d<22)continue;const v=Math.min(jr[c]*S,45)-d*.2;if(v>m){m=v;e=c}}}
    if(e<0||g[e]>=1e9)return;const o=[];for(let c=e;c>=0;c=pr[c])o.push([x0+(c%W)*S,z0+(c/W|0)*S,c]);o.reverse();
    // luruskan liku kecil selagi garis lurus selamat
    const nampak=(a,b)=>{const L=jrk(a[0],a[1],b[0],b[1]),m=Math.ceil(L/S*2);for(let i=1;i<m;i++){const x=a[0]+(b[0]-a[0])*i/m,z=a[1]+(b[1]-a[1])*i/m;if(jr[Math.round((z-z0)/S)*W+Math.round((x-x0)/S)]<1.9)return false}return true};
    const P=[o[0]];for(let i=0;i<o.length-1;){let j=o.length-1;while(j>i+1&&!nampak(o[i],o[j]))j--;P.push(o[j]);i=j}this.p=P;if(P.length>1)P.shift();this.kiraBaki()}
  kiraBaki(){const k=this.G.kend;let L=0,x=k.p.x,z=k.p.z;for(let i=this.i;i<this.p.length;i++){L+=jrk(x,z,this.p[i][0],this.p[i][1]);x=this.p[i][0];z=this.p[i][1]}return this.baki=L}
  kemas(dt){const k=this.G.kend,P=this.p,x=k.p.x,z=k.p.z,v=k.v;while(this.i<P.length-1&&jrk(x,z,P[this.i][0],P[this.i][1])<7)this.i++;const T=P[this.i],o={x:0,y:0,brek:false,lompat:false};this.kiraBaki();
    if(this.jenis=='jeti'&&(this.baki<9||jrk(x,z,...this.J)<11)){this.siap=true;this.tambat=true;return o}
    if(this.baki<5+Math.max(0,v)*1.2){o.brek=true;if(Math.abs(v)<.5)this.siap=true;return o}
    let e=Math.atan2(T[0]-x,T[1]-z)-k.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));o.x=klem(-e*1.9,-1,1);if(this.und>0){this.und-=dt;o.y=-1;o.x=-o.x;return o}
    let vt=Math.min(8,1.8+this.baki*.22);if(Math.abs(e)>.5)vt=Math.min(vt,2.4);if(this.i<P.length-1)vt=Math.min(vt,2.6+jrk(x,z,T[0],T[1])*.25);if(v<vt)o.y=klem((vt-v)*.6,.2,1);else if(v>vt+1.5)o.y=-.5;
    if(Math.abs(v)<.4){this.ts+=dt;if(this.ts>2.5){this.ts=0;this.und=2.2;if(++this.gagal>3){this.gagal=0;this.letak={x:T[0],z:T[1],yaw:k.yaw}}}}else this.ts=0;return o}
}
