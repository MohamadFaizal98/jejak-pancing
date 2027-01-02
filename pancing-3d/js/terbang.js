// terbang.js — penerbangan antara Semenanjung dengan Sabah dan Sarawak: pemain duduk di tepi tingkap, kemudian kapal terbang dilihat dari luar.
// Wilayah baharu dimuat dengan memuat semula permainan, jadi hanya satu dunia berada dalam ingatan telefon.
import * as T from 'three';
import {Himpun,kotak,silinder,loft} from './binaan.js';
import {SEMUA_L,BOR,klem,licin,tinggiDi} from './dunia.js';
import {el,tekan} from './ui.js';
import {GAMBAR,TITIK,LP,TP} from './peta.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),a=V(),b=V(),S=(c,r=.7,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,...x});
export const TAYAR=3.62;// tinggi pusat badan pesawat di atas tanah
const JR=1.95,LANTAI=-.62;// jejari badan pesawat, aras lantai kabin
function plat(titik,tebal){// sayap: poligon atas [x,y,z] ditebalkan
  const n=titik.length,p=[],I=[];for(const s of[1,-1])for(const q of titik)p.push(q[0],q[1]+s*tebal*(q[3]??1),q[2]);for(let i=1;i<n-1;i++){I.push(0,i,i+1,n,n+i+1,n+i)}for(let i=0;i<n;i++){const j=(i+1)%n;I.push(i,n+i,j,j,n+i,n+j)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(I);const h=g.toNonIndexed();h.computeVertexNormals();h.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(h.attributes.position.count*2),2));h.setIndex([...Array(h.attributes.position.count).keys()]);return h}
