// bumi.js — paparan muka bumi: petak bertingkat (CDLOD) yang mencantum tanpa sambungan, tekstur imbasan foto.
import * as T from 'three';
import {tinggi,topeng,N,H,SEL,SAIZ,tinggiDi,UTR} from './dunia.js';
import {U,PANDANG} from './rupa.js';
export const muatImej=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('Gagal memuat '+u));i.src=u});
export function susunTekstur(im,px,srgb){const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d',{willReadFrequently:true}),d=new Uint8Array(px*px*4*im.length);im.forEach((x,i)=>{g.drawImage(x,0,0,px,px);d.set(g.getImageData(0,0,px,px).data,i*px*px*4)});
  const t=new T.DataArrayTexture(d,px,px,im.length);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t}
export const muatTex=async(u,srgb,ulang=1)=>{const t=new T.Texture(await muatImej(u));t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;return t};
export class Bumi{
  constructor(im,imN,px,n=32,ringan=0){
    const tH=new T.DataTexture(tinggi,N,N,T.RedFormat,T.FloatType);tH.needsUpdate=true;
    const nd=new Uint8Array(N*N*4);const h=(i,j)=>tinggi[Math.min(N-1,Math.max(0,j))*N+Math.min(N-1,Math.max(0,i))];
    for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=(h(i-1,j)-h(i+1,j))/(2*SEL),b=(h(i,j-1)-h(i,j+1))/(2*SEL),l=Math.hypot(a,1,b),k=(j*N+i)*4;nd[k]=127.5+127.5*a/l;nd[k+1]=127.5+127.5*b/l;
      let ao=0;for(const[x,z]of[[6,0],[-6,0],[0,6],[0,-6],[16,0],[-16,0],[0,16],[0,-16]])ao+=Math.max(0,(h(i+x,j+z)-h(i,j))/(Math.hypot(x,z)*SEL)-.05);nd[k+2]=255*Math.max(.55,1-ao*.13);nd[k+3]=255}
    const mk=(d)=>{const t=new T.DataTexture(d,N,N);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
    const u=this.u={tH:{value:tH},tNt:{value:mk(nd)},tTp:{value:mk(topeng)},tL:{value:susunTekstur(im,px,true)},tLn:{value:susunTekstur(imN,Math.min(px,512),false)}};
    const p=[],ix=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)p.push(i,0,j);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}
    const g=this.g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3==1?1:0),3));g.setIndex(ix);this.maks=700;this.aP=new T.InstancedBufferAttribute(new Float32Array(this.maks*4),4);this.aP.setUsage(T.DynamicDrawUsage);g.setAttribute('aP',this.aP);
    const m=this.m=new T.MeshStandardMaterial({roughness:.95,metalness:0,envMapIntensity:.8});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{uKamB:U.uKam,uHujan:U.uHujan,uT:U.uT,uBasah:this.uBasah});
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aP;uniform highp sampler2D tH;uniform vec3 uKamB;varying vec3 vWp;
float hAt(vec2 w){vec2 g=clamp((w+${H.toFixed(1)})/${SEL.toFixed(1)},1.,${(N-2.001).toFixed(3)});vec2 b=floor(g+.5),f=g-b;vec2 a=.5*(.5-f)*(.5-f),m=.75-f*f,c=.5*(.5+f)*(.5+f);ivec2 k=ivec2(b);
#define TT(i,j) texelFetch(tH,k+ivec2(i,j),0).r
return a.y*(a.x*TT(-1,-1)+m.x*TT(0,-1)+c.x*TT(1,-1))+m.y*(a.x*TT(-1,0)+m.x*TT(0,0)+c.x*TT(1,0))+c.y*(a.x*TT(-1,1)+m.x*TT(0,1)+c.x*TT(1,1));}`)
      .replace('#include <begin_vertex>',`vec2 gp=position.xz;float se=aP.z/${n}.;vec2 w0=aP.xy+gp*se;float dk=distance(w0,uKamB.xz);float mk=smoothstep(aP.w*.72,aP.w*.96,dk);gp-=fract(gp*.5)*2.*mk;w0=aP.xy+gp*se;vec3 transformed=vec3(w0.x,hAt(w0),w0.y);vWp=transformed;`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;varying vec3 vWp;uniform sampler2D tNt,tTp;uniform sampler2DArray tL,tLn;uniform vec3 uKamB;uniform float uHujan,uBasah;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec4 gN;vec3 gC;float gR,gW;
void lap(float l,float w,vec2 uv,float sk,float jauh){if(w<.02)return;vec2 a=uv*sk;vec4 c=texture(tL,vec3(a,l));vec3 n=texture(tLn,vec3(a,l)).rgb;if(jauh>${ringan?'2.':'.01'}){vec2 b=uv.yx*sk*.17+.31;c=mix(c,texture(tL,vec3(b,l)),jauh);n.xy=mix(n.xy,texture(tLn,vec3(b,l)).xy,jauh);}
 if(l==5.)c.rgb=pow(c.rgb,vec3(.72))*vec3(1.10,1.06,.98);float k=w*w*(.18+dot(c.rgb,vec3(.4)));gC+=c.rgb*k;gN.xy+=(n.xy*2.-1.)*k;gR+=n.b*k;gW+=k;}`)
      .replace('#include <map_fragment>',`
 vec2 uvT=(vWp.xz/${SEL.toFixed(1)}+${((N-1)/2+.5).toFixed(1)})/${N.toFixed(1)};vec4 nt=texture2D(tNt,uvT);vec4 tp=texture2D(tTp,uvT);vec3 nG;nG.xz=nt.xy*2.-1.;nG.y=sqrt(max(.02,1.-dot(nG.xz,nG.xz)));
 float dk=distance(vWp,uKamB);float jauh=smoothstep(14.,70.,dk);float h=vWp.y;float ns=vn(vWp.xz*.13)*.6+vn(vWp.xz*.031)*.4;float ns2=vn(vWp.xz*.45+7.);
 float cerun=1.-nG.y;float wR=clamp(smoothstep(.36,.52,cerun+ns2*.08)+smoothstep(.45,.8,tp.a+ns2*.2)*.8,0.,1.);wR*=mix(1.,smoothstep(.62,.38,vn(vWp.xz*.055+3.)*.6+vn(vWp.xz*.21+vWp.y*.11)*.4),.72*step(1.5,h)*smoothstep(.95,.55,cerun));float tepi=smoothstep(1.5,.35,h+(ns-.5)*1.1);float jl=smoothstep(.3,.65,tp.r+ns2*.25-.1);
 float pasir=smoothstep(.62,.9,tp.b),batu=smoothstep(.22,.42,tp.b)*(1.-pasir),lump=1.-pasir-batu;float darat=1.-tepi;
 pasir=max(pasir*max(tepi,smoothstep(3.6,1.6,h+ns)),0.);float sisa=1.-pasir;
 gC=vec3(0.);gN=vec4(0.);gR=0.;gW=0.;vec2 P2=vWp.xz;float bw=1.-wR;float f=tp.g;
 lap(3.,pasir*bw,P2,.33,jauh);lap(6.,batu*tepi*bw*1.3,P2,.36,jauh);lap(2.,lump*tepi*bw,P2,.3,jauh);
 float dr=sisa*darat*bw;float jt=dr*jl;dr*=1.-jl;float r1=smoothstep(.25,.6,f);
 lap(7.,jt,P2,.3,jauh);lap(0.,dr*r1*smoothstep(.62,.42,ns),P2,.42,jauh);lap(1.,dr*r1*smoothstep(.42,.62,ns),P2,.4,jauh);lap(4.,dr*(1.-r1),P2,.38,jauh);
 if(wR>.02){vec3 an=abs(nG);vec2 q=an.x>an.z?vWp.zy:vWp.xy;lap(5.,wR,mix(q,P2,smoothstep(.7,.9,an.y)),.19,jauh*.7);}
 gC/=gW;gN.xy/=gW;gR/=gW;vec3 kol=gC;kol=mix(kol,kol*vec3(.50,.60,.42),dr*(1.-r1));
${UTR?` {float pv=smoothstep(.93,.995,tp.r)*darat*bw;if(pv>.01){vec2 k=fract(P2/1.2),e=smoothstep(vec2(.06),vec2(.0),min(k,1.-k));float g=max(e.x,e.y)*smoothstep(60.,12.,dk);vec3 bt=mix(vec3(.20,.195,.185),vec3(.27,.26,.245),vn(P2*.19)*.6+vn(P2*1.7)*.4);kol=mix(kol,bt*(1.-.25*g)/(.82+.36*ns),pv);gR=mix(gR,.9,pv);gN.xy*=1.-pv*.8;}}`:''}
 float lbp=smoothstep(.1,.9,f);kol*=mix(1.,.62,lbp*smoothstep(1.,2.,h));kol*=.82+.36*ns;
 // kanopi hutan dari jauh
 float kj=smoothstep(KJ0,KJ1,dk)*smoothstep(.3,.6,f);if(kj>0.){float cn=vn(P2*.11)*.6+vn(P2*.31)*.4;vec3 kan=mix(vec3(.012,.026,.008),vec3(.05,.085,.022),cn);kan=mix(kan,vec3(.075,.095,.03),step(.88,vn(P2*.07+3.))*.6);kol=mix(kol,kan,kj);nG.xz+=(vec2(vn(P2*.11+1.7),vn(P2*.11+9.2))-.5)*1.3*kj;gN.xy*=1.-kj;}
 float bs=max(smoothstep(.75,.05,h),uBasah*.8*(1.-wR*.4));kol*=mix(1.,.55,bs);
 // alga & keladak di dasar
 kol=mix(kol,kol*vec3(.62,.72,.42),smoothstep(-.4,-3.5,h)*.75*(1.-pasir));
 diffuseColor.rgb=kol;`)
      .replace('#include <roughnessmap_fragment>',`float roughnessFactor=mix(clamp(gR,.55,1.),.34,bs*.75);roughnessFactor=mix(roughnessFactor,.95,kj);`)
      .replace('#include <normal_fragment_begin>',`vec3 nW=normalize(nG);vec2 dn=gN.xy*(1.15-jauh*.5);nW=normalize(nW+vec3(1.,0.,0.)*dn.x+vec3(0.,0.,-1.)*dn.y);
#ifdef USE_FOG
#endif
 vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);vec3 nonPerturbedNormal=normal;`).replace('#include <normal_fragment_maps>','')
      .replace('#include <aomap_fragment>',`float aoT=nt.b*mix(1.,.55,lbp*(1.-kj)*smoothstep(.8,2.2,h));reflectedLight.indirectDiffuse*=aoT;reflectedLight.indirectSpecular*=aoT*aoT;`)
      .replace(/KJ0/g,this.kj0).replace(/KJ1/g,this.kj1)};
    this.uBasah={value:0};this.kj0='500.';this.kj1='900.';
    const me=this.mesh=new T.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=true;
    this.fr=new T.Frustum();this.mt=new T.Matrix4();this.kotak=new T.Box3();
    // min/maks tinggi setiap petak
    this.mm=[];for(let l=0;l<7;l++){const s=8*SEL<<l,a=new Float32Array(Math.ceil(SAIZ/s)**2*2);this.mm.push({c:Math.ceil(SAIZ/s),a})}
    const m0=this.mm[0];for(let j=0;j<m0.c;j++)for(let i=0;i<m0.c;i++){let a=1e9,b=-1e9;for(let y=0;y<=8;y++)for(let x=0;x<=8;x++){const v=tinggi[(j*8+y)*N+i*8+x];a=Math.min(a,v);b=Math.max(b,v)}m0.a[(j*m0.c+i)*2]=a;m0.a[(j*m0.c+i)*2+1]=b}
    for(let l=1;l<7;l++){const q=this.mm[l],w=this.mm[l-1];for(let j=0;j<q.c;j++)for(let i=0;i<q.c;i++){let a=1e9,b=-1e9;for(let y=0;y<2;y++)for(let x=0;x<2;x++){const ii=i*2+x,jj=j*2+y;if(ii<w.c&&jj<w.c){a=Math.min(a,w.a[(jj*w.c+ii)*2]);b=Math.max(b,w.a[(jj*w.c+ii)*2+1])}}q.a[(j*q.c+i)*2]=a;q.a[(j*q.c+i)*2+1]=b}}
  }
  kemas(kam){const p=kam.position;let n=0;const A=this.aP.array,J=l=>(8*SEL<<l)*2.6;
    const pil=(l,i,j)=>{const s=8*SEL<<l,x=i*s-H,z=j*s-H,q=this.mm[l];if(i>=q.c||j>=q.c)return;const a=q.a[(j*q.c+i)*2],b=q.a[(j*q.c+i)*2+1];if(b<-31)return;
      const dx=Math.max(x-p.x,0,p.x-x-s),dz=Math.max(z-p.z,0,p.z-z-s),d=Math.hypot(dx,dz);
      if(PANDANG.luar(x+s/2,z+s/2,s*.72+12))return;
      if(l>0&&d<J(l-1)){for(let y=0;y<2;y++)for(let w=0;w<2;w++)pil(l-1,i*2+w,j*2+y);return}
      if(n<this.maks){A[n*4]=x;A[n*4+1]=z;A[n*4+2]=s;A[n*4+3]=J(l);n++}};
    const c6=this.mm[6].c;for(let j=0;j<c6;j++)for(let i=0;i<c6;i++)pil(6,i,j);this.g.instanceCount=n;this.aP.needsUpdate=true;this.jum=n}
}
