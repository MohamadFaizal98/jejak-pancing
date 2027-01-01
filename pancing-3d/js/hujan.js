// hujan.js — baju hujan kuning pada badan pemain: kain licin di atas baju dan seluar asal, serta hud di kepala.
import * as T from 'three';
import {Himpun} from './binaan.js';
// kawasan tekstur yang kekal seperti asal (tangan dan kasut)
const KEKAL={1:'max(step(u.y,.165)*step(.172,abs(u.x-.5)),step(u.y,.282)*step(.176,abs(u.x-.5))*step(abs(u.x-.5),.262))',2:'max(max(step(u.y,.165)*step(.22,abs(u.x-.5)),step(u.y,.12)*step(.135,abs(u.x-.5))),step(u.y,.295)*step(.185,abs(u.x-.5))*step(abs(u.x-.5),.262))',3:'step(.70,u.y)*step(.21,abs(u.x-.5))'},TERANG={1:'1.3',2:'1.7',3:'9.'};
const bahan={};
function kain(m0,n){const m=m0.clone();m.userData={};m.roughness=.34;m.metalness=0;m.envMapIntensity=1;m.onBeforeCompile=s=>{const f=`float kekalB(vec2 u){return ${KEKAL[n]};}\n`;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+f).replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(objectNormal)*.0125*(1.-kekalB(uv));');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+f).replace('#include <map_fragment>',`float kkB=0.;\n#include <map_fragment>\n{kkB=kekalB(vMapUv);float l=dot(diffuseColor.rgb,vec3(.333));diffuseColor.rgb=mix(vec3(.86,.50,.018)*(.80+.24*smoothstep(0.,1.,l*${TERANG[n]})),diffuseColor.rgb,kkB);}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,kkB);')};m.customProgramCacheKey=()=>'bajuHujan'+n;return m}
let hudG;function hud(){if(!hudG){const h=new Himpun(),m=new T.MeshStandardMaterial({color:0xefbb22,roughness:.34,side:2}),g=new T.LatheGeometry([[0,-.150],[.045,-.147],[.085,-.128],[.114,-.092],[.126,-.045],[.127,.0],[.121,.045],[.112,.082],[.108,.098],[.112,.104]].map(p=>new T.Vector2(...p)),32);
    g.rotateX(Math.PI/2);/* terbuka ke hadapan */const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const b=Math.max(0,-y/.12);y*=y>0?1.16:1.42;/* bahagian bawah mengembang ke bahu */x*=1+.16*b*b;if(y<-.1)z=z*.92-.012;if(y>.09)z+=.018;p.setXYZ(i,x,y,z)}g.computeVertexNormals();h.t(m,g);hudG=h.siap()}return hudG.clone()}
const a=new T.Vector3(),c=new T.Vector3();
export function pakaiHujan(w,n,ya){if(!!w.hujan==ya)return;w.hujan=ya;
  w.isi.traverse(o=>{if(!o.isMesh||!(o.material.name=='body'))return;if(ya){o.userData.asal=o.material;o.material=bahan[n]||(bahan[n]=kain(o.material,n))}else if(o.userData.asal){o.material=o.userData.asal;delete o.userData.asal}});
  const h=w.tl.Head;if(!h)return;if(ya){const H=hud(),s0=h.scale.x;h.scale.setScalar(1);h.updateWorldMatrix(true,false);const k=h.getWorldScale(a).x;h.scale.setScalar(s0);H.scale.setScalar((n==3?1.13:1.06)/k);H.quaternion.copy(w.qKepala);H.position.copy(c.set(0,.088,n==3?.012:.004).applyQuaternion(w.qKepala).multiplyScalar(1/k));h.add(H);w.topiAsal=w.topi;if(w.topi)w.topi.visible=false;w.topi=H}
  else{w.topi?.removeFromParent();w.topi=w.topiAsal;if(w.topi)w.topi.visible=true;w.topiAsal=undefined}}
