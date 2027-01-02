// raya.js — wilayah Lebuh Raya E1: Kuala Lumpur, Ipoh dan George Town (pelan jalan sebenar) disambung oleh lebuh raya dengan jarak dipendekkan.
// Tiada grafik di sini: hanya muka bumi, rangkaian jalan bertingkat, laluan GPS dan pelanggaran.
import {N,H,SEL,tinggi,klem,campur,licin,lengkung,hingar,fbm,TANAM,cincang} from './dunia.js';
import {KOTA_D} from './kotadata.js';
export const ARAS=3.2,TINGKAT=.06;
export const KOTA={kl:{nama:'Kuala Lumpur',o:[-2650,2350]},ipoh:{nama:'Ipoh',o:[900,-800]},penang:{nama:'George Town',o:[-3700,-3600]}};
export const KELAS=[{v:28},{v:20},{v:16},{v:14},{v:12},{v:9}];
export const RUAS=[],SIMPANG=[],TOL=[],RNR=[],HALK=[];// HALK: kotak halangan rendah {x,z,c,s,hw,hl,y0,y1}
export const TANDA=[];// papan tanda lebuh raya
// ---------- pantai dan muka bumi asas
const xPantai=z=>-1750-licin(-900,1000,z)*3700+60*hingar(z/260,4.4)+18*hingar(z/70,9.1);
const xTimur=z=>z>-2840?campur(-3552,-3085,licin(-2840,-2610,z)):campur(-2840,-3552,licin(-3395,-3375,z));
export function pantai(x,z){const dx=Math.abs(x+3680)-850,dz=Math.abs(z+2980)-1400,q=Math.hypot(Math.max(dx+120,0),Math.max(dz+120,0))-120+Math.min(Math.max(dx+120,dz+120),0),p=Math.min(-q,xTimur(z)-x)+(40*hingar(x/170+5,z/170)+16*hingar(x/60,z/60))*licin(-2750,-2450,z);return Math.max(x-xPantai(z),p)}
const RATA=[];// [x,z,jejari,y]
const KARST=[[2860,-520,95,150],[3080,-1120,150,240],[2860,-1760,120,185],[1690,330,120,170],[1130,330,85,120],[1740,-1690,105,150],[3350,-420,130,210],[560,330,80,110],[2980,160,80,120],[3500,-1750,160,240],[1180,-1860,90,130],[2050,620,70,95],[1850,-2150,80,120],[2760,-2420,130,200],[2080,140,60,80],[1950,-500,62,90],[1960,-1560,58,80],[2640,-960,70,110],[90,120,100,140],[300,-1750,80,105],[2990,-2950,140,190]];
const BUKIT=[[-4330,-2250,420,210],[-1140,-1660,170,64],[-1716,4640,190,52],[-2500,4700,300,70],[-3600,4720,320,80],[-700,4400,420,90],[-4560,3000,150,40]];
export function tanah(x,z,dc){const dl=licin(20,200,dc),n=fbm(x/520,z/520,5);let h=1.6+klem(dc/40)*1.6+dl*licin(120,420,jarakKota(x,z))*(3+34*Math.max(0,n+.18))*(x<-2700&&z<-1400?.22:1);
  const g=licin(3750,4550,x+120*hingar(z/300,2.2));if(g>0){const r=Math.abs(hingar(x/340,z/340));h+=dl*g*(60+260*(1-r)*(.6+.4*n+.3))}
  for(const[a,b,R,t]of BUKIT){const q=Math.hypot(x-a,z-b)/R;if(q<1.3)h+=t*Math.exp(-q*q*2.6)*(1+.35*fbm(x/70,z/70,3))}
  for(const[a,b,R,t]of KARST){const d=Math.hypot(x-a,z-b);if(d>R*1.7)continue;const q=d/R*(1+.5*fbm(x/44,z/44,3)),w=licin(1.02,.66,q)*(.4+.6*Math.sqrt(Math.max(0,1-q*q*.9)));if(w>0)h=Math.max(h,ARAS+w*t*(.72+.75*(fbm(x/62+9,z/62,4)+.25)))}
  h+=.35*hingar(x/23,z/23)+.15*hingar(x/9,z/9);h=Math.max(1.2,h);
  for(const[a,b,R,y]of RATA){const d=Math.hypot(x-a,z-b);if(d<R+190)h=campur(y-.05,h,licin(R,R+170,d))}
  const k=jarakKota(x,z);if(k<150)h=campur(ARAS,h,licin(4,150,k));return h}
export function jarakKota(x,z){let b=1e9;for(const k in KOTA){const q=KOTA[k].kt;if(!q)continue;b=Math.min(b,Math.hypot(Math.max(q[0]-x,0,x-q[2]),Math.max(q[1]-z,0,z-q[3])))}return b}
export const kotaDi=(x,z,m=0)=>{for(const k in KOTA){const q=KOTA[k].kt;if(x>q[0]-m&&x<q[2]+m&&z>q[1]-m&&z<q[3]+m)return k}return null};
// ---------- rangkaian
export function nod(x,z,y,r=3.5){for(let i=SIMPANG.length-1;i>=0;i--){const n=SIMPANG[i];if(Math.abs(n.x-x)<r&&Math.abs(n.z-z)<r&&Math.abs(n.y-y)<3&&Math.hypot(n.x-x,n.z-z)<r)return i}SIMPANG.push({x,z,y,k:[],m:[]});return SIMPANG.length-1}
export function ruas(o){const P=o.p,n=P.length,e={k:o.k??0,w:o.w||13,o:o.o??1,nm:o.nm||'',kota:o.kota||null,pagar:o.pagar||0,tol:o.tol||null,ramp:o.ramp||0,e1:o.e1||0,laju:o.laju||0,n,X:new Float32Array(n),Z:new Float32Array(n),Y:new Float32Array(n),A:new Float32Array(n),S:new Float32Array(n),i:RUAS.length};
  for(let i=0;i<n;i++){const q=P[i];e.X[i]=q[0];e.Z[i]=q[1];e.Y[i]=q[2];e.A[i]=q[3]??e.w/2;if(i)e.S[i]=e.S[i-1]+Math.hypot(q[0]-P[i-1][0],q[1]-P[i-1][1])}e.L=e.S[n-1];
  e.ln=o.ln||(e.o?Math.max(1,Math.round((e.w-1.1)/3.4)):1);e.na=o.na??nod(P[0][0],P[0][1],P[0][2]);e.nb=o.nb??nod(P[n-1][0],P[n-1][1],P[n-1][2]);SIMPANG[e.na].k.push([e.i,1]);SIMPANG[e.nb].m.push([e.i,1]);if(!e.o){SIMPANG[e.nb].k.push([e.i,-1]);SIMPANG[e.na].m.push([e.i,-1])}RUAS.push(e);return e}
