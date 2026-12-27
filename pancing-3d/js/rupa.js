// rupa.js — saluran paparan: langit volumetrik, jerebu atmosfera, air (pantulan, biasan, kaustik), bawah air, bloom, warna.
import * as T from 'three';
import {airDi,lautDi,H,SAIZ,klem,campur} from './dunia.js';

export const U={ // uniform bersama
  uDekat:{value:.55},  uT:{value:0},uSuria:{value:new T.Vector3(.4,.7,.3)},uWSuria:{value:new T.Color(1,1,1)},uZenit:{value:new T.Color()},uUfuk:{value:new T.Color()},uAmb:{value:new T.Color()},
  uAwan:{value:.36},uGelap:{value:0},uMalam:{value:0},uKabus:{value:.00013},uKabusB:{value:0},uHujan:{value:0},uKilat:{value:0},uAngin:{value:new T.Vector2(1,.3)},
  uKam:{value:new T.Vector3()},uSelam:{value:0},uAirW:{value:new T.Color()},uAirN:{value:10},uOmbak:{value:.1},uHing:{value:null},uAirP:{value:null},uRiak:{value:Array.from({length:14},()=>new T.Vector4(0,0,-1,0))},uSuluh:{value:new T.Vector4(0,0,0,0)},uSuluhD:{value:new T.Vector3(0,0,-1)},uH:{value:H}};

// --- gelombang: formula sama di CPU (apungan bot) dan GPU ---
const GEL=[[1,.25,23,.42],[.7,-.7,13.5,.26],[-.25,1,7.6,.15],[.95,.6,4.3,.08]].map(([x,z,L,a])=>{const l=Math.hypot(x,z);return{x:x/l,z:z/l,k:6.2832/L,a,w:Math.sqrt(9.81*6.2832/L)}});
export function ombakDi(x,z,t=U.uT.value,o=U.uOmbak.value){let y=0;for(const g of GEL)y+=g.a*Math.sin(g.k*(g.x*x+g.z*z)-g.w*t);return y*o}
const GELG=GEL.map((g,i)=>`gel(vec2(${g.x.toFixed(4)},${g.z.toFixed(4)}),${g.k.toFixed(4)},${g.a.toFixed(4)},${g.w.toFixed(4)},w,h,n);`).join('');

