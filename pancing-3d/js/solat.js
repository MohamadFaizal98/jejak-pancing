// solat.js — waktu solat mengikut jam sebenar Malaysia (UTC+8) dan zon setiap kawasan, serta azan.
// Formula: Subuh dan Isyak matahari 18° di bawah ufuk, Asar mazhab Syafii. Pemalar setiap zon disuaikan dengan jadual rasmi e-Solat JAKIM 2026 (beza paling banyak lebih kurang satu minit).
import * as D from './dunia.js';
const ZON={PNG01:['Pulau Pinang',5.35,100.3,[1.1,-1.7,2,1,1.1,1.1]],PRK01:['Tapah dan Tanjung Malim',4,101.3,[1.4,-1.9,2.5,1.4,1.4,1.5]],WLY01:['Kuala Lumpur dan Putrajaya',3.15,101.7,[1.9,-.8,2.8,1.9,2,2]],PHG02:['Kuantan dan Pekan',3.1,103.2,[2.1,1.2,3.3,2.0,2.1,2.1]],PRK02:['Kuala Kangsar dan Ipoh',4.45,101,[1.7,-2.4,2.7,1.8,1.7,1.7]],TRG03:['Hulu Terengganu',5,102.9,[1.9,1,3.1,2,2,1.9]],PRK06:['Taiping dan Kuala Sepetang',5.15,100.7,[1.8,-1.5,2.9,2,1.8,1.8]],PHG03:['Jerantut dan Temerloh',3.45,102.3,[1.2,.2,2.3,1.1,1.2,1.2]],PRK04:['Temenggor dan Belum',5.5,101.35,[1.2,-2.1,2.1,1.2,1.2,1.2]],SGR01:['Sepang dan Petaling',3.4,101.6,[1.5,-1.6,2.4,1.4,1.5,1.5]],TRG01:['Kuala Terengganu dan Marang',5.3,103.15,[1.2,.2,2.3,1.2,1.3,1.2]],MLK01:['Seluruh Melaka',2.25,102.25,[1.6,.6,2.6,1.7,1.6,1.6]],JHR02:['Johor Bahru dan Kota Tinggi',1.6,103.75,[1.3,.3,2.5,1.4,1.4,1.4]],JHR03:['Kluang dan Pontian',1.75,103.4,[1.3,.3,2.4,1.4,1.2,1.3]],SWK08:['Kuching dan Bau',1.55,110.3,[2.7,1.6,3.7,2.7,2.7,2.6]],SWK04:['Sibu dan Kanowit',2.2,112,[1.7,.7,2.7,1.8,1.7,1.8]],SBH07:['Kota Kinabalu dan Ranau',5.95,116.3,[2,1,3,2,2,1.9]],SWK02:['Miri dan Marudi',3.8,114,[1.7,.7,2.7,1.6,1.6,1.6]],SWK06:['Sri Aman dan Lubok Antu',1.7,111.6,[2.5,1.5,3.5,2.4,2.3,2.4]],SWK03:['Belaga dan Bintulu',3,113.5,[3,2,4.1,3,3,3]],SBH01:['Sandakan dan Kinabatangan',5.6,118.1,[1.7,.8,2.7,1.8,1.7,1.7]],SBH03:['Semporna dan Lahad Datu',4.95,118.4,[.8,-.1,1.9,.9,.9,.8]]};
const DI={ktB:'TRG01',marang:'TRG01',kuantanB:'PHG02',cherating:'PHG02',rnrT:'PHG03',melakaB:'MLK01',klebang:'MLK01',jbB:'JHR02',kukup:'JHR03',rnrS:'JHR03',kuchingB:'SWK08',santubong:'SWK08',rnrB:'SWK04',miriB:'SWK02',bunut:'SWK02',rait:'SWK02',kkB:'SBH07',moroli:'SBH07',rnrK:'SBH07',sandakanB:'SBH01',simsim:'SBH01',kinta:'PRK02',ipohB:'PRK02',batumaung:'PNG01',penangB:'PNG01',klcc:'WLY01',rnr:'PRK01',chini:'PHG02',pantai:'PHG02',perak:'PRK02',kenyir:'TRG03',sepetang:'PRK06',tahan:'PHG03',temenggor:'PRK04',klia:'SGR01',miri:'SWK02',miriA:'SWK02',batangai:'SWK06',bakun:'SWK03',kinabatangan:'SBH01',sandakan:'SBH01',semporna:'SBH03'};
export const NAMA=['Subuh','Syuruk','Zohor','Asar','Maghrib','Isyak'];
const R=Math.PI/180,HARI=864e5,GMT8=288e5;
function matahari(h){const g=(357.529+.98560028*h)*R,q=280.459+.98564736*h,L=(q+1.915*Math.sin(g)+.020*Math.sin(2*g))*R,e=(23.439-3.6e-7*h)*R,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15;let t=q/15-ra;t=((t+12)%24+24)%24-12;return[Math.asin(Math.sin(e)*Math.sin(L)),t]}
const CAC=new Map();
// enam waktu (ms sejak 1970) bagi hari Malaysia yang mengandungi t
export function waktuSolat(id,t=Date.now()){const zk=DI[id]||'SGR01',n=Math.floor((t+GMT8)/HARI),k=zk+n;let w=CAC.get(k);if(w)return w;const[nama,lat,lon,o]=ZON[zk],f=lat*R,h0=n-10957.5,di=h=>matahari(h0+(h-8)/24),tengah=h=>20-lon/15-di(h)[1],sudut=(a,h)=>{const d=di(h)[0],c=(Math.sin(a*R)-Math.sin(f)*Math.sin(d))/(Math.cos(f)*Math.cos(d));return Math.acos(Math.max(-1,Math.min(1,c)))/R/15},as=Math.atan(1/(1+Math.tan(Math.abs(f-di(16)[0]))))/R;
  const J=[tengah(6)-sudut(-18,6),tengah(7)-sudut(-.8333,7),tengah(13),tengah(16)+sudut(as,16),tengah(19)+sudut(-.8333,19),tengah(20)+sudut(-18,20)];w=J.map((h,i)=>n*HARI-GMT8+Math.round(h*60+o[i])*6e4);w.zon=nama;if(CAC.size>40)CAC.clear();CAC.set(k,w);return w}