// kedudukan di atas ruas pada jarak s. u positif = kiri arah X[0]→X[n]
export function pada(e,s,o){let a=0,b=e.n-1;s=klem(s,0,e.L);while(b-a>1){const m=a+b>>1;if(e.S[m]<=s)a=m;else b=m}const l=e.S[b]-e.S[a]||1,t=(s-e.S[a])/l,dx=(e.X[b]-e.X[a])/l,dz=(e.Z[b]-e.Z[a])/l;o.x=e.X[a]+(e.X[b]-e.X[a])*t;o.z=e.Z[a]+(e.Z[b]-e.Z[a])*t;o.y=e.Y[a]+(e.Y[b]-e.Y[a])*t;o.a=e.A[a]+(e.A[b]-e.A[a])*t;o.dx=dx;o.dz=dz;o.gy=(e.Y[b]-e.Y[a])/l;return o}
export const kembang=(e,s)=>e.tol?licin(150,62,Math.abs(s-e.tol.s)):0;
// sisihan lorong m (0 = paling kiri) bagi arah d; petak tol p
export function lorong(e,s,d,m,p=null){if(!e.o)return d*e.w/4;const W=(e.w-1.1)/e.ln,u=e.w/2-.55-W*(Math.min(m,e.ln-1)+.5);if(!e.tol)return u;const k=kembang(e,s),T=e.tol;const j=p??Math.min(T.n-1,Math.floor((m+.5)*T.n/e.ln));return campur(u,(T.n-1)/2*T.j-j*T.j,k)}
// ---------- indeks ruang
const SL=24,peti=new Map(),kn=(x,z)=>(Math.floor(x/SL)+4096)*8192+Math.floor(z/SL)+4096;
function indeks(e){for(let i=0;i<e.n-1;i++){const m=Math.max(e.A[i],e.A[i+1])+1,x0=Math.floor((Math.min(e.X[i],e.X[i+1])-m)/SL),x1=Math.floor((Math.max(e.X[i],e.X[i+1])+m)/SL),z0=Math.floor((Math.min(e.Z[i],e.Z[i+1])-m)/SL),z1=Math.floor((Math.max(e.Z[i],e.Z[i+1])+m)/SL);for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const k=(a+4096)*8192+b+4096;let l=peti.get(k);if(!l)peti.set(k,l=[]);l.push(e.i,i)}}}
// permukaan jalan tertinggi yang tidak melebihi y+naik. Mengembalikan objek yang diguna semula.
const HS={e:null,i:0,t:0,y:0,u:0,a:0,dx:0,dz:0,s:0};
export function diRaya(x,z,y=1e9,naik=1.6,lebih=0){const L=peti.get(kn(x,z));if(!L)return null;let b=-1e9,ada=false;for(let q=0;q<L.length;q+=2){const e=RUAS[L[q]],i=L[q+1],x0=e.X[i],z0=e.Z[i],dx=e.X[i+1]-x0,dz=e.Z[i+1]-z0,l2=dx*dx+dz*dz||1;let t=((x-x0)*dx+(z-z0)*dz)/l2;t=t<0?0:t>1?1:t;const a=e.A[i]+(e.A[i+1]-e.A[i])*t+lebih,ex=x-x0-dx*t,ez=z-z0-dz*t,d2=ex*ex+ez*ez;if(d2>a*a)continue;const yy=e.Y[i]+(e.Y[i+1]-e.Y[i])*t+TINGKAT;if(yy>y+naik)continue;
    const v=yy-d2/(a*a)*.02-(e.ramp?.03:0);if(v<=b)continue;b=v;ada=true;const l=Math.sqrt(l2);HS.e=e;HS.i=i;HS.t=t;HS.y=yy;HS.a=a;HS.dx=dx/l;HS.dz=dz/l;HS.u=(ex*dz-ez*dx)/l;HS.s=e.S[i]+l*t}return ada?HS:null}
export const lantaiR=(x,z,y,h)=>{const q=diRaya(x,z,y,y>1e8?1.6:0);return q&&q.y>h?q.y:h};
// pagar tepi: dari titik atas jalan berpagar atau bertingkat ke titik luar jalan
// ada jalan lain yang bersambung di titik ini? (susur masuk dan keluar bertindih dengan jalan utama)
export const jalanLain=(x,z,y,i0)=>{const L=peti.get(kn(x,z));if(L)for(let q=0;q<L.length;q+=2){if(L[q]==i0)continue;const e=RUAS[L[q]],i=L[q+1],x0=e.X[i],z0=e.Z[i],dx=e.X[i+1]-x0,dz=e.Z[i+1]-z0,l2=dx*dx+dz*dz||1,t=klem(((x-x0)*dx+(z-z0)*dz)/l2,0,1),a=e.A[i]+(e.A[i+1]-e.A[i])*t+.15;if((x-x0-dx*t)**2+(z-z0-dz*t)**2<a*a&&Math.abs(e.Y[i]+(e.Y[i+1]-e.Y[i])*t+TINGKAT-y)<1.3)return true}return false};
export function terhalang(x0,z0,x1,z1,y){const q=diRaya(x0,z0,y,1.2,.1);if(!q||Math.abs(q.y-y)>1.2)return null;const i0=q.e.i,pg=q.e.pagar||q.y-tinggi[idxT(x0,z0)]>1.3;if(!pg)return null;const r=diRaya(x1,z1,y,1.2,-.9);if(r&&Math.abs(r.y-y)<1.3||jalanLain(x1,z1,y,i0))return null;const s=diRaya(x0,z0,y,1.2,.1);/* arah jalan dan sisi */return{yaw:Math.atan2(s.dx,s.dz),sisi:Math.sign(s.u)||1,dx:s.dx,dz:s.dz,o:s.e.o,a:s.a,u:s.u}}
const idxT=(x,z)=>klem(Math.round((z+H)/SEL),0,N-1)*N+klem(Math.round((x+H)/SEL),0,N-1);
// ---------- bangunan: raster ketinggian 1.5 m
const RS=1.5;export function bangunanDi(x,z){const k=kotaDi(x,z);if(!k)return 0;const K=KOTA[k];return K.ras[((z-K.kt[1])/RS|0)*K.rw+((x-K.kt[0])/RS|0)]*2}
export const halangDi=(x,z,y)=>{const v=bangunanDi(x,z);if(v&&y<ARAS+v-1&&!diRaya(x,z,y,1.2,-.5))return true;for(const o of HALK){const dx=x-o.x,dz=z-o.z;if(dx*dx+dz*dz>900)continue;if(y>o.y0-1&&y<o.y1&&Math.abs(dx*o.c-dz*o.s)<o.hw&&Math.abs(dx*o.s+dz*o.c)<o.hl)return true}return false};
function isiRas(K,r,v){let z0=1e9,z1=-1e9;for(const p of r){z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}const j0=Math.max(0,Math.floor((z0-K.kt[1])/RS)),j1=Math.min(K.rh-1,Math.ceil((z1-K.kt[1])/RS));for(let j=j0;j<=j1;j++){const z=K.kt[1]+(j+.5)*RS,X=[];for(let i=0,n=r.length,q=n-1;i<n;q=i++){const a=r[i],b=r[q];if(a[1]>z!=b[1]>z)X.push(a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))}X.sort((a,b)=>a-b);for(let k=0;k+1<X.length;k+=2){const i0=Math.max(0,Math.round((X[k]-K.kt[0])/RS)),i1=Math.min(K.rw-1,Math.round((X[k+1]-K.kt[0])/RS)-1);for(let i=i0;i<=i1;i++){const c=j*K.rw+i;if(K.ras[c]<v)K.ras[c]=v}}}}
// ---------- nyahmampat pelan bandar
function buka(id){const K=KOTA[id],D=KOTA_D[id],b=Uint8Array.from(atob(D.d),c=>c.charCodeAt(0)),A=new Int16Array(b.buffer),[ox,oz]=K.o;let p=0;const f=()=>A[p++]/10;K.kt=[D.kot[0]+ox,D.kot[1]+oz,D.kot[2]+ox,D.kot[3]+oz];K.b=[];let n=A[p++];while(n--){const h=f(),b0=f();let m=A[p++];const r=[];while(m--)r.push([f()+ox,f()+oz]);K.b.push([h,b0,r])}
  n=A[p++];K.e=[];while(n--){const k=A[p++],w=f(),o=A[p++],nm=A[p++],a=A[p++],c=A[p++];let m=A[p++];const r=[];while(m--)r.push([f()+ox,f()+oz,f()+ARAS]);K.e.push({k,w,o,nm:D.nama[nm]||'',a,c,p:r})}
  for(const q of['gr','wd','se','ak']){K[q]=[];n=A[p++];while(n--){let m=A[p++];const r=[];while(m--)r.push([f()+ox,f()+oz]);K[q].push(r)}}delete KOTA_D[id].d}
