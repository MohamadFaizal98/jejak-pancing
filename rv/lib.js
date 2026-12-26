const W=1920,H=1080,PI=Math.PI,D=PI/180;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const hs=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ns=(x)=>{let i=Math.floor(x),f=x-i;f=f*f*(3-2*f);return lp(hs(i),hs(i+1),f)};
const fb=(x)=>ns(x)*.55+ns(x*2.1+7)*.28+ns(x*4.3+19)*.17;
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));a=p(a);b=p(b);return '#'+a.map((v,i)=>Math.round(lp(v,b[i],t)).toString(16).padStart(2,'0')).join('')}
const rg=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g}
function glow(c,x,y,r,col,a,op='lighter'){c.save();c.globalCompositeOperation=op;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rg(col,a));g.addColorStop(.4,rg(col,a*.38));g.addColorStop(1,rg(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function sky(c,st){c.fillStyle=lg(c,0,0,0,H,st);c.fillRect(-300,-1000,W+600,H+2000)}
function sun(c,x,y,r,col,hot){glow(c,x,y,r*5,col,.55);glow(c,x,y,r*2.2,col,.6);c.fillStyle=lg(c,0,y-r,0,y+r,[[0,hot],[1,col]]);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
// awan larat: lapisan awan bergaya
function cloud(c,x,y,s,col,seed){c.save();c.translate(x,y);c.scale(s,s*.92);c.fillStyle=col;const n=4+Math.floor(hs(seed)*3);c.beginPath();
 for(let i=0;i<n;i++){const u=(i+.5)/n,w=(150+hs(seed+i)*170)*Math.sin(PI*(.18+.64*u))*1.25,yy=(i-n/2)*21,xx=(hs(seed+i*3)-.5)*130;c.roundRect(xx-w/2,yy,w,22,11);if(i%2==0){c.moveTo(xx+w*.12-22,yy+4);c.arc(xx+w*.12,yy+4,22,PI,0,false);c.closePath()}}
 c.fill('nonzero');c.restore()}
function hills(c,base,amp,f,seed,col,off=0){c.fillStyle=col;c.beginPath();c.moveTo(-300,H+1000);for(let x=-300;x<=W+300;x+=12)c.lineTo(x,base-amp*fb((x+off)*f+seed));c.lineTo(W+300,H+1000);c.fill()}
function sea(c,y,top,bot,t,sx,gcol,ga=.75){c.fillStyle=lg(c,0,y,0,H,[[0,top],[1,bot]]);c.fillRect(-300,y,W+600,H-y+1000);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<64;i++){const k=i/64,yy=y+3+(H-y)*k*k*1.02,sp=(24+k*300);
  for(let j=0;j<3;j++){const p=hs(i*7+j)*40+t*(.5+.6*hs(i+j*13)),a=(Math.sin(p)*.5+.5)*ga*(1-k*.75);const w=(14+k*110)*(.4+hs(i*3+j)),x=sx+(hs(i*11+j*5)-.5)*sp*2.1+Math.sin(t*.7+i)*6;
   c.fillStyle=rg(gcol,a*.6);c.beginPath();c.ellipse(x,yy,w,1.3+k*3.6,0,0,7);c.fill()}}
 for(let i=0;i<60;i++){const k=hs(i*17),yy=y+8+(H-y)*k*k,x=((hs(i*5)*2300+t*(8+20*k))%2300)-190;c.fillStyle=rg(gcol,.10*(.5+.5*Math.sin(t+i)));c.fillRect(x,yy,30+130*k,1+k*2)}c.restore()}
function wave(c,y,amp,len,t,col,crest){const f=x=>y+Math.sin(x/len+t)*amp+Math.sin(x/len*2.3-t*1.4)*amp*.35;c.beginPath();c.moveTo(-300,H+1000);for(let x=-300;x<=W+300;x+=10)c.lineTo(x,f(x));c.lineTo(W+300,H+1000);c.fillStyle=col;c.fill();
 if(crest){c.beginPath();for(let x=-300;x<=W+300;x+=10)c[x==-300?'moveTo':'lineTo'](x,f(x));c.strokeStyle=crest;c.lineWidth=3;c.stroke()}return f}
function poly(c,p){c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath()}
function palm(c,x,y,h,col,t,seed,lean=1){c.save();c.translate(x,y);c.strokeStyle=c.fillStyle=col;c.lineCap='round';const tx=lean*h*.22,ty=-h;for(let i=0;i<20;i++){const a=i/20,b=(i+1)/20;c.lineWidth=lp(h*.045,h*.022,a);c.beginPath();c.moveTo(tx*a*a,ty*a);c.lineTo(tx*b*b,ty*b);c.stroke()}
 c.translate(tx,ty);for(let i=0;i<11;i++){const a=(-200+i*22+hs(seed+i)*10)*D+Math.sin(t*.9+i+seed)*.035,L=h*(.42+.1*hs(seed*3+i)),dx=Math.cos(a)*L,dy=Math.sin(a)*L*.75;
  const qx=dx*.6,qy=dy-L*.16,ex=dx,ey=dy+L*.34;c.beginPath();c.lineWidth=h*.008;c.moveTo(0,0);c.quadraticCurveTo(qx,qy,ex,ey);c.stroke();
  for(let k=1;k<15;k++){const u=k/15,px=2*u*(1-u)*qx+u*u*ex,py=2*u*(1-u)*qy+u*u*ey,l=L*.2*Math.sin(PI*Math.min(1,u*.85+.12));c.lineWidth=h*.0085;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.sign(dx||1)*l*.38,py+l);c.moveTo(px,py);c.lineTo(px+Math.sign(dx||1)*l*.75,py+l*.25);c.stroke()}}
 for(let i=0;i<4;i++){c.beginPath();c.arc((i-1.5)*h*.026,h*.02,h*.02,0,7);c.fill()}c.restore()}
// rumah & istana Melayu
function roof(c,x,y,w,h,over){c.beginPath();c.moveTo(x-w/2-over,y);c.quadraticCurveTo(x-w*.36,y-h*.25,x-w*.27,y-h);c.lineTo(x+w*.27,y-h);c.quadraticCurveTo(x+w*.36,y-h*.25,x+w/2+over,y);c.closePath();c.fill();
 for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*w*.25,y-h+4);c.quadraticCurveTo(x+s*w*.29,y-h-6,x+s*w*.31,y-h-h*.34);c.quadraticCurveTo(x+s*w*.24,y-h-8,x+s*w*.2,y-h);c.closePath();c.fill()}}
