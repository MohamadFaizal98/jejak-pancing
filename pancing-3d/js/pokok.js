// pokok.js — hutan hujan: pokok berbanir, bakau, nipah, kelapa, buluh, pokok mati, tumbuhan bawah, batu dan rumpai air.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {TANAM,diTapak,jalanDi,tinggiDi,topengDi,cincang,rawak,H,klem,licin,sungaiDi,hingar,jarakPantai,LOKASI,bakauDi,matiDi,batuDi,jeramDi,lumpurDi,TERATAI,BOR,RW,diBandar,diTurap} from './dunia.js';
import {PANDANG,U} from './rupa.js';
export const pemuat=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
export function keFloat(g){for(const k in g.attributes){const a=g.attributes[k];if(/^skin/.test(k))continue;const n=a.itemSize,o=new Float32Array(a.count*n);for(let i=0;i<a.count;i++)for(let c=0;c<n;c++)o[i*n+c]=a.getComponent(i,c);g.setAttribute(k,new T.BufferAttribute(o,n))}return g}
export async function ambil(url){const g=await pemuat.loadAsync(url),o=[];g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{if(m.isMesh){const q=keFloat(m.geometry.clone());q.applyMatrix4(m.matrixWorld);o.push({geo:q,mat:m.material,nama:m.name||m.parent.name})}});return o}

class Bina{ // penimbun geometri
  constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  tiub(t,seg,fb,ulang=1){const P=this,b=P.p.length/3,A=new T.Vector3(),B=new T.Vector3(),D=new T.Vector3(),q=new T.Vector3();let L=0;t.forEach((k,j)=>{const nx=t[Math.min(j+1,t.length-1)],pv=t[Math.max(j-1,0)];D.set(nx[0]-pv[0],nx[1]-pv[1],nx[2]-pv[2]).normalize();A.set(Math.abs(D.y)>.9?1:0,Math.abs(D.y)>.9?0:1,0).cross(D).normalize();B.copy(D).cross(A);if(j)L+=Math.hypot(k[0]-pv[0],k[1]-pv[1],k[2]-pv[2]);
      for(let s=0;s<=seg;s++){const a=s/seg*6.28318,r=k[3]*(fb?fb(k,a):1);q.copy(A).multiplyScalar(Math.cos(a)).addScaledVector(B,Math.sin(a));P.p.push(k[0]+q.x*r,k[1]+q.y*r,k[2]+q.z*r);P.n.push(q.x,q.y,q.z);P.u.push(s/seg*ulang,L*.35);P.c.push(1,1,1)}});
    for(let j=0;j<t.length-1;j++)for(let s=0;s<seg;s++){const a=b+j*(seg+1)+s,c=a+seg+1;P.i.push(a,a+1,c,a+1,c+1,c)}}
  kad(o,arah,pusing,w,h,k,pc,ao,seg=1,layu=0){ // kad dahan: tapak di o, tumbuh ke arah; pc = pusat silara untuk normal
    const P=this,b=P.p.length/3,D=new T.Vector3(...arah).normalize(),S=new T.Vector3(Math.cos(pusing),0,Math.sin(pusing));S.addScaledVector(D,-S.dot(D)).normalize();if(S.lengthSq()<.5)S.set(1,0,0);const N=new T.Vector3().crossVectors(S,D),u0=(k%2)*.5,v0=k<2?.5:0,q=new T.Vector3(),n=new T.Vector3(),pp=new T.Vector3(...o),dd=D.clone();
    for(let j=0;j<=seg;j++){const f=j/seg;for(const s of[-.5,.5]){q.copy(pp).addScaledVector(S,s*w);P.p.push(q.x,q.y,q.z);if(pc)n.set(q.x-pc[0],(q.y-pc[1])*1.2+.6,q.z-pc[2]).normalize().addScaledVector(N,.25).normalize();else n.copy(N).multiplyScalar(N.y<0?-1:1).lerp(q.set(0,1,0),.35).normalize();P.n.push(n.x,n.y,n.z);P.u.push(u0+(s+.5)*.496+.002,v0+f*.496+.002);const a=ao*(.72+.28*f);P.c.push(a,a,a)}
      if(j<seg){pp.addScaledVector(dd,h/seg);dd.y-=layu/seg;dd.normalize()}}
    for(let j=0;j<seg;j++){const a=b+j*2;P.i.push(a,a+1,a+2,a+1,a+3,a+2)}}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}}
function pokokDaun(s,o){const r=rawak(s),K=new Bina(),L=new Bina(),h=o.h,bk=h*o.bk,bx=(r()-.5)*h*.06,bz=(r()-.5)*h*.06;const btg=[];for(let i=0;i<=9;i++){const f=i/9,f2=i<4?f*.5:f;btg.push([bx*f2*f2,h*.92*f2-(i?0:.8),bz*f2*f2,o.r*(1-.62*f2)])}
  K.tiub(btg,o.banir?14:8,o.banir?(k,a)=>1+o.banir*Math.exp(-Math.max(k[1],0)/(h*.045))*Math.pow(Math.abs(Math.cos(a*2.5+s)),2.2):(k,a)=>1+.5*Math.exp(-Math.max(k[1],0)/.5),2);
  const pc=[bx*.8,h*(o.bk+1)*.5+h*.02,bz*.8],gum=[];
  for(let i=0;i<o.dahan;i++){const f=i/(o.dahan-1||1),a=i*2.39996+r(),y=bk+(h*.9-bk)*f*.85,l=o.lebar*(1-.55*f*f)*(.75+.4*r()),e=[bx*.7+Math.cos(a)*l,y+l*(.30+.35*r())+h*.03,bz*.7+Math.sin(a)*l],m=[bx*.6+Math.cos(a)*l*.45,y+l*.14,bz*.6+Math.sin(a)*l*.45];
    K.tiub([[bx*Math.pow(y/h,2),y-.3,bz*Math.pow(y/h,2),o.r*.36*(1-.5*f)],[...m,o.r*.24*(1-.5*f)],[...e,o.r*.09]],5,null);gum.push([e,o.gum*(.8+.4*r())]);if(o.isi)gum.push([m.map((v,k)=>v+(k==1?o.gum*.45:0)),o.gum*.75])}
  gum.push([[bx,h*.93,bz],o.gum*1.05]);
  for(const[c,R]of gum){const n=o.kad;for(let i=0;i<n;i++){const u=r()*2-1,a=r()*6.283,q=Math.sqrt(1-u*u),d=[q*Math.cos(a),u*.75+.28,q*Math.sin(a)],rr=R*(.12+.5*r()),p=[c[0]+d[0]*rr,c[1]+d[1]*rr*.72,c[2]+d[2]*rr],dj=Math.hypot(p[0]-pc[0],(p[1]-pc[1])*1.3,p[2]-pc[2])/(o.lebar*1.15),w=R*(1.0+.35*r());
      L.kad(p,[d[0],d[1]*.8+.12,d[2]],r()*6.283,w*1.25,w,o.k==9?r()<.5?0:1:o.k,pc,klem(.30+.55*dj+.28*d[1],.22,1.05))}}
  return{kayu:K.geo(),daun:L.geo(),h:h*1.12,w:o.lebar*2.9}}
