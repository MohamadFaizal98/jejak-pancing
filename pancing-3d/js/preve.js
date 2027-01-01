// preve.js — sedan sukan kelabu gelap: badan satu permukaan licin dengan lengkung roda sebenar, gril sarang lebah, lampu gelap, rim hitam dan kaliper kuning.
// +z ke hadapan, unit meter. Permukaan sisi ditakrif oleh garisan pelan (dari hidung ke ekor) dan profil pada setiap ketinggian.
import * as T from 'three';
import {kotak,silinder,Himpun,teksPapan,deret,lr,dalaman,kerusi,stereng} from './binaan.js';
import {PI,ss,jaring,bentuk,karoseri,bahan,tekstur,kongsi,catKilat} from './karoseri.js';
import {binaKokpit} from './kokpit.js';
const W=bentuk({RD:.315,RA:.372,AX:[1.37,-1.28],bawah:[.185,.235,.205],
  pelan:[[0,2.285],[.24,2.262],[.47,2.19],[.655,2.07],[.775,1.90],[.845,1.68],[.878,1.38],[.886,1.0],[.880,.4],[.880,-.3],[.888,-.9],[.890,-1.3],[.868,-1.72],[.805,-2.02],[.685,-2.195],[.44,-2.265],[0,-2.29]],
  atas:[[-2.3,1.085],[-1.9,1.075],[-1.2,1.035],[-.2,.995],[.9,.965],[1.3,.925],[1.75,.865],[2.05,.825],[2.3,.79]],
  DS:[[.18,.055],[.27,.016],[.40,.004],[.58,0],[.76,.004],[.80,.006],[.835,.024],[.93,.040],[1.08,.075]],DH:[[.17,.03],[.24,.0],[.33,.012],[.46,.018],[.58,.030],[.68,.062],[.79,.135]],DB:[[.2,.06],[.30,.014],[.44,0],[.60,.006],[.68,.03],[.80,.060],[.90,.058],[1.0,.052],[1.085,.022]]});