// ---------- jajaran lebuh raya E1: dari AKLEH di Kuala Lumpur ke George Town
const T1=[[-1000,1649],[-820,1651],[-560,1668],[-150,1830],[640,2500],[1420,2960],[2330,3010],[2960,2560],[3080,1880],[2800,1150],[2440,420],[2262,-420],[2250,-1000],[2330,-1600],[2280,-2280],[1720,-2920],[720,-3220],[-380,-3020],[-1180,-2620],[-1750,-2410],[-2250,-2400],[-3050,-2400],[-3480,-2425],[-3770,-2560],[-3866,-2730],[-3874.5,-2840]];
export const E1={};
function jajaran(){const raw=lengkung(T1,4);let P=raw.map(q=>[q[0],q[1]]);for(let k=0;k<30;k++)P=P.map((p,i)=>i<6||i>P.length-7?p:[(P[i-1][0]+2*p[0]+P[i+1][0])/4,(P[i-1][1]+2*p[1]+P[i+1][1])/4]);const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));E1.L=S.at(-1);E1.P=P;E1.S=S;
  E1.di=s=>{let a=0,b=S.length-1;s=klem(s,0,E1.L);while(b-a>1){const m=a+b>>1;S[m]<=s?a=m:b=m}const a0=Math.max(0,a-1),b0=Math.min(S.length-1,b+1),l=S[b]-S[a]||1,t=(s-S[a])/l,ex=P[b0][0]-P[a0][0],ez=P[b0][1]-P[a0][1],q=Math.hypot(ex,ez);return{x:campur(P[a][0],P[b][0],t),z:campur(P[a][1],P[b][1],t),dx:ex/q,dz:ez/q}};
  // kiri = (dz,-dx)
  E1.sisi=(s,u)=>{const c=E1.di(s);return[c.x+c.dz*u,c.z-c.dx*u]};
  E1.hampir=(x,z)=>{let b=0,bd=1e9;for(let i=0;i<P.length;i++){const d=(P[i][0]-x)**2+(P[i][1]-z)**2;if(d<bd){bd=d;b=i}}return S[b]}}
// ---------- sebelum muka bumi dibentuk
export function rancang(){for(const k in KOTA)buka(k);jajaran();const h=E1.hampir;E1.ipoh=h(2250,-1000);E1.rnr=h(3070,2080);E1.duta=h(180,2120);E1.perai=h(-1060,-2690);E1.jmb=[h(-1760,-2405),h(-3060,-2400)];E1.tengah=(E1.jmb[0]+E1.jmb[1])/2;E1.bm=h(-3480,-2425);
  for(const[s,R,y]of[[E1.ipoh,210,ARAS],[E1.ipoh-170,150,ARAS],[E1.ipoh+170,150,ARAS],[E1.rnr,210,9],[E1.rnr-170,120,9],[E1.rnr+170,120,9],[E1.duta,130,6],[E1.perai,130,4.2]]){const c=E1.di(s);RATA.push([c.x,c.z,R,y])}RATA.push([1900,-1093,130,ARAS],[-3700,-1750,60,ARAS])}
export function kiraProfil(hN){const n=Math.ceil(E1.L/12),Y=[],hA=[];for(let i=0;i<=n;i++){const c=E1.di(i*12);hA.push(hN(c.x,c.z));Y.push(Math.max(3.7,hA[i]+.3))}let y=Y;for(let k=0;k<40;k++){y=y.map((_,i)=>{let s=0,c=0;for(let w=-5;w<6;w++)if(y[i+w]!==undefined){s+=y[i+w];c++}return s/c})}
  const[j0,j1]=E1.jmb,pin=[[0,ARAS+13.05,6,330],[E1.duta,6.3,150,420],[E1.rnr,9.3,330,560],[E1.ipoh,ARAS+7.5,60,380],[E1.perai,4.5,150,330],[j0-60,4.2,160,460],[E1.bm+120,4.2,520,760],[E1.L,ARAS,70,300]];y=y.map((v,i)=>{const s=i*12;for(const[p,q,r0,r1]of pin)v=campur(q,v,licin(r0,r1,Math.abs(s-p)));if(s>j0-180&&s<j1+230){const u=(s-E1.tengah)/((j1-j0)/2+60);v=Math.max(4.2,4.2+26*licin(1,.12,Math.abs(u)))}return v});
  // simpang Ipoh: tanjakan turun ke aras tanah di kedua-dua sisi
  for(let k=0;k<3;k++)y=y.map((v,i)=>i&&i<n?(y[i-1]+2*v+y[i+1])/4:v);y[0]=ARAS+13.05;E1.Y=y;E1.y=s=>{const q=klem(s/12,0,n-.001),i=q|0;return campur(y[i],y[i+1],q-i)};
  E1.atas=s=>{const q=klem(Math.round(s/12),0,n);return s>j0-30&&s<j1+20||y[q]-hA[q]>3.4||s<40}}
