// ekzos.js — letupan ekzos dan api apabila pedal minyak dilepaskan (Prevé R3 dan Myvi).
import * as T from 'three';
import {lantaiDi,klem} from './dunia.js';
// hujung paip dalam rangka kereta, kekuatan letupan dan nada
export const EKZOS={preve:{p:[[.60,.240,-2.28],[-.60,.240,-2.28]],k:1,r:.92},myvi:{p:[[-.34,.225,-1.99]],k:.82,r:1.12}};
const a=new T.Vector3(),R=(x,y)=>x+Math.random()*(y-x);
const kanvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export class Ekzos{
  constructor(G){this.G=G;this.tekan=0;this.rehat=0;this.Q=[];this.n=0;
    // lidah api memanjang, bebola api dari belakang, cahaya di tanah
    const lidah=kanvas(128,64,g=>{g.globalCompositeOperation='lighter';for(let i=0;i<150;i++){const u=Math.random()**1.25,x=6+u*112,w=(1-u)*13*Math.min(1,u*7+.35)+1.5,y=32+(Math.random()-.5)*w*1.5,r=3+w*.9,q=g.createRadialGradient(x,y,0,x,y,r),c=u<.22?'150,175,255':u<.5?'255,205,120':'255,105,30';q.addColorStop(0,`rgba(${c},${.20*(1-u*.65)})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}});
    const bola=kanvas(96,96,g=>{g.globalCompositeOperation='lighter';const q=g.createRadialGradient(48,48,0,48,48,46);q.addColorStop(0,'rgba(255,246,215,1)');q.addColorStop(.16,'rgba(255,205,110,.85)');q.addColorStop(.42,'rgba(255,110,30,.34)');q.addColorStop(1,'rgba(255,60,10,0)');g.fillStyle=q;g.fillRect(0,0,96,96);for(let i=0;i<46;i++){const t=Math.random()*6.283,d=8+Math.random()*24,x=48+Math.cos(t)*d,y=48+Math.sin(t)*d,r=4+Math.random()*9,e=g.createRadialGradient(x,y,0,x,y,r);e.addColorStop(0,'rgba(255,140,45,.28)');e.addColorStop(1,'rgba(255,80,10,0)');g.fillStyle=e;g.fillRect(x-r,y-r,2*r,2*r)}});
    const sinar=kanvas(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);for(const[s,v]of[[0,1],[.25,.55],[.55,.17],[.8,.04],[1,0]])q.addColorStop(s,`rgba(255,130,45,${v})`);g.fillStyle=q;g.fillRect(0,0,64,64)});
    const M=(t,o)=>new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:2,...o});
    const L=new T.PlaneGeometry(1,1);L.translate(.5,0,0);L.rotateY(Math.PI/2);/* memanjang ke -z */const p=[],u=[],I=[];for(let k=0;k<3;k++){const g=L.clone();g.rotateZ(k*Math.PI/3);const o=p.length/3;p.push(...g.attributes.position.array);u.push(...g.attributes.uv.array);for(const i of g.index.array)I.push(i+o)}const gl=new T.BufferGeometry();gl.setAttribute('position',new T.Float32BufferAttribute(p,3));gl.setAttribute('uv',new T.Float32BufferAttribute(u,2));gl.setIndex(I);const gt=new T.PlaneGeometry(1,1);gt.rotateX(-Math.PI/2);
    this.A=[0,1].map(()=>{const g=new T.Group(),q={g,t:9,lama:.1,l:new T.Mesh(gl,M(lidah)),b:new T.Mesh(new T.PlaneGeometry(1,1),M(bola)),c:new T.Mesh(gt,M(sinar,{polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-8}))};for(const m of[q.l,q.b,q.c]){m.frustumCulled=false;m.layers.set(1);m.visible=false;G.R.ad.add(m)}return q})}
  // rancang satu siri letupan selepas pedal dilepaskan
  siri(k,kuat){const E=EKZOS[k.id],n=Math.round(R(4,6)+kuat*4);let t=R(.05,.12);this.Q=[];for(let i=0;i<n;i++){this.Q.push({t,v:kuat*E.k*R(.55,1)*(1-i/n*.55),s:i&1});t+=Math.random()<.45?R(.045,.09):R(.11,.30)}this.rehat=1.1;this.n++}
  letup(k,q){const G=this.G,E=EKZOS[k.id],fp=G.mod=='fp';G.bunyi.letup(q.v*(fp?.75:1),E.r,fp);
    for(const[i,A]of this.A.entries()){if(i>=E.p.length||E.p.length>1&&i!=q.s&&Math.random()<.45)continue;A.h=E.p[i];A.t=0;A.lama=R(.07,.13);A.pj=(.45+.95*q.v)*R(.75,1.2);A.r=Math.random()*6.283;A.v=q.v}}
  kemas(dt){const G=this.G,k=G.kend,E=k&&EKZOS[k.id];this.rehat-=dt;if(!E||G.babak){this.tekan=0;this.Q.length=0;this.papar(null,9);return}
    const g=k.gm||0,v=Math.abs(k.v);if(g>.55&&!k.hb)this.tekan=Math.min(2.5,this.tekan+dt);else if(g<.15){if(this.tekan>.45&&v>4.5&&this.rehat<0&&k.api>0)this.siri(k,klem(.35+v/34+this.tekan*.12));this.tekan=0}else this.tekan=Math.max(0,this.tekan-dt*.6);
    if(g>.3)this.Q.length=0;for(const q of this.Q){q.t-=dt;if(q.t<=0){q.ok=1;this.letup(k,q)}}if(this.Q.some(q=>q.ok))this.Q=this.Q.filter(q=>!q.ok);this.papar(k,dt)}
  papar(k,dt){const K=this.G.R.kam;for(const A of this.A){A.t+=dt;const on=!!k&&A.t<A.lama;if(A.l.visible!=on)A.l.visible=A.b.visible=A.c.visible=on;if(!on)continue;const u=A.t/A.lama,f=Math.sin(Math.min(1,u*1.6+.25)*Math.PI*.5)*(1-u*u),M=k.g.matrixWorld,nm=1-this.G.alam.siang,I=(2.2+2.2*nm)*f;a.set(...A.h).applyMatrix4(M);
      A.l.position.copy(a);A.l.quaternion.setFromRotationMatrix(M);A.l.rotateZ(A.r);const w=(.20+.16*A.v)*(.7+.5*f);A.l.scale.set(w,w,A.pj*(.45+.75*Math.min(1,u*2.2)));A.l.material.color.setScalar(I);
      a.set(A.h[0],A.h[1],A.h[2]-A.pj*.22).applyMatrix4(M);A.b.position.copy(a);A.b.quaternion.copy(K.quaternion);A.b.rotateZ(A.r);A.b.scale.setScalar((.30+.42*A.v)*(.6+.6*f));A.b.material.color.setScalar(I*.85);
      a.set(A.h[0],0,A.h[2]-.35).applyMatrix4(M);A.c.position.set(a.x,lantaiDi(a.x,a.z,k.p.y+.6)+.03,a.z);A.c.scale.setScalar(2.0+1.8*A.v);A.c.material.color.setScalar((.10+.42*nm)*f)}}
}
