// pandu.js — pandu sendiri: kenderaan darat mengikut jalan raya ke kampung atau penanda pilihan.
import {jalan,LOKASI,klem,jalanDi} from './dunia.js';
import {JENISK} from './kenderaan.js';
const jrk=(a,b,c,d)=>Math.hypot(a-c,b-d),pj=P=>{let L=0;for(let i=1;i<P.length;i++)L+=jrk(P[i].x,P[i].z,P[i-1].x,P[i-1].z);return L};
const titikDekat=(x,z)=>{let b=null,bd=1e9;jalan.forEach((r,ri)=>r.p.forEach((q,i)=>{const d=(q.x-x)**2+(q.z-z)**2;if(d<bd){bd=d;b=[ri,i]}}));return{r:b[0],i:b[1],d:Math.sqrt(bd)}};
// laluan terpendek di sepanjang jalan antara dua titik jalan
function cariLaluan(A,B){const rA=jalan[A.r],rB=jalan[B.r],pilihan=[];if(A.r==B.r)pilihan.push(A.i<=B.i?rA.p.slice(A.i,B.i+1):rA.p.slice(B.i,A.i+1).reverse());
  const mula={[rA.a]:rA.p.slice(0,A.i+1).reverse(),[rA.b]:rA.p.slice(A.i)},J={},P={},Q=new Set(Object.keys(LOKASI));for(const k of Q)J[k]=1e9;for(const k in mula){const l=pj(mula[k]);if(l<J[k]){J[k]=l;P[k]=mula[k]}}
  while(Q.size){let u=null;for(const k of Q)if(u===null||J[k]<J[u])u=k;Q.delete(u);if(J[u]>=1e9)break;for(const r of jalan){const v=r.a==u?r.b:r.b==u?r.a:null;if(!v||!Q.has(v))continue;const d=J[u]+pj(r.p);if(d<J[v]){J[v]=d;P[v]=P[u].concat(r.a==u?r.p:r.p.slice().reverse())}}}
  if(P[rB.a])pilihan.push(P[rB.a].concat(rB.p.slice(0,B.i+1)));if(P[rB.b])pilihan.push(P[rB.b].concat(rB.p.slice(B.i).reverse()));pilihan.sort((a,b)=>pj(a)-pj(b));return pilihan[0]||null}
export class PanduSendiri{
  constructor(G,tuju,nama){const k=G.kend;this.G=G;this.nama=nama;let B;if(typeof tuju=='string'){const l=LOKASI[tuju];B=titikDekat(...l.parkir[1])}else B=titikDekat(tuju[0],tuju[1]);const A=titikDekat(k.p.x,k.p.z);const L=cariLaluan(A,B)||[jalan[A.r].p[A.i]];
    this.p=L.filter((q,i)=>!i||jrk(q.x,q.z,L[i-1].x,L[i-1].z)>.5);const Lp=typeof tuju=='string'?null:null;this.S=[0];for(let i=1;i<this.p.length;i++)this.S.push(this.S[i-1]+jrk(this.p[i].x,this.p[i].z,this.p[i-1].x,this.p[i-1].z));this.i=0;this.ts=0;this.und=0;this.gagal=0;this.baki=this.S.at(-1)+A.d;k.hb=false;this.siap=false}
  // titik sasaran di lorong kiri (Malaysia memandu di kiri)
  pada(s){const S=this.S,P=this.p;let i=this.i;while(i<S.length-2&&S[i+1]<s)i++;const a=P[i],b=P[Math.min(P.length-1,i+1)],l=S[Math.min(S.length-1,i+1)]-S[i]||1,t=klem((s-S[i])/l),dx=(b.x-a.x)/l,dz=(b.z-a.z)/l;return[a.x+(b.x-a.x)*t+dz*1.45,a.z+(b.z-a.z)*t-dx*1.45,Math.atan2(dx,dz)]}
  kemas(dt){const k=this.G.kend,P=this.p,S=this.S,n=P.length,x=k.p.x,z=k.p.z;let b=this.i,bd=1e9;for(let i=Math.max(0,this.i-2);i<Math.min(n,this.i+14);i++){const d=(P[i].x-x)**2+(P[i].z-z)**2;if(d<bd){bd=d;b=i}}this.i=b;const jr=Math.sqrt(bd),kn=P[Math.min(n-1,b+1)],a=P[b],l=jrk(a.x,a.z,kn.x,kn.z)||1,s=S[b]+klem(((x-a.x)*(kn.x-a.x)+(z-a.z)*(kn.z-a.z))/l,-4,l);this.baki=Math.max(0,S[n-1]-s)+Math.max(0,jr-4);
    const v=k.v,jauh=jr>8,T=this.pada(Math.min(S[n-1],Math.max(0,s)+5+Math.abs(v)*.8));if(jauh&&b==0){T[0]=a.x;T[1]=a.z}
    let e=Math.atan2(T[0]-x,T[1]-z)-k.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));let bl=0,y0=null;for(let q=0;q<=48;q+=8){const y=this.pada(Math.min(S[n-1],s+q))[2];if(y0!==null)bl+=Math.abs(Math.atan2(Math.sin(y-y0),Math.cos(y-y0)));y0=y}
    const maks={motor:12.5,kereta:15.5,pacuan:14}[k.id]||12;let vt=klem(maks-bl*7.5,5.5,maks);if(jauh)vt=Math.min(vt,4.5);if(Math.abs(e)>.6)vt=Math.min(vt,3.2);vt=Math.min(vt,Math.sqrt(3.4*Math.max(0,this.baki-3))+.4);
    const o={x:klem(-e*2.1,-1,1),y:0,brek:false,lompat:false};if(this.baki<6&&b>=n-3){o.brek=true;if(Math.abs(v)<.4){this.siap=true;k.hb=true}return o}
    if(this.und>0){this.und-=dt;o.y=-1;o.x=-o.x;return o}
    if(v<vt-.25)o.y=klem((vt-v)*.55,.22,1);else if(v>vt+1.2)o.brek=true;
    if(Math.abs(v)<.55){this.ts+=dt;if(this.ts>2.2){this.ts=0;this.und=1.5;if(++this.gagal>=3){this.gagal=0;const j=Math.min(n-1,b+(b?2:0)),q=P[j],w=P[Math.min(n-1,j+1)];this.und=0;this.letak={x:q.x,z:q.z,yaw:Math.atan2(w.x-q.x,w.z-q.z)}}}}else if(v>2){this.ts=0;if(v>5)this.gagal=0}
    return o}
}
