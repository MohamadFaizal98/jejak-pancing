// kokpit.js — dalaman Saga: papan pemuka dua warna, panel meter hidup, radio berpaparan, gear, cermin dan wau kecil yang berayun.
import * as T from 'three';
import {kotak,silinder} from './binaan.js';
import {klem} from './dunia.js';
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
export function binaKokpit(B,H,g,stir){
  const S=(c,r=.8,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o}),gelap=S(0x44444a,.74),lembut=S(0x605e60,.86),krim=S(0xc2a981,.85),krimT=S(0x9c8562,.88),hitam=S(0x141416,.55),kr=S(0xb8bcbe,.28,{metalness:.8}),kelabu=S(0x6d6c69,.8);
  // badan papan pemuka: keratan sisi ditarik sepanjang x
  const tarik=(p,x0,x1)=>{const n=p.length,q=[],u=[],ix=[];for(let i=0;i<n-1;i++){const[a,b]=[p[i],p[i+1]],k=q.length/3;for(const[z,y]of[a,b])for(const x of[x0,x1]){q.push(x,y,z);u.push(x*2,z*2+y*2)}ix.push(k,k+1,k+2,k+1,k+3,k+2)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(q,3));o.setAttribute('uv',new T.Float32BufferAttribute(u,2));o.setIndex(ix);o.computeVertexNormals();return o};
  lembut.side=krim.side=gelap.side=2;
  H.t(lembut,tarik([[.86,.897],[.70,.900],[.60,.892],[.545,.872],[.520,.842],[.518,.806]],-.752,.752));H.t(kr,kotak(1.50,.006,.008,0,.803,.516));
  H.t(krim,tarik([[.522,.800],[.530,.700],[.552,.665],[.62,.640],[.86,.635]],-.752,.752));
  // laci penumpang dan rak bawah
  H.t(krimT,kotak(.46,.105,.012,.44,.738,.522,.10));H.t(kr,kotak(.06,.014,.012,.44,.775,.512));H.t(gelap,kotak(.50,.014,.16,.44,.615,.62));
  // hud meter: bumbung melengkung dan rangka
  const cx=-.36,cy=.948,cz=.485;H.t(lembut,kotak(.47,.022,.17,cx,1.014,.548,-.10),kotak(.022,.125,.15,cx-.225,.952,.558),kotak(.022,.125,.15,cx+.225,.952,.558),kotak(.47,.05,.14,cx,.888,.565));H.t(hitam,kotak(.44,.13,.02,cx,cy,cz+.035));
  const mt=mukaMeter(),mM=new T.MeshStandardMaterial({map:mt,emissiveMap:mt,emissive:0xffffff,emissiveIntensity:.12,roughness:.5});
  const muka=new T.Group(),pl=new T.Mesh(new T.PlaneGeometry(.40,.125),mM);muka.position.set(cx,cy,cz+.015);muka.rotation.set(0,PI,0);muka.rotation.order='YXZ';muka.rotation.x=-.22;muka.add(pl);
  const jr=(x,y,p,l)=>{const j=new T.Group(),m=new T.Mesh(new T.BoxGeometry(p,.0045,.003),jM);m.position.x=p/2-.008;const pn=new T.Mesh(new T.CylinderGeometry(.008,.008,.006,14),hitam);pn.rotation.x=PI/2;j.add(m,pn);j.position.set((x-512)/1024*.40,(160-y)/320*.125,.006);muka.add(j);return j},jM=new T.MeshStandardMaterial({color:0xff5a26,emissive:0xff4a18,emissiveIntensity:.5,roughness:.5}),jL=jr(330,165,.052),jA=jr(694,185,.044),jS=jr(170,165,.036);g.add(muka);
  // corong angin
  const corong=(x,y,z,w)=>{H.t(hitam,kotak(w,.062,.02,x,y,z));H.t(kelabu,kotak(w+.012,.006,.014,x,y+.034,z-.008),kotak(w+.012,.006,.014,x,y-.034,z-.008),kotak(.006,.068,.014,x-w/2-.003,y,z-.008),kotak(.006,.068,.014,x+w/2+.003,y,z-.008));for(let i=-2;i<=2;i++)H.t(gelap,kotak(w-.01,.004,.016,x,y+i*.012,z-.008,.45))};
  for(const[x,w]of[[-.055,.095],[.055,.095],[-.685,.085],[.685,.085]])corong(x,.848,.520,w);
  // konsol tengah: radio, pemanas dan butang
  H.t(gelap,kotak(.27,.33,.06,0,.655,.530,.05),kotak(.24,.20,.32,0,.42,.44),kotak(.22,.10,.62,0,.395,.02));H.t(kr,kotak(.274,.005,.006,0,.790,.505),kotak(.274,.005,.006,0,.700,.500));
  const[rc,rg]=kanvas(256,64),rT=new T.CanvasTexture(rc);rT.colorSpace=T.SRGBColorSpace;const rM=new T.MeshStandardMaterial({map:rT,emissiveMap:rT,emissive:0xffffff,emissiveIntensity:.9,roughness:.4}),rp=new T.Mesh(new T.PlaneGeometry(.108,.030),rM);rp.position.set(0,.758,.4935);rp.rotation.set(-.05,PI,0,'YXZ');g.add(rp);
  const radio=t=>{if(radio.t==t)return;radio.t=t;rg.fillStyle='#06140f';rg.fillRect(0,0,256,64);rg.fillStyle=t?'#ffb547':'#31443b';rg.font=`700 40px ${F}`;rg.textAlign='center';rg.textBaseline='middle';rg.fillText(t||'RADIO',128,34,240);rT.needsUpdate=true};radio('');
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
  let a1=0,v1=0,a2=0,v2=0;return{kemas(dt,k,nm,rad){const l=Math.abs(k.v)*3.6;jL.rotation.z=-LAJU(l);jA.rotation.z=-API(k.api/k.D.tangki);jS.rotation.z=-(PI*1.20-klem(.25+Math.abs(k.gas)*.12+l/400)*PI*.40);mM.emissiveIntensity=.16+.34*nm;jM.emissiveIntensity=.5+.7*nm;rM.emissiveIntensity=.8+.5*nm;radio(rad);
    const h=Math.min(dt,.05),ax=klem((this.w??k.v)-k.v,-1,1)/Math.max(h,.008)*.09,ay=k.v*k.st*.16;this.w=k.v;v1+=(-a1*95-v1*2.6+ax*9)*h;a1=klem(a1+v1*h,-.7,.7);v2+=(-a2*95-v2*2.6+ay*20)*h;a2=klem(a2+v2*h,-.6,.6);wau.rotation.set(a1-k.pit,0,a2-k.rol)}}}