function kelapa(s,h=11,cond=1.05){const r=rawak(s),K=new Bina(),L=new Bina(),t=[],lx=(r()-.3)*h*.34;for(let i=0;i<=10;i++){const f=i/10;t.push([lx*f*f,h*f-(i?0:.5),0,(.17-.05*f)*(i==0?1.9:i==1?1.2:1)])}K.tiub(t,8,null,2);const o=[lx,h,0];
  for(let i=0;i<22;i++){const a=i*2.39996,e=1.15-1.75*(i/21),l=4.1*(.8+.3*r());L.kad(o,[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)],a+1.5708,1.9,l,2,null,.62+.4*(1-i/21),6,1.15*cond)}
  for(let i=0;i<7;i++){const a=i*.9;K.tiub([[lx+Math.cos(a)*.22,h-.28,Math.sin(a)*.22,.02],[lx+Math.cos(a)*.27,h-.38,Math.sin(a)*.27,.12],[lx+Math.cos(a)*.28,h-.55,Math.sin(a)*.28,.02]],5)}
  return{kayu:K.geo(),daun:L.geo(),h:h+3.2,w:9.4}}
function nipah(s){const r=rawak(s),K=new Bina(),L=new Bina();for(let i=0;i<13;i++){const a=i*2.39996,e=1.42-.6*Math.pow(i/12,1.2),l=5.2*(.7+.4*r());L.kad([Math.cos(a)*.3,-.3,Math.sin(a)*.3],[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)],a+1.57,2.1,l,3,null,.6+.4*r(),5,.75)}K.tiub([[0,-.8,0,.4],[0,.2,0,.3],[0,.5,0,.05]],7);return{kayu:K.geo(),daun:L.geo(),h:5.8,w:7}}
function bakau(s){const r=rawak(s),o={h:8.5,bk:.42,r:.14,lebar:2.7,dahan:7,gum:1.7,kad:9,k:0,isi:1},t=pokokDaun(s,o),K=new Bina();for(let i=0;i<13;i++){const a=i*2.39996+r()*.4,R=1.0+1.5*r(),y=1.3+1.7*r();K.tiub([[0,y,0,.045],[Math.cos(a)*R*.42,y*.93,Math.sin(a)*R*.42,.05],[Math.cos(a)*R*.82,y*.45,Math.sin(a)*R*.82,.05],[Math.cos(a)*R,-1.5,Math.sin(a)*R,.055]],5)}t.kayu=gabung([t.kayu,K.geo()]);return t}
function buluh(s){const r=rawak(s),K=new Bina(),L=new Bina();for(let i=0;i<17;i++){const a=r()*6.283,q=Math.sqrt(r())*.9,h=7+5*r(),l=1.2+2.6*r(),t=[];for(let j=0;j<=6;j++){const f=j/6;t.push([Math.cos(a)*(q+l*f*f*f),h*f*(1-.08*f*f)-(j?0:.3),Math.sin(a)*(q+l*f*f*f),.055*(1-.7*f)])}K.tiub(t,5);for(let j=2;j<=6;j++)for(let k=0;k<2;k++){const b=r()*6.283;L.kad(t[j].slice(0,3),[Math.cos(b),.25-.5*r(),Math.sin(b)],b+1.57,1.2,1.7,3,[0,5,0],.55+.08*j,2,.7)}}return{kayu:K.geo(),daun:L.geo(),h:11.5,w:9}}
function mati(s){const r=rawak(s),K=new Bina(),h=16,t=[];for(let i=0;i<=8;i++){const f=i/8;t.push([Math.sin(f*3+s)*.35,h*f-1,Math.cos(f*2.3+s)*.3,.34*(1-.72*f)])}K.tiub(t,8,null,2);for(let i=0;i<9;i++){const y=h*(.45+.5*i/9),a=i*2.4,l=(2.6-1.6*i/9)*(.6+.6*r()),f=y/h;const o=[Math.sin(f*3+s)*.35,y-1,Math.cos(f*2.3+s)*.3];K.tiub([[...o,.1],[o[0]+Math.cos(a)*l*.5,o[1]+l*.25,o[2]+Math.sin(a)*l*.5,.06],[o[0]+Math.cos(a+.3)*l,o[1]+l*.75,o[2]+Math.sin(a+.3)*l,.015]],4)}
  const L=new Bina();return{kayu:K.geo(),daun:null,h:16,w:6}}
function palas(s){const r=rawak(s),L=new Bina();for(let i=0;i<8;i++){const a=i*2.4,e=.75+.5*r();L.kad([0,-.05,0],[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)],a+1.57,1.0,1.7+r()*.8,2,null,.45+.4*r(),4,1.2)}return L.geo()}
export function gabung(gs){let np=0,ni=0;for(const g of gs){np+=g.attributes.position.count;ni+=g.index.count}const o=new T.BufferGeometry(),I=new Uint32Array(ni);for(const k in gs[0].attributes){const s=gs[0].attributes[k].itemSize,a=new Float32Array(np*s);let q=0;for(const g of gs){const b=g.attributes[k];if(b)a.set(b.array,q);else a.fill(1,q,q+g.attributes.position.count*s);q+=g.attributes.position.count*s}o.setAttribute(k,new T.BufferAttribute(a,s))}let q=0,v=0;for(const g of gs){for(let i=0;i<g.index.count;i++)I[q++]=g.index.array[i]+v;v+=g.attributes.position.count}o.setIndex(new T.BufferAttribute(I,1));return o}