const aT=s=>{let a=6.5;for(const[t,n]of[[E1.duta,8],[E1.perai,7]])a=Math.max(a,campur(6.5,n*2.5+.6,licin(150,62,Math.abs(s-t))));return a};
const sis=s=>{const a=aT(s);return 2.2+a+licin(200,0,s)*3.9+licin(E1.L-120,E1.L,s)*.8};
// jalur sepanjang E1: arah +1 (utara, sisi kiri) atau -1 (selatan)
function jalurE(s0,s1,d,x={}){const p=[],n=Math.max(2,Math.ceil((s1-s0)/10));for(let i=0;i<=n;i++){const s=campur(s0,s1,i/n),q=E1.sisi(s,d*sis(s));p.push([q[0],q[1],E1.y(s),aT(s)])}if(d<0)p.reverse();return ruas({k:0,w:13,o:1,ln:3,p,pagar:1,e1:1,nm:'Lebuhraya Utara-Selatan',...x})}
// laluan keluar masuk: titik kawalan [s,sisihan,y] relatif kepada E1
function susur(T_,w=5.6,x={}){const p=lengkung(T_.map(q=>q.length==4?[q[0],q[1]]:E1.sisi(q[0],q[1])),9),Yk=T_.map(q=>q.length==4?q[2]:q[2]);/* ketinggian ikut panjang */const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const K=T_.map(q=>{const a=q.length==4?[q[0],q[1]]:E1.sisi(q[0],q[1]);let b=0,bd=1e9;p.forEach((v,i)=>{const d=(v[0]-a[0])**2+(v[1]-a[1])**2;if(d<bd){bd=d;b=i}});return L[b]});
  const y=s=>{let i=0;while(i<K.length-2&&K[i+1]<s)i++;return campur(Yk[i],Yk[i+1],licin(0,1,(s-K[i])/(K[i+1]-K[i]||1)))};return ruas({k:1,w,o:1,ln:1,pagar:1,ramp:1,laju:13,p:p.map((q,i)=>[q[0],q[1],y(L[i])]),...x})}
export const PINTU={};
// hentian bandar: kedudukan pada jalan sebenar. x,z setempat kota, arah hadap dicari daripada jalan
const HENTI={klcc:['kl',46,-127],ipohB:['ipoh',126,-16],penangB:['penang',-269,314]};
export function aturHentian(H_,G_){const c={};for(const id in H_){const l=H_[id];let e,s;
    if(id=='rnr'){const r=RNR[0],W=r.W;l.th=Math.atan2(r.c.dz,-r.c.dx);l.pusat=W(88,-10);l.pinggir=W(46,0);l.mula=W(80,-14);l.parkir=[0,1,2,3,4].map(i=>W(70,-62+i*4.2));l.hadap=Math.atan2(r.c.dz,-r.c.dx);l.y=r.y;l.percuma=[['kereta',-32,0xd9dcdc],['motor',-28,0xb3202a]].map(([k,v,w])=>({id:k,w,q:W(70,v)}));l.surau=null;l.rnr=r;l.kaunter=W(86,-10);continue}
    const[kt,x,z]=HENTI[id],[ox,oz]=KOTA[kt].o;e=ruasDekat(x+ox,z+oz,ARAS+1);pada(e.e,klem(e.s,26,e.e.L-26),c);/* di bahu kiri jalan, kereta beratur di tepi jalan */const L=(u,v)=>[c.x+c.dx*v+c.dz*(c.a+u),c.z+c.dz*v-c.dx*(c.a+u)],P=(v)=>L(-1.25,v);l.ruas=e.e.i;l.hadap=l.th=Math.atan2(c.dx,c.dz);l.pusat=L(1.6,0);l.pinggir=[c.x,c.z];l.mula=L(1.5,-3);l.parkir=[0,1,2,3,4].map(i=>P(4+i*5.6));l.percuma=[['kereta',-7,0xd9dcdc],['kereta',-12.6,0x1f4f8f],['motor',-17,0xb3202a],['motor',-19.6,0x1d7a4a]].map(([k,v,w])=>({id:k,w,q:P(v)}));l.y=c.y;l.L=L}
  for(const k in G_){const p=PINTU[k=='gKLIA'?'klia':'perak'],g=G_[k];g.pusat=[p.x,p.z];g.pinggir=k=='gKLIA'?[p.x+6.2,p.z]:[p.x,p.z];g.hadap=g.th=p.yaw+Math.PI;g.p=p;g.mula=[p.x+Math.cos(p.yaw)*5,p.z-Math.sin(p.yaw)*5]}}