function house(c,x,y,s,col,lit){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;for(let i=-3;i<=3;i++)c.fillRect(i*22-3,-42,6,44);c.fillRect(-76,-92,152,54);roof(c,0,-88,150,62,20);if(lit){c.fillStyle=lit;for(const i of[-1,0,1]){c.fillRect(i*44-9,-80,18,24)}c.fillStyle=col;for(const i of[-1,0,1])c.fillRect(i*44-1,-80,2,24)}c.restore()}
function istana(c,x,y,s,col,lit,trim){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;for(let i=-13;i<=13;i++)c.fillRect(i*30-4,-52,8,54);c.fillRect(-405,-60,810,14);c.fillRect(-385,-128,770,72);
 roof(c,0,-122,790,78,34);c.fillRect(-232,-232,464,46);roof(c,0,-226,470,72,28);c.fillRect(-116,-326,232,42);roof(c,0,-320,240,84,22);
 roof(c,-300,-150,170,92,10);roof(c,300,-150,170,92,10);
 poly(c,[[-60,0],[60,0],[44,-60],[-44,-60]]);c.fill();
 if(lit){for(let i=-11;i<=11;i++){if(Math.abs(i)<2)continue;c.fillStyle=lit;c.beginPath();c.roundRect(i*33-8,-114,16,42,[8,8,0,0]);c.fill()}c.beginPath();c.roundRect(-26,-120,52,62,[26,26,0,0]);c.fill();for(let i=-5;i<=5;i++){c.beginPath();c.roundRect(i*38-7,-224,14,28,[7,7,0,0]);c.fill()}for(let i=-2;i<=2;i++)c.fillRect(i*38-6,-318,12,22)}
 if(trim){c.strokeStyle=trim;c.lineWidth=3;for(const[yy,w]of[[-122,395+34],[-226,235+28],[-320,120+22]]){c.beginPath();c.moveTo(-w,yy);c.lineTo(w,yy);c.stroke()}
  c.lineWidth=1.6;for(let k=0;k<6;k++){c.beginPath();c.moveTo(-58+k*2.6,-10*k);c.lineTo(58-k*2.6,-10*k);c.stroke()}}c.restore()}
