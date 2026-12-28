// kokpit.js — dalaman Saga dan pacuan, meter motor dan radar bot: papan pemuka dua warna, panel meter hidup, radio berpaparan, gear, cermin dan wau kecil yang berayun.
import * as T from 'three';
import {kotak,silinder} from './binaan.js';
import {klem,tinggiDi} from './dunia.js';
const kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const F='"Barlow Condensed","Arial Narrow",sans-serif',PI=Math.PI;
// muka meter: kelajuan 0-180, bahan api, suhu enjin, jam dan lampu amaran
const LAJU=k=>PI*.78+klem(k/180)*PI*1.44,API=f=>PI*1.18+klem(f)*PI*.64;
function mukaMeter(){const[c,g]=kanvas(1024,320);g.fillStyle='#0b0c0d';g.fillRect(0,0,1024,320);
  const bulat=(x,y,r)=>{const q=g.createRadialGradient(x,y,r*.2,x,y,r);q.addColorStop(0,'#1b1d1f');q.addColorStop(1,'#0f1011');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#8f938f';g.stroke()};
  bulat(330,165,146);bulat(694,165,146);g.textAlign='center';g.textBaseline='middle';
  for(let k=0;k<=180;k+=10){const a=LAJU(k),b=k%20==0,x=Math.cos(a),y=Math.sin(a);g.strokeStyle=k>=130?'#ff7a45':'#f1ecd9';g.lineWidth=b?6:3;g.beginPath();g.moveTo(330+x*134,165+y*134);g.lineTo(330+x*(b?112:122),165+y*(b?112:122));g.stroke();if(b){g.fillStyle='#f1ecd9';g.font=`700 27px ${F}`;g.fillText(k,330+x*90,165+y*90)}}
  g.fillStyle='#c9c4b1';g.font=`600 22px ${F}`;g.fillText('km/j',330,118);g.fillStyle='#e9e4d2';g.fillRect(278,222,104,30);g.fillStyle='#17181a';g.font=`700 25px ${F}`;g.fillText('1 9 8 5 0 7',330,238);
  for(let i=0;i<=8;i++){const a=API(i/8),b=i%4==0,x=Math.cos(a),y=Math.sin(a);g.strokeStyle=i<2?'#ff5a36':'#f1ecd9';g.lineWidth=b?7:4;g.beginPath();g.moveTo(694+x*130,185+y*130);g.lineTo(694+x*(b?104:114),185+y*(b?104:114));g.stroke()}
  g.fillStyle='#f1ecd9';g.font=`700 30px ${F}`;g.fillText('K',610,138);g.fillText('P',778,138);g.font=`600 22px ${F}`;g.fillStyle='#c9c4b1';g.fillText('MINYAK',694,234);
  g.font=`700 24px ${F}`;for(const[x,t,k]of[[512,'◀  ▶','#37d067'],[512,'BATERI','#ff5a36'],[512,'BREK','#ff5a36'],[512,'LAMPU','#4aa8ff']].map((v,i)=>[v[0],v[1],v[2],i])){}
  [['◀   ▶','#2f9a52'],['BATERI','#7d3a2c'],['BREK','#7d3a2c'],['LAMPU','#2f5f8f']].forEach(([t,k],i)=>{g.fillStyle=k;g.fillText(t,512,84+i*52)});
  g.font=`700 26px ${F}`;g.fillStyle='#b9bdb8';g.fillText('E',82,232);g.fillText('H',82,98);g.strokeStyle='#f1ecd9';g.lineWidth=5;g.beginPath();g.arc(170,165,88,PI*.78,PI*1.22);g.stroke();g.fillStyle='#c9c4b1';g.font=`600 20px ${F}`;g.fillText('SUHU',118,166);
  g.strokeStyle='#4b4f4d';g.lineWidth=3;g.strokeRect(880,92,112,146);g.fillStyle='#c9c4b1';g.fillText('SAGA',936,128);g.font=`700 34px ${F}`;g.fillStyle='#f1ecd9';g.fillText('1.3 S',936,172);g.font=`600 20px ${F}`;g.fillStyle='#c9c4b1';g.fillText('1985',936,212);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
// pembantu yang dikongsi: bahan, keratan papan pemuka, corong angin, panel meter, paparan radio dan benda berayun
const S=(c,r=.8,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const bahan=()=>({gelap:S(0x44444a,.74),lembut:S(0x605e60,.86),hitam:S(0x141416,.55),kr:S(0xb8bcbe,.28,{metalness:.8}),kelabu:S(0x6d6c69,.8)});
const tarik=(p,x0,x1)=>{const n=p.length,q=[],u=[],ix=[];for(let i=0;i<n-1;i++){const[a,b]=[p[i],p[i+1]],k=q.length/3;for(const[z,y,w]of[a,b])for(const x of w?[-w,w]:[x0,x1]){q.push(x,y,z);u.push(x*2,z*2+y*2)}ix.push(k,k+1,k+2,k+1,k+3,k+2)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(q,3));o.setAttribute('uv',new T.Float32BufferAttribute(u,2));o.setIndex(ix);o.computeVertexNormals();return o};
const corongAngin=(H,hitam,kelabu,gelap)=>(x,y,z,w)=>{H.t(hitam,kotak(w,.062,.02,x,y,z));H.t(kelabu,kotak(w+.012,.006,.014,x,y+.034,z-.008),kotak(w+.012,.006,.014,x,y-.034,z-.008),kotak(.006,.068,.014,x-w/2-.003,y,z-.008),kotak(.006,.068,.014,x+w/2+.003,y,z-.008));for(let i=-2;i<=2;i++)H.t(gelap,kotak(w-.01,.004,.016,x,y+i*.012,z-.008,.45))};
function panelMeter(g,mt,cx,cy,cz,rx,hitam,L=.40,T_=.125){const mM=new T.MeshStandardMaterial({map:mt,emissiveMap:mt,emissive:0xffffff,emissiveIntensity:.12,roughness:.5}),jM=new T.MeshStandardMaterial({color:0xff5a26,emissive:0xff4a18,emissiveIntensity:.5,roughness:.5});
  const muka=new T.Group(),pl=new T.Mesh(new T.PlaneGeometry(L,T_),mM);muka.position.set(cx,cy,cz);muka.rotation.set(0,PI,0);muka.rotation.order='YXZ';muka.rotation.x=rx;muka.add(pl);g.add(muka);
  const jr=(x,y,p,l)=>{const j=new T.Group(),m=new T.Mesh(new T.BoxGeometry(p,.0045,.003),jM);m.position.x=p/2-.008;const pn=new T.Mesh(new T.CylinderGeometry(.008,.008,.006,14),hitam);pn.rotation.x=PI/2;j.add(m,pn);j.position.set((x-512)/1024*L,(160-y)/320*T_,.006);muka.add(j);return j};return{jr,mM,jM}}
function paparRadio(g,x,y,z,rx,L=.108){const[rc,rg]=kanvas(256,64),rT=new T.CanvasTexture(rc);rT.colorSpace=T.SRGBColorSpace;const rM=new T.MeshStandardMaterial({map:rT,emissiveMap:rT,emissive:0xffffff,emissiveIntensity:.9,roughness:.4}),rp=new T.Mesh(new T.PlaneGeometry(L,L/3.6),rM);rp.position.set(x,y,z);rp.rotation.set(rx,PI,0,'YXZ');g.add(rp);
  const radio=t=>{if(radio.t==t)return;radio.t=t;rg.fillStyle='#06140f';rg.fillRect(0,0,256,64);rg.fillStyle=t?'#ffb547':'#31443b';rg.font=`700 40px ${F}`;rg.textAlign='center';rg.textBaseline='middle';rg.fillText(t||'RADIO',128,34,240);rT.needsUpdate=true};radio('');return{radio,rM}}
const ayunan=wau=>{let a1=0,v1=0,a2=0,v2=0,w0;return(dt,k)=>{const h=Math.min(dt,.05),ax=klem((w0??k.v)-k.v,-1,1)/Math.max(h,.008)*.09,ay=k.v*k.st*.16;w0=k.v;v1+=(-a1*95-v1*2.6+ax*9)*h;a1=klem(a1+v1*h,-.7,.7);v2+=(-a2*95-v2*2.6+ay*20)*h;a2=klem(a2+v2*h,-.6,.6);wau.rotation.set(a1-k.pit,0,a2-k.rol)}};
export function binaKokpit(B,H,g,stir){
  const krim=S(0xc2a981,.85),krimT=S(0x9c8562,.88),{gelap,lembut,hitam,kr,kelabu}=bahan();
  // badan papan pemuka: keratan sisi ditarik sepanjang x
  lembut.side=krim.side=gelap.side=2;
  H.t(lembut,tarik([[.86,.897],[.70,.900],[.60,.892],[.545,.872],[.520,.842],[.518,.806]],-.752,.752));H.t(kr,kotak(1.50,.006,.008,0,.803,.516));
  H.t(krim,tarik([[.522,.800],[.530,.700],[.552,.665],[.62,.640],[.86,.635]],-.752,.752));
  // laci penumpang dan rak bawah
  H.t(krimT,kotak(.46,.105,.012,.44,.738,.522,.10));H.t(kr,kotak(.06,.014,.012,.44,.775,.512));H.t(gelap,kotak(.50,.014,.16,.44,.615,.62));
  // hud meter: bumbung melengkung dan rangka
  const cx=-.36,cy=.948,cz=.485;H.t(lembut,kotak(.47,.022,.17,cx,1.014,.548,-.10),kotak(.022,.125,.15,cx-.225,.952,.558),kotak(.022,.125,.15,cx+.225,.952,.558),kotak(.47,.05,.14,cx,.888,.565));H.t(hitam,kotak(.44,.13,.02,cx,cy,cz+.035));
  const{jr,mM,jM}=panelMeter(g,mukaMeter(),cx,cy,cz+.015,-.22,hitam),jL=jr(330,165,.052),jA=jr(694,185,.044),jS=jr(170,165,.036);
  // corong angin
  const corong=corongAngin(H,hitam,kelabu,gelap);
  for(const[x,w]of[[-.055,.095],[.055,.095],[-.685,.085],[.685,.085]])corong(x,.848,.520,w);
  // konsol tengah: radio, pemanas dan butang
  H.t(gelap,kotak(.27,.33,.06,0,.655,.530,.05),kotak(.24,.20,.32,0,.42,.44),kotak(.22,.10,.62,0,.395,.02));H.t(kr,kotak(.274,.005,.006,0,.790,.505),kotak(.274,.005,.006,0,.700,.500));
  const{radio,rM}=paparRadio(g,0,.758,.4935,-.05);
  H.t(hitam,kotak(.22,.062,.012,0,.748,.502,.05));for(const s of[-1,1])H.t(kr,silinder(.014,.015,.022,s*.082,.750,.490,PI/2,0,18));for(let i=0;i<5;i++)H.t(kelabu,kotak(.018,.009,.008,-.044+i*.022,.727,.494));
  for(const y of[.672,.648,.624]){H.t(hitam,kotak(.17,.006,.006,0,y,.496));H.t(kr,kotak(.012,.018,.012,-.05+((y*1e3|0)%7)*.016,y,.490))}for(const s of[-1,1])H.t(hitam,silinder(.012,.013,.02,s*.105,.648,.492,PI/2,0,14));
  // gear dan brek tangan
  H.t(hitam,silinder(.018,.055,.085,0,.485,.17,0,0,16),silinder(.007,.008,.17,0,.590,.150,-.16,0,8));{const k=new T.SphereGeometry(.027,16,12);k.scale(1,1.15,1);k.translate(0,.685,.135);H.t(hitam,k)}H.t(kr,silinder(.029,.030,.006,0,.525,.163,-.1,0,18));
  H.t(hitam,kotak(.026,.026,.24,.012,.500,-.17,-.30));H.t(kr,silinder(.008,.008,.02,.012,.543,-.055,PI/2-.3,0,10));
  // panel pintu
  for(const s of[-1,1]){H.t(krim,kotak(.012,.24,1.02,s*.760,.70,.06));H.t(gelap,kotak(.014,.012,1.04,s*.757,.825,.06),kotak(.014,.012,1.04,s*.757,.578,.06));H.t(lembut,kotak(.055,.045,.36,s*.735,.700,.02));H.t(kr,kotak(.010,.016,.075,s*.748,.775,.30),silinder(.016,.016,.02,s*.745,.655,.36,0,PI/2,14),kotak(.010,.010,.09,s*.735,.655,.32));H.t(hitam,silinder(.030,.030,.012,s*.735,.655,.36,0,PI/2,16));H.t(hitam,silinder(.075,.075,.010,s*.755,.48,.42,0,PI/2,22));
    H.t(kelabu,kotak(.30,.012,.12,s*.32,1.268,.085,.30))}H.t(kelabu,kotak(1.06,.008,1.05,0,1.285,-.45));
  // cermin pandang belakang dan wau kecil
  H.t(hitam,silinder(.007,.007,.06,0,1.265,.105,.5,0,8),kotak(.190,.052,.020,.02,1.222,.085,0,.16));H.t(S(0x4d5a62,.16,{metalness:.8}),kotak(.176,.041,.004,.0218,1.222,.0735,0,.16));
  const wau=new T.Group();wau.position.set(.02,1.196,.085);{const W=new T.Group(),bn=(m,p,z)=>{const s=new T.Shape();p.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const o=new T.Mesh(new T.ShapeGeometry(s),m);o.position.z=z;W.add(o)},mr=S(0xc62f22,.7,{side:2}),em=S(0xf2b63a,.6,{side:2}),tl=new T.Mesh(new T.CylinderGeometry(.0009,.0009,.055,4),S(0xe8e2cf));tl.position.y=-.0275;W.add(tl);
    const sayap=k=>{const p=[];for(let i=0;i<=20;i++){const a=i/20*PI;p.push([Math.cos(a)*.040*k,Math.pow(Math.sin(a),1.5)*.015*k-.071])}for(let i=20;i>=0;i--){const a=i/20*PI;p.push([Math.cos(a)*.040*k,-Math.pow(Math.sin(a),1.5)*.012*k-.071])}return p};bn(mr,sayap(1),0);bn(em,sayap(.62),-.0006);bn(mr,sayap(.34),-.0012);
    const bl=(R,m,z)=>{const s=new T.Shape();s.absarc(0,-.108,R,PI*1.02,PI*1.98,false);s.absarc(0,-.099,R*.93,PI*1.93,PI*1.07,true);const o=new T.Mesh(new T.ShapeGeometry(s,18),m);o.position.z=z;W.add(o)};bl(.026,mr,0);const bt=new T.Mesh(new T.BoxGeometry(.002,.062,.002),em);bt.position.y=-.09;W.add(bt);for(const s of[-1,1]){const r=new T.Mesh(new T.CylinderGeometry(.0012,.003,.030,6),em);r.position.set(s*.018,-.135,0);W.add(r)}wau.add(W)}g.add(wau);
  // stereng: gelang tebal, dua jejari lebar dan pad hon berlambang
  const old=stir.children[0];stir.remove(old);const s=new T.Group(),m=(ge,b)=>{const o=new T.Mesh(ge,b);o.castShadow=true;s.add(o);return o};m(new T.TorusGeometry(.183,.0155,12,48),hitam);
  {const p=new T.Shape();p.moveTo(-.172,.012);p.quadraticCurveTo(-.09,.040,0,.042);p.quadraticCurveTo(.09,.040,.172,.012);p.lineTo(.172,-.022);p.quadraticCurveTo(.10,-.030,.062,-.062);p.quadraticCurveTo(0,-.082,-.062,-.062);p.quadraticCurveTo(-.10,-.030,-.172,-.022);const e=new T.ExtrudeGeometry(p,{depth:.018,bevelEnabled:true,bevelSize:.005,bevelThickness:.006,bevelSegments:3,curveSegments:10});e.translate(0,0,-.004);m(e,gelap);const lb=new T.CylinderGeometry(.019,.019,.004,24);lb.rotateX(PI/2);lb.translate(0,-.016,-.0125);m(lb,kr);const l2=new T.CylinderGeometry(.013,.013,.004,5);l2.rotateX(PI/2);l2.translate(0,-.016,-.0145);m(l2,S(0xb8231c,.4))}
  stir.add(s);
  // hidupkan jarum, paparan dan ayunan wau
  const ayun=ayunan(wau);return{kemas(dt,k,nm,rad){const l=Math.abs(k.v)*3.6;jL.rotation.z=-LAJU(l);jA.rotation.z=-API(k.api/k.D.tangki);jS.rotation.z=-(PI*1.20-klem(.25+Math.abs(k.gas)*.12+l/400)*PI*.40);mM.emissiveIntensity=.16+.34*nm;jM.emissiveIntensity=.5+.7*nm;rM.emissiveIntensity=.8+.5*nm;radio(rad);
    ayun(dt,k)}}}

// ---- pacuan empat roda: papan pemuka tegak berpanel besi warna badan, meter putaran enjin, kompas dan meter condong yang hidup
const PUT=v=>PI*.78+klem(v/6)*PI*1.44,LAJUP=k=>PI*.78+klem(k/160)*PI*1.44,ATAS=f=>PI*1.18+klem(f)*PI*.64;
function mukaPacuan(){const[c,g]=kanvas(1024,320);g.fillStyle='#0b0c0d';g.fillRect(0,0,1024,320);g.textAlign='center';g.textBaseline='middle';
  const besar=(x,maks,lk,lb,merah,unit,sd)=>{g.fillStyle='#121314';g.beginPath();g.arc(x,160,150,0,7);g.fill();g.lineWidth=6;g.strokeStyle='#9a9e99';g.stroke();for(let i=0;i<=maks/lk;i++){const v=i*lk,a=sd(v),b=Math.abs(v/lb-Math.round(v/lb))<.01,X=Math.cos(a),Y=Math.sin(a);g.strokeStyle=v>=merah?'#ff5a36':'#f4f0de';g.lineWidth=b?7:3;g.beginPath();g.moveTo(x+X*138,160+Y*138);g.lineTo(x+X*(b?114:125),160+Y*(b?114:125));g.stroke();if(b){g.fillStyle=v>=merah?'#ff7a55':'#f4f0de';g.font=`700 31px ${F}`;g.fillText(Math.round(v),x+X*90,160+Y*90)}}g.fillStyle='#c9c4b1';g.font=`600 22px ${F}`;g.fillText(unit,x,218)};
  besar(200,160,10,20,120,'km/j',LAJUP);besar(824,6,.5,1,5,'x1000 pusingan',PUT);
  const kecil=(y,k,p,t,m)=>{for(let i=0;i<=8;i++){const a=ATAS(i/8),b=i%4==0,X=Math.cos(a),Y=Math.sin(a);g.strokeStyle=m(i)?'#ff5a36':'#f4f0de';g.lineWidth=b?7:4;g.beginPath();g.moveTo(512+X*100,y+Y*100);g.lineTo(512+X*(b?78:87),y+Y*(b?78:87));g.stroke()}g.fillStyle='#f4f0de';g.font=`700 28px ${F}`;g.fillText(k,418,y-8);g.fillText(p,606,y-8);g.fillStyle='#c9c4b1';g.font=`600 20px ${F}`;g.fillText(t,512,y+24)};
  kecil(122,'K','P','MINYAK',i=>i<2);kecil(270,'S','P','SUHU',i=>i>6);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
// kad bulat untuk kompas dan meter condong
function kad(jenis){const[c,g]=kanvas(192,192);g.translate(96,96);g.textAlign='center';g.textBaseline='middle';const cr='#f4f0de';
  if(jenis=='kompas'){g.fillStyle='#101214';g.beginPath();g.arc(0,0,94,0,7);g.fill();for(let i=0;i<24;i++){g.save();g.rotate(i/24*PI*2);g.fillStyle=cr;if(i%6)g.fillRect(-2,-88,4,i%3?9:16);else{g.fillStyle=i?cr:'#ff5a36';g.font=`700 44px ${F}`;g.fillText('UTSB'[i/6],0,-66)}g.restore()}}
  else if(jenis=='dail'){g.fillStyle='#101214';g.beginPath();g.arc(0,0,94,0,7);g.fill();for(const s of[0,PI])for(let i=-4;i<=4;i++){g.save();g.rotate(PI/2+s+i*PI/18);g.fillStyle=Math.abs(i)>2?'#ff5a36':cr;g.fillRect(-2,-90,4,i%2?10:18);g.restore()}g.fillStyle='#3d4a3a';g.fillRect(-58,-2,116,3)}
  else{g.strokeStyle='#ffb547';g.lineWidth=5;g.beginPath();g.moveTo(-84,0);g.lineTo(-60,0);g.moveTo(60,0);g.lineTo(84,0);g.stroke();g.fillStyle='#ffb547';if(jenis=='belakang'){g.fillRect(-34,-12,68,30);g.fillRect(-26,-38,52,28);g.fillRect(-36,14,15,24);g.fillRect(21,14,15,24);g.fillStyle='#101214';g.fillRect(-20,-32,40,17)}
    else{g.fillRect(-50,-10,100,22);g.fillRect(-14,-34,34,26);g.beginPath();g.arc(-30,16,13,0,7);g.arc(32,16,13,0,7);g.fill();g.fillStyle='#101214';g.fillRect(-8,-29,21,16)}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function binaKokpitPacuan(B,H,g,stir,C){
  const{gelap,lembut,hitam,kr,kelabu}=bahan(),besi=S(C.color.getHex(),.5,{metalness:.25}),kulit=S(0x8c6b47,.8),lantai=S(0x2c2b29,.95);besi.color.offsetHSL(0,.02,.07);lembut.side=besi.side=gelap.side=2;const cx=stir.position.x,z0=.930;
  // papan pemuka: bantal atas, panel besi, bantal lutut
  H.t(lembut,tarik([[1.30,1.205,.80],[1.16,1.272,.80],[1.00,1.292,.80],[.925,1.284,.805],[.900,1.262,.81],[.898,1.232,.82]]));H.t(besi,tarik([[.905,1.234,.82],[.915,1.085,.845]]));H.t(gelap,tarik([[.905,1.088,.845],[.930,1.030,.85],[1.02,.985,.85],[1.28,.975,.85]]));H.t(kr,kotak(1.64,.006,.008,0,1.230,.901),kotak(1.69,.006,.008,0,1.087,.905));
  // rumah meter
  const cy=1.334;H.t(lembut,kotak(.49,.020,.16,cx,1.424,z0+.080,-.04),kotak(.024,.15,.15,cx-.236,1.348,z0+.085),kotak(.024,.15,.15,cx+.236,1.348,z0+.085),kotak(.49,.03,.17,cx,1.272,z0+.07));H.t(hitam,kotak(.46,.14,.02,cx,cy,z0+.05));
  const{jr,mM,jM}=panelMeter(g,mukaPacuan(),cx,cy,z0+.026,-.20,hitam),jL=jr(200,160,.053),jP=jr(824,160,.053),jA=jr(512,122,.036),jS=jr(512,270,.036);
  // tiga jam bulat di tengah: condong sisi, kompas, condong depan
  const kM=[],pusar=[];for(const[x,a,b]of[[.105,'dail','belakang'],[0,null,'kompas'],[-.105,'dail','sisi']]){H.t(hitam,silinder(.050,.054,.09,x,1.345,.985,PI/2+.16,0,26));H.t(kr,(()=>{const t=new T.TorusGeometry(.0475,.0035,8,30);t.rotateX(.16);t.translate(x,1.352,.939);return t})());const q=new T.Group();q.position.set(x,1.352,.9385);q.rotation.set(-.16,PI,0,'YXZ');for(const[i,j]of[a,b].entries())if(j){const t=kad(j),m=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.12,roughness:.5,transparent:true});kM.push(m);const o=new T.Mesh(new T.CircleGeometry(.0455,30),m);o.position.z=i*.0012;q.add(o);if(i)pusar.push(o)}if(!a){const t=new T.Mesh(new T.ConeGeometry(.005,.012,3),jM);t.rotation.z=PI;t.position.set(0,.040,.003);q.add(t)}g.add(q)}
  H.t(lembut,kotak(.36,.035,.12,0,1.300,.985));
  // corong angin, radio dan suis di panel besi
  const corong=corongAngin(H,hitam,kelabu,gelap);for(const[x,w]of[[-.745,.10],[.745,.10]])corong(x,1.175,.905,w);
  H.t(hitam,kotak(.25,.115,.03,0,1.160,.912));H.t(kr,kotak(.256,.005,.008,0,1.219,.900),kotak(.256,.005,.008,0,1.101,.900));const{radio,rM}=paparRadio(g,0,1.180,.8955,-.02);for(const s of[-1,1])H.t(kr,silinder(.015,.016,.022,s*.093,1.178,.888,PI/2,0,18));for(let i=0;i<5;i++)H.t(kelabu,kotak(.022,.012,.010,-.054+i*.027,1.128,.896));
  for(let i=0;i<4;i++){const x=-.165-i*.034;H.t(hitam,kotak(.024,.034,.010,x,1.118,.906));H.t(i==1?S(0xc8401f,.5):kelabu,kotak(.012,.018,.012,x,1.122,.900,.3))}
  // pemegang tangan dan laci penumpang
  H.t(hitam,silinder(.013,.013,.26,.46,1.205,.862,0,PI/2,12),kotak(.022,.022,.05,.335,1.205,.882),kotak(.022,.022,.05,.585,1.205,.882));H.t(gelap,kotak(.40,.004,.004,.46,1.178,.906),kotak(.40,.004,.004,.46,1.100,.912));H.t(kr,kotak(.05,.014,.012,.46,1.160,.903));
  // terowong gear, dua batang gear dan brek tangan
  H.t(lantai,kotak(.30,.24,1.10,0,.74,.52),kotak(.34,.30,.22,0,.90,.94));H.t(gelap,kotak(.24,.05,.44,0,.875,-.02));for(const[x,z,t,k]of[[.02,.60,.27,.027],[-.075,.50,.17,.021]]){H.t(hitam,silinder(.014,.055,.07,x,.890,z,0,0,16));H.t(kr,silinder(.007,.008,t,x,.890+t/2,z-t*.10,-.20,0,8));const o=new T.SphereGeometry(k,16,12);o.scale(1,1.15,1);o.translate(x,.890+t,z-t*.20);H.t(hitam,o)}
  H.t(hitam,kotak(.028,.028,.26,.075,.950,.20,-.30));
  // panel pintu, pemegang, pemutar tingkap, pembesar suara
  for(const s of[-1,1]){H.t(besi,kotak(.012,.40,1.16,s*.846,.965,.30));H.t(gelap,kotak(.030,.034,1.18,s*.842,1.180,.30),kotak(.016,.17,.80,s*.840,.885,.34));H.t(lembut,kotak(.06,.05,.38,s*.815,1.030,.22));H.t(kr,kotak(.010,.018,.085,s*.834,1.120,.55),silinder(.017,.017,.022,s*.828,.995,.60,0,PI/2,14),kotak(.010,.010,.10,s*.818,.995,.555));H.t(hitam,silinder(.030,.030,.012,s*.834,.995,.60,0,PI/2,16),silinder(.080,.080,.012,s*.832,.885,.64,0,PI/2,22));
    // tiang cermin depan, tiang tengah dan pelindung matahari
    const tiang=(a,b,t,m)=>{const v=new T.Vector3().subVectors(b,a),o=new T.BoxGeometry(t,t*.8,v.length()+.03);o.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),v.clone().normalize()));o.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);H.t(m,o)},V=(x,y,z)=>new T.Vector3(s*x,y,z);tiang(V(.645,1.835,.55),V(.690,1.455,1.02),.050,C);tiang(V(.690,1.455,1.02),V(.765,1.155,1.33),.050,C);tiang(V(.645,1.840,-.52),V(.645,1.840,.55),.050,C);tiang(V(.655,1.825,-.16),V(.850,1.190,-.16),.060,C);
    H.t(kelabu,kotak(.40,.014,.13,s*.31,1.825,.475,.22));H.t(S(0x8b9da6,.18,{metalness:.15}),kotak(.150,.125,.004,s*1.02,1.30,.868))}
  H.t(C,kotak(1.26,.035,.05,0,1.855,.555));H.t(kelabu,kotak(1.04,.010,1.00,0,1.866,-.02));
  // cermin pandang belakang dan umpan ikan kecil yang berayun
  H.t(hitam,silinder(.007,.007,.07,0,1.800,.570,.5,0,8),kotak(.210,.056,.020,.02,1.752,.545,0,.16));H.t(S(0x4d5a62,.16,{metalness:.8}),kotak(.194,.044,.004,.0218,1.752,.5335,0,.16));
  const um=new T.Group();um.position.set(.02,1.725,.545);{const W=new T.Group(),t=(ge,m)=>{const o=new T.Mesh(ge,m);W.add(o);return o},hj=S(0x2f8f5b,.35,{metalness:.3}),pr=S(0xe6e2d2,.35,{metalness:.3}),mr=S(0xd2391f,.45,{side:2});t(new T.CylinderGeometry(.0009,.0009,.05,4),pr).position.y=-.025;
    const bd=(k,m,y)=>{const o=new T.SphereGeometry(1,20,14);o.scale(.036*k,.0135*k,.009*k);const q=t(o,m);q.position.y=-.064+y;return q};bd(1,hj,.0015);bd(.96,pr,-.0025);const e=new T.Shape();e.moveTo(-.030,0);e.quadraticCurveTo(-.044,.010,-.056,.016);e.quadraticCurveTo(-.048,0,-.056,-.016);e.quadraticCurveTo(-.044,-.010,-.030,0);t(new T.ShapeGeometry(e),mr).position.y=-.064;const f=new T.Shape();f.moveTo(-.012,.010);f.quadraticCurveTo(-.006,.024,.010,.012);t(new T.ShapeGeometry(f),mr).position.y=-.064;
    for(const s of[-1,1]){const o=t(new T.SphereGeometry(.0032,10,8),S(0xffd75a,.3));o.position.set(.023,-.0615,s*.0062);const p=t(new T.SphereGeometry(.0018,8,6),hitam);p.position.set(.0238,-.0615,s*.0088)}for(const x of[-.010,.012]){const k=new T.TorusGeometry(.0055,.0008,6,14,PI*1.3);k.rotateZ(PI*.9);k.translate(x,-.086,0);t(k,kr)}um.add(W)}g.add(um);
  // stereng tiga jejari; condong ke hadapan seperti tiangnya
  const old=stir.children[0];stir.remove(old);const r=new T.Group(),m=(ge,b)=>{const o=new T.Mesh(ge,b);o.castShadow=true;r.add(o);return o};m(new T.TorusGeometry(.183,.0160,12,48),hitam);for(const a of[0,PI,-PI/2]){const j=new T.BoxGeometry(.135,.034,.007);j.translate(.112,0,.010);j.rotateZ(a);m(j,kr);for(let i=0;i<3;i++){const l=new T.CylinderGeometry(.0075-i*.001,.0075-i*.001,.0085,14);l.rotateX(PI/2);l.translate(.082+i*.028,0,.010);l.rotateZ(a);m(l,hitam)}}{const p=new T.CylinderGeometry(.050,.058,.030,28);p.rotateX(PI/2);p.translate(0,0,.004);m(p,gelap);const c=new T.CylinderGeometry(.024,.024,.004,24);c.rotateX(PI/2);c.translate(0,0,-.012);m(c,kr);const c2=new T.CylinderGeometry(.019,.019,.004,24);c2.rotateX(PI/2);c2.translate(0,0,-.014);m(c2,besi)}stir.add(r);
  const ayun=ayunan(um);let pm=.8;return{kemas(dt,k,nm,rad){const l=Math.abs(k.v)*3.6,gr=l<18?l/18:l<42?(l-18)/24*.65+.35:l<75?(l-42)/33*.6+.4:(l-75)/60*.5+.45,ps=k.api>0?.8+gr*2.6+Math.abs(k.gas||0)*.7:0;pm+=(ps-pm)*(1-Math.exp(-dt*5));jL.rotation.z=-LAJUP(l);jP.rotation.z=-PUT(pm);jA.rotation.z=-ATAS(k.api/k.D.tangki);jS.rotation.z=-ATAS(klem(.38+pm*.03));
    pusar[0].rotation.z=-k.rol;pusar[1].rotation.z=PI-k.yaw;pusar[2].rotation.z=-k.pit;const t=.16+.34*nm;mM.emissiveIntensity=t;for(const q of kM)q.emissiveIntensity=t;jM.emissiveIntensity=.5+.7*nm;rM.emissiveIntensity=.8+.5*nm;radio(rad);ayun(dt,k)}}}

