// orang.js — orang kampung: pemancing di jeti, penjual gerai, orang di wakaf dan penduduk yang berjalan. Satu kumpulan kecil watak dipakai semula di tempat yang paling dekat.
import * as T from 'three';
import * as D from './dunia.js';
import {tinggiDi,lantaiDi,jalanDi,cincang,klem,LOKASI} from './dunia.js';
import {PANDANG,ombakDi} from './rupa.js';
import {HALANG,Himpun,silinder,kotak} from './binaan.js';
import {Watak,kulitMuka,buangMuncung} from './pemain.js';
import {SPESIES,aktifMasa} from './ikan.js';
import {UMPAN} from './pancing.js';
import {hargaKg} from './data.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),a=V(),b=V(),c=V(),d=V(),pusing=x=>Math.atan2(Math.sin(x),Math.cos(x));

// ---------- warna pakaian: pelorek mengenali kain, seluar dan kulit pada tekstur asal ----------
const KULIT='float sk=smoothstep(.32,.5,(kc.r-kc.b)/max(kc.r,.001))*smoothstep(.05,.12,kc.r);';
const WARNA={
  b1:'float tg=step(vMapUv.y,.165),sy=step(.31,vMapUv.x)*step(vMapUv.x,.69);float sl=(1.-sy)*step(.565,vMapUv.y);float bi=smoothstep(.0,.05,kc.b-kc.r*1.7)*(1.-sl)*(1.-tg*(1.-sy));vec3 k1=mix(kc*mix(vec3(1.),uB,sy*(1.-bi)),uA*clamp(kc.b*3.1,0.,1.35),bi);kc=mix(mix(k1,uC*clamp(dot(kc,vec3(.5))*13.,.12,1.6),sl),kc*uK,sk*tg);',
  b2:'float tg=step(vMapUv.y,.165),tp=step(.28,vMapUv.x)*step(vMapUv.x,.72);float sl=(1.-tp)*step(.60,vMapUv.y);float hj=max((1.-tp)*(1.-tg),smoothstep(-.002,.008,kc.g-kc.r)*tp)*(1.-sl);vec3 k1=mix(kc*uB,uA*clamp(kc.g*22.,.15,1.7),hj);kc=mix(mix(mix(k1,uC*clamp(dot(kc,vec3(.33))*22.,.15,1.7),sl),kc*uK,sk*tg),kc,tg*(1.-sk));',
  b3:'float tg=step(.70,vMapUv.y)*(1.-step(.29,vMapUv.x)*step(vMapUv.x,.71));kc=mix(uA*clamp(.30+dot(kc,vec3(.333))*24.,.3,1.55),kc*uK,sk*tg);',
  // kawasan muka (mata, kening, bibir) tidak pernah diwarnakan sebagai kain
  h3:'float mt=max(step(vMapUv.x,.2)*step(vMapUv.y,.41),step(vMapUv.x,.36)*step(vMapUv.y,.15));float mk=step(abs(vMapUv.x-.5),.17)*step(.44,vMapUv.y)*step(vMapUv.y,.80);float kn=(1.-smoothstep(.10,.26,(kc.r-kc.b)/max(kc.r,.001)))*(1.-mt)*(1.-mk);kc=mix(kc*mix(uK,vec3(1.),mt),uB*clamp(.30+dot(kc,vec3(.333))*22.,.3,1.5),kn);'};