export function binaRangkaian(){
  // 1. jalan bandar
  for(const id in KOTA){const K=KOTA[id],M={};const nd=(i,q)=>M[i]??(M[i]=(SIMPANG.push({x:q[0],z:q[1],y:q[2],k:[],m:[],kota:id}),SIMPANG.length-1));for(const e of K.e)ruas({k:e.k,w:e.w,o:e.o,nm:e.nm,kota:id,p:e.p,na:nd(e.a,e.p[0]),nb:nd(e.c,e.p.at(-1)),ln:e.w<7&&e.o?(e.w<6.5&&e.k>4?1:2):0});K.nods=Object.values(M);delete K.e}
  const dekat=(id,x,z)=>{const[ox,oz]=KOTA[id].o;let b=0,bd=1e9;for(const i of KOTA[id].nods){const n=SIMPANG[i],d=Math.hypot(n.x-x-ox,n.z-z-oz);if(d<bd){bd=d;b=i}}if(bd>6)console.warn('nod jauh',id,x,z,bd);return b};
  const P_=i=>[SIMPANG[i].x,SIMPANG[i].z,SIMPANG[i].y];
  // 2. E1
  const I=E1.ipoh,R=E1.rnr,y=E1.y,L=E1.L,U=[0,E1.duta-170,E1.duta+170,R-330,R+330,I-430,I+430,E1.perai-170,E1.perai+170,E1.bm-20,L];E1.st=U;
  const akU=dekat('kl',1650,-714),akS=dekat('kl',1650,-689),pgU=dekat('penang',-184,760),pgS=dekat('penang',-165,760);const nU=[],nS=[];
  U.forEach((s,i)=>{for(const[d,n,a,b]of[[1,nU,akU,pgU],[-1,nS,akS,pgS]]){if(!i)n.push(a);else if(i==U.length-1)n.push(b);else{const q=E1.sisi(s,d*sis(s));SIMPANG.push({x:q[0],z:q[1],y:y(s),k:[],m:[]});n.push(SIMPANG.length-1)}}});
  for(let i=0;i<U.length-1;i++)for(const d of[1,-1]){const t=i==1?{id:'duta',n:8,nama:'PLAZA TOL JALAN DUTA',rm:2.2}:i==7?{id:'perai',n:7,nama:'PLAZA TOL JAMBATAN',rm:d>0?7:0}:null,n=d>0?nU:nS,e=jalurE(U[i],U[i+1],d,{na:d>0?n[i]:n[i+1],nb:d>0?n[i+1]:n[i],nm:i==0&&0?'':i>=8?'Jambatan Pulau Pinang':'Lebuhraya Utara-Selatan'});
    /* hujung dicantum tepat pada nod bandar */const A=SIMPANG[e.na],B=SIMPANG[e.nb];for(let q=0;q<4;q++){const f=1-q/4;if(A.kota){e.X[q]+=(A.x-e.X[0])*(q?f:1);e.Z[q]+=(A.z-e.Z[0])*(q?f:1)}}e.X[0]=A.x;e.Z[0]=A.z;e.Y[0]=A.y;e.X[e.n-1]=B.x;e.Z[e.n-1]=B.z;e.Y[e.n-1]=B.y;
    if(t&&!(t.id=='perai'&&d<0&&0)){e.tol={...t,j:5,s:e.L/2,e:e.i};TOL.push(e)}}
  // 3. persimpangan Ipoh Selatan
  const yI=ARAS,a0=dekat('ipoh',650,-298),b0=dekat('ipoh',650,-288),nm='Persimpangan Ipoh Selatan',cI=E1.di(I),xI=cI.x;
  const jl=(x0,x1,z0,z1,lbr)=>{const p=[],n=Math.ceil(Math.abs(x1-x0)/9);for(let i=0;i<=n;i++){const t=i/n,x=campur(x0,x1,t),k=lbr?licin(150,62,Math.abs(x-1880)):0;p.push([x,campur(z0,z1,licin(0,.3,t))+(x1>x0?-1:1)*k*8.5,yI,4.4+k*8.7])}return p};
  const lu=SIMPANG.push({x:xI-118,z:cI.z-6,y:yI,k:[],m:[]})-1,lb=SIMPANG.push({x:xI-118,z:cI.z+6,y:yI,k:[],m:[]})-1,eu=SIMPANG.push({x:xI+36,z:cI.z-6,y:yI,k:[],m:[]})-1,eb=SIMPANG.push({x:xI+36,z:cI.z+6,y:yI,k:[],m:[]})-1;
  {const A=P_(a0),B=P_(b0);const e=ruas({k:1,w:8.8,o:1,ln:2,nm:'Jalan Gopeng',pagar:1,p:[A,...jl(A[0]+14,xI-118,A[1],cI.z-6,1)],na:a0,nb:lu}),f=ruas({k:1,w:8.8,o:1,ln:2,nm:'Jalan Gopeng',pagar:1,p:[...jl(xI-118,B[0]+14,cI.z+6,cI.z+6,1).map(q=>{const t=licin(B[0]+120,B[0]+14,q[0]);q[1]=campur(q[1],B[1],t);return q}),B],na:lb,nb:b0});for(const q of[e,f]){let s=0;for(let i=0;i<q.n;i++)if(q.A[i]>q.A[s]+1e-3)s=i;let t=s;while(t<q.n-1&&q.A[t+1]>=q.A[s]-1e-3)t++;q.tol={id:'ipoh',n:5,j:5,nama:'PLAZA TOL IPOH SELATAN',rm:q==f?12.5:0,s:(q.S[s]+q.S[t])/2,e:q.i};TOL.push(q)}
    ruas({k:1,w:8.8,o:1,ln:2,nm,p:[P_(lu),[xI-60,cI.z-6,yI],[xI,cI.z-6,yI],P_(eu)],na:lu,nb:eu});ruas({k:1,w:8.8,o:1,ln:2,nm,p:[P_(eb),[xI,cI.z+6,yI],[xI-60,cI.z+6,yI],P_(lb)],na:eb,nb:lb});ruas({k:1,w:8.8,o:0,nm,p:[P_(eu),P_(eb)],na:eu,nb:eb,ln:1,ramp:1})}
  {const s=I,c=4.3,m=8.7+c,M=(q)=>q;
    susur([[s-430,m,y(s-430)],[s-330,m+1.5,y(s-330)],[s-210,30,campur(y(s-210),yI,.55)],[s-95,58,yI+.3],[s-34,82,yI],[xI-118,cI.z+6,yI,1]],5.6,{na:nU[5],nb:lb,nm});
    susur([[xI-118,cI.z-6,yI,1],[s+34,82,yI],[s+95,58,yI+.3],[s+210,30,campur(y(s+210),yI,.55)],[s+330,m+1.5,y(s+330)],[s+430,m,y(s+430)]],5.6,{na:lu,nb:nU[6],nm});
    susur([[s+430,-m,y(s+430)],[s+330,-m-1.5,y(s+330)],[s+210,-30,campur(y(s+210),yI,.55)],[s+95,-50,yI+.3],[s+38,-54,yI],[xI+36,cI.z+6,yI,1]],5.6,{na:nS[6],nb:eb,nm});
    susur([[xI+36,cI.z-6,yI,1],[s-38,-54,yI],[s-95,-50,yI+.3],[s-210,-30,campur(y(s-210),yI,.55)],[s-330,-m-1.5,y(s-330)],[s-430,-m,y(s-430)]],5.6,{na:eu,nb:nS[5],nm})}
  // 4. R&R Tapah, kedua-dua arah
  for(const d of[1,-1]){const s=R,m=d*13,q=d*46,n=d>0?nU:nS,a=d>0?3:4,b=d>0?4:3,f=d>0?-1:1;const c=E1.di(s),md=SIMPANG.push({x:0,z:0,y:y(s),k:[],m:[]})-1,pm=E1.sisi(s,q);Object.assign(SIMPANG[md],{x:pm[0],z:pm[1]});const nm='R&R Tapah';
    susur([[s+f*330,m,y(s+f*330)],[s+f*250,m+d*2,y(s+f*250)],[s+f*165,d*34,y(s)],[s+f*95,q,y(s)],[s,q,y(s)]],6.4,{na:n[a],nb:md,nm,pagar:0,laju:9});susur([[s,q,y(s)],[s-f*95,q,y(s)],[s-f*165,d*34,y(s)],[s-f*250,m+d*2,y(s-f*250)],[s-f*330,m,y(s-f*330)]],6.4,{na:md,nb:n[b],nm,pagar:0,laju:9});RNR.push({d,s,c,y:y(s),nod:md,W:(u,v)=>[c.x+c.dz*u*d+c.dx*v,c.z-c.dx*u*d+c.dz*v]})}
  // 5. Batu Maung, tambak ke kampung nelayan
  const bm=E1.bm-20,uB=nU[9],sB=nS[9],jB=E1.sisi(bm,44),nj=nod(jB[0],jB[1],ARAS+.6);ruas({k:3,w:8,o:0,nm:'Jalan Batu Maung',p:[P_(uB),jB.concat(ARAS+.6)],na:uB,nb:nj,ramp:1});ruas({k:3,w:8,o:0,nm:'Jalan Batu Maung',p:[P_(sB),P_(uB)],na:sB,nb:uB,ramp:1});E1.buka=bm;
  const BMH=[-3745,-1740];{const p=lengkung([jB,[jB[0]-20,jB[1]+110],[-3640,-2060],[-3735,-1880],BMH],10).map(q=>[q[0],q[1],ARAS+.5]);ruas({k:3,w:7.4,o:0,nm:'Jalan Batu Maung',p,na:nj})}
  // 6. Ipoh barat: ke Lombong Kinta dan pintu Sungai Perak
  {const a=dekat('ipoh',-650,-314),b=dekat('ipoh',-650,-308),A=P_(a),B=P_(b),g=[A[0]-70,A[1]+4],n=nod(...g,ARAS);ruas({k:2,w:6.2,ln:1,o:1,nm:'Jalan Lahat',p:lengkung([B,[B[0]-30,B[1]+1],g],8).map(q=>[q[0],q[1],ARAS]),na:b,nb:n});ruas({k:2,w:6.2,ln:1,o:1,nm:'Jalan Lahat',p:lengkung([g,[A[0]-30,A[1]-1],A],8).map(q=>[q[0],q[1],ARAS]),na:n,nb:a});
    const p=lengkung([g,[-60,-1090],[-380,-990],[-800,-900]],10).map(q=>[...q,0]);ruas({k:2,w:8.4,o:0,nm:'Jalan Lahat',p,na:n,profil:1});const q=lengkung([[-800,-900],[-990,-960],[-1085,-1160],[-1120,-1400],[-1128,-1490]],10).map(q=>[...q,0]);const e=ruas({k:2,w:8.4,o:0,nm:'Jalan Kuala Kangsar',p:q});PINTU.perak={nama:'Sungai Perak',x:-1127,z:-1470,yaw:Math.PI,e:e.i,ke:'perak',ruas:e.i};KINTA=[-800,-900]}
  E1.nU=nU;E1.nS=nS;
  // 7. pintu KLIA di selatan Kuala Lumpur
  {const o=dekat('kl',940,1900),m=dekat('kl',925,1900),O=P_(o),M=P_(m),x=(O[0]+M[0])/2,e=ruas({k:1,w:8.8,ln:2,o:1,nm:'Lebuhraya KL–KLIA',pagar:1,p:lengkung([O,[O[0]+1,O[1]+40],[x+6.2,O[1]+120],[x+6.2,O[1]+214]],9).map(q=>[...q,ARAS]),na:o});ruas({k:1,w:8.8,ln:2,o:1,nm:'Lebuhraya KL–KLIA',pagar:1,p:lengkung([[x-6.2,M[1]+214],[x-6.2,M[1]+120],[M[0]-1,M[1]+40],M],9).map(q=>[...q,ARAS]),nb:m});PINTU.klia={nama:'KLIA',x,z:O[1]+196,yaw:0,ke:'klia',ruas:e.i+1}}
  E1.dua=kemasGraf();
}
// hujung jalan yang dipotong di tepi pelan bandar: disambung dengan pusingan U; baki nod yang terasing dijadikan dua hala supaya semua tempat boleh dituju
export const BUNTU=[];
function kemasGraf(){for(const id in KOTA){const K=KOTA[id],kt=K.kt,masuk=[],keluar=[];for(const i of K.nods){const n=SIMPANG[i],tepi=Math.min(n.x-kt[0],kt[2]-n.x,n.z-kt[1],kt[3]-n.z)<2;if(!tepi)continue;if(n.k.length&&!n.m.length)masuk.push(i);else if(n.m.length&&!n.k.length)keluar.push(i);else if(n.k.length+n.m.length==2)BUNTU.push(i)}
    for(const a of keluar){const A=SIMPANG[a],e=RUAS[A.m[0][0]],q=e.n-1,l=Math.hypot(e.X[q]-e.X[q-1],e.Z[q]-e.Z[q-1])||1,dx=(e.X[q]-e.X[q-1])/l,dz=(e.Z[q]-e.Z[q-1])/l;let b=-1,bd=46;masuk.forEach((m,i)=>{const M=SIMPANG[m],d=Math.hypot(M.x-A.x,M.z-A.z);if(d<bd&&Math.abs(M.y-A.y)<2.5){bd=d;b=i}});if(b<0){BUNTU.push(a);continue}const M=SIMPANG[masuk[b]],u=Math.max(20,bd*.9);/* gelung: keluar, pusing, masuk semula */const sx=(M.x-A.x)/bd,sz=(M.z-A.z)/bd,r=Math.max(9,bd/2),cx=(A.x+M.x)/2,cz=(A.z+M.z)/2,p=[[A.x,A.z]];if(bd<18){p.push([A.x+dx*8-sx*(r-bd/2)*.7,A.z+dz*8-sz*(r-bd/2)*.7]);for(let t=0;t<=6;t++){const w=Math.PI*t/6;p.push([cx-sx*Math.cos(w)*r+dx*(u+Math.sin(w)*r),cz-sz*Math.cos(w)*r+dz*(u+Math.sin(w)*r)])}p.push([M.x+dx*8+sx*(r-bd/2)*.7,M.z+dz*8+sz*(r-bd/2)*.7])}else for(let t=0;t<=8;t++){const w=Math.PI*t/8;p.push([cx-sx*Math.cos(w)*r+dx*(6+Math.sin(w)*r),cz-sz*Math.cos(w)*r+dz*(6+Math.sin(w)*r)])}p.push([M.x,M.z]);const P=lengkung(p,5);ruas({k:4,w:6,o:1,ln:1,ramp:1,laju:8,nm:e.nm,p:P.map((q,i)=>[q[0],q[1],campur(A.y,M.y,i/(P.length-1))]),na:a,nb:masuk[b]});masuk.splice(b,1)}
    BUNTU.push(...masuk)}
  // kumpulan yang boleh pergi dan balik
  const capai=(s,m)=>{const S=new Uint8Array(SIMPANG.length),Q=[s];S[s]=1;while(Q.length){const i=Q.pop();for(const[e,d]of SIMPANG[i][m]){const q=RUAS[e],j=(m=='k')==(d>0)?q.nb:q.na;if(!S[j]){S[j]=1;Q.push(j)}}}return S};let s0=E1.nU[2],n=0;for(let it=0;it<400;it++){const F=capai(s0,'k'),B=capai(s0,'m');let c=null,cw=1e9;for(const e of RUAS){if(!e.o||!e.kota)continue;const a=F[e.na]&&B[e.na],b=F[e.nb]&&B[e.nb];if(a==b)continue;const w=e.L-e.k*60+(a?F[e.nb]:B[e.na])*0;if(w<cw){cw=w;c=e}}if(!c)break;n++;c.o=0;c.ln=1;SIMPANG[c.nb].k.push([c.i,-1]);SIMPANG[c.na].m.push([c.i,-1])}return n}