// kapal: 0 jong (layar tanja), 1 jong China, 2 dhow, 3 perahu
function ship(c,x,y,s,type,col,sail,t,seed=0,rim){c.save();c.translate(x,y+Math.sin(t*.9+seed)*4*s);c.rotate(Math.sin(t*.7+seed)*.015);c.scale(s,s);
 const sl=(p,cc)=>{c.fillStyle=cc||sail;c.beginPath();c.moveTo(...p[0]);for(let i=1;i<=p.length;i++){const a=p[i-1],b=p[i%p.length],mx=(a[0]+b[0])/2+(i%2?0:10),my=(a[1]+b[1])/2+(i%2?5:0);c.quadraticCurveTo(mx,my,b[0],b[1])}c.closePath();c.fill()};
 c.strokeStyle=col;c.lineCap='round';
 if(type==0){for(const[mx,h,k]of[[-62,170,.9],[28,205,1.1],[100,130,.65]]){c.lineWidth=5;c.beginPath();c.moveTo(mx,-20);c.lineTo(mx,-h-12);c.stroke();sl([[mx-52*k,-h*.86],[mx+56*k,-h-16],[mx+66*k,-h*.42],[mx-44*k,-h*.27]]);c.lineWidth=3.4;c.beginPath();c.moveTo(mx-58*k,-h*.85);c.lineTo(mx+62*k,-h-18);c.moveTo(mx-50*k,-h*.255);c.lineTo(mx+72*k,-h*.41);c.stroke();c.lineWidth=.8;for(let i=1;i<5;i++){const u=i/5;c.beginPath();c.moveTo(lp(mx-52*k,mx+56*k,u),lp(-h*.86,-h-16,u));c.lineTo(lp(mx-44*k,mx+66*k,u),lp(-h*.27,-h*.42,u));c.stroke()}}
  c.fillStyle=col;c.beginPath();c.moveTo(-158,-52);c.quadraticCurveTo(-138,20,-80,26);c.lineTo(86,26);c.quadraticCurveTo(150,12,176,-44);c.quadraticCurveTo(110,-16,60,-15);c.lineTo(-84,-17);c.lineTo(-92,-48);c.closePath();c.fill()}
 if(type==1){for(const[mx,h,k]of[[-66,150,.85],[20,200,1.1],[98,125,.7]]){c.lineWidth=5;c.beginPath();c.moveTo(mx,-20);c.lineTo(mx,-h-14);c.stroke();sl([[mx-34*k,-h],[mx+36*k,-h-12],[mx+58*k,-34],[mx-44*k,-34]]);c.lineWidth=2;for(let i=0;i<7;i++){const u=i/6;c.beginPath();c.moveTo(lp(mx-34*k,mx-44*k,u),lp(-h,-34,u));c.lineTo(lp(mx+36*k,mx+58*k,u),lp(-h-12,-34,u));c.stroke()}}
  c.fillStyle=col;c.beginPath();c.moveTo(-160,-70);c.lineTo(-138,16);c.quadraticCurveTo(-120,28,-90,28);c.lineTo(96,28);c.lineTo(150,-46);c.lineTo(128,-48);c.lineTo(110,-20);c.lineTo(-96,-20);c.lineTo(-104,-66);c.closePath();c.fill()}
 if(type==2){c.lineWidth=5;c.beginPath();c.moveTo(-5,-10);c.lineTo(8,-150);c.stroke();sl([[-104,-52],[74,-214],[70,-34]]);c.lineWidth=4;c.beginPath();c.moveTo(-110,-46);c.lineTo(80,-220);c.stroke();c.fillStyle=col;c.beginPath();c.moveTo(-130,-44);c.quadraticCurveTo(-116,22,-60,25);c.lineTo(60,25);c.quadraticCurveTo(110,14,152,-38);c.quadraticCurveTo(60,-8,-60,-14);c.lineTo(-92,-40);c.closePath();c.fill()}
 if(type==3){c.fillStyle=col;c.beginPath();c.moveTo(-250,-62);c.quadraticCurveTo(-214,26,-120,34);c.lineTo(130,34);c.quadraticCurveTo(220,24,268,-80);c.quadraticCurveTo(210,-14,120,-8);c.lineTo(-150,-8);c.quadraticCurveTo(-210,-14,-250,-62);c.fill()}
 if(rim){c.strokeStyle=rim;c.lineWidth=2.4;c.beginPath();if(type==3){c.moveTo(-250,-62);c.quadraticCurveTo(-210,-14,-150,-8);c.lineTo(120,-8);c.quadraticCurveTo(210,-14,268,-80)}else{c.moveTo(-84,-17);c.lineTo(60,-15);c.quadraticCurveTo(110,-16,160,-38)}c.stroke()}
 c.restore()}