function warnai(w,n){const u=w.warna={uA:{value:new T.Color()},uB:{value:new T.Color()},uC:{value:new T.Color()},uK:{value:new T.Color(1,1,1)}};w.isi.traverse(o=>{if(!o.isMesh||!o.material)return;const m0=o.material,k=m0.name=='body'?'b'+n:m0.name=='head'?(n==3?'h3':'h'):null;if(!k)return;const m=o.material=m0.clone();m.userData={};m.onBeforeCompile=()=>{};delete m.customProgramCacheKey;let f0=null,ky='';
    if(m.name=='head'){kulitMuka(m);if(m.userData.kulit){f0=m.onBeforeCompile;ky='kulitMuka'}}if(k=='h'){w.kepala=m;return}
    m.onBeforeCompile=(s,r)=>{f0?.(s,r);Object.assign(s.uniforms,u);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uA,uB,uC,uK;').replace('#include <map_fragment>',`#include <map_fragment>\n{vec3 kc=diffuseColor.rgb;${KULIT}${WARNA[k]}diffuseColor.rgb=kc;}`)};m.customProgramCacheKey=()=>'baju'+k+ky})}
const pakai=(w,A,B,C,K)=>{const u=w.warna;u.uA.value.set(A);u.uB.value.set(B);u.uC.value.set(C);u.uK.value.set(K);w.kepala?.color.set(K)};
// kopiah putih atau songkok hitam pada tulang kepala
function kopiah(w,warna,tg=.075){const h=w.tl.Head;if(!h)return;w.isi.traverse(o=>{if(o.isMesh&&o.material.name=='head')buangMuncung(o)});w.g.updateMatrixWorld(true);const g=new T.LatheGeometry([[0,tg+.010],[.060,tg+.008],[.086,tg-.002],[.091,tg-.012],[.0975,0],[.0995,-.022]].map(p=>new T.Vector2(...p)),26);g.scale(1.0,1,1.22);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:warna,roughness:.92,side:2})),q=h.getWorldQuaternion(new T.Quaternion()).invert(),s=h.getWorldScale(a).x;m.scale.setScalar(1/s);m.quaternion.copy(q);m.position.copy(c.set(0,.143,.012).applyQuaternion(q).multiplyScalar(1/s));m.castShadow=true;h.add(m);w.kop=m}

// ---------- laluan berjalan: grid setempat dan carian A* ----------
class Laluan{
  constructor(G,W,ke,U0,U1,V0,V1,lap){Object.assign(this,{W,ke,U0,V0,nx:U1-U0+1,nz:V1-V0+1});const n=this.nx*this.nz,B=this.B=new Uint8Array(n),Y=new Float32Array(n),pus=W((U0+U1)/2,(V0+V1)/2),R=Math.hypot(U1-U0,V1-V0)/2+6;
    const H=HALANG.filter(o=>Math.hypot(o.x-pus[0],o.z-pus[1])<R+Math.max(o.hw,o.hl)),P=[];if(!lap){for(let i=Math.floor((pus[0]-R)/128);i<=(pus[0]+R)/128;i++)for(let j=Math.floor((pus[1]-R)/128);j<=(pus[1]+R)/128;j++){const s=G.rimba.ambilSel(i,j);for(let k=0;k<s.length;k+=6)P.push(s[k],s[k+2],(s[k+4]==0?.95:.45)*s[k+3]+.4)}for(const q of G.rimba.tiang||[])P.push(q[0],q[1],.45);for(const t of G.TB.senarai.filter(t=>t.o.benih>=100&&t.o.benih<230)){const o=t.o,sj=o.jarak;for(let i=Math.floor((pus[0]-R)/sj);i<=(pus[0]+R)/sj;i++)for(let j=Math.floor((pus[1]-R)/sj);j<=(pus[1]+R)/sj;j++){const x=(i+cincang(i,j,o.benih))*sj,z=(j+cincang(i,j,o.benih+1))*sj;if(!D.diTapak(x,z)&&o.syarat(x,z,q=>cincang(i,j,o.benih+2+q)))P.push(x,z,1)}}}
    for(let j=0;j<this.nz;j++)for(let i=0;i<this.nx;i++){const[x,z]=W(U0+i,V0+j),k=j*this.nx+i;const y=Y[k]=tinggiDi(x,z);if(y<(lap?-9:.75)){B[k]=1;continue}if(!lap&&jalanDi(x,z)?.d<5.2)B[k]=1}
    const tutup=(x,z,r,uji)=>{const[u,v]=ke(x,z);for(let j=Math.max(0,Math.ceil(v-r-V0));j<=Math.min(this.nz-1,v+r-V0);j++)for(let i=Math.max(0,Math.ceil(u-r-U0));i<=Math.min(this.nx-1,u+r-U0);i++){const k=j*this.nx+i;if(!B[k]&&uji(...W(U0+i,V0+j)))B[k]=1}};
    for(const o of H)tutup(o.x,o.z,Math.hypot(o.hw,o.hl)+.7,(x,z)=>{const dx=x-o.x,dz=z-o.z;return Math.abs(dx*o.c-dz*o.s)<o.hw+.55&&Math.abs(dx*o.s+dz*o.c)<o.hl+.55});for(let i=0;i<P.length;i+=3)tutup(P[i],P[i+1],P[i+2],(x,z)=>Math.hypot(x-P[i],z-P[i+1])<P[i+2]);
    if(!lap)for(let j=1;j<this.nz-1;j++)for(let i=1;i<this.nx-1;i++){const k=j*this.nx+i;if(Math.max(Math.abs(Y[k]-Y[k+1]),Math.abs(Y[k]-Y[k-1]),Math.abs(Y[k]-Y[k+this.nx]),Math.abs(Y[k]-Y[k-this.nx]))>.55)B[k]=1}
    this.hias()}
  // kawasan bersambung terbesar sahaja supaya setiap destinasi boleh sampai
  hias(){const n=this.B.length,L=this.L=new Int32Array(n).fill(-1);let bs=-1,bb=0;const nx=this.nx;for(let s=0;s<n;s++){if(this.B[s]||L[s]>=0)continue;const q=[s];L[s]=s;let c=0;while(q.length){const k=q.pop();c++;const i=k%nx;for(const m of[i>0?k-1:-1,i<nx-1?k+1:-1,k-nx,k+nx])if(m>=0&&m<n&&!this.B[m]&&L[m]<0){L[m]=s;q.push(m)}}if(c>bb){bb=c;bs=s}}this.utama=bs;this.luas=bb}
  sel(u,v,had=7){const i0=Math.round(u-this.U0),j0=Math.round(v-this.V0);let t=-1,td=1e9;for(let j=-had;j<=had;j++)for(let i=-had;i<=had;i++){const x=i0+i,z=j0+j;if(x<0||z<0||x>=this.nx||z>=this.nz)continue;const k=z*this.nx+x;if(this.L[k]!=this.utama)continue;const e=Math.hypot(x+this.U0-u,z+this.V0-v);if(e<td){td=e;t=k}}return t}
  tk(k){return[k%this.nx+this.U0,Math.floor(k/this.nx)+this.V0]}
  jelas(k,m){const x0=k%this.nx,z0=Math.floor(k/this.nx),x1=m%this.nx,z1=Math.floor(m/this.nx),n=Math.ceil(Math.hypot(x1-x0,z1-z0)*3);for(let i=0;i<=n;i++){const f=i/n,x=x0+(x1-x0)*f,z=z0+(z1-z0)*f;for(const e of[-.3,.3]){if(this.B[Math.round(z+e)*this.nx+Math.round(x+e)]||this.B[Math.round(z-e)*this.nx+Math.round(x+e)])return false}}return true}
  cari(s,g){if(s<0||g<0)return null;const nx=this.nx,B=this.B,G_=new Map([[s,0]]),F=new Map(),gx=g%nx,gz=Math.floor(g/nx),Q=[[0,s]],siap=new Set();let had=9000;while(Q.length&&had--){/* timbunan binari */const t=Q[0],e=Q.pop();if(Q.length){Q[0]=e;let i=0;for(;;){let m=i,l=2*i+1;if(l<Q.length&&Q[l][0]<Q[m][0])m=l;if(l+1<Q.length&&Q[l+1][0]<Q[m][0])m=l+1;if(m==i)break;[Q[i],Q[m]]=[Q[m],Q[i]];i=m}}const k=t[1];if(k==g)break;if(siap.has(k))continue;siap.add(k);const i=k%nx,j=Math.floor(k/nx);
      for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const x=i+dx,z=j+dz;if(x<0||z<0||x>=nx||z>=this.nz)continue;const m=z*nx+x;if(B[m]||dx&&dz&&(B[j*nx+x]||B[z*nx+i]))continue;const c=G_.get(k)+Math.hypot(dx,dz);if(c<(G_.get(m)??1e9)){G_.set(m,c);F.set(m,k);Q.push([c+Math.hypot(x-gx,z-gz),m]);let q=Q.length-1;while(q>0){const p=(q-1)>>1;if(Q[p][0]<=Q[q][0])break;[Q[p],Q[q]]=[Q[q],Q[p]];q=p}}}}
    if(s!=g&&!F.has(g))return null;const J=[g];while(J[0]!=s)J.unshift(F.get(J[0]));const o=[J[0]];let i=0;while(i<J.length-1){let m=J.length-1;while(m>i+1&&!this.jelas(J[i],J[m]))m--;o.push(J[m]);i=m}return o.map(k=>this.W(...this.tk(k)))}
}