const{RD,RA,AX,diT,tZ,tX,yAtas,S}=W;
let catP=null;export function modelPreve(B,warna=0x4b4544){const g=new T.Group(),H=new Himpun(),C=catP||(catP=catKilat(warna)),X=bahan(B),dl=dalaman(B),tx=tekstur();
  const{CL,tampal,jl,gr,penutup,bahu,rumahKaca,sirip,cakera,gelang,lut,rak,pemegang,cermin,ruangRoda,ringkas}=karoseri(W,{B,g,H,C,X});
  // ---- bonet dan but: permukaan dari tepi atas kulit ke kaki cermin
  const zA=1.06,zB=-1.68,tc=tZ(zA),tb=tZ(zB);penutup(0,tc,0,zA+.13,.042,44,12,false);penutup(1,tb,0,zB-.11,.012,34,7,true);
  bahu(zA,zB);
  // ---- kabin: bentuk asas kemudian dilengkungkan seperti kupe
  const CC=[[.985,1.20],[1.150,.84],[1.310,.47],[1.425,.14],[1.482,-.24],[1.478,-.62],[1.425,-.98],[1.315,-1.30],[1.190,-1.59],[1.090,-1.81]],EE=[[.775,.962,1.05],[.718,1.105,.72],[.655,1.262,.37],[.612,1.372,.06],[.592,1.424,-.28],[.588,1.412,-.64],[.596,1.350,-.99],[.622,1.240,-1.29],[.662,1.130,-1.56],[.715,1.066,-1.75]];
  const{U0,uZ,kaca1,tamp2,kc}=rumahKaca({CC,EE,ric:z=>.12*Math.exp(-(((z+1.06)/.30)**2))-.05*Math.exp(-(((z+.16)/.2)**2)),UU:[.030,.045,.300,.318,.680,.700,.950,.972],ZP:[.84,-.115,-.205,-.84,-.862,-1.055,-1.115,-1.40],
    atas:(u,q)=>{if(u<.318&&q<.94)return u<.045&&u>.030||u>.300||q>.915?'hk':u<.030?'hk':'kd';if(u>.680&&u<.972&&q<.885)return u<.700||u>.950||q>.845?'hk':'kb';return'C'},
    sisi:(z,w)=>{if(z>.84||z<-1.40)return'C';if(w<2)return'C';if(w==2||w==7)return'hk';if(z<-.115&&z>-.205)return'hk';if(z<-.84&&z>-.862)return'hm';if(z<-1.055&&z>-1.115)return'hk';if(z<-1.115)return'hm';return'kt'}});
  // jalur di atas cermin depan, tulisan R3 di cermin belakang dan tingkap
  tamp2(kongsi.jal||(kongsi.jal=new T.MeshStandardMaterial({map:tx.jalur,roughness:.35,metalness:.3,side:2})),.252,.302,3,-.90,.90,18,.003,(a,b)=>[a,b]);
  tamp2(kongsi.lr||(kongsi.lr=X.lut(tx.r3)),.815,.765,3,.55,.22,4,.003,(a,b)=>[a,b]);
  {const o=U0(uZ(-.77)),w=1+lr(o.wt,o.wb,.96),w2=1+lr(o.wt,o.wb,.80);tamp2(kongsi.lm||(kongsi.lm=X.lut(tx.my)),uZ(-.80),uZ(-.58),3,-w,-w2,1,.003,(a,b)=>[b,a])}
  // pelindung hujan
  for(const s of[1,-1])for(const[a,b]of[[-.95,-.235],[-.10,.56]]){const A=deret(a,b,14).map(uZ),P=[.25,.9,1.5].map((k,j)=>A.map((u,i)=>{const o=U0(u),e=Math.min(1,Math.min(i,14-i)/1.5);return kaca1(u,s*(1+o.wt*lr(.9,k,e)),[.004,.020,.030][j]*e+.003)}));H.t(X.hk,jaring(P,false))}
  // spoiler bumbung, sirip yu
  {const P=[[.655,.004],[.690,.016],[.725,.040]].map(([u,d])=>deret(-.93,.93,18).map(v=>{const q=1-Math.pow(Math.abs(v)/.95,8);return kaca1(u-.012*v*v,v,d*q+.003)}));H.t(X.hk,jaring(P,false),jaring([P[2],P[2].map(p=>[p[0],p[1]-.012,p[2]+.012]),P[0].map(p=>[p[0],p[1]-.002,p[2]-.01])],false))}
  sirip(kc,.60);
  // ---- hadapan: gril, lampu, bampar
  const xt=x=>tX(x,false),yg=t=>{const x=diT(t).x;return .598+.030*(x/.48)-.040*(1-ss(.0,.10,x))};tampal(X.hk,0,xt(.535),22,t=>yg(t)-.020,.782,.003);tampal(X.sarang,0,xt(.500),22,yg,t=>.705+.01*diT(t).x,.006,3,7.5);tampal(X.sarang,0,xt(.500),22,t=>.722+.01*diT(t).x,.755,.006,2,7.5);tampal(X.hk,0,xt(.500),16,t=>.702+.01*diT(t).x,t=>.722+.01*diT(t).x,.009,1);
  // lampu depan gelap: meruncing ke sisi
  const tl0=xt(.525),tl1=tZ(1.64),fl=t=>(t-tl0)/(tl1-tl0);const la=t=>lr(.618,.715,Math.pow(fl(t),1.5))+.05*ss(.9,1,fl(t)),lb=t=>lr(.772,.842,fl(t))-.035*ss(.88,1,fl(t));tampal(X.hk,tl0,tl1,18,t=>la(t)-.010,t=>lb(t)+.008,.0025);tampal(X.kanta,tl0+.002,tl1-.003,18,la,lb,t=>.006+.006*Math.sin(PI*fl(t)),4);
  for(const[f,y,r]of[[.22,.700,.054],[.50,.738,.048]]){const t=lr(tl0,tl1,f);gelang(X.kromG,t,y,.010,r,.0035);gelang(X.kromG,t,y,.011,r*.66,.002);cakera(X.lensa,t,y,.005,r*.62);cakera(B.lampu,t,y,.008,r*.20)}tampal(X.kromG,lr(tl0,tl1,.06),lr(tl0,tl1,.88),14,t=>la(t)+.012,t=>la(t)+.016,.012,1);
  // lencana perisai dan huruf R3
  {const q=new T.Shape();q.moveTo(-.052,.045);q.quadraticCurveTo(0,.066,.052,.045);q.quadraticCurveTo(.055,-.02,0,-.068);q.quadraticCurveTo(-.055,-.02,-.052,.045);for(const[m,k,d]of[[X.perak,1,0],[X.hk,.80,.004],[X.perak,.42,.007]]){const G=new T.ShapeGeometry(q,10);G.scale(k,k,1);G.rotateX(-.22);G.translate(0,.682,2.285-.055+.022+d);H.t(m,G)}}
  {const p=S(xt(.30),.655,.014,1);lut('lr3',tx.r3,.085,.043,p[0],p[1],p[2],.17,-.2)}
  tampal(X.hk,0,xt(.545),16,t=>.272+.03*ss(.40,.54,diT(t).x),t=>.420-.055*ss(.42,.545,diT(t).x),.003);tampal(X.sarang,0,xt(.52),16,t=>.284+.03*ss(.40,.52,diT(t).x),t=>.408-.055*ss(.42,.52,diT(t).x),.006,3,7.5);
  {const a=xt(.60),b=tZ(1.83),f=t=>(t-a)/(b-a);tampal(X.hk,a,b,10,t=>lr(.375,.315,Math.pow(f(t),.6)),t=>lr(.395,.475,Math.pow(f(t),.6)),.004);const q=lr(a,b,.64);gelang(X.perak,q,.398,.010,.040,.0055);cakera(X.lensa,q,.398,.006,.036);cakera(B.lampu,q,.398,.009,.018);jl(a,b,10,t=>lr(.368,.365,f(t)),.006,.012,X.karbon)}
  // bibir hadapan, sayap kecil, skirt dan penyebar belakang
  rak(0,tZ(AX[0]+RA+.02),26,.150,-.05,.040,.022);rak(tZ(AX[0]-RA-.015),tZ(AX[1]+RA+.015),20,.155,-.04,.030,.020);rak(tZ(AX[1]-RA-.015),1,26,.185,-.06,.032,.022);
  tampal(X.hk,tZ(AX[1]-RA-.01),1,26,.205,.262,.006,2);tampal(C,tZ(AX[0]-RA-.02),tZ(AX[1]+RA+.02),18,.205,.290,t=>.018,3);for(const s of[1,-1]){for(const[z,ry]of[[1.86,-.35],[-.72,.06]]){const p=S(tZ(z),.2,.045,s);H.t(X.hm,kotak(.012,.075,.20,p[0],.190,p[2],0,s*ry))}for(let i=0;i<3;i++)H.t(X.hm,kotak(.012,.06,.12,s*(.12+i*.13),.215,-2.205));
    // ekzos
    H.t(X.hk,silinder(.050,.050,.20,s*.60,.240,-2.165,PI/2,0,22));H.t(X.gelap,silinder(.042,.042,.005,s*.60,.240,-2.268,PI/2,0,20));{const q=new T.TorusGeometry(.048,.006,8,24);q.translate(s*.60,.240,-2.266);H.t(X.perak,q)}}
  // ---- belakang: lampu gelap bergaris merah, panel hitam, spoiler but
  const xb=x=>tX(x,true),te0=xb(.40),te1=tZ(-1.93),fe=t=>(te0-t)/(te0-te1),ea=t=>.842+.012*fe(t)+.03*ss(.92,1,fe(t)),eb=t=>lr(1.022,.972,fe(t))-.02*ss(.94,1,fe(t));tampal(X.kanta,te1,te0,16,ea,eb,.006);tampal(X.hk,te0,1,10,.842,1.030,.005);
  const sl=t=>lr(1.000,.946,fe(t));for(const[a,b]of[[xb(.20),xb(.375)],[xb(.395),lr(te0,te1,.93)]])tampal(X.merah,Math.min(a,b),Math.max(a,b),16,t=>sl(t)-.032,sl,.014,1);tampal(X.merahG,lr(te0,te1,.93),xb(.20),22,t=>sl(t)-.040,t=>sl(t)-.032,.013,1);
  for(const[f,w]of[[.93,.050],[.80,.045]])for(const s of[1,-1]){const P=deret(0,1,5).map(v=>{const t=lr(te0,te1,f),y=lr(sl(t)-.030,.866,v),c=f-.07*v;return[c,c-w/2,c-w].map(q=>S(lr(te0,te1,q),y,.013,s))});H.t(X.merah,jaring(P,false))}
  tampal(X.merah,tZ(-2.02),xb(.52),8,.325,.350,.006,1);tampal(X.hk,xb(.36),1,10,t=>.640+.10*ss(.22,.36,diT(t).x),.815,.004,3);gr([[-2.0,.0],[-2.0,.0]].slice(0,0));jl(xb(.52),1,10,.832,.012,.014,X.hk);{const p=S(1,.832,.018,1);lut('lp',tx.nama,.34,.034,0,.833,p[2]-.004,PI)}{const q=new T.Shape();q.moveTo(-.052,.045);q.quadraticCurveTo(0,.066,.052,.045);q.quadraticCurveTo(.055,-.02,0,-.068);q.quadraticCurveTo(-.055,-.02,-.052,.045);for(const[m,k,d]of[[X.perak,.9,0],[X.hk,.72,.003],[X.perak,.34,.005]]){const G=new T.ShapeGeometry(q,10);G.scale(k,k,1);G.rotateY(PI);G.translate(0,.925,S(1,.925,.010,1)[2]-d);H.t(m,G)}}
  {const G=[[0,.0],[.5,.030],[1,.052]].map(([v,h])=>deret(-1,1,24).map(u=>{const t=tX(Math.abs(u)*.72,true),p=S(t,1.08,lr(-.09,.018,v),u<0?-1:1);return[p[0],yAtas(p[2])+.004+h*(1-.5*Math.pow(Math.abs(u),4)),p[2]]}));H.t(X.hm,jaring(G,false),jaring([G[2],G[2].map(p=>[p[0],p[1]-.022,p[2]+.004])],false))}
  for(const[z,r]of[[2.262,0],[-2.262,PI]]){const p=new T.Mesh(new T.PlaneGeometry(.47,.105),teksPapanP());p.position.set(0,z>0?.505:.715,z>0?2.285-.018+.012:-2.29+.045-.012);p.rotation.set(r?-.04:-.06,r,0,'YXZ');g.add(p)}
  // ---- garisan panel
  gr([[1.02,.955],[.985,.86],[.965,.70],[.955,.30]]);gr([[-.165,.985],[-.165,.30]]);gr([[-1.365,1.035],[-1.24,.93],[-1.09,.80],[-.965,.66],[-.905,.50],[-.885,.30]]);gr([[.955,.297],[-.885,.297]]);gr([[1.70,.60],[1.755,.50],[1.765,.43]]);gr([[-1.665,.60],[-1.80,.66],[-1.95,.80],[-1.98,.90]]);jl(0,tc,40,t=>yAtas(diT(t).z)-.006,.003);jl(tZ(-2.0),1,14,.60,.003,.0012);
  // penutup minyak, pemegang pintu, cermin sisi
  {const P=[0,.5,.9,1].map(k=>deret(0,2*PI,40).map(a=>{const e=q=>Math.sign(q)*Math.pow(Math.abs(q),.36);return S(tZ(-1.50+e(Math.cos(a))*.078*k),.86+e(Math.sin(a))*.073*k,.0045,-1)}));H.t(X.karbon,jaring(P,false));const R=[1,1.045].map(k=>deret(0,2*PI,40).map(a=>{const e=q=>Math.sign(q)*Math.pow(Math.abs(q),.36);return S(tZ(-1.50+e(Math.cos(a))*.078*k),.86+e(Math.sin(a))*.073*k,.002,-1)}));H.t(CL,jaring(R,false))}
  pemegang([-.06,-1.0]);cermin(.945,1.045,.80);
  for(const s of[-1,1])H.t(X.hk,kotak(.52,.010,.014,s*.26-.06,.995,1.10,0,s*.07,0));
  // ---- ruang roda, brek, lantai
  ruangRoda();for(const a of AX)for(const s of[1,-1]){
    H.t(X.cakera,silinder(.150,.150,.022,s*.745,RD,a,0,PI/2,26));H.t(X.kuning,kotak(.055,.135,.065,s*.765,RD+.02,a+(a>0?-.125:.125),0),kotak(.06,.10,.045,s*.768,RD+.02,a+(a>0?-.135:.135)))}
  H.t(X.gelap,kotak(1.0,.05,4.1,0,.205,0),kotak(1.62,.05,1.85,0,.215,.05),kotak(1.3,.3,.04,0,.34,-2.10));
  // ---- dalaman: sama ukuran dengan kokpit sedia ada
  H.t(dl.lantai,kotak(1.52,.02,2.35,0,.235,-.30),kotak(1.50,.62,.02,0,.55,.90),kotak(1.44,.72,.02,0,.60,-1.52),kotak(1.44,.02,.50,0,.985,-1.36));for(const s of[-1,1])H.t(X.gelap,kotak(.02,.72,2.35,s*.770,.61,-.27),kotak(.05,.035,.42,s*.745,.66,.02));
  for(const x of[-.36,.36])kerusi(H,dl,x,.36,-.25);H.t(dl.kain,kotak(1.36,.17,.46,0,.40,-1.02),kotak(1.36,.54,.13,0,.70,-1.33,-.24));for(const x of[-.47,-.36,-.25])H.t(B.hitam,kotak(.05,.07,.02,x,.36,.62,-.5));H.t(X.gelap,jaring([[.80,.965],[1.0,.972],[1.17,.975]].map(([z,y])=>deret(-1,1,8).map(u=>[u*.765,y-.02,z-(z>1.1?.11*u*u:0)])),true));
  const stir=stereng(B,H,-.36,.775,.262,-.42,.55);g.add(stir);const kokpit=binaKokpit(B,H,g,stir,['PREVÉ','R3','TURBO']);
  g.add(H.siap());const R=[];for(const[x,z]of[[-.782,AX[0]],[.782,AX[0]],[-.782,AX[1]],[.782,AX[1]]]){const w=rodaR3(B,X);w.position.set(x,RD,z);w.rotation.order='YXZ';g.add(w);R.push(w)}return{g,roda:R,jr:RD,stir,kokpit,halus:ringkas()}}
