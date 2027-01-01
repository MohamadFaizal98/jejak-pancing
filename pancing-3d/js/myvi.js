// myvi.js — kereta kompak lima pintu kelabu gelap: rim merah lima jejari, cermin depan keemasan, bar krom, lampu LED tiga petak dan spoiler bumbung.
import * as T from 'three';
import {kotak,silinder,Himpun,teksPapan,deret,lr,dalaman,kerusi,stereng} from './binaan.js';
import {PI,ss,kl,jaring,bentuk,karoseri,bahan,tekstur,kongsi,catKilat,kilat} from './karoseri.js';
import {binaKokpit} from './kokpit.js';
const W=bentuk({RD:.300,RA:.354,AX:[1.24,-1.28],bawah:[.19,.24,.205],bahu:.845,
  pelan:[[0,1.965],[.24,1.952],[.46,1.912],[.645,1.832],[.765,1.70],[.830,1.52],[.856,1.25],[.862,.85],[.858,.3],[.858,-.3],[.866,-.9],[.868,-1.25],[.855,-1.55],[.810,-1.775],[.70,-1.885],[.45,-1.930],[0,-1.945]],
  atas:[[-1.95,1.000],[-1.7,1.035],[-1.25,1.060],[-.6,1.030],[.1,.990],[.8,.955],[1.05,.930],[1.35,.885],[1.6,.835],[1.8,.785],[1.97,.742]],
  DS:[[.18,.050],[.27,.014],[.40,.004],[.56,0],[.74,.004],[.82,.010],[.90,.026],[1.06,.058]],
  DH:[[.17,.030],[.24,0],[.33,.012],[.46,.016],[.56,.022],[.66,.036],[.74,.072],[.80,.110]],
  DB:[[.2,.06],[.30,.012],[.44,0],[.56,.004],[.62,.034],[.72,.044],[.85,.050],[1.0,.078]]});
