// radio.js — radio kereta: tiga stesen rekaan dengan lagu asli, dan lagu daripada telefon pemain.
import {klem} from './dunia.js';
export const STESEN=[
  {id:'jeti',nama:'Jeti FM',f:'93.4',teks:'Joget, keroncong dan gamelan.',l:[['joget','Joget Jeti Lama'],['keroncong','Senja di Kuala'],['gamelan','Gerimis di Rimba']]},
  {id:'kapak',nama:'Kapak FM',f:'98.7',teks:'Rock kapak dan dangdut.',l:[['rock','Lebuh Raya Malam'],['dangdut','Kopi Kampung'],['balada','Hujan Malam Minggu']]},
  {id:'santai',nama:'Santai FM',f:'104.1',teks:'Lagu perlahan untuk memandu.',l:[['sawah','Tepi Sawah'],['santai','Kopi O Petang'],['keroncong','Senja di Kuala']]}];
// simpanan lagu pemain dalam pelayar telefon itu sendiri
const pangkalan=f=>new Promise((ya,tak)=>{let q;try{q=indexedDB.open('jejak-pancing-radio',1)}catch(e){return tak(e)}q.onupgradeneeded=()=>q.result.createObjectStore('lagu',{keyPath:'nama'});q.onerror=()=>tak(q.error);q.onsuccess=()=>{const d=q.result,t=d.transaction('lagu','readwrite'),r=f(t.objectStore('lagu'));t.oncomplete=()=>{d.close();ya(r?.result)};t.onerror=t.onabort=()=>{d.close();tak(t.error)}}});
export class Radio{
  constructor(G){this.G=G;const t=G.tetap;t.radioK??={hidup:true,st:'kapak',kuat:.7};this.t=t.radioK;this.milik=[];this.kini='';this.no=0;this.tok=0;this.ada=false;this.aras=0;
    document.addEventListener('visibilitychange',()=>{const A=G.bunyi.a;if(!A)return;if(document.hidden){A.suspend?.();if(this.el&&!this.el.paused){this.el.pause();this.jeda=true}}else{A.resume?.();if(this.jeda){this.jeda=false;if(this.ada)this.el.play().catch(()=>{this.tunggu=true})}}});
    pangkalan(s=>s.getAll()).then(a=>{this.milik=(a||[]).filter(q=>q.fail);if(!this.milik.length&&this.t.st=='milik')this.t.st='kapak';G.ui.buka_=='radio'&&G.ui.lukisT()}).catch(()=>{})}
  simpan(){this.G.simpanTetapan()}
  get st(){return STESEN.find(s=>s.id==this.t.st)}
  get nama(){return this.t.st=='milik'?'Lagu saya':this.st?.nama||''}
  rantai(){const B=this.G.bunyi,A=B.a;if(!A)return null;if(this.g&&this.A==A)return A;this.A=A;this.g=A.createGain();this.g.gain.value=0;this.lp=A.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=16000;this.g.connect(this.lp).connect(B.m);
    const s=A.createBufferSource(),F=A.createBiquadFilter();s.buffer=B.nb;s.loop=true;F.type='bandpass';F.frequency.value=2400;F.Q.value=.6;this.des=A.createGain();this.des.gain.value=0;s.connect(F).connect(this.des).connect(B.m);s.start();return A}
  henti(){this.tok++;this.ada=false;if(this.src){this.src.onended=null;try{this.src.stop()}catch{}this.src.disconnect();this.src=null}this.el?.pause()}
  // mula=true: masuk di tengah lagu seperti siaran radio
  async main(mula=false){const A=this.rantai();if(!A)return;this.henti();const tok=this.tok;this.ada=true;this.des.gain.setTargetAtTime(.10,A.currentTime,.02);this.des.gain.setTargetAtTime(0,A.currentTime+.35,.12);
    if(this.t.st=='milik'){const L=this.milik;if(!L.length){this.ada=false;return}const q=L[this.no%=L.length];if(!this.el){this.el=new Audio();this.el.playsInline=true;A.createMediaElementSource(this.el).connect(this.g);this.el.onended=()=>this.langkau()}if(this.url)URL.revokeObjectURL(this.url);this.el.src=this.url=URL.createObjectURL(q.fail);this.kini=q.nama;this.papar();
      try{await this.el.play();this.tunggu=false}catch(e){if(tok!=this.tok)return;if(e?.name=='NotAllowedError')this.tunggu=true;else{this.ada=false;this.G.ui.pesan(`Lagu "${q.nama}" tidak dapat dimainkan. Cuba fail MP3.`)}}return}
    const S=this.st||STESEN[1];if(mula)this.no=Math.floor(Math.random()*S.l.length);const[f,n]=S.l[this.no%=S.l.length];this.kini=n;
    try{if(this.fb!=f){const r=await fetch(new URL(`../aset/radio/${f}.mp3`,import.meta.url));if(!r.ok)throw Error(r.status);const d=await r.arrayBuffer();if(tok!=this.tok)return;this.buf=null;const b=await A.decodeAudioData(d);if(tok!=this.tok)return;this.buf=b;this.fb=f}
      const s=this.src=A.createBufferSource();s.buffer=this.buf;s.connect(this.g);s.onended=()=>{if(tok==this.tok)this.langkau()};s.start(0,mula?Math.random()*this.buf.duration*.55:0);this.papar()}catch{if(tok==this.tok){this.ada=false;this.fb=null;this.cuba=8;this.G.ui.pesan('Siaran radio tidak dapat dimuatkan. Periksa sambungan internet.')}}}
  papar(){this.G.kend?.id=='kereta'&&this.G.ui.pesan(`${this.nama}: ${this.kini}`,3)}
  langkau(){this.no++;this.main()}
  tukar(id){this.t.st=id;this.t.hidup=true;this.no=0;this.simpan();if(this.dalam())this.main(id!='milik')}
  seterusnya(){const L=[...STESEN.map(s=>s.id),...(this.milik.length?['milik']:[])];this.tukar(this.t.hidup?L[(L.indexOf(this.t.st)+1)%L.length]:this.t.st)}
  togol(){this.t.hidup=!this.t.hidup;this.simpan();if(!this.t.hidup)this.henti();else if(this.dalam())this.main(true)}
  // panggil daripada ketukan: iOS hanya membenarkan lagu bermula selepas pemain menyentuh skrin
  sentuh(){if(this.tunggu&&this.ada){this.tunggu=false;this.el.play().catch(()=>{this.tunggu=true})}}
  async tambah(F){const G=this.G;let n=0;for(const f of F){if(!/^audio|^video\/mp4/.test(f.type)&&!/\.(mp3|m4a|aac|wav|flac|ogg)$/i.test(f.name))continue;const q={nama:f.name.replace(/\.[^.]+$/,'').slice(0,60),fail:new Blob([await f.arrayBuffer()],{type:f.type||'audio/mpeg'})};const i=this.milik.findIndex(m=>m.nama==q.nama);i<0?this.milik.push(q):this.milik[i]=q;n++;pangkalan(s=>s.put(q)).catch(()=>{this.penuh=true})}
    G.ui.pesan(n?`${n} lagu ditambah.`:'Fail itu bukan lagu.');if(n){this.no=this.milik.length-n;this.t.st='milik';this.t.hidup=true;this.simpan();if(this.dalam())this.main()}if(G.ui.buka_=='radio')G.ui.lukisT()}
  buang(q){const i=this.milik.indexOf(q);if(i<0)return;const k=this.t.st=='milik'&&this.no==i;this.milik.splice(i,1);pangkalan(s=>s.delete(q.nama)).catch(()=>{});if(k){if(this.milik.length){this.no%=this.milik.length;if(this.dalam()&&this.t.hidup)this.main()}else{this.henti();this.t.st='kapak';this.simpan();if(this.dalam()&&this.t.hidup)this.main(true)}}else if(this.no>i)this.no--}
  dalam(){return this.G.kend?.id=='kereta'}
  kemas(dt){this.tk=(this.tk||0)-dt;if(this.tk>0)return;this.tk=.1;const G=this.G,A=G.bunyi.a,k=G.kends.find(q=>q.id=='kereta'&&!q.awam);if(!A||!k||!this.t.hidup){if(this.ada)this.henti();return}this.cuba=Math.max(0,(this.cuba||0)-.1);
    const d=this.dalam()?0:Math.hypot(k.p.x-G.pl.p.x,k.p.z-G.pl.p.z);if(!d&&!this.ada&&!this.cuba&&(this.t.st!='milik'||this.milik.length))this.main(this.t.st!='milik');if(!this.ada||!this.g)return;if(d>45){this.henti();return}
    // dari luar kereta: bunyi terkurung dan makin perlahan. Hantu dekat: siaran terganggu.
    const h=G.hantu,gg=h.h&&h.h.s!='hilang'&&h.jarak<17?klem((17-h.jarak)/9,.35,1):0,put=gg&&Math.random()<gg*.7?.12:1,B=G.bunyi;B.set(this.g.gain,this.t.kuat*.62*(d?.42*klem(1-d/28)**2:1)*put,.05);B.set(this.lp.frequency,d?420:gg?2200:G.mod=='fp'?16000:9000,.1);const n=A.currentTime;if(gg||this.gg)this.des.gain.cancelScheduledValues(n),this.des.gain.setTargetAtTime(gg*(d?.02:.07)*this.t.kuat,n,.05);this.gg=gg}
}
