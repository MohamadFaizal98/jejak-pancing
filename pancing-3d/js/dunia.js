// dunia.js — bentuk muka bumi: Semenanjung Malaysia dimampatkan kepada 6 km × 6 km.
// Wilayah kedua, Sabah dan Sarawak, memakai garis pantai dan gunung sebenar (borneo.js). Hanya satu wilayah dimuat pada satu masa supaya telefon kekal lancar.
// Semua air berada pada aras y = 0 dan bersambung, jadi bot boleh pergi dari tasik ke laut.
// Lima wilayah lebuh raya dengan pelan bandar sebenar (raya.js): utara (E1), timur (E8), selatan (E2), sarawak dan sabah (Pan Borneo). Dunianya lebih besar tetapi bilangan titik sama.
import {RANCANGAN} from './wilraya.js';
export const WIL=(()=>{try{const w=JSON.parse(localStorage.getItem('jejak-pancing-v1'))?.wil;return w=='borneo'||w=='utara'||Object.hasOwn(RANCANGAN,w)?w:'semenanjung'}catch{return'semenanjung'}})(),BOR=WIL=='borneo',RW=RANCANGAN[WIL]||null,UTR=WIL=='utara'||!!RW;// UTR: mana-mana wilayah lebuh raya
// wilayah yang berada di kepulauan Borneo
export const diBorneo=w=>w=='borneo'||!!RANCANGAN[w]?.borneo,BRN=diBorneo(WIL);
export const SEL=UTR?6:4, N=1537, SAIZ=(N-1)*SEL, H=SAIZ/2, TEPI=H-32;
export let RY=null;// modul raya.js, hanya dimuat di wilayah utara
export const klem=(x,a=0,b=1)=>x<a?a:x>b?b:x, campur=(a,b,t)=>a+(b-a)*t;
export const licin=(a,b,x)=>{x=klem((x-a)/(b-a));return x*x*(3-2*x)};
export function rawak(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const cincang=(x,z,k=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(z|0,668265263)+Math.imul(k,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
// --- hingar gradien ---
const Pm=new Uint8Array(512),Gx=new Float32Array(256),Gz=new Float32Array(256);{const r=rawak(1957);const a=[...Array(256).keys()];for(let i=255;i;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)Pm[i]=a[i&255];for(let i=0;i<256;i++){const t=r()*6.2832;Gx[i]=Math.cos(t);Gz[i]=Math.sin(t)}}
export function hingar(x,z){const xi=Math.floor(x),zi=Math.floor(z),fx=x-xi,fz=z-zi,X=xi&255,Z=zi&255,u=fx*fx*fx*(fx*(fx*6-15)+10),v=fz*fz*fz*(fz*(fz*6-15)+10),A=Pm[X]+Z,B=Pm[X+1]+Z;
  const a=Pm[A],b=Pm[B],c=Pm[A+1],d=Pm[B+1];const p=Gx[a]*fx+Gz[a]*fz,q=Gx[b]*(fx-1)+Gz[b]*fz,r=Gx[c]*fx+Gz[c]*(fz-1),s=Gx[d]*(fx-1)+Gz[d]*(fz-1);
  const m=p+u*(q-p);return 1.5*(m+v*(r+u*(s-r)-m))}
export function fbm(x,z,o){let a=.5,s=0;for(let i=0;i<o;i++){s+=a*hingar(x,z);x=x*2.03+17.1;z=z*2.03-9.7;a*=.5}return s}
function rabung(x,z,o){let a=.5,s=0,p=1;for(let i=0;i<o;i++){const q=hingar(x,z);let n=1.06-Math.sqrt(q*q+.012);n=n>0?n*n:0;s+=a*n*p;p=n;x=x*2.07+5.3;z=z*2.07+11.9;a*=.5}return s}

// --- wilayah: dibaca daripada simpanan pemain ---
export const UTAMA=RW?RW.jangkar[0][0]:UTR?'kinta':BOR?'miri':'chini';// tempat bermula
// ciri setempat: bakau dan pokok mati [x0,x1,z0,z1], batu tasik (kotak), jeram berbatu dan teratai [x,z,jejari]
const kotakDi=(L,x,z)=>L.some(k=>x>k[0]&&x<k[1]&&z>k[2]&&z<k[3]);
const CIRI=RW?{bakau:[],mati:[],batu:RW.ciriT.mati?[]:[],teratai:null,...RW.ciriT}:UTR?{bakau:[[-4608,-4608,0,0]],mati:[],batu:[],jeram:[9e3,9e3,1],teratai:[-690,-610,70]}:BOR?{bakau:[[2380,2860,-1120,-560],[-2150,-1780,1960,2240]],mati:[[-560,220,860,1560],[-1760,-1080,2180,2620]],batu:[[-560,220,860,1560],[-1760,-1080,2180,2620]],jeram:[-1467,2326,420],teratai:null}
 :{bakau:[[-2720,-1600,-910,210]],mati:[[420,1750,-2420,-1330]],batu:[[420,1750,-2420,-1330],[-1500,-450,-9999,-1600]],jeram:[280,-350,760],teratai:[1050,1120,330]};
export const bakauDi=(x,z)=>kotakDi(CIRI.bakau,x,z),matiDi=(x,z)=>kotakDi(CIRI.mati,x,z),batuDi=(x,z)=>kotakDi(CIRI.batu,x,z),jeramDi=(x,z)=>Math.hypot(x-CIRI.jeram[0],z-CIRI.jeram[1])<CIRI.jeram[2],TERATAI=CIRI.teratai;
export const lumpurDi=x=>UTR&&!RW?.dalam||!UTR&&!BOR&&x<-1500;// air barat Semenanjung berlumpur
// --- lokasi ---
// lapangan terbang: c pusat landasan, a arah (darjah). Setempat: v di sepanjang landasan, u ke arah terminal dan jalan masuk.
export const SEMUA_L={
 klia:{wil:'semenanjung',nama:'KLIA',kota:'Kuala Lumpur',negeri:'Selangor',c:[-1700,2000],a:-30,teks:'Lapangan terbang utama Malaysia. Naik di sini untuk ke Miri atau Sandakan.'},
 miriA:{wil:'borneo',nama:'Lapangan Terbang Miri',kota:'Miri',negeri:'Sarawak',c:[-300,610],a:-45,teks:'Pintu masuk ke Laut Miri, Bakun dan Batang Ai. Naik di sini untuk balik ke KLIA.'},
 sandakan:{wil:'borneo',nama:'Lapangan Terbang Sandakan',kota:'Sandakan',negeri:'Sabah',c:[2050,-950],a:180,teks:'Pintu masuk ke Kinabatangan dan Semporna. Naik di sini untuk balik ke KLIA.'}};
export const LAP={u:180,v:330};// tapak lapangan terbang: dari -45 hingga u, dan ±v
export const LAPANGAN=Object.fromEntries(Object.entries(SEMUA_L).filter(e=>e[1].wil==WIL));
for(const k in LAPANGAN){const l=LAPANGAN[k],t=l.a*Math.PI/180,c=Math.cos(t),s=Math.sin(t);l.id=k;l.th=t;l.cs=[c,s];l.W=(u,v)=>[l.c[0]+u*c+v*s,l.c[1]-u*s+v*c];l.ke=(x,z)=>{const dx=x-l.c[0],dz=z-l.c[1];return[dx*c-dz*s,dx*s+dz*c]};l.pusat=l.W(158,0);l.pinggir=l.W(178,0);l.mula=l.W(146,-6);l.hadap=t+Math.PI/2;l.kaunter=l.W(141.5,0);l.parkir=[l.W(168,14.1),l.W(168,18.3),l.W(168,22.5),l.W(168,26.7),l.W(168,30.9)];l.percuma=[['kereta',-14.1,0xd9dcdc],['kereta',-18.3,0x1f4f8f],['motor',-21.6,0xb3202a],['motor',-23.4,0x1d7a4a]].map(([id,v,w])=>({id,w,q:l.W(168,v)}))}
const diLap=(x,z,m=0)=>{for(const k in LAPANGAN){const[u,v]=LAPANGAN[k].ke(x,z);if(u>-45-m&&u<LAP.u+m&&Math.abs(v)<LAP.v+m)return LAPANGAN[k]}return null};
// lapangan terbang yang paling dekat dengan pemain, dan jaraknya dari pintu terminal
// kawasan lapang di hujung landasan tempat kapal terbang berlepas dan mendarat
const zonBersih=(x,z)=>{for(const k in LAPANGAN){const[u,v]=LAPANGAN[k].ke(x,z);if(v>320&&v<880&&u>-120&&u<120)return licin(94,66,Math.abs(u)+8*Math.sin(v*.031))*licin(880,800,v)}return 0};
export function lapDekat(x,z){let b=null,bd=1e9;for(const k in LAPANGAN){const l=LAPANGAN[k],d=Math.hypot(x-l.pusat[0],z-l.pusat[1]);if(d<bd){bd=d;b=l}}return{l:b,d:bd}}
// air: warna serakan (linear) dan jarak nampak (m). w,d: titik di air dan arah ke darat untuk mencari tebing.
export const SEMUA={
 chini:{nama:'Tasik Chini',negeri:'Pahang',w:[1010,1000],d:[-.3,-1],suhu:28.5,air:[.030,.052,.018],nampak:7,dalam:4,permit:0,aras:1,teks:'Tasik cetek berteratai. Sarang toman dan haruan.'},
 perak:{nama:'Sungai Perak',negeri:'Perak',w:[-1420,-50],d:[1,-.25],suhu:27,air:[.056,.048,.023],nampak:5.5,dalam:6,permit:60,aras:2,teks:'Sungai lebar dan keruh. Patin, baung dan lampam.'},
 kenyir:{nama:'Tasik Kenyir',negeri:'Terengganu',w:[1150,-1650],d:[.5,1],suhu:26.5,air:[.012,.060,.036],nampak:11,dalam:30,permit:120,aras:3,teks:'Empangan luas dengan pokok mati tenggelam. Kelah, sebarau dan toman.'},
 sepetang:{nama:'Kuala Sepetang',negeri:'Perak',w:[-2050,-385],d:[.6,-1],suhu:29,air:[.060,.052,.031],nampak:4.5,dalam:7,permit:150,aras:4,teks:'Muara paya bakau. Siakap, pari dan jenahak.'},
 tahan:{nama:'Sungai Tahan',negeri:'Taman Negara, Pahang',w:[430,60],d:[1,-.3],suhu:23.5,air:[.012,.044,.034],nampak:17,dalam:3.5,permit:220,aras:5,teks:'Sungai rimba berbatu dan jernih. Kelah dan tengas.'},
 temenggor:{nama:'Tasik Temenggor',negeri:'Perak',w:[-800,-1950],d:[-.8,1],suhu:25,air:[.010,.050,.026],nampak:10,dalam:30,permit:260,aras:6,teks:'Tasik gunung di Banjaran Titiwangsa. Toman gergasi dan peacock bass.'},
 pantai:{nama:'Pantai Timur',negeri:'Pahang',w:[2400,560],d:[-1,-.1],suhu:28,air:[.008,.075,.095],nampak:15,dalam:28,permit:320,aras:7,teks:'Pantai pasir dan laut dalam. Tenggiri, jenahak dan pari.'},
 kinta:{wil:'utara',nama:'Tasik Kinta',negeri:'Ipoh, Perak',w:[-760,-640],d:[0,-1],suhu:28,air:[.020,.058,.040],nampak:8,dalam:9,permit:0,aras:1,teks:'Bekas lombong bijih timah di kaki bukit batu kapur Ipoh. Toman, haruan dan lampam.'},
 batumaung:{wil:'utara',nama:'Batu Maung',negeri:'Pulau Pinang',w:[-3745,-1500],d:[0,-1],suhu:29,air:[.030,.062,.050],nampak:7,dalam:14,permit:90,aras:2,laut:1,teks:'Kampung nelayan di selatan pulau, dekat jambatan. Siakap, jenahak dan kerapu.'},
 cherating:{wil:'timur',nama:'Pantai Cherating',negeri:'Kuantan, Pahang',w:[3800,540],d:[-1,0],suhu:28,air:[.008,.075,.095],nampak:15,dalam:18,permit:0,aras:1,laut:1,teks:'Pantai peranginan di utara Kuantan. Tenggiri, jenahak dan pari.'},
 marang:{wil:'timur',nama:'Jeti Marang',negeri:'Marang, Terengganu',w:[3790,-1560],d:[-1,0],suhu:28,air:[.006,.085,.100],nampak:18,dalam:22,permit:120,aras:2,laut:1,teks:'Kampung nelayan berair jernih, pintu ke Pulau Kapas. Kerapu, tenggiri dan gerepoh.'},
 klebang:{wil:'selatan',nama:'Pantai Klebang',negeri:'Melaka',w:[-4130,-1400],d:[1,0],suhu:29,air:[.050,.058,.040],nampak:5.5,dalam:9,permit:0,aras:1,laut:1,teks:'Pantai Selat Melaka yang terkenal dengan kelapa shake. Siakap, pari dan jenahak.'},
 kukup:{wil:'selatan',nama:'Kukup',negeri:'Pontian, Johor',w:[460,3400],d:[1,0],suhu:29,air:[.058,.054,.032],nampak:4.5,dalam:9,permit:130,aras:3,laut:1,teks:'Perkampungan nelayan atas air di hujung barat daya Johor. Siakap dan kerapu di tepi bakau.'},
 santubong:{wil:'sarawak',nama:'Santubong',negeri:'Kuching, Sarawak',w:[-2930,330],d:[0,1],suhu:28,air:[.016,.070,.070],nampak:10,dalam:16,permit:0,aras:1,laut:1,teks:'Kampung nelayan di kaki Gunung Santubong. Jenahak, siakap dan tenggiri.'},
 rait:{wil:'sarawak',nama:'Sungai Rait',negeri:'Miri, Sarawak',w:[840,-1870],d:[.88,.47],suhu:28,air:[.040,.060,.050],nampak:5,dalam:10,permit:0,aras:1,laut:1,teks:'Kampung dan perumahan PPR di Jalan Coastal Miri-Bintulu, berhampiran Bakam. Pantai panjang, siakap di kuala, pari dan jenahak di laut.'},
 bunut:{wil:'sarawak',nama:'Loagan Bunut',negeri:'Miri, Sarawak',w:[3640,-1480],d:[.15,-1],suhu:27,air:[.050,.046,.022],nampak:5,dalam:7,permit:100,aras:3,teks:'Tasik semula jadi terbesar di Sarawak, tempat orang Berawan menangkap ikan dengan selambau. Toman, baung dan patin.'},
 moroli:{wil:'sabah',nama:'Sungai Moroli',negeri:'Ranau, Sabah',w:[110,-2470],d:[.05,1],suhu:21.5,air:[.012,.046,.036],nampak:17,dalam:3.6,permit:150,aras:3,teks:'Sungai tagal yang jernih di kaki Kinabalu, dijaga orang Dusun. Kelah dan semah.'},
 simsim:{wil:'sabah',nama:'Kampung Sim-Sim',negeri:'Sandakan, Sabah',w:[4450,-450],d:[-1,0],suhu:29,air:[.010,.076,.078],nampak:12,dalam:20,permit:0,aras:1,laut:1,teks:'Kampung air tertua di Sandakan di tepi Laut Sulu. Kerapu, jenahak dan tenggiri.'},
 miri:{wil:'borneo',nama:'Laut Miri',negeri:'Sarawak',w:[-330,110],d:[1,.25],suhu:28,air:[.010,.070,.080],nampak:13,dalam:25,permit:0,aras:1,laut:1,teks:'Laut China Selatan di tepi bandar minyak. Tenggiri, jenahak dan kerapu.'},
 batangai:{wil:'borneo',nama:'Batang Ai',negeri:'Sarawak',w:[-1467,2326],d:[-.2,-1],suhu:25,air:[.010,.052,.030],nampak:14,dalam:26,permit:60,aras:1,teks:'Tasik hutan berhampiran rumah panjang Iban. Empurau dan semah.'},
 kinabatangan:{wil:'borneo',nama:'Sungai Kinabatangan',negeri:'Sabah',w:[2262,-700],d:[.35,1],suhu:27,air:[.060,.048,.022],nampak:5,dalam:7,permit:90,aras:2,teks:'Sungai terpanjang di Sabah. Patin, baung dan keli.'},
 bakun:{wil:'borneo',nama:'Tasik Bakun',negeri:'Sarawak',w:[-203,1238],d:[-1,-.3],suhu:26,air:[.012,.056,.034],nampak:11,dalam:32,permit:120,aras:3,teks:'Empangan terbesar di Malaysia. Sebarau, toman dan empurau.'},
 semporna:{wil:'borneo',nama:'Semporna',negeri:'Sabah',w:[2640,80],d:[-1,0],suhu:29,air:[.006,.085,.090],nampak:20,dalam:30,permit:180,aras:4,laut:1,teks:'Laut jernih dan pulau karang. Kerapu dan gerepoh besar.'}
};
SEMUA.pantai.laut=1;for(const k in SEMUA){const l=SEMUA[k];l.wil||='semenanjung';l.lap=!diBorneo(l.wil)?'klia':k=='kinabatangan'||k=='semporna'||l.wil=='sabah'?'sandakan':'miriA'}
export const LOKASI=Object.fromEntries(Object.entries(SEMUA).filter(e=>e[1].wil==WIL));
const TASIK=RW?RW.tasik:UTR?[[-760,-560,190,9,44],[-610,-500,110,7,40],[-930,-470,120,6,40]]:BOR?[[-203,1238,310,32,110],[20,1080,190,28,90],[-400,1370,170,28,80],[-1467,2326,230,28,95],[-1290,2460,180,26,90],[-1230,2290,120,22,70]]:[ // x,z,jejari,dalam,warp
 [-820,-2080,330,34,110],[-1150,-2250,240,30,100],[-520,-2300,250,30,100],[-880,-1800,150,22,70],
 [1050,-1780,360,34,130],[700,-2000,260,28,120],[1420,-1950,280,32,120],[1330,-1580,170,26,80],[780,-1650,170,24,90],
 [1020,1040,125,4.6,46],[1190,1120,95,4.2,40],[900,1170,90,4,40],[1080,1240,80,4,34]];
export const SUNGAI=RW?RW.sungai:UTR?[]:BOR?[
 {n:'Batang Rajang',l:30,d:6.5,t:[[-420,1400],[-560,1580],[-841,1720],[-1180,1610],[-1508,1544],[-1700,1640],[-1870,1700],[-2300,1740]]},
 {n:'Batang Lupar',l:24,d:6,t:[[-1560,2330],[-1720,2300],[-1860,2190],[-1960,2090],[-2010,1980],[-2040,1700]]},
 {n:'Batang Baram',l:28,d:6.5,t:[[330,760],[150,430],[-46,276],[-120,90],[-249,-40],[-600,-160]]},
 {n:'Sungai Kinabatangan',l:28,d:7,t:[[1650,-250],[1850,-430],[2080,-560],[2262,-700],[2450,-760],[2620,-880],[2960,-1010]]}]:[
 {n:'Sungai Perak',l:32,d:6.5,t:[[-870,-1820],[-1010,-1330],[-1260,-900],[-1330,-420],[-1430,20],[-1620,480],[-1960,860],[-2300,980],[-2900,1060]]},
 {n:'Kuala Sepetang',l:26,d:6,t:[[-1690,-470],[-1880,-410],[-2070,-380],[-2300,-300],[-2850,-270]]},
 {n:'Alur bakau utara',l:17,d:4.5,t:[[-2010,-390],[-2130,-560],[-2330,-650],[-2850,-720]]},
 {n:'Alur bakau selatan',l:15,d:4,t:[[-2090,-370],[-2180,-160],[-2380,-40],[-2850,60]]},
 {n:'Sungai Terengganu',l:26,d:6,t:[[1380,-1560],[1640,-1400],[1880,-1450],[2120,-1300],[2400,-1290],[2900,-1240]]},
 {n:'Sungai Tahan',l:12,d:3.4,t:[[60,-960],[170,-760],[140,-520],[290,-330],[270,-110],[430,60],[540,270]]},
 {n:'Sungai Pahang',l:30,d:6.5,t:[[540,270],[500,560],[640,860],[830,1330],[1180,1470],[1560,1370],[1900,1500],[2250,1540],[2900,1600]]},
 {n:'Sungai Chini',l:13,d:4,t:[[1080,1200],[1120,1330],[1180,1470]]}];
const JALAN=RW?[...RW.cabang,...RW.ciri].filter(c=>c.ke).map(c=>[c.ke[1].toLowerCase()+c.ke.slice(2),c.ke]):UTR?[['kinta','sKinta'],['batumaung','sBatu']]:BOR?[['batangai','bakun'],['bakun','miri'],['miri','kinabatangan'],['kinabatangan','semporna'],['miriA','miri'],['kinabatangan','sandakan'],['miriA','gMiri'],['sandakan','gSandakan']]:[['sepetang','perak'],['perak','temenggor'],['temenggor','kenyir'],['kenyir','pantai'],['pantai','chini'],['chini','tahan'],['tahan','perak'],['perak','klia'],['klia','chini'],['klia','gKL'],['perak','gIpoh'],['pantai','gKuantan'],['kenyir','gKT']];

export const tinggi=new Float32Array(N*N);          // meter
export const topeng=new Uint8Array(N*N*4);          // R jalan/tanah merah, G rimba, B dasar (0 lumpur,128 batu sungai,255 pasir), A batuan
export const jarakSungai=new Float32Array(N*N).fill(999);
export const jalan=[];                               // {a,b,p:[{x,z,y,jamb}]}
const petiJalan=new Map();

export function lengkung(t,langkah){ // Catmull-Rom → titik sekata
  const o=[];for(let i=0;i<t.length-1;i++){const p=t[Math.max(0,i-1)],a=t[i],b=t[i+1],q=t[Math.min(t.length-1,i+2)],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/langkah));
    for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;o.push([0,1].map(j=>.5*(2*a[j]+(b[j]-p[j])*u+(2*p[j]-5*a[j]+4*b[j]-q[j])*u2+(3*a[j]-p[j]-3*b[j]+q[j])*u3)))}}o.push(t[t.length-1].slice());return o}