const bulat=(r,z,y=0,n=11)=>({z,p:Array.from({length:n},(_,i)=>{const t=i/(n-1)*Math.PI;return[Math.sin(t)*r,y-Math.cos(t)*r]})});
function kulit(){// jalur, tingkap dan nama syarikat pada sisi badan (u: hujung ke hidung, v: bawah ke atas)
  const c=document.createElement('canvas');c.width=2048;c.height=512;const g=c.getContext('2d');g.fillStyle='#f3f4f1';g.fillRect(0,0,2048,512);g.fillStyle='#0f6b52';g.fillRect(0,320,2048,34);g.fillStyle='#ff9f2e';g.fillRect(0,358,2048,12);g.fillStyle='#d6dad8';g.fillRect(0,400,2048,112);
  for(let i=0;i<52;i++){const x=300+i*28;g.fillStyle='#8f9a9c';g.beginPath();g.roundRect(x-1,229,15,25,6);g.fill();g.fillStyle='#16242c';g.beginPath();g.roundRect(x+1,231,11,21,5);g.fill()}
  g.fillStyle='#0f6b52';g.font='700 92px "Barlow Condensed",sans-serif';g.fillText('JEJAK AIR',1130,196);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
// roda pendaratan: tiang, tayar berkembar dan penutup
function modelTayar(){const g=new Himpun(),b=S(0xb9c0c4,.4,{metalness:.6}),k=S(0x121314,.9),r=S(0xd2d6d8,.35,{metalness:.7});for(const[x,z,R,w]of[[0,12.2,.42,.26],[-2.9,-1.4,.6,.42],[2.9,-1.4,.6,.42]]){const y=-TAYAR+R,a=x?-1.0:-1.6;g.t(b,silinder(.10,.12,a-y,x,(a+y)/2,z,0,0,10),silinder(.06,.06,w*3.2,x,y,z,0,Math.PI/2,8));for(const s of[-1,1])g.t(k,silinder(R,R,w,x+s*w*.95,y,z,0,Math.PI/2,20)),g.t(r,silinder(R*.5,R*.5,w+.03,x+s*w*.95,y,z,0,Math.PI/2,14));if(!x)g.t(S(0xf3f4f1,.4),kotak(.05,.7,1.3,-.55,-2.05,z,0,0,-.2),kotak(.05,.7,1.3,.55,-2.05,z,0,0,.2))}return g.siap()}
export function modelLuar(roda){const g=new Himpun(),pt=S(0xf3f4f1,.38,{metalness:.1}),kb=S(0xb9c0c4,.42,{metalness:.55}),hj=S(0x0f6b52,.45),gl=S(0x14181b,.5),kr=S(0xd9dde0,.25,{metalness:.9});
  // badan
  const K=[[-17,.22,.95],[-14.5,.75,.66],[-11,1.35,.30],[-7,1.82,.06],[-4,JR,0],[8,JR,0],[11,1.86,-.04],[13.4,1.52,-.16],[15,1.02,-.34],[15.9,.5,-.48],[16.2,.12,-.52]].map(([z,r,y])=>bulat(r,z,y,15));
  const bd=loft(K);{const p=bd.attributes.position,u=bd.attributes.uv;for(let i=0;i<p.count;i++){const s=p.getX(i)>=0?1:-1,z=p.getZ(i),f=(z+17)/33.2;u.setXY(i,s>0?f:f,klem(.5+p.getY(i)/(2*JR)*1.02))}}
  // sisi kiri dan kanan memakai tekstur yang sama; cermin sebelah kiri supaya tulisan boleh dibaca
  const kn=bd.clone(),ki=bd.clone(),ix=bd.index.array,P=bd.attributes.position,A=[],B=[];for(let i=0;i<ix.length;i+=3){const m=P.getX(ix[i])+P.getX(ix[i+1])+P.getX(ix[i+2]);(m>=0?A:B).push(ix[i],ix[i+1],ix[i+2])}kn.setIndex(A);ki.setIndex(B);
  const t1=kulit(),t2=t1.clone();t2.wrapS=T.RepeatWrapping;t2.repeat.x=1;const mk=t=>new T.MeshStandardMaterial({map:t,roughness:.34,metalness:.08,side:2});
  // di sebelah +x (kiri pesawat, hidung ke +z) hidung berada di kiri gambar: cerminkan u
  {const u=kn.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i))}
  const G=new T.Group(),m1=new T.Mesh(kn,mk(t1)),m2=new T.Mesh(ki,mk(t2));for(const m of[m1,m2]){m.castShadow=true;G.add(m)}
  for(const s of[-1,1])g.t(gl,plat([[s*.12,.62,14.5],[s*.98,.42,13.75],[s*1.02,.86,13.0],[s*.12,1.12,13.5]],.05));
  // ekor
  const ek=(m,L,x)=>{const e=plat(L,x);return g.t(m,e)};const tg=[[0,1.2,-10.2],[0,6.4,-15.4],[0,6.5,-17.3],[0,1.0,-15.8]].map(q=>[q[1],0,q[2]]),ft=plat(tg,.14);ft.rotateZ(Math.PI/2);g.t(hj,ft);const jl=plat([[4.3,0,-13.35],[5.2,0,-14.25],[5.2,0,-16.9],[4.3,0,-16.7]],.15);jl.rotateZ(Math.PI/2);g.t(S(0xff9f2e,.45),jl);
  for(const s of[-1,1])ek(pt,[[s*.5,.75,-13.4],[s*5.6,1.1,-16.2],[s*5.6,1.1,-17.4],[s*.4,.75,-16.6]],.09);
  G.add(g.siap(),modelSayap());if(roda)G.add(modelTayar());return G}
function modelSayap(){const g=new Himpun(),kb=S(0xc3c9cc,.4,{metalness:.35}),pt=S(0xeff1ef,.4),hj=S(0x0f6b52,.45),gl=S(0x101315,.6),kr=S(0xdfe3e5,.25,{metalness:.9}),kl=S(0x9da5a9,.5,{metalness:.3});
  for(const s of[-1,1]){g.t(kb,plat([[s*1.6,-1.05,4.6,1.7],[s*6,-.72,2.1,1.1],[s*16.2,.35,-4.9,.35],[s*16.2,.35,-6.5,.25],[s*6,-.72,-2.3,.8],[s*1.6,-1.05,-2.7,1.2]],.20));/* kepak */g.t(kl,plat([[s*2.2,-1.03,-2.45],[s*6,-.70,-2.1],[s*11.5,-.10,-4.35],[s*11.5,-.10,-4.85],[s*6,-.74,-2.95],[s*2.2,-1.10,-3.2]],.09));
    const w=plat([[.35,0,-5.0],[2.2,0,-6.3],[2.2,0,-7.0],[.35,0,-6.5]],.05);w.rotateZ(Math.PI/2);w.translate(s*16.2,0,0);g.t(hj,w);
    const e=[];for(const[z,r]of[[4.9,.86],[4.4,.98],[2.6,1.0],[.9,.78],[.1,.52]])e.push(bulat(r,z,0,9));const en=loft(e,{tutup:false});en.translate(s*5.4,-1.95,1.2);g.t(pt,en);g.t(gl,silinder(.82,.82,.05,s*5.4,-1.95,5.75,Math.PI/2,0,24),silinder(.44,.44,.1,s*5.4,-1.95,1.36,Math.PI/2,0,18));g.t(kr,silinder(.14,.26,.5,s*5.4,-1.95,5.85,Math.PI/2,0,14));g.t(kb,kotak(.22,.9,3.2,s*5.4,-1.15,3.1))}
  return g.siap()}
