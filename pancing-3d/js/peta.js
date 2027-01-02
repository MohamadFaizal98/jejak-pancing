// peta.js — peta realistik Malaysia (aset/peta-*.webp) dengan tempat memancing, kedudukan pemain dan tiket penerbangan.
import {SEMUA,SEMUA_L,LAPANGAN,lapDekat,LOKASI,WIL,klem} from './dunia.js';
import {SPESIES} from './ikan.js';
export const LP=874,TP=402;// ukuran asal peta
// kedudukan tempat pada setiap peta (piksel asal)
export const TITIK={M:{temenggor:[139.5,136.8],kenyir:[193.8,156.6],sepetang:[111.6,162.5],perak:[122.1,181.5],tahan:[180.2,180],pantai:[219,191.2],chini:[200.4,217.2],batangai:[548.4,303],bakun:[633.7,244.8],miri:[625.9,173.7],kinabatangan:[796.5,136.8],semporna:[810.4,178.8],klia:[154.2,243.6],miriA:[634,186],sandakan:[789.4,121.3]},
 S:{temenggor:[307.6,141.9],kenyir:[388.1,171.3],sepetang:[266.2,180],perak:[281.7,208.2],tahan:[368,205.9],pantai:[425.5,222.6],chini:[397.9,261.3],klia:[329.2,300.5]},
 B:{batangai:[337,361],bakun:[452.8,282],miri:[442.3,185.4],kinabatangan:[673.9,135.2],semporna:[692.9,192.3],miriA:[468,212],sandakan:[655,106]}};
export const GAMBAR={M:'aset/peta-malaysia.webp',S:'aset/peta-semenanjung.webp',B:'aset/peta-borneo.webp'},PETA_WIL=w=>w=='borneo'?'B':'S';
const FOKUS={M:[100,100,725,215,34,34],S:[200,118,270,222,30,14],B:[325,108,385,268,64,46]};// kotak yang mesti kelihatan, dan jidar label (px skrin)
// arah label supaya tidak bertindih: k kiri, n kanan, a atas, b bawah
const ARAH={temenggor:'a',kenyir:'a',sepetang:'k',perak:'k',tahan:'k',pantai:'n',chini:'n',batangai:'b',bakun:'b',miri:'k',kinabatangan:'k',semporna:'b',klia:'k',miriA:'n',sandakan:'k'};
// koordinat dunia permainan → peta: padanan afin tempat-tempat sebenar, kemudian baki dilaraskan ikut jarak
const padan={};function buatPadan(v){const I=Object.keys(LOKASI),A=[[0,0,0],[0,0,0],[0,0,0]],b=[[0,0,0],[0,0,0]],S=1/3000;for(const k of I){const l=SEMUA[k].w,q=[l[0]*S,l[1]*S,1],t=TITIK[v][k];for(let i=0;i<3;i++){for(let j=0;j<3;j++)A[i][j]+=q[i]*q[j]+(i==j&&i<2?1e-4:0);b[0][i]+=q[i]*t[0];b[1][i]+=q[i]*t[1]}}
  const D=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),d=D(A),C=b.map(r=>[0,1,2].map(c=>D(A.map((w,i)=>w.map((x,j)=>j==c?r[i]:x)))/d));const f=(x,z)=>C.map(c=>c[0]*x*S+c[1]*z*S+c[2]);return{f,R:[...I,...Object.keys(LAPANGAN)].map(k=>{const l=SEMUA[k]?.w||LAPANGAN[k].pusat,p=f(...l),t=TITIK[v][k];return[l[0],l[1],t[0]-p[0],t[1]-p[1]]})}}