// ---- motor: jam bulat di tengah bar dengan laju, minyak, lampu gear kosong (N) dan lampu utama. Dipasang pada stang supaya membelok bersama
const LAJUM=k=>PI*.80+klem(k/100)*PI*1.40,APIM=f=>PI*1.22+klem(f)*PI*.56;
function mukaMotor(){const[c,g]=kanvas(384,384);g.translate(192,192);g.fillStyle='#0e0f10';g.beginPath();g.arc(0,0,192,0,7);g.fill();g.textAlign='center';g.textBaseline='middle';
  for(let k=0;k<=100;k+=5){const a=LAJUM(k),b=k%20==0,X=Math.cos(a),Y=Math.sin(a);g.strokeStyle=k>=80?'#ff5a36':'#f4f0de';g.lineWidth=b?9:k%10?3:6;g.beginPath();g.moveTo(X*178,Y*178);g.lineTo(X*(b?146:k%10?164:156),Y*(b?146:k%10?164:156));g.stroke();if(b){g.fillStyle=k>=80?'#ff7a55':'#f4f0de';g.font=`700 42px ${F}`;g.fillText(k,X*117,Y*117)}}
  g.fillStyle='#c9c4b1';g.font=`600 26px ${F}`;g.fillText('km/j',0,-62);
  for(let i=0;i<=4;i++){const a=APIM(i/4),X=Math.cos(a),Y=Math.sin(a);g.strokeStyle=i?'#f4f0de':'#ff5a36';g.lineWidth=i%4?5:8;g.beginPath();g.moveTo(X*66,150+Y*66);g.lineTo(X*52,150+Y*52);g.stroke()}g.fillStyle='#f4f0de';g.font=`700 28px ${F}`;g.fillText('K',-74,138);g.fillText('P',74,138);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function meterMotor(F_,st){const{hitam,kr}=bahan(),R=.068,q=new T.Group();q.position.set(0,1.185,.045);q.rotation.set(-.72,PI,0,'YXZ');
  const t=mukaMotor(),mM=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.14,roughness:.45}),jM=new T.MeshStandardMaterial({color:0xff5a26,emissive:0xff4a18,emissiveIntensity:.5,roughness:.5}),m=(g,b,p=q)=>{const o=new T.Mesh(g,b);p.add(o);return o};
  m(new T.CircleGeometry(R,40),mM).position.z=.001;const bd=new T.CylinderGeometry(R+.004,R*.72,.056,30);bd.rotateX(PI/2);bd.translate(0,0,-.029);const b=m(bd,hitam);b.castShadow=true;m(new T.TorusGeometry(R+.002,.0045,8,40),kr);
  const jr=(x,y,p,l)=>{const j=new T.Group(),a=new T.BoxGeometry(p,l,.002);a.translate(p/2-.006,0,0);m(a,jM,j);const c=new T.CylinderGeometry(l*1.7,l*1.7,.004,14);c.rotateX(PI/2);m(c,hitam,j);j.position.set(x,y,.004);q.add(j);return j},k=R/192,jL=jr(0,0,.056,.0042),jA=jr(0,-150*k,.024,.0028);
  const lampu=(x,y,w)=>{const M=new T.MeshStandardMaterial({color:0x15181a,emissive:w,emissiveIntensity:0,roughness:.4}),o=m(new T.CircleGeometry(.0058,16),M);o.position.set(x,y,.0025);return M},lN=lampu(-.022,-.012,0x2fe06a),lU=lampu(.022,-.012,0x3f9cff);st.add(q);
  // tangkai kecil dari kepala motor
  for(const s of[-1,1])F_.t(kr,silinder(.006,.006,.12,s*.030,1.115,.055,.12,0,8));
  return{kemas(dt,k,nm){const l=Math.abs(k.v)*3.6;jL.rotation.z=-LAJUM(l);jA.rotation.z=-APIM(k.api/k.D.tangki);const t=.14+.42*nm;mM.emissiveIntensity=t;jM.emissiveIntensity=.5+.7*nm;lN.emissiveIntensity=l<1?1.3:0;lU.emissiveIntensity=nm>.3?1.3:0}}}
