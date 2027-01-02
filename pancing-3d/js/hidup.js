// hidup.js — kelaparan, dahaga, tenaga, suhu badan, perkhemahan dan api.
import * as T from 'three';
import {klem,campur,licin,tinggiDi,lantaiDi,LOKASI,lokasiDekat,lautDi,normalDi} from './dunia.js';
import {U,ombakDi} from './rupa.js';
import {modelKhemah,modelPondok,modelUnggun} from './binaan.js';
import {BARANG} from './data.js';
export class Hidup{
  constructor(G){this.G=G;Object.assign(this,{lapar:88,dahaga:84,tenaga:95,suhu:36.8,sihat:100,basah:0,nafas:1},G.inv.hidup||{});this.kem=[];this.apiK=0;for(const k of G.inv.kem||[])this.letak(k.j,k.x,k.z,k.yaw,k.t,true)}
  // jam permainan yang berlalu (dj) bersama kadar kerja badan
  luluh(dj,kerja=1,tidur=false){this.lapar=klem(this.lapar-dj*(tidur?2.4:4.6)*(.7+.3*kerja),0,100);this.dahaga=klem(this.dahaga-dj*(tidur?3:6.8)*(.7+.3*kerja)*(this.G.alam.suhuUdara>30?1.25:1),0,100)}
  kemas(dt){const G=this.G,A=G.alam,p=G.pl.p,dj=dt/60*A.laju;const s=Math.hypot(G.pl.v.x,G.pl.v.z);const lari=!G.kend&&(s>2.2||G.pl.renang&&s>.3);const lawan=G.pc.s=='lawan';this.luluh(dj,lari?3:lawan?2:1);
    if(lari)this.tenaga-=dt*(G.pl.renang?.75:1.05);else if(lawan)this.tenaga-=dt*.22*(1+G.pc.T/90);else if(s<.3)this.tenaga+=dt*.42*klem(this.lapar/35,.15,1)*klem(this.dahaga/35,.15,1);else this.tenaga+=dt*.10;this.letih=(this.letih||0)+dj;this.tenaga=klem(this.tenaga,0,klem(100-(this.letih-14)*4,30,100));
    // basah, teduh, api
    this.teduh=!!(G.kend&&G.kend.tutup)||this.kem.some(k=>k.j!='unggun'&&Math.hypot(k.x-p.x,k.z-p.z)<1.9)||G.berteduh(p);const hj=U.uHujan.value;if(!this.teduh&&!G.pl.selam&&hj>.08)this.basah=klem(this.basah+dt*hj*(G.inv.alat.baju&&G.inv.hujan?.0025:.028));let api=0;for(const k of this.kem)if(k.j=='unggun'&&k.t>0)api=Math.max(api,licin(6,1.4,Math.hypot(k.x-p.x,k.z-p.z)));this.api=api;this.basah=klem(this.basah-dt*(.004+api*.03+(A.siang*(1-A.c.gelap))*.006)*(hj>.1&&!this.teduh?0:1));
    const terasa=(G.pl.renang||G.pl.selam?A.suhuAir-3.5:A.suhuUdara-this.basah*7-A.c.angin*(this.teduh?.05:.24)*(.5+this.basah))+api*14+(this.teduh?1.5:0)+(lari?4:0);const tuju=terasa<21?36.8-(21-terasa)*.17:terasa>34?36.8+(terasa-34)*.13:36.8;this.suhu+=(klem(tuju,33,40.4)-this.suhu)*dt*.011;
    let c=0;if(this.lapar<=0)c+=.35;if(this.dahaga<=0)c+=.6;if(this.suhu<35)c+=(35-this.suhu)*.5;if(this.suhu>39)c+=(this.suhu-39)*.5;
    if(G.pl.selam){const t=G.inv.alat.selam?600:42;this.nafas-=dt/t;if(this.nafas<=0){this.nafas=0;c+=9}}else this.nafas=Math.min(1,this.nafas+dt*.22);
    if(c)this.sihat-=c*dt;else if(this.lapar>30&&this.dahaga>30)this.sihat=Math.min(100,this.sihat+dt*.12);if(this.sihat<=0)this.pengsan();
    this.am=(this.am||0)-dt;if(this.am<0){this.am=55;const t=this.sihat<35?'Kesihatan anda rendah. Gunakan kit rawatan atau berehat.':this.dahaga<18?'Anda dahaga. Minum air bersih.':this.lapar<18?'Anda lapar. Makan sesuatu.':this.suhu<35.4?'Badan anda sejuk. Cari unggun api atau tempat kering.':this.suhu>38.6?'Badan anda terlalu panas. Berteduh dan minum air.':this.tenaga<10?'Anda keletihan. Tidur di khemah atau pondok.':'';if(t)G.ui.pesan(t)}
    G.R.mAkhir.uniforms.uLuka.value=klem((38-this.sihat)/38)*.8+(this.kejut=Math.max(0,(this.kejut||0)-dt*1.6));
    this.apiKemas(dt)}
  cedera(n,t){this.sihat-=n;this.kejut=1;this.G.getar(120);if(t)this.G.ui.pesan(t)}
  pengsan(){const G=this.G;this.sihat=45;this.lapar=Math.max(this.lapar,35);this.dahaga=Math.max(this.dahaga,40);this.suhu=36.6;this.basah=0;this.nafas=1;this.tenaga=50;this.letih=4;const bayar=Math.min(G.inv.wang,Math.round(Math.min(250,G.inv.wang*.1+10)));G.inv.wang-=bayar;G.gelap(()=>{if(G.kend)G.turun(true);G.pc.pegang(false);const id=lokasiDekat(G.pl.p.x,G.pl.p.z).id;G.pl.selam=false;G.pl.letak(...LOKASI[id].mula,LOKASI[id].th);if(!G.bersama)G.alam.jam=(G.alam.jam+6)%24;G.ui.pesan(`Anda pengsan dan dibawa pulang oleh penduduk kampung. Rawatan RM${bayar}.`,7)})}
  guna(id){const b=BARANG[id],I=this.G.inv.barang;if(!I[id])return;if(!--I[id])delete I[id];for(const k of['lapar','dahaga','tenaga','sihat'])if(b[k])this[k]=klem(this[k]+b[k],0,100);if(b.suhu)this.suhu=Math.min(37,this.suhu+b.suhu*2);if(b.kotor&&Math.random()<.4){this.sihat-=14;this.lapar=Math.max(0,this.lapar-14);this.G.ui.pesan('Perut anda memulas kerana air tidak direbus.')}this.G.ui.segar()}
  tidur(k){const G=this.G,A=G.alam;G.wuduk=false;const j=A.jam>19||A.jam<5?((6.4-A.jam+24)%24):Math.min(8,3+(100-this.tenaga)/20);G.gelap(()=>{if(!G.bersama){A.jam+=j;if(A.jam>=24){A.jam-=24;A.hari++}A.tempoh-=j*60;while(A.tempoh<=0){const t=A.tempoh;A.tempoh=0;A.tukarRawak();A.tempoh+=t}Object.assign(A.c,{...A.sasaran()});for(const o of this.kem)if(o.j=='unggun')o.t=Math.max(0,o.t-j*60)}this.luluh(j,1,true);const s=k.j=='khemah'||k.j=='katil'?1:.75;this.tenaga=klem(this.tenaga+j*16*s,0,100);this.letih=0;this.sihat=klem(this.sihat+j*4,0,100);this.suhu+=(36.8-this.suhu)*s;this.basah*=.2;G.stat('tidur');G.R.paksaEnv=true;G.ui.pesan(`Anda tidur selama ${j.toFixed(1)} jam.`);G.simpan()})}
  // ---- khemah, pondok, unggun
  // pokok berdekatan disimpan sebagai [x, z, jejari, ...]
  adaPokok(x,z,m){const D=this.G.rimba?.dekat||[];for(let i=0;i<D.length;i+=4)if(Math.hypot(x-D[i],z-D[i+1])<D[i+2]+m)return true;return false}
  boleh(x,z){const n=normalDi(x,z,{});return tinggiDi(x,z)>.35&&n.y>.9&&!this.kem.some(k=>Math.hypot(k.x-x,k.z-z)<2.6)&&lantaiDi(x,z)-tinggiDi(x,z)<.05}
  bina(j){const G=this.G,I=G.inv,f=j=='unggun'?1.7:2.9,x=G.pl.p.x+Math.sin(G.pl.yaw)*f,z=G.pl.p.z+Math.cos(G.pl.yaw)*f;if(G.kend||G.pl.renang)return G.ui.pesan('Turun ke darat dahulu.');if(!this.boleh(x,z))return G.ui.pesan('Tanah di sini tidak sesuai. Cari tempat rata dan kering.');if(this.adaPokok(x,z,j=='unggun'?.6:1.35))return G.ui.pesan('Ada pokok di sini. Cari tempat yang lebih lapang.');const kos=j=='unggun'?3:j=='pondok'?6:0;if(I.kayu<kos)return G.ui.pesan(`Perlu ${kos} kayu api. Kutip ranting di dalam hutan.`);if(j=='khemah'&&(!I.alat.khemah||this.kem.some(k=>k.j=='khemah')))return G.ui.pesan(I.alat.khemah?'Khemah anda sudah dipasang. Kemas dahulu.':'Anda belum ada khemah.');I.kayu-=kos;G.pl.cangkung=2.2;this.letak(j,x,z,G.pl.yaw+Math.PI,j=='unggun'?150:0);G.stat('bina');G.ui.pesan(j=='unggun'?'Unggun api menyala.':j=='khemah'?'Khemah siap dipasang.':'Pondok sementara siap.');G.ui.segar();G.simpan()}
  letak(j,x,z,yaw,t=0){const G=this.G,g=(j=='unggun'?modelUnggun:j=='khemah'?modelKhemah:modelPondok)(G.B);const o=g.g||g;o.position.set(x,tinggiDi(x,z),z);o.rotation.y=yaw;G.R.ad.add(o);this.kem.push({j,x,z,yaw,t,g:o})}
  tambahKayu(m){const G=this.G,I=G.inv;if(!I.kayu)return G.ui.pesan('Tiada kayu api. Kutip ranting di dalam hutan.');I.kayu--;m.t=Math.min(400,Math.max(0,m.t)+55);G.ui.segar()}
  buang(k){k.g.removeFromParent();this.kem.splice(this.kem.indexOf(k),1);this.G.simpan()}
  simpanan(){return this.kem.map(({j,x,z,yaw,t})=>({j,x:+x.toFixed(2),z:+z.toFixed(2),yaw,t:Math.round(t)}))}
  apiKemas(dt){const G=this.G,A=G.alam;let b=null,bd=60;for(const k of this.kem){if(k.j!='unggun'||k.t<=0)continue;k.t-=dt*A.laju*(1+U.uHujan.value*2.2);const d=Math.hypot(k.x-G.R.kam.position.x,k.z-G.R.kam.position.z);if(d<bd){bd=d;b=k}if(d<60)A.apiZ({x:k.x,y:k.g.position.y,z:k.z},dt,klem(k.t/40,.25,1))}
    if(b){A.api.position.set(b.x,b.g.position.y+.75,b.z);const f=1+.16*Math.sin(U.uT.value*13)+.12*Math.sin(U.uT.value*21.3);A.api.intensity=17*f*klem(b.t/40,.25,1);this.apiB=licin(22,2,bd)}else{A.api.intensity=0;this.apiB=0}}
}
