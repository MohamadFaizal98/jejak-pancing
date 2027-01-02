// solatJ.js — wuduk di paip masjid dan solat berjemaah: gerakan badan penuh (IK), imam di hadapan, saf lelaki dan perempuan berasingan.
import * as T from 'three';
import {klem,licin,campur} from './dunia.js';
import {silinder} from './binaan.js';
import {el,tekan} from './ui.js';
import {NAMA} from './solat.js';
import {kopiah,warnai,pakai} from './orang.js';
import {bajuMelayu,BAJU_M} from './melayu.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),a=V(),b=V(),c=V(),d=V(),px=V(),qi=new T.Quaternion(),PI=Math.PI;
// Setiap gaya: pinggul [y,f], condong badan P (pinggul) Q (tulang belakang), tengkuk N, pusing kepala Y, buku lali K [x,y,f], lutut L [y,f], tapak kaki F,
// pergelangan tangan kanan R dan kiri I [ke tengah x, y, f], siku S [sisi,y,f], arah jari JR/JI dan tapak TR/TI [x,y,f]. x positif = ke sisi tangan itu sendiri.
const G0={p:[1,0],P:0,Q:.02,N:.30,Y:0,K:[.115,.085,-.03],L:[0,1],F:0,R:[.045,1.145,.215],I:[.035,1.10,.185],S:[.8,-.55,-.15],JR:[-1,.10,.05],JI:[-1,.16,.05],TR:[0,0,-1],TI:[0,0,-1],kp:0,wk:0};
const gy=o=>({...G0,...o}),sama=(k,t,j,o)=>gy({R:k,I:k,JR:j,JI:j,TR:t,TI:t,...o});
export const GAYA={
  qiyam:G0,
  tegak:sama([.235,.845,.03],[-1,0,0],[0,-1,.06],{S:[.4,-.2,-.9]}),
  takbir:sama([.205,1.475,.08],[0,0,1],[0,1,0],{N:.12,S:[.75,-.65,-.1]}),
  rukuk:sama([.135,.545,.045],[0,-.25,-1],[0,-1,.18],{p:[.975,-.17],P:.88,Q:.62,N:-.28,S:[.9,.1,-.3]}),
  sujud:sama([.20,.05,.68],[0,-1,0],[-.06,-.05,1],{p:[.535,.30],P:1.46,Q:1.0,N:-.50,K:[.12,.115,-.09],L:[-.75,.75],F:1.15,S:[.85,.35,-.35]}),
  duduk:sama([.125,.235,.20],[0,-1,-.05],[-.05,-.22,1],{p:[.235,-.12],P:.04,Q:.04,N:.34,K:[.13,.075,-.15],L:[-.05,1],F:2.45,S:[.55,-.35,-.6]}),
  doa:sama([.075,.70,.20],[.1,.55,-.9],[-.16,.85,.45],{p:[.235,-.12],P:.03,Q:.06,N:.30,K:[.13,.075,-.15],L:[-.05,1],F:2.45,S:[.7,-.7,-.1]}),
  qunut:sama([.085,1.24,.32],[.1,.60,-.8],[-.14,.80,.5],{N:.22,S:[.7,-.7,-.1]}),
  // wuduk: berdiri condong ke paip
  air:sama([.055,.77,.42],[-.35,1,0],[-.35,-.25,1],{p:[.985,-.10],P:.34,Q:.34,N:.20,S:[.7,-.6,-.4]}),
  muka:sama([.065,-.12,.155],[-.15,.1,-1],[-.22,1,-.05],{p:[.985,-.10],P:.30,Q:.30,N:.18,kp:1,S:[.8,-.7,.2]}),
  mulut:gy({p:[.985,-.10],P:.30,Q:.28,N:.14,kp:1,R:[.055,-.125,.165],I:[.16,-.55,.28],JR:[-.45,.9,-.1],TR:[-.1,.1,-1],JI:[-.3,-.1,1],TI:[0,1,0],S:[.8,-.7,.2]}),
  lenganR:gy({p:[.985,-.10],P:.34,Q:.34,N:.22,R:[.02,.80,.44],I:[-.10,.90,.27],JR:[-.1,-.45,1],TR:[-1,.3,0],JI:[-1,-.2,.2],TI:[0,-1,0],S:[.8,-.4,-.5]}),
  lenganL:gy({p:[.985,-.10],P:.34,Q:.34,N:.22,I:[.02,.80,.44],R:[-.10,.90,.27],JI:[-.1,-.45,1],TI:[-1,.3,0],JR:[-1,-.2,.2],TR:[0,-1,0],S:[.8,-.4,-.5]}),
  kepala:sama([.085,.135,-.005],[0,-1,-.1],[-.55,.25,-.7],{p:[1,-.03],P:.10,Q:.16,N:.18,kp:1,S:[1,.15,.3]}),
  telinga:sama([.125,-.055,.03],[-1,0,0],[0,1,-.25],{p:[1,-.03],P:.10,Q:.16,N:.18,kp:1,S:[1,-.1,.2]}),
  kaki:sama([.085,.25,.33],[-.5,-.6,-.2],[-.35,-.75,.5],{p:[.70,-.20],P:.92,Q:.72,N:.10,K:[.125,.085,.17],L:[.35,1],S:[.9,-.1,-.3]})
};
GAYA.salamR=gy({...GAYA.duduk,Y:-1.12,N:.05});GAYA.salamL=gy({...GAYA.duduk,Y:1.12,N:.05});
const KU=Object.keys(G0),cam=(o,A,B,t)=>{for(const k of KU){const x=A[k],y=B[k];if(Array.isArray(x)){const r=o[k]||(o[k]=[]);for(let i=0;i<x.length;i++)r[i]=x[i]+(y[i]-x[i])*t}else o[k]=x+(y-x)*t}return o};
const U0={},rot=(o,p,s)=>{o.getWorldQuaternion(q2);q2.premultiply(q1.setFromAxisAngle(p,s));o.parent.getWorldQuaternion(q3).invert();o.quaternion.copy(q3.multiply(q2));o.updateMatrixWorld(true)},q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion();
// letak badan W di h{x,y,z,yaw} mengikut gaya v
export function gaya(W,h,v,dt,t=0){const g=W.g,S=W.isi.position,cy=Math.cos(h.yaw),sy=Math.sin(h.yaw);W.main('diri',.2,.7);S.set(0,0,0);g.position.set(h.x,h.y,h.z);g.rotation.set(0,h.yaw,0,'YXZ');W.kira(dt);g.updateMatrixWorld(true);const Pv=W.tl.Pelvis||W.tl.L_Thigh;Pv.getWorldPosition(a);if(W.y0===undefined){/* tinggi pinggul semasa berdiri tegak, diukur tanpa campuran gerakan lain */const k0=W.kini;W.mx.stopAllAction();W.kini=null;W.main('diri',0);W.kira(0);g.updateMatrixWorld(true);Pv.getWorldPosition(a);W.y0=a.y-h.y}const y0=W.y0,k=y0/.95;
  const ke=(o,x,y,f)=>o.set(h.x+(cy*x+sy*f)*k,h.y+y*k,h.z+(-sy*x+cy*f)*k),ar=(o,x,y,f)=>o.set(cy*x+sy*f,y,-sy*x+cy*f);
  g.rotation.set(v.P,h.yaw,0,'YXZ');g.updateMatrixWorld(true);Pv.getWorldPosition(a);ke(b,0,v.p[0]*.95,v.p[1]).sub(a).applyQuaternion(qi.copy(g.quaternion).invert());S.copy(b);g.updateMatrixWorld(true);
  px.set(cy,0,-sy);const nf=Math.sin(t*1.5)*.008;if(v.Q)W.condong(px,v.Q+nf);/* condong mengekalkan kepala: kembalikan supaya kepala mengikut badan */if(v.Q){const n=W.tl.Neck;if(n)rot(n,px,v.Q)}if(v.N)W.dongak(px,v.N);if(Math.abs(v.Y)>.01){ar(c,0,Math.cos(v.P+v.Q),Math.sin(v.P+v.Q));for(const n of['Neck','Head'])if(W.tl[n])rot(W.tl[n],c,v.Y/2)}
  for(const[s,m]of[['R',-1],['L',1]]){ke(a_,m*v.K[0],v.K[1],v.K[2]);W.ikKaki(s,a_,ar(c_,m*.10,v.L[0],v.L[1]),v.F-v.P,px.set(cy,0,-sy))}
  W.tl.Head?.getWorldPosition(h_);for(const[s,m,H,J,Tp]of[['R',-1,v.R,v.JR,v.TR],['L',1,v.I,v.JI,v.TI]]){ke(a_,m*H[0],H[1],H[2]);if(v.kp>0){c_.set(h_.x+(cy*m*H[0]+sy*H[2])*k,h_.y+H[1]*k,h_.z+(-sy*m*H[0]+cy*H[2])*k);a_.lerp(c_,v.kp)}if(h.gosok)a_.y+=Math.sin(t*9+m)*.018,a_.x+=cy*Math.cos(t*9)*.014*m,a_.z-=sy*Math.cos(t*9)*.014*m;W.ik(s,a_,ar(c_,m*v.S[0],v.S[1],v.S[2]));W.tala(s,ar(j_,m*J[0],J[1],J[2]),ar(t_,m*Tp[0],Tp[1],Tp[2]))}}