const pantaiB=z=>-2330+110*hingar(z/420,3.1)+45*hingar(z/120,8.2), pantaiT=z=>2330+130*hingar(z/520,13.1)+30*hingar(z/150,5.2);
// data Borneo: jarak pantai dan ketinggian, disampel licin
let bP=null,bT=null,bN=0;const PULAU=[[2790,330,78],[2860,60,46],[2720,520,60],[2900,470,40],[2850,-190,50]];
async function muatBorneo(){const B=await import('./borneo.js'),u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));bN=B.n;bP=u(B.pantai);bT=u(B.tanah)}
function sampel(A,x,z){const a=klem((x+H)/SAIZ*(bN-1),0,bN-1.001),b=klem((z+H)/SAIZ*(bN-1),0,bN-1.001),i=a|0,j=b|0,u=licin(0,1,a-i)*.5+(a-i)*.5,v=licin(0,1,b-j)*.5+(b-j)*.5,k=j*bN+i;return campur(campur(A[k],A[k+1],u),campur(A[k+bN],A[k+bN+1],u),v)}
function pantaiBorneo(x,z){const n=22*hingar(x/130,z/130)+10*hingar(x/45+7,z/45);let d=(sampel(bP,x,z)-128)*4+n;for(const[a,b,R]of PULAU){const q=(x-a)**2+(z-b)**2;if(q<360000)d=Math.max(d,R-Math.sqrt(q)+n*.8)}return Math.min(d,2830+70*hingar(x/300,9.1)-z,2990+40*hingar(z/300,3.1)-Math.abs(x))}
const KINABALU=[1255,-1020];
function tanahBorneo(x,z,dc){const e=sampel(bT,x,z)/255,m=e*e*4100,dl=licin(20,260,dc),n=fbm(x/520,z/520,5),r=rabung(x/420,z/420,5);let h=1.6+klem(dc/40)*1.2+dl*(4+20*Math.max(0,n+.25)+Math.pow(m/4100,.72)*430*(.42+1.35*r*r));
  const a=x-KINABALU[0],b=z-KINABALU[1],q=Math.exp(-(a*a+b*b)/(2*260*260));if(q>.01){const g=rabung(x/300+4,z/300,5);h+=dl*q*(95+190*g*g)}
  h+=.5*hingar(x/23,z/23)+.22*hingar(x/9,z/9);return Math.max(1.1,h)}