export function kePeta(v,x,z){const P=padan[v]||(padan[v]=buatPadan(v)),p=P.f(x,z);let s=0,a=0,b=0;for(const[X,Z,dx,dy]of P.R){const w=1/(((x-X)**2+(z-Z)**2)/1e4+.05);s+=w;a+=dx*w;b+=dy*w}return[klem(p[0]+a/s,4,LP-4),klem(p[1]+b/s,4,TP-4)]}
export const TAMBANG=60;const TP_=k=>SEMUA[k]||SEMUA_L[k];
// el, ikon, btn dihantar oleh ui.js
export function petaNyata(ui,el,ikon,RM,km,tekan){const G=ui.G,I=G.inv,v=ui.petaT,p=G.pl.p;if(!SEMUA[ui.petaP]&&!SEMUA_L[ui.petaP])ui.petaP=Object.keys(LOKASI)[0];const pilih=ui.petaP,T=TITIK[v];
  const luar=el('div',{cls:'pnA'}),dlm=el('div',{cls:'pnD'},el('img',{src:GAMBAR[v],alt:'',width:LP,height:TP,draggable:'false'})),lap=el('div',{cls:'pnL'}),N=[];
  const letak=(e,x,y,tg)=>{N.push(tg?[e,x,y,[x,y],tg]:[e,x,y]);lap.append(e);return e},ada=k=>TP_(k).wil==WIL;
  const ulang=()=>{ui.lukisT()},tuju=k=>{ui.petaP=k;G.bunyi.klik(.15);ulang()},buka=t=>{ui.petaT=t;if(t!='M'&&PETA_WIL(TP_(ui.petaP).wil)!=t)ui.petaP=t=='B'?'miri':'chini';G.bunyi.klik(.15);ulang()};
  if(v=='M'){for(const k in T)letak(el('i',{cls:'pt0'+(SEMUA_L[k]?' lap':ada(k)?'':' lain')}),...T[k]);for(const[n,j,x,y,t,tg]of[['Semenanjung','7 tempat',296,222,'S',[190,318]],['Sarawak','3 tempat',600,268,'B',[560,378]],['Sabah','2 tempat',748,158,'B',[742,28]]])letak(tekan(el('button',{type:'button',cls:'pw'},el('b',{},n),el('span',{},j)),()=>buka(t)),x,y,tg)}
  else for(const k in T){const a=ARAH[k],b=el('button',{type:'button',cls:`ptt pp${a}`+(k==pilih?' on':'')+(SEMUA_L[k]?' lap':ada(k)?'':' lain'),'aria-pressed':String(k==pilih),on:{click:e=>{if(!e.detail)tuju(k)}}},el('i',{},ikon(SEMUA_L[k]?'pesawat':'ikanP')),el('span',{},SEMUA_L[k]?(k=='klia'?'KLIA':'Landasan '+SEMUA_L[k].kota):SEMUA[k].nama.replace('Sungai ','Sg. ')));letak(b,...T[k])}
  if(v=='M'||PETA_WIL(WIL)==v){const q=kePeta(v,p.x,p.z),y=G.kend?G.kend.yaw:G.pl.yaw,n=el('i',{cls:'paku','aria-label':'Anda di sini'});n.style.setProperty('--a',(Math.PI-y).toFixed(2)+'rad');letak(n,...q)}
  // satu sentuhan memilih tempat yang paling hampir dengan jari
  if(v!='M')tekan(lap,e=>{const r=lap.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,bd=64;for(const[n]of N){if(!n.classList.contains('ptt'))continue;const q=n.lastChild.getBoundingClientRect(),i=n.firstChild.getBoundingClientRect();for(const w of[q,i]){const d=Math.hypot(Math.max(w.left-r.left-x,0,x-w.right+r.left),Math.max(w.top-r.top-y,0,y-w.bottom+r.top));if(d<bd){bd=d;b=n}}}if(b)tuju(Object.keys(T)[N.findIndex(q=>q[0]==b)])});
  const tab=el('div',{cls:'pnT',role:'group','aria-label':'Pilih peta'},...[['M','Malaysia'],['S','Semenanjung'],['B','Sabah & Sarawak']].map(([k,t])=>tekan(el('button',{type:'button','aria-pressed':String(v==k)},t),()=>buka(k))));
  const tp=tekan(el('button',{type:'button',cls:'pnX','aria-label':'Tutup'},ikon('tutup')),()=>ui.tutup());
  const kad=v=='M'?null:kadTempat(ui,el,RM,km,pilih),kiri=v=='B';if(kiri)kad.classList.add('kiri');luar.append(dlm,lap,tab,tp);if(kad)luar.append(kad);
  const atur=()=>{const W=luar.clientWidth,Hh=luar.clientHeight;if(!W||!Hh)return;const tegak=Hh>W,kw=kad&&!tegak?kad.offsetWidth+14:0,kh=kad&&tegak?kad.offsetHeight+14:0,w=W-kw,h=Hh-kh,F=FOKUS[v],at=94,jx=F[4]+(tegak&&v=='S'?40:0),s=klem(Math.min((w-2*jx)/F[2],(h-at-F[5])/F[3]),.3,2.4),had=(q,n,m)=>n*s>=m?klem(q,m-n*s,0):q;
    const x=had((kiri?W-w:0)+w/2-(F[0]+F[2]/2)*s,LP,W),y=had((h+at-F[5])/2-(F[1]+F[3]/2)*s,TP,h);dlm.classList.toggle('pudar',LP*s<W-1||TP*s<h-1);dlm.style.transform=`translate(${x}px,${y}px) scale(${s})`;lap.style.bottom=kh+'px';for(const q of N)if(q[3]){[q[1],q[2]]=q[tegak?4:3]}for(const[e,a,b]of N)e.style.transform=`translate(${(a*s+x).toFixed(1)}px,${(b*s+y).toFixed(1)}px)`;luar.classList.add('sedia')};
  new ResizeObserver(atur).observe(luar);return luar}