const a_=V(),c_=V(),h_=V(),j_=V(),t_=V();
// susunan langkah -> gaya pada sebarang masa; makmum mengikut imam dengan kelewatan kecil
class Turutan{constructor(L){this.L=L;let t=0;for(const s of L){s.a=t;t+=s.t}this.n=t}
  di(t){const L=this.L;let i=0;while(i<L.length-1&&t>=L[i+1].a)i++;return i}
  nilai(t,o={}){const i=this.di(t),s=this.L[i],p=this.L[Math.max(0,i-1)],u=licin(0,s.m||1.05,t-s.a);return cam(o,GAYA[p.g],GAYA[s.g],u)}}
const lapisan=(tajuk,F)=>{const o={tx:el('span',{},''),bar:el('i',{})};o.e=el('div',{id:'babak',cls:'solat'},el('div',{cls:'bbT'},el('b',{},tajuk),o.tx,el('em',{},o.bar)),tekan(el('button',{type:'button'},F.b||'Langkau'),F.f));document.body.append(o.e);document.body.classList.add('babak');
  let x0=null;o.e.style.pointerEvents='auto';o.e.style.touchAction='none';o.e.addEventListener('pointerdown',q=>{if(q.target==o.e){x0=[q.clientX,q.clientY];o.e.setPointerCapture?.(q.pointerId)}});o.e.addEventListener('pointermove',q=>{if(!x0)return;F.g(q.clientX-x0[0],q.clientY-x0[1]);x0=[q.clientX,q.clientY]});for(const n of['pointerup','pointercancel'])o.e.addEventListener(n,()=>x0=null);return o};