export const GLSL_LANGIT=/*glsl*/`
uniform float uT,uAwan,uGelap,uMalam,uKabus,uKabusB,uKilat;uniform vec3 uSuria,uWSuria,uZenit,uUfuk,uAmb;uniform sampler2D uHing;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec4 hg(vec2 p){return textureLod(uHing,p,0.);}
float awanD(vec3 p){vec2 q=p.xz*.00011+vec2(uT*.0006,uT*.00022);float a=hg(q).r*.62+hg(q*2.7+.3).g*.26+hg(q*7.1-uT*.0004).b*.13+hg(q*19.).r*.055;
  float y=(p.y-1500.)/1100.;float bent=smoothstep(0.,.12,y)*smoothstep(1.,.25,y);return clamp((a*bent-(1.-uAwan)*.62)*4.2,0.,1.);}
vec3 langitAsas(vec3 d){float y=max(d.y,0.);float s=max(dot(d,uSuria),0.);vec3 c=mix(uUfuk,uZenit,1.-pow(1.-y,3.2));c=mix(c,uUfuk*1.06,exp(-y*9.)*.75);
  vec3 g=uWSuria*(pow(s,6.)*.10+pow(s,48.)*.22);c+=g*(1.-uGelap*.85);return c;}
vec3 langit(vec3 d,int lk,float dit){
  vec3 c=langitAsas(d);float s=max(dot(d,uSuria),0.);
  if(uMalam>.02){vec3 q=floor(d*190.);float r=h21(q.xy+q.z*17.);float b=step(.9965,r)*max(d.y,0.)*uMalam*(1.-uGelap);c+=b*vec3(.8,.9,1.)*(.35+.65*h21(q.yz+floor(uT*3.)*.01))*.55;}
  float cak=smoothstep(.99972,.99985,s);c+=uWSuria*cak*(uMalam>.5?1.6:38.)*(1.-uGelap);
  if(d.y>.015&&uAwan>.02){float t0=1500./d.y,t1=2600./d.y;if(t0<60000.){float st=(t1-t0)/float(lk),t=t0+st*dit,T1=1.;vec3 L=vec3(0.);
    for(int i=0;i<lk;i++){vec3 p=d*t;float de=awanD(p);if(de>.01){float ls=awanD(p+uSuria*170.)+awanD(p+uSuria*420.)*.8;float bt=exp(-ls*1.7);float yk=clamp((p.y-1500.)/1100.,0.,1.);
        vec3 col=uWSuria*(bt*(.30+.75*pow(s,7.))+.05)*(1.-uGelap*.8)+uAmb*(.55+.75*yk)*(1.-uGelap*.55)+uKilat*vec3(.8,.85,1.)*1.6;
        float a=1.-exp(-de*st*.0042);L+=T1*a*col;T1*=1.-a;if(T1<.03)break;}t+=st;}
    float ja=exp(-t0*.000055);c=mix(c,L+c*T1,ja);}}
  return c+uKilat*vec3(.35,.4,.5)*.35;}
vec3 jerebuW(vec3 d){vec3 c=langitAsas(normalize(vec3(d.x,max(d.y,.0)*.35+.03,d.z)));return mix(c,uAmb*1.05+uWSuria*.05,uGelap*.45);}
float jerebuA(vec3 o,vec3 d,float t){float k=.0021;float a=uKabus*exp(-max(o.y,0.)*k)*(abs(d.y)<1e-4?t:(1.-exp(-d.y*t*k))/(d.y*k));
  float k2=.085;float b=uKabusB*exp(-max(o.y,0.)*k2)*(abs(d.y)<1e-4?t:(1.-exp(-clamp(d.y*t*k2,-30.,30.)))/(d.y*k2));return 1.-exp(-max(a+b,0.));}
`;
const GLSL_KAUS=/*glsl*/`float kaus(vec2 p){float t=uT*.05;vec4 a=hg(p*.050+vec2(t*.31,-t*.22)),b=hg(p*.057-vec2(t*.27,-t*.33)+.37);float v=1.-abs(a.a-b.a)*3.6;float w=1.-abs(a.b-b.g)*3.2;return pow(clamp(v,0.,1.),6.)*1.5+pow(clamp(w,0.,1.),8.)*.7;}`;
const SKRIN=`varying vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;

function teksturHingar(){ // 4 saluran hingar berjubin (fbm nilai)
  const n=256,d=new Uint8Array(n*n*4);let s=77;const r=()=>(s=Math.imul(s^s>>>15,2246822507)+0x9E3779B9|0,((s^s>>>13)>>>0)/4294967296);
  for(let c=0;c<4;c++){const f=new Float32Array(n*n);let amp=1,tot=0;for(let sel=c==3?16:8;sel<=128;sel*=2){const g=new Float32Array(sel*sel).map(r),u=n/sel;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/u,Y=y/u,i=X|0,j=Y|0;let a=X-i,b=Y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const i1=(i+1)%sel,j1=(j+1)%sel;f[y*n+x]+=amp*((g[j*sel+i]*(1-a)+g[j*sel+i1]*a)*(1-b)+(g[j1*sel+i]*(1-a)+g[j1*sel+i1]*a)*b)}tot+=amp;amp*=.52;if(c==3&&sel==32)break}
    let mn=9,mx=-9;for(const v of f){mn=Math.min(mn,v);mx=Math.max(mx,v)}for(let i=0;i<n*n;i++)d[i*4+c]=255*(f[i]-mn)/(mx-mn)}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
function normalAir(){ // riak air berjubin daripada jumlah gelombang berarah
  const n=256,f=new Float32Array(n*n);let s=5;const r=()=>(s=Math.imul(s^s>>>15,2246822507)+0x9E3779B9|0,((s^s>>>13)>>>0)/4294967296);
  for(let i=0;i<46;i++){const m=2+r()*r()*26,a=r()*6.283,kx=Math.round(Math.cos(a)*m),kz=Math.round(Math.sin(a)*m),k=Math.hypot(kx,kz)||1,p=r()*6.283,am=1/Math.pow(k,1.25);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=Math.sin(6.28318*(kx*x+kz*y)/n+p);f[y*n+x]+=am*(1-Math.abs(v))*1.4+am*v*.5}}
  const d=new Uint8Array(n*n*4),g=(x,y)=>f[((y+n)%n)*n+(x+n)%n];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(g(x-1,y)-g(x+1,y))*2.4,b=(g(x,y-1)-g(x,y+1))*2.4,l=Math.hypot(a,b,1),i=(y*n+x)*4;d[i]=127.5+127.5*a/l;d[i+1]=127.5+127.5*b/l;d[i+2]=127.5+127.5/l;d[i+3]=128+f[y*n+x]*40}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
function petaAir(){const n=128,d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)/n*SAIZ-H,z=(j+.5)/n*SAIZ-H,a=airDi(x,z),k=(j*n+i)*4;for(let c=0;c<3;c++)d[k+c]=Math.min(255,a.warna[c]*2000);d[k+3]=a.nampak*8}
  const t=new T.DataTexture(d,n,n);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t}

export const MUTU={ // mutu grafik. semu: pantulan air diambil daripada gambar yang sudah dilukis, tiada adegan dilukis dua kali
  telefon:{nama:'Telefon',skala:1,msaa:0,bayang:1024,pantul:0,awan:3,ao:0,cahaya:0,jauh:430,dekat:24,semak:.15,tekstur:512,jBayang:30,petak:16,helai:0.3,jRumput:1.1,sB:1,sP:1,sE:150,ringan:1,semu:1},
  rendah:{nama:'Rendah',skala:.62,msaa:0,bayang:1024,pantul:.25,awan:4,ao:0,cahaya:0,jauh:560,dekat:30,semak:.3,tekstur:512,jBayang:36,petak:16,helai:0.34,jRumput:0.95,sB:2,sP:3,sE:40,ringan:1},
  sederhana:{nama:'Sederhana',skala:.8,msaa:2,bayang:1536,pantul:.35,awan:7,ao:0,cahaya:6,jauh:1000,dekat:48,semak:.7,tekstur:512,jBayang:52,petak:16,helai:0.5,jRumput:0.75,sB:2,sP:2,sE:24},
  tinggi:{nama:'Tinggi',skala:1,msaa:4,bayang:2048,pantul:.5,awan:10,ao:8,cahaya:10,jauh:1400,dekat:72,semak:1,tekstur:1024,jBayang:62,petak:32,helai:0.75,jRumput:0.66,sB:1,sP:1,sE:12},
  ultra:{nama:'Ultra',skala:1,msaa:4,bayang:4096,pantul:.7,awan:16,ao:14,cahaya:16,jauh:1900,dekat:100,semak:1.35,tekstur:1024,jBayang:75,petak:32,helai:1,jRumput:0.6,sB:1,sP:1,sE:8}};

// kon pandangan mendatar: untuk tidak melukis benda di belakang kamera
export const PANDANG={x:0,z:0,fx:0,fz:1,s:1,c:0,semua:true,kemas(k){const e=k.matrixWorld.elements,dx=-e[8],dy=-e[9],dz=-e[10],l=Math.hypot(dx,dz);this.x=k.position.x;this.z=k.position.z;const tv=Math.tan(k.fov*Math.PI/360),bw=l-tv*Math.abs(dy);this.semua=l<.2||bw<.15;if(this.semua)return;this.fx=dx/l;this.fz=dz/l;const h=Math.atan(tv*k.aspect/bw);this.semua=h>1.35;this.s=Math.sin(h);this.c=Math.cos(h)},
  // r: jejari benda + jidar
  luar(x,z,r){if(this.semua)return false;const a=x-this.x,b=z-this.z;return Math.abs(a*this.fz-b*this.fx)*this.c-(a*this.fx+b*this.fz)*this.s>r}};
export class Rupa{
  constructor(kanvas,mutu,t={}){
    const q0=this.q={...MUTU[mutu]};this.mutu=mutu;const N=(x,a,b,d)=>Number.isFinite(x)?klem(x,a,b):d,tb=[0,1,2].includes(t.tumbuh)?t.tumbuh:1,jp=[0,1,2].includes(t.jauh)?t.jauh:1;this.asas={mutu,tumbuh:tb,jauh:jp};/* pilihan yang hanya berkuat kuasa semasa memuat */
    q0.semak=q0.semak*[.35,1,1.7][tb];q0.jRumput*=[1.35,1,.84][tb];q0.jauh=q0.jauh*[.7,1,1.4][jp]|0;q0.dekat*=[.85,1,1.25][jp];this.N=N;this.res=N(t.res,.5,2,1);const r=this.r=new T.WebGLRenderer({canvas:kanvas,antialias:false,powerPreference:this.q.semu?'default':'high-performance'});
    r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.autoClear=false;r.info.autoReset=false;
    this.ad=new T.Scene();this.ad2=new T.Scene();this.ad.matrixWorldAutoUpdate=this.ad2.matrixWorldAutoUpdate=false;/* dikemas sekali sahaja setiap bingkai dalam lukis() */ // ad: legap. ad2: air, zarah, tali
    this.kam=new T.PerspectiveCamera(62,1,.12,9000);this.kamP=new T.PerspectiveCamera();this.kamP.layers.set(0);this.kam.layers.enable(1);// lapis 1 = tidak dipantulkan
    U.uHing.value=teksturHingar();U.uAirP.value=petaAir();
    const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.sg=sg;this.qs=new T.Scene();this.qm=new T.Mesh(sg);this.qm.frustumCulled=false;this.qs.add(this.qm);this.qk=new T.Camera();
    this.suria=new T.DirectionalLight(0xffffff,3);this.suria.castShadow=true;const c=this.suria.shadow;c.mapSize.set(this.q.bayang,this.q.bayang);const e=this.q.jBayang;Object.assign(c.camera,{left:-e,right:e,top:e,bottom:-e,near:10,far:420});c.bias=-.0004;c.normalBias=.06;c.radius=2.2;
    this.hemi=new T.HemisphereLight(0xffffff,0x445522,.5);this.ad.add(this.suria,this.suria.target,this.hemi);
    // persekitaran (IBL)
    this.pm=new T.PMREMGenerator(r);this.sEnv=new T.Scene();this.mEnv=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:GLSL_LANGIT+`varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=langit(vec3(d.x,abs(d.y),d.z),${this.q.ringan?3:6},.5);c=min(c,vec3(6.));if(d.y<0.)c=mix(c,uAmb*vec3(.30,.34,.20),smoothstep(0.,-.12,d.y));gl_FragColor=vec4(c,1.);}`});
    this.sEnv.add(new T.Mesh(new T.SphereGeometry(10,24,16),this.mEnv));this.tEnv=-99;
    this.bahan();this.air();this.saiz()}
  bahan(){const q=this.q,sm=(fs,u,x={})=>new T.ShaderMaterial({vertexShader:SKRIN,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,...x});
    this.mJer=sm(/*glsl*/`precision highp float;precision highp sampler2D;varying vec2 vU;uniform sampler2D tW,tD;uniform mat4 uVPi;uniform vec3 uMata;uniform float uSelam,uAirN,uPantul;uniform vec3 uAirW;uniform vec4 uSuluh;uniform vec3 uSuluhD;uniform vec2 uPx;