// ---------- orang ----------
const LELAKI=['Pak Mat','Abang Din','Pak Long','Abang Faiz','Pak Hassan','Tok Man','Abang Zul','Pak Su','Abang Nizam','Pak Ali','Abang Roslan','Pak Teh'],WANITA=['Kak Yah','Mak Cik Ros','Kak Siti','Kak Ina','Mak Cik Zah','Kak Nor','Kak Liza','Mak Su'];
const BAJU=[0x1f4e8c,0xa8322c,0x2c7a4b,0xc98a1e,0x5b3a78,0x24757d,0x8a3f63,0x3d4650],ROMPI=[0xffffff,0xb9c7a0,0xc7b8a6,0x9fb4c4,0xd8c08c],SELUAR=[0x2a3550,0x4a3b2c,0x33363a,0x5b5a45,0x24313a],TUDUNG=[0xe8c9c0,0x8c2f4f,0xd9d3c5,0x2f5f8a,0x3f7f6a,0xc9964a,0x7a5aa0],JUBAH=[0x7a2f4a,0x2c5a7a,0x3a6b4c,0x9a5f2c,0x55407c,0x9c6a70,0x2f6f74],KLT=[0xdccdba,0xc9b7a3,0xbda893,0xe8dccb];
const TUGAS=[{t:'jeti',m:2,topi:1},{t:'wakaf',m:1,kop:0xf1efe8},{t:'gerai',m:3},{t:'jalan',m:3},{t:'jalan',m:1,kop:0x17171a},{t:'jalan',m:2},{t:'tebing',m:1,topi:1}];
const BUKA={jeti:[5.4,24.4],wakaf:[8,22.8],gerai:[7,23],jalan:[6.6,22.2],tebing:[6,19.4]};
export const buka=(t,jam)=>{const[b0,b1]=BUKA[t];return jam>=b0&&jam<b1||jam+24<b1};
const pilih=(A,...k)=>A[Math.floor(cincang(...k)*A.length)%A.length];