const{RD,RA,AX,diT,tZ,tX,yAtas,S}=W;
let mt=null;const bahanM=()=>mt||(mt={tint:kilat(new T.MeshStandardMaterial({color:0x07090b,roughness:.03,metalness:.35,transparent:true,opacity:.86,depthWrite:false}),1),cat:catKilat(0x34393c),emas:kilat(new T.MeshStandardMaterial({color:0xc2ab58,roughness:.05,metalness:.92,transparent:true,opacity:.84,side:0,depthWrite:false}),1.1),rim:kilat(new T.MeshStandardMaterial({color:0x8a2a20,roughness:.30,metalness:.62}),.9),krom:kilat(new T.MeshStandardMaterial({color:0xd6dade,roughness:.10,metalness:1,side:2}),1.1),led:new T.MeshStandardMaterial({color:0xf4f7fa,roughness:.3,emissive:0xe8f2ff,emissiveIntensity:.75,side:2}),merahC:new T.MeshStandardMaterial({color:0xb3100f,roughness:.4})});
let tk=null;const tulisan=()=>{if(tk)return tk;const k=(t,f,w,h,c)=>{const C=document.createElement('canvas');C.width=w;C.height=h;const g=C.getContext('2d');g.font=f;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,w/2,h/2,w*.96);const x=new T.CanvasTexture(C);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};return tk={myvi:k('MYVI','800 74px Arial,sans-serif',256,84,'#e2e6e9'),jp:k('Jejak Pancing','italic 700 62px Georgia,serif',512,84,'#f6f6f2'),pl:teksPapan(['JPM 9'],{w:256,h:64,bg:'#0c0d0e',fg:'#f4f4f0',tepi:'#0c0d0e',saiz:[52]})}};
// lencana bujur
const lencana=(H,X,K,y,z,k,blk)=>{for(const[m,a,d]of[[K.krom,1,0],[X.hk,.82,.003],[K.krom,.40,.006]]){const G=new T.CircleGeometry(.062*k,28);G.scale(a*1.12,a*.86,1);if(m==K.krom&&a<.5){G.scale(1,1.9,1);G.rotateZ(-.6)}if(blk){G.rotateX(.05);G.rotateY(PI);G.translate(0,y,z-d)}else{G.rotateX(-.30);G.translate(0,y,z+d)}H.t(m,G)}};
export function modelMyvi(B){const g=new T.Group(),H=new Himpun(),K=bahanM(),C=K.cat,X=bahan(B),dl=dalaman(B),tx=tekstur(),tl=tulisan();
  const{CL,tampal,jl,gr,penutup,bahu,rumahKaca,sirip,cakera,gelang,lut,rak,pemegang,cermin,ruangRoda,ringkas}=karoseri(W,{B,g,H,C,X});
  const zA=.93,zB=-1.76,tc=tZ(zA);penutup(0,tc,0,1.06,.034,40,12,false,.046);penutup(1,tZ(zB),0,-1.835,.004,30,4,true,.004);bahu(zA,zB);
  // ---- rumah kaca
  const CC=[[.985,1.06],[1.145,.75],[1.300,.41],[1.415,.09],[1.468,-.28],[1.476,-.68],[1.462,-1.06],[1.415,-1.40],[1.215,-1.655],[1.005,-1.850]],EE=[[.768,.945,.93],[.714,1.085,.62],[.658,1.245,.30],[.620,1.362,.01],[.604,1.420,-.32],[.602,1.428,-.70],[.609,1.405,-1.06],[.628,1.340,-1.37],[.670,1.170,-1.60],[.738,1.016,-1.775]];
  const tkp=z=>lr(1.082,1.262,Math.pow(kl((-1.19-z)/.275),.9));
  const{U0,uZ,kaca1,tamp2,kc}=rumahKaca({CC,EE,ric:z=>.05*Math.exp(-(((z+.30)/.2)**2))-.085*Math.exp(-(((z+1.20)/.20)**2)),UU:[.030,.045,.300,.318,.772,.790,.965,.982],ZP:[.74,-.245,-.340,-.915,-.935,-1.115,-1.185,-1.455],
    wb:(e,by,h)=>{const a=1-Math.min(.4,.020/h);if(e.z>-1.15)return a;return Math.max(Math.min(.5,.046/h)+.02,Math.min(a,(e.y-tkp(e.z))/h))},
    atas:(u,q)=>{if(u<.318&&q<.94)return u<.045||u>.300||q>.915?'hk':'kd';if(u>.772&&u<.982&&q<.915)return u<.790||u>.965||q>.885?'hk':'kb';return'C'},
    sisi:(z,w)=>{if(z>.74||z<-1.455||w<2||w>7)return'C';if(z<-1.115&&z>-1.185)return'C';if(w==2||w==7)return'hk';if(z<-.245&&z>-.340)return'hk';if(z<-.915&&z>-.935)return'hm';return z<-1.185?'kg':'kt'},
    mt:{kd:K.emas,kg:X.kanta,kt:K.tint,kb:K.tint}});
  tamp2(kongsi.mjp||(kongsi.mjp=X.lut(tl.jp)),.050,.098,3,-.30,.30,8,.003,(a,b)=>[a,b]);
  for(const s of[1,-1])for(const[a,b]of[[-1.08,-.37],[-.22,.52]]){const A=deret(a,b,14).map(uZ),P=[.25,.9,1.5].map((k,j)=>A.map((u,i)=>{const o=U0(u),e=Math.min(1,Math.min(i,14-i)/1.5);return kaca1(u,s*(1+o.wt*lr(.9,k,e)),[.004,.018,.027][j]*e+.003)}));H.t(X.hk,jaring(P,false))}
  sirip(kc,.64);
  // spoiler bumbung dengan sirip hitam di kedua-dua tepi cermin
  {const V=deret(-.97,.97,22),ba=V.map(v=>kaca1(.735,v,.002)),n=(z,y,k)=>V.map((v,i)=>{const p=ba[i],q=v*v;return[p[0]*k,lr(y,p[1]-.012,q*q),z+.055*q]}),t1=n(-1.56,1.418,1.0),t2=n(-1.695,1.400,.985),b2=n(-1.690,1.376,.98),b1=V.map(v=>kaca1(.800,v*.95,.004));H.t(C,jaring([ba,t1,t2],false),jaring([t2,b2],false));H.t(X.hm,jaring([b2,b1],false));
    for(const s of[1,-1]){const U=deret(.79,.955,8),P=[0,1].map(k=>U.map((u,i)=>{const p=kaca1(u,s*.955,.003),f=1-i/8;return k?[p[0]*.995,p[1]+.010*f,p[2]-.115*f*f-.004]:p}));H.t(X.hk,jaring(P,false))}
    H.t(X.merah,kotak(.20,.012,.006,0,1.386,-1.697))}
  // pengelap belakang
  {const a=kaca1(.945,0,.016),b=kaca1(.895,.52,.012);H.t(X.hm,(()=>{const q=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(...a),new T.Vector3(...kaca1(.905,.20,.020)),new T.Vector3(...b)]),10,.008,6);return q})());const q=new T.SphereGeometry(.026,12,8);q.translate(...a);H.t(X.hm,q)}
  // ---- hadapan
  const xt=x=>tX(x,false),xd=t=>diT(t).x;
  const b1=t=>.690+.040*Math.pow(xd(t)/.46,1.5),b2=t=>.618+.072*Math.pow(xd(t)/.46,1.4);
  tampal(X.hk,0,xt(.475),20,t=>b2(t)-.055*(1-ss(.30,.47,xd(t))),t=>b1(t)+.018,.003);tampal(X.sarang,0,xt(.44),20,t=>b2(t)+.006,t=>b1(t)-.006,.006,2,9);tampal(X.sarang,0,xt(.34),14,t=>b2(t)-.046,t=>b2(t)-.008,.006,2,9);
  tampal(K.krom,0,xt(.485),24,t=>b1(t)-.007,t=>b1(t)+.007,.016,2);tampal(K.krom,0,xt(.470),24,t=>b2(t)-.006,t=>b2(t)+.006,.016,2);lencana(H,X,K,.655,S(0,.655,.024)[2],1.05,false);
  // lampu depan
  const t0=xt(.455),t1=tZ(1.30),fl=t=>(t-t0)/(t1-t0),la=t=>lr(.668,.765,Math.pow(fl(t),1.25))+.040*ss(.85,1,fl(t)),lb=t=>Math.min(yAtas(diT(t).z)-.010,lr(.735,.872,Math.pow(fl(t),.62)));tampal(X.hk,t0,t1,20,t=>la(t)-.009,t=>lb(t)+.005,.0025);tampal(X.kanta,t0+.002,t1-.003,20,la,lb,t=>.006+.006*Math.sin(PI*fl(t)),4);
  // tiga petak lampu, setiap satu berbingkai U terang dengan kanta di tengah
  for(const f of[.10,.30,.50]){const a=lr(t0,t1,f),w=(t1-t0)*.165,h=(t,k)=>lr(la(t),lb(t),k);tampal(K.led,a,a+w,4,t=>h(t,.20),t=>h(t,.20)+.011,.015,1);tampal(K.led,a,a+w*.15,1,t=>h(t,.20),t=>h(t,.74),.015,2);tampal(K.led,a+w*.85,a+w,1,t=>h(t,.20),t=>h(t,.66),.015,2);tampal(X.kromG,a+w*.18,a+w*.82,3,t=>h(t,.36),t=>h(t,.76),.012,2);cakera(X.lensa,a+w*.5,h(a+w*.5,.56),.014,.017,.012,14)}tampal(X.kromG,lr(t0,t1,.72),lr(t0,t1,.92),8,t=>lr(la(t),lb(t),.35),t=>lr(la(t),lb(t),.62),.013,1);
  // mulut bawah bentuk trapezium, bilah badan menyilang dan ceruk sisi
  const mb=t=>.215,ma=t=>.385-.140*ss(.27,.49,xd(t));tampal(X.hk,0,xt(.515),20,t=>mb(t)-.012,t=>Math.max(mb(t),ma(t))+.014,.003);tampal(X.sarang,0,xt(.49),20,mb,t=>Math.max(mb(t)+.002,ma(t)),.006,3,9);
  // bilah bersudut: dua muka bertemu pada rabung yang menonjol
  const bilah=(m,t0,t1,n,y0,y1,h,k=.5)=>{const A=deret(0,1,n),d=f=>.004+h*Math.pow(Math.sin(PI*Math.min(1,f*.86+.10)),.7);for(const q of[1,-1]){const R=y=>A.map(f=>S(lr(t0,t1,f),...y(f),q)),b=R(f=>[y0(f),.002]),c=R(f=>[lr(y0(f),y1(f),k),d(f)]),e=R(f=>[y1(f),.002]);H.t(m,jaring([b,c],q<0),jaring([c,e],q<0))}};
  {const a=xt(.40),b=tZ(1.585),f=t=>(t-a)/(b-a);tampal(X.hk,a,b,18,t=>lr(.440,.335,Math.pow(f(t),.9)),t=>lr(.452,.640,Math.pow(f(t),.62)),.004);tampal(X.sarang,lr(a,b,.38),lr(a,b,.80),8,t=>lr(.440,.335,Math.pow(f(t),.9))+.030,t=>lr(.452,.640,Math.pow(f(t),.62))-.050,.006,2,9);
    bilah(C,xt(.30),b,18,f=>lr(.448,.610,Math.pow(f,.75)),f=>lr(.470,.672,Math.pow(f,.75)),.030,.35);bilah(C,xt(.27),b,18,f=>lr(.415,.235,Math.pow(f,.85)),f=>lr(.445,.345,Math.pow(f,.85)),.036,.62);
    const d=lr(a,b,.885),e=lr(a,b,.925);tampal(X.hm,d-.004,e+.004,3,.350,.625,.010,2);tampal(K.led,d,e,2,.370,.605,.014,2)}
  rak(0,tZ(AX[0]+RA+.015),26,.165,-.05,t=>.022+.030*ss(.45,.75,xd(t)),.040,C);rak(0,tZ(AX[0]+RA+.02),26,.145,-.05,t=>.030+.030*ss(.45,.75,xd(t)),.018);
  // skirt sisi
  rak(tZ(AX[0]-RA-.012),tZ(AX[1]+RA+.012),20,.160,-.04,t=>.022+.020*ss(.25,-.75,diT(t).z),.060,C);rak(tZ(AX[0]-RA-.012),tZ(AX[1]+RA+.012),20,.148,-.04,.026,.014);
  // ---- belakang: bampar, lampu, pintu belakang
  const xb=x=>tX(x,true),t2=xb(.335),t3=tZ(-1.47),fe=t=>(t2-t)/(t2-t3),ea=t=>lr(.832,.800,ss(0,.35,fe(t)))+.150*Math.pow(kl((fe(t)-.45)/.55),1.5),eb=t=>lr(.958,.990,fe(t))-.006*ss(.9,1,fe(t));tampal(X.hk,t3,t2,24,t=>ea(t)-.008,t=>eb(t)+.006,.003);tampal(X.kanta,t3+.002,t2-.002,24,ea,eb,t=>.006+.008*Math.sin(PI*fe(t)),4);
  const br=(m,f0,f1,y0,y1)=>tampal(m,lr(t2,t3,f1),lr(t2,t3,f0),8,t=>lr(ea(t),eb(t),y0),t=>lr(ea(t),eb(t),y1),.021,1);
  br(X.merah,.05,.33,.74,.86);br(X.merah,.05,.33,.26,.36);br(X.merah,.05,.085,.30,.80);br(X.merah,.40,.70,.64,.74);br(X.merah,.42,.62,.44,.56);br(X.merahG,.40,.72,.78,.86);br(X.kromG,.40,.64,.24,.34);
  for(const s of[1,-1]){const x=xb(.585);H.t(CL,jaring(deret(.62,1.0,10).map(y=>[-.0016,.0016].map(e=>S(x+e*.5,y,.021,s))),false))}jl(xb(.60),1,12,.612,.003,.0015);gr([[-1.545,.60],[-1.66,.70],[-1.72,.80]]);
  lencana(H,X,K,.868,S(1,.868,.014)[2],1.05,true);{const p=S(xb(.43),.755,.012,-1),q=diT(xb(.43));lut('mmy',tl.myvi,.150,.049,p[0],p[1],p[2],PI+Math.atan2(q.nx,-q.nz))}H.t(X.hm,kotak(.13,.030,.02,0,.792,S(1,.792,.002)[2]));
  tampal(X.hm,xb(.34),1,12,t=>.375+.05*ss(.26,.34,xd(t)),t=>.535-.04*ss(.26,.34,xd(t)),.004,3);tampal(X.hk,xb(.64),1,18,t=>.215,t=>.285+.05*ss(.30,.60,xd(t)),.005,2);rak(tZ(AX[1]-RA-.012),1,26,.185,-.05,.026,.040,C);rak(xb(.66),1,16,.172,-.05,.030,.014);
  {const a=xb(.725),b=xb(.765);tampal(X.hm,Math.min(a,b)-.006,Math.max(a,b)+.006,3,.320,.560,.005,2);tampal(X.merah,Math.min(a,b),Math.max(a,b),2,.335,.545,.009,2)}
  // ekzos tunggal
  H.t(X.perak,silinder(.052,.048,.22,-.34,.225,-1.865,PI/2,0,24));H.t(X.gelap,silinder(.044,.044,.006,-.34,.225,-1.974,PI/2,0,20));{const q=new T.TorusGeometry(.049,.005,8,24);q.translate(-.34,.225,-1.974);H.t(K.krom,q)}
  for(const[y,z,r]of[[.462,S(0,.462,.014)[2],0],[.452,S(1,.452,.014)[2],PI]]){const p=new T.Mesh(new T.PlaneGeometry(.44,.105),tl.pl);p.position.set(0,y,z);p.rotation.set(-.04,r,0,'YXZ');g.add(p)}
  // ---- garisan panel
  gr([[.845,.945],[.835,.86],[.845,.66],[.865,.30]]);gr([[-.285,1.005],[-.270,.30]]);gr([[-1.235,1.055],[-1.215,.93],[-1.10,.76],[-.975,.58],[-.90,.42],[-.88,.30]]);gr([[.865,.297],[-.88,.297]]);gr([[1.555,.60],[1.585,.50],[1.60,.42]]);jl(0,tc,36,t=>yAtas(diT(t).z)-.006,.003);
  pemegang([-.10,-1.03],.852);cermin(.925,1.030,.60);for(const s of[-1,1])H.t(X.hk,kotak(.50,.010,.014,s*.25-.05,.992,.965,0,s*.08,0));
  // ---- ruang roda, brek merah, lantai
  ruangRoda();for(const a of AX)for(const s of[1,-1]){H.t(X.cakera,silinder(.142,.142,.022,s*.725,RD,a,0,PI/2,26));H.t(K.merahC,kotak(.055,.130,.062,s*.745,RD+.02,a+(a>0?-.118:.118)),kotak(.06,.10,.042,s*.748,RD+.02,a+(a>0?-.128:.128)))}
  H.t(X.gelap,kotak(1.0,.05,3.5,0,.205,0),kotak(1.60,.05,1.75,0,.215,0),kotak(1.3,.3,.04,0,.34,-1.78));
  // ---- dalaman
  H.t(dl.lantai,kotak(1.52,.02,2.25,0,.235,-.30),kotak(1.46,.60,.02,0,.55,.87),kotak(1.40,.70,.02,0,.60,-1.55),kotak(1.36,.02,.30,0,.985,-1.52));for(const s of[-1,1])H.t(X.gelap,kotak(.02,.72,2.30,s*.765,.61,-.30),kotak(.05,.035,.42,s*.745,.66,.02));
  for(const x of[-.36,.36])kerusi(H,dl,x,.36,-.25);H.t(dl.kain,kotak(1.34,.17,.46,0,.40,-1.02),kotak(1.34,.56,.13,0,.72,-1.33,-.20));for(const x of[-.47,-.36,-.25])H.t(B.hitam,kotak(.05,.07,.02,x,.36,.62,-.5));H.t(X.gelap,jaring([[.76,.945],[.90,.955],[1.03,.965]].map(([z,y])=>deret(-1,1,8).map(u=>[u*.750,y-.02,z-(z>.95?.12*u*u:0)])),true));
  const stir=stereng(B,H,-.36,.775,.262,-.42,.55);g.add(stir);const kokpit=binaKokpit(B,H,g,stir,['MYVI','1.5','AUTO']);
  g.add(H.siap());const R=[];for(const[x,z]of[[-.760,AX[0]],[.760,AX[0]],[-.760,AX[1]],[.760,AX[1]]]){const w=rodaLima(X,K);w.position.set(x,RD,z);w.rotation.order='YXZ';g.add(w);R.push(w)}
  return{g,roda:R,jr:RD,stir,kokpit,halus:ringkas([K.emas,K.tint,K.rim,K.led,K.krom])}}