function modelKabin(){const g=new Himpun(),e=(c,k,r=.85)=>new T.MeshStandardMaterial({color:c,roughness:r,emissive:c,emissiveIntensity:k}),dd=e(0xdfe2dd,.12),bw=e(0xbcc3c0,.08),ln=e(0x3c4a52,.10,.95),ks=e(0x17604c,.13,.95),kp=e(0xd9d2be,.08,.95),km=e(0x9aa1a3,.12),lp=new T.MeshStandardMaterial({color:0xffffff,emissive:0xfff1d8,emissiveIntensity:1.3}),bg=e(0xb9bfbd,.15);
  const z0=-3.4,z1=3.4,L=z1-z0,TT=.52,lt=LANTAI;g.t(ln,kotak(3.6,.06,L,0,lt-.03,0));
  const lk=y=>Math.sqrt(Math.max(.01,1.86*1.86-y*y));
  for(const s of[-1,1]){// dinding bawah, tiang antara tingkap, dinding atas melengkung
    const kp2=(m,y0,y1,za,zb)=>{const x0=lk(y0),x1=lk(y1),h=Math.hypot(x1-x0,y1-y0);g.t(m,kotak(.05,h+.01,zb-za,s*(x0+x1)/2,(y0+y1)/2,(za+zb)/2,0,0,-s*Math.atan2(x1-x0,y1-y0)))};
    kp2(bw,lt,-.2,z0,z1);kp2(dd,-.2,.13,z0,z1);kp2(dd,.55,.82,z0,z1);kp2(dd,.82,1.15,z0,z1);for(let z=z0;z<z1;z+=TT){kp2(dd,.13,.55,z,z+TT*.21);kp2(dd,.13,.55,z+TT*.79,z+TT)}
    for(let z=z0;z<z1;z+=TT){const x=lk(.34)-.03;for(const y of[.13,.55])g.t(bg,kotak(.05,.03,TT*.62,s*x,y+(y<.3?.012:-.012),z+TT/2));for(const q of[-1,1])g.t(bg,kotak(.05,.42,.025,s*x,.34,z+TT/2+q*TT*.29))}
    // ruang beg dan lampu
    g.t(dd,kotak(.62,.36,L,s*1.12,1.18,0,0,0,s*.22));g.t(lp,kotak(.05,.03,L,s*.70,1.05,0));for(let z=z0+1;z<z1;z+=1)g.t(bw,kotak(.63,.34,.012,s*1.115,1.178,z,0,0,s*.22))}
  g.t(dd,kotak(1.7,.05,L,0,1.42,0));g.t(bw,kotak(3.7,2.4,.05,0,.5,z0));g.t(bw,kotak(3.7,2.4,.05,0,.5,z1));
  // kerusi: tiga sebaris, menghadap +z
  for(const s of[-1,1])for(let r=-3;r<4;r++)for(let k=0;k<3;k++){const x=s*(1.42-k*.47),z=r*.86-.12;g.t(ks,kotak(.43,.13,.46,x,lt+.40,z),kotak(.43,.62,.11,x,lt+.78,z-.27,-.14));g.t(kp,kotak(.27,.13,.122,x,lt+1.035,z-.297,-.14));g.t(km,kotak(.045,.05,.36,x+.235,lt+.60,z-.02),kotak(.045,.05,.36,x-.235,lt+.60,z-.02),kotak(.05,.36,.05,x+.18,lt+.18,z),kotak(.05,.36,.05,x-.18,lt+.18,z));g.t(km,kotak(.36,.24,.02,x,lt+.74,z-.345,-.14))}
  return g.siap(false)}