${GLSL_LANGIT}${GLSL_KAUS}
vec3 dunia(vec2 u,float z){vec4 p=uVPi*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 w=texture2D(tW,vU);float z=texture2D(tD,vU).r;vec3 p=dunia(vU,z);vec3 v=p-uMata;float t=length(v);vec3 d=v/t;vec3 c=w.rgb;float dit=h21(gl_FragCoord.xy+fract(uT)*61.);
#if AO>0
 if(z<1.&&t<140.&&uPantul<.5){vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(dot(n,d)>0.)n=-n;float o=0.;float R=mix(.5,1.6,smoothstep(2.,40.,t));float sr=R/t*.75;float a=dit*6.283;
  for(int i=0;i<AO;i++){float f=(float(i)+.5)/float(AO);a+=2.39996;vec2 u=vU+vec2(cos(a),sin(a)*uPx.y/uPx.x)*sr*sqrt(f);float zz=textureLod(tD,u,0.).r;vec3 q=dunia(u,zz)-p;float l=dot(q,q);o+=max(0.,dot(q,n)/sqrt(l+1e-4)-.12)*smoothstep(R*R*2.5,0.,l);}
  c*=mix(1.,clamp(1.-o*2.3/float(AO),.22,1.),smoothstep(140.,60.,t));}
#endif
 if(uSelam>.5){ // bawah air
  vec3 ex=(vec3(1.35,.95,1.)-uAirW*3.)*1.95/uAirN;float naik=uSuria.y;float lam=exp(-max(-uMata.y,0.)*1.6/uAirN);
  vec3 cah=(uWSuria*max(naik,0.06)*.62+uAmb*1.1);
  if(z<1.){float kd=exp(-max(-p.y,0.)*.05);vec2 kp=p.xz-uSuria.xz/max(uSuria.y,.3)*p.y;c*=1.+kaus(kp)*1.15*kd*(1.-uGelap)*(1.-uMalam)*step(p.y,0.);c*=exp(-ex*max(-p.y,0.)*.42);}else t=200.;
  vec3 T1=exp(-ex*t);float arah=.62+.38*d.y;vec3 sc=uAirW*3.4*cah*lam*mix(.30,1.5,smoothstep(-.7,.95,d.y));sc+=uAirW*uWSuria*pow(max(dot(d,uSuria),0.),5.)*2.*lam;
  c=c*T1+sc*(1.-T1);
#if CAHAYA>0
  {float L=min(t,uAirN*1.9),s=0.;for(int i=0;i<CAHAYA;i++){float f=(float(i)+dit)/float(CAHAYA)*L;vec3 q=uMata+d*f;if(q.y>0.)break;s+=kaus((q.xz-uSuria.xz/max(uSuria.y,.3)*q.y)*.55)*exp(-f*2./uAirN)*exp(q.y*.09);}c+=uAirW*uWSuria*s/float(CAHAYA)*3.2*(1.-uGelap)*(1.-uMalam);}
#endif
 }else{
  if(z>=1.){c=langit(d,uPantul>.5?4:AWAN,dit);t=30000.;if(d.y<0.)c=jerebuW(d);else c=mix(c,jerebuW(d),clamp(uKabusB*22.*exp(-max(uMata.y,0.)*.05),0.,.96)*exp(-d.y*3.));}
  else{float a=jerebuA(uMata,d,t);c=mix(c,jerebuW(d),a);}
 }
 if(uSuluh.w>.0&&uPantul<.5){float b=pow(max(dot(d,uSuluhD),0.),60.);c+=vec3(1.,.93,.8)*b*.035*uSuluh.w*(uSelam>.5?2.5:1.+uKabusB*300.);}
 if(!(dot(c,vec3(1.))<4000.))c=vec3(0.);gl_FragColor=vec4(c,1.);
#ifdef TULISZ
 gl_FragDepth=z;
#endif
}`,{...U,tW:{value:null},tD:{value:null},uVPi:{value:new T.Matrix4()},uMata:{value:new T.Vector3()},uPantul:{value:0},uPx:{value:new T.Vector2()}},{depthTest:true,depthWrite:true,depthFunc:T.AlwaysDepth,defines:{AO:q.ao,CAHAYA:q.cahaya,AWAN:q.awan,TULISZ:1}});
    this.mTur=sm(`varying vec2 vU;uniform sampler2D tW;uniform vec2 uPx;uniform float uAmb1;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=min(texture2D(tW,vU+o*uPx).rgb,vec3(24.));}c*=.25;if(uAmb1>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uAmb1,uAmb1*2.6,l);}gl_FragColor=vec4(c,1.);}`,{tW:{value:null},uPx:{value:new T.Vector2()},uAmb1:{value:0}});
    this.mNaik=sm(`varying vec2 vU;uniform sampler2D tW;uniform vec2 uPx;void main(){vec3 c=texture2D(tW,vU).rgb*2.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(tW,vU+o*uPx).rgb;}gl_FragColor=vec4(c/6.,1.);}`,{tW:{value:null},uPx:{value:new T.Vector2()}},{blending:T.AdditiveBlending,transparent:true});
    this.mAkhir=sm(/*glsl*/`varying vec2 vU;uniform sampler2D tW,tB,uHing;uniform float uDed,uT,uSelam,uMalam,uLuka,uHujan,uSonar,uSeram,uWarna,uCerah,uDarah;uniform vec2 uPx;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(B*(a/b),0.,1.);}
