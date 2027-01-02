// rumah.js — rumah kampung yang boleh dimasuki: sofa, meja makan, katil dan TV.
import * as T from 'three';
import {Himpun,kotak,silinder} from './binaan.js';
import {LOKASI,lokasiDekat,lantaiDi,tinggiDi,klem} from './dunia.js';
export const W=7.2,D=5.6,LT=1.5,TG=2.6,LA=LT+.08;// lebar, dalam, aras lantai, tinggi dinding, muka lantai
// perabot dalam koordinat rumah (pintu di +z). Dinding dan perabot berhalang: [x,z,hw,hl]
export const HAL_RUMAH=[[0,-D/2,W/2,.08],[-W/2,0,.08,D/2],[W/2,0,.08,D/2],[-2.35,D/2,1.25,.08],[2.35,D/2,1.25,.08],[-2.42,-1.95,1.02,.72],[1.95,-2.45,.85,.24],[1.95,.62,.95,.36],[-2.35,1.05,.62,.40]];
export const DUDUK=[ // tempat rehat: titik badan, arah muka, titik berdiri selepas bangun
  {j:'sofa',x:1.55,z:.52,y:.46,yaw:Math.PI,sx:1.0,sz:-.45},{j:'sofa',x:2.35,z:.52,y:.46,yaw:Math.PI,sx:1.0,sz:-.45},
  {j:'kerusi',x:-2.35,z:.34,y:.47,yaw:0,sx:-1.15,sz:.35},{j:'kerusi',x:-2.35,z:1.76,y:.47,yaw:Math.PI,sx:-1.15,sz:1.7},
  {j:'katil',x:-1.62,z:-1.95,y:.60,yaw:Math.PI/2,sx:-1.05,sz:-1.05}],
  SILA={j:'sila',x:1.9,z:-.72,y:.014,yaw:Math.PI,sx:.55,sz:-.6};// di atas tikar, menghadap TV