let plt=null;const teksPapanP=()=>plt||(plt=teksPapan(['JPM 3'],{w:256,h:64,bg:'#0c0d0e',fg:'#f4f4f0',tepi:'#0c0d0e',saiz:[52]}));
let rdG=null;function rodaR3(B,X){if(!rdG){const g=new Himpun(),L=(P,n=40)=>{const q=new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),n);q.rotateZ(PI/2);return q};/* lathe: jejari, lebar */g.t(X.getah,L([[.215,-.095],[.262,-.104],[.300,-.096],[.314,-.072],[.315,0],[.314,.072],[.300,.096],[.262,.104],[.215,.095]]));g.t(X.rim,L([[.216,-.098],[.208,-.080],[.196,-.03],[.196,.03],[.208,.080],[.216,.098]],36));
    for(const s of[-1,1]){const x=s*.072;for(let i=0;i<9;i++){const a=i/9*2*PI;{const p0=.045,p1=.207,q=new T.BoxGeometry(.030,p1-p0,.030,1,3,1),P=q.attributes.position;for(let k=0;k<P.count;k++){const y=P.getY(k)/(p1-p0)+.5;/* bercabang sedikit ke rim */P.setZ(k,P.getZ(k)*lr(.95,.72,y)+.0);P.setX(k,P.getX(k)*lr(1,.7,y)-s*.010*Math.sin(PI*y)*-1)}q.translate(0,(p0+p1)/2,0);q.rotateX(a);q.translate(x,0,0);q.computeVertexNormals();g.t(X.rim,q)}}g.t(X.rim,silinder(.052,.056,.026,x+s*.004,0,0,0,PI/2,20));g.t(X.perak,silinder(.020,.020,.004,x+s*.019,0,0,0,PI/2,14));for(let i=0;i<5;i++)g.t(X.perak,silinder(.006,.006,.012,x+s*.016,Math.cos(i*1.2566)*.037,Math.sin(i*1.2566)*.037,0,PI/2,6))}rdG=g.siap()}return rdG.clone()}