void main(){vec2 u=vU;if(uSelam>.5)u+=(texture2D(uHing,vU*.7+uT*.02).ra-.5)*.006;
 if(uHujan>.3&&uSelam<.5){vec2 g=vU*vec2(uPx.x/uPx.y,1.)*7.;vec4 n=texture2D(uHing,floor(g+vec2(0.,uT*.0))*.137);vec2 f=fract(g)-.5-(n.xy-.5)*.6;float l=length(f*vec2(1.,.8));float hd=fract(n.b+uT*.13);u-=f*smoothstep(.09*n.a,.0,l)*step(.72,n.r)*(1.-hd)*uHujan*.9;}
 vec3 c=texture2D(tW,u).rgb;
 #ifdef TAJAM
 vec3 s=texture2D(tW,u+vec2(1.,0.)/uPx).rgb+texture2D(tW,u-vec2(1.,0.)/uPx).rgb+texture2D(tW,u+vec2(0.,1.)/uPx).rgb+texture2D(tW,u-vec2(0.,1.)/uPx).rgb;c=max(c+(c-s*.25)*.28,c*.5);
 #endif
 c+=texture2D(tB,u).rgb*.085;c*=uDed*uCerah;c=aces(c*1.18);
 float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,(1.10-uMalam*.35)*uWarna),0.);c=mix(c,c*vec3(.86,.97,1.16),uMalam*.6);
 vec2 q=vU-.5;c*=1.-dot(q,q)*(.55+uSeram*1.35);c=mix(c,vec3(l)*vec3(.80,.95,1.02),uSeram*.45);c=mix(c,c*vec3(1.22,.70,.66)+vec3(.05,0.,0.)*dot(q,q),uDarah);c=mix(c,vec3(.45,.02,.01)*l,uLuka*dot(q,q)*2.);
 c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{...U,tW:{value:null},tB:{value:null},uDed:{value:.8},uLuka:{value:0},uSeram:{value:0},uWarna:{value:1},uDarah:{value:0},uCerah:{value:1},uPx:{value:new T.Vector2()}},{defines:q.ao?{TAJAM:1}:{}})}
  air(){ // permukaan air: jejaring kutub berpusat kamera
    const S=this.q.ringan?112:160,R=this.q.ringan?60:130,p=[0,0,0],ix=[];for(let i=0;i<R;i++){const r=.6*Math.pow(9500/.6,i/(R-1));for(let k=0;k<S;k++){const a=k/S*6.28318+(i&1)*3.14159/S;p.push(Math.cos(a)*r,0,Math.sin(a)*r)}}
    for(let k=0;k<S;k++)ix.push(0,1+(k+1)%S,1+k);for(let i=0;i<R-1;i++)for(let k=0;k<S;k++){const a=1+i*S+k,b=1+i*S+(k+1)%S,c=a+S,d=b+S;ix.push(a,b,c,b,d,c)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
    this.mAir=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{...U,tW:{value:null},tD:{value:null},tP:{value:null},uVPi:{value:new T.Matrix4()},uPm:{value:new T.Matrix4()},uPx:{value:new T.Vector2()},tN:{value:normalAir()},uAdaP:{value:1},uVP:{value:new T.Matrix4()}},defines:this.q.semu?{SEMU:1}:{},
      vertexShader:/*glsl*/`uniform float uT,uOmbak,uH;uniform vec3 uKam;varying vec3 vW;varying vec2 vS;
void gel(vec2 d,float k,float a,float w,vec2 p,inout float h,inout vec2 s){float f=k*dot(d,p)-w*uT;h+=a*sin(f);s+=d*k*a*cos(f);}
void main(){vec2 w=position.xz+uKam.xz;float h=0.;vec2 n=vec2(0.);${GELG}float r=length(position.xz);float f=uOmbak*smoothstep(900.,60.,r);vW=vec3(w.x,h*f,w.y);vS=n*f;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
      fragmentShader:/*glsl*/`precision highp float;precision highp sampler2D;varying vec3 vW;varying vec2 vS;uniform sampler2D tW,tD,tP,tN,uAirP;uniform mat4 uVPi,uPm,uVP;uniform vec2 uPx,uAngin;uniform vec3 uKam;uniform float uSelam,uAdaP,uOmbak,uHujan,uAirN,uH;uniform vec3 uAirW;uniform vec4 uRiak[14];uniform vec4 uSuluh;uniform vec3 uSuluhD;
${GLSL_LANGIT}${GLSL_KAUS}
vec3 dunia(vec2 u,float z){vec4 p=uVPi*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}
void main(){vec3 V=uKam-vW;float t=length(V);V/=t;vec2 u=gl_FragCoord.xy/uPx;
 float ag=length(uAngin);vec2 ad=uAngin/max(ag,.01);float kasar=clamp(.22+ag*.085+uHujan*.25,0.,1.15);
 vec2 n=vec2(0.);vec2 w=vW.xz;n+=(texture2D(tN,w*.021+ad*uT*.011).rg*2.-1.)*.55;n+=(texture2D(tN,w.yx*.057-ad.yx*uT*.023).rg*2.-1.)*.5;n+=(texture2D(tN,w*.17+vec2(uT*.041,-uT*.03)).rg*2.-1.)*.42;n+=(texture2D(tN,w*.61-ad*uT*.09).rg*2.-1.)*.28*smoothstep(40.,4.,t);
 n*=kasar*.30;float jauh=smoothstep(30.,900.,t);n*=mix(1.,.38,jauh);
 for(int i=0;i<14;i++){vec4 r=uRiak[i];if(r.z<0.)continue;vec2 q=w-r.xy;float l=length(q)+1e-3;float R=r.z*1.35;float e=exp(-pow((l-R)*2.1/(1.+r.z*.5),2.))*exp(-r.z*.85)*r.w/(1.+l*.25);n+=q/l*cos((l-R)*9.)*e*.75;}
 if(uHujan>.02&&t<45.){for(int k=0;k<2;k++){vec2 g=w*(3.1+float(k)*1.7)+float(k)*7.3;vec2 id=floor(g);float rr=h21(id);float ph=fract(uT*1.3+rr*7.);vec2 f=fract(g)-.5-(vec2(h21(id+3.),h21(id+9.))-.5)*.5;float l=length(f);float e=sin((l-ph*.45)*38.)*exp(-pow((l-ph*.45)*11.,2.))*(1.-ph)*step(rr,uHujan);n+=f/(l+.01)*e*.42*smoothstep(45.,12.,t);}}
 vec3 N=normalize(vec3(-vS.x+n.x,1.,-vS.y+n.y));
 vec4 ap=texture2D(uAirP,(vW.xz+uH)/(2.*uH));vec3 aw=ap.rgb*.1275;float an=ap.a*31.875;
 vec3 cah=uWSuria*max(uSuria.y,.05)*.62+uAmb*1.1;float alfa=1.;vec3 c;
 if(uSelam<.5){
  if(dot(N,V)<.02)N=normalize(N+V*(.03-dot(N,V)));
  float cs=max(dot(N,V),0.);float F=.02+.98*pow(1.-cs,5.);F*=mix(1.,.72,jauh);
  // biasan
  float z0=texture2D(tD,u).r;vec3 b0=dunia(u,z0);float th0=z0<1.?length(b0-vW):400.;vec2 ur=u+N.xz*clamp(th0*.10,0.,.55)*vec2(.13,.17)/(1.+t*.05);float zr=texture2D(tD,ur).r;vec3 b=dunia(ur,zr);
  if(zr<1.&&(b.y>vW.y+.02||length(b-uKam)<t)){ur=u;zr=z0;b=b0;}
  float th=zr<1.?length(b-vW):400.;float dv=zr<1.?max(vW.y-b.y,0.):40.;vec3 bw=texture2D(tW,ur).rgb;
  vec3 ex=(vec3(1.35,.95,1.)-aw*3.)*3.1/an;
  if(zr<1.){vec2 kp=b.xz-uSuria.xz/max(uSuria.y,.3)*b.y;bw*=1.+kaus(kp)*.9*exp(-dv*.16)*smoothstep(0.,.35,dv)*(1.-uGelap)*(1.-uMalam)*smoothstep(70.,20.,t);}
  vec3 T1=exp(-ex*(th*.8+dv*.4));vec3 dlm=aw*1.05*cah;c=bw*T1+dlm*(1.-T1);
  c+=aw*uWSuria*max(0.,vS.x*uSuria.x+vS.y*uSuria.z+.12)*uOmbak*1.2;
  // pantulan
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.01;R=normalize(R);vec3 rf;
#ifdef SEMU
  rf=jerebuW(R);{vec3 Rs=normalize(vec3(R.x,max(R.y,.02),R.z));float s=mix(3.,14.,smoothstep(4.,80.,t));for(int i=0;i<6;i++){vec3 P=vW+Rs*s;vec4 q=uVP*vec4(P,1.);if(q.w<=0.)break;vec2 pu=q.xy/q.w*.5+.5;if(pu.x<0.||pu.x>1.||pu.y>1.||pu.y<0.)break;float zz=texture2D(tD,pu).r;if(zz<1.){vec3 wp=dunia(pu,zz);float dw=length(wp-uKam);if(wp.y>.03&&dw<length(P-uKam)+s*.35&&dw>t*.92){vec3 cc=texture2D(tW,pu).rgb;cc=mix(cc,jerebuW(Rs),jerebuA(uKam,-V,dw));rf=mix(rf,cc,smoothstep(1.,.9,pu.y)*smoothstep(0.,.05,pu.x)*smoothstep(1.,.95,pu.x));break;}}s*=2.3;}}
#else
  if(uAdaP>.5){vec4 q=uPm*vec4(vW.x,0.,vW.z,1.);vec2 pu=q.xy/q.w*.5+.5;pu+=vec2(N.x,N.z*.5-abs(N.z)*.55)*(.09+.16*smoothstep(2.,60.,t));rf=texture2D(tP,clamp(pu,.002,.998)).rgb;}else rf=langitAsas(R);
#endif
  c=mix(c,rf,F);
  float sp=max(dot(R,uSuria),0.);float tj=mix(900.,130.,clamp(kasar*.6+jauh,0.,1.));c+=uWSuria*pow(sp,tj)*(tj*.012)*(1.-uGelap)*(uMalam>.5?.35:1.);
  if(uSuluh.w>0.){vec3 sl=uSuluh.xyz-vW;float sd=length(sl);float bs=smoothstep(.86,.97,dot(-sl/sd,uSuluhD));c+=bs*uSuluh.w*vec3(1.,.93,.8)*(mix(vec3(dot(aw,vec3(.4))),aw,.3)*9./(1.+sd*sd*.04)+pow(max(dot(R,sl/sd),0.),220.)*3.);}
  // buih tepian & ombak pecah
  float bh=hg(w*.21+uT*.02).r*.6+hg(w*.83-uT*.03).g*.5;float tepi=smoothstep(.34*(uOmbak*1.6+.35),0.,dv+ (bh-.55)*.35*uOmbak);float pecah=smoothstep(1.15,1.7,length(vS)*2.2+bh*.9)*smoothstep(.35,.9,uOmbak);
  float gelm=uOmbak>.3?smoothstep(.62,.9,sin(dv*3.2-uT*1.1+bh*2.)*.5+.5)*smoothstep(1.7,.15,dv)*bh*uOmbak:0.;
  c=mix(c,(uWSuria*max(uSuria.y,.1)*.55+uAmb*1.1)*.85,clamp(tepi*(.18+uOmbak*.55)*smoothstep(.35,.75,bh)+pecah*.55+gelm*.85,0.,.92));
  c*=1.;vec3 d=-V;c=mix(c,jerebuW(d),jerebuA(uKam,d,t));
 }else{ // dilihat dari bawah: tingkap Snell
  vec3 Nb=-N;vec3 d=-V;float cs=max(dot(d,N),0.);float s2=1.77*(1.-cs*cs);float F=s2>=1.?1.:.02+.98*pow(1.-sqrt(1.-s2),5.);F=max(F,smoothstep(.93,1.,s2));
  vec2 ur=u+N.xz*.09;vec3 atas;float zr=texture2D(tD,ur).r;vec3 rd=normalize(vec3(d.x*1.33,sqrt(max(1.-s2,.0004)),d.z*1.33));atas=zr<1.&&dunia(ur,zr).y>0.?texture2D(tW,ur).rgb:langit(rd,4,.5);
  vec3 bwh=uAirW*3.2*cah*.55;c=mix(atas,bwh,F);c+=uWSuria*pow(max(dot(rd,uSuria),0.),60.)*.6*(1.-uGelap)*(1.-F);
  vec3 ex=(vec3(1.35,.95,1.)-uAirW*3.)*1.95/uAirN;alfa=clamp(dot(exp(-ex*t),vec3(.25,.5,.25)),0.,1.);}
 gl_FragColor=vec4(c,alfa);}`});
    this.airM=new T.Mesh(g,this.mAir);this.airM.frustumCulled=false;this.airM.renderOrder=-10;this.ad2.add(this.airM)}
  rt(w,h,o={}){return new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...o})}
  saiz(){const W=innerWidth,Hh=innerHeight,had=this.mutu=='ultra'?2:this.mutu=='tinggi'?1.5:this.mutu=='telefon'?1:this.mutu=='sederhana'?1.35:1.25,s=Math.min(devicePixelRatio||1,had)*this.q.skala*(this.dyn||1)*(this.res||1);this.r.setPixelRatio(1);this.r.setSize(W*s|0,Hh*s|0,false);
    const w=this.w=W*s|0,h=this.h=Hh*s|0;for(const k of['A','B','P','P2',...'01234'].map(k=>'t'+k))this[k]?.dispose();
    const dt=(a,b)=>{const d=new T.DepthTexture(a,b,T.UnsignedIntType);d.minFilter=d.magFilter=T.NearestFilter;return d};
    this.tA=this.rt(w,h,{depthBuffer:true,depthTexture:dt(w,h),samples:this.q.msaa});this.tB=this.rt(w,h,{depthBuffer:true});const pw=Math.max(2,w*this.q.pantul|0),ph=Math.max(2,h*this.q.pantul|0);
    this.tP=this.rt(pw,ph,{depthBuffer:true,depthTexture:dt(pw,ph)});this.tP2=this.rt(pw,ph);for(let i=0;i<5;i++)this['t'+i]=this.rt(w>>i+1,h>>i+1);
    this.kam.aspect=W/Hh;this.kam.updateProjectionMatrix();this.mAkhir.uniforms.uPx.value.set(w,h);this.mAir.uniforms.uPx.value.set(w,h)}
  // tetapan yang berkuat kuasa serta-merta
  atur(t){const N=this.N;this.mAkhir.uniforms.uCerah.value=N(t.cerah,.5,2,1);this.mAkhir.uniforms.uWarna.value=N(t.warna,0,2,1);this.dFov=N(t.fov,45,90,62)-62;
    const tj=t.tajam??this.q.ao>0,d=this.mAkhir.defines;if(tj!=!!d.TAJAM){if(tj)d.TAJAM=1;else delete d.TAJAM;this.mAkhir.needsUpdate=true}
    const n=[0,1,2].includes(t.bayang)?t.bayang:1,s=this.suria.shadow,u=Math.min(4096,MUTU[this.mutu].bayang*(n==2?2:1));this.adaBayang=n>0;s.intensity=n?1:0;if(s.mapSize.x!=u){s.mapSize.set(u,u);this.q.bayang=u;s.map?.dispose();s.map=null}this.bil=0;
    const r=N(t.res,.5,2,1);if(r!=this.res){this.res=r;return true}}
  kuad(m,rt){this.qm.material=m;this.r.setRenderTarget(rt);this.r.render(this.qs,this.qk)}
  envKemas(){const o=this.env;this.env=this.pm.fromScene(this.sEnv,0,.1,100);this.ad.environment=this.env.texture;this.ad2.environment=this.env.texture;o?.dispose()}
  // sediakan semua pelorek semasa memuat supaya tiada hentakan kali pertama sesuatu muncul
  async panaskan(){const r=this.r,k=this.kam;try{U.uKam.value.copy(k.position);this.ad.updateMatrixWorld();this.ad2.updateMatrixWorld();this.envKemas();this.tEnv=U.uT.value;this.paksaEnv=false;r.setRenderTarget(this.tA);const n=[];this.ad.traverse(o=>{if(!o.visible){n.push(o);o.visible=true}});await Promise.race([Promise.all([r.compileAsync(this.ad,k),r.compileAsync(this.ad2,k)]),new Promise(q=>setTimeout(q,9000))]);// lukis setiap objek sekali: pemacu grafik telefon hanya membina pelorek pada lukisan pertama, jadi buat sekarang dan bukan semasa berjalan
      const fc=[],ct=[];for(const S of[this.ad,this.ad2])S.traverse(o=>{if(!o.visible){n.push(o);o.visible=true}if(o.frustumCulled&&o.isMesh){fc.push(o);o.frustumCulled=false}if(o.isInstancedMesh&&!o.count){ct.push([o,o.onBeforeShadow,o.onAfterShadow]);o.count=1;o.onBeforeShadow=o.onAfterShadow=()=>{}}});this.semuaLapis=true;this.lukis(k.position);const px=new Uint8Array(4),gl=r.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);this.semuaLapis=false;fc.forEach(o=>o.frustumCulled=true);ct.forEach(([o,a,b])=>{o.count=0;o.onBeforeShadow=a;o.onAfterShadow=b});n.forEach(o=>o.visible=false);this.bil=0}catch(e){console.warn(e)}r.setRenderTarget(null)}
  lukis(fokus){const r=this.r,k=this.kam,q=this.q;r.info.reset();k.updateMatrixWorld();this.ad.updateMatrixWorld();this.ad2.updateMatrixWorld();U.uKam.value.copy(k.position);
    const selam=U.uSelam.value>.5;
    // bayang mengikut fokus, dilekat pada grid teksel
    this.bil=(this.bil||0)+1;const kB=this.adaBayang!==false&&this.bil%(q.sB*(this.jimat>1?2:1))==0||this.bil<4,kP=this.bil%q.sP==(q.sP>1?1:0)||!this.adaPantul;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;
    const s=this.suria,e=q.jBayang,tx=2*e/q.bayang;const L=U.uSuria.value,f=this._f||(this._f=new T.Vector3()),hd=this._h||(this._h=new T.Vector3());k.getWorldDirection(hd);f.copy(fokus).addScaledVector(hd,e*.55);
    if(kB){s.target.position.copy(f);s.position.copy(f).addScaledVector(L,220);s.updateMatrixWorld();s.target.updateMatrixWorld();s.shadow.camera.position.setFromMatrixPosition(s.matrixWorld);
    const lm=this._lm||(this._lm=new T.Matrix4());lm.lookAt(s.position,f,k.up);const inv=this._li||(this._li=new T.Matrix4());inv.copy(lm).invert();f.applyMatrix4(inv);f.x=Math.round(f.x/tx)*tx;f.y=Math.round(f.y/tx)*tx;f.applyMatrix4(lm);s.target.position.copy(f);s.position.copy(f).addScaledVector(L,220);s.updateMatrixWorld();s.target.updateMatrixWorld()}
    const lA=U.uAmb.value.g+U.uZenit.value.b*.3;if(U.uT.value-this.tEnv>q.sE||q.semu&&U.uT.value-this.tEnv>9&&Math.abs(lA-(this.lA||0))>.22*Math.max(lA,this.lA||0)+.002||this.paksaEnv){this.lA=lA;this.tEnv=U.uT.value;this.paksaEnv=false;this.envKemas()}
    // pantulan satah y=0
    const adaP=!q.semu&&!selam&&k.position.y<260&&this.airNampak!==false&&!(this.jimat>0);if(!adaP)this.adaPantul=false;this.mAir.uniforms.uAdaP.value=adaP?1:0;
    if(adaP&&kP){this.adaPantul=true;const c=this.kamP;c.projectionMatrix.copy(k.projectionMatrix);const m=this._m||(this._m=new T.Matrix4().makeScale(1,-1,1));c.matrixWorldInverse.copy(k.matrixWorldInverse).multiply(m).premultiply(m);c.matrixWorld.copy(c.matrixWorldInverse).invert();c.matrixAutoUpdate=false;c.matrixWorldAutoUpdate=false;
      const pr=c.projectionMatrix;const pl=this._pl||(this._pl=new T.Plane()),v4=this._v4||(this._v4=new T.Vector4()),Q=this._q4||(this._q4=new T.Vector4());pl.set(this._n||(this._n=new T.Vector3(0,1,0)),.03).applyMatrix4(c.matrixWorldInverse);v4.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const E=pr.elements;Q.set((Math.sign(v4.x)+E[8])/E[0],(Math.sign(v4.y)+E[9])/E[5],-1,(1+E[10])/E[14]);v4.multiplyScalar(2/v4.dot(Q));E[2]=v4.x;E[6]=v4.y;E[10]=v4.z+1;E[14]=v4.w;c.projectionMatrixInverse.copy(pr).invert();
      const vp=this._vp||(this._vp=new T.Matrix4());vp.multiplyMatrices(k.projectionMatrix,c.matrixWorldInverse);
      r.setRenderTarget(this.tP);r.setClearColor(0,1);r.clear();r.render(this.ad,c);
      const j=this.mJer.uniforms;j.tW.value=this.tP.texture;j.tD.value=this.tP.depthTexture;j.uPantul.value=1;j.uMata.value.set(k.position.x,-k.position.y,k.position.z);/* mata cermin */
      // nyahunjur menggunakan matriks pantulan sebenar: titik dunia berada di atas air
      j.uVPi.value.multiplyMatrices(pr,c.matrixWorldInverse).invert();this.kuad(this.mJer,this.tP2);
      this.mAir.uniforms.uPm.value.copy(vp);this.mAir.uniforms.tP.value=this.tP2.texture}
    // adegan utama
    r.shadowMap.needsUpdate=kB;
    r.setRenderTarget(this.tA);r.setClearColor(0,1);r.clear();r.render(this.ad,k);
    const vpi=this._vi||(this._vi=new T.Matrix4());vpi.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse).invert();
    const j=this.mJer.uniforms;j.tW.value=this.tA.texture;j.tD.value=this.tA.depthTexture;j.uVPi.value.copy(vpi);j.uMata.value.copy(k.position);j.uPantul.value=0;j.uPx.value.set(this.w,this.h);
    r.setRenderTarget(this.tB);r.clear();this.kuad(this.mJer,this.tB);
    const a=this.mAir.uniforms;a.tW.value=this.tA.texture;a.tD.value=this.tA.depthTexture;a.uVPi.value.copy(vpi);if(q.semu)a.uVP.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse);
    r.setRenderTarget(this.tB);r.render(this.ad2,k);
    // bloom
    let src=this.tB;const nB=q.semu?2:q.ringan?3:5;for(let i=0;i<nB;i++){const t=this['t'+i],u=this.mTur.uniforms;u.tW.value=src.texture;u.uPx.value.set(.5/src.width*1,.5/src.height*1);u.uAmb1.value=0;this.kuad(this.mTur,t);src=t}
    for(let i=nB-1;i>0;i--){const u=this.mNaik.uniforms;u.tW.value=this['t'+i].texture;u.uPx.value.set(1/this['t'+i].width,1/this['t'+i].height);this.kuad(this.mNaik,this['t'+(i-1)])}
    const z=this.mAkhir.uniforms;z.tW.value=this.tB.texture;z.tB.value=this.t0.texture;this.kuad(this.mAkhir,null)}
}