export function jarakPantai(x,z){return UTR?Math.min(RY.pantai(x,z),H-44+30*hingar((x+z)/200,3.3)-Math.max(Math.abs(x),Math.abs(z))):BOR?pantaiBorneo(x,z):Math.min(x-pantaiB(z),pantaiT(z)-x,2830+70*hingar(x/300,9.1)-Math.abs(z))}

function asas(x,z,ds){
  const dc=jarakPantai(x,z),barat=UTR&&!RW?.dalam||x<0&&!BOR&&!UTR;let h;
  if(dc<0){h=barat?Math.max(-10,-.5+dc*.018):Math.max(-30,-.4+dc*.055);h+=(barat?.35:.9)*fbm(x/60,z/60,3)*klem(-dc/30)}
  else if(BOR)h=tanahBorneo(x,z,dc);else if(UTR)h=RY.tanah(x,z,dc);
  else{
    const dalam=licin(120,900,dc),gx=x+330-170*Math.sin(z/780),gn=Math.exp(-(gx*gx)/(2*430*430));
    const n=fbm(x/520,z/520,5),r=rabung(x/760,z/760,5);
    const rendah=licin(1100,500,Math.hypot(x-1050,z-1100));
    h=1.6+klem(dc/40)*1.2+dalam*(5+26*Math.max(0,n+.25)+ (1-rendah*.85)*46*r*r*2)+gn*dalam*(40+300*r*r);
    const tk=Math.exp(-((x-1050)**2+(z+1800)**2)/(2*800*800));h+=tk*dalam*70*r;
    h+=.5*hingar(x/23,z/23)+.22*hingar(x/9,z/9);h=Math.max(1.1,h)}
  // tasik
  const wx=fbm(x/210,z/210,4),wz=hingar(x/75+40,z/75);
  for(const[tx,tz,R,D,W]of TASIK){const dx=x-tx,dz=z-tz;if(dx*dx+dz*dz>(R+420)**2)continue;
    const s=Math.hypot(dx,dz)-R+W*wx*2+W*.3*wz;
    if(s<0){const dd=-Math.min(D,.5+(-s)*(D>10?.42:.09))*(.82+.25*hingar(x/40,z/40));h=Math.min(h,dd);if(D>10&&s<-45){const q=hingar(x/135+9.3,z/135-4.1)+.22*hingar(x/48,z/48)-.4;if(q>-.12)h=Math.max(h,Math.min(q*95,-1+q*60+26*q*q)*licin(-45,-90,s)+(1-licin(-45,-90,s))*dd)}}
    else h=Math.min(h,.35+s*(D>10?.42:.13)+s*s*.004)}
  // sungai
  const e=ds;if(e<220){if(e<0){const q=klem(-e/14);h=Math.min(h,-(.35+q*sungD*(.8+.35*hingar(x/26,z/26))))}else h=Math.min(h,.4+Math.min(e,4)*.28+Math.max(0,e-4)*.13+e*e*.0045)}
  return h}
let sungD=5;