class Adegan{
  asas(G,m,tajuk){this.G=G;this.m=m;this.t=0;this.ly=0;this.lp=0;const P=G.pl;if(G.pc.s!='simpan')G.pc.pegang(false);if(P.rehat)G.rumah.bangun();this.mod=G.mod;G.mod='tp';this.ui=lapisan(tajuk,{f:()=>this.tamat(),g:(x,y)=>{this.ly-=x*.006;this.lp=klem(this.lp+y*.004,-.35,.6)}});this.topi=P.w.topi?.visible}
  badan(h){const G=this.G,P=G.pl;P.v.set(0,0,0);P.rehat={s:{j:'solat'},mj:this.m,x:h.x,z:h.z,y:h.y,lt:h.y,yaw:h.yaw,b:h.b||[h.x,h.z],t:0,gerak:(W,dt)=>{if(W.topi)W.topi.visible=false;if(W.tl.Head)W.tl.Head.scale.setScalar(1);h.gosok=this.gosok;gaya(W,h,this.v,dt,this.t)}};P.p.set(h.x,h.y,h.z);this.h=h}
  tulis(s,f){if(this.ui.tx.textContent!=s)this.ui.tx.textContent=s;this.ui.bar.style.transform=`scaleX(${klem(f)})`}
  // kamera kekal di dalam binaan
  lihat(x,y,z,tx,ty,tz,fov){const k=this.G.R.kam;k.position.set(x,y,z);k.lookAt(tx,ty,tz);k.fov=fov;k.updateProjectionMatrix()}
  lepas(){const G=this.G,P=G.pl;this.habis=true;G.bakar=null;G.mod=this.mod;this.ui.e.remove();document.body.classList.remove('babak');if(P.w.tl.Head)P.w.tl.Head.scale.setScalar(1);if(P.w.topi)P.w.topi.visible=this.topi!==false}}
