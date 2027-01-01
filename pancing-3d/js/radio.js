// radio.js — radio kereta: siaran langsung stesen radio Malaysia terus daripada penyiarnya.
import {klem} from './dunia.js';
const RV='https://stream.rcs.revma.com/',ST=n=>`https://playerservices.streamtheworld.com/api/livestream-redirect/${n}.mp3`;
export const STESEN=[
  {id:'era',nama:'ERA',f:'103.3',u:RV+'gs7xxfmbv4uvv'},{id:'suria',nama:'SURIA',f:'105.3',u:ST('SURIA_FM')},{id:'gegar',nama:'GEGAR',f:'88.1',u:RV+'5k0z5ssbv4uvv'},{id:'hitz',nama:'HITZ',f:'92.9',u:RV+'488kt4sbv4uvv'},
  {id:'kelantan',nama:'KELANTAN',f:'102.9',u:ST('KELANTAN_FM')},{id:'raaga',nama:'RAAGA',f:'99.3',u:RV+'1ut6qwtbv4uvv'},{id:'klasik',nama:'KLASIK',f:'87.7',u:ST('RADIO_KLASIK')},{id:'ikim',nama:'IKIM',f:'91.5',u:RV+'kz3pdu9wz2nwv'},
  {id:'zayan',nama:'ZAYAN',f:'104.9',u:RV+'7ww2a4tbv4uvv'},{id:'kedah',nama:'KEDAH',f:'97.5',u:ST('KEDAH_FM')},{id:'hot',nama:'HOT FM',f:'97.6',u:RV+'drakdf8mtd3vv'},{id:'molek',nama:'MOLEK FM',f:'93.6',u:RV+'z56xa78mtd3vv'},
  {id:'sinar',nama:'SINAR',f:'96.7',u:RV+'azatk0tbv4uvv'},{id:'melody',nama:'MELODY',f:'103.0',u:RV+'2u1n6dtbv4uvv'},{id:'nasional',nama:'NASIONAL',f:'88.5',u:ST('NASIONAL_FM')},{id:'my',nama:'MY',f:'101.8',u:RV+'hc3unrtbv4uvv'}];
export const LAMAN='https://mohamadfaizal98.github.io/jejak-pancing/';
const KERETA=k=>k&&(k.id=='kereta'||k.id=='preve'||k.id=='myvi'||k.id=='pacuan');
/* Cara main, dicuba mengikut turutan:
   0 melalui enjin bunyi permainan (kelantangan boleh dilaras di iPhone)
   1 terus daripada pemain audio pelayar
   2 siaran HLS, untuk Safari sahaja */