// 7.05 pagi
export const jam12=t=>{const d=new Date(t+GMT8),h=d.getUTCHours(),m=String(d.getUTCMinutes()).padStart(2,'0');return`${h%12||12}.${m} ${h<12?'pagi':h<14?'tengah hari':h<19?'petang':'malam'}`};
export const jamMalaysia=(t=Date.now())=>((t+GMT8)%HARI)/36e5;
const LAMA=12*6e4;
export class Solat{
  constructor(G){this.G=G;this.t=0;this.masa=()=>Date.now();this.lalu=null;this.S=[]}
  id(){const p=this.G.pl.p,q=D.lapDekat(p.x,p.z);if(q.d<400)return q.l.id;const h=D.hentiDekat(p.x,p.z),l=D.lokasiDekat(p.x,p.z);return h.l&&h.d<l.d?h.l.id:l.id}
  hariIni(){return waktuSolat(this.id(),this.masa())}
  // waktu seterusnya selepas sekarang
  lepas(){const t=this.masa(),id=this.id();for(const w of[waktuSolat(id,t),waktuSolat(id,t+HARI)])for(let i=0;i<6;i++)if(i!=1&&w[i]>t)return{n:NAMA[i],t:w[i],zon:w.zon}}
  // indeks waktu yang baru masuk (dalam tempoh 12 minit), atau -1: penduduk pergi ke surau
  get jemaah(){return this.kini??-1}
  kemas(dt){this.t-=dt;this.laras();if(this.t>0)return;this.t=1;const G=this.G;if(!G.pl||G.babak){this.kini=-1;return}const now=this.masa(),w=this.hariIni();let k=-1;for(let i=0;i<6;i++)if(i!=1&&now>=w[i]&&now-w[i]<LAMA)k=i;this.kini=k;const n=k<0?null:k+':'+Math.floor((w[k]+GMT8)/HARI);if(n&&n!=this.lalu&&!G.menuBuka){this.lalu=n;if(now-w[k]<9e4||this.main0){this.umum(k,w)}}}
  umum(k,w){const G=this.G;G.ui.pesan(`Telah masuk waktu ${NAMA[k]} bagi ${w.zon} dan kawasan sekitarnya (${jam12(w[k])}).`,8);if(G.tetap.azan!==false&&k)this.azan()}
  // surau terdekat; tanpa surau berhampiran azan kedengaran sayup dari jauh
  jauhSurau(){const p=this.G.pl.p;let d=1e9;for(const o of[...D.PEKAN,...Object.values(D.LAPANGAN)])if(o.surau)d=Math.min(d,Math.hypot(o.surau[0]-p.x,o.surau[1]-p.z));return d}
  // rakaman dipecah kepada sembilan bahagian supaya ingatan telefon tidak penuh
  async azan(){const B=this.G.bunyi;if(this.main||!B.a)return;const A=B.a,tk=this.main={g:A.createGain(),n:0};tk.g.gain.value=0;tk.g.connect(B.m);if(B.bas?.seram)B.bas.seram.gain.value=0;let t0=0;const muat=async i=>{const r=await fetch(new URL(`../aset/bunyi/azan/${i}.mp3`,import.meta.url));if(!r.ok)throw 0;const b=await r.arrayBuffer();return new Promise((s,f)=>A.decodeAudioData(b,s,f))};
    try{let n=muat(0);for(let i=0;i<9&&this.main==tk;i++){const b=await n;if(this.main!=tk)break;const s=A.createBufferSource();s.buffer=b;s.connect(tk.g);t0=Math.max(t0,A.currentTime+.05);s.start(t0);tk.s=s;tk.n=i+1;const tamat=t0+b.duration;t0=tamat;n=i<8?muat(i+1):null;n?.catch(()=>{});while(this.main==tk&&A.currentTime<tamat-4)await new Promise(r=>setTimeout(r,500))}while(this.main==tk&&A.currentTime<t0)await new Promise(r=>setTimeout(r,500))}catch(e){console.warn('azan',e)}if(this.main==tk)this.henti()}
  henti(){const B=this.G.bunyi,m=this.main;if(!m)return;this.main=null;try{m.g.gain.setTargetAtTime(0,B.a.currentTime,.3);setTimeout(()=>{try{m.s?.stop()}catch{}m.g.disconnect()},1500)}catch{}B.atur(this.G.tetap)}
  laras(){const m=this.main,B=this.G.bunyi;if(!m||!B.a)return;const d=this.jauhSurau(),di=this.G.kend&&this.G.mod=='fp'?.6:1;B.set(m.g.gain,Math.max(.10,.95/(1+(d/55)**1.5))*di,.5)}
}