// jenis pokok
const JENIS=[()=>pokokDaun(3,{h:33,bk:.6,r:.62,banir:1.9,lebar:7.4,dahan:9,gum:4.3,kad:13,k:0,isi:1}),()=>pokokDaun(11,{h:20,bk:.42,r:.32,banir:.8,lebar:4.8,dahan:9,gum:3.1,kad:11,k:0,isi:1}),()=>pokokDaun(23,{h:14,bk:.34,r:.2,lebar:3.7,dahan:8,gum:2.5,kad:11,k:1,isi:1}),
  ()=>kelapa(5),()=>bakau(9),()=>nipah(4),()=>buluh(6),()=>mati(2)];
export const RIMBA=0,SEDERHANA=1,RENDAH=2,KELAPA=3,BAKAU=4,NIPAH=5,BULUH=6,MATI=7;
const KULIT=[0,0,0,1,0,1,2,3];

const GOYANG=(k)=>`vec3 ip=instanceMatrix[3].xyz;float fz=ip.x*.13+ip.z*.17;float ag=length(uAngin);vec2 ad=uAngin/max(ag,.01);float hy=max(transformed.y,0.);float sw=(sin(uT*1.1+fz)*.6+sin(uT*2.3+fz*1.7)*.3+.5)*ag*.0011*hy*sqrt(hy)*${k.toFixed(3)};transformed.xz+=ad*sw;${k>1?`transformed+=normal*sin(uT*3.7+position.x*2.1+position.z*1.7+fz)*.012*(1.+ag*.35);`:''}`;
export function hidupkan(m,{goyang=0,lut=0,basah=0}){ // tambah angin & cahaya tembus daun
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.uT,uAngin:U.uAngin,uSuriaB:U.uSuria,uWS:U.uWSuria,uDekat:U.uDekat});
    if(goyang)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uDekat;').replace('#include <map_fragment>','#include <map_fragment>\n{float dk=length(vViewPosition);if(dk<uDekat*(.6+.6*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5)))discard;}');
    if(goyang)s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;uniform vec2 uAngin;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+GOYANG(goyang));
    if(lut)s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vRn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRn=fract(sin(dot(floor(instanceMatrix[3].xz*2.),vec2(12.9898,78.233)))*43758.5453);');
    if(lut)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSuriaB,uWS;varying float vRn;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=mix(vec3(.82,.95,.85),vec3(1.32,1.12,.72),vRn*vRn);').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {vec3 sv=normalize((viewMatrix*vec4(uSuriaB,0.)).xyz);float tr=pow(max(dot(normalize(vViewPosition),-sv),0.),2.5)*.55+.10;float ao=clamp(vColor.r,0.,1.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.25,1.25,.45)*uWS*tr*ao*ao*${lut.toFixed(2)}*max(uSuriaB.y,0.);reflectedLight.indirectDiffuse*=ao;}`)};
  m.customProgramCacheKey=()=>`h${goyang}|${lut}`;return m}