export let KINTA=null;
// ---------- muka bumi mengikut jalan (selepas ketinggian asas)
export let dR=null,mK=null;// dR: jarak ke jalan luar bandar; mK: 1 turapan bandar, 2 rumput, 3 hutan bandar
export function ratakan(){const T=tinggi;dR=new Float32Array(N*N).fill(999);mK=new Uint8Array(N*N);const yR=new Float32Array(N*N);
  // jalan biasa di luar bandar: profil ikut tanah
  for(const e of RUAS)if(!e.kota&&!e.Y[3]){let y=Array.from(e.X,(x,i)=>T[idxT(x,e.Z[i])]+.25);y=y.map(v=>Math.max(3.3,v));for(let k=0;k<20;k++)y=y.map((v,i)=>{let s=0,c=0;for(let w=-4;w<5;w++)if(y[i+w]!==undefined){s+=y[i+w];c++}return s/c});const A=SIMPANG[e.na],B=SIMPANG[e.nb],n=e.n;for(let i=0;i<n;i++)e.Y[i]=campur(campur(A.y||ARAS,y[i],licin(0,12,i)),B.y||y[n-1],licin(n-12,n-1,i));if(!B.y)B.y=e.Y[n-1];if(!A.y)A.y=e.Y[0]}
  for(const e of RUAS){indeks(e);if(e.kota)continue;const c={};const ns=Math.ceil(e.L/5);let ats=0;for(let i=0;i<=ns;i++){pada(e,e.L*i/ns,c);const h0=T[idxT(c.x,c.z)];if(c.y-h0>3.4||h0<-.6){ats++;e.ats=1;/* jejambat */(e.At||=[]).push(i/ns);continue}const R=150,rr=c.a;const i0=Math.max(0,Math.ceil((c.x-R+H)/SEL)),i1=Math.min(N-1,(c.x+R+H)/SEL|0),j0=Math.max(0,Math.ceil((c.z-R+H)/SEL)),j1=Math.min(N-1,(c.z+R+H)/SEL|0);for(let j=j0;j<=j1;j++){const dz=j*SEL-H-c.z;for(let q=i0;q<=i1;q++){const dx=q*SEL-H-c.x,d=Math.sqrt(dx*dx+dz*dz)-rr,k=j*N+q;if(d<dR[k]){dR[k]=d;yR[k]=c.y}}}}}
  // di bawah jejambat: hutan dikosongkan sahaja
  const dA=new Float32Array(N*N).fill(999);for(const e of RUAS)if(e.At){const c={};for(const t of e.At){pada(e,e.L*t,c);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){const k=idxT(c.x+i*SEL,c.z+j*SEL),d=Math.hypot(i,j)*SEL-c.a;if(d<dA[k])dA[k]=d}}}
  for(let k=0;k<N*N;k++){if(dR[k]<150&&T[k]>-.5){const y=yR[k]-.12,q=Math.abs(T[k]-y),r=klem(q*2.3,16,125);T[k]=campur(y,T[k],licin(9,9+r,dR[k]))}if(dA[k]<dR[k])dR[k]=dA[k]}
  // tasik dan sungai di dalam bandar, turapan dan taman
  const PD=(r,f)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of r){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}for(let j=Math.max(0,Math.ceil((z0+H)/SEL));j<=Math.min(N-1,(z1+H)/SEL);j++)for(let i=Math.max(0,Math.ceil((x0+H)/SEL));i<=Math.min(N-1,(x1+H)/SEL);i++){const x=i*SEL-H,z=j*SEL-H;let c=false;for(let a=0,b=r.length-1;a<r.length;b=a++)if(r[a][1]>z!=r[b][1]>z&&x<(r[b][0]-r[a][0])*(z-r[a][1])/(r[b][1]-r[a][1])+r[a][0])c=!c;if(c)f(j*N+i)}};
  for(const id in KOTA){const K=KOTA[id],[x0,z0,x1,z1]=K.kt;for(let j=Math.ceil((z0+H)/SEL);j<=(z1+H)/SEL;j++)for(let i=Math.ceil((x0+H)/SEL);i<=(x1+H)/SEL;i++){if(j<0||i<0||i>=N||j>=N)continue;const k=j*N+i;mK[k]=1;T[k]=ARAS}
    for(const r of K.gr)PD(r,k=>mK[k]=2);for(const r of K.wd)PD(r,k=>mK[k]=3);for(const r of K.ak){let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=r[j][0]*r[i][1]-r[i][0]*r[j][1];if(Math.abs(a)>1400)PD(r,k=>{T[k]=-1.9;mK[k]=4})}for(const r of K.se)PD(r,k=>{T[k]=-4;mK[k]=4});
    if(K.se.length){/* tepi kotak yang bersebelahan laut */const A=Math.ceil((x0+H)/SEL),B=Math.floor((x1+H)/SEL),C=Math.ceil((z0+H)/SEL),D=Math.floor((z1+H)/SEL);for(let j=C;j<=D;j++)for(const[i,d]of[[B,-2],[B-1,-1]]){const k=j*N+i;if(mK[k+d]==4){T[k]=-4;mK[k]=4}}for(let i=A;i<=B;i++)for(const[j,d]of[[D,-2],[D-1,-1]]){const k=j*N+i;if(mK[k+d*N]==4){T[k]=-4;mK[k]=4}}}}
  // tapak rata R&R dan turapannya
  for(const r of RNR)for(let v=-130;v<=130;v+=5)for(let u=36;u<=118;u+=5){const[x,z]=r.W(u,v),k=idxT(x,z);T[k]=r.y-.12;dR[k]=Math.min(dR[k],0);mK[k]=Math.abs(v)<112&&u>56&&u<87?1:u>90&&v>60?1:2}}