// ---- bot: skrin radar ikan di atas tiang kecil. Hadapan bot di atas; warna ikut saiz ikan. Di sebelahnya: dalam air, laju dan minyak
const JR=32,NR=26;
export function radarBot(H,g){const{gelap,hitam,kr}=bahan(),z=.06,y=.745,rx=-.42,W=640,T0=432,L=.50,T_=L*T0/W,mirip=(m,w,h,d,dx,dy,dz)=>{const o=kotak(w,h,d,dx,dy,dz);o.rotateX(-rx);o.translate(0,y,z);H.t(m,o)};
  // tiang, tapak, kotak kalis air, pelindung matahari dan tombol
  H.t(kr,silinder(.026,.026,.50,0,.35,z+.06,0,0,16));H.t(hitam,silinder(.075,.085,.02,0,.112,z+.06,0,0,20),silinder(.040,.050,.08,0,.590,z+.07,0,0,16));
  mirip(gelap,L+.05,T_+.085,.075,0,-.018,.044);mirip(hitam,L+.02,T_+.02,.02,0,0,.012);mirip(gelap,L+.07,.016,.12,0,T_/2+.030,.010);for(const s of[-1,1])mirip(gelap,.014,T_+.05,.09,s*(L/2+.028),0,.022);
  for(let i=0;i<4;i++)mirip(i?kr:S(0xc8401f,.5),.034,.012,.012,.12-i*.055,-T_/2-.034,.004);
  const[c,q]=kanvas(W,T0),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;const M=new T.MeshBasicMaterial({map:t}),sk=new T.Mesh(new T.PlaneGeometry(L,T_),M);sk.position.set(0,y,z-.001);sk.rotation.set(rx,PI,0,'YXZ');g.add(sk);
  const[dc,dg]=kanvas(NR,NR),dm=dg.createImageData(NR,NR);let td=0,tl=0,sp=0,senarai=[],bil=0,dalam=0;
  const cx=212,cy=216,R=196;
  const tulis=(x,yy,s,w,u,al='left')=>{q.fillStyle=w;q.font=`700 ${s}px ${F}`;q.textAlign=al;q.fillText(u,x,yy)};
  const lukis=k=>{const G=k.G,p=k.p,fx=Math.sin(k.yaw),fz=Math.cos(k.yaw),Q=(x,zz)=>{const dx=x-p.x,dz=zz-p.z;return[cx+(-dx*fz+dz*fx)/JR*R,cy-(dx*fx+dz*fz)/JR*R]};
    q.fillStyle='#07141a';q.fillRect(0,0,W,T0);q.textBaseline='middle';q.save();q.beginPath();q.arc(cx,cy,R,0,7);q.clip();q.imageSmoothingEnabled=true;q.drawImage(dc,cx-R,cy-R,R*2,R*2);
    for(let i=0;i<14;i++){q.fillStyle=`rgba(120,255,190,${.17*(1-i/14)})`;q.beginPath();q.moveTo(cx,cy);q.arc(cx,cy,R,sp-(i+1)*.07,sp-i*.07);q.fill()}
    q.strokeStyle='rgba(170,255,214,.40)';q.lineWidth=2.5;for(const r of[.333,.666]){q.beginPath();q.arc(cx,cy,R*r,0,7);q.stroke()}q.beginPath();q.moveTo(cx-R,cy);q.lineTo(cx+R,cy);q.moveTo(cx,cy-R);q.lineTo(cx,cy+R);q.stroke();
    const K=new Map();bil=0;for(const i of G.K.ikan){const d=Math.hypot(i.p.x-p.x,i.p.z-p.z);if(d>JR)continue;bil++;const[x,v]=Q(i.p.x,i.p.z);let sd=(Math.atan2(v-cy,x-cx)-sp)%(PI*2);if(sd>0)sd-=PI*2;q.globalAlpha=1+sd/(PI*2)*.5;q.fillStyle=i.L>.7?'#ff6a48':i.L>.35?'#ffd257':'#b6ffe2';q.beginPath();q.arc(x,v,7+Math.min(9,i.L*9),0,7);q.fill();const o=K.get(i.id);if(!o||d<o.d)K.set(i.id,{d,s:i.sp,b:Math.max(o?.b||0,i.L)})}q.globalAlpha=1;
    if(G.kend==k&&['air','lawan'].includes(G.pc.s)){const[x,v]=Q(G.pc.p.x,G.pc.p.z);q.strokeStyle='#fff';q.lineWidth=5;q.beginPath();q.arc(x,v,13,0,7);q.stroke()}
    q.fillStyle='#fff';q.beginPath();q.moveTo(cx,cy-22);q.lineTo(cx+15,cy+17);q.lineTo(cx,cy+8);q.lineTo(cx-15,cy+17);q.fill();q.restore();q.strokeStyle='#dfe8df';q.lineWidth=5;q.beginPath();q.arc(cx,cy,R,0,7);q.stroke();
    {const x=cx-fx*(R-24),v=cy+fz*(R-24);q.fillStyle='#07141a';q.beginPath();q.arc(x,v,19,0,7);q.fill();tulis(x,v+1,30,'#ff6a48','U','center')}
    // lajur maklumat
    const X=436;tulis(X,32,34,'#a9cfc4','DALAM AIR');tulis(X,84,66,'#b6ffe2',dalam.toFixed(1)+' m');tulis(X,140,34,'#a9cfc4','LAJU');tulis(X,186,50,'#f4f0de',Math.round(Math.abs(k.v)*3.6)+' km/j');tulis(X,234,34,'#a9cfc4','MINYAK');const f=klem(k.api/k.D.tangki);q.fillStyle='#22363a';q.fillRect(X,258,180,20);q.fillStyle=f<.2?'#ff6a48':'#4fd08a';q.fillRect(X,258,180*f,20);
    tulis(X,312,38,'#f4f0de',bil?bil+' ikan':'Tiada ikan');senarai=[...K.values()].sort((a,b)=>a.d-b.d).slice(0,2);senarai.forEach((a,i)=>{q.fillStyle=a.b>.7?'#ff8a6c':a.b>.35?'#ffd257':'#b6ffe2';q.font=`700 36px ${F}`;q.textAlign='left';const nm=a.s.nama.replace(/^Ikan /i,'');q.fillText(`${nm[0].toUpperCase()+nm.slice(1)} ${Math.round(a.d)} m`,X,355+i*42,196)});t.needsUpdate=true};
  return{kemas(dt,k,nm){M.color.setScalar(1-.25*nm);sp=(sp+dt/2.4*PI*2)%(PI*2);if((td-=dt)<0){td=.3;dalam=Math.max(0,-tinggiDi(k.p.x,k.p.z));const fx=Math.sin(k.yaw),fz=Math.cos(k.yaw),d=dm.data;for(let j=0;j<NR;j++)for(let i=0;i<NR;i++){const a=(i+.5-NR/2)/NR*2*JR,b=(NR/2-j-.5)/NR*2*JR,h=tinggiDi(k.p.x-fz*a+fx*b,k.p.z+fx*a+fz*b),o=(j*NR+i)*4;if(h<-.25){const v=klem(-h/9);d[o]=16-8*v;d[o+1]=92-46*v;d[o+2]=104-40*v}else{d[o]=38;d[o+1]=52;d[o+2]=36}d[o+3]=255}dg.putImageData(dm,0,0)}
    if((tl-=dt)<0){tl=k.G.mod=='fp'?.07:.25;lukis(k)}}}}