function kadTempat(ui,el,RM,km,id){const G=ui.G,I=G.inv,L=SEMUA_L[id],l=L||SEMUA[id],sini=l.wil==WIL,van=ui.arg?.van,b=(t,f,o)=>ui.btn(t,f,o),B=[],p=G.pl.p;
  // cara ke suatu tempat di wilayah ini: van, pandu sendiri atau ikut garisan
  const pergi=(k,q,nama)=>{const j=Math.hypot(q.pusat[0]-p.x,q.pusat[1]-p.z);if(j<=110)return;const e=nama?` ke ${nama}`:'';if(van)B.push(b(`Naik van${e} ${RM(Math.round(6+j/170))}`,()=>G.van(k),{cls:'ut'}));if(G.kend&&!G.kend.bot)B.push(b(`Pandu sendiri${e}`,()=>{ui.tutup();G.panduKe(k,q.nama)},{cls:'ut'}));B.push(b(G.gps?.id==k?'Henti pandu arah':`Pandu arah${e}`,()=>G.tujuan(G.gps?.id==k?null:k),{cls:B.length?'':'ut'}))};
  const kad=(...x)=>el('div',{cls:'pnK'},el('h3',{},l.nama),...x,el('div',{cls:'pnB'},...B)),j=sini?Math.hypot(l.pusat[0]-p.x,l.pusat[1]-p.z):0,jr=sini?j<110?'Anda di sini. ':km(j)+' dari sini. ':'';
  if(L){if(sini){if(j<=110)B.push(b('Pilih destinasi',()=>ui.kaunter(),{cls:'ut'}));pergi(id,l)}return kad(el('p',{},`${l.negeri}. ${jr}${l.teks}`))}
  const permit=I.permit[id]||!l.permit,ik=Object.keys(SPESIES).filter(s=>(SPESIES[s].hab[id]||0)>.55).map(s=>s=='kelah'&&l.wil=='borneo'?'empurau':s=='kelah'?'kelah':SPESIES[s].nama.replace('Ikan ','')).join(', ');let tk='';
  if(sini)pergi(id,l);else{const A=G.diLapangan(),q=A||lapDekat(p.x,p.z).l,D=SEMUA_L[l.lap];if(A){tk=`Mendarat di ${D.nama}. `;B.push(b(`Pandu sendiri kapal terbang ${RM(G.tambang(id))}`,()=>G.terbang(id,true),{cls:'ut'}),b(`Jadi penumpang ${RM(G.tambang(id))}`,()=>G.terbang(id)))}else{tk=`Naik kapal terbang di ${q.nama}. `;pergi(q.id,q,q.id=='klia'?'KLIA':'lapangan terbang')}}
  if(!permit)B.push(b(G.aras<l.aras?`Permit perlu aras ${l.aras}`:`Beli permit ${RM(l.permit)}`,()=>{if(G.beli(l.permit)){I.permit[id]=1;ui.pesan('Permit '+l.nama+' dibeli.');G.semakMisi();G.simpan()}},{mati:G.aras<l.aras}));
  return kad(el('p',{},`${l.negeri}. ${jr}${tk||l.teks}`),el('p',{cls:'ks'},'Ikan: '+ik+'.'))}