export const idx=(i,j)=>j*N+i;
// ketinggian licin (B-spline kuadratik) — formula sama digunakan dalam shader
export function tinggiDi(x,z){const gx=klem((x+H)/SEL,1,N-2.001),gz=klem((z+H)/SEL,1,N-2.001),bx=Math.floor(gx+.5),bz=Math.floor(gz+.5),fx=gx-bx,fz=gz-bz;
  const a=.5*(.5-fx)*(.5-fx),b=.75-fx*fx,c=.5*(.5+fx)*(.5+fx),d=.5*(.5-fz)*(.5-fz),e=.75-fz*fz,f=.5*(.5+fz)*(.5+fz),k=(bz-1)*N+bx-1,T=tinggi;
  return d*(a*T[k]+b*T[k+1]+c*T[k+2])+e*(a*T[k+N]+b*T[k+N+1]+c*T[k+N+2])+f*(a*T[k+2*N]+b*T[k+2*N+1]+c*T[k+2*N+2])}
export function normalDi(x,z,o){const e=1.2,a=tinggiDi(x-e,z)-tinggiDi(x+e,z),b=tinggiDi(x,z-e)-tinggiDi(x,z+e),l=Math.hypot(a,2*e,b);o.x=a/l;o.y=2*e/l;o.z=b/l;return o}
export function topengDi(x,z,k){const i=klem(Math.round((x+H)/SEL),0,N-1),j=klem(Math.round((z+H)/SEL),0,N-1);return topeng[(j*N+i)*4+k]/255}
export function sungaiDi(x,z){const i=klem(Math.round((x+H)/SEL),0,N-1),j=klem(Math.round((z+H)/SEL),0,N-1);return jarakSungai[j*N+i]}
export function jalanDi(x,z){let b=null,bd=1e9;const cx=Math.floor(x/16),cz=Math.floor(z/16);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=petiJalan.get((cx+i)*4096+cz+j);if(l)for(const p of l){const d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;b=p}}}return b?{p:b,d:Math.sqrt(bd)}:null}
// aras berdiri: tanah atau lantai jambatan/jeti
export const lantai=[];// {x,z,c,s,hw,hl,y}
// muka turapan jalan tepat seperti yang dilukis (17 cm di atas tanah), supaya tayar dan kasut tidak tenggelam di dalam turapan
export function lantaiDi(x,z,y=1e9){let h=tinggiDi(x,z);const r=jalanDi(x,z);if(r&&r.d<6.2&&r.p.y<y+1.6){const q=r.p,s=(x-q.x)*(q.tx||0)+(z-q.z)*(q.tz||0),n=s>0?q.lps:q.sbl;let cx=q.x,cz=q.z,cy=q.y;if(n){const f=klem(Math.abs(s)/(Math.hypot(n.x-q.x,n.z-q.z)||1));cx+=(n.x-q.x)*f;cz+=(n.z-q.z)*f;cy+=(n.y-q.y)*f}
    const o=Math.hypot(x-cx,z-cz);if(o<3.4)h=Math.max(h,cy+.10-.05*o/3.4);else if(q.jamb&&o<4.1)h=Math.max(h,cy-.015);else if(o<3.9)h=Math.max(h,cy+.05-.35*(o-3.4)/.5)}
  if(RY)h=RY.lantaiR(x,z,y,h);
  for(const l of lantai){const dx=x-l.x,dz=z-l.z;if(dx*dx+dz*dz>1600)continue;const u=dx*l.c-dz*l.s,v=dx*l.s+dz*l.c;if(Math.abs(u)<l.hw&&Math.abs(v)<l.hl){const q=l.m?l.y+l.m*v:l.y;/* m: cerun tangga */if(q<y+1.2)h=Math.max(h,q)}}return h}
export function lokasiDekat(x,z){let b=UTAMA,bd=1e9;for(const k in LOKASI){const l=LOKASI[k],d=l.pusat?Math.hypot(x-l.w[0],z-l.w[1]):1e9;if(d<bd){bd=d;b=k}}return{id:b,d:bd}}
const JANGKAR=RW?RW.jangkar:UTR?[['kinta',-760,-560],['kinta',900,-800],['kinta',-2650,2350],['batumaung',-3745,-1400],['batumaung',-2400,-2400],['batumaung',-3000,-3600],['batumaung',-2600,-500],['batumaung',-4560,-3000]]:BOR?[['miri',-330,110],['miri',-300,-60],['miri',-600,60],['miri',-1300,900],['miri',-2700,1300],['miri',-2700,-2500],['miri',100,-2700],['miri',400,-900],['miri',1100,-1800],['bakun',330,760],['bakun',150,430],['bakun',-203,1238],['bakun',-841,1720],['bakun',-1508,1544],['batangai',-1467,2326],['batangai',-1250,2420],['batangai',-1860,2190],['kinabatangan',1750,-330],['kinabatangan',2262,-700],['kinabatangan',2560,-830],['semporna',2640,80],['semporna',2800,420],['semporna',2950,-1300],['semporna',2300,-2300],['semporna',2300,900],['semporna',2700,2500]]:[['temenggor',-820,-2080],['temenggor',-1100,-1500],['perak',-1330,-500],['perak',-1500,200],['perak',-2000,900],['sepetang',-2100,-380],['sepetang',-2600,-300],['sepetang',-2900,900],['sepetang',-2900,-1700],['kenyir',1050,-1800],['kenyir',1900,-1430],['tahan',150,-700],['tahan',430,60],['perak',620,800],['chini',1020,1080],['perak',1560,1370],['perak',2100,1520],['pantai',2650,560],['pantai',2750,-1200],['pantai',2800,1600],['pantai',2900,-300],['sepetang',-1500,2950],['pantai',1500,2950],['pantai',1500,-2950],['sepetang',-1500,-2950]];
// hentian: tempat turun di bandar dan R&R, ada kereta percuma. Gerbang: pintu keluar ke wilayah sebelah.
export const SEMUA_H={
 klcc:{wil:'utara',nama:'Kuala Lumpur (KLCC)',pendek:'Kuala Lumpur',negeri:'Wilayah Persekutuan',teks:'Pusat bandar sebenar: Menara Berkembar, Jalan Ampang, Bukit Bintang dan Jalan Tun Razak.'},
 ipohB:{wil:'utara',nama:'Bandar Ipoh',pendek:'Ipoh',negeri:'Perak',teks:'Bandar lama Ipoh di kelilingi bukit batu kapur. Tasik Kinta di sebelah barat.'},
 penangB:{wil:'utara',nama:'George Town',pendek:'George Town',negeri:'Pulau Pinang',teks:'Bandar warisan di pulau. Masuk melalui Jambatan Pulau Pinang.'},
 rnr:{wil:'utara',nama:'R&R Tapah',pendek:'R&R Tapah',negeri:'Perak',teks:'Hentian rehat Lebuh Raya E1: gerai makan, surau dan stesen minyak.',rr:1},
 kuantanB:{wil:'timur',nama:'Bandar Kuantan',pendek:'Kuantan',negeri:'Pahang',teks:'Ibu negeri Pahang di tepi Sungai Kuantan. Masjid Negeri dan Menara Kuantan 188.'},
 ktB:{wil:'timur',nama:'Kuala Terengganu',pendek:'K. Terengganu',negeri:'Terengganu',teks:'Bandar pesisir di muara Sungai Terengganu: Pasar Payang, Kampung Cina dan Masjid Abidin.'},
 rnrT:{wil:'timur',nama:'R&R Temerloh',pendek:'R&R Temerloh',negeri:'Pahang',teks:'Hentian rehat Lebuh Raya Pantai Timur: gerai makan, surau dan stesen minyak.',rr:1},
 melakaB:{wil:'selatan',nama:'Bandar Melaka',pendek:'Melaka',negeri:'Melaka',teks:'Bandar warisan dunia: Stadthuys, A Famosa, Menara Taming Sari dan Masjid Selat.'},
 jbB:{wil:'selatan',nama:'Johor Bahru',pendek:'Johor Bahru',negeri:'Johor',teks:'Bandar paling selatan di tanah besar, di tepi Selat Johor. Bangunan Sultan Ibrahim di atas bukit.'},
 rnrS:{wil:'selatan',nama:'R&R Machap',pendek:'R&R Machap',negeri:'Johor',teks:'Hentian rehat Lebuh Raya E2: gerai makan, surau dan stesen minyak.',rr:1},
 kuchingB:{wil:'sarawak',nama:'Bandar Kuching',pendek:'Kuching',negeri:'Sarawak',teks:'Ibu negeri Sarawak di tepi Sungai Sarawak. Bangunan DUN berbumbung emas, Jambatan Darul Hana dan tugu kucing.'},
 miriB:{wil:'sarawak',nama:'Bandar Miri',pendek:'Bandar Miri',negeri:'Sarawak',teks:'Bandar minyak pertama Malaysia. Telaga minyak Grand Old Lady di Canada Hill.'},
 rnrB:{wil:'sarawak',nama:'Hentian Rehat Sibu',pendek:'Rehat Sibu',negeri:'Sarawak',teks:'Hentian rehat Lebuhraya Pan Borneo. Jalan ini tiada tol.',rr:1},
 kkB:{wil:'sabah',nama:'Kota Kinabalu',pendek:'Kota Kinabalu',negeri:'Sabah',teks:'Ibu negeri Sabah di tepi laut. Menara Jam Atkinson dan Signal Hill.'},
 sandakanB:{wil:'sabah',nama:'Bandar Sandakan',pendek:'Bandar Sandakan',negeri:'Sabah',teks:'Bekas ibu negeri Borneo Utara di tepi Laut Sulu.'},
 rnrK:{wil:'sabah',nama:'Hentian Rehat Kundasang',pendek:'Kundasang',negeri:'Sabah',teks:'Hentian rehat Pan Borneo di kaki Gunung Kinabalu. Jalan ini tiada tol.',rr:1}};