const TV={x:1.95,y:LA+.98,z:-2.36,w:1.12,h:.66};
const bahan=B=>B.rm||(B.rm=(()=>{const S=(c,r=.85)=>new T.MeshStandardMaterial({color:c,roughness:r});return{siling:S(0xd9cfb8),sofa:S(0x7a3b2e,.95),bantal:S(0xd8a44a,.95),cadar:S(0xe8e2d0,.95),selimut:S(0x2f5f7a,.95),kayu:S(0x6b4528,.6),kayuT:S(0x4a2e1b,.55),tikar:S(0xb08a4a,.95),tikarM:S(0x8c2f2a,.95),pinggan:S(0xf4f1e8,.35),nasi:S(0xfaf6ea,.9),daun:S(0x3f7a35,.7),sambal:S(0xa32414,.5),telur:S(0xf0b62c,.5),teko:S(0x9ab4b8,.3),langsir:S(0xb5503c,.95)}})());
export function rumah(B,x,z,ry,dind,bumb,yt){const g=new Himpun(),M=bahan(B),w=W,d=D,t=LT,h=TG,k=(m,...a)=>g.t(m,kotak(...a));
  for(const a of[-1,0,1])for(const b of[-1,0,1])k(B.papan,.2,t+2,.2,a*w*.46,t/2-1,b*d*.45);k(B.papan,w+.3,.16,d+.3,0,t,0);
  // dinding belakang dan sisi dengan tingkap, dinding depan dengan pintu dan dua tingkap terbuka
  const tingkap=(x0,z0,sisi)=>{const q=(m,a,b,c,u,y,v)=>sisi?k(m,c,b,a,x0+v,y,z0+u):k(m,a,b,c,x0+u,y,z0+v);q(B.papanP,1.24,.09,.16,0,t+1.92,0);q(B.papanP,1.24,.09,.16,0,t+.84,0);for(const s of[-1,1]){q(B.papanP,.09,1.16,.16,s*.58,t+1.38,0);q(M.langsir,.24,1.0,.03,s*.43,t+1.38,0)}q(B.papanP,.04,1.0,.05,0,t+1.38,0);q(B.papanP,1.1,.04,.05,0,t+1.38,0)};
  const lubang=(x0,x1,xc,zz)=>{/* dinding searah x dengan satu bukaan tingkap berpusat xc */k(dind,xc-.55-x0,h,.09,(x0+xc-.55)/2,t+h/2,zz);k(dind,x1-xc-.55,h,.09,(x1+xc+.55)/2,t+h/2,zz);k(dind,1.1,.88,.09,xc,t+.44,zz);k(dind,1.1,h-1.88,.09,xc,t+(h+1.88)/2,zz);tingkap(xc,zz)};
  lubang(-w/2,-1.1,-2.35,d/2);lubang(1.1,w/2,2.35,d/2);k(dind,2.2,.5,.09,0,t+h-.25,d/2);k(dind,w,h,.09,0,t+h/2,-d/2);
  for(const s of[-1,1]){const xx=s*w/2,zc=s<0?.95:-.4,a0=-d/2,b0=d/2,L=zc-.55-a0,R=b0-zc-.55;k(dind,.09,h,L,xx,t+h/2,a0+L/2);k(dind,.09,h,R,xx,t+h/2,b0-R/2);k(dind,.09,.88,1.1,xx,t+.44,zc);k(dind,.09,h-1.88,1.1,xx,t+(h+1.88)/2,zc);tingkap(xx,zc,1)}
  for(const s of[-1,1])k(B.papanP,.10,h-.5,.16,s*1.08,t+(h-.5)/2,d/2);/* daun pintu terbuka ke dalam */k(M.kayu,.05,h-.56,.98,1.03,t+(h-.5)/2+.03,d/2-.53);k(B.krom,.05,.05,.05,.985,t+1.05,d/2-.95);
  k(M.siling,w,.04,d,0,t+h,0);
  // bumbung
  const c=.62,L=(d/2+1)/Math.cos(c);for(const s of[-1,1])g.t(bumb,kotak(w+1.4,.05,L,0,t+h+(d/2+1)*Math.tan(c)/2-.45,s*(d/2+1)/2,s*c,0,0,1));
  for(const s of[-1,1]){const gb=new T.BufferGeometry(),yy=t+h,ah=(d/2)*Math.tan(c);gb.setAttribute('position',new T.Float32BufferAttribute([s*w/2,yy,-d/2,s*w/2,yy,d/2,s*w/2,yy+ah,0],3));gb.setAttribute('uv',new T.Float32BufferAttribute([0,0,3,0,1.5,1.6],2));gb.setIndex(s>0?[0,2,1]:[0,1,2]);gb.computeVertexNormals();g.t(dind,gb)}
  // tangga
  for(let i=0;i<7;i++)k(B.papan,1.7,.07,.32,0,t-.10-i*.215,d/2+.28+i*.30);for(const s of[-1,1])g.t(B.papan,kotak(.09,.14,2.62,s*.86,t*.5+.0,d/2+1.18,.622,0,0));
  // ---- perabot
  const f=LA;k(M.tikar,2.5,.012,1.9,1.9,f+.006,-.85);k(M.tikarM,2.5,.014,.12,1.9,f+.007,-1.74);k(M.tikarM,2.5,.014,.12,1.9,f+.007,.04);
  // sofa menghadap TV
  k(M.sofa,1.9,.30,.74,1.95,f+.25,.60);k(M.sofa,1.9,.52,.18,1.95,f+.62,.93,.10);for(const s of[-1,1]){k(M.sofa,.17,.42,.78,1.95+s*.96,f+.41,.60);k(M.bantal,.72,.10,.56,1.95+s*.41,f+.42,.52);k(B.hitam,.06,.1,.06,1.95+s*.85,f+.05,.3);k(B.hitam,.06,.1,.06,1.95+s*.85,f+.05,.9)}
  k(M.bantal,.36,.34,.12,2.66,f+.63,.72,.22,0,.15);
  // kabinet dan TV
  k(M.kayu,1.7,.46,.44,1.95,f+.27,-2.47);for(const s of[-1,0,1])k(M.kayuT,.50,.34,.02,1.95+s*.55,f+.27,-2.245);k(B.hitam,TV.w+.09,TV.h+.09,.06,TV.x,TV.y,TV.z-.05);k(B.hitam,.34,.03,.20,TV.x,f+.515,-2.42);k(B.hitam,.06,.12,.05,TV.x,f+.57,-2.42);
  g.t(M.daun,silinder(.10,.02,.36,1.28,f+.78,-2.48,0,0,7));g.t(M.sambal,silinder(.07,.09,.16,1.28,f+.58,-2.48,0,0,10));
  // meja makan dan dua kerusi
  k(M.kayu,1.25,.05,.82,-2.35,f+.74,1.05);for(const a of[-1,1])for(const b of[-1,1])k(M.kayuT,.06,.72,.06,-2.35+a*.55,f+.36,1.05+b*.34);
  for(const[zk,s]of[[.30,-1],[1.80,1]]){k(M.kayu,.44,.04,.42,-2.35,f+.45,zk);for(const a of[-1,1]){for(const b of[-1,1])k(M.kayuT,.045,.44,.045,-2.35+a*.19,f+.22,zk+b*.18);k(M.kayuT,.045,.56,.045,-2.35+a*.19,f+.72,zk+s*.19)}k(M.kayu,.42,.12,.03,-2.35,f+.93,zk+s*.19);k(M.kayu,.42,.08,.03,-2.35,f+.70,zk+s*.19)}
  for(const[xm,zm]of[[-2.35,.82],[-2.35,1.28]]){g.t(M.pinggan,silinder(.135,.09,.022,xm,f+.778,zm,0,0,18));k(M.daun,.20,.006,.16,xm,f+.793,zm);const n=new T.SphereGeometry(.062,12,8);n.scale(1,.62,1);n.translate(xm-.02,f+.80,zm);g.t(M.nasi,n);k(M.sambal,.05,.02,.05,xm+.065,f+.805,zm+.02);k(M.telur,.045,.022,.045,xm+.05,f+.807,zm-.05)}
  g.t(M.teko,silinder(.07,.095,.20,-1.95,f+.865,1.05,0,0,14),silinder(.012,.016,.14,-1.84,f+.89,1.05,0,-.8,8));for(const z0 of[.80,1.30])g.t(M.pinggan,silinder(.036,.030,.09,-2.68,f+.81,z0,0,0,12));
  // katil: kepala di dinding kiri
  k(M.kayu,2.06,.24,1.42,-2.45,f+.24,-1.95);k(M.kayuT,.07,.95,1.46,-3.46,f+.50,-1.95);k(M.kayuT,.06,.50,1.46,-1.42,f+.30,-1.95);k(M.cadar,1.96,.20,1.34,-2.44,f+.45,-1.95);k(M.selimut,1.05,.05,1.38,-1.98,f+.565,-1.95);k(M.selimut,1.02,.30,.03,-1.98,f+.43,-1.265);for(const s of[-1,1])k(M.cadar,.36,.12,.52,-3.16,f+.60,-1.95+s*.32,0,0,.12);
  // rak, jam dinding, lampu siling
  k(M.kayu,1.0,.04,.22,-.35,f+1.45,-2.66);for(let i=0;i<6;i++)k([M.sofa,M.selimut,M.bantal,M.daun][i%4],.045,.22-.02*(i%3),.15,-.72+i*.055,f+1.58,-2.66);g.t(M.pinggan,silinder(.15,.15,.03,-.05,f+2.1,-2.74,Math.PI/2,0,20));k(B.hitam,.012,.10,.01,-.05,f+2.14,-2.715);k(B.hitam,.07,.012,.01,-.02,f+2.1,-2.715);
  g.t(B.hitam,silinder(.008,.008,.34,.2,t+h-.19,0,0,0,6));g.t(M.pinggan,silinder(.05,.19,.12,.2,t+h-.40,0,0,0,16));const b=new T.SphereGeometry(.07,12,8);b.translate(.2,t+h-.47,0);g.t(B.lampu,b);
  const o=g.siap();o.position.set(x,yt,z);o.rotation.y=ry;return o}

