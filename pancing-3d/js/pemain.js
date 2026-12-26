// pemain.js — watak (mocap + IK lengan) dan pergerakan: jalan, lari, renang, menyelam.
import * as T from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {pemuat} from './pokok.js';
import {tinggiDi,lantaiDi,klem,campur,licin,topengDi} from './dunia.js';
import {U,ombakDi} from './rupa.js';
import {HALANG,Himpun,silinder} from './binaan.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),a=V(),b=V(),c=V(),d=V(),e=V(),f=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion();
const GLB={};export async function muatWatak(n){return GLB[n]||(GLB[n]=await pemuat.loadAsync(`aset/model/watak${n}.glb`))}
let topiG;function topi(){if(topiG)return topiG.clone();const h=new Himpun(),m=new T.MeshStandardMaterial({color:0x6b6a48,roughness:.95,side:2}),g=new T.LatheGeometry([[0,.115],[.05,.114],[.082,.098],[.096,.05],[.102,.0],[.13,-.012],[.172,-.034],[.174,-.037]].map(p=>new T.Vector2(...p)),28);g.scale(1,1,1.16);h.t(m,g);h.t(new T.MeshStandardMaterial({color:0x2c2b20,roughness:.9}),(()=>{const t=new T.CylinderGeometry(.099,.1035,.028,28,1,true);t.scale(1,1,1.16);t.translate(0,.016,0);return t})());topiG=h.siap();return topiG.clone()}
export class Watak{
  constructor(glb,ad,pakaiTopi=true){this.g=new T.Group();const s=clone(glb.scene);this.isi=s;s.scale.setScalar(.0099);this.g.add(s);ad.add(this.g);this.tl={};
    s.traverse(o=>{if(o.isBone||/^Bip01/.test(o.name))this.tl[o.name.replace('Bip01_','')]=o;if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;const m=o.material;m.envMapIntensity=.8;if(m.map)m.map.anisotropy=4}});{/* semua bahagian badan berkongsi satu rangka: satu muat naik sahaja setiap bingkai */const L=[];s.traverse(o=>{if(o.isSkinnedMesh)L.push(o)});const A=L[0]?.skeleton;for(const o of L){const B=o.skeleton;if(B!==A&&B.bones.length==A.bones.length&&B.bones.every((b,i)=>b===A.bones[i])&&B.boneInverses.every((b,i)=>b.elements.every((v,j)=>Math.abs(v-A.boneInverses[i].elements[j])<1e-5)))o.bind(A,o.bindMatrix)}}
    this.mx=new T.AnimationMixer(s);this.ak={};for(const k of glb.animations)this.ak[k.name]=this.mx.clipAction(k);this.kini=null;this.main('diri',0);this.mx.update(0);
    if(pakaiTopi&&this.tl.Head){this.g.updateMatrixWorld(true);this.topi=topi();const h=this.tl.Head;h.getWorldPosition(a);const w=h.getWorldQuaternion(q1).invert(),sk=h.getWorldScale(b).x;this.topi.scale.setScalar(1.0/sk);this.topi.quaternion.copy(w);h.getWorldPosition(a);c.set(0,.128,.022).applyQuaternion(w).multiplyScalar(1/sk);this.topi.position.copy(c);h.add(this.topi)}}
  main(n,t=.22,laju=1){const k=this.ak[n];if(!k)return;k.timeScale=laju;if(this.kini==k)return;k.reset().fadeIn(t).play();this.kini?.fadeOut(t);this.kini=k}
  // IK dua tulang: tangan sampai ke sasaran dunia
  ik(s,sasar,siku,w=1){const A=this.tl[s+'_UpperArm'],B=this.tl[s+'_Forearm'],C=this.tl[s+'_Hand'];if(!C)return;A.getWorldPosition(a);B.getWorldPosition(b);C.getWorldPosition(c);const l1=a.distanceTo(b),l2=b.distanceTo(c);d.copy(sasar).sub(a);let L=d.length();const mk=(l1+l2)*.995;if(L>mk){d.multiplyScalar(mk/L);L=mk}d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));e.copy(siku).addScaledVector(d,-siku.dot(d)).normalize();f.copy(a).addScaledVector(d,x).addScaledVector(e,h);// kedudukan siku
    this.pusing(A,b.sub(a).normalize(),f.clone().sub(a).normalize(),w);A.updateMatrixWorld(true);B.getWorldPosition(b);C.getWorldPosition(c);d.copy(sasar).sub(a).normalize().multiplyScalar(L).add(a);this.pusing(B,c.sub(b).normalize(),d.sub(b).normalize(),w);B.updateMatrixWorld(true)}
  pusing(o,dr,ke,w){q1.setFromUnitVectors(dr,ke);if(w<1)q1.slerp(q3.identity(),1-w);o.getWorldQuaternion(q2);q2.premultiply(q1);o.parent.getWorldQuaternion(q3).invert();o.quaternion.copy(q3.multiply(q2))}
  // IK kaki: buku lali ke sasaran, lutut ke arah pilihan, tapak kaki kekal menghala ke hadapan
  ikKaki(s,sasar,lutut,tunduk=0,paksi=null){const A=this.tl[s+'_Thigh'],B=this.tl[s+'_Calf'],C=this.tl[s+'_Foot'];if(!C)return;const k0=C.getWorldQuaternion(new T.Quaternion());A.getWorldPosition(a);B.getWorldPosition(b);C.getWorldPosition(c);const l1=a.distanceTo(b),l2=b.distanceTo(c);d.copy(sasar).sub(a);const L=Math.min(d.length(),(l1+l2)*.995);d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x));e.copy(lutut).addScaledVector(d,-lutut.dot(d)).normalize();f.copy(a).addScaledVector(d,x).addScaledVector(e,h);
    this.pusing(A,b.sub(a).normalize(),f.clone().sub(a).normalize(),1);A.updateMatrixWorld(true);B.getWorldPosition(b);C.getWorldPosition(c);d.multiplyScalar(L).add(a);this.pusing(B,c.sub(b).normalize(),d.sub(b).normalize(),1);B.updateMatrixWorld(true);if(paksi)k0.premultiply(q1.setFromAxisAngle(paksi,tunduk));B.getWorldQuaternion(q3).invert();C.quaternion.copy(q3.multiply(k0));C.updateMatrixWorld(true)}
  condong(paksi,sudut){for(const n of['Spine','Spine1']){const o=this.tl[n];if(!o)continue;o.getWorldQuaternion(q2);q2.premultiply(q1.setFromAxisAngle(paksi,sudut/2));o.parent.getWorldQuaternion(q3).invert();o.quaternion.copy(q3.multiply(q2));o.updateMatrixWorld(true)}const h=this.tl.Neck;if(h){h.getWorldQuaternion(q2);q2.premultiply(q1.setFromAxisAngle(paksi,-sudut));h.parent.getWorldQuaternion(q3).invert();h.quaternion.copy(q3.multiply(q2));h.updateMatrixWorld(true)}}
  // halakan tapak tangan: jari = arah jari, tapak = arah tapak tangan menghadap (dunia)
  tala(s,jari,tapak){const C=this.tl[s+'_Hand'],F=this.tl[s+'_Finger2'];if(!C||!F)return;const K=this.kt||(this.kt={});if(!K[s]){const x=F.position.clone().normalize(),y=V(0,1,0).applyQuaternion(F.quaternion);y.addScaledVector(x,-y.dot(x)).normalize();K[s]=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y))).invert()}
    const x=jari.clone().normalize(),y=tapak.clone();y.addScaledVector(x,-y.dot(x)).normalize();q2.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y))).multiply(K[s]);C.parent.getWorldQuaternion(q3).invert();C.quaternion.copy(q3.multiply(q2));C.updateMatrixWorld(true)}
  genggam(s,v=1){for(let k=1;k<5;k++)for(const n of['','1','2']){const o=this.tl[`${s}_Finger${k}${n}`];if(o){o.quaternion.multiply(q1.setFromAxisAngle(f.set(0,0,1),(n==''?.75:.95)*v))}}}
}
export class Pemain{
  constructor(G,glb){this.G=G;this.w=new Watak(glb,G.R.ad);this.p=V();this.v=V();this.yaw=0;this.tanah=true;this.tinggiPinggang=.98;this.renang=false;this.nafas=1;this.langkah=0;this.miring=0}
  tukar(glb){this.w.g.removeFromParent();this.w=new Watak(glb,this.G.R.ad)}
  letak(x,z,yaw){this.p.set(x,lantaiDi(x,z),z);this.v.set(0,0,0);if(yaw!==undefined)this.yaw=yaw}
  kemas(dt,inp){const G=this.G,p=this.p,W=this.w;if(G.kend){this.naik(dt);return}
    const fx=Math.sin(G.kamYaw),fz=Math.cos(G.kamYaw);let mx=fx*inp.y-fz*inp.x,mz=fz*inp.y+fx*inp.x;/* kanan = (-cos, sin) */const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}
    const h=lantaiDi(p.x,p.z,p.y+.4),wy=ombakDi(p.x,p.z),dalam=wy-h;const pancing=G.pc.s!='simpan';const berat=G.hidup.tenaga<8?.55:1;
    this.renang=dalam>1.32&&p.y<wy-1.0||this.selam&&dalam>1;
    if(this.renang){const lari=inp.lari&&G.hidup.tenaga>5;const sp=(lari?1.9:1.15)*(G.inv.alat.selam?1.35:1)*berat;if(inp.turun&&dalam>1.7)this.selam=true;let vy=0;
      if(this.selam){// condong kamera biasa dikira rata; hanya pandangan yang jelas ke atas atau ke bawah mengubah kedalaman
        const k0=G.kamPitch,pt=k0<-.5?k0+.5:k0>.15?k0-.15:0;const cy=Math.cos(pt);if(inp.y){mx=fx*inp.y*cy-fz*inp.x;mz=fz*inp.y*cy+fx*inp.x;vy=Math.sin(pt)*inp.y*sp}if(inp.lompat)vy=sp;else if(inp.turun)vy=-sp;else if(!G.inv.alat.selam)vy=Math.max(vy,0)+.55;/* tanpa alat selam, badan terapung semula */const had=wy-1.45;this.v.y+=(vy-this.v.y)*Math.min(1,dt*3);p.y+=this.v.y*dt;if(p.y>=had&&vy>=0||dalam<1.6){this.selam=false}p.y=Math.max(Math.min(h+.3,had),Math.min(p.y,had+.02))}
      else{p.y+=(wy-1.45-p.y)*Math.min(1,dt*4);this.v.y=0}
      p.y=Math.max(p.y,h-.02);
      this.v.x+=(mx*sp-this.v.x)*Math.min(1,dt*2.4);this.v.z+=(mz*sp-this.v.z)*Math.min(1,dt*2.4);p.x+=this.v.x*dt;p.z+=this.v.z*dt;const s=Math.hypot(this.v.x,this.v.z);if(s>.12){this.putar(Math.atan2(this.v.x,this.v.z),dt,4)}
      const mr=klem(s*1.1+(this.selam?.8:0),0,1.28);this.miring+=(mr-this.miring)*Math.min(1,dt*2.5);W.main(s>.2?'lari':'diri',.4,s>.2?.42:.8);this.fr=(this.fr||0)+dt*(1.6+s*2.4);this.tanah=true;if(s>.4&&Math.random()<dt*2.4&&!this.selam){G.percik(p.x,p.z,.25);G.bunyi.percik(.10)}G.hidup.basah=1;if(this.pegangJ=pancing)G.pc.pegang(false)}
    else{this.selam=false;this.miring+=(0-this.miring)*Math.min(1,dt*6);const lari=inp.lari&&!pancing&&G.hidup.tenaga>4&&dalam<.5;const sp=(lari?3.1:pancing?1.0:1.4)*berat*(dalam>.25?1-klem(dalam/1.6)*.62:1);
      this.v.x+=(mx*sp-this.v.x)*Math.min(1,dt*(this.tanah?9:1.5));this.v.z+=(mz*sp-this.v.z)*Math.min(1,dt*(this.tanah?9:1.5));
      // cerun curam
      const nx=p.x+this.v.x*dt,nz=p.z+this.v.z*dt,hn=lantaiDi(nx,nz,p.y+.4);const s0=Math.hypot(this.v.x,this.v.z);const cr=s0>.01?(hn-h)/(s0*dt):0;if(this.tanah&&cr>1.35&&hn>p.y+.02){/* terlalu curam: gelongsor di sepanjang cerun, jangan tersekat */const e=.5,gx=lantaiDi(p.x+e,p.z,p.y+.6)-lantaiDi(p.x-e,p.z,p.y+.6),gz=lantaiDi(p.x,p.z+e,p.y+.6)-lantaiDi(p.x,p.z-e,p.y+.6),g2=gx*gx+gz*gz||1,q=Math.max(0,this.v.x*gx+this.v.z*gz)/g2;p.x+=(this.v.x-gx*q*.88)*dt;p.z+=(this.v.z-gz*q*.88)*dt}else{p.x=nx;p.z=nz}
      if(inp.lompat&&this.tanah&&!pancing&&dalam<.6&&!this.lj){this.v.y=4.3;this.tanah=false;G.hidup.tenaga-=.4}this.lj=inp.lompat;
      const hh=lantaiDi(p.x,p.z,p.y+.4);if(this.tanah){if(hh<p.y-.55){this.tanah=false;this.v.y=0}else p.y+=(hh-p.y)*Math.min(1,dt*16)}else{this.v.y-=9.81*dt;p.y+=this.v.y*dt;if(p.y<=hh){if(this.v.y<-9)G.hidup.cedera(klem((-this.v.y-9)*7,0,60),'Anda jatuh dari tempat tinggi.');p.y=hh;this.tanah=true;this.v.y=0;G.bunyi.langkah(.5,dalam>.05)}}
      const s=Math.hypot(this.v.x,this.v.z);if(pancing&&(G.mod=='fp'||G.pc.s!='siap'||s<.2)){let t=G.kamYaw;if(G.pc.s=='lawan')t=Math.atan2(G.pc.p.x-p.x,G.pc.p.z-p.z);this.putar(t,dt,8)}else if(G.mod=='fp')this.putar(G.kamYaw,dt,14);else if(s>.15)this.putar(Math.atan2(this.v.x,this.v.z),dt,9);
      if(!this.tanah)W.main('lari',.15,.3);else if(this.cangkung>0){this.cangkung-=dt;W.main('cangkung',.25)}else if(s>2.2)W.main('lari',.2,Math.max(.72,s/4.1));else if(s>.18)W.main('jalan',.22,s/1.42*(this.undur()?-1:1));else W.main('diri',.3);
      this.langkah+=s*dt;if(this.langkah>(s>2.2?1.25:.74)&&this.tanah){this.langkah=0;G.bunyi.langkah(s>2.2?.42:.2,dalam>.04,topengDi(p.x,p.z,1)>.3);if(dalam>.05){G.percik(p.x,p.z,.12+s*.05)}G.K.bising(p.x,p.z,(dalam>.05?.34:.10)*(s>2.2?1.8:1)*(s>1.5?1:.5))}
      if(dalam>.7)G.hidup.basah=Math.max(G.hidup.basah,klem(dalam))}
    this.halang();this.pasang(dt)}
  undur(){const d=Math.atan2(this.v.x,this.v.z)-this.yaw;return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))>1.9}
  putar(t,dt,k){let d=t-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));this.yaw+=d*(1-Math.exp(-dt*k))}
  halang(){const p=this.p;for(const o of HALANG){const dx=p.x-o.x,dz=p.z-o.z;if(dx*dx+dz*dz>80)continue;let u=dx*o.c-dz*o.s,v=dx*o.s+dz*o.c;const a=o.hw+.28,b=o.hl+.28;if(Math.abs(u)<a&&Math.abs(v)<b&&p.y<tinggiDi(o.x,o.z)+2.5){if(a-Math.abs(u)<b-Math.abs(v))u=Math.sign(u)*a;else v=Math.sign(v)*b;p.x=o.x+u*o.c+v*o.s;p.z=o.z-u*o.s+v*o.c}}
    const D=this.G.rimba.dekat;for(let i=0;i<D.length;i+=4){const dx=p.x-D[i],dz=p.z-D[i+1],r=D[i+2]+.22,q=dx*dx+dz*dz;if(q<r*r&&q>1e-6){const l=Math.sqrt(q);p.x+=dx/l*(r-l);p.z+=dz/l*(r-l)}}p.x=klem(p.x,-3020,3020);p.z=klem(p.z,-3020,3020)}
  naik(dt){const k=this.G.kend,W=this.w;this.p.copy(k.dudukan(a));this.yaw=k.yaw+(this.G.pc.s!='simpan'&&k.bot?this.pusingBot(dt):0);this.renang=this.selam=false;this.miring=0;this.duduk=!(k.berdiri&&this.G.pc.s!='simpan');W.main(this.duduk?'duduk':'diri',.3);this.pasang(dt)}
  pusingBot(dt){const G=this.G;let t=G.kamYaw;if(G.pc.s=='lawan'||G.pc.s=='air')t=Math.atan2(G.pc.p.x-this.p.x,G.pc.p.z-this.p.z);let d=t-G.kend.yaw-(this.yb||0);d=Math.atan2(Math.sin(d),Math.cos(d));return this.yb=(this.yb||0)+d*(1-Math.exp(-dt*6))}
  pasang(dt){const G=this.G,W=this.w,g=W.g,k=G.kend;g.position.copy(this.p);g.rotation.set(0,this.yaw,0,'YXZ');let y0=0;if(k&&this.duduk){y0=k.yDuduk;g.quaternion.copy(k.g.quaternion);if(k.bot&&this.yb&&G.pc.s!='simpan')g.quaternion.multiply(q1.setFromAxisAngle(a.set(0,1,0),this.yb))}W.isi.position.y=y0;if(this.miring>.01){g.rotation.x=this.miring;g.position.y+=1.35*(1-Math.cos(this.miring))*.9+.12*this.miring+(this.renang&&!this.selam?.5*Math.min(1,this.miring):0);g.position.x-=Math.sin(this.yaw)*.8*Math.sin(this.miring);g.position.z-=Math.cos(this.yaw)*.8*Math.sin(this.miring)}
    this.tinggiPinggang=k&&this.duduk?k.yPinggang:.98;g.visible=true;if(W.topi)W.topi.visible=!(k&&k.tutup);const jauh=G.mod!='fp';if(W.tl.Head)W.tl.Head.scale.setScalar(jauh?1:.001);
    W.mx.update(dt);g.updateMatrixWorld(true);const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw);
    if(G.pc.s!='simpan'){const j=G.pc.g;j.updateMatrixWorld(true);d.set(0,.0,.045);W.ik('R',j.localToWorld(b_.set(.0,.03,.03)),p_.set(-cy*.7-sy*.2,-1,sy*.7-cy*.2));const kt=G.pc.engkol;if(G.pc.reel||G.pc.s=='lawan'||G.pc.s=='air')W.ik('L',kt.localToWorld(b_.set(.05,.05,0)),p_.set(cy*.8,-1,-sy*.8));else W.ik('L',j.localToWorld(b_.set(.0,-.24,.01)),p_.set(cy*.8,-1,-sy*.8));W.genggam('R');W.genggam('L',.8)}
    else if(k&&k.tangan){k.tangan(W)}
    else if(this.renang){const t=this.fr;for(const[s,o,m]of[['R',0,-1],['L',3.14,1]]){const u=t+o,fw=Math.cos(u)*.55+.25,up=Math.sin(u)*.30-.12;W.tl[s+'_UpperArm'].getWorldPosition(a);b_.copy(a);b_.x+=sy*fw+cy*m*.22;b_.z+=cy*fw-sy*m*.22;b_.y+=up;W.ik(s,b_,p_.set(cy*m,.2,-sy*m))}}
    else if(G.suluh){W.tl.R_UpperArm.getWorldPosition(a);b_.copy(a);b_.x+=sy*.42;b_.z+=cy*.42;b_.y-=.18;W.ik('R',b_,p_.set(-cy*.6,-1,sy*.6));W.genggam('R')}}
}
const b_=V(),p_=V();
