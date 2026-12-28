// panggang.js — adegan membakar ikan: ikan dicucuk pada kayu yang dipacak di tanah condong ke api, dan pemain bersila menunggu sehingga masak.
import * as T from 'three';
import {silinder,Himpun} from './binaan.js';
import {klem,licin,tinggiDi,lantaiDi} from './dunia.js';
import {SPESIES} from './ikan.js';
import {el,tekan} from './ui.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),a=V(),b=V(),c=V(),TEMPOH=9,MENTAH=new T.Color(1,1,1),MASAK=new T.Color(.62,.33,.13);
export class Panggang{
  constructor(G,m,ikan,siap){this.G=G;this.m=m;this.ik=ikan;this.siapF=siap;this.t=0;this.sb=0;const P=G.pl;G.pc.pegang(false);if(!(P.rehat&&P.rehat.m==m)){if(P.rehat)G.rumah.bangun();G.rumah.lepak(m)}
    this.mod=G.mod;G.mod='tp';const F=this.F=V(m.x,m.g.position.y,m.z);if(!P.rehat){/* tiada tempat rata untuk bersila: mencangkung menghadap api */P.v.set(0,0,0)}
    const px=P.rehat?P.rehat.x:P.p.x,pz=P.rehat?P.rehat.z:P.p.z,d=Math.hypot(m.x-px,m.z-pz)||1;this.dx=(m.x-px)/d;this.dz=(m.z-pz)/d;this.yaw=Math.atan2(this.dx,this.dz);if(P.rehat)P.rehat.yaw=this.yaw;else P.yaw=this.yaw;this.P0=V(px,P.rehat?P.rehat.lt:P.p.y,pz);
    this.L=klem((ikan.L||.4)*1.1,.44,.64);this.o=G.O[ikan.id];this.warna=this.o.m.material.color.clone();this.kasar=this.o.m.material.roughness;
    // kayu dipacak di seberang api: pangkal di tanah, hujung condong ke atas bara. Ikan dicucuk sepanjang kayu.
    const bx=m.x+this.dx*.74,bz=m.z+this.dz*.74,by=lantaiDi(bx,bz,F.y+.6)-.06;this.A=V(bx,by,bz);this.B=V(m.x-this.dx*.04,F.y+1.02,m.z-this.dz*.04);const D=V().subVectors(this.B,this.A),pj=D.length();D.normalize();
    const g=new Himpun();g.t(G.B.kayu,silinder(.008,.015,pj,0,pj/2,0,0,0,8));this.kayu=g.siap();this.kayu.position.copy(this.A);this.kayu.quaternion.setFromUnitVectors(V(0,1,0),D);G.R.ad.add(this.kayu);
    G.K.pegang={id:ikan.id,p:V().copy(this.A).addScaledVector(D,pj-this.L*.52-.05),yaw:this.yaw+Math.PI,pit:-Math.asin(D.y),guling:0,L:this.L,fasa:0,amp:0,bel:0};
    // kamera di sisi yang lapang: tiada pokok, khemah atau tebing di antaranya
    let bs=null,bn=-1e9;for(const s of[1,-1])for(const u of[1.15,.8,1.5]){const y=this.yaw+s*u,x=m.x+Math.sin(y)*2.1-this.dx*.35,z=m.z+Math.cos(y)*2.1-this.dz*.35,h=lantaiDi(x,z,F.y+1),n=-(G.hidup.adaPokok(x,z,.5)?5:0)-(G.hidup.kem.some(k=>k!=m&&Math.hypot(k.x-x,k.z-z)<1.9)?5:0)-Math.max(0,h-F.y-.3)*6-Math.abs(u-1.15);if(n>bn){bn=n;bs=[s*u]}}this.sk=bs[0];
    this.nm=SPESIES[ikan.id].nama.replace('Ikan ','');this.bar=el('i',{});this.tx=el('span',{},'Ikan masih mentah');this.lapis=el('div',{id:'babak'},el('div',{cls:'bbT'},el('b',{},'Membakar ikan '+this.nm),this.tx,el('em',{},this.bar)),tekan(el('button',{type:'button'},'Langkau'),()=>this.tamat()));document.body.append(this.lapis);document.body.classList.add('babak')}
  kemas(dt){this.t+=dt;const G=this.G,t=this.t,f=klem(t/TEMPOH),P=G.pl,q=G.K.pegang,F=this.F,A=G.alam;if(!P.rehat)P.cangkung=.4;
    const cx=q.p.x,cy=q.p.y,cz=q.p.z;
    const w=this.o.m.material;w.color.copy(this.warna).lerp(c_.copy(this.warna).multiply(MASAK),licin(.12,.95,f));w.roughness=this.kasar+(.55-this.kasar)*f;
    this.m.t=Math.max(this.m.t,6);this.bar.style.transform=`scaleX(${f})`;const s=f<.28?'Ikan masih mentah':f<.62?'Kulit mula garing':f<.94?'Hampir masak':'Sudah masak';if(this.tx.textContent!=s)this.tx.textContent=s;
    // desir minyak, asap dan percikan
    if((this.sb-=dt)<0){this.sb=.10+Math.random()*.22;G.bunyi.bara?.(1.3+f);if(Math.random()<.35)G.bunyi.hingus({f:3800,f2:2600,t:.5,v:.05+.06*f,at:.08})}
    if(Math.random()<dt*9)A.tambah({p:[cx+(Math.random()-.5)*.3,cy+.05,cz+(Math.random()-.5)*.3],v:[(Math.random()-.5)*.15,.55,(Math.random()-.5)*.15],g:.05,t:2.4,t0:0,s:.09,s1:5,c:[.62,.60,.56].map(v=>v*(.12+.7*A.siang)),a:.10+.12*f,j:1});if(Math.random()<dt*4*f)A.tambah({p:[cx,cy-.06,cz],v:[(Math.random()-.5)*.5,.3+Math.random()*.6,(Math.random()-.5)*.5],g:-1.5,t:.5,t0:0,s:.012,s1:.4,c:[9,4,1],a:1,j:0});
    if(f>=1)this.tamat()}
  kamera(dt){const k=this.G.R.kam,F=this.F,u=licin(0,TEMPOH,this.t),tg=innerHeight>innerWidth,y=this.yaw+this.sk*(1.08-.16*u),r=(tg?2.2:1.72)-.3*u;a.set(F.x-this.dx*.42+Math.sin(y)*r,F.y+.98-.12*u,F.z-this.dz*.42+Math.cos(y)*r);a.y=Math.max(a.y,lantaiDi(a.x,a.z,F.y+1)+.3);k.position.copy(a);k.lookAt(F.x-this.dx*.40,F.y+.60,F.z-this.dz*.40);k.fov=tg?62:50;k.updateProjectionMatrix()}
  tamat(){if(this.habis)return;this.habis=true;const G=this.G,w=this.o.m.material;w.color.copy(this.warna);w.roughness=this.kasar;this.kayu.removeFromParent();G.K.pegang=null;G.bakar=null;G.mod=this.mod;this.lapis.remove();document.body.classList.remove('babak');this.siapF()}
}
const c_=new T.Color();