export const SEMUA_G={
 gKL:{wil:'semenanjung',negeri:'Lebuh Raya E1',nama:'Gerbang E1 Kuala Lumpur',ke:['utara','gKLIA'],kota_:'KUALA LUMPUR',pusat:[-1180,2330],tuju:[-.2,1]},
 gIpoh:{wil:'semenanjung',negeri:'Lebuh Raya E1',nama:'Gerbang E1 Ipoh',ke:['utara','gPerak'],kota_:'IPOH',pusat:[-960,420],tuju:[1,.3]},
 gKuantan:{wil:'semenanjung',negeri:'Pahang',nama:'Gerbang Kuantan',ke:['timur','gPekan'],kota_:'KUANTAN',pusat:[1750,820],tuju:[0,1]},
 gKT:{wil:'semenanjung',negeri:'Terengganu',nama:'Gerbang Kuala Terengganu',ke:['timur','gKenyir'],kota_:'KUALA TERENGGANU',pusat:[1620,-1050],tuju:[1,0]},
 gMiri:{wil:'borneo',negeri:'Pan Borneo',nama:'Gerbang Bandar Miri',ke:['sarawak','gBakun'],kota_:'BANDAR MIRI',pusat:[-760,900],tuju:[-1,0]},
 gSandakan:{wil:'borneo',negeri:'Pan Borneo',nama:'Gerbang Pan Borneo Sabah',ke:['sabah','gKinabatangan'],kota_:'BANDAR SANDAKAN',pusat:[1500,-620],tuju:[-1,0]},
 gE8:{wil:'utara',negeri:'Lebuh Raya E8',nama:'Gerbang Karak',ke:['timur','gKarak'],kota_:'KUANTAN'},gE2:{wil:'utara',negeri:'Lebuh Raya E2',nama:'Gerbang Selatan E2',ke:['selatan','gSeremban'],kota_:'MELAKA'},
 gKarak:{wil:'timur',negeri:'Lebuh Raya E8',nama:'Gerbang Karak',ke:['utara','gE8'],kota_:'KUALA LUMPUR'},gKenyir:{wil:'timur',negeri:'Terengganu',nama:'Gerbang Tasik Kenyir',ke:['semenanjung','gKT'],kota_:'TASIK KENYIR'},gPekan:{wil:'timur',negeri:'Pahang',nama:'Gerbang Pekan',ke:['semenanjung','gKuantan'],kota_:'TASIK CHINI'},
 gSeremban:{wil:'selatan',negeri:'Lebuh Raya E2',nama:'Gerbang Seremban',ke:['utara','gE2'],kota_:'KUALA LUMPUR'},
 gBakun:{wil:'sarawak',negeri:'Sarawak',nama:'Gerbang Bakun',ke:['borneo','gMiri'],kota_:'TASIK BAKUN'},gSabah:{wil:'sarawak',negeri:'Sarawak',nama:'Gerbang Kuala Baram',ke:['sabah','gSarawak'],kota_:'KOTA KINABALU'},
 gSarawak:{wil:'sabah',negeri:'Sabah',nama:'Gerbang Papar',ke:['sarawak','gSabah'],kota_:'MIRI'},gKinabatangan:{wil:'sabah',negeri:'Sabah',nama:'Gerbang Kinabatangan',ke:['borneo','gSandakan'],kota_:'KINABATANGAN'},
 gKLIA:{wil:'utara',negeri:'Selangor',nama:'Gerbang KLIA',ke:['semenanjung','gKL'],kota_:'KLIA'},gPerak:{wil:'utara',negeri:'Perak',nama:'Gerbang Sungai Perak',ke:['semenanjung','gIpoh'],kota_:'SUNGAI PERAK'}};
for(const k in SEMUA_H){const w=SEMUA_H[k].wil;SEMUA_H[k].lap=w=='sarawak'?'miriA':w=='sabah'?'sandakan':'klia';SEMUA_H[k].id=k}
// mana-mana tempat yang boleh dituju pada peta
export const TEMPAT=k=>SEMUA[k]||SEMUA_H[k]||SEMUA_L[k];
const diWil=o=>Object.fromEntries(Object.entries(o).filter(e=>(e[1].id=e[0],e[1].wil==WIL)));
export const HENTIAN=diWil(SEMUA_H),GERBANG=diWil(SEMUA_G);if(!UTR)for(const k in GERBANG)GERBANG[k].pinggir=GERBANG[k].pusat;
export const SAMBUNG=RW?Object.fromEntries(JALAN.map(j=>[j[1],{}])):UTR?{sKinta:{},sBatu:{}}:{};
export const NOD={...LOKASI,...LAPANGAN,...HENTIAN,...GERBANG,...SAMBUNG};
export const hentiDekat=(x,z)=>{let b=null,bd=1e9;for(const k in HENTIAN){const l=HENTIAN[k],d=l.pusat?Math.hypot(x-l.pusat[0],z-l.pusat[1]):1e9;if(d<bd){bd=d;b=l}}return{l:b,d:bd}};// semua tempat yang disambung jalan raya
export function airDi(x,z){let s=0;const c=[0,0,0];let v=0,su=0,best=UTAMA,bw=0;for(const[k,a,b]of JANGKAR){const l=LOKASI[k],w=1/(((x-a)**2+(z-b)**2)/1e4+.4)**2;s+=w;c[0]+=l.air[0]*w;c[1]+=l.air[1]*w;c[2]+=l.air[2]*w;v+=l.nampak*w;su+=l.suhu*w;if(w>bw){bw=w;best=k}}return{warna:c.map(q=>q/s),nampak:v/s,suhu:su/s,id:best}}
// turapan di wilayah utara: jalan raya, kaki lima bandar dan petak R&R
export const diTurap=(x,z,y=1e9)=>!!RY&&(!!RY.diRaya(x,z,y)||topengDi(x,z,0)>.99);
// kawasan yang bukan hutan: bandar, lebuh raya dan tepinya. m: jidar tambahan
export const diBandar=(x,z,m=3)=>!!RY&&(!!RY.kotaDi(x,z,8)||!!RY.diRaya(x,z,1e9,0,m)||topengDi(x,z,0)>.99);
export const lautDi=(x,z)=>klem(-jarakPantai(x,z)/60+.2);