// topeng permukaan bagi sel k; true = sudah dikendalikan
export function topengK(k,M){const m=mK[k],q=k*4;if(!m)return false;M[q]=m==1?255:0;M[q+1]=m==3?120:0;M[q+2]=m==4?40:0;M[q+3]=0;return true}
export const bersihR=k=>licin(7,17,dR[k]);
// mercu tanda yang dibina khas [x,z,jejari,tinggi] setempat kota
export const KEMBAR=[[-64,33],[18,-37]];export const MENARA={kl:[[-64,33,24,452],[18,-37,24,452],[-916,557,18,421],[-1254,1792,44,678]],penang:[],ipoh:[]};
// ---------- raster bangunan dan pokok bandar
export function sediaKota(MN=MENARA){for(const id in KOTA){const K=KOTA[id];K.rw=Math.ceil((K.kt[2]-K.kt[0])/RS)+1;K.rh=Math.ceil((K.kt[3]-K.kt[1])/RS)+1;K.ras=new Uint8Array(K.rw*K.rh);for(const b of K.b){const[h,b0,r]=b;let ar=0;for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length];ar+=a[0]*c[1]-c[0]*a[1]}ar=Math.abs(ar)/2;const sd=cincang(r[0][0]*10|0,r[0][1]*10|0,3);let t=h;if(h==5||h==8||h<=0)t=b0+(id=='kl'?(ar>1400?16+22*sd:ar>500?10+11*sd:7+5*sd):ar>900?9+9*sd:7+3.4*sd);b.push(t,sd,ar);if(b0<5)isiRas(K,r,klem(Math.ceil(t/2),1,255))}for(const[x,z,r,h]of MN[id]||[]){const P=[];for(let i=0;i<20;i++)P.push([x+K.o[0]+Math.cos(i*.314)*r,z+K.o[1]+Math.sin(i*.314)*r]);isiRas(K,P,klem(h/2,1,255))}}
  const kosong=(x,z)=>!bangunanDi(x,z)&&!bangunanDi(x+2.5,z)&&!bangunanDi(x-2.5,z)&&!bangunanDi(x,z+2.5)&&!bangunanDi(x,z-2.5)&&!diRaya(x,z,1e9,0,2.2)&&tinggi[idxT(x,z)]>2;
  for(const id in KOTA){const K=KOTA[id],[x0,z0,x1,z1]=K.kt,sp=id=='kl'?15:14;for(let x=x0+8;x<x1-8;x+=sp)for(let z=z0+8;z<z1-8;z+=sp){const a=x+sp*.8*cincang(x|0,z|0,1),b=z+sp*.8*cincang(x|0,z|0,2),m=mK[idxT(a,b)],r=cincang(a|0,b|0,5),p=m==3?.92:m==2?.42:m==1?.13+.28*Math.max(0,hingar(x/140,z/140)+.2):0;if(r<p&&kosong(a,b))TANAM.push([a,b,cincang(a|0,b|0,6)<.72?1:id=='penang'&&r<.05?3:2,.42+.4*cincang(a|0,b|0,7)])}}
  // pokok di tepi jalan utama
  const c={};for(const e of RUAS){if(!e.kota||e.k<2||e.L<30)continue;for(let s=12;s<e.L-10;s+=19){pada(e,s,c);if(c.y>ARAS+.3||cincang(c.x|0,c.z|0,8)<.45)continue;const d=cincang(c.x|0,c.z|0,9)<.5?1:-1,x=c.x+c.dz*d*(c.a+2.7),z=c.z-c.dx*d*(c.a+2.7);if(kosong(x,z)||!bangunanDi(x,z)&&!diRaya(x,z,1e9,0,.9))TANAM.push([x,z,1,.34+.2*cincang(x|0,z|0,3)])}}}