// Susun kejadian (instance): yang dalam pandangan di hadapan. Bayang melukis semua, kamera melukis yang nampak sahaja.
class Tapis{
  constructor(mesh,maks,r){this.mesh=mesh;this.M=new Float32Array(maks*16);this.W=null;this.n=0;this.r=r;for(const m of mesh){m.onBeforeShadow=()=>{m.count=this.n};m.onAfterShadow=()=>{m.count=this.nampak}}this.nampak=0;this.perlu=false}
  kemas(){const P=PANDANG;if(!this.perlu&&P.semua==this.ps&&(P.semua||P.fx*this.fx+P.fz*this.fz>.9965&&Math.abs(P.c-this.pc)<.03&&(P.x-this.px)**2+(P.z-this.pz)**2<2.2))return;this.perlu=false;this.ps=P.semua;this.fx=P.fx;this.fz=P.fz;this.pc=P.c;this.px=P.x;this.pz=P.z;
    const M=this.M,n=this.n,A=this.mesh[0].instanceMatrix.array,C=this.W&&this.mesh[0].instanceColor.array;let a=0,b=n;for(let i=0;i<n;i++){const o=i*16,x=M[o+12],z=M[o+14],d=Math.hypot(x-P.x,z-P.z);const t=(P.luar(x,z,this.r+2+d*.09)?--b:a++),k=t*16;for(let q=0;q<16;q++)A[k+q]=M[o+q];if(C)C[t*3]=C[t*3+1]=C[t*3+2]=this.W[i]}
    this.nampak=a;this.mesh.forEach((m,j)=>{const I=m.instanceMatrix;if(j)I.array.set(A.subarray(0,n*16));I.clearUpdateRanges();I.addUpdateRange(0,n*16);I.needsUpdate=true;m.count=a;m.visible=m.castShadow?n>0:a>0;if(C){m.instanceColor.clearUpdateRanges();m.instanceColor.addUpdateRange(0,n*3);m.instanceColor.needsUpdate=true}})}
}
export class Rimba{
  constructor(rupa,tex){this.rupa=rupa;const q=rupa.q,ad=rupa.ad;this.Rn=q.dekat;this.Rj=q.jauh;const a2c=q.msaa>0;
    const mk=(t,n,kol)=>{const m=new T.MeshStandardMaterial({map:t,normalMap:n,roughness:.92,color:kol,vertexColors:true});return hidupkan(m,{goyang:1})};
    const kulit=[mk(tex.kulit,tex.kulit_n,0xc9bfae),mk(tex.kulitpalma,tex.kulitpalma_n,0xb8b0a2),new T.MeshStandardMaterial({color:0x5f7a2e,roughness:.55,vertexColors:true}),mk(tex.kulit,tex.kulit_n,0xd8d4cc)];hidupkan(kulit[2],{goyang:1});
    this.mDaun=hidupkan(new T.MeshStandardMaterial({map:tex.daun,alphaTest:.42,alphaToCoverage:a2c,side:T.DoubleSide,roughness:.8,vertexColors:true,envMapIntensity:.45,color:0xe6ecc8}),{goyang:1.0001,lut:1});
    this.J=JENIS.map((f,i)=>{const t=f(),maks=i<3?420:i==4?520:220;const k=new T.InstancedMesh(t.kayu,kulit[KULIT[i]],maks),d=t.daun?new T.InstancedMesh(t.daun,this.mDaun,maks):null;for(const m of[k,d])if(m){m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.count=0;m.layers.set(0);ad.add(m)}return{...t,k,d,maks,tp:new Tapis(d?[k,d]:[k],maks,6)}});
    this.papan(rupa,tex,kulit);this.sel=new Map();this.pusat=new T.Vector3(1e9,0,0);this.pusatJ=new T.Vector3(1e9,0,0);this.dekat=[]}
  papan(rupa,tex,kulit){ // papan iklan (impostor) dibakar daripada pokok 3D
    const S=512,r=rupa.r,rt=n=>{const t=new T.WebGLRenderTarget(S*4,S*2,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,colorSpace:T.NoColorSpace});t.texture.anisotropy=4;return t};const A=rt(),N=rt();
    const mat=(nor,map,leaf)=>new T.ShaderMaterial({side:2,uniforms:{m:{value:map}},vertexShader:'attribute vec3 color;varying vec2 vU;varying vec3 vN,vC;void main(){vU=uv;vN=normal;vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform sampler2D m;varying vec2 vU;varying vec3 vN,vC;void main(){vec4 c=texture2D(m,vU);${leaf?'if(c.a<.4)discard;':''}${nor?'gl_FragColor=vec4(normalize(vN)*.5+.5,1.);':`c.rgb*=vC*${leaf==1?'vec3(.74,.84,.62)':leaf?'vec3(1.)':'vec3(.55,.52,.44)'};gl_FragColor=vec4(pow(c.rgb,vec3(.4545)),1.);`}}`});
    const sc=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,0,-60,60);this.dim=[];const pakai=[tex.kulit,tex.kulit,tex.kulit,tex.kulitpalma,tex.kulit,tex.kulitpalma,tex.kulitpalma,tex.kulit];
    for(const[t,nor]of[[A,0],[N,1]]){r.setRenderTarget(t);r.setClearColor(nor?0x80ff80:0x1a2a0c,0);r.setScissorTest(false);t.viewport.set(0,0,S*4,S*2);r.clear();r.setScissorTest(true);this.J.forEach((j,i)=>{const w=j.w/2,h=j.h;cam.left=-w;cam.right=w;cam.top=h*1.02;cam.bottom=-.3;cam.updateProjectionMatrix();cam.position.set(0,0,0);this.dim[i]=[j.w,h*1.02+.3];sc.clear();const a=new T.Mesh(j.kayu,mat(nor,pakai[i],0));sc.add(a);if(j.daun){sc.add(new T.Mesh(j.daun,mat(nor,tex.daun,1)))}const x=(i%4)*S,y=(i>>2)*S;t.viewport.set(x,y,S,S);t.scissor.set(x,y,S,S);t.scissorTest=true;r.setRenderTarget(t);r.render(sc,cam)});t.scissorTest=false;t.viewport.set(0,0,S*4,S*2)}
    r.setScissorTest(false);r.setRenderTarget(null);r.setClearColor(0,1);this.tA=A;this.tN=N;
    const g=this.gP=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,1,1,1],2));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));g.setIndex([0,1,2,1,3,2]);
    this.maksP=this.Rj>1500?110000:this.Rj>1200?75000:this.Rj>800?36000:13000;this.aI=new T.InstancedBufferAttribute(new Float32Array(this.maksP*4),4);this.aK=new T.InstancedBufferAttribute(new Float32Array(this.maksP*2),2);this.aI.setUsage(T.DynamicDrawUsage);this.aK.setUsage(T.DynamicDrawUsage);g.setAttribute('aI',this.aI);g.setAttribute('aK',this.aK);g.instanceCount=0;
    const m=this.mP=new T.MeshStandardMaterial({roughness:.9,envMapIntensity:.7,side:2});this.uPu={value:new T.Vector3()};
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tA:{value:A.texture},tN2:{value:N.texture},uKamB:U.uKam,uPu:this.uPu,uDim:{value:this.dim.map(d=>new T.Vector2(...d))},uRn:{value:this.Rn},uRj:{value:this.Rj},uWS:U.uWSuria,uSuriaB:U.uSuria});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aI;attribute vec2 aK;uniform vec3 uKamB,uPu;uniform vec2 uDim[8];uniform float uRn,uRj;varying vec2 vU2;varying vec3 vR;varying vec2 vDt;varying float vRn;').replace('#include <begin_vertex>',`vRn=fract(sin(dot(floor(aI.xz*2.),vec2(12.9898,78.233)))*43758.5453);int jn=int(aK.x+.5);vec2 dm=uDim[jn]*aI.w;vec2 tk=normalize(uKamB.xz-aI.xz+1e-4);vec3 kn=vec3(tk.y,0.,-tk.x);float dp=distance(aI.xz,uPu.xz);float ada=step(uRn,dp)*step(dp,uRj);
 float fl=aK.y>.5?-1.:1.;vec3 transformed=vec3(aI.x,aI.y-.3*aI.w,aI.z)+kn*position.x*dm.x*ada+vec3(0.,position.y*dm.y*ada,0.);vec2 sel=vec2(mod(float(jn),4.),floor(float(jn)/4.));vU2=(sel+vec2(.5+fl*(uv.x-.5)*.992,uv.y*.992+.004))/vec2(4.,2.);vR=vec3(kn.x*fl,kn.z*fl,0.);vDt=vec2(fract(aK.y*7.3)*.45+.75,dp);`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tA,tN2;uniform vec3 uWS,uSuriaB;varying vec2 vU2;varying vec3 vR;varying vec2 vDt;varying float vRn;').replace('#include <map_fragment>',`vec4 c2=texture2D(tA,vU2);float al=c2.a*(1.+smoothstep(80.,900.,vDt.y)*1.3);if(al<.45)discard;diffuseColor.rgb=pow(c2.rgb/max(c2.a,.35),vec3(2.2))*vDt.x*mix(vec3(.82,.95,.85),vec3(1.32,1.12,.72),vRn*vRn);`)
       .replace('#include <normal_fragment_begin>','vec3 q=texture2D(tN2,vU2).xyz*2.-1.;vec3 nW=normalize(vec3(vR.x,0.,vR.y)*q.x+vec3(0.,1.,0.)*(q.y+.15)+vec3(-vR.y,0.,vR.x)*abs(q.z)*-1.);vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);vec3 nonPerturbedNormal=normal;')
       .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{vec3 sv=normalize((viewMatrix*vec4(uSuriaB,0.)).xyz);float tr=pow(max(dot(normalize(vViewPosition),-sv),0.),2.5)*.4+.05;reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.25,.5)*uWS*tr*max(uSuriaB.y,0.);}')};
    const me=this.meP=new T.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=false;rupa.ad.add(me)}
  // jana pokok bagi satu sel 128 m
  jana(ci,cj){const o=[],S=7.4,n=Math.ceil(128/S);for(let a=0;a<n;a++)for(let b=0;b<n;b++){const gi=ci*n+a,gj=cj*n+b,r=k=>cincang(gi,gj,k),x=ci*128+(a+.15+.7*r(1))*128/n,z=cj*128+(b+.15+.7*r(2))*128/n;if(Math.abs(x)>H-20||Math.abs(z)>H-20)continue;const h=tinggiDi(x,z);let j=-1,s=.78+.5*r(3);
      const bk=bakauDi(x,z);const f=topengDi(x,z,1);
      if(h<.4){if(bk&&h>-.75&&r(4)<.8&&sungaiDi(x,z)>-3)j=r(5)<.86?BAKAU:NIPAH;else if(matiDi(x,z)&&h<-1.6&&h>-15&&r(4)<.075){j=MATI;s=.7+.6*r(3)+Math.max(0,-h-6)*.05}else if(h>.1&&r(4)<.12&&jarakPantai(x,z)>160&&!bk&&(BOR||Math.abs(x)>900)&&h<.4)j=NIPAH;if(j<0)continue}
      else{const ps=topengDi(x,z,2);if(f<.02&&h<4.5&&h>.9&&ps>.55&&jarakPantai(x,z)<75){if(r(4)<.2)j=KELAPA}
        else if(f>.02&&r(4)<f*.97){if(bk&&h<3)j=r(5)<.9?BAKAU:NIPAH;else{const q=r(5);j=q<.2?RIMBA:q<.58?SEDERHANA:q<.93?RENDAH:h<70?BULUH:RENDAH;if(sungaiDi(x,z)<22&&q>.8)j=BULUH;if(h>210&&j==RIMBA)j=SEDERHANA}}
        else if(topengDi(x,z,0)>.02&&f<.02){for(const k in LOKASI){const l=LOKASI[k];if(!l.pusat)continue;const d=Math.hypot(x-l.pusat[0],z-l.pusat[1]);if(d<72&&d>43&&r(4)<.16)j=k=='sepetang'||l.laut||r(5)<.6?KELAPA:RENDAH}}
        if(j<0||diTapak(x,z,2.2)||jalanDi(x,z)?.d<5.2)continue}
      if(h>.4&&topengDi(x,z,0)>.01&&jalanDi(x,z)?.d<7.5||diBandar(x,z,4))continue;
      o.push(x,h-(j==MATI||j==BAKAU?.15:.25),z,s,j,r(6))}
    if(!this.tanamP||this.tanamN!=TANAM.length){this.tanamN=TANAM.length;this.tanamP=new Map();for(const t of TANAM){const k=Math.floor(t[0]/128)*8192+Math.floor(t[1]/128);(this.tanamP.get(k)||this.tanamP.set(k,[]).get(k)).push(t)}}
    for(const[x,z,j,s]of this.tanamP.get(ci*8192+cj)||[])o.push(x,tinggiDi(x,z)-.15,z,s,j,cincang(x,z,6));return new Float32Array(o)}
  ambilSel(i,j){const k=i*8192+j;let c=this.sel.get(k);if(!c){c=this.jana(i,j);this.sel.set(k,c);this.baru=(this.baru||0)+1}return c}
  kemas(p,paksa){
    const dx=p.x-this.pusat.x,dz=p.z-this.pusat.z;if(!paksa&&dx*dx+dz*dz<49&&!this.tunggu)return;
    const pindah=dx*dx+dz*dz>=49||paksa;if(pindah){this.pusat.copy(p);this.uPu.value.copy(p);this.susunDekat(p)}
    // papan jauh: bina semula apabila berpindah 48 m atau sel masih dijana
    const ex=p.x-this.pusatJ.x,ez=p.z-this.pusatJ.z;if(ex*ex+ez*ez>2300||this.tunggu||paksa){if(ex*ex+ez*ez>2300)this.pusatJ.copy(p);this.susunJauh(p,paksa?1e9:7)}}
  susunDekat(p){const R=this.Rn,C=this.J.map(()=>0),M=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),v=new T.Vector3(),s=new T.Vector3();this.dekat.length=0;
    const i0=Math.floor((p.x-R)/128),i1=Math.floor((p.x+R)/128),j0=Math.floor((p.z-R)/128),j1=Math.floor((p.z+R)/128);
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const c=this.ambilSel(i,j);for(let k=0;k<c.length;k+=6){const d=(c[k]-p.x)**2+(c[k+2]-p.z)**2;if(d>=R*R)continue;const t=c[k+4],J=this.J[t];if(C[t]>=J.maks)continue;q.setFromAxisAngle(Y,c[k+5]*6.283);v.set(c[k],c[k+1],c[k+2]);s.setScalar(c[k+3]);M.compose(v,q,s);M.toArray(J.tp.M,C[t]*16);C[t]++;if(d<900)this.dekat.push(c[k],c[k+2],(t==0?.95:t==1?.45:t==3||t==7?.25:t==4?.35:t==2?.28:.6)*c[k+3],t)}}
    for(const q of this.tiang||[])if((q[0]-p.x)**2+(q[1]-p.z)**2<900)this.dekat.push(q[0],q[1],.09,9);
    this.J.forEach((J,t)=>{J.tp.n=C[t];J.tp.perlu=true})}
  tapis(){for(const J of this.J)J.tp.kemas()}
  susunJauh(p,had){const R=this.Rj,ci=Math.floor(p.x/128),cj=Math.floor(p.z/128),n=Math.ceil(R/128);let c=0;const A=this.aI.array,K=this.aK.array;this.baru=0;this.tunggu=false;
    if(!this.urut||this.urutN!=n){this.urut=[];for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(Math.hypot(i,j)<=n+.5)this.urut.push([i,j,Math.hypot(i,j)]);this.urut.sort((a,b)=>a[2]-b[2]);this.urutN=n}
    for(const[i,j,d]of this.urut){const k=(ci+i)*8192+cj+j;let s=this.sel.get(k);if(!s){if(this.baru>=had){this.tunggu=true;continue}s=this.ambilSel(ci+i,cj+j)}const L=d*128>560?2:1,sk=L==2?1.22:1;for(let q=0;q<s.length&&c<this.maksP;q+=6*L){const a=c*4;A[a]=s[q];A[a+1]=s[q+1];A[a+2]=s[q+2];A[a+3]=s[q+3]*sk;K[c*2]=s[q+4];K[c*2+1]=s[q+5];c++}}
    this.gP.instanceCount=c;this.aI.needsUpdate=this.aK.needsUpdate=true;if(this.sel.size>900){for(const k of this.sel.keys()){const i=Math.round(k/8192),j=k-i*8192;if(Math.abs(i-ci)>n+3||Math.abs(j-cj)>n+3)this.sel.delete(k)}}}
}
// kurangkan helai rumput: simpan sebahagian helai (komponen bersambung) dan lebarkan sedikit
export function jarangkan(geo,bah){if(bah>=1)return geo;const I=geo.index.array,n=geo.attributes.position.count,P=geo.attributes.position,b=new Int32Array(n).map((_,i)=>i),cari=i=>{while(b[i]!=i)i=b[i]=b[b[i]];return i};
  for(let i=0;i<I.length;i+=3){const a=cari(I[i]);b[cari(I[i+1])]=a;b[cari(I[i+2])]=a}
  const ada=new Map();let bil=0;const o=[];for(let i=0;i<I.length;i+=3){const a=cari(I[i]);if(!ada.has(a))ada.set(a,(bil++*.618034)%1<bah);if(ada.get(a))o.push(I[i],I[i+1],I[i+2])}
  const tg=new Map();for(let i=0;i<n;i++){const a=cari(i),q=tg.get(a)||tg.set(a,[0,0,0]).get(a);q[0]+=P.getX(i);q[1]+=P.getZ(i);q[2]++}
  const w=Math.min(1.5,1/Math.sqrt(bah));for(let i=0;i<n;i++){const q=tg.get(cari(i)),x=q[0]/q[2],z=q[1]/q[2];P.setX(i,x+(P.getX(i)-x)*w);P.setZ(i,z+(P.getZ(i)-z)*w)}
  geo.setIndex(o);return geo}
// taburan objek kecil di sekeliling pemain
export class Tabur{
  constructor(ad,geo,mat,o){this.o=o;this.m=new T.InstancedMesh(geo,mat,o.maks);this.m.frustumCulled=false;this.m.receiveShadow=true;this.m.castShadow=!!o.bayang;this.m.count=0;if(!o.pantul)this.m.layers.set(1);if(o.lapis!==undefined)this.m.layers.set(o.lapis);this.m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(o.maks*3).fill(1),3);ad.add(this.m);this.tp=new Tapis([this.m],o.maks,o.bayang?3:1.5);this.tp.W=new Float32Array(o.maks);this.cx=this.cz=1e9;this.sel=new Map();this.D=new T.Object3D();this.D.rotation.order='YXZ';this.titik=[]}
  kemas(p,paksa){const o=this.o,s=o.jarak,L=Math.max(o.R*.12,2);if(!paksa&&Math.hypot(p.x-this.cx,p.z-this.cz)<L)return false;this.cx=p.x;this.cz=p.z;const n=Math.ceil(o.R/s),ci=Math.floor(p.x/s),cj=Math.floor(p.z/s),D=this.D;let c=0;this.titik.length=0;if(this.sel.size>26000)this.sel.clear();
    for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const a=ci+i,b=cj+j,k=a*65536+b;let v=this.sel.get(k);if(v===undefined){const x=(a+cincang(a,b,o.benih))*s,z=(b+cincang(a,b,o.benih+1))*s;v=!diTapak(x,z)&&!diTurap(x,z)&&o.syarat(x,z,q=>cincang(a,b,o.benih+2+q))||null;if(v){v.x=x;v.z=z}this.sel.set(k,v)}
      if(!v||v.sembunyi)continue;const d=Math.hypot(v.x-p.x,v.z-p.z);if(d>o.R||c>=o.maks)continue;const pd=klem((o.R-d)/(o.R*.15));D.position.set(v.x,v.y,v.z);D.rotation.set(v.rx||0,v.ry||0,v.rz||0);const sc=v.s*pd;D.scale.set(sc*(v.sx||1),sc*(v.sy||1),sc);D.updateMatrix();D.matrix.toArray(this.tp.M,c*16);this.tp.W[c]=v.w||1;if(o.simpan)this.titik.push(v);c++}
    this.tp.n=c;this.tp.perlu=true;return true}
}
const N3=new T.Vector3();
export async function tanamBawah(rupa,tex,lapor){const q=rupa.q,ad=rupa.ad,L=[],M='aset/model/',a2c=q.msaa>0,k=q.semak;
  const [paku,anth,cala,semak,rumput,batu,akar,balak,tunggul]=await Promise.all(['fern_02','anthurium_botany_01','calathea_orbifolia_01','shrub_03','grass_medium_02','rock_moss_set_01','root_cluster_01','dead_tree_trunk','tree_stump_01'].map(n=>ambil(M+n+'.glb').then(r=>{lapor?.();return r})));
  const D=(o,kol=0xffffff,g=1.6)=>{const m=o.mat;const n=new T.MeshStandardMaterial({map:m.map,alphaTest:.42,alphaToCoverage:a2c,side:2,roughness:.8,color:kol,vertexColors:true,envMapIntensity:.5});return hidupkan(n,{goyang:g,lut:.8})};
  const W=g=>{const p=g.attributes.position,c=new Float32Array(p.count*3);g.computeBoundingBox();const h=Math.max(.05,g.boundingBox.max.y);for(let i=0;i<p.count;i++){const a=klem(.35+.75*p.getY(i)/h);c[i*3]=c[i*3+1]=c[i*3+2]=a;}g.setAttribute('color',new T.BufferAttribute(c,3));const n=g.attributes.normal;for(let i=0;i<n.count;i++){N3.set(n.getX(i),Math.abs(n.getY(i))+.9,n.getZ(i)).normalize();n.setXYZ(i,N3.x,N3.y,N3.z)}return g};
  const T_=(o,mat,x)=>{if(q.ringan){x.bayang=0;x.pantul=0}const t=new Tabur(ad,o.geo,mat,x);L.push(t);return t};
  const hutan=(x,z,f0,p,r,s0,s1,w=1)=>{const f=topengDi(x,z,1);if(f<f0||r(0)>p)return;const y=tinggiDi(x,z);if(y<.55)return;if(y<3&&bakauDi(x,z))return;return{y:y-.03,s:s0+(s1-s0)*r(1),ry:r(2)*6.28,w:.75+.4*r(3)}};
  const R=30+18*k;const tompok=(x,z,b)=>hingar(x/11+b,z/11-b);
  T_({geo:W(paku[0].geo)},D(paku[0],0xcfe0b0),{R,jarak:1.9,maks:900,benih:10,syarat:(x,z,r)=>tompok(x,z,1)>-.1?hutan(x,z,.25,.75,r,.9,1.7):null});
  T_({geo:W(paku[2].geo)},D(paku[2],0xcfe0b0),{R:R*.8,jarak:1.6,maks:900,benih:20,syarat:(x,z,r)=>tompok(x,z,4)>-.05?hutan(x,z,.15,.6,r,.9,1.6):null});
  T_({geo:W(anth[0].geo)},D(anth[0],0xb8d0a0),{R,jarak:2.6,maks:520,benih:30,syarat:(x,z,r)=>tompok(x,z,9)>.02?hutan(x,z,.4,.8,r,1.1,2.3):null});
  T_({geo:W(cala[0].geo)},D(cala[0],0xb4cc9c),{R,jarak:2.4,maks:520,benih:40,syarat:(x,z,r)=>tompok(x,z,15)>.05?hutan(x,z,.4,.75,r,1.2,2.6):null});
  T_({geo:W(semak[1].geo)},D(semak[1],0x9fc070),{R:R*1.1,jarak:2.3,maks:700,benih:50,syarat:(x,z,r)=>{const f=topengDi(x,z,1);return hutan(x,z,.05,f<.7?.75:.3,r,1.2,2.6)}});
  const gp=palas(3);T_({geo:gp},this_daun(rupa,tex),{R:R*1.5,jarak:4.6,maks:520,benih:60,pantul:0,syarat:(x,z,r)=>hutan(x,z,.3,.55,r,.8,1.9)});
  const grA={geo:W(jarangkan(gabung([rumput[1].geo,rumput[3].geo]),q.helai))};
  T_(grA,D(rumput[0],0xa9c878),{R:15+9*k,jarak:q.jRumput,maks:Math.ceil(3.2*((15+9*k)/q.jRumput)**2),benih:70,syarat:(x,z,r)=>{const f=topengDi(x,z,1),j=topengDi(x,z,0),y=tinggiDi(x,z);if(y<.35||r(0)>.92||j>.45&&r(5)>.12)return;if(topengDi(x,z,2)>.72&&y<3.4)return;if(f>.55&&r(4)>.25)return;if(y<2&&bakauDi(x,z))return;return{y:y-.02,s:(.9+1.3*r(1)*r(1))*(1+Math.max(0,hingar(x/7,z/7))*1.6),ry:r(2)*6.28,w:.8+.4*r(3)}}});
  // batu
  const mB=new T.MeshStandardMaterial({map:batu[0].mat.map,normalMap:batu[0].mat.normalMap,roughness:.85,color:0xc4c8bc});
  const duduk=g=>{g.computeBoundingBox();const b=g.boundingBox;g.translate(-(b.min.x+b.max.x)/2,-(b.min.y*.7+b.max.y*.3),-(b.min.z+b.max.z)/2);const s=1/Math.max(b.max.x-b.min.x,b.max.z-b.min.z);g.scale(s,s,s);return g};
  batu.slice(0,4).forEach((b,i)=>T_({geo:duduk(b.geo)},mB,{R:i<2?120:70,jarak:i<2?11:6,maks:i<2?420:460,benih:100+i*10,bayang:1,pantul:1,syarat:(x,z,r)=>{const t=sungaiDi(x,z),tahan=t<26&&jeramDi(x,z),y=tinggiDi(x,z);let p=tahan?.62:y<-.5?.10:topengDi(x,z,3)>.4?.5:topengDi(x,z,1)>.3?.05:0;const tk=batuDi(x,z);if(tk&&y<2.5)p=.22;if(lumpurDi(x)&&y<1)p*=.15;if(topengDi(x,z,0)>.15&&y>.3)p*=.04;for(const id in LOKASI){const l=LOKASI[id];if(l.tebing&&Math.hypot(x-l.tebing[0],z-l.tebing[1])<26)p=0}if(r(0)>p)return;const s=(i<2?1.2+3.6*r(1)*r(1):.5+1.2*r(1))*(y<-6?1.5:1);return{y:y-.05*s,s,ry:r(2)*6.28,rx:(r(3)-.5)*.35,rz:(r(4)-.5)*.35,w:.7+.4*r(5)}}}));
  // kayu tumbang & akar — juga di dasar air
  const pusat=(g,p)=>{g.computeBoundingBox();const b=g.boundingBox;g.translate(-(b.min.x+b.max.x)/2,-b.min.y-(b.max.y-b.min.y)*p,-(b.min.z+b.max.z)/2);return g};
  const mL=o=>new T.MeshStandardMaterial({map:o.mat.map,normalMap:o.mat.normalMap,roughness:.9,color:0xb0a594});
  const dasar=(x,z,r,pa,pd)=>{const y=tinggiDi(x,z);const p=y<-.4?(jarakPantai(x,z)>-20?pa:0):topengDi(x,z,1)>.3?pd:0;if(r(0)>p)return;return{y,s:.8+.9*r(1),ry:r(2)*6.28,rx:(r(3)-.5)*.3,rz:(r(4)-.5)*.2,w:.7+.35*r(5)}};
  T_({geo:pusat(balak[0].geo,.15)},mL(balak[0]),{R:90,jarak:12,maks:180,benih:200,bayang:1,pantul:1,syarat:(x,z,r)=>dasar(x,z,r,.38,.14)});
  T_({geo:pusat(akar[0].geo,.1)},mL(akar[0]),{R:70,jarak:13,maks:110,benih:210,bayang:1,syarat:(x,z,r)=>dasar(x,z,r,.42,.10)});
  T_({geo:pusat(tunggul[0].geo,.1)},mL(tunggul[0]),{R:80,jarak:15,maks:110,benih:220,bayang:1,pantul:1,syarat:(x,z,r)=>dasar(x,z,r,.30,.09)});
  // rumpai air: reben beralun
  const rb=new Bina();{const r=rawak(8);for(let i=0;i<16;i++){const a=r()*6.283,q=r()*.35,h=.7+.9*r(),b=rb.p.length/3;for(let j=0;j<=5;j++){const f=j/5,w=.028*(1-f*.75),x=Math.cos(a)*(q+.22*f*f),z=Math.sin(a)*(q+.22*f*f);rb.p.push(x-Math.sin(a)*w,h*f,z+Math.cos(a)*w,x+Math.sin(a)*w,h*f,z-Math.cos(a)*w);rb.n.push(0,1,0,0,1,0);rb.u.push(0,f,1,f);const c=.35+.75*f;rb.c.push(c,c,c,c,c,c)}for(let j=0;j<5;j++){const k=b+j*2;rb.i.push(k,k+1,k+2,k+1,k+3,k+2)}}}
  const mR=new T.MeshStandardMaterial({color:0x4d7a2a,side:2,roughness:.5,vertexColors:true});mR.onBeforeCompile=s=>{s.uniforms.uT=U.uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float fz=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;transformed.x+=sin(uT*.9+fz+position.y*1.7)*.16*position.y*position.y;transformed.z+=cos(uT*.7+fz*1.3+position.y*1.4)*.12*position.y*position.y;')};
  T_({geo:rb.geo()},mR,{R:26+12*k,jarak:.95,maks:k>.6?2200:1000,benih:230,syarat:(x,z,r)=>{const y=tinggiDi(x,z);if(y>-.55||y<-9)return;if(jarakPantai(x,z)<0&&x<0&&!BOR&&!RW?.dalam)return;const t=hingar(x/9+3,z/9)+.45*hingar(x/3.5,z/3.5);if(t<.12||r(0)>.85)return;const s=Math.min(-y*.75,.7+1.6*r(1));return{y:y-.02,s,ry:r(2)*6.28,w:.65+.6*r(3)}}});
  // teratai Tasik Chini
  const tr=new Bina();{const r=rawak(5);for(let i=0;i<7;i++){const cx=(r()-.5)*2.4,cz=(r()-.5)*2.4,R=.2+.26*r(),a0=r()*6.283,b=tr.p.length/3;tr.p.push(cx,.03,cz);tr.n.push(0,1,0);tr.u.push(0,0);tr.c.push(.8,.9,.6);for(let k=0;k<=18;k++){const a=a0+.16+k/18*5.96,w=R*(1+.05*Math.sin(k*1.7));tr.p.push(cx+Math.cos(a)*w,.03+.025*(k%3==0),cz+Math.sin(a)*w);tr.n.push(0,1,0);tr.u.push(0,0);tr.c.push(.42,.62,.24);if(k)tr.i.push(b,b+k+1,b+k)}}
    for(let q=0;q<2;q++){const cx=(r()-.5)*1.6,cz=(r()-.5)*1.6;for(let l=0;l<3;l++)for(let k=0;k<8;k++){const a=k/8*6.283+l*.4,b=tr.p.length/3,e=.35+.38*l,w=.16;const X=Math.cos(a),Z=Math.sin(a);tr.p.push(cx,.12,cz,cx+X*w*.6*Math.cos(e)-Z*.035,.12+w*.6*Math.sin(e),cz+Z*w*.6*Math.cos(e)+X*.035,cx+X*w*Math.cos(e),.12+w*1.1*Math.sin(e),cz+Z*w*Math.cos(e),cx+X*w*.6*Math.cos(e)+Z*.035,.12+w*.6*Math.sin(e),cz+Z*w*.6*Math.cos(e)-X*.035);for(let v=0;v<4;v++){tr.n.push(X*.4,.9,Z*.4);tr.u.push(0,0);tr.c.push(2.1,v==2?.75:1.3,1.55)}tr.i.push(b,b+1,b+2,b,b+2,b+3)}}}
  T_({geo:tr.geo()},new T.MeshStandardMaterial({color:0x7d9a55,side:2,roughness:.35,vertexColors:true}),{R:130,jarak:2.7,maks:1600,benih:240,pantul:1,syarat:(x,z,r)=>{if(!TERATAI||Math.hypot(x-TERATAI[0],z-TERATAI[1])>TERATAI[2])return;const y=tinggiDi(x,z);if(y>-.35||y<-2.9)return;const l=LOKASI.chini.tebing;if(Math.hypot(x-l[0],z-l[1])<24)return;const t=hingar(x/26+3,z/26);if(t<.02||r(0)>.75)return;return{y:0,s:.8+.5*r(1),ry:r(2)*6.28,w:.8+.35*r(3)}}});
  // ranting kayu api (boleh dikutip)
  const kr=new Bina(),rk=rawak(4);for(let i=0;i<5;i++){const a=rk()*3.14,l=.35+.25*rk(),x=(rk()-.5)*.25,z=(rk()-.5)*.25;kr.tiub([[x-Math.cos(a)*l,.03+i*.012,z-Math.sin(a)*l,.012],[x,.05+i*.014,z,.02],[x+Math.cos(a)*l,.03+i*.012,z+Math.sin(a)*l,.01]],5)}
  const mK=new T.MeshStandardMaterial({map:tex.kulit,color:0xb79a78,roughness:.95,vertexColors:true});
  const kayu=T_({geo:kr.geo()},mK,{R:46,jarak:8,maks:200,benih:250,simpan:1,bayang:1,syarat:(x,z,r)=>{const y=tinggiDi(x,z),f=topengDi(x,z,1);if(y<.5||topengDi(x,z,0)>.35||f<.12&&!(topengDi(x,z,0)>.02&&r(4)<.25)||r(0)>.55)return;return{y:y+.0,s:.9+.5*r(1),ry:r(2)*6.28}}});
  return{senarai:L,kayu,batuMat:mB,Bina}}
let _md;function this_daun(rupa,tex){return _md||(_md=hidupkan(new T.MeshStandardMaterial({map:tex.daun,alphaTest:.42,alphaToCoverage:rupa.q.msaa>0,side:2,roughness:.58,vertexColors:true,color:0xdfeccf}),{goyang:1.6,lut:.9}))}
export {Bina};