export function awanTx(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');for(let i=0;i<46;i++){const t=Math.random()*6.28,r=Math.random()**.7*36,x=64+Math.cos(t)*r*1.15,y=70+Math.sin(t)*r*.55,R=10+Math.random()*18,q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,'rgba(255,255,255,.20)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
// jenis 'pergi': berlepas dari landasan, kemudian pemain di tepi tingkap. 'tiba': mendarat di landasan destinasi.
const BRP=10.6,KBN=5.6,TIBA=10.4,PEC=6.1,CEC=3.4,LAJU=52,HNT=6.6;
export class Penerbangan{
  constructor(G,jenis,asal,ke,siap){this.G=G;this.tiba=jenis=='tiba';this.l=asal;this.siapF=siap;this.t=0;const P=G.pl,A=G.alam,l=asal;if(G.kend)G.turun(true);G.pc.pegang(false);P.selam=false;this.mod=G.mod;G.mod='tp';this.p=V();this.b0=[P.p.x,P.p.z];
    // cuaca baik semasa berlepas dan mendarat; penerbangan pada waktu siang
    if(!G.bersama){if(A.jam<7.4||A.jam>18)A.jam=9;A.cuaca='cerah';A.tempoh=400;Object.assign(A.c,A.sasaran())}
    this.g=new T.Group();this.luar=modelLuar(true);this.g.add(this.luar);if(!this.tiba){this.kabin=modelKabin();this.sayap=modelSayap();this.g.add(this.kabin,this.sayap)}G.R.ad.add(this.g);const tx=awanTx();
    this.aw=new T.Group();if(!this.tiba){const m=new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:.8});for(let i=0;i<26;i++){const s=new T.Sprite(m),k=60+Math.random()*130;s.scale.set(k*1.7,k*.8,1);s.position.set((Math.random()-.5)*900,(Math.random()<.75?-70-Math.random()*150:60+Math.random()*90),Math.random()*1100-250);if(Math.abs(s.position.x)<60)s.position.x+=s.position.x<0?-90:90;this.aw.add(s)}}G.R.ad2.add(this.aw);
    // asap tayar semasa menyentuh landasan
    this.as=[];if(this.tiba)for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0,color:0xdfe3e6}));s.visible=false;G.R.ad2.add(s);this.as.push(s)}
    P.w.g.visible=false;const L=this.lapis=el('div',{id:'babak'},el('div',{cls:'bbT'},el('b',{},this.tiba?`Mendarat di ${ke.kota}`:`Penerbangan ke ${ke.kota}`),el('span',{},this.tiba?ke.nama:`${asal.kota=='Kuala Lumpur'?'KLIA':asal.nama}. Berlepas`)),tekan(el('button',{type:'button'},'Langkau'),()=>this.tamat()));document.body.append(L);document.body.classList.add('babak');
    this.deru(true);if(!this.tiba){G.bunyi.nada({f:740,t:.5,v:.07});G.bunyi.nada({f:590,t:.7,v:.07,d:.35})}this.kemas(0);G.R.paksaEnv=true}
  // bunyi enjin jet: hingar rendah yang meninggi semasa berlepas dan menurun selepas mendarat
  deru(){const b=this.G.bunyi;if(this.tiba){b.hingus({buf:'bb',f:900,f2:260,q:.4,t:9.5,v:.5,ty:'lowpass',at:2.6});b.hingus({f:1500,f2:500,q:.7,t:4.6,v:.12,at:1.4,d:PEC-1.8})}else{b.hingus({buf:'bb',f:260,f2:1300,q:.4,t:12,v:.55,ty:'lowpass',at:5});b.hingus({f:700,f2:2100,q:1.2,t:9,v:.08,at:5})}}
  // kedudukan di landasan: jarak v dan ketinggian
  letakDi(v,h,cond,rol=0){const l=this.l,[x,z]=l.W(0,v);this.p.set(x,l.y+TAYAR+.03+h,z);this.g.position.copy(this.p);this.g.rotation.set(-cond,l.th,rol,'YXZ')}
  kemas(dt){this.t+=dt;const G=this.G,t=this.t,l=this.l,P=G.pl;
    if(this.tiba){const s=t-CEC;let v,h=0,c;if(s<0){v=-205+LAJU*s;h=Math.max(0,3.3*-s+.55*s*s-.0);c=.045+.05*licin(-1.6,-.2,s)}else{const q=Math.min(s,LAJU/HNT);v=-205+LAJU*q-HNT/2*q*q;c=.095*(1-licin(.3,1.7,s))}this.letakDi(v,h,c,s<0?Math.sin(t*2.1)*.018:0);
      if(s>=0){if(!this.cecah){this.cecah=true;G.bunyi.main('drag',.5);G.bunyi.hingus({f:2600,f2:1200,q:1.4,t:.5,v:.3,at:.01});for(const[i,m]of this.as.entries()){m.visible=true;const q=l.W((i%2?1:-1)*(2.4+Math.random()),v-2-(i>>1)*2.2);m.position.set(q[0],l.y+.5,q[1])}}const u=s/2.6;for(const m of this.as){m.material.opacity=.75*Math.max(0,1-u);m.scale.setScalar(2+7*Math.sqrt(u));m.position.y+=dt*.5}}
      if(t>TIBA)this.tamat()}
    else if(t<BRP){const s=Math.max(0,t-1),v=-272+(s<6?4.4*s*s:158.4+52.8*(s-6)+1.8*(s-6)**2),q=Math.max(0,s-6.5),h=3.1*q*q*(1-.03*q);this.letakDi(v,h,.19*licin(5.7,7.6,s),0)}
    else{const s=t-BRP;if(!this.atas){this.atas=true;this.lapis.querySelector('span').textContent='Dalam penerbangan';this.yaw=BOR?-Math.PI/2:Math.PI/2;/* Borneo di timur Semenanjung */this.a0=V(BOR?1200:900,430,BOR?-100:900)}const S=Math.sin(this.yaw),C=Math.cos(this.yaw);this.p.set(this.a0.x+S*70*s,this.a0.y+Math.sin(s*.8)*.5+s*2.2,this.a0.z+C*70*s);this.g.position.copy(this.p);this.g.rotation.set(-.03,this.yaw,Math.sin(s*.5)*.03,'YXZ');this.g.updateMatrixWorld(true);this.aw.position.set(this.p.x-S*s*30,this.a0.y,this.p.z-C*s*30);this.aw.rotation.y=this.yaw;
      const h=P.rehat||(P.rehat={s:{j:'sofa',sx:0,sz:0},x:0,z:0,y:0,lt:0,yaw:this.yaw,b:this.b0,t:0});a.set(1.42,LANTAI+.43,-.10).applyMatrix4(this.g.matrixWorld);b.set(1.42,LANTAI,-.10).applyMatrix4(this.g.matrixWorld);h.x=a.x;h.y=a.y;h.z=a.z;h.lt=b.y;h.yaw=this.yaw;h.t=0;P.rehatKan(dt);if(s<KBN&&P.w.tl.Head)/* menoleh perlahan ke tingkap */P.w.dongak(b.set(0,1,0),.75*licin(.6,2,s)*(1-licin(4.2,5.2,s)));
      if(s>KBN+4.6)this.tamat()}
    const dlm=!this.tiba&&t>=BRP&&t<BRP+KBN;if(this.kabin){this.kabin.visible=this.sayap.visible=dlm}this.luar.visible=!dlm;if(this.luar.children.at(-1))this.luar.children.at(-1).visible=t<BRP;P.w.g.visible=dlm;this.aw.visible=t>=BRP;this.g.updateMatrixWorld(true)}
  kamera(dt){const k=this.G.R.kam,t=this.t,l=this.l,tg=innerHeight>innerWidth,cam=(u,v,h)=>{const q=l.W(u,v);a.set(q[0],0,q[1]);a.y=Math.max(l.y,tinggiDi(q[0],q[1]))+h};
    const[,vp]=l.ke(this.p.x,this.p.z);
    if(this.tiba){const u=licin(0,TIBA,t);cam(-46+6*u,-150+95*u,3.2+2*u);b.copy(this.p);b.y-=.6;k.fov=(tg?64:40)-6*u}
    else if(t<BRP){const u=licin(2,BRP,t);cam(-40-10*u,-238+(vp+272)*.52,2.6+4*u);b.copy(this.p);b.y+=.4;k.fov=(tg?74:52)-14*u}
    else if(t<BRP+KBN){const u=licin(0,KBN,t-BRP);a.set(-.62+.22*u,.60-.03*u,.36-.06*u).applyMatrix4(this.g.matrixWorld);b.set(1.5,.20+.05*u,-.10+.06*u).applyMatrix4(this.g.matrixWorld);k.fov=tg?70:56}
    else{const u=(t-BRP-KBN)/5,r=.85+u*.8,R=40-u*4;a.set(Math.sin(r)*R,5.5+u*3.5,Math.cos(r)*R-2).applyMatrix4(this.g.matrixWorld);b.set(0,.4,-1).applyMatrix4(this.g.matrixWorld);k.fov=tg?72:46}
    k.position.copy(a);k.up.set(0,1,0);k.lookAt(b);k.updateProjectionMatrix()}
  tamat(){if(this.habis)return;this.habis=true;document.getElementById('tirai').classList.add('on');setTimeout(()=>this.siapF(),650)}
  // kembali ke permainan biasa (selepas mendarat, atau jika tidak dapat bertukar wilayah)
  buang(){const G=this.G,P=G.pl;for(const o of[this.g,this.aw,...this.as])o.removeFromParent();this.lapis.remove();document.body.classList.remove('babak');document.getElementById('tirai').classList.remove('on');G.mod=this.mod;P.rehat=null;P.w.isi.position.set(0,0,0);P.w.g.rotation.set(0,0,0);P.w.g.visible=true;P.letak(...this.b0)}
}
// skrin memuat selepas terbang: kapal terbang bergerak di atas peta sebenar mengikut kemajuan
export function layarTerbang(id,pilot){const l=SEMUA_L[id];if(!l)return null;const m=document.getElementById('muat'),d=TITIK.M[l.wil=='borneo'?'klia':'miriA'],k=TITIK.M[id],q=[(d[0]+k[0])/2,Math.min(d[1],k[1])-74],e=el('div',{id:'layarT'});
  e.innerHTML=`<svg viewBox="0 0 ${LP} ${TP}" preserveAspectRatio="xMidYMid slice"><image href="${GAMBAR.M}" width="${LP}" height="${TP}"/><path d="M${d}Q${q} ${k}" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="${d[0]}" cy="${d[1]}" r="5" fill="#13a37f" stroke="#fff" stroke-width="2"/><circle cx="${k[0]}" cy="${k[1]}" r="7" fill="#ff7a3c" stroke="#fff" stroke-width="2"/><g id="psw"><path d="M0-15c2 0 2.700 3.500 2.700 7L14 0v3.500L2.700 0v7l3.500 3v2.300L0 10.500-6.200 12.300V10l3.500-3V0L-14 3.500V0l11.300-8c0-3.500.7-7 2.700-7z" fill="#fff" stroke="#0c2a33" stroke-width="1.200"/></g></svg>`;
  m.prepend(e);m.classList.add('terbang');m.querySelector('h1').textContent=`Terbang ke ${l.kota}`;m.querySelector('p').textContent=`${l.negeri}. ${l.teks}`;const g=e.querySelector('#psw'),B=(u,i)=>(1-u)**2*d[i]+2*u*(1-u)*q[i]+u*u*k[i];let kini=0;
  return{maju(f){kini=Math.max(kini,klem(f));const u=kini*.97+.01,x=B(u,0),y=B(u,1),dx=2*(1-u)*(q[0]-d[0])+2*u*(k[0]-q[0]),dy=2*(1-u)*(q[1]-d[1])+2*u*(k[1]-q[1]);g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(dx,-dy)*57.3).toFixed(1)})`)},siap(){m.querySelector('h1').textContent=pilot?`Hampir sampai di ${l.kota}`:`Selamat tiba di ${l.kota}`;return pilot?'Masuk ke kokpit':'Turun dari kapal terbang'}}}