// bilah keris berlok; asal di pangkal, menghala -y
function blade(c,L,w,luk){const N=90,l=[],r=[];for(let i=0;i<=N;i++){const u=i/N,ww=w*(1-Math.pow(u,2.4))*(1+.75*Math.exp(-u*14)),o=Math.sin(u*PI*luk)*w*.36*(1-u*.3)*ss(0,.12,u);l.push([o-ww/2-(u<.1?w*.55*(1-u/.1):0),-u*L]);r.push([o+ww/2,-u*L])}poly(c,l.concat(r.reverse()))}
function keris(c,L,col,hilt,edge){const w=L*(L<200?.125:.1);blade(c,L,w,L<200?5:9);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=Math.max(1,L*.008);c.stroke()}
 c.fillStyle=hilt;c.beginPath();c.moveTo(-w*1.5,0);c.lineTo(w*.8,0);c.lineTo(w*.45,w*.35);c.lineTo(w*.38,w*1.6);c.quadraticCurveTo(w*.7,w*2.9,-w*.9,w*3.1);c.quadraticCurveTo(-w*1.3,w*2.5,-w*.55,w*2.1);c.quadraticCurveTo(-w*.35,w*1.3,-w*.4,w*.35);c.closePath();c.fill()}
// ---- tokoh bersendi
const P={stand:{le:4,hd:0,a1:14,e1:26,a2:-12,e2:8,t1:7,k1:4,t2:-9,k2:-12},
 proud:{le:-3,hd:-3,a1:38,e1:-58,a2:-24,e2:10,t1:13,k1:6,t2:-13,k2:-15},
 ready:{le:12,hd:4,a1:72,e1:112,a2:-38,e2:46,t1:46,k1:-6,t2:-26,k2:-52},
 lunge:{le:27,hd:-8,a1:88,e1:94,a2:-66,e2:-34,t1:66,k1:0,t2:-46,k2:-60},
 up:{le:-9,hd:-8,a1:142,e1:166,a2:40,e2:84,t1:32,k1:-10,t2:-24,k2:-46},
 parry:{le:-15,hd:-3,a1:104,e1:158,a2:-30,e2:28,t1:28,k1:-12,t2:-36,k2:-62},
 sembah:{le:14,hd:16,a1:62,e1:142,a2:56,e2:138,t1:58,k1:-88,t2:50,k2:-86},
 kneel:{le:16,hd:26,a1:34,e1:52,a2:14,e2:30,t1:84,k1:-4,t2:-2,k2:-86},
 wound:{le:24,hd:34,a1:22,e1:-70,a2:8,e2:24,t1:62,k1:-88,t2:4,k2:-86},
 sit:{le:4,hd:12,a1:24,e1:74,a2:12,e2:62,t1:88,k1:-70,t2:80,k2:-76},
 point:{le:3,hd:0,a1:84,e1:92,a2:-12,e2:10,t1:8,k1:3,t2:-9,k2:-12}};
const lpP=(a,b,u)=>{const o={};for(const k in a)o[k]=lp(a[k],b[k],u);return o};
function kf(t,ks){if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0])return lpP(ks[i-1][1],ks[i][1],ss(ks[i-1][0],ks[i][0],t));return ks[ks.length-1][1]}
const TUAH={cloth:'#17343a',skin:'#8f5a38',samp:'#6b4a12',gold:'#f0c25a',head:'#7a5514'},JEBAT={cloth:'#5a1319',skin:'#8f5a38',samp:'#2a0c12',gold:'#e58a3c',head:'#8e1f1c',hair:1},
 KAST={cloth:'#2c2a4d',skin:'#8f5a38',samp:'#4d3b20',gold:'#d9b96a',head:'#3a3870'},LEKIR={cloth:'#1f4028',skin:'#8f5a38',samp:'#4d3016',gold:'#d9c46a',head:'#2c5a36'},LEKIU={cloth:'#4a3420',skin:'#8f5a38',samp:'#26333a',gold:'#e0a860',head:'#6b4526'},
 TAMING={cloth:'#3b2430',skin:'#96603c',samp:'#5e1f24',gold:'#e9b04a',head:'#2a1420',bare:1,big:1},LANUN={cloth:'#1c1c26',skin:'#6e4630',samp:'#33262a',gold:'#8a6a4a',head:'#5a2020',ban:1},BENDA={cloth:'#3a3526',skin:'#8f5a38',samp:'#5b4520',gold:'#e6cd8a',head:'#5b4a24',beard:1},SULTAN={cloth:'#a87413',skin:'#96603c',samp:'#c99a2c',gold:'#ffe08a',head:'#d6a530',king:1};