// ---------- tapak binaan kampung ----------
// Setiap binaan: tempat pilihan (x,z setempat; +z ke air), kotak [x0,x1,z0,z1] termasuk ruang berdiri di hadapannya, dan jidar.
// Tempat sebenar dicari pada tanah yang rata, jauh dari jalan raya dan tidak bertindih, kemudian tanahnya diratakan.
const BINAAN=[['minyak',9,-9,[-1,1.4,-.9,2.4],.8],['kedai',-17,-33,[-4.4,6.4,-3.6,5.2],1.2],['runcit',-29.5,-33,[-4,4,-3.4,5.2],1.2],['pasar',15,-31,[-3.2,5,-2.4,3.2],1.2],['wakaf',-9,-14,[-2.6,2.6,-2.6,2.6],1],['parkir',0,-46,[-7,7,-3.4,3.4],1],['khemah',22,-10,[-1.8,1.8,-1.8,1.8],.6],['rumah1',-37,-52,[-5.2,5.2,-5.2,5.2],1.5],['rumah2',35,-54,[-5.2,5.2,-5.2,5.2],1.5],['rumah3',-30,-12,[-5.2,5.2,-5.2,5.2],1.5],['tiang1',-9,-26,[-.4,1.2,-.4,.4],.4],['tiang2',9,-26,[-.4,1.2,-.4,.4],.4],['gerai',7.2,-20,[-1.7,1.7,-1.6,2.2],.7],['budaya',-20,-22,[-5.4,5.4,-4.4,4.8],1]];
const kotakT=[];// {x,z,c,s,u0,u1,v0,v1}
export function diTapak(x,z,m=.35){for(const t of KERAS){const dx=x-t.x,dz=z-t.z,R=t.hw+t.hl;if(dx>R||dx<-R||dz>R||dz<-R)continue;if(Math.abs(dx*t.c-dz*t.s)<t.hw&&Math.abs(dx*t.s+dz*t.c)<t.hl)return true}for(const t of kotakT){const dx=x-t.x,dz=z-t.z;if(dx*dx+dz*dz>200)continue;const u=dx*t.c-dz*t.s,v=dx*t.s+dz*t.c;if(u>t.u0-m&&u<t.u1+m&&v>t.v0-m&&v<t.v1+m)return true}return false}
function aturTapak(dJ){
  for(const id in LOKASI){const l=LOKASI[id],th=Math.atan2(-l.arah[0],-l.arah[1]),c=Math.cos(th),s=Math.sin(th),W=(x,z)=>[l.tebing[0]+x*c+z*s,l.tebing[1]-x*s+z*c];l.th=th;l.W=W;l.tapak={};kotakT.push({x:l.tebing[0],z:l.tebing[1],c,s,u0:-1.6,u1:1.6,v0:-12,v1:1});
    const J=[];for(const r of jalan)for(const p of r.p){const dx=p.x-l.tebing[0],dz=p.z-l.tebing[1],u=dx*c-dz*s,v=dx*s+dz*c;if(Math.abs(u)<75&&v>-115&&v<30)J.push([u,v])}
    // laluan ke jeti dan tempat bermula dibiarkan kosong
    const ada=[[-2.6,2.6,-36,4],[-4,-2,-11.5,-8.5]],Hs=new Map(),tg=(x,z)=>{const k=Math.round(x)*1000+Math.round(z);let h=Hs.get(k);if(h===undefined)Hs.set(k,h=tinggiDi(...W(Math.round(x),Math.round(z))));return h};
    const nilai=(x,z,K,m)=>{const x0=x+K[0],x1=x+K[1],z0=z+K[2],z1=z+K[3];if(z1>-5&&z<-6)return null;for(const a of ada)if(x0<a[1]+m&&x1>a[0]-m&&z0<a[3]+m&&z1>a[2]-m)return null;
      let a=1e9,b=-1e9,n=0,j=0;const nx=Math.max(1,Math.ceil((x1-x0)/2.5)),nz=Math.max(1,Math.ceil((z1-z0)/2.5));for(let i=0;i<=nx;i++)for(let q=0;q<=nz;q++){const h=tg(x0+(x1-x0)*i/nx,z0+(z1-z0)*q/nz);if(h<a)a=h;if(h>b)b=h;n++;j+=h}if(a<1.5)return null;
      for(const p of J){const dx=Math.max(x0-p[0],0,p[0]-x1),dz=Math.max(z0-p[1],0,p[1]-z1);if(dx*dx+dz*dz<33)return null}return{beza:b-a,y:j/n}};
    const D=[];for(const[n,px,pz,K,m]of id=='batangai'?[...BINAAN.slice(0,-1),['budayaL',-20,-24,[-9.3,9.3,-4.4,5],1],BINAAN[BINAAN.length-1]]:BINAAN){let t=null,ts=1e9;if(n=='budaya'&&l.tapak.budaya)continue;for(let z=-60;z<=-6;z++)for(let x=-46;x<=46;x++){const d=n=='budaya'?Math.min(Math.hypot(x-px,z-pz),Math.hypot(x-25,z+24)+4):Math.hypot(x-px,z-pz);if(d>=ts||n=='rumah2'&&x<8)continue;const q=nilai(x,z,K,m);if(!q)continue;const e=d+Math.max(0,q.beza-.12)*16;if(e<ts){ts=e;t={x,z,...q}}}
      if(n=='khemah'||n=='minyak'){const q=nilai(px,pz,K,m);if(q&&q.beza<.2)t={x:px,z:pz,...q}}
      if(!t||n.startsWith('rumah')&&t.beza>1.6)continue;l.tapak[n]=[t.x,t.z];if(n=='budayaL'){l.tapak.budaya=l.tapak[n];l.tapakL=true}const B=[t.x+K[0],t.x+K[1],t.z+K[2],t.z+K[3]];ada.push(B);const w=W(t.x,t.z);kotakT.push({x:w[0],z:w[1],c,s,u0:K[0],u1:K[1],v0:K[2],v1:K[3]});if(t.beza>.1)D.push([B,Math.max(2.1,t.y)]);
      // laluan masuk dari jalan raya ke tempat letak kenderaan dibiarkan kosong
      if(n=='parkir'){let b=null,bd=1e9;for(const p of J){const d=Math.hypot(p[0]-t.x,p[1]-t.z);if(d<bd){bd=d;b=p}}if(b)for(let k=0;k<=bd;k+=2.5){const x=t.x+(b[0]-t.x)*k/bd,z=t.z+(b[1]-t.z)*k/bd;ada.push([x-2,x+2,z-2,z+2])}}}
    // ratakan tanah di bawah binaan, memudar di sekelilingnya dan tidak menyentuh jalan raya
    for(let j=Math.floor((l.tebing[1]-125+H)/SEL);j<(l.tebing[1]+125+H)/SEL;j++)for(let i=Math.floor((l.tebing[0]-125+H)/SEL);i<(l.tebing[0]+125+H)/SEL;i++){if(i<0||j<0||i>=N||j>=N)continue;const dx=i*SEL-H-l.tebing[0],dz=j*SEL-H-l.tebing[1],u=dx*c-dz*s,v=dx*s+dz*c,k=j*N+i;let sw=0,sy=0,mw=0;for(const[b,y]of D){const d=Math.hypot(Math.max(b[0]-u,0,u-b[1]),Math.max(b[2]-v,0,v-b[3])),w=1-licin(3.6,11,d);if(w<=0)continue;const g=w**4+1e-6;sw+=g;sy+=g*y;mw=Math.max(mw,w)}if(mw>0){tinggi[k]=campur(tinggi[k],sy/sw,mw*licin(4.5,8.5,dJ[k]));if(mw>.6)topeng[k*4+1]=1}}
    // papan nama: di tepi setiap jalan masuk, di luar bahu jalan, menghadap kenderaan yang datang
    l.papan=[];for(const r of jalan){if(r.a!=id&&r.b!=id)continue;const P=r.a==id?r.p:r.p.slice().reverse();let L=0,t=null,ts=1e9;for(let i=1;i<P.length-1&&L<95;i++){const p=P[i];L+=Math.hypot(p.x-P[i-1].x,p.z-P[i-1].z);if(L<12||p.jamb||p.naik)continue;const a=P[i+1].x-P[i-1].x,b=P[i+1].z-P[i-1].z,q=Math.hypot(a,b)||1,tx=a/q,tz=b/q;
        for(const e of[1,-1]){/* e=1: sebelah kiri bagi yang datang menuju kampung */const x=p.x-tz*7.3*e,z=p.z+tx*7.3*e,h=tinggiDi(x,z);let ok=h>1&&Math.abs(h-p.y)<1.3&&!diTapak(x,z,3.2);for(const f of[-2.4,0,2.4]){const X=x-tz*f,Z=z+tx*f;if(!ok)break;if(Math.abs(tinggiDi(X,Z)-h)>.7)ok=false;for(const g of jalan)for(const w of g.p)if((w.x-X)**2+(w.z-Z)**2<4.6*4.6){ok=false;break}}
          if(!ok||l.papan.some(o=>Math.hypot(o.x-x,o.z-z)<30))continue;const v=L+Math.abs(h-p.y)*14+(e<0?14:0);if(v<ts){ts=v;t={x,z,y:h,yaw:Math.atan2(tx,tz)}}}}if(t){l.papan.push(t);kotakT.push({x:t.x,z:t.z,c:Math.cos(t.yaw),s:Math.sin(t.yaw),u0:-2.2,u1:2.2,v0:-.4,v1:.4})}}
  }}

// ---------- taman perumahan dan pekan: tapak rata dicari di tepi jalan raya berhampiran kampung
export const PEKAN=[],TANAM=[],KERAS=[];// TANAM: pokok yang ditanam [x,z,jenis,skala]
const RANCANG=UTR?[]:BOR?[['miri','taman',74,62],['semporna','kampung',78,58],['bakun','pekan',78,62]]:[['pantai','taman',74,62],['chini','kampung',78,58],['perak','pekan',78,62],['sepetang','kampung',78,58]];
const MASUK={ppr:()=>[[2,8]],taman:w=>[[w/2-8,w/2-2]],pekan:()=>[[-27,-20],[24,31]],kampung:()=>[[-4,2]]};
function aturBandar(dJ){const jarak=5;
  for(const[id,jenis,x,z,w,d,y]of RW?.pekan||[]){const l=LOKASI[id];PEKAN.push({id,jenis,w,d,jarak,x,z,th:0,c:1,s:0,y,beza:0,L:0,nama:l.nama.toUpperCase(),masuk:MASUK[jenis](w),W:(u,v)=>[x+u,z+v],np:[-60,40,-14,60]});for(let j=Math.ceil((z-d/2+H)/SEL);j<=(z+d/2+H)/SEL;j++)for(let i=Math.ceil((x-w/2+H)/SEL);i<=(x+w/2+H)/SEL;i++){const k=j*N+i;tinggi[k]=y-.03;topeng[k*4+1]=3}}
  for(const[id,jenis,w,d]of RANCANG){const l=LOKASI[id];let b=null,bs=1e9;for(const q of jalan){if(q.a!=id&&q.b!=id)continue;const P=q.a==id?q.p:q.p.slice().reverse();let L=0;for(let i=1;i<P.length-12;i++){const p=P[i];L+=Math.hypot(p.x-P[i-1].x,p.z-P[i-1].z);if(L<30)continue;if(L>430)break;if(p.jamb||p.naik)continue;const a=P[Math.min(P.length-1,i+8)],c=P[Math.max(0,i-8)],n=Math.hypot(a.x-c.x,a.z-c.z),tx=(a.x-c.x)/n,tz=(a.z-c.z)/n;
      let bk=0;for(let k=-9;k<10;k++){const o=P[i+k];if(o)bk=Math.max(bk,Math.abs((o.x-p.x)*-tz+(o.z-p.z)*tx))}if(bk>2.2)continue;
      for(const s of[1,-1]){const nx=-tz*s,nz=tx*s;let lo=1e9,hi=-1e9,ok=1;for(let u=-w/2-2;u<=w/2+2&&ok;u+=4)for(let v=3.4+jarak;v<=d+10;v+=4){const x=p.x+tx*u+nx*v,z=p.z+tz*u+nz*v,h=tinggiDi(x,z),j=jalanDi(x,z);lo=Math.min(lo,h);hi=Math.max(hi,h);if(h<1.2||j&&j.d<6||Math.hypot(x-l.tebing[0],z-l.tebing[1])<82||diLap(x,z,30)||LOKASI[id].papan.some(o=>Math.hypot(o.x-x,o.z-z)<5)){ok=0;break}}if(!ok)continue;const e=hi-lo+Math.abs(a.y-c.y)*1.5+L*.012+bk;if(e<bs){bs=e;b={p,nx,nz,y:p.y,beza:hi-lo,L}}}}}
    if(!b)continue;const R=3.4+jarak+d/2,x=b.p.x+b.nx*R,z=b.p.z+b.nz*R,th=Math.atan2(-b.nx,-b.nz),c=Math.cos(th),s=Math.sin(th);const o={id,jenis,w,d,jarak,x,z,th,c,s,y:b.y-.02,beza:b.beza,L:b.L,nama:l.nama.replace(/^(Tasik|Sungai|Laut|Kuala) /,'').toUpperCase(),masuk:MASUK[jenis](w),W:(u,v)=>[x+u*c+v*s,z-u*s+v*c]};PEKAN.push(o);
    const Q=Math.hypot(w,d)/2+44;for(let j=Math.floor((z-Q+H)/SEL);j<(z+Q+H)/SEL;j++)for(let i=Math.floor((x-Q+H)/SEL);i<(x+Q+H)/SEL;i++){if(i<0||j<0||i>=N||j>=N)continue;const dx=i*SEL-H-x,dz=j*SEL-H-z,u=dx*c-dz*s,v=dx*s+dz*c,k=j*N+i,e=Math.hypot(Math.max(Math.abs(u)-w/2,0),Math.max(Math.abs(v)-d/2,0)),q=Math.abs(tinggi[k]-o.y),g=1-licin(5,Math.min(40,12+q*2.4),e);if(g<=0)continue;tinggi[k]=campur(tinggi[k],o.y-.03,g*licin(3.5,7,dJ[k]));if(e<7)topeng[k*4+1]=3}}}

