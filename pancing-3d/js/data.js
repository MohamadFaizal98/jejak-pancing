// data.js — barang, alat, misi dan pengiraan kerjaya.
import {SPESIES} from './ikan.js';
import {LOKASI,cincang} from './dunia.js';
export const BARANG={nasi:{nama:'Nasi lemak bungkus',harga:5,lapar:38,teks:'Mengenyangkan.'},roti:{nama:'Roti canai kosong',harga:2.5,lapar:18,teks:'Ringan dan murah.'},air:{nama:'Air mineral 500 ml',harga:1.5,dahaga:36,teks:'Air bersih.'},kopi:{nama:'Kopi O panas',harga:3,dahaga:12,tenaga:14,suhu:.3,teks:'Segarkan badan dan tambah haba.'},mi:{nama:'Mi segera cawan',harga:3.5,lapar:24,suhu:.15,teks:'Panas dan cepat.'},biskut:{nama:'Biskut kering',harga:2,lapar:12,teks:'Tahan lama di dalam beg.'},plaster:{nama:'Plaster dan ubat luka',harga:8,sihat:15,teks:'Untuk luka kecil.'},ubat:{nama:'Kit rawatan kecemasan',harga:25,sihat:45,teks:'Pulihkan kesihatan.'},airmasak:{nama:'Air masak',dahaga:34,teks:'Direbus di unggun api.'},ikanbakar:{nama:'Ikan bakar',lapar:44,dahaga:-4,suhu:.2,teks:'Dimasak sendiri.'},pisang:{nama:'Pisang goreng panas',lapar:20,suhu:.1,teks:'Rangup, baru diangkat.'},kelapa:{nama:'Air kelapa muda',dahaga:42,tenaga:4,teks:'Sejuk dan segar.'},airsungai:{nama:'Air sungai',dahaga:26,kotor:1,teks:'Belum dirawat. Rebus dahulu supaya selamat.'}};
export const ALAT={khemah:{nama:'Khemah dua orang',harga:180,aras:1,teks:'Tempat tidur yang kering dan hangat.'},periuk:{nama:'Periuk perkhemahan',harga:25,aras:1,teks:'Rebus air sungai di unggun api.'},tangguk:{nama:'Tangguk besar',harga:45,aras:1,teks:'Daratkan ikan lebih awal dan lebih selamat.'},baju:{nama:'Baju hujan',harga:35,aras:1,teks:'Pakai ketika hujan supaya badan kekal kering.'},peti:{nama:'Kotak ais 40 L',harga:90,aras:1,teks:'Ikan kekal segar lebih lama. Muatan 60 kg.'},sonar:{nama:'Sonar pencari ikan',harga:380,aras:2,teks:'Lihat dasar, kedalaman dan ikan di bawah anda.'},selam:{nama:'Set selam skuba',harga:650,aras:3,teks:'Bernafas 10 minit di bawah air dan berenang lebih laju.'}};
export const perluXP=a=>Math.round(150*Math.pow(a-1,1.75));
export const arasDari=x=>{let a=1;while(a<15&&x>=perluXP(a+1))a++;return a};
export const hargaKg=(id,hari)=>+(SPESIES[id].harga*(.78+.46*cincang(hari,id.length*31+id.charCodeAt(1),9))).toFixed(1);
const jum=G=>G.inv.stat.tangkap||0,rek=(G,id)=>G.inv.rekod[id]?.n||0,maks=(G,id)=>G.inv.rekod[id]?.kg||0;
export const MISI=[
 {id:'mula',t:'Lontaran pertama',teks:'Pergi ke hujung jeti, keluarkan joran dan buat satu lontaran.',c:G=>[G.inv.stat.lontar||0,1],rm:15,xp:15},
 {id:'satu',t:'Ikan pertama',teks:'Daratkan seekor ikan. Lihat pelampung tenggelam, kemudian rentap.',c:G=>[jum(G),1],rm:30,xp:30},
 {id:'jual',t:'Pasar ikan segar',teks:'Jual ikan di gerai pasar bertanda merah.',c:G=>[G.inv.stat.jual||0,1],rm:20,xp:25},
 {id:'api',t:'Malam di tepi air',teks:'Kutip kayu api, nyalakan unggun dan masak seekor ikan.',c:G=>[G.inv.stat.masak||0,1],rm:35,xp:45},
 {id:'tidur',t:'Berkhemah',teks:'Pasang khemah atau pondok dan tidur sehingga segar.',c:G=>[G.inv.stat.tidur||0,1],rm:30,xp:40},
 {id:'haruan',t:'Pemburu rumpai',teks:'Daratkan 3 ekor ikan haruan di Tasik Chini.',c:G=>[rek(G,'haruan'),3],rm:70,xp:70},
 {id:'perak',t:'Lesen Sungai Perak',ar:2,teks:'Dapatkan permit Sungai Perak di Peta.',c:G=>[G.inv.permit.perak?1:0,1],rm:40,xp:60},
 {id:'patin',t:'Tarikan sungai besar',ar:2,teks:'Daratkan ikan patin 3 kg atau lebih di Sungai Perak.',ikan:'patin',c:G=>[+maks(G,'patin').toFixed(1),3],rm:120,xp:120},
 {id:'lima',t:'Pengumpul spesies',teks:'Tangkap 6 spesies berlainan.',c:G=>[Object.keys(G.inv.rekod).length,6],rm:160,xp:150},
 {id:'toman',t:'Raja tasik',teks:'Daratkan toman 4 kg atau lebih di Tasik Chini atau Tasik Kenyir.',ikan:'toman',c:G=>[+maks(G,'toman').toFixed(1),4],rm:200,xp:200},
 {id:'bot',t:'Nakhoda',teks:'Miliki kayak atau bot sendiri.',c:G=>[G.inv.kend.kayak||G.inv.kend.bot?1:0,1],rm:80,xp:120},
 {id:'kelah',t:'Emas di jeram',ar:3,teks:'Daratkan seekor ikan kelah di Tasik Kenyir, Batang Ai, Sungai Moroli atau Sungai Tahan. Umpan terbaik buah kelapa sawit.',ikan:'kelah',c:G=>[rek(G,'kelah'),1],rm:300,xp:260},
 {id:'siakap',t:'Penunggu bakau',ar:4,teks:'Daratkan siakap 3 kg di Kuala Sepetang atau Kukup.',ikan:'siakap',c:G=>[+maks(G,'siakap').toFixed(1),3],rm:320,xp:280},
 {id:'peacock',t:'Tetamu Amazon',ar:3,teks:'Tangkap 2 ekor peacock bass di Tasik Kenyir atau Tasik Temenggor.',ikan:'peacock',c:G=>[rek(G,'peacock'),2],rm:380,xp:320},
 {id:'tenggiri',t:'Pecutan laut dalam',teks:'Daratkan tenggiri 5 kg atau lebih di Laut Miri atau Pantai Timur.',ikan:'tenggiri',c:G=>[+maks(G,'tenggiri').toFixed(1),5],rm:600,xp:450},
 {id:'terbang',t:'Terbang ke Borneo',teks:'Naik kapal terbang ke Sabah atau Sarawak. Buka Peta, pilih tempat.',c:G=>[G.inv.stat.terbang||0,1],rm:80,xp:80},
 {id:'lebuh',t:'Jelajah Lebuh Raya E1',teks:'Sampai ke Kuala Lumpur, Ipoh dan George Town. Pandu melalui gerbang E1 atau naik bas ekspres dari Peta.',c:G=>[['klcc','ipohB','penangB'].filter(k=>G.inv.stat['b_'+k]).length,3],rm:250,xp:200},
 {id:'pesisir',t:'Jelajah Timur dan Selatan',teks:'Sampai ke Kuantan, Kuala Terengganu, Melaka dan Johor Bahru melalui Lebuh Raya E8 dan E2.',c:G=>[['kuantanB','ktB','melakaB','jbB'].filter(k=>G.inv.stat['b_'+k]).length,4],rm:350,xp:260},
 {id:'panborneo',t:'Jelajah Pan Borneo',teks:'Sampai ke Kuching, Miri, Kota Kinabalu dan Sandakan melalui Lebuhraya Pan Borneo. Jalan ini tiada tol.',c:G=>[['kuchingB','miriB','kkB','sandakanB'].filter(k=>G.inv.stat['b_'+k]).length,4],rm:450,xp:320},
 {id:'semah',t:'Tetamu rumah panjang',teks:'Daratkan 2 ekor ikan semah di Batang Ai, Sungai Moroli atau Tasik Bakun.',ikan:'semah',c:G=>[rek(G,'semah'),2],rm:260,xp:220},
 {id:'gerepoh',t:'Gergasi Semporna',teks:'Daratkan gerepoh 8 kg atau lebih di Laut Miri atau Semporna.',ikan:'gerepoh',c:G=>[+maks(G,'gerepoh').toFixed(1),8],rm:700,xp:500},
 {id:'semua',t:'Legenda pancing Malaysia',teks:`Tangkap kesemua ${Object.keys(SPESIES).length} spesies.`,c:G=>[Object.keys(G.inv.rekod).length,Object.keys(SPESIES).length],rm:2500,xp:1500}];