export class Radio{
  constructor(G){this.G=G;this.t=Object.assign({hidup:false,st:'era',kuat:.55,cara:0},G.tetap.radioL);G.tetap.radioL=this.t;if(!STESEN.some(s=>s.id==this.t.st))this.t.st='era';/* aplikasi Claude menyekat siaran luar */this.sekat=!!window.claude;this.keadaan='mati';this.E=[];this.tb=0;
    document.addEventListener('visibilitychange',()=>{if(document.hidden){if(this.keadaan!='mati'){this.jeda=true;this.henti()}}else if(this.jeda){this.jeda=false;if(this.t.hidup&&KERETA(G.kend))this.main()}});
    // iPhone hanya membenarkan bunyi bermula selepas skrin disentuh
    for(const n of['pointerup','touchend','keydown'])document.addEventListener(n,()=>{if(this.tunggu){this.tunggu=false;this.main()}},{passive:true,capture:true})}
  get st(){return STESEN.find(s=>s.id==this.t.st)}
  simpan(){this.G.simpanTetapan()}
  // satu pemain untuk setiap cara, digunakan semula supaya kebenaran iPhone kekal
  elemen(c){const i=c?1:0;if(this.E[i])return this.E[i];const e=this.E[i]=new Audio();e.preload='none';e.playsInline=true;if(!i)e.crossOrigin='anonymous';
    e.addEventListener('playing',()=>{if(e==this.el&&this.keadaan!='mati'){this.keadaan='main';this.sejak=0;this.senyap=0;this.G.ui.radioK?.()}});
    e.addEventListener('error',()=>{if(e==this.el&&this.keadaan!='mati'&&e.getAttribute('src'))this.gagal(this.tok)});e.addEventListener('ended',()=>{if(e==this.el&&this.keadaan!='mati')this.gagal(this.tok)});return e}
  rantai(e){const B=this.G.bunyi,A=B.a;if(!A)return false;if(this.g)return true;try{const g=A.createGain(),lp=A.createBiquadFilter(),an=A.createAnalyser();g.gain.value=0;lp.type='lowpass';lp.frequency.value=16000;an.fftSize=1024;const s=A.createMediaElementSource(e);s.connect(an);s.connect(lp).connect(g).connect(B.m);this.g=g;this.lp=lp;this.an=an;this.ad=new Float32Array(1024);return true}catch{return false}}
  henti(){this.tok=(this.tok||0)+1;this.keadaan='mati';this.tunggu=false;const e=this.el;this.el=null;if(e){e.pause();e.removeAttribute('src');e.load()}if(this.g)this.G.bunyi.set(this.g.gain,0,.02);this.G.ui.radioK?.()}
  main(c=this.t.cara){if(this.sekat)return;this.henti();this.G.bunyi.hidup();const tok=this.tok;if(c==0&&!('AudioContext'in window||'webkitAudioContext'in window))c=1;const e=this.el=this.elemen(c);if(c==0&&!this.rantai(e))return this.main(1);this.c=c;this.sejak=0;this.senyap=0;this.keadaan='sambung';
    if(c==2&&!e.canPlayType('application/vnd.apple.mpegurl'))return this.putus();e.src=this.st.u+(c==2?'/hls.m3u8':'');this.laras(0);try{if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:this.st.nama+' '+this.st.f,artist:'Jejak Pancing Malaysia'})}catch{}
    e.play()?.catch(x=>{if(tok!=this.tok)return;if(x?.name=='NotAllowedError')this.tunggu=true;else if(x?.name!='AbortError')this.gagal(tok)});this.G.ui.radioK?.()}
  // cuba cara lain sebelum mengaku kalah
  gagal(tok){if(tok!=this.tok)return;const c=this.c,hls=this.st.u.startsWith(RV);if(c<(hls?2:1))return this.main(c+1);this.putus()}
  putus(){const n=this.st.nama;this.henti();this.keadaan='mati';this.tb=20;this.G.ui.pesan(`Siaran ${n} tidak dapat dibuka. Cuba stesen lain atau periksa internet.`);this.G.ui.radioK?.()}
  pilih(id){this.t.st=id;this.t.hidup=true;this.tb=0;this.simpan();this.main()}
  tutup(){this.t.hidup=false;this.simpan();this.henti()}
  seterusnya(n=1){const i=STESEN.findIndex(s=>s.id==this.t.st);this.pilih(STESEN[(i+n+STESEN.length)%STESEN.length].id)}
  kuat(d){this.t.kuat=Math.round(klem(this.t.kuat+d,0,1)*20)/20;this.simpan();this.laras(0)}
  // benar jika pelayar tidak membenarkan laman melaras bunyi pemain terus (iPhone)
  get terkunci(){if(this.c>0&&this.el){const e=this.el,v=e.volume;e.volume=.37;const k=Math.abs(e.volume-.37)>.02;if(!k)e.volume=v;return k}return false}
  laras(d){const e=this.el,B=this.G.bunyi;if(!e)return;const j=d?.40*klem(1-d/26)**2:1,h=this.G.hantu,hh=h?.h&&h.h.s!='hilang'&&h.jarak<14&&!d,g=hh&&Math.random()<.45?.1:1,v=this.t.kuat;
    if(this.c==0){B.set(this.g.gain,v*v*1.5*j*g,.06);B.set(this.lp.frequency,d?480:16000,.1)}else{e.volume=klem(v*v*1.2*j*g*B.kuat);e.muted=!v||!B.kuat}}
  kemas(dt){this.tk=(this.tk||0)+dt;if(this.tk<.1)return;dt=this.tk;this.tk=0;const G=this.G,k=G.kend,di=KERETA(k);if(di)this.k=k;this.tb=Math.max(0,this.tb-dt);
    if(this.keadaan=='mati'){if(di&&this.t.hidup&&!this.tb&&!this.sekat&&!document.hidden&&G.bunyi.a)this.main();return}
    const d=di?0:this.k?Math.hypot(this.k.p.x-G.pl.p.x,this.k.p.z-G.pl.p.z)+1:99;if(d>26||d&&(this.c>0||this.tunggu)){this.henti();return}this.laras(d);if(this.tunggu)return;
    this.sejak+=dt;if(this.keadaan=='sambung'&&this.sejak>10)return this.gagal(this.tok);
    // sesetengah Safari memainkan siaran tetapi enjin bunyi menerima senyap: tukar kepada cara terus
    if(this.c==0&&this.keadaan=='main'&&!this.disahkan&&G.bunyi.a.state=='running'){this.an.getFloatTimeDomainData(this.ad);if(this.ad.some(v=>Math.abs(v)>1e-4)){this.disahkan=true;this.senyap=0}else if((this.senyap+=dt)>4){this.t.cara=1;this.simpan();this.main(1)}}}
}