// ---------- GPS: laluan terpantas
const arah=(e,d,f)=>{};
export function ruasDekat(x,z,y=1e9,yaw=null,mx=400){let b=null,bd=1e9;const R=Math.ceil(mx/SL);for(let r=0;r<=R;r++){for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(a),Math.abs(c))!=r)continue;const L=peti.get(kn(x+a*SL,z+c*SL));if(!L)continue;for(let q=0;q<L.length;q+=2){const e=RUAS[L[q]],i=L[q+1],x0=e.X[i],z0=e.Z[i],dx=e.X[i+1]-x0,dz=e.Z[i+1]-z0,l2=dx*dx+dz*dz||1,t=klem(((x-x0)*dx+(z-z0)*dz)/l2),d=Math.hypot(x-x0-dx*t,z-z0-dz*t),yy=e.Y[i]+(e.Y[i+1]-e.Y[i])*t;let w=Math.max(0,d-e.A[i]*.9)+d*.05+(y<1e8?Math.abs(yy-y)*6:yy*.2);if(yaw!==null&&e.o){const k=(dx*Math.sin(yaw)+dz*Math.cos(yaw))/Math.sqrt(l2);w+=(1-k)*9}if(w<bd){bd=w;b={e,i,t,s:e.S[i]+Math.sqrt(l2)*t,d}}}}if(b&&bd<(r-1)*SL)break}return b}
export function rute(A,B){/* A,B: {e,s}; yaw awal A.yaw */const n=SIMPANG.length,g=new Float64Array(n).fill(1e18),pr=new Array(n),Q=[];const tam=(v,i,p)=>{if(v<g[i]){g[i]=v;pr[i]=p;Q.push([v,i]);let c=Q.length-1;while(c){const u=c-1>>1;if(Q[u][0]<=Q[c][0])break;[Q[u],Q[c]]=[Q[c],Q[u]];c=u}}},amb=()=>{const t=Q[0],e=Q.pop();if(Q.length){Q[0]=e;let c=0;for(;;){let l=2*c+1;if(l>=Q.length)break;if(l+1<Q.length&&Q[l+1][0]<Q[l][0])l++;if(Q[c][0]<=Q[l][0])break;[Q[c],Q[l]]=[Q[l],Q[c]];c=l}}return t};
  const v=e=>(e.laju||KELAS[e.k].v)*(e.o?1:.9),eA=A.e,eB=B.e;let terus=null;if(eA==eB&&(B.s>=A.s||!eA.o))terus=[[eA,B.s>=A.s?1:-1,A.s,B.s]];const pus=A.yaw!=null&&!eA.o?(()=>{const c=pada(eA,A.s,{});return c.dx*Math.sin(A.yaw)+c.dz*Math.cos(A.yaw)})():0;
  if(terus&&Math.abs(B.s-A.s)<400)return terus;tam((eA.L-A.s)/v(eA)+(pus<-.3?25:0),eA.nb,[eA,1,A.s,eA.L,-1]);if(!eA.o)tam(A.s/v(eA)+(pus>.3?25:0),eA.na,[eA,-1,A.s,0,-1]);let best=1e18,bp=null;
  while(Q.length){const[d,i]=amb();if(d>g[i]+1e-9)continue;if(d>=best)break;const N_=SIMPANG[i],dt=pr[i];for(const[ei,dr]of N_.k){const e=RUAS[ei];if(dt&&dt[0]==e&&dt[1]==-dr&&N_.k.length>1)continue;let bl=0;if(dt){/* kos membelok */const a=dt[0],q=dt[1]>0?a.n-2:1,w=dt[1]>0?a.n-1:0,ax=a.X[w]-a.X[q],az=a.Z[w]-a.Z[q],r=dr>0?0:e.n-1,t=dr>0?1:e.n-2,bx=e.X[t]-e.X[r],bz=e.Z[t]-e.Z[r],c=(ax*bx+az*bz)/(Math.hypot(ax,az)*Math.hypot(bx,bz)||1);bl=c<-.5?14:(1-c)*2.4}
      if(e==eB){const s=dr>0?B.s:e.L-B.s,t=d+bl+s/v(e);if(t<best){best=t;bp=[e,dr,dr>0?0:e.L,B.s,i]}}tam(d+bl+e.L/v(e)+(e.tol?4:0),dr>0?e.nb:e.na,[e,dr,dr>0?0:e.L,dr>0?e.L:0,i])}}
  if(!bp)return terus;const o=[bp];let i=bp[4];while(i>=0&&i!=null){const p=pr[i];if(!p)break;o.push(p);i=p[4]}return o.reverse()}
// titik pemanduan di tengah lorong kiri, selekoh dibulatkan
export function titikRute(R){const c={},P=[];for(let k=0;k<R.length;k++){const[e,d,s0,s1]=R[k],L=Math.abs(s1-s0),n=Math.max(1,Math.round(L/6)),vt=e.laju||KELAS[e.k].v;let lm=0;const nx=R[k+1];for(let i=k&&L>9?0:0;i<=n;i++){const s=campur(s0,s1,i/n);if(R.length>1&&n>2&&(k&&i==0||nx&&i==n))continue;pada(e,s,c);const u=lorong(e,s,d,lm);P.push({x:c.x+c.dz*u,z:c.z-c.dx*u,y:c.y,v:e.tol&&kembang(e,s)>.5?7:vt,e:e.i,s})}}
  if(P.length<4)return P;for(let k=0;k<3;k++){const q=P.map((p,i)=>i&&i<P.length-1&&!(RUAS[p.e].tol&&kembang(RUAS[p.e],p.s)>.05)?[(P[i-1].x+2*p.x+P[i+1].x)/4,(P[i-1].z+2*p.z+P[i+1].z)/4]:[p.x,p.z]);P.forEach((p,i)=>{p.x=q[i][0];p.z=q[i][1]})}return P.filter((p,i)=>!i||Math.hypot(p.x-P[i-1].x,p.z-P[i-1].z)>.5)}