// misi yang ditunjukkan: yang boleh dibuat pada aras sekarang didahulukan, supaya pemain tidak tersekat
export const misiKini=G=>{const b=MISI.filter(m=>!G.inv.misi.includes(m.id));return b.find(m=>(m.ar||1)<=G.aras)||b[0]};
// cabaran harian: sama untuk semua pemain pada hari yang sama
export function cabaran(G,hari){const buka=Object.keys(LOKASI).filter(k=>G.inv.permit[k]);const l=buka[Math.floor(cincang(hari,3,1)*buka.length)],S=Object.keys(SPESIES).filter(s=>(SPESIES[s].hab[l]||0)>.5&&SPESIES[s].jarang<.6),s=S[Math.floor(cincang(hari,5,2)*S.length)]||'tilapia',n=2+Math.floor(cincang(hari,7,3)*3);return{hari,l,s,n,rm:Math.round((25+SPESIES[s].harga*2.2)*n/2),xp:30*n,teks:`Tangkap ${n} ekor ${SPESIES[s].nama.toLowerCase()} di ${LOKASI[l].nama} hari ini.`}}
export const awalan=()=>({v:1,wang:120,xp:0,joran:'asas',kekili:'asas',tali:'mono10',punya:{joran:['asas'],kekili:['asas'],tali:['mono10']},umpan:{cacing:15,cengkerik:10,dedak:10,sudu:1},alat:{khemah:1,periuk:1},barang:{nasi:1,roti:1,air:2},ikan:[],kend:{motor:null,kereta:null,preve:null,myvi:null},sewa:{},api:{motor:3,kereta:24,preve:40,myvi:30},jerikan:1,kayu:0,permit:{chini:1},stat:{},rekod:{},misi:[],cab:null,botJ:null,kayakJ:null,hujan:0,kem:[],hidup:null,wil:null,tiba:null,tibaK:null,tuju:null,pilot:0,juru:0,kemW:{},masa:0,pos:null,jam:7.3,hari:1});