// ---------- wuduk
const WUDUK=[['air','Basuh kedua-dua tapak tangan',2.6,1],['mulut','Berkumur dan membersihkan hidung',2.4],['air','',.9,1],['muka','Membasuh muka',2.6,1],['air','',.8,1],['lenganR','Membasuh tangan kanan hingga ke siku',2.6,1],['lenganL','Membasuh tangan kiri hingga ke siku',2.6,1],['kepala','Menyapu kepala',2.0],['telinga','Menyapu telinga',1.7],['kaki','Membasuh kaki hingga ke buku lali',3.6,1],['qunut','Doa selepas wuduk',3.2]];
export class Wuduk extends Adegan{
  constructor(G,m){super();this.asal=G.masjid.di==m?[G.pl.p.x,G.pl.p.z]:null;this.asas(G,m,'Mengambil wuduk');const M=G.masjid,p=m.wud,[x,z]=M.W(m,...p.diri),yaw=m.yaw+p.a+PI;let s0='';this.T=new Turutan(WUDUK.map(([g,c,t,s])=>({g,t,s,c:s0=c||s0,m:.7})));this.v=this.T.nilai(0);this.badan({x,z,y:m.y+.004,yaw});
    // aliran air dari paip ke takung
    const[ax,az]=M.W(m,...p.paip);this.ar=V(ax,m.y+.80,az);const mt=new T.MeshStandardMaterial({color:0xdff2f6,transparent:true,opacity:.7,roughness:.08,metalness:0,depthWrite:false});this.air=new T.Mesh(silinder(.009,.014,.62,0,-.31,0,0,0,8),mt);this.air.position.copy(this.ar);this.air.visible=false;G.R.ad2.add(this.air);this.sb=0;G.bunyi.klik(.2)}
  kemas(dt){this.t+=dt;const G=this.G,Q=this.T,i=Q.di(this.t),s=Q.L[i],A=G.alam;this.v=Q.nilai(this.t,this.v);this.gosok=!!s.s&&this.t-s.a>.55;const on=i<Q.L.length-1&&s.g!='kepala'&&s.g!='telinga';this.air.visible=on;if(on){this.air.scale.set(1+.15*Math.sin(this.t*31),1,1+.15*Math.cos(this.t*27));if((this.sb-=dt)<0){this.sb=.09+.05*Math.random();G.bunyi.hingus({f:2300+900*Math.random(),f2:1500,q:.8,t:.22,v:.030,at:.04});if(s.s&&Math.random()<.16)G.bunyi.main('kocak',.10,{r:1.35});for(let n=0;n<2;n++)A.tambah({p:[this.ar.x,this.ar.y-.60,this.ar.z],v:[(Math.random()-.5)*.7,.5+Math.random()*.5,(Math.random()-.5)*.7],g:-6,t:.28,t0:0,s:.010,s1:.7,c:[.75,.85,.9].map(v=>v*(.25+.75*A.siang)),a:.5,j:1})}}this.tulis(s.c,this.t/Q.n);if(this.t>=Q.n)this.tamat()}
  kamera(){const h=this.h,tg=innerHeight>innerWidth,y=h.yaw+PI-.95+.30*this.t/this.T.n+this.ly,r=tg?2.5:2.05;this.lihat(h.x+Math.sin(y)*r,h.y+1.55+this.lp,h.z+Math.cos(y)*r,h.x+Math.sin(h.yaw)*.22,h.y+(tg?.85:.92),h.z+Math.cos(h.yaw)*.22,tg?60:50)}
  tamat(){if(this.habis)return;const G=this.G;this.air.removeFromParent();this.air.geometry.dispose();this.lepas();G.rumah.bangun();G.wuduk=true;G.kamYaw=G.pl.yaw=this.h.yaw+PI;const q=this.asal;if(q)G.gelap(()=>{if(G.bakar||G.babak||G.kend)return;G.pl.letak(q[0],q[1],this.m.yaw+this.m.kib);G.pl.p.y=this.m.y;G.kamYaw=G.pl.yaw;G.kamPitch=-.12});G.ui.pesan(q?'Wuduk selesai.':'Wuduk selesai. Masuk ke dalam untuk solat.',4)}}