export async function binaDunia(kemajuan){
  const nafas=()=>new Promise(r=>setTimeout(r));if(BOR)await muatBorneo();if(UTR){RY=await import('./raya.js');await RY.rancang()}
  // 1. jarak ke sungai
  const D=jarakSungai,dalamS=new Float32Array(N*N);
  for(const s of SUNGAI){const p=lengkung(s.t,6);s.p=p;p.forEach(([x,z],q)=>{const l=s.l*(.85+.3*hingar(q/22,s.l)),R=l+215,i0=Math.max(0,Math.ceil((x-R+H)/SEL)),i1=Math.min(N-1,(x+R+H)/SEL|0),j0=Math.max(0,Math.ceil((z-R+H)/SEL)),j1=Math.min(N-1,(z+R+H)/SEL|0);
      for(let j=j0;j<=j1;j++){const dz=j*SEL-H-z;for(let i=i0;i<=i1;i++){const dx=i*SEL-H-x,k=j*N+i,L=D[k]+l;if(L<=0)continue;const d2=dx*dx+dz*dz;if(d2<L*L){D[k]=Math.sqrt(d2)-l;dalamS[k]=s.d}}}})
    await nafas()}
  kemajuan(.15,'Mengalirkan sungai');await nafas();
  // 2. ketinggian asas
  for(let j=0;j<N;j++){const z=j*SEL-H;for(let i=0;i<N;i++){const k=j*N+i;sungD=dalamS[k];tinggi[k]=asas(i*SEL-H,z,D[k])}if(j%96==0){kemajuan(.15+.6*j/N,UTR?'Membina Lebuh Raya '+(RW?RW.kod=='AH150'?'Pan Borneo':RW.kod:'E1'):BOR?'Mengangkat Gunung Kinabalu':'Mengangkat Banjaran Titiwangsa');await nafas()}}
  const T=tinggi,hN=(x,z)=>T[klem(Math.round((z+H)/SEL),0,N-1)*N+klem(Math.round((x+H)/SEL),0,N-1)];
  // 3. perkampungan di tebing
  for(const id in LOKASI){const l=LOKASI[id],q=Math.hypot(...l.d),dx=l.d[0]/q,dz=l.d[1]/q;let[x,z]=l.w,n=0;
    while(hN(x,z)>-1&&n++<60){x-=dx*4;z-=dz*4}n=0;
    while(n++<400&&!(hN(x,z)>.2&&hN(x+dx*10,z+dz*10)>.2&&hN(x+dx*26,z+dz*26)>.2)){x+=dx*2;z+=dz*2}
    l.tebing=[x,z];l.arah=[dx,dz];l.w=[x-dx*30,z-dz*30];l.pusat=[x+dx*36,z+dz*36];
    const R=110,i0=Math.floor((x-R+H)/SEL),j0=Math.floor((z-R+H)/SEL),m=Math.ceil(2*R/SEL);
    for(let j=j0;j<j0+m;j++)for(let i=i0;i<i0+m;i++){if(i<0||j<0||i>=N||j>=N)continue;const px=i*SEL-H,pz=j*SEL-H,u=(px-x)*dx+(pz-z)*dz,v=(px-x)*-dz+(pz-z)*dx,k=j*N+i;
      if(u>=-6){const r=Math.hypot((u-34)/1.15,v),w=1-licin(38,82,r);T[k]=campur(T[k],Math.min(2.3,.15+Math.max(0,u+3)*.3),w);if(w>.5)topeng[k*4+1]=1}
      else if(Math.abs(v)<34&&u>-60){const w=(1-licin(14,34,Math.abs(v)))*(1-licin(40,60,-u));T[k]=campur(T[k],Math.min(T[k],-Math.min(l.dalam*.55,(-u)*.13)),w)}}}
  // 3a. wilayah utara: rangkaian jalan bertingkat dan pelan bandar sebenar
  if(UTR){RY.kiraProfil(hN);RY.binaRangkaian();RY.ratakan();if(RW)for(const k in SAMBUNG)SAMBUNG[k].pusat=SAMBUNG[k].pinggir=[RY.SAMB[k].x,RY.SAMB[k].z];else{SAMBUNG.sKinta.pusat=SAMBUNG.sKinta.pinggir=[-800,-900];SAMBUNG.sBatu.pusat=SAMBUNG.sBatu.pinggir=[-3745,-1740]}RY.aturHentian(HENTIAN,GERBANG);await nafas()}
  // 3b. tapak lapangan terbang: diratakan (termasuk tambakan di tepi laut), memudar di sekeliling
  for(const id in LAPANGAN){const l=LAPANGAN[id],a=[];for(let u=-40;u<=LAP.u;u+=20)for(let v=-LAP.v;v<=LAP.v;v+=20)a.push(Math.max(2.6,hN(...l.W(u,v))));a.sort((p,q)=>p-q);l.y=klem(a[a.length>>1],3.2,60);const R=LAP.v+LAP.u+150,i0=Math.max(0,Math.floor((l.c[0]-R+H)/SEL)),i1=Math.min(N-1,Math.ceil((l.c[0]+R+H)/SEL)),j0=Math.max(0,Math.floor((l.c[1]-R+H)/SEL)),j1=Math.min(N-1,Math.ceil((l.c[1]+R+H)/SEL));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const[u,v]=l.ke(i*SEL-H,j*SEL-H),d=Math.hypot(Math.max(-45-u,0,u-LAP.u),Math.max(Math.abs(v)-LAP.v,0)),k=j*N+i;if(d>170)continue;const e=T[k]-l.y,w=1-licin(6,e<0?Math.min(150,24-e*3):klem(e*2.6,40,165),d);if(w>0){T[k]=campur(T[k],l.y,w)}if(d<14)topeng[k*4+1]=2}}
  kemajuan(.78,'Membina jalan raya');await nafas();
  // 4. jalan raya: A* pada grid 48 m
  const G=48,M=SAIZ/G|0,kos=new Float32Array(M*M),tg=new Float32Array(M*M);
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const x=(i+.5)*G-H,z=(j+.5)*G-H,h=hN(x,z);let air=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(hN(x+a*16,z+b*16)<.6)air++;tg[j*M+i]=h;kos[j*M+i]=diLap(x,z,30)?60:air?6+air*3:1}
  const laluan=(A,B)=>{const s=((A[1]+H)/G|0)*M+((A[0]+H)/G|0),t=((B[1]+H)/G|0)*M+((B[0]+H)/G|0),g=new Float32Array(M*M).fill(1e9),pr=new Int32Array(M*M).fill(-1),done=new Uint8Array(M*M);g[s]=0;const buka=[[0,s]];
    while(buka.length){let bi=0;for(let i=1;i<buka.length;i++)if(buka[i][0]<buka[bi][0])bi=i;const[,c]=buka[bi];buka[bi]=buka[buka.length-1];buka.pop();if(done[c])continue;done[c]=1;if(c==t)break;const cx=c%M,cz=c/M|0;
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const nx=cx+a,nz=cz+b;if(nx<1||nz<1||nx>=M-1||nz>=M-1)continue;const q=nz*M+nx,L=a&&b?1.414:1,sl=Math.abs(tg[q]-tg[c])/(G*L),w=g[c]+L*(kos[q]*(kos[c]<2&&kos[q]>2?1.6:1)+sl*sl*220+tg[q]*.004);if(w<g[q]){g[q]=w;pr[q]=c;buka.push([w+Math.hypot(nx-t%M,nz-(t/M|0))*.9,q])}}}
    const o=[];for(let c=t;c!=-1&&c!=s;c=pr[c])o.push([(c%M+.5)*G-H,((c/M|0)+.5)*G-H]);return o.reverse()};
  const pinggir=l=>l.pinggir||[l.pusat[0]+l.arah[0]*34,l.pusat[1]+l.arah[1]*34];
  for(const[a,b]of JALAN){const A=NOD[a],B=NOD[b],pa=pinggir(A),pb=pinggir(B),luarL=l=>l.W(LAP.u+62,0);let r=laluan(A.kota?luarL(A):pa,B.kota?luarL(B):pb).slice(1,-1);r=r.filter(q=>!diLap(...q,40));if(A.kota)r.unshift(A.W(LAP.u+34,0));if(B.kota)r.push(B.W(LAP.u+34,0));r=[pa,...r,pb];
    for(let k=0;k<2;k++)r=r.map((p,i)=>i<1||i>r.length-2?p:[(r[i-1][0]+2*p[0]+r[i+1][0])/4,(r[i-1][1]+2*p[1]+r[i+1][1])/4]);
    const t=lengkung(r,4).map(([x,z])=>({x,z,h:hN(x,z)}));
    let y=t.map(p=>Math.max(2.3,p.h+.1));for(let k=0;k<34;k++){const n=y.slice();for(let i=1;i<y.length-1;i++){let s=0,c=0;for(let w=-7;w<8;w++)if(y[i+w]!==undefined){s+=y[i+w];c++}n[i]=s/c}y=n}
    y=y.map((v,i)=>{const e=Math.min(i,y.length-1-i);return campur(Math.max(2.35,t[e==i?0:t.length-1].h+.1),v,licin(0,12,e))});t.forEach((p,i)=>{p.y=y[i];let air=0;for(let w=-2;w<3;w++)if(t[i+w]&&t[i+w].h<.5)air++;p.jamb=air>0;p.dekatAir=0});
    // naikkan jambatan
    for(let i=0;i<t.length;i++)if(t[i].jamb)for(let w=-22;w<=22;w++)if(t[i+w])t[i+w].naik=Math.max(t[i+w].naik||0,licin(22,2,Math.abs(w)));t.forEach(p=>{if(p.naik)p.y=Math.max(p.y,2.3+p.naik*2.3)});
    jalan.push({a,b,p:t})}
  const beratJ=new Float32Array(N*N),yJ=new Float32Array(N*N),dJ=new Float32Array(N*N).fill(99);
  for(const r of jalan)r.p.forEach(p=>{const key=Math.floor(p.x/16)*4096+Math.floor(p.z/16);(petiJalan.get(key)||petiJalan.set(key,[]).get(key)).push(p);
    if(p.jamb)return;const R=30,i0=Math.ceil((p.x-R+H)/SEL),j0=Math.ceil((p.z-R+H)/SEL);for(let j=j0;j<j0+R*2/SEL;j++)for(let i=i0;i<i0+R*2/SEL;i++){if(i<0||j<0||i>=N||j>=N)continue;const k=j*N+i,d=Math.hypot(i*SEL-H-p.x,j*SEL-H-p.z);if(d>R)continue;const w=Math.exp(-d*d/60);beratJ[k]+=w;yJ[k]+=w*p.y;if(d<dJ[k])dJ[k]=d}});
  for(let k=0;k<N*N;k++)if(dJ[k]<30&&T[k]>.3){T[k]=campur(yJ[k]/Math.max(beratJ[k],1e-9)-.12,T[k],licin(6.5,30,dJ[k]))}
  for(const id in LAPANGAN){const l=LAPANGAN[id],R=80,i0=Math.floor((l.pusat[0]-R+H)/SEL),j0=Math.floor((l.pusat[1]-R+H)/SEL),n=2*R/SEL;for(let j=j0;j<=j0+n;j++)for(let i=i0;i<=i0+n;i++){const[u,v]=l.ke(i*SEL-H,j*SEL-H);if(u<100||i<0||j<0||i>=N||j>=N)continue;const k=j*N+i;T[k]=campur(l.y,T[k],licin(191,232,u)*(Math.abs(v)<60?1:0)+(Math.abs(v)<60?0:1))}}
  // tempat dua jalan bertindih: ikut aras tanah yang telah diratakan supaya jalan tidak terapung
  for(const r of jalan){const P=r.p;for(const p of P)if(!p.jamb&&!p.naik){const h=tinggiDi(p.x,p.z)+.12;if(Math.abs(p.y-h)>.12)p.y=h}for(let k=0;k<2;k++){const n=P.map((p,i)=>i&&i<P.length-1&&!p.jamb?(P[i-1].y+2*p.y+P[i+1].y)/4:p.y);P.forEach((p,i)=>p.y=Math.max(n[i],p.jamb?p.y:p.naik?Math.max(p.y,tinggiDi(p.x,p.z)+.06):tinggiDi(p.x,p.z)+.06))}}
  for(const r of jalan)r.p.forEach((p,i)=>{const a=r.p[Math.max(0,i-1)],b=r.p[Math.min(r.p.length-1,i+1)],l=Math.hypot(b.x-a.x,b.z-a.z)||1;p.tx=(b.x-a.x)/l;p.tz=(b.z-a.z)/l;p.gy=(b.y-a.y)/l;p.sbl=r.p[i-1];p.lps=r.p[i+1]});
  aturTapak(dJ);aturBandar(dJ);
  kemajuan(.88,'Menanam hutan hujan');await nafas();
  // 5. topeng permukaan
  
  for(let j=0;j<N;j++){const z=j*SEL-H;for(let i=0;i<N;i++){const k=j*N+i,x=i*SEL-H,h=T[k],k4=k*4,kg=topeng[k4+1];const dc=jarakPantai(x,z),bakau=bakauDi(x,z);
      const l=i&&j&&i<N-1&&j<N-1?Math.hypot(T[k+1]-T[k-1],T[k+N]-T[k-N])/(2*SEL):0;
      if(UTR&&RY.topengK(k,topeng))continue;
      topeng[k4]=255*Math.max(licin(9,5,dJ[k]),kg==1?.75*licin(-.35,.35,hingar(x/14,z/14)):0);
      let f=licin(-.42,-.12,fbm(x/190+7,z/190,3));if(bakau&&h<3.2)f=1;f*=licin(.35,1.1,h)*licin(8,13,dJ[k])*(kg?0:1)*licin(1.7,1.25,l);if(!bakau)f*=licin(12,50,dc);if(UTR)f*=RY.bersihR(k);
      if(f>0)f*=1-zonBersih(x,z);topeng[k4+1]=255*f;
      if(kg==2){const L=diLap(x,z,30),q=L?L.ke(x,z):[0,0],av=Math.abs(q[1]);topeng[k4]=Math.max(topeng[k4],av<304&&q[0]>-19&&q[0]<19||av<88&&q[0]>57&&q[0]<118||av<44&&q[0]>=118&&q[0]<175||av<201&&q[0]>38&&q[0]<54?255:0);topeng[k4+1]=topeng[k4+2]=topeng[k4+3]=0;continue}
      const tahan=licin(70,20,D[k])*(jeramDi(x,z)?1:0);
      topeng[k4+2]=bakau?0:255*Math.max(licin(90,30,Math.abs(dc))*(BOR||x>0||Math.abs(z)>1500?1:.3),dc<0?(BOR||x>0?1:.25):0,tahan*.5);
      topeng[k4+3]=255*klem(licin(1.2,1.8,l)+tahan*.3*klem(hingar(x/17,z/17)))}if(j%200==0)await nafas()}
  if(UTR)RY.sediaKota();
  // gerbang E1 di Semenanjung: di hujung jalan cabang
  if(!UTR)for(const k in GERBANG){const g=GERBANG[k],r=jalan.find(r=>r.b==k);if(!r)continue;const P=r.p,e=P.at(-1),f=P.at(-9),yaw=Math.atan2(e.x-f.x,e.z-f.z);g.p={x:e.x,z:e.z,yaw};g.pusat=g.pinggir=[e.x,e.z];g.th=g.hadap=yaw+Math.PI}
  for(const k in GERBANG){const g=GERBANG[k],p=g.p;if(!p)continue;const j=p.j||1.5;/* lorong masuk, 44 m sebelum gerbang */const q=UTR?RY.ruasDekat(p.x-Math.sin(p.yaw)*44-Math.cos(p.yaw)*j,p.z-Math.cos(p.yaw)*44+Math.sin(p.yaw)*j):null;g.mula=[p.x-Math.sin(p.yaw)*44-Math.cos(p.yaw)*j,p.z-Math.cos(p.yaw)*44+Math.sin(p.yaw)*j];if(!UTR){const P=jalan.find(r=>r.b==k).p,a=P.at(-12),b=P.at(-13);g.hadap=Math.atan2(b.x-a.x,b.z-a.z);g.mula=[a.x+Math.cos(g.hadap)*1.5,a.z-Math.sin(g.hadap)*1.5]}else if(q){const c=RY.pada(q.e,q.s,{}),s=c.dx*Math.sin(g.hadap)+c.dz*Math.cos(g.hadap)<0?-1:1;g.hadap=Math.atan2(c.dx*s,c.dz*s)}}
  kemajuan(1,'Dunia siap')}