export class Orang{
  constructor(G){this.G=G;this.id=null;this.o=[];this.grid=new Map();const n=G.R.q.ringan?5:TUGAS.length;for(let i=0;i<n;i++){const q=TUGAS[i],glb=G.glbDari(q.m)||G.glb2,m=glb.nama,w=new Watak(glb,G.R.ad,!!q.topi&&m!=3);warnai(w,m);if(q.kop&&m!=3)kopiah(w,q.kop,q.kop<0x800000?.092:.066);w.g.visible=false;if(q.t=='jalan')w.g.traverse(o=>{if(o.isMesh)o.layers.set(1)});this.o.push({i,t:q.t,m,w,x:0,y:0,z:0,yaw:0,ada:false,sb:0,diam:0,ucap:0})}
    for(const o of this.o)if(o.t=='jeti'||o.t=='tebing')this.joran(o);
    // payung untuk hari hujan
    const E=new Himpun(),kr=new T.MeshStandardMaterial({color:0x1d2a44,roughness:.8,side:2}),bs=new T.MeshStandardMaterial({color:0x777b80,metalness:.7,roughness:.4});for(let k=0;k<8;k++){const a0=k*Math.PI/4,a1=a0+Math.PI/4,P=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...P(a0,0,.86),...P(a0,.32,.80),...P(a1,.32,.80),...P(a0,.56,.62),...P(a1,.56,.62)],3));g.setAttribute('uv',new T.Float32BufferAttribute(Array(10).fill(0),2));g.setIndex([0,2,1,1,2,4,1,4,3]);const n=g.toNonIndexed();n.computeVertexNormals();E.t(kr,n)}E.t(bs,silinder(.007,.007,.92,0,.42,0,0,0,6));const py=E.siap();
    for(const o of this.o)if(o.t=='jalan'){o.py=py.clone();o.py.visible=false;o.py.traverse(q=>q.layers.set(1));G.R.ad.add(o.py)}}
  joran(o){const G=this.G,g=o.jr=new T.Group(),E=new Himpun(),S=(c,r=.5,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});const jr=new T.CylinderGeometry(.0025,.0095,2.3,7,1);jr.translate(0,1.15,0);E.t(S(o.t=='jeti'?0x7a2420:0x1f3f5a,.35),jr);E.t(S(0x1c1a18,.95),silinder(.014,.014,.42,0,.02,0,0,0,8));E.t(S(0x2a2d31,.35,.6),silinder(.028,.028,.045,0,.12,.06,0,Math.PI/2,12),kotak(.012,.05,.02,0,.12,.03));g.add(E.siap());g.visible=false;G.R.ad.add(g);
    const L=new T.BufferGeometry();L.setAttribute('position',new T.BufferAttribute(new Float32Array(12*3),3));o.tl=new T.Line(L,new T.LineBasicMaterial({color:0xe6ebe4,transparent:true,opacity:.55}));o.tl.frustumCulled=false;o.tl.visible=false;G.R.ad2.add(o.tl);
    const F=new Himpun(),a1=new T.SphereGeometry(.03,10,6,0,6.3,0,Math.PI/2),a2=new T.SphereGeometry(.03,10,6,0,6.3,Math.PI/2,Math.PI/2);F.t(S(0xe0301e,.35),a1);F.t(S(0xf4f4f0,.35),a2,silinder(.003,.003,.12,0,.05,0,0,0,5));o.pl=F.siap(false);o.pl.visible=false;o.pl.traverse(m=>m.layers.set(1));G.R.ad.add(o.pl);
    // baldi dan kotak pancing di sebelah
    const K=new Himpun();K.t(S(0x2b6cb0,.55),silinder(.15,.115,.27,0,.135,0,0,0,18));K.t(S(0x9fb8bd,.1),silinder(.138,.138,.005,0,.235,0,0,0,18));K.t(S(0xd8dadb,.4,.6),(()=>{const t=new T.TorusGeometry(.15,.004,5,18,Math.PI);t.rotateX(-.9);t.translate(0,.26,0);return t})());K.t(S(0x9c2f28,.5),kotak(.36,.17,.2,.02,.085,.36));K.t(S(0x2b2b2b,.6),kotak(.37,.02,.21,.02,.175,.36),kotak(.12,.03,.02,.02,.2,.36));o.bl=K.siap();o.bl.visible=false;o.bl.traverse(m=>m.layers.set(1));G.R.ad.add(o.bl);o.f={x:0,z:0,s:'tunggu',t:6,kt:0,dx:0,dz:0}}
  // tempat paling dekat: kampung atau lapangan terbang
  tempat(){const p=this.G.pl.p,q=D.lapDekat(p.x,p.z);if(q.d<130)return{id:q.l.id,d:Math.max(0,q.d-50),lap:q.l};const k=D.lokasiDekat(p.x,p.z);return{id:k.id,d:k.d,l:LOKASI[k.id]}}
  laluan(s){let g=this.grid.get(s.id);if(!g){if(this.grid.size>3)this.grid.clear();if(s.lap)g=new Laluan(this.G,s.lap.W,s.lap.ke,142,172,-26,26,true);else{const l=s.l,cs=Math.cos(l.th),sn=Math.sin(l.th),ke=(x,z)=>{const dx=x-l.tebing[0],dz=z-l.tebing[1];return[dx*cs-dz*sn,dx*sn+dz*cs]};g=new Laluan(this.G,l.W,ke,-48,48,-64,-1,false)}g.poi=this.poi(s,g);this.grid.set(s.id,g)}return g}
  poi(s,g){const o=[],t=(n,u,v,hu,hv)=>{const k=g.sel(u,v);if(k<0)return;const q=g.tk(k);if(Math.hypot(q[0]-u,q[1]-v)>6)return;const p=g.W(...q),h=hu==null?null:g.W(hu,hv);o.push({n,k,p,h})};
    if(s.lap){for(const v of[-6,0,6])t('kaunter',143.6,v,141,v);t('duduk',150,-14);t('duduk',150,14);t('pintu',157,-4);t('pintu',157,5);t('luar',162,10);t('luar',162,-10);return o}
    const A=s.l.tapak,T_=(n,k,du,dv,hv=0)=>{const q=A[k];if(q)t(n,q[0]+du,q[1]+dv,q[0]+du*.5,q[1]+hv)};T_('kedai','kedai',-1.6,5.2);T_('kedai','kedai',2.4,5.6);T_('runcit','runcit',2.2,5.4);T_('runcit','runcit',-1.8,5.2);T_('pasar','pasar',-1.4,2.5);T_('pasar','pasar',1.6,2.9);T_('gerai','gerai',1.2,1.9);T_('gerai','gerai',-1.1,2.2);T_('wakaf','wakaf',-.6,3.3);T_('minyak','minyak',-1.6,1.9);T_('rumah','rumah1',3.4,7);T_('rumah','rumah2',-3.4,7);T_('rumah','rumah3',5.4,6);T_('parkir','parkir',4.4,4.4);t('jeti',1.5,-5,.8,9);t('jeti',-1.8,-3.5,3,9);return o}
  // pindahkan kumpulan ke tempat baharu
  susun(s){this.id=s.id;const h=this.G.alam.hari,ks=[...s.id].reduce((q,c)=>q*31+c.charCodeAt(0)|0,7),guna=new Set();this.s=s;for(const o of this.o){const r=k=>cincang(ks,o.i*17+3,k);let N=o.m==3?WANITA:LELAKI,q=Math.floor(r(1)*N.length);while(guna.has(N[q%N.length]))q++;o.nama=N[q%N.length];guna.add(o.nama);
      const K=pilih(KLT,ks,o.i,5);if(o.m==3)pakai(o.w,pilih(JUBAH,ks,o.i,6),TUDUNG[(Math.floor(r(7)*7)+o.i)%7],0,K);else pakai(o.w,BAJU[o.m==1?1+(Math.floor(r(6)*7)+o.i*3)%7:(Math.floor(r(6)*8)+o.i*3)%8],pilih(ROMPI,ks,o.i,7),pilih(SELUAR,ks,o.i,8),K);
      o.w.g.rotation.set(0,0,0);o.w.isi.position.set(0,0,0);o.ada=false;o.sah=this.letak(o,s);o.ls=null;o.bil=0;o.mula=true}this.baru=true}
  letak(o,s){const l=s.l;if(o.t=='jalan')return true;if(!l)return false;const W=l.W;o.duduk=false;
    if(o.t=='gerai'){if(!l.penjualG)return false;[o.x,o.z]=l.penjualG.p;o.y=Math.max(l.penjualG.y,tinggiDi(o.x,o.z));o.yaw0=o.yaw=l.th;return true}
    if(o.t=='wakaf'){const w=l.tapak.wakaf;if(!w)return false;[o.x,o.z]=W(w[0]-1.02,w[1]+1.72);o.lt=lantaiDi(...W(w[0],w[1]));o.y=o.lt-.5;o.yh=o.lt+.02;o.yaw0=o.yaw=l.th;o.duduk=true;return true}
    if(o.t=='jeti'){/* duduk di tepi jeti, kaki berjuntai, di sebelah yang airnya cukup dalam */let t=null,ts=-1e9;for(const sx of[1,-1])for(const v of[8.6,10.2,7]){const h=tinggiDi(...W(sx*6,v+.6));const n=-h-(sx<0?.25:0)-Math.abs(v-8.6)*.12;if(n>ts){ts=n;t=[sx,v]}}if(ts<.25)return false;const[sx,v]=t;[o.x,o.z]=W(sx*.98,v);o.lt=1.12;o.y=o.lt-.5;o.yh=o.lt+.03;o.yaw0=o.yaw=l.th+sx*Math.PI/2;o.duduk=true;o.sx=sx;o.v=v;const e=o.bl;e.position.set(...(q=>[q[0],1.12,q[1]])(W(sx*.92,v+.62)));e.rotation.y=l.th;this.lontar0(o,5.2+cincang(o.i,o.v*9,2)*2);return true}
    if(o.t=='tebing'){/* berdiri di gigi air, jauh sedikit dari jeti */for(const u of[-12,13,-16,17,-9,10,-21,22])for(let v=-6;v<12;v+=.4){const[x,z]=W(u,v),h=tinggiDi(x,z);if(h>.55)continue;if(h<.12)break;const f=W(u,v+7);if(tinggiDi(...f)>-.45||this.G.rimba.ambilSel&&this.halangPokok(x,z,1.6)||this.halangPokok(...W(u,v+3),1.3)||D.diTapak(x,z,1))break;o.x=x;o.z=z;o.y=h;o.yaw0=o.yaw=l.th;const e=o.bl;e.position.set(...(q=>[q[0],tinggiDi(...q)-.01,q[1]])(W(u+.75,v-.5)));e.rotation.y=l.th;this.lontar0(o,7.5);return true}return false}
    return false}
  halangPokok(x,z,m){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(i&&Math.floor((x+i*8)/128)==Math.floor(x/128)||j&&Math.floor((z+j*8)/128)==Math.floor(z/128))continue;const s=this.G.rimba.ambilSel(Math.floor((x+i*8)/128),Math.floor((z+j*8)/128));for(let k=0;k<s.length;k+=6)if(Math.hypot(s[k]-x,s[k+2]-z)<m+.4)return true}return false}
  lontar0(o,r){const f=o.f,k=(cincang(o.i,this.G.alam.hari,3)-.5)*.5;f.r=r;f.k=k;f.x=o.x+Math.sin(o.yaw0+k)*r;f.z=o.z+Math.cos(o.yaw0+k)*r;f.s='tunggu';f.t=8+Math.random()*25;f.a=.95}

  // ---------- setiap bingkai
  kemas(dt){const G=this.G,s=this.tempat(),R=G.R.q.ringan?62:120,sembunyi=!!G.babak||s.d>R+30;if(sembunyi){for(const o of this.o)this.papar(o,false);if(G.babak)this.id=null;return}
    if(this.id!=s.id)this.susun(s);const P=G.pl.p,kam=G.R.kam.position,jam=G.alam.jam,hj=G.alam.c.hujan>.12;let nj=0;
    for(const o of this.o){if(!o.sah)continue;let mahu=buka(o.t,jam);if(o.t=='jalan'){/* malam: seorang sahaja yang masih berjalan */if((jam>20||jam<7)&&nj>0)mahu=false;if(mahu)nj++}
      const luar=PANDANG.luar(o.x,o.z,1.6),dk=Math.hypot(o.x-kam.x,o.z-kam.z);
      // muncul dan pergi hanya di luar pandangan supaya tiada orang hilang di depan mata
      if(mahu!=o.ada&&(this.baru||luar||dk>45||!o.ada&&o.mula)){o.ada=mahu;if(mahu&&o.t=='jalan'&&!this.mulaJalan(o,s)){o.ada=false}}o.mula=false;
      if(!o.ada){this.papar(o,false);continue}
      if(o.t=='jalan')this.jalan(o,dt,s,P,hj);const n=dk<R&&!luar;this.papar(o,n);if(!n&&dk>25&&o.t!='jalan')continue;
      // hala muka: ke pemain apabila dekat
      const dp=Math.hypot(P.x-o.x,P.z-o.z);o.sb=Math.max(0,o.sb-dt);if(!o.duduk&&o.t!='jalan'){const t=(dp<5.5&&o.t=='gerai'||o.sb>0)?Math.atan2(P.x-o.x,P.z-o.z):o.yaw0;o.yaw+=pusing(t-o.yaw)*Math.min(1,dt*2.6)}
      const w=o.w,g=w.g;if(o.t!='jalan')w.main(o.duduk?'duduk':o.t=='gerai'&&dp<12?'tengok':'diri',.4);
      // jauh: animasi pada separuh kadar
      o.dt=(o.dt||0)+dt;o.sk=(o.sk||0)+1;if(!n)continue;if(dk>22&&o.sk%2)continue;const dT=Math.min(.1,o.dt);o.dt=0;g.position.set(o.x,o.y,o.z);g.rotation.set(0,o.yaw,0);if(o.duduk)w.isi.position.set(0,0,0);if(dk<60)w.kira(dT);if(o.duduk)this.duduk(o,dk);
      if(dk<30){this.pandang(o,P,dp,dT);if(o.py?.visible)this.payung(o);if(o.jr)this.pegang(o)}else if(o.jr)this.pegang(o,true);if(o.py)o.py.visible=n&&hj&&o.t=='jalan';if(o.t=='jalan'&&!(o.py?.visible)&&dk<30)this.lambai(o,dT)}
    for(const o of this.o)if(o.jr&&o.ada&&o.jr.visible)this.pancing(o,dt);this.baru=false;this.tolak(P)}
  papar(o,n){if(o.w.g.visible!=n)o.w.g.visible=n;if(o.jr){o.jr.visible=o.tl.visible=o.bl.visible=n;if(!n)o.pl.visible=false}if(o.py&&!n)o.py.visible=false}
  duduk(o,dk){const w=o.w,g=w.g,S=w.isi.position,cy=Math.cos(o.yaw),sy=Math.sin(o.yaw);g.updateMatrixWorld(true);(w.tl.Pelvis||w.tl.L_Thigh).getWorldPosition(a);const dx=o.x-a.x,dz=o.z-a.z;S.set(dx*cy-dz*sy,o.yh+.10-a.y,dx*sy+dz*cy);g.updateMatrixWorld(true);if(dk>30)return;
    if(!o.jr)for(const[s,m]of[['L',1],['R',-1]]){const K=w.tl[s+'_Calf'];if(!K)continue;K.getWorldPosition(b);b.x+=-sy*.13-cy*m*.015;b.z+=-cy*.13+sy*m*.015;b.y+=.085;w.ik(s,b,c.set(cy*m*.8-sy*.5,-.25,-sy*m*.8-cy*.5));w.tala(s,d.set(sy,-.25,cy),c.set(0,-1,0))}}
  // menoleh ke arah pemain
  pandang(o,P,dp,dt){let t=0;if(dp<6.5&&!this.G.kend){t=pusing(Math.atan2(P.x-o.x,P.z-o.z)-o.yaw);t=Math.abs(t)>2.3?0:klem(t,-1.15,1.15)}o.tl_=(o.tl_||0)+(t-(o.tl_||0))*Math.min(1,dt*4);if(Math.abs(o.tl_)>.02)o.w.dongak(a.set(0,1,0),o.tl_)}
  lambai(o,dt){if(!(o.lb>0))return;o.lb-=dt;const w=o.w,f=klem(Math.min(o.lb,1.9-o.lb)*3.5),A=w.tl.R_UpperArm;if(!A||f<=0)return;w.g.updateMatrixWorld(true);A.getWorldPosition(b);const cy=Math.cos(o.yaw),sy=Math.sin(o.yaw),g=Math.sin(o.lb*11)*.07;b.x+=-cy*(.24+g)+sy*.2;b.z+=sy*(.24+g)+cy*.2;b.y+=.26;w.ik('R',b,c.set(-cy*.8,-1,sy*.8),f);if(f>.9)w.tala('R',d.set(-cy*g*3,1,sy*g*3),c.set(sy,0,cy))}
  payung(o){const w=o.w,cy=Math.cos(o.yaw),sy=Math.sin(o.yaw);w.g.updateMatrixWorld(true);w.tl.R_UpperArm.getWorldPosition(b);b.x+=sy*.27+cy*.05;b.z+=cy*.27-sy*.05;b.y-=.14;w.ik('R',b,c.set(-cy*.6,-1,sy*.6));w.tala('R',d.set(cy,.1,-sy),c.set(sy*-1,0,-cy));w.genggam('R',.9);o.py.position.set(b.x+sy*.05,b.y,b.z+cy*.05);o.py.rotation.set(-.08,o.yaw,0,'YXZ')}

  // ---------- memancing
  pegang(o,jauh){const w=o.w,f=o.f,j=o.jr,yw=o.yaw+(f.k||0)*.8,sy=Math.sin(yw),cy=Math.cos(yw);const y=o.duduk?o.yh+.36:o.y+1.02,r=o.duduk?.30:.25;j.position.set(o.x+sy*r-cy*.10,y,o.z+cy*r+sy*.10);j.rotation.set(f.a,yw,0,'YXZ');j.updateMatrixWorld(true);if(jauh)return;w.g.updateMatrixWorld(true);/* tapak tangan di sisi joran, jari melilit dari bawah */const A=V(0,1,0).transformDirection(j.matrixWorld),J=V(sy*A.y,-Math.hypot(A.x,A.z),cy*A.y).normalize();for(const[s,m,h]of[['R',1,-.04],['L',-1,.21]]){const T_=V(cy*m,0,-sy*m),t=V(0,h,0).applyMatrix4(j.matrixWorld).addScaledVector(J,-.072).addScaledVector(T_,-.022);w.ik(s,t,c.set(-cy*m*.45,-1,sy*m*.45));w.tala(s,J,T_);w.genggam(s,1.05)}}
  pancing(o,dt){const G=this.G,f=o.f,p=o.pl,y0=ombakDi(f.x,f.z);f.t-=dt;let py=y0+.006+Math.sin(performance.now()*.0016+o.i)*.006,tg=.95,ada=true;
    if(f.s=='tunggu'){if(f.t<0){f.s='sambar';f.t=1.3;f.c=0}}
    else if(f.s=='sambar'){py-=.10*Math.abs(Math.sin(f.t*7));tg=.95;if((f.c-=dt)<0){f.c=.4;G.riak(f.x,f.z,.35)}if(f.t<0){f.s='gulung';f.t=3.4;G.percik(f.x,f.z,.3)}}
    else if(f.s=='gulung'){tg=.45+Math.sin(f.t*5)*.05;const k=Math.max(1.6,f.r*klem(f.t/3.4)),q=o.yaw0+f.k;f.x=o.x+Math.sin(q)*k;f.z=o.z+Math.cos(q)*k;if((f.c-=dt)<0){f.c=.45;G.riak(f.x,f.z,.3)}if(f.t<0){f.s='umpan';f.t=3.2}}
    else if(f.s=='umpan'){ada=false;tg=.25;if(f.t<.8)tg=-.25;if(f.t<0){f.s='terbang';f.t=1;f.k=(Math.random()-.5)*.6}}
    else if(f.s=='terbang'){const k=1-klem(f.t),q=o.yaw0+f.k,R=f.r*k;tg=1.15;f.x=o.x+Math.sin(q)*Math.max(1.2,R);f.z=o.z+Math.cos(q)*Math.max(1.2,R);py=y0+1.4*(1-k)+2.6*k*(1-k);if(f.t<0){f.s='tunggu';f.t=22+Math.random()*38;G.percik(f.x,f.z,.22)}}
    f.a+=(tg-f.a)*Math.min(1,dt*(f.s=='terbang'?12:4));p.visible=ada&&o.w.g.visible;p.position.set(f.x,py,f.z);const h=b.set(0,2.3,0).applyMatrix4(o.jr.matrixWorld),A=o.tl.geometry.attributes.position,k=ada?p.position:c.copy(h).setY(h.y-.9),tk=f.s=='gulung'?.02:.32;for(let i=0;i<12;i++){const u=i/11;A.setXYZ(i,h.x+(k.x-h.x)*u,h.y+(k.y-h.y)*u-Math.sin(u*Math.PI)*tk*(ada?1:0),h.z+(k.z-h.z)*u)}A.needsUpdate=true}

  // ---------- berjalan
  mulaJalan(o,s){const g=this.laluan(s),P=g.poi;if(P.length<2||g.luas<60)return false;let q=null;for(let i=0;i<9&&!q;i++){const e=P[Math.floor(Math.random()*P.length)];if(this.o.some(r=>r!=o&&r.ada&&r.t=='jalan'&&Math.hypot(r.x-e.p[0],r.z-e.p[1])<4))continue;if(!this.baru&&!PANDANG.luar(e.p[0],e.p[1],2)&&Math.hypot(e.p[0]-this.G.R.kam.position.x,e.p[1]-this.G.R.kam.position.z)<45)continue;q=e}if(!q)return false;[o.x,o.z]=q.p;o.y=this.lantai(o,s);o.kini=q;o.yaw=q.h?Math.atan2(q.h[0]-o.x,q.h[1]-o.z):Math.random()*6.3;o.rt=null;o.diam=1+Math.random()*(this.baru?5:12);o.laju=0;o.lm=.98+cincang(o.i,3,9)*.3;return true}
  lantai(o,s){const y=lantaiDi(o.x,o.z,(o.y||1e9)+.6);return s.lap?Math.max(y,s.lap.penjual?s.lap.penjual.y-.02:y):y}
  tuju(o,s){const g=this.laluan(s),P=g.poi;for(let i=0;i<6;i++){const q=P[Math.floor(Math.random()*P.length)];if(q==o.kini||q.n==o.kini?.n||this.o.some(r=>r!=o&&r.kini==q))continue;const r=g.cari(g.sel(...g.ke(o.x,o.z)),q.k);if(!r)continue;r.shift();if(!r.length)continue;o.rt=r;o.kini=q;return true}o.diam=4;return false}
  jalan(o,dt,s,P,hj){const w=o.w,G=this.G,dp=Math.hypot(P.x-o.x,P.z-o.z);let mahu=0,hala=null;
    if(o.sb>0||dp<1.5&&!G.kend&&(o.tg=(o.tg||0)+dt)<7){hala=Math.atan2(P.x-o.x,P.z-o.z)}
    else{if(dp>3)o.tg=0;const k=G.kend;let bahaya=false;if(k&&Math.abs(k.v)>1.2){const dx=o.x-k.p.x,dz=o.z-k.p.z;bahaya=Math.hypot(dx,dz)<9}
      if(bahaya)hala=Math.atan2(k.p.x-o.x,k.p.z-o.z);else if(o.rt){let q=o.rt[0],e=Math.hypot(q[0]-o.x,q[1]-o.z);if(e<(o.rt.length>1?.7:.25)){o.rt.shift();if(!o.rt.length){o.rt=null;o.diam=5+Math.random()*16}}else{hala=Math.atan2(q[0]-o.x,q[1]-o.z);mahu=o.lm*(hj?1.25:1);/* beri laluan kepada orang lain */for(const r of this.o)if(r!=o&&r.ada&&r.t=='jalan'){const u=Math.hypot(r.x-o.x,r.z-o.z);if(u<1.5&&Math.abs(pusing(Math.atan2(r.x-o.x,r.z-o.z)-hala))<1)hala-=.7*(1.5-u)/1.5+.25}}}
      else{o.diam-=dt;if(o.kini?.h)hala=Math.atan2(o.kini.h[0]-o.x,o.kini.h[1]-o.z);if(o.diam<0)this.tuju(o,s)}}
    if(hala!=null){const e=pusing(hala-o.yaw),mx=dt*(mahu?2.7:2.2);o.yaw+=klem(e,-mx,mx);mahu*=klem(1.25-Math.abs(e)*.9,.12,1)}
    o.laju+=(mahu-o.laju)*Math.min(1,dt*4.5);if(o.laju>.02){o.x+=Math.sin(o.yaw)*o.laju*dt;o.z+=Math.cos(o.yaw)*o.laju*dt}/* mengelak kenderaan, termasuk yang sedang dipandu */for(const k of G.kends){if(k.bot)continue;const dx=o.x-k.p.x,dz=o.z-k.p.z,L=Math.hypot(dx,dz),r=k.id=='motor'?.9:1.9;if(L<r&&L>.01){const e=Math.min(r-L,dt*7);o.x+=dx/L*e;o.z+=dz/L*e}}
    const y=this.lantai(o,s);o.y+=klem((y-o.y)*Math.min(1,dt*10),-dt*1.6,dt*1.6);if(o.laju>.12)w.main('jalan',.3,Math.max(.45,o.laju/1.42));else w.main(o.sb>0||dp<8?'tengok':'diri',.4)}
  // pemain tidak menembusi badan orang
  tolak(P){const G=this.G;if(G.kend||G.pl.rehat||G.pl.renang)return;for(const o of this.o){if(!o.ada||!o.w.g.visible)continue;const dx=P.x-o.x,dz=P.z-o.z,L=Math.hypot(dx,dz),r=o.duduk?.42:.48;if(L<r&&L>.001&&Math.abs(P.y-o.y)<1.6){P.x+=dx/L*(r-L);P.z+=dz/L*(r-L)}}}

  // ---------- perbualan
  aksi(t){const G=this.G,P=G.pl.p,I=G.inv;if(G.kend||G.pl.renang||G.pl.rehat||G.pc.s!='simpan'&&G.pc.s!='siap')return;let q=null,qd=2.7;for(const o of this.o){if(!o.ada||!o.w.g.visible)continue;const e=Math.hypot(P.x-o.x,P.z-o.z)-(o.t=='gerai'?.6:0);if(e<qd){qd=e;q=o}}const l=this.s?.l,gr=l?.gerai&&Math.hypot(l.gerai[0]-P.x,l.gerai[1]-P.z)<2.2&&this.o.find(o=>o.t=='gerai'&&o.ada);
    if(gr){for(const[k,h,n]of[['pisang',2,'pisang goreng'],['kelapa',3,'air kelapa']])t(`Beli ${n} RM${h}`,()=>{if(!G.beli(h))return;I.barang[k]=(I.barang[k]||0)+1;G.hidup.guna(k);gr.sb=4;G.ui.pesan(`${gr.nama}: ${k=='pisang'?'Panas lagi ni, makan elok-elok.':'Manis kelapa ni. Terima kasih.'}`,5,1);G.ui.segar()},k=='pisang'?'api':'air',1)}
    if(gr)q=gr;if(q)t(`Sembang dengan ${q.nama}`,()=>this.sembang(q),'ramai',1)}
  sembang(o){const G=this.G;o.sb=6;if(o.t=='jalan')o.lb=1.9;const A=this.ayat(o),k=(o.bil=(o.bil||0)+1)-1;G.bunyi.klik(.15);G.ui.pesan(`${o.nama}: ${k?A[(k-1)%A.length]:this.salam(o)+' '+A[A.length-1]}`,8,1);if(k&&A.length>1&&(k-1)%A.length==A.length-2)o.bil++}
  salam(o){const j=this.G.alam.jam;return(j<4||j>=19.5?'Assalamualaikum, selamat malam.':j<12?'Assalamualaikum, selamat pagi.':j<14.5?'Assalamualaikum, selamat tengah hari.':'Assalamualaikum, selamat petang.')}
  // ikan yang paling aktif di sini sekarang dan umpan kegemarannya, daripada data permainan yang sebenar
  petua(id,jam){let t=null,ts=0;for(const k in SPESIES){const S=SPESIES[k],n=(S.hab[id]||0)*aktifMasa(S,jam)*(1-.5*(S.jarang||0));if(n>ts){ts=n;t=k}}if(!t)return null;const S=SPESIES[t],u=Object.keys(S.umpan).filter(k=>UMPAN[k]).sort((x,y)=>S.umpan[y]-S.umpan[x]);return{t,nama:S.nama.toLowerCase(),u:u.slice(0,2).map(k=>UMPAN[k].nama.toLowerCase())}}
  ayat(o){const G=this.G,A=G.alam,jam=A.jam,s=this.s,l=s.l,I=G.inv,H=G.hidup,x=[];const malam=jam>=19||jam<6;
    if(s.lap){x.push(D.BOR?'Saya nak balik ke KLIA. Kaunter tiket di hadapan sana.':'Saya nak terbang ke Miri. Kaunter tiket di hadapan sana.','Di luar terminal ada kereta dan motosikal percuma. Ambil sahaja.','Jangan lupa bawa joran kalau pergi memancing.');return x}
    const p=this.petua(s.id,jam),jual=Object.keys(SPESIES).filter(k=>(SPESIES[k].hab[s.id]||0)>.4).sort((q,r)=>hargaKg(r,A.hari)-hargaKg(q,A.hari))[0];
    if(o.t=='jeti'||o.t=='tebing'){if(p)x.push(`Waktu macam ni ${p.nama} tengah galak. Cuba guna ${p.u.join(' atau ')}.`);x.push('Tengok pelampung. Bila dia tenggelam, terus rentap.','Kalau ikan memecut, longgarkan drag dulu. Jangan lawan sangat.',o.t=='jeti'?'Nak ke tengah? Bot dan kayak di hujung jeti ni percuma.':'Jalan perlahan di tepi air. Ikan dengar bunyi tapak kaki.',jam<12?'Dari subuh saya di sini. Baru dapat dua ekor.':'Tadi ada seekor besar, tapi tali saya putus.')}
    else if(o.t=='wakaf'){x.push('Penat? Duduklah berehat sebentar di wakaf ni.');if((G.tetap.seram??3)>0)x.push(malam?'Malam-malam jangan masuk kawasan gelap seorang diri. Bawa lampu suluh.':'Lepas Maghrib, elakkan kawasan gelap di celah pokok tu. Ada penunggu.');x.push('Dulu tempat ni sunyi. Sekarang ramai orang datang memancing.',A.c.hujan>.1?'Hujan begini ikan kecil galak makan. Tapi jaga badan, jangan sejuk.':'Kalau hujan lebat, berteduh di sini. Badan basah cepat sejuk.')}
    else if(o.t=='gerai')x.push('Pisang goreng RM2, air kelapa RM3. Makan sini pun boleh.','Orang memancing selalu singgah sini dulu, baru ada tenaga.',malam?'Pukul sebelas nanti saya tutup gerai.':'Kalau hidrasi rendah, minum air kelapa. Cepat segar.');
    else{if(jual)x.push(`Hari ni ${SPESIES[jual].nama.toLowerCase()} laku di pasar, RM${hargaKg(jual,A.hari).toFixed(2)} sekilo.`);if(l?.gerai)x.push('Lapar? Pisang goreng di gerai payung merah tu sedap.');x.push('Rumah kampung di sini boleh masuk. Ada katil dan TV.',malam?'Dah lewat ni. Saya nak balik rumah.':'Kedai runcit ada jual kit rawatan kalau luka.');if(p)x.push(`Orang di jeti kata ${p.nama} tengah makan umpan ${p.u[0]}.`)}
    // keadaan pemain didahulukan
    if(H.sihat<45)x.unshift('Muka awak pucat. Pergi kedai runcit, beli kit rawatan.');else if(H.lapar<30||H.dahaga<30)x.unshift(l?.gerai?'Awak nampak letih. Makan dan minum dulu di gerai tu.':'Awak nampak letih. Makan dan minum dulu.');else if((I.ikan||[]).length>4)x.unshift('Banyak ikan dalam beg tu. Jual di pasar sebelum tak segar.');
    return x}
}