// rim lima jejari lebar
let rg=null;function rodaLima(X,K){if(!rg){const g=new Himpun(),L=(P,n=40)=>{const q=new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n);q.rotateZ(PI/2);return q};g.t(X.getah,L([[.210,-.090],[.250,-.098],[.285,-.092],[.299,-.068],[.300,0],[.299,.068],[.285,.092],[.250,.098],[.210,.090]]));g.t(K.rim,L([[.212,-.093],[.214,-.080],[.200,-.070],[.190,-.03],[.190,.03],[.200,.070],[.214,.080],[.212,.093]],40));
  for(const s of[-1,1]){const x=s*.064;for(let i=0;i<5;i++){const a=i/5*2*PI,p0=.040,p1=.202,q=new T.BoxGeometry(.030,p1-p0,.066,1,6,2),P=q.attributes.position;for(let k=0;k<P.count;k++){const y=P.getY(k)/(p1-p0)+.5,z=P.getZ(k);P.setZ(k,z*(1.06-.62*Math.sin(PI*Math.min(1,y*.78+.10))*.62+.50*ss(.72,1,y)));P.setX(k,P.getX(k)*(Math.abs(z)<.01?1:.62)+s*(-.016*ss(.15,.75,y)+.012*ss(.75,1,y)))}q.translate(0,(p0+p1)/2,0);q.rotateX(a+PI/5*(s<0?0:0));q.translate(x,0,0);q.computeVertexNormals();g.t(K.rim,q)}
    g.t(K.rim,silinder(.066,.070,.026,x-s*.002,0,0,0,PI/2,24));g.t(X.hk,silinder(.030,.032,.016,x+s*.014,0,0,0,PI/2,18));for(let i=0;i<4;i++)g.t(X.perak,silinder(.0075,.0075,.014,x+s*.012,Math.cos(i*PI/2+.4)*.049,Math.sin(i*PI/2+.4)*.049,0,PI/2,6))}rg=g.siap()}return rg.clone()}