// ---------- solat
const RAKAAT={Subuh:2,Zohor:4,Asar:4,Maghrib:3,Isyak:4};
export function turutanSolat(nm,n){const L=[],t=(g,c,t,r,x)=>L.push({g,c,t,r,...x});t('tegak','Meluruskan saf dan berniat',2.2,1);t('takbir','Takbiratul ihram',1.7,1);for(let r=1;r<=n;r++){t('qiyam','Berdiri, membaca Al-Fatihah',r==1?5.5:3.8,r);t('rukuk','Rukuk',2.9,r);t('tegak','Iktidal',1.9,r);if(nm=='Subuh'&&r==2)t('qunut','Doa qunut',4,r);t('sujud','Sujud',3,r,{m:1.35});t('duduk','Duduk antara dua sujud',2.1,r);t('sujud','Sujud',2.9,r);if(r==n)t('duduk','Tahiyat akhir',4.6,r);else if(r==2)t('duduk','Tahiyat awal',3.4,r)}t('salamR','Salam ke kanan',2.0,n);t('salamL','Salam ke kiri',2.2,n,{m:1.3});t('doa','Berdoa selepas solat',4.2,n);return new Turutan(L)}
// waktu solat yang sedang berjalan, atau null
export function waktuKini(S){const w=S.hariIni(),t=S.masa();let k=-1;for(let i=0;i<6;i++)if(t>=w[i])k=i;if(k<0)k=5;if(k==1){if(t>w[1]+28*6e4&&t<w[2]-10*6e4)return{nm:'Duha',n:2,sunat:true};return null}const nm=NAMA[k],id=nm+new Date(w[0]).toDateString();if(S.sudah==id)/* sudah solat fardu waktu ini */return k==0||k==3?null:{nm:'',n:2,sunat:true};return{nm,id,n:RAKAAT[nm]}}
export class SolatJemaah extends Adegan{
  constructor(G,m,w){super();const M=G.masjid,P=G.pl,wn=G.tetap.watak==3,k=m.yaw+m.kib,nx=Math.sin(m.kib),nz=Math.cos(m.kib);this.w=w;this.wn=wn;
    const s=G.orang.s,ada=!w.sunat&&(s?.pk||s?.bd)?.mj==m?G.orang.o.filter(o=>o.sah!==false&&(o.t=='jalan'||o.t=='sembang'||o.t=='budaya')&&!(o.sb>0)):[],LL=ada.filter(o=>o.m!=3),PP=ada.filter(o=>o.m==3),imam=LL.length?LL.find(o=>o.w.kop)||LL[0]:null;
    this.asas(G,m,`Solat ${w.sunat?'sunat ':''}${w.nm}${imam?' berjemaah':''}`.trim());
    // imam di hadapan mihrab; baris makmum berserenjang dengan kiblat di belakangnya
    const im=M.saf0(m),ti=im[0]*nx+im[1]*nz,ui=im[0]*nz-im[1]*nx,br=M.baris(m),dp=br.filter(q=>q.t>m.tT+.35&&q.t<ti-1.02),bk=br.filter(q=>q.t<m.tT-.98),urut=B=>B.flatMap(q=>[...q.p].sort((x,y)=>Math.abs(x[2]-ui)-Math.abs(y[2]-ui)).slice(0,7));const duduk=imam?[]:G.orang.o.filter(o=>o.sila==m),lapang=q=>{const[x,z]=M.W(m,q[0],q[1]);return!duduk.some(o=>Math.hypot(o.x-x,o.z-z)<.62)},A=urut(dp).filter(lapang),B=urut(bk).filter(lapang);
    const h=q=>{const[x,z]=M.W(m,q[0],q[1]);return{x,z,y:m.y+.012,yaw:k}},saya=wn?B.shift()||A.shift():A.shift()||im;this.J=[];this.depan=saya[0]*nx+saya[1]*nz>m.tT;
    for(const o of ada){const q=o==imam?im:o.m==3?B.shift():A.shift();if(!q)continue;const H=h(q);this.J.push({o,h:H,l:o==imam?0:.28+.5*Math.random(),v:{}});if(!o.ta){o.ta=o.t;o.t='jalan'}Object.assign(o,{sj:3,ada:true,dlm:0,rt:null,sp:[H.x,H.z],wn:o.m==3,sila:m,sm:0,sk2:undefined,sol:true,x:H.x,z:H.z,y:H.y,yaw:k,diam:9});if(o.w.topi){o.tp0=o.w.topi.visible;o.w.topi.visible=false}}
    if(imam)for(const o of G.orang.o)if(!o.sol&&o.sila==m){o.sila=null;o.sj=5;o.rt=null;o.sp=null}
    this.kp=[];if(!wn)G.masjid.berbaju(true);else this.telekung(P.w);for(const{o}of this.J)o.m==3?this.telekung(o.w):this.kp.push(bajuMelayu(o.w,o.m,BAJU_M[(o.i*3+1)%BAJU_M.length],o.i,{kop:o.i%3?0x17171a:0xf1efe8}))
    this.Q=turutanSolat(w.nm,w.n);this.l=imam?.32:0;this.v=this.Q.nilai(0);this.badan({...h(saya),b:M.W(m,saya[0],saya[1])});const[ix,iz]=M.W(m,...im);this.im=imam?[ix,iz]:null;G.solat.main&&G.solat.henti();/* kamera di sisi yang lapang: jauh dari pintu dan dinding */{const r=3.2,e=m.pt*PI/2,d=s=>{const y=k+PI+s*.75,x=saya[0]+Math.sin(y-m.yaw)*r,z=saya[1]+Math.cos(y-m.yaw)*r,a=m.w/2-.55;return Math.hypot(klem(x,-a,a)-Math.sin(e)*m.w/2,klem(z,-a,a)-Math.cos(e)*m.w/2)-2*Math.hypot(x-klem(x,-a,a),z-klem(z,-a,a))};this.sd=d(1)>d(-1)?1:-1}}
  kemas(dt){this.t+=dt;const G=this.G,Q=this.Q,t=this.t,i=Q.di(t),s=Q.L[i];this.v=Q.nilai(t-this.l,this.v);if(i!=this.i0){this.i0=i;if(i)G.bunyi.hingus({f:900,f2:420,q:.7,t:.45,v:.045,at:.12})}
    this.tulis(s.g=='doa'?s.c:`Rakaat ${s.r} daripada ${this.w.n}  ·  ${s.c}`,t/Q.n);if(t>=Q.n)this.tamat()}
  // telekung putih semasa solat; warna pakaian asal dikembalikan selepas itu
  telekung(w){w.isi.traverse(o=>{if(o.isMesh&&o.name.startsWith('aksesori')&&o.visible){o.visible=false;this.kp.push(()=>{o.visible=true})}});const u=w.warna;if(u){const L=['uA','uB'].map(k=>[u[k].value,u[k].value.clone()]);for(const[c]of L)c.set(0xe9e9e4);u.uT.value=1;this.kp.push(()=>{for(const[c,o]of L)c.copy(o);u.uT.value=0});return}const M=[];w.isi.traverse(o=>{if(o.isMesh)M.push([o,o.material])});warnai(w,3);pakai(w,0xe9e9e4,0xe9e9e4,0xe9e9e4,0xffffff);w.warna.uT.value=1;this.kp.push(()=>{for(const[o,m]of M){if(o.material!=m)o.material.dispose();o.material=m}delete w.warna})}
  // kopiah semasa solat sahaja; muncung topi asal dikembalikan selepas itu
  songkok(w,c){if(w.kop)return;const L=[];w.isi.traverse(o=>{if(o.isMesh&&o.material.name=='head')L.push([o,o.geometry])});kopiah(w,c,c<0x800000?.092:.080);this.kp.push(()=>{w.kop.geometry.dispose();w.kop.material.dispose();w.kop.removeFromParent();w.kop=null;for(const[o,g]of L)o.geometry=g})}
  // dipanggil oleh orang.js bagi setiap makmum
  gerak(o,dt){const j=this.J.find(j=>j.o==o);if(!j)return;this.Q.nilai(this.t-j.l,j.v);gaya(o.w,j.h,j.v,Math.min(.1,dt),this.t+o.i)}
  kamera(dt){const h=this.h,m=this.m,M=this.G.masjid,tg=innerHeight>innerWidth,u=this.t/this.Q.n;const sd=this.sd,y=h.yaw+PI+sd*(.95-.55*u)+this.ly,r=tg?3.6:3.1,mx=this.im&&!this.wn?.35:.12,fx=h.x+(this.im&&!this.wn?(this.im[0]-h.x)*mx:Math.sin(h.yaw)*.4),fz=h.z+(this.im&&!this.wn?(this.im[1]-h.z)*mx:Math.cos(h.yaw)*.4);
    const[p,q]=M.ke(m,fx+Math.sin(y)*r,fz+Math.cos(y)*r),a=m.w/2-.55,nx=Math.sin(m.kib),nz=Math.cos(m.kib);/* kekal di bahagian saf sendiri: tidak melintas tirai */let p1=klem(p,-a,a),q1=klem(q,-a,a);const t=p1*nx+q1*nz,had=this.depan?Math.max(0,m.tT+.3-t):Math.min(0,m.tT-.3-t);p1+=nx*had;q1+=nz*had;const[x,z]=M.W(m,klem(p1,-a,a),klem(q1,-a,a));this.lihat(x,h.y+1.95+this.lp,z,fx,h.y+.72,fz,tg?66:56)}
  tamat(){if(this.habis)return;const G=this.G;for(const{o}of this.J){o.sol=false;if(o.w.topi&&o.tp0!==undefined)o.w.topi.visible=o.tp0;o.w.g.rotation.set(0,o.yaw,0);o.w.isi.position.set(0,0,0)}const penuh=this.t>=this.Q.n;for(const f of this.kp)f();this.lepas();G.rumah.bangun();G.masjid.duduk();if(penuh){G.hidup.tenaga=Math.min(100,G.hidup.tenaga+15);G.inv.stat.solat=(G.inv.stat.solat||0)+1;if(this.w.id)G.solat.sudah=this.w.id;G.ui.pesan(`${this.w.sunat?`Solat sunat ${this.w.nm}`.trim():'Solat '+this.w.nm} selesai. Badan terasa segar dan tenang.`,5);G.simpan()}}}