function TJ(c){c.beginPath();c.moveTo(-15,-1);c.lineTo(14,-6);c.quadraticCurveTo(17,-11,14,-16);c.quadraticCurveTo(9,-19,4,-20);c.quadraticCurveTo(-3,-31,-24,-36);c.quadraticCurveTo(-20,-29,-21,-24);c.quadraticCurveTo(-27,-22,-31,-15);c.quadraticCurveTo(-22,-15,-18,-11);c.quadraticCurveTo(-18,-5,-15,-1);c.closePath()}
function TJL(c,g){if(g)c.strokeStyle=g;c.lineWidth=1.3;c.beginPath();c.moveTo(-23,-35.5);c.quadraticCurveTo(-4,-30,4,-20);c.moveTo(-20,-24);c.quadraticCurveTo(-8,-20,13,-15);c.moveTo(-30,-15);c.quadraticCurveTo(-14,-15,4,-10);c.stroke()}
function FACE(c,st){c.save();c.strokeStyle='rgba(25,10,5,.85)';c.lineCap='round';c.lineWidth=1.7;c.beginPath();c.moveTo(5,-2.6);c.lineTo(10.5,-3.4);c.stroke();c.fillStyle='rgba(25,10,5,.9)';c.beginPath();c.ellipse(8,.8,1.9,1.2,0,0,7);c.fill();c.lineWidth=1.2;c.beginPath();c.moveTo(6.5,8.4);c.lineTo(10.5,7.8);c.stroke();c.strokeStyle='rgba(25,10,5,.45)';c.beginPath();c.arc(-3.5,2.5,3,1.2,5);c.stroke();if(!st.beard&&!st.ban){c.strokeStyle='rgba(25,10,5,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(6,6);c.quadraticCurveTo(9,4.6,11.5,6);c.stroke()}c.restore()}
function cap(c,a,b,r1,r2){const an=Math.atan2(b[1]-a[1],b[0]-a[0]);c.beginPath();c.arc(a[0],a[1],r1,an+PI/2,an-PI/2);c.arc(b[0],b[1],r2,an-PI/2,an+PI/2);c.closePath();c.fill()}
const pt=(p,L,a)=>[p[0]+Math.sin(a*D)*L,p[1]+Math.cos(a*D)*L];
// o:{rim,rx,ry,dark,w1:'keris'|'sword',shadow}
function fig(c,x,y,s,face,p,st,o={}){c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale(s*face,s);
 const hip=[0,0],k1=pt(hip,47,p.t1),f1=pt(k1,46,p.k1),k2=pt(hip,47,p.t2),f2=pt(k2,46,p.k2);const low=Math.max(k1[1]+6,f1[1]+7,k2[1]+6,f2[1]+7,8);c.translate(0,-low);
 const sh=pt(hip,-60,-p.le),S1=[sh[0]+4,sh[1]+6],S2=[sh[0]-5,sh[1]+6],e1=pt(S1,33,p.a1),h1=pt(e1,31,p.e1),e2=pt(S2,33,p.a2),h2=pt(e2,31,p.e2),nk=pt(sh,-9,-p.le),hd=pt(nk,-13,-(p.le+p.hd));
 const big=st.big?1.18:1;
 const draw=(m)=>{const F=k=>c.fillStyle=m||k,dk=k=>m||mix(k,'#000000',.35);
  F(dk(st.bare?st.skin:st.cloth));cap(c,S2,e2,9*big,7.4*big);cap(c,e2,h2,7.4*big,6);F(dk(st.skin));c.beginPath();c.arc(h2[0],h2[1],6.4,0,7);c.fill();
  F(dk(st.cloth));cap(c,hip,k2,12.5,10);cap(c,k2,f2,10,7.4);F(dk(st.skin));foot(f2,p.k2);
  F(st.cloth);cap(c,hip,k1,12.5,10);cap(c,k1,f1,10,7.4);F(st.skin);foot(f1,p.k1);
  // rambut/badan
  F(st.bare?st.skin:st.cloth);c.save();c.translate(hip[0],hip[1]);c.rotate(p.le*D);c.beginPath();c.moveTo(-13,4);c.quadraticCurveTo(-13*big,-26,-18*big,-52);c.quadraticCurveTo(-14,-63,-4,-64);c.lineTo(6,-64);c.quadraticCurveTo(18*big,-60,18*big,-47);c.quadraticCurveTo(16,-22,13,4);c.closePath();c.fill();c.restore();
  // sampin
  F(st.samp);sampin();c.fill();
  // kepala
  F(st.skin);cap(c,sh,nk,7,6.5);c.save();c.translate(hd[0],hd[1]);c.rotate((p.le+p.hd)*D);
  if(st.hair){F('#120806');c.beginPath();c.moveTo(-3,-12);c.quadraticCurveTo(-19,-8,-15,16);c.quadraticCurveTo(-10,22,-5,14);c.lineTo(-2,0);c.fill();F(st.skin)}
  c.beginPath();c.moveTo(-10,-10);c.quadraticCurveTo(-14,4,-7,11);c.lineTo(4,15);c.quadraticCurveTo(10,15,10,9);c.lineTo(11,5);c.lineTo(14.5,2);c.lineTo(11.5,-5);c.quadraticCurveTo(11,-14,0,-15);c.closePath();c.fill();
  if(st.beard){F('#c9c0ae');c.beginPath();c.moveTo(2,9);c.lineTo(12,8);c.quadraticCurveTo(13,20,6,28);c.quadraticCurveTo(1,18,2,9);c.fill()}
  F(st.head);if(st.king){c.beginPath();c.moveTo(-13,-5);c.lineTo(13,-7);c.lineTo(15,-22);c.lineTo(8,-17);c.lineTo(3,-38);c.lineTo(-4,-18);c.lineTo(-13,-24);c.closePath();c.fill()}
  else if(st.ban){c.beginPath();c.moveTo(-13,-4);c.lineTo(13,-7);c.quadraticCurveTo(10,-20,-2,-19);c.quadraticCurveTo(-13,-17,-13,-4);c.fill();c.beginPath();c.moveTo(-11,-8);c.lineTo(-28,-2);c.lineTo(-22,8);c.closePath();c.fill()}
  else{TJ(c);c.fill()}
  c.restore();
  // lengan dekat
  F(st.bare?st.skin:mix(st.cloth,'#ffffff',.06));cap(c,S1,e1,10*big,8*big);cap(c,e1,h1,8*big,6.4);F(st.skin);c.beginPath();c.arc(h1[0],h1[1],6.8,0,7);c.fill()};
 const foot=(f,a)=>{c.save();c.translate(f[0],f[1]);if(a<-55)c.rotate(PI*.42);c.beginPath();c.ellipse(5,3,12,5,0,0,7);c.fill();c.restore()};
 const q1=pt(hip,40,p.t1),q2=pt(hip,40,p.t2);const sampin=()=>{const L=q1[0]<q2[0]?q1:q2,R=q1[0]<q2[0]?q2:q1;c.beginPath();c.moveTo(-15+Math.sin(p.le*D)*8,-9);c.lineTo(15+Math.sin(p.le*D)*8,-9);c.quadraticCurveTo(17,4,R[0]+14,R[1]+2);c.quadraticCurveTo((L[0]+R[0])/2,Math.max(L[1],R[1])+9,L[0]-13,L[1]+2);c.quadraticCurveTo(-17,4,-15,-9);c.closePath()};
 const weap=(k,h,a,m)=>{c.save();c.translate(h[0],h[1]);c.rotate((180-a)*D);if(k=='keris'){c.translate(0,-3);keris(c,66,m||o.steel||'#dfe3df',m||'#7a4a1c',null)}else if(k=='sword'){c.fillStyle=m||'#aab';c.beginPath();c.moveTo(-3,4);c.quadraticCurveTo(-7,-46,10,-84);c.quadraticCurveTo(8,-40,4,4);c.fill()}else if(k=='spear'){c.fillStyle=m||'#5a3a20';c.fillRect(-2.2,-90,4.4,170);c.fillStyle=m||'#ccd';c.beginPath();c.moveTo(-6,-90);c.lineTo(0,-120);c.lineTo(6,-90);c.fill()}c.restore()};
 if(o.rim){c.save();c.translate((o.rx??-2.4)*face,o.ry??-2);draw(o.rim);if(o.w1)weap(o.w1,h1,o.wa??p.e1,o.rim);c.restore()}
 if(o.w1)weap(o.w1,h1,o.wa??p.e1);if(o.w2)weap(o.w2,h2,o.wb??p.e2);
 draw(o.solid);
 if(!o.solid){// perincian emas
  c.save();sampin();c.clip();c.strokeStyle=rg(st.gold,.5);c.lineWidth=1;for(let i=-14;i<16;i++){c.beginPath();c.moveTo(i*8-60,-20);c.lineTo(i*8+20,60);c.moveTo(i*8+60,-20);c.lineTo(i*8-20,60);c.stroke()}c.restore();
  c.save();c.rotate(p.le*D);c.fillStyle=st.gold;c.fillRect(-14.5,-12,29,5);c.fillRect(-14,-5,28,1.6);if(!st.bare){c.strokeStyle=rg(st.gold,.75);c.lineWidth=1.6;c.beginPath();c.moveTo(3,-63);c.quadraticCurveTo(10,-54,8,-34);c.stroke()}else{c.strokeStyle=st.gold;c.lineWidth=2.4;c.beginPath();c.moveTo(-9,-60);c.quadraticCurveTo(4,-40,13,-58);c.stroke()}c.restore();
  c.save();c.translate(hd[0],hd[1]);c.rotate((p.le+p.hd)*D);c.strokeStyle=st.gold;c.lineWidth=2;c.beginPath();c.moveTo(-13.5,-4.5);c.lineTo(13,-8.5);c.stroke();if(!st.ban&&!st.king){TJL(c)}FACE(c,st);if(st.king){c.fillStyle='#c0262b';c.beginPath();c.arc(2,-13,2.6,0,7);c.fill()}c.restore();
  const cf=(a,b)=>{const u=.86,q=[lp(a[0],b[0],u),lp(a[1],b[1],u)],r=[lp(a[0],b[0],.93),lp(a[1],b[1],.93)];c.strokeStyle=st.gold;c.lineWidth=12.5;c.lineCap='butt';c.beginPath();c.moveTo(...lp2(q,r,.3));c.lineTo(...lp2(q,r,.75));c.stroke()};cf(e1,h1);
  if(o.belt){c.save();c.translate(6,-8);c.rotate(.6+p.le*D);c.fillStyle='#7a4a1c';c.fillRect(-2,-16,4,13);c.fillStyle=st.gold;c.fillRect(-7,-5,14,4);c.restore()}}
 const m=c.getTransform();const wp=(h,L,a)=>{const q=pt(h,L,a);const r=m.transformPoint(new DOMPoint(q[0],q[1]));return[r.x,r.y]};const res={h1:wp(h1,0,0),tip:wp(h1,60,o.wa??p.e1)};c.restore();return res}
const lp2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
// duduk bersila
function seated(c,x,y,s,face,st,o={}){c.save();c.translate(x,y);c.scale(s*face,s);const go=(m,dx,dy)=>{c.save();c.translate(dx,dy);const F=k=>c.fillStyle=m||k;F(st.samp);c.beginPath();c.moveTo(-42,-2);c.quadraticCurveTo(-46,-20,-14,-28);c.lineTo(16,-28);c.quadraticCurveTo(50,-20,46,-2);c.quadraticCurveTo(0,6,-42,-2);c.fill();
  F(st.cloth);c.beginPath();c.moveTo(-17,-18);c.quadraticCurveTo(-24,-60,-14,-80);c.quadraticCurveTo(0,-90,14,-80);c.quadraticCurveTo(24,-60,18,-18);c.fill();cap(c,[12,-74],[22,-46],9,7.5);cap(c,[22,-46],[34,-26],7.5,6);cap(c,[-12,-74],[-24,-46],9,7.5);cap(c,[-24,-46],[-28,-24],7.5,6);
  F(st.skin);c.fillRect(-5,-92,11,12);c.beginPath();c.arc(35,-25,6,0,7);c.fill();c.save();c.translate(1,-102+(o.nod||0));c.rotate((o.tilt||0)*D);c.beginPath();c.moveTo(-10,-10);c.quadraticCurveTo(-14,4,-7,11);c.lineTo(4,15);c.quadraticCurveTo(10,15,10,9);c.lineTo(14.5,2);c.lineTo(11.5,-5);c.quadraticCurveTo(11,-14,0,-15);c.closePath();c.fill();if(st.beard){F('#c9c0ae');c.beginPath();c.moveTo(2,9);c.lineTo(12,8);c.quadraticCurveTo(13,20,6,28);c.quadraticCurveTo(1,18,2,9);c.fill()}
  F(st.head);c.beginPath();if(st.king){c.moveTo(-13,-5);c.lineTo(13,-7);c.lineTo(16,-23);c.lineTo(8,-18);c.lineTo(2,-42);c.lineTo(-5,-18);c.lineTo(-14,-25)}else{TJ(c)}c.closePath();c.fill();if(!m){if(!st.king)TJL(c,st.gold);FACE(c,st);c.strokeStyle=st.gold;c.lineWidth=2;c.beginPath();c.moveTo(-13,-4.5);c.lineTo(13,-8.5);c.stroke()}c.restore();
  if(!m){c.fillStyle=st.gold;c.fillRect(-18,-32,36,5);c.strokeStyle=rg(st.gold,.7);c.lineWidth=1.4;c.beginPath();c.moveTo(2,-84);c.lineTo(3,-36);c.stroke()}c.restore()};
 if(o.rim)go(o.rim,(o.rx??-2.2),-2);go(null,0,0);c.restore()}
function flames(c,x0,x1,y,h,t,a=1,seed=0){c.save();[['#7a1206',1,1.0],['#d8400c',.76,1.35],['#ff8f1f',.52,1.7],['#ffd873',.27,2.1]].forEach(([k,m,sp],li)=>{const n=Math.max(3,Math.round((x1-x0)/(92-li*13))),st=(x1-x0)/n;c.fillStyle=k;c.beginPath();c.moveTo(x0,y);for(let i0=0;i0<n;i0++){const x=x0+i0*st,i=i0+seed*31+li*97,ed=Math.min(1,.3+Math.min(i0,n-1-i0)*.35),hh=ed*h*m*(.4+.95*ns(t*sp*1.5+hs(i)*50)*(.65+.6*hs(i*3))),sw=(ns(t*sp+hs(i+5)*30)-.5)*st*1.1,lo=y-(i0<n-1?h*m*.13:0),l0=i0?y-h*m*.13:y,tx=x+st*.5+sw,ty=y-hh;
  c.bezierCurveTo(x-st*.22,l0-hh*.34,x+st*.42+sw*.2,y-hh*.55,tx,ty);c.bezierCurveTo(tx+st*.02,y-hh*.68,x+st*1.24,y-hh*.42,x+st,lo)}c.closePath();c.globalAlpha=a*(li==0?.72:.86);c.fill()});c.restore()}
function torch(c,x,y,h,t){for(const[k,m]of[['#c8380c',1],['#ff9a28',.7],['#ffe79a',.4]]){const H1=h*m*(.85+.3*ns(t*5+x)),w=h*.3*m,s=(ns(t*4+x*2)-.5)*h*.35;c.fillStyle=k;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-w*1.7,y-H1*.15,x-w*.5,y-H1*.6,x+s,y-H1);c.bezierCurveTo(x+w*.5,y-H1*.6,x+w*1.7,y-H1*.15,x,y);c.fill()}}
function embers(c,n,t,x0,x1,y,h,col,seed=0,sz=1){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const sp=.09+.13*hs(i+seed),u=(t*sp+hs(i*7+seed))%1,x=lp(x0,x1,hs(i*3+seed))+Math.sin(t*1.3+i)*34*u+u*50,yy=y-u*h,a=Math.sin(u*PI)*(.55+.45*Math.sin(t*7+i));c.fillStyle=rg(col,a);c.beginPath();c.arc(x,yy,(1.3+2.6*hs(i*5+seed))*sz,0,7);c.fill()}c.restore()}
function spark(c,x,y,u,col='#fff0b8'){if(u<0||u>1)return;c.save();glow(c,x,y,190*(1-u*.4),col,(1-u)*.95);c.globalCompositeOperation='lighter';c.strokeStyle=rg(col,1-u);for(let i=0;i<20;i++){const a=hs(i*3)*7,r=26+u*170*(.4+hs(i));c.lineWidth=3*(1-u)+.5;c.beginPath();c.moveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}c.restore()}
function cam(c,z,x=0,y=0,f){c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2+x,-H/2+y);if(f)f()}
function txt(c,s,x,y,size,col,font='Cinzel',al='center',ls=0,w=600){c.font=`${w} ${size}px ${font}`;c.textAlign=al;c.letterSpacing=ls+'px';c.fillStyle=col;c.textBaseline='alphabetic';c.fillText(s,x+(al=='center'?ls/2:0),y)}

const CW=1080,CH=1920;function px(c){c.setTransform(1,0,0,1,0,0)}function full(c){c.save();px(c);c.fillRect(0,0,CW,CH);c.restore()}
