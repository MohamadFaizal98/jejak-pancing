// Haiwan sebenar: muat model berlesen CC BY, samakan saiz dan arah (hadapan = +z), kemas warna.
import * as T from 'three';
import {pemuat} from './pokok.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {modelHaiwan} from './haiwan.js';
import * as D from './dunia.js';
import {tinggiDi,lantaiDi,jalanDi,klem,licin,LOKASI} from './dunia.js';
import {PANDANG} from './rupa.js';
import {HALANG} from './binaan.js';
// u: ukuran [paksi, meter]; r: pusingan asas [x,y,z]; w: warna; k: klip & kelajuan
// st: model pegun yang sudah bersaiz meter; digerakkan oleh pelorek. kk: tinggi kaki, lg: titik leher [y,z], ek: pangkal ekor z
export const MARGA={
gajah:{u:['y',2.5],r:[0,Math.PI,0],w:0xffffff,c:2.3},harimau:{u:['z',2.3],r:[0,0,0],w:0xf2ddc8,c:1.15},buaya:{u:['z',3.4],r:[0,Math.PI,0],w:0xffffff,c:1},
orangutan:{u:['y',1.25],r:[0,-Math.PI/2,0],w:0xffffff,c:1},enggang:{u:['x',1.5],r:[0,Math.PI,0],w:0xffffff,c:1},
harimauD:{st:1,w:0xf2ddc8,c:1.15,kk:.48,lg:[.62,.42],ek:-.72,gl:.5},lembu:{st:1,w:0xffffff,c:1.1,kk:.62,lg:[1.0,.5],ek:-.9,gl:.5},kerbau:{st:1,w:0x6a6668,c:1,kk:.6,lg:[1.0,.6],ek:-1,gl:.5},
kucing:{st:1,w:0xffffff,c:1,kk:.13,lg:[.2,.1],ek:-.15,gl:0},ayam:{st:1,w:0xffffff,c:1,kk:.13,lg:[.2,.05],ek:-9,gl:1,patuk:1},biawak:{st:1,w:0xffffff,c:1.25,kk:.12,lg:[.1,9],ek:-9,ular:1},monyet:{st:1,w:0xcfc0ae,c:1,kk:0,lg:[.3,9],ek:-9}};
const L=pemuat,CAC={};
export function muatHaiwan(id){return CAC[id]??=MARGA[id]?L.loadAsync(`aset/haiwan/${id}.glb`).then(g=>{const J=MARGA[id];g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=!o.isSkinnedMesh;const m=o.material;m.metalness=0;m.roughness=Math.max(.72,m.roughness);m.metalnessMap=m.roughnessMap=null;if(m.map)m.map.anisotropy=4;m.transparent=false;m.alphaTest=0;m.depthWrite=true;if(m.normalMap)m.normalScale.setScalar(.8);m.color.set(J.w).multiplyScalar(J.c);m.emissive?.set(0);m.emissiveMap=null;if(id=='orangutan')bulu(m,o)});return g}):Promise.resolve(null)}
// orang utan: bulu jingga kemerahan, muka dan tapak gelap (x = hadapan, z = sisi dalam ruang model)
function bulu(m,o){const g=o.geometry,p=g.attributes.position,J=g.attributes.skinIndex,W=g.attributes.skinWeight,k=new Float32Array(p.count),S=T.MathUtils.smoothstep;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i)-.03;let h=0;for(let c=0;c<4;c++){const j=J.getComponent(i,c);if(j==29||j==24||j==19||j==14)h+=W.getComponent(i,c)}const u=(y-2.16)/.40,v=z/.34,r=Math.hypot(u,v);k[i]=Math.max(h>.5?1:0,(1-S(r,.78,1.06))*S(x,.20,.34)*(y>1.62?1:0))}
 g.setAttribute('aKulit',new T.BufferAttribute(k,1));m.map=null;m.normalMap=null;m.color.set(0xffffff);m.roughness=.95;m.customProgramCacheKey=()=>'orang';
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aKulit;varying float vKu;varying vec3 vPa;').replace('#include <begin_vertex>','#include <begin_vertex>\nvKu=aKulit;vPa=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vKu;varying vec3 vPa;float hs(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <color_fragment>',`float a1=ns(vPa*vec3(34.,5.,34.)+ns(vPa*3.)*3.),a2=ns(vPa*vec3(80.,9.,80.)),a3=ns(vPa*2.4);float k=smoothstep(.35,.65,vKu+(a1-.5)*.5);vec3 fu=mix(vec3(.13,.035,.012),vec3(.50,.165,.045),a1*.6+a2*.4)*mix(.72,1.2,a3);vec3 ku=mix(vec3(.055,.038,.032),vec3(.13,.088,.07),ns(vPa*9.));diffuseColor.rgb=mix(fu,ku,k);`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(vec3(ns(vPa*vec3(60.,7.,60.)),ns(vPa*vec3(60.,7.,60.)+9.),ns(vPa*vec3(60.,7.,60.)+21.))-.5)*.55*(1.-k));')}}
// gerakan model pegun: kaki melangkah, leher menunduk, ekor berayun (biawak: badan melenggok)
function hidupStatik(m,J,uG){m.onBeforeCompile=s=>{Object.assign(s.uniforms,uG,{uK:{value:new T.Vector4(J.kk,J.lg[0],J.lg[1],J.ek)},uL:{value:J.ular?1:J.patuk?2:0}});s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
uniform vec4 uGk,uK;uniform float uL;`).replace('#include <begin_vertex>',`#include <begin_vertex>
{float f=uGk.x,A=uGk.y;if(uL>.5){transformed.x+=sin(f-transformed.z*3.2)*.10*A*smoothstep(.45,-.9,transformed.z)+sin(f*.5-transformed.z*2.)*.03*smoothstep(.2,-.9,transformed.z);float k=step(.09,abs(position.x))*smoothstep(uK.x*1.6,0.,position.y)*step(-.5,position.z);float q=sin(f+(position.x>0.?0.:3.1416)+(position.z>0.?0.:3.1416));transformed.z+=q*.08*A*k;transformed.y+=max(0.,-cos(f+(position.x>0.?0.:3.1416)+(position.z>0.?0.:3.1416)))*.03*A*k;}
else if(uK.x>0.){float k=1.-smoothstep(0.,uK.x,position.y),p=f+(position.x>0.?0.:3.1416)+(position.z>0.?0.:2.4);transformed.z+=sin(p)*uK.x*.42*A*k;transformed.y+=max(0.,cos(p))*uK.x*.20*A*k+abs(sin(f))*uK.x*.025*A;
if(uL>1.5){float b=smoothstep(.12,.19,position.y),q=smoothstep(.24,.33,position.y)*step(0.,position.z);float a1=uGk.z*.75*b;vec2 d=vec2(transformed.y-.17,transformed.z);float c1=cos(a1),s1=sin(a1);transformed.yz=vec2(.17+d.x*c1-d.y*s1,d.x*s1+d.y*c1);vec2 pv=vec2(.17+.09*c1-.05*s1,.09*s1+.05*c1);float a2=uGk.z*.85*q;d=transformed.yz-pv;c1=cos(a2);s1=sin(a2);transformed.yz=mix(transformed.yz,pv+vec2(d.x*c1-d.y*s1,d.x*s1+d.y*c1),q);}else{
float n=smoothstep(uK.z-uK.y*.15,uK.z+uK.y*.55,position.z)*step(uK.y*.45,position.y+position.z*.3);float g=uGk.z*n;vec2 d=vec2(transformed.y-uK.y,transformed.z-uK.z);float cg=cos(g),sg=sin(g);transformed.y=uK.y+d.x*cg-d.y*sg;transformed.z=uK.z+d.x*sg+d.y*cg;}
float e=max(0.,uK.w-position.z);transformed.x+=sin(uGk.w)*e*.35;}}`)};m.customProgramCacheKey=()=>'margaS'}
export async function haiwan(id){const g=await muatHaiwan(id),A=new T.Group();A.userData.id=id;if(!g){A.add(modelHaiwan(id));return A}const J=MARGA[id];
 if(J.st){const uG=A.userData.uG={uGk:{value:new T.Vector4(Math.random()*6,0,0,0)}},s=g.scene.clone(true);s.traverse(o=>{if(o.isMesh){o.material=o.material.clone();hidupStatik(o.material,J,uG)}});A.add(s);A.updateMatrixWorld(true);return A}
 const s=clone(g.scene),P=new T.Group();P.add(s);P.rotation.set(...J.r);A.add(P);
 if(g.animations[0]){A.userData.mx=new T.AnimationMixer(s);A.userData.kl=A.userData.mx.clipAction(g.animations[0]);A.userData.kl.play();A.userData.mx.update(J.t||0)}
 A.updateMatrixWorld(true);const b=new T.Box3().setFromObject(A,true),z=b.getSize(new T.Vector3()),k=J.u[1]/z[J.u[0]];P.scale.multiplyScalar(k);P.position.set(-(b.min.x+b.max.x)/2*k,-b.min.y*k,-(b.min.z+b.max.z)/2*k);A.updateMatrixWorld(true);return A}

// ---------- kehidupan liar dan ternakan di sekeliling pemain ----------
const pusing=x=>Math.atan2(Math.sin(x),Math.cos(x)),rw=Math.random,antara=(a,b)=>a+rw()*(b-a);
// v: laju berjalan, l: laju lari, f: jarak mula lari, r: jejari badan, g: kadar langkah (radian setiap meter), b: bunyi
// model CC BY 4.0: haiwan, [tajuk, pembuat], id Sketchfab
export const KREDIT=[['Gajah',['Elephant CYCLE','exegetpro'],'50e17ba5c2dc4e3d9ed0effc7d2f9fd5'],['Harimau',['Running Tiger','francescolima74'],'fc2c7fd74dd04e39935803b884c77258'],['Enggang',['Rhinoceros hornbill','giunjay'],'935d000754a74fd38796d7628696f943'],['Lembu',['Cow frame test','Nyilonelycompany'],'c5782e43dcf442718a25b49bed00f582'],['Biawak',['Monitor Lizard','Julian Johnson-Mortimer'],'a5a85a3f48da456fb61c9a3f432943aa'],['Ayam',['Chicken','pooiloui2'],'98830a78e8c54354a7fbe5ca8346fbf9'],['Kucing',['3d modelling my cat: Fripouille','guillaume bolis'],'0ab14bf98e754f8d90fe1bf1c84ca66c'],['Kera',['Japanese Monkey','seirogan'],'6805de96391f4ad7b1933c041d756d27'],['Kerbau',['Carabao','salarchana55'],'a36a1abfa5ff4fb8b6131e821d94dff2'],['Orang utan',['Orangutan','chaitanyak'],'fe8845228fb347fdbc9a6aa99a36a162'],['Buaya',['Crocodile','sevketkabatas'],'978bf8d30a3b467bbf9681a5f5e35a8b']];
export const SIFAT={
gajah:{n:'gajah',v:.75,l:1.9,f:13,r:1.6,b:'gajah',k:'Jangan dekati, beri laluan.'},harimau:{n:'harimau Malaya',v:.8,l:8,f:20,r:.9,g:5,b:'harimau',k:'Jangan dekati dan jangan lari.'},
tapir:{n:'tapir',v:.6,l:3.4,f:13,r:.8,g:5,k:'Haiwan pemalu yang dilindungi.'},orangutan:{n:'orang utan',v:0,l:0,f:0,r:.7,k:'Beri jarak dan jangan beri makan.'},buaya:{n:'buaya tembaga',v:0,l:1.7,f:9,r:1.2,b:'buaya',k:'Jauhi gigi air di sini.'},
biawak:{n:'biawak air',v:.45,l:2.6,f:7,r:.5,g:9},monyet:{n:'kera',v:0,l:3.6,f:5.5,r:.3,g:3,b:'kera',k:'Simpan makanan dalam beg.'},enggang:{n:'burung enggang badak',v:9,l:9,f:0,r:1,b:'enggang',k:'Burung negeri Sarawak.'},
ayam:{n:'ayam kampung',v:.55,l:3,f:2.2,r:.2,g:34,b:'ayam'},kucing:{n:'kucing',v:.7,l:3,f:0,r:.2,g:24,b:'kucing'},lembu:{n:'lembu',v:.5,l:1.5,f:2.6,r:.8,g:5.4,b:'lembu'},kerbau:{n:'kerbau',v:.5,l:1.5,f:2.6,r:.9,g:5,b:'lembu'}};
// haiwan liar mengikut habitat sebenar: semenanjung dan Borneo tidak sama
const LIAR=D.BRN?{hutan:{orangutan:4,monyet:3,gajah:0},kinabatangan:{orangutan:4,monyet:3,gajah:5},tebing:{biawak:3,buaya:3},udara:'enggang'}:{hutan:{harimau:2,tapir:3,gajah:2.4,monyet:4},pantai:{monyet:4,tapir:.6},sepetang:{monyet:5},tebing:{biawak:5},udara:'enggang'};
const BUAYA=new Set(['sepetang','kinabatangan','miri','batangai','kukup','santubong','rait','bunut','simsim']);
const undi=o=>{let n=0;for(const k in o)n+=o[k];let t=rw()*n;for(const k in o)if((t-=o[k])<=0)return k;return Object.keys(o)[0]};
export class Margasatwa{
  constructor(G){this.G=G;this.A=[];this.t=0;this.nt=0;this.muat=0;this.id=null;this.stok={};this.baru=2.5;this.ringan=G.R.q.ringan;this.R=this.ringan?75:115}
  // model dipinjam daripada stok supaya tiada binaan semula semasa bermain
  async ambil(jn){const q=this.stok[jn]||(this.stok[jn]=[]);if(q.length)return q.pop();const g=await haiwan(jn);this.sedia(g);g.visible=false;const R=this.G.R;R.ad.add(g);try{g.visible=true;g.position.copy(R.kam.position).y-=40;g.updateMatrixWorld(true);if(R.r.compileAsync)await Promise.race([R.r.compileAsync(g,R.kam,R.ad),new Promise(r=>setTimeout(r,4000))])}catch{}g.visible=false;return g}
  sedia(g){g.traverse(o=>{if(o.isMesh)o.layers.set(1)})}
  lepas(h){for(const k of['g','g2'])if(h[k]){h[k].visible=false;(this.stok[h[k].userData.id]||(this.stok[h[k].userData.id]=[])).push(h[k])}const i=this.A.indexOf(h);if(i>=0)this.A.splice(i,1)}
  // tanah yang selamat dipijak
  boleh(x,z,r,ternak){if(D.diTapak(x,z,r*.6)||D.diBandar(x,z,3+r))return false;const h=tinggiDi(x,z);if(h<.35)return false;if(Math.abs(tinggiDi(x+1.2,z)-h)>.75||Math.abs(tinggiDi(x,z+1.2)-h)>.75)return false;const j=jalanDi(x,z);if(j&&j.d<4.4+r)return false;if(D.lapDekat(x,z).d<(ternak?95:150))return false;for(const o of HALANG){const dx=x-o.x,dz=z-o.z;if(dx>9||dx<-9||dz>9||dz<-9)continue;if(Math.abs(dx*o.c-dz*o.s)<o.hw+r+.25&&Math.abs(dx*o.s+dz*o.c)<o.hl+r+.25)return false}return!this.G.orang.halangPokok(x,z,.25+r*.75)}
  laluan(x0,z0,x1,z1,r,tk){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/1.1);for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(!this.boleh(x,z,r,tk))return false}return true}
  lokasi(){const p=this.G.pl.p;let b=null,bd=1e9;for(const o of D.PEKAN){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d<bd){bd=d;b=o}}if(bd<80)return{id:'P'+b.id,x:b.x,z:b.z,R:Math.max(b.w,b.d)/2+10};const k=D.lokasiDekat(p.x,p.z),l=LOKASI[k.id];if(Math.hypot(l.pusat[0]-p.x,l.pusat[1]-p.z)<95)return{id:k.id,x:l.pusat[0],z:l.pusat[1],R:46};return null}
  tambah(jn,x,z,o={}){const h={jn,S:SIFAT[jn],x,z,y:tinggiDi(x,z),yaw:rw()*6.28,s:'diam',t:antara(1,6),v:0,f:rw()*6,A:0,gz:0,ek:rw()*6,muat:true,...o};this.A.push(h);this.muat++;this.ambil(jn=='harimau'?'harimauD':jn).then(async g=>{h.g=g;if(jn=='harimau')h.g2=await this.ambil('harimau')}).catch(e=>{console.warn('haiwan',jn,e);h.mati=true}).finally(()=>{h.muat=false;this.muat--});return h}
  cariTempat(x0,z0,r0,r1,r,uji,tk){const k=this.G.R.kam.position;for(let i=0;i<26;i++){const a=rw()*6.283,d=Math.sqrt(antara(r0*r0,r1*r1)),x=x0+Math.sin(a)*d,z=z0+Math.cos(a)*d,dk=Math.hypot(x-k.x,z-k.z);if(dk<(this.baru?11:16)||!this.baru&&dk<52&&!PANDANG.luar(x,z,2))continue;if(!this.boleh(x,z,r,tk)||uji&&!uji(x,z))continue;return[x,z]}return null}
  tebing(){const p=this.G.pl.p,k=this.G.R.kam.position;for(let i=0;i<60;i++){const a=rw()*6.283,d=antara(16,62),x=p.x+Math.sin(a)*d,z=p.z+Math.cos(a)*d,h=tinggiDi(x,z);if(h<.1||h>.75||D.diTapak(x,z,3)||D.diBandar(x,z,5)||D.lapDekat(x,z).d<170)continue;if(!this.baru&&Math.hypot(x-k.x,z-k.z)<50&&!PANDANG.luar(x,z,2.5))continue;let b=0,bd=9;for(let q=0;q<12;q++){const t=q/12*6.283,g=tinggiDi(x+Math.sin(t)*5,z+Math.cos(t)*5);if(g<bd){bd=g;b=t}}if(bd>-.5)continue;const l=LOKASI[D.lokasiDekat(x,z).id];if(Math.hypot(x-l.tebing[0],z-l.tebing[1])<15||this.G.orang.halangPokok(x,z,.9))continue;let ok=true;for(const o of HALANG)if(Math.hypot(x-o.x,z-o.z)<Math.max(o.hw,o.hl)+2){ok=false;break}if(ok)return[x,z,b]}return null}
  isi(){const G=this.G,p=G.pl.p,jam=G.alam.jam,siang=jam>6.4&&jam<19.3,kg=this.lokasi(),n=(f)=>this.A.filter(f).length;this.kg=kg;
    if(kg?.id!=this.id){this.id=kg?.id}
    if(kg){const q=[['lembu',2],['ayam',this.ringan?3:5],['kucing',this.ringan?1:2]];if([...kg.id].reduce((a,c)=>a+c.charCodeAt(0),0)%2)q[0][0]='kerbau';if(kg.id=='semporna')q.shift();for(const[j,m]of q){const ada=n(h=>h.jn==j&&h.kg==kg.id);if(ada>=m||j=='ayam'&&!siang)continue;const k=this.A.find(h=>h.jn==j&&h.kg==kg.id),T_=k?this.cariTempat(k.x,k.z,1.2,7,SIFAT[j].r,null,true):this.cariTempat(kg.x,kg.z,6,kg.R,SIFAT[j].r,(x,z)=>Math.hypot(x-p.x,z-p.z)<this.R,true);if(T_){this.tambah(j,...T_,{kg:kg.id,kx:k?.kx??T_[0],kz:k?.kz??T_[1]});return}}}
    const lk=D.lokasiDekat(p.x,p.z).id,had=this.ringan?2:4;
    const jlap=D.lapDekat(p.x,p.z).d;if(jlap<220)return;
    if(n(h=>h.liar)<had&&(!kg||Math.hypot(kg.x-p.x,kg.z-p.z)>20)){let jn=undi(LIAR[lk]||LIAR.hutan);const ps=this.A.find(h=>h.liar&&(h.jn=='monyet'||h.jn=='gajah')&&n(q=>q.jn==h.jn)<2);if(ps)jn=ps.jn;else if(jn=='harimau'&&siang&&rw()<.5)jn='tapir';const S=SIFAT[jn],T_=ps?this.cariTempat(ps.x,ps.z,S.r*2.2,S.r*2+5,S.r):this.cariTempat(p.x,p.z,24,this.R*.8,S.r,(x,z)=>D.topengDi(x,z,1)>.32&&!(kg&&Math.hypot(x-kg.x,z-kg.z)<kg.R+12));if(T_){this.tambah(jn,...T_,{liar:1});return}}
    if(n(h=>h.air)<1){const T_=this.tebing();if(T_){const L=LIAR.tebing,jn=BUAYA.has(lk)&&rw()<.6?'buaya':'biawak';this.tambah(jn,T_[0],T_[1],{air:1,yaw:T_[2]+(jn=='buaya'?antara(-.5,.5):Math.PI/2)});return}}
    if(siang&&n(h=>h.udara)<2&&D.topengDi(p.x,p.z,1)>.12&&lk!='pantai'&&!LOKASI[lk].laut){const k=this.A.find(h=>h.udara),a=rw()*6.283;const cx=k?k.cx:p.x+Math.sin(a)*30,cz=k?k.cz:p.z+Math.cos(a)*30;this.tambah('enggang',cx,cz,{udara:1,cx,cz,ra:k?k.ra:antara(26,40),fa:k?k.fa-.22:rw()*6.28,ty:k?k.ty+1.2:Math.max(tinggiDi(cx,cz),0)+antara(21,27)})}}
  // ---------- setiap bingkai
  kemas(dt){const G=this.G;if(G.babak){for(const h of this.A)this.papar(h,false);this.semula();return}if(G.menuBuka&&!this.A.length)return;
    const p=G.pl.p;if(this.px!==undefined&&Math.hypot(p.x-this.px,p.z-this.pz)>60)this.semula();this.px=p.x;this.pz=p.z;
    if((this.t-=dt)<0){this.t=this.baru?.12:.9;if(this.muat<2&&!(G.kend&&Math.abs(G.kend.v)>9))this.isi();if(this.baru&&(this.baru-=.12)<=0)this.baru=0}
    for(let i=this.A.length-1;i>=0;i--){const h=this.A[i];if(h.mati&&!h.muat){this.lepas(h);continue}if(h.muat)continue;this.satu(h,dt,p)}}
  semula(){for(const h of this.A)h.mati=true;this.baru=2.5;this.t=.2}
  papar(h,n){if(h.g)h.g.visible=n&&!(h.g2&&h.lari);if(h.g2)h.g2.visible=n&&!!h.lari}
  satu(h,dt,p){const G=this.G,k=G.R.kam.position,S=h.S,dp=Math.hypot(p.x-h.x,p.z-h.z),dk=Math.hypot(k.x-h.x,k.z-h.z),luar=!h.udara&&PANDANG.luar(h.x,h.z,S.r+1);
    if(dk>(h.udara?170:this.R+22)||dk>this.R*.75&&luar&&h.lari){h.mati=true;this.papar(h,false);return}
    if(h.udara)this.terbang(h,dt);else if(h.jn=='buaya')this.buaya(h,dt,dp);else if(S.v||S.l)this.darat(h,dt,p,dp);else if(dp<4&&!G.kend){const e=pusing(Math.atan2(p.x-h.x,p.z-h.z)-h.yaw);h.yaw+=klem(e,-dt*.5,dt*.5)}
    const n=dk<this.R+(h.udara?90:0)&&!luar&&!h.selam;this.papar(h,n);if(!n)return;
    const g=h.g2&&h.lari?h.g2:h.g,y=h.udara?h.y:h.y-.035;g.position.set(h.x,y+(h.ly||0),h.z);g.rotation.set(h.pt||0,h.yaw,h.rl||0,'YXZ');h.sk=(h.sk||0)+1;h.dt=(h.dt||0)+dt;
    if(!(dk>30&&h.sk%2)){const D_=Math.min(h.dt,.12);h.dt=0;const U_=g.userData;if(U_.mx){U_.kl.timeScale=h.jn=='gajah'?klem(h.v/.78,0,2.2):h.jn=='harimau'?klem(h.v/7,.5,1.3):h.jn=='buaya'?h.s=='lari'?1.7:.6:h.udara?1.2*h.kp:.8;U_.mx.update(D_)}if(U_.uG){h.ek+=D_*(h.jn=='kucing'?2:2.6);U_.uG.uGk.value.set(h.f,h.A,h.gz,h.jn=='ayam'?0:h.ek)}}
    if(dp<26&&!h.jumpa&&!G.babak&&!G.ui.buka_){h.jumpa=1;const s=G.inv.stat,n_='h_'+h.jn;if(!s[n_]){s[n_]=1;if(!['ayam','kucing','lembu'].includes(h.jn))G.ui.pesan(`Anda ternampak ${S.n}. ${S.k||''}`.trim(),6)}}
    if(S.b&&(h.tb=(h.tb??antara(2,14))-dt)<0){h.tb=antara(14,40);if(dp<45)this.bunyi(S.b,1/(1+(dp/14)**1.4),h)}}
  darat(h,dt,p,dp){const G=this.G,S=h.S,kd=G.kend&&Math.abs(G.kend.v)>2.5?9:0,f=S.f*(G.kend?1.25:G.pl.jongkok?.6:1);h.cd=(h.cd||0)-dt;
    // sedar akan pemain: berhenti, pandang, kemudian lari
    if(f&&h.s!='lari'&&h.cd<0&&(dp<f||kd&&dp<kd)){const a=Math.atan2(h.x-p.x,h.z-p.z),L=S.l>3?(h.kg?7:26):h.kg?4:12;let t=null;for(const e of[0,.5,-.5,1,-1,1.5,-1.5]){const q=a+e,x=h.x+Math.sin(q)*L,z=h.z+Math.cos(q)*L;if(this.laluan(h.x,h.z,x,z,S.r*.8,!!h.kg)){t=[x,z];break}}if(t){h.s='lari';h.q=t;h.t=12;if(S.b&&dp<f*.9){this.bunyi(S.b,.9,h);h.tb=antara(10,25)}}else h.cd=1.2}
    else if(S.f>8&&h.s!='lari'&&dp<S.f*1.8&&h.s!='awas'&&!h.pernah){h.s='awas';h.t=2.5;h.pernah=1}
    let m=0,hala=null;h.t-=dt;
    if(h.s=='awas'){hala=Math.atan2(p.x-h.x,p.z-h.z);if(h.t<0){h.s='diam';h.t=antara(1,4)}}
    else if(h.s=='diam'){if(h.t<0){h.s='cari'}}
    else if(h.s=='cari'){const cx=h.kg?h.kx:h.x,cz=h.kg?h.kz:h.z;if(!S.v){h.s='diam';h.t=antara(5,12)}else{const a=rw()*6.283,L=antara(3,h.kg?9:16),x=cx+Math.sin(a)*L,z=cz+Math.cos(a)*L;if(this.laluan(h.x,h.z,x,z,S.r,!!h.kg)){h.s='jalan';h.q=[x,z];h.t=40}else{h.s='diam';h.t=antara(.6,2)}}}
    if(h.s=='jalan'||h.s=='lari'){const e=Math.hypot(h.q[0]-h.x,h.q[1]-h.z);if(e<.5||h.t<0){if(h.s=='lari'){h.kx=h.x;h.kz=h.z}h.s='diam';h.t=antara(4,h.kg?14:9);h.cd=.3}else{hala=Math.atan2(h.q[0]-h.x,h.q[1]-h.z);m=h.s=='lari'?S.l:S.v}}
    if(hala!=null){const e=pusing(hala-h.yaw),x=dt*(h.s=='lari'?4.5:S.r>1?.7:1.6);h.yaw+=klem(e,-x,x);m*=klem(1.3-Math.abs(e)*.8,0,1)}
    h.v+=(m-h.v)*Math.min(1,dt*(h.s=='lari'?5:2.5));h.lari=h.jn=='harimau'&&h.v>2;
    if(h.v>.01){h.x+=Math.sin(h.yaw)*h.v*dt;h.z+=Math.cos(h.yaw)*h.v*dt}const y=lantaiDi(h.x,h.z,h.y+.5);h.y+=(y-h.y)*Math.min(1,dt*9);
    const r=S.r*.8,a=tinggiDi(h.x+Math.sin(h.yaw)*r,h.z+Math.cos(h.yaw)*r),b=tinggiDi(h.x-Math.sin(h.yaw)*r,h.z-Math.cos(h.yaw)*r);h.pt=(h.pt||0)+(klem(Math.atan2(b-a,2*r),-.45,.45)-(h.pt||0))*Math.min(1,dt*5);
    h.f=(h.f+h.v*dt*(S.g||5)/(1+Math.max(0,h.v-S.v*1.5)*.12))%62.83185;h.A+=(klem(h.v/(S.v||1),0,1.35)-h.A)*Math.min(1,dt*6);
    // merumput, mematuk, atau kera melompat
    const gl=MARGA[h.jn]?.gl;let gz=0;if(h.s=='diam'&&gl){if(h.jn=='ayam'){const q=(performance.now()/1000+h.ek)%5;gz=q<3.2?Math.max(0,Math.sin(q*6.2))**.6:0}else gz=(h.ek%9)<6.5?gl:0}h.gz+=(gz-h.gz)*Math.min(1,dt*(h.jn=='ayam'?14:1.6));if(h.jn=='monyet'){h.ly=Math.abs(Math.sin(h.f))*.28*klem(h.v/2);h.rl=0;h.pt+=klem(h.v/3)*.25}
    // pemain tidak menembusi badan haiwan besar
    if(!G.kend&&!G.pl.renang&&!G.pl.rehat&&S.r>.45&&dp<S.r&&dp>.01){const dx=(p.x-h.x)/dp,dz=(p.z-h.z)/dp;p.x+=dx*(S.r-dp);p.z+=dz*(S.r-dp)}}
  buaya(h,dt,dp){const G=this.G;if(h.s=='diam'&&dp<h.S.f){h.s='lari';h.t=14;h.tb=99;this.bunyi('buaya',.8,h)}if(h.s=='lari'){h.v+=(h.S.l-h.v)*Math.min(1,dt*2);const x=h.x+Math.sin(h.yaw)*1.4,z=h.z+Math.cos(h.yaw)*1.4;if(tinggiDi(x,z)>tinggiDi(h.x,h.z)+.03)h.yaw+=dt*.9;h.x+=Math.sin(h.yaw)*h.v*dt;h.z+=Math.cos(h.yaw)*h.v*dt;const t=tinggiDi(h.x,h.z),y=Math.max(t,-.42-(14-h.t)*.05);if(!h.ck&&t<-.15){h.ck=1;G.percik(x,z,.8)}if(h.ck&&rw()<dt*3)G.riak(h.x,h.z,.7);h.y+=(y-h.y)*Math.min(1,dt*3);if((h.t-=dt)<6&&h.ck){h.selam=1;if(h.t<0)h.mati=true}else if(h.t<0)h.mati=true}else h.y=tinggiDi(h.x,h.z);const r=1,a=Math.max(tinggiDi(h.x+Math.sin(h.yaw)*r,h.z+Math.cos(h.yaw)*r),h.y-.5),b=tinggiDi(h.x-Math.sin(h.yaw)*r,h.z-Math.cos(h.yaw)*r);h.pt=h.ck?0:klem(Math.atan2(b-a,2*r),-.35,.35)}
  terbang(h,dt){const w=h.S.v/h.ra;h.fa+=w*dt;h.cx+=Math.sin(h.fa*.13)*dt*1.1;h.cz+=Math.cos(h.fa*.17)*dt*1.1;h.x=h.cx+Math.cos(h.fa)*h.ra;h.z=h.cz+Math.sin(h.fa)*h.ra;const y=Math.max(h.ty,Math.max(tinggiDi(h.x,h.z),0)+18)+Math.sin(h.fa*2.3)*1.5;h.y=h.y<5||h.y==null?y:h.y+(y-h.y)*Math.min(1,dt*.8);h.yaw=Math.atan2(-Math.sin(h.fa),Math.cos(h.fa));h.rl=-.28;h.kp=Math.sin(h.fa*3)>-.3?1:.35}
  bunyi(j,v,h){const B=this.G.bunyi;if(!B.a||v<.05)return;const b0=B.ke;B.ke=B.bas?.alam||b0;try{const S=(...a)=>B.suara(...a);
    if(j=='ayam'){const jm=this.G.alam.jam;if(jm<8.5&&rw()<.6){for(const[d,f,f2,t]of[[0,620,760,.16],[.2,720,800,.14],[.38,900,980,.36],[.78,880,520,.75]])S({f,f2,t,d,v:v*.10,fm:[1300,2700],q:3})}else for(let i=0;i<3+rw()*3;i++)S({f:430+rw()*90,f2:360,t:.07,d:i*.24+rw()*.06,v:v*.07,fm:[1100,2400],q:3,gema:false})}
    else if(j=='lembu'){S({f:118,f2:150,t:.5,v:v*.16,fm:[320,760],q:2.5,gt:4,gd:3});S({f:150,f2:104,t:1.1,d:.45,v:v*.16,fm:[380,820],q:2.5,gt:4,gd:4})}
    else if(j=='kucing'){S({f:520,f2:760,t:.22,v:v*.07,fm:[900,2300],q:4,gema:false});S({f:760,f2:440,t:.42,d:.2,v:v*.07,fm:[1300,2500],q:4,gema:false})}
    else if(j=='gajah'){S({f:310,f2:620,t:.28,v:v*.16,fm:[900,2100],q:2,gt:26,gd:40});S({f:620,f2:420,t:1.1,d:.26,v:v*.16,fm:[1100,2400],q:2,gt:28,gd:50})}
    else if(j=='harimau'){B.hingus({buf:'bb',f:260,f2:120,q:.8,t:1.3,v:v*.5,ty:'lowpass',at:.15});S({f:78,f2:58,t:1.3,v:v*.34,fm:[260,620],q:2,gt:24,gd:14})}
    else if(j=='buaya')B.hingus({f:700,f2:380,q:.7,t:1.1,v:v*.35,at:.2});
    else if(j=='kera')for(let i=0;i<4;i++)S({f:820+rw()*260,f2:620,t:.09,d:i*.15,v:v*.07,fm:[1500,3000],q:3});
    else if(j=='enggang')for(let i=0;i<3;i++)S({f:330,f2:285,t:.24,d:i*.42,v:v*.14,fm:[700,1500],q:3.5})}finally{B.ke=b0}}
}