// ---------- keadaan rumah semasa bermain
const RIL=['Hujan dijangka petang ini','Air sungai naik sedikit','Toman besar dilihat di tepi jeti','Harga ikan haruan naik di pasar','Penduduk nampak lembaga putih di jambatan'];
export class Rumah{
  constructor(G){this.G=G;this.di=null;this.hidang={};this.minum=-99;this.tv=null;this.sal=0;this.tt=0;this.seramT=0;
    const c=document.createElement('canvas');c.width=192;c.height=112;this.c=c.getContext('2d');const t=this.tx=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;
    this.skrin=new T.Mesh(new T.PlaneGeometry(TV.w,TV.h),new T.MeshBasicMaterial({map:t}));this.skrin.visible=false;this.skrin.layers.set(1);G.R.ad.add(this.skrin);this.lukisTV(0)}
  // dunia → koordinat rumah
  ke(r,x,z){const dx=x-r.x,dz=z-r.z;return[dx*r.c-dz*r.s,dx*r.s+dz*r.c]}
  dari(r,u,v){return[r.x+u*r.c+v*r.s,r.z-u*r.s+v*r.c]}
  dalam(p){const l=LOKASI[lokasiDekat(p.x,p.z).id];for(const r of l.rumah||[]){if(Math.abs(p.x-r.x)+Math.abs(p.z-r.z)>12)continue;const[u,v]=this.ke(r,p.x,p.z);if(Math.abs(u)<W/2&&Math.abs(v)<D/2+.1&&p.y>r.y+LT-.4)return r}return null}
  duduk(r,s){const G=this.G,P=G.pl;if(G.pc.s!='simpan')G.pc.pegang(false);const[x,z]=this.dari(r,s.x,s.z);P.rehat={r,s,x,z,y:r.y+LA+s.y,lt:r.y+LA,yaw:r.yaw+s.yaw,t:0};P.v.set(0,0,0);G.kamYaw=r.yaw+(s.j=='katil'?Math.PI*.80:s.yaw+(s.j=='kerusi'?.7:s.j=='sila'?.55:0));G.kamPitch=s.j=='katil'?-.42:-.16;G.bunyi.main('keriut',.35);if((s.j=='sofa'||s.j=='sila')&&this.tv!=r)this.suisTV(r)}
  wakaf(l,baring=false){const G=this.G,P=G.pl;if(G.pc.s!='simpan')G.pc.pegang(false);const w=l.tapak.wakaf,[x,z]=baring?l.W(w[0]+.88,w[1]+.2):l.W(w[0],w[1]+1.72),y=lantaiDi(...l.W(w[0],w[1]));P.rehat={s:{j:baring?'baring':'wakaf',sx:0,sz:0},l,x,z,y:y+.02,lt:baring?y:y-.5,yaw:l.th+(baring?Math.PI/2:0),b:l.W(w[0],w[1]+2.6),t:0};P.v.set(0,0,0);G.kamYaw=l.th+(baring?Math.PI*.86:.35);G.kamPitch=-.12;G.bunyi.main('keriut',.35)}
  // berkhemah: bersila atau baring dalam pondok, bersila di depan khemah atau di tepi unggun
  lepak(m,baring=false){const G=this.G,P=G.pl;if(G.pc.s!='simpan')G.pc.pegang(false);const c=Math.cos(m.yaw),s=Math.sin(m.yaw),Q=(u,v)=>[m.x+u*c+v*s,m.z-u*s+v*c];let x,z,yaw,lt,b;
    if(m.j=='unggun'){const a0=Math.atan2(P.p.x-m.x,P.p.z-m.z),g=tinggiDi(m.x,m.z);let q=null;/* tempat paling dekat dengan pemain yang rata, kering dan tidak ditutup khemah */for(const d of[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3,3.1]){const a=a0+d,X=m.x+Math.sin(a)*1.3,Z=m.z+Math.cos(a)*1.3,y=tinggiDi(X,Z);if(y<.15||Math.abs(y-g)>.45||G.hidup.adaPokok(X,Z,.35)||G.hidup.kem.some(k=>k!=m&&Math.hypot(k.x-X,k.z-Z)<1.6))continue;q=[a,X,Z];break}if(!q)return G.ui.pesan('Tiada tempat rata di tepi unggun ini.');yaw=q[0]+Math.PI;x=q[1];z=q[2];lt=lantaiDi(x,z);b=[m.x+Math.sin(q[0])*1.9,m.z+Math.cos(q[0])*1.9]}
    else if(m.j=='pondok'){lt=m.g.position.y+.32;[x,z]=baring?Q(.86,-.12):Q(0,.18);yaw=m.yaw+(baring?Math.PI/2:0);b=Q(0,1.45)}
    else{[x,z]=Q(0,1.95);lt=lantaiDi(x,z);yaw=m.yaw;b=Q(0,2.5)}
    P.rehat={s:{j:baring?'baring':'sila'},m,x,z,y:lt+(baring?.02:0),lt,yaw,b,t:0};P.v.set(0,0,0);G.kamYaw=m.j=='unggun'?yaw+1.15:baring?m.yaw+Math.PI*.86:yaw+Math.PI*.80;G.kamPitch=m.j=='unggun'?-.20:-.14;if(m.j=='pondok')G.bunyi.main('keriut',.3);else G.bunyi.langkah(.4,'daun')}
  kemAksi(t,h){const G=this.G,H=G.hidup,m=h.m,I=G.inv;if(!H.kem.includes(m))return;if(m.j=='unggun'){if(I.barang.ikanbakar)t(`Makan ikan bakar (${I.barang.ikanbakar})`,()=>{H.guna('ikanbakar');G.ui.pesan('Sedap. Ikan bakar panas-panas.')},'ikan');if(m.t>0)t('Masak di unggun',()=>G.ui.buka('masak',m),'api');t('Tambah kayu ('+I.kayu+')',()=>H.tambahKayu(m),'kayu');t('Buka beg makanan',()=>G.ui.buka('beg'),'beg')}
    else{if(m.j=='pondok')t(h.s.j=='baring'?'Duduk':'Baring',()=>this.lepak(m,h.s.j!='baring'),'tidur');t('Tidur',()=>H.tidur(m),'tidur');t('Buka beg makanan',()=>G.ui.buka('beg'),'beg')}}
  bangun(){const P=this.G.pl,h=P.rehat;if(!h)return;const[x,z]=h.b||this.dari(h.r,h.s.sx,h.s.sz);P.rehat=null;P.w.isi.position.set(0,0,0);P.w.g.rotation.set(0,0,0);P.p.set(x,lantaiDi(x,z,h.lt+.6),z);P.v.set(0,0,0);P.tanah=true;if(h.mj)this.G.bunyi.langkah(.3,'tanah');else if(h.m&&h.m.j!='pondok')this.G.bunyi.langkah(.4,'daun');else this.G.bunyi.main('keriut',.25)}
  suisTV(r){this.tv=this.tv==r?null:r;this.skrin.visible=!!this.tv;this.G.bunyi.klik(.2);if(this.tv){const[x,z]=this.dari(r,TV.x,TV.z);this.skrin.position.set(x,r.y+TV.y,z);this.skrin.rotation.y=r.yaw;this.tt=0;this.seramT=0}}
  aksi(t){const G=this.G,P=G.pl,p=P.p,I=G.inv,H=G.hidup;if(P.rehat){const h=P.rehat,r=h.r;t('Bangun',()=>this.bangun(),'keluar');if(h.m){this.kemAksi(t,h);return true}if(h.s.j=='katil')t('Tidur',()=>H.tidur({j:'katil'}),'tidur');if(h.s.j=='kerusi')this.meja(t,r);if(r&&(h.s.j=='sofa'||h.s.j=='sila'))this.tvAksi(t,r);if(r)this.umum(t,r,h.s.j);if(h.l){const b=h.s.j=='baring';t(b?'Duduk lepak':'Baring',()=>this.wakaf(h.l,!b),'tidur')}return true}
    const r=this.di;if(!r){const l=LOKASI[lokasiDekat(p.x,p.z).id],w=l.tapak?.wakaf;if(w&&!P.renang){const q=l.W(...w);if(Math.hypot(q[0]-p.x,q[1]-p.z)<3){t('Duduk lepak di wakaf',()=>this.wakaf(l),'tidur');t('Baring di wakaf',()=>this.wakaf(l,true),'tidur')}}return false}
    const[u,v]=this.ke(r,p.x,p.z);let b=null,bd=1.75;for(const s of DUDUK){const d=Math.hypot(u-s.x,v-s.z);if(d<bd){bd=d;b=s}}
    if(b)t({sofa:'Duduk di sofa',kerusi:'Duduk di meja',katil:'Baring di katil'}[b.j],()=>this.duduk(r,b),'tidur');if(b?.j=='katil')t('Tidur di katil',()=>{this.duduk(r,b);H.tidur({j:'katil'})},'tidur');
    if(b?.j=='kerusi')this.meja(t,r);if(Math.hypot(u-TV.x,v-TV.z)<2.3)this.tvAksi(t,r);this.umum(t,r,b?.j);return true}
  // pilihan yang sentiasa ada di mana-mana dalam rumah
  umum(t,r,kini){if(kini!='sofa')t('Duduk di sofa',()=>this.duduk(r,DUDUK[0]),'tidur');if(kini!='katil')t('Baring di katil',()=>this.duduk(r,DUDUK[4]),'tidur');if(kini!='sila')t('Bersila atas tikar',()=>this.duduk(r,SILA),'tidur')}
  tvAksi(t,r){t(this.tv==r?'Tutup TV':'Buka TV',()=>this.suisTV(r),'mata');if(this.tv==r)t('Tukar saluran',()=>{this.sal=(this.sal+1)%3;this.tt=0;this.G.bunyi.klik(.2)},'auto')}
  meja(t,r){const G=this.G,H=G.hidup,k=r.id,n=G.alam.hari;if(this.hidang[k]!==n)t('Makan nasi lemak',()=>{this.hidang[k]=n;H.lapar=klem(H.lapar+45,0,100);H.dahaga=klem(H.dahaga+10,0,100);G.ui.pesan('Nasi lemak sedap. Hidangan baharu disediakan esok.');G.ui.segar()},'api');if(H.dahaga<70)t('Minum air kosong',()=>{H.dahaga=Math.max(H.dahaga,70);G.bunyi.percik(.08);G.ui.pesan('Segar. Air di rumah ini percuma.');G.ui.segar()},'air');t('Buka beg makanan',()=>G.ui.buka('beg'),'beg')}
  kemas(dt){const G=this.G,P=G.pl;this.di=G.kend?null:P.rehat?.r||this.dalam(P.p);if(P.rehat){const H=G.hidup;H.tenaga=klem(H.tenaga+dt*(P.rehat.s.j=='katil'?2.2:P.rehat.s.j=='baring'?1.9:1.4),0,100);H.letih=Math.max(0,(H.letih||0)-dt*.03)}
    if(!this.tv)return;const r=this.tv,d=Math.hypot(P.p.x-r.x,P.p.z-r.z);if(d>40){this.suisTV(r);return}this.tt+=dt;if((this.tl=(this.tl||0)-dt)<0){this.tl=.12;
      // mod ekstrem: siaran terganggu pada waktu malam
      const E=(G.tetap.seram??3)>2&&1-G.alam.siang>.6;if(this.seramT>0)this.seramT-=.12;else if(E&&d<9&&this.tt>14&&Math.random()<.004){this.seramT=5;G.bunyi.bisik(.13);G.hantu.gS=1.2}
      this.lukisTV(this.tt);if(d<14&&(this.tb=(this.tb||0)-.12)<0){this.tb=.16+Math.random()*.3;G.bunyi.tv(this.seramT>0?3:this.sal,.03/(1+d*.25))}}}
  lukisTV(t){const g=this.c,W=192,H=112;const F=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},O=(c,x,y,a,b=a,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
    if(this.seramT>0){for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const v=60+Math.random()*90|0;F(`rgb(${v},${v},${v})`,x,y,4,4)}g.globalAlpha=klem((5-this.seramT)/2.5)*.9;O('#0a0808',96,62,24,46);O('#c9cdbf',96,46,13,18);O('#000',91,43,4,5);O('#000',101,43,4,5);O('#1a0404',96,55,4,klem((5-this.seramT)/4)*8+1);g.globalAlpha=1}
    else if(this.sal==0){F('#17406b',0,0,W,H);F('#2a6aa6',0,0,W,12);for(let i=0;i<5;i++)F('#1f5285',10+i*38,20,28,44);O('#2b2018',96,42,13,15);O('#c98e64',96,45,10,13);F('#b4232a',76,58,40,30);F('#fff',92,58,8,14);O('#3a1712',96,51,3,1+Math.abs(Math.sin(t*9))*2);F('#e9ebe8',0,86,W,26);F('#b4232a',0,86,46,12);g.fillStyle='#fff';g.font='700 9px sans-serif';g.fillText('BERITA',5,95);g.fillStyle='#14202c';g.font='600 10px sans-serif';const s=RIL.join('   •   ')+'   •   ',w=g.measureText(s).width,x=-(t*34%w);g.fillText(s,x,107);g.fillText(s,x+w,107)}
    else if(this.sal==1){F('#7cc0e8',0,0,W,46);O('#fff',40+t*3%200,16,16,6);F('#3f7a35',0,38,W,10);F('#1f6f8c',0,46,W,66);for(let i=0;i<3;i++){const x=(t*(16+i*7)+i*70)%(W+50)-25,y=66+i*15+Math.sin(t*2+i)*4,c=['#e0a030','#c9d6d8','#8a4a2a'][i];O(c,x,y,13,6);g.beginPath();g.moveTo(x-11,y);g.lineTo(x-21,y-6);g.lineTo(x-21,y+6);g.fill();O('#000',x+8,y-1,1.4)}g.strokeStyle='#fff';g.beginPath();g.moveTo(150,20);g.lineTo(120,58+Math.sin(t*3)*4);g.stroke();g.fillStyle='#fff';g.font='700 10px sans-serif';g.fillText('JOM MEMANCING',6,12)}
    else{F('#2f8a3c',0,0,W,H);for(let i=0;i<6;i++)F(i%2?'#2a7f37':'#339243',i*32,14,32,98);F('#fff',95,14,2,98);g.strokeStyle='#fff';g.beginPath();g.arc(96,63,16,0,7);g.stroke();F('#111',0,0,W,14);g.fillStyle='#fff';g.font='700 9px sans-serif';g.fillText(`KUNING 1 - 1 BIRU    ${(t/3|0)%90}:00`,8,10);for(let i=0;i<10;i++)O(i%2?'#f2c71d':'#2454c9',96+Math.sin(t*.7+i*2.1)*80,64+Math.cos(t*.5+i*1.7)*36,3.4,4.6);O('#fff',96+Math.sin(t*.7+2.1)*78,66+Math.cos(t*.5+1.7)*34,2)}
    this.tx.needsUpdate=true}
}
