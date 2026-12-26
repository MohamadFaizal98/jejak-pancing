const SC={};let MAP=null;
const pk='#0b0714';
function gulls(c,t,x,y,n,col){c.strokeStyle=col;c.lineCap='round';for(let i=0;i<n;i++){const xx=x+hs(i)*420+t*(22+9*hs(i+4)),yy=y+hs(i+9)*130+Math.sin(t+i)*8,f=Math.sin(t*5+i*2)*7,s=.8+hs(i+2)*.7;c.lineWidth=2.6;c.beginPath();c.moveTo(xx-17*s,yy-f);c.quadraticCurveTo(xx-6*s,yy-7,xx,yy);c.quadraticCurveTo(xx+6*s,yy-7,xx+17*s,yy-f);c.stroke()}}
function gold(c,y0,y1){return lg(c,0,y0,0,y1,[[0,'#fff3c4'],[.45,'#f3c45c'],[.55,'#c98a24'],[1,'#ffe6a0']])}
// 1 tajuk
SC.title=(c,t,d)=>{const r=ss(0,d,t);sky(c,[[0,'#120a26'],[.35,'#45183f'],[.55,'#a43c36'],[.68,'#ef9a45']]);
 for(let i=0;i<70;i++){c.fillStyle=`rgba(255,240,210,${(.25+.4*hs(i+3))*(.6+.4*Math.sin(t*2+i))})`;c.fillRect(hs(i)*W,-420+hs(i*3)*760,2.4,2.4)}
 cam(c,1.0+.05*r);sun(c,W/2,lerpY(780,690,r),120,'#ff9a3c','#fff0b0');for(let i=0;i<7;i++)cloud(c,(i*330+t*7)%2300-150,560+hs(i)*130,1+hs(i+4)*.6,rg('#5a1c3a',.5),i+3);
 sea(c,735,'#8a3436','#150a22',t,W/2,'#ffc878');ship(c,1420-t*14,752,.62,0,'#1a0b1c','#3a1426',t,1,'#ff9a50');ship(c,420-t*8,744,.36,1,'#2a1024','#4a1a2c',t,3);
 wave(c,905,12,90,t*.8,'#1d0d26',rg('#ff9a50',.22));wave(c,985,15,120,t+2,'#0e0718',rg('#ff9a50',.14));
 px(c);const a=ss(.5,1.7,t);c.globalAlpha=a*ss(d,d-.6,t);c.shadowColor='rgba(20,4,20,.75)';c.shadowBlur=36;const sp=lp(44,24,ss(.4,4.5,t));txt(c,'HANG',540,520,250,gold(c,335,522),'Cinzel','center',sp,700);txt(c,'TUAH',540,760,250,gold(c,575,762),'Cinzel','center',sp,700);c.shadowBlur=14;
 c.globalAlpha*=ss(1.3,2.4,t);c.strokeStyle='#f3c45c';c.lineWidth=2.5;const L=330*ss(1.2,2.6,t);c.beginPath();c.moveTo(540-L,830);c.lineTo(518,830);c.moveTo(562,830);c.lineTo(540+L,830);c.stroke();c.save();c.translate(540,830);c.rotate(PI/4);c.strokeRect(-9,-9,18,18);c.restore();
 txt(c,'Laksamana Melaka',540,920,76,'#ffe9bd','CormI','center',4,600)};
function lerpY(a,b,t){return lp(a,b,t)}
// 2 pelabuhan
SC.harbour=(c,t,d)=>{const p=t/d;sky(c,[[0,'#2b6f86'],[.4,'#e2b26a'],[.62,'#ffdf9a']]);cam(c,1.06+.05*p,30-60*p,0);sun(c,1240,480,72,'#ffd27a','#fffbe0');for(let i=0;i<8;i++)cloud(c,(i*300+t*6)%2400-200,170+hs(i+2)*210,1+hs(i)*.8,rg('#fff0cc',.36),i+11);gulls(c,t,820,300,6,'#4a3a3a');
 c.save();c.translate(-10*p,0);hills(c,610,130,.0022,4,'#a88f6c');hills(c,625,90,.004,9,'#7d7356');c.restore();sea(c,600,'#e5b46a','#1c5260',t,1240,'#fff0b8',.6);
 const S1=[[1050,640,.42,2],[1660,632,.36,1],[820,628,.26,0],[1400,690,.62,0],[1790,735,.72,2],[1130,770,.9,1]];S1.forEach(([x,y,s,k],i)=>ship(c,x+(i%2?-1:1)*t*(5+5*s),y,s,k,mix('#5b3a26','#23140f',s),['#c4552f','#a8322a','#e9d3a0'][k==1?1:k==2?2:0],t,i,rg('#ffd890',.7)));
 // bandar
 c.save();c.translate(-34*p,0);c.fillStyle='#4a4a30';c.beginPath();c.moveTo(-300,640);c.quadraticCurveTo(300,560,690,700);c.quadraticCurveTo(800,770,640,820);c.lineTo(-300,900);c.fill();istana(c,300,625,.62,'#3a2417',rg('#ffce6a',.9),'#d99b3e');palm(c,610,690,230,'#2c2a1a',t,3,.8);palm(c,40,660,270,'#2c2a1a',t,8,-.5);
 for(const[x,y,s]of[[90,770,.95],[300,790,1],[500,785,.9],[655,772,.72]])house(c,x,y,s,'#2e1b12',rg('#ffc65c',.9));
 c.restore();c.save();c.translate(-80*p,0);c.fillStyle='#1c100c';c.fillRect(-300,900,1130,16);for(let i=0;i<14;i++)c.fillRect(-120+i*70,905,11,130);
 const cr=[[180,LEKIR,'stand'],[270,BENDA,'point'],[470,KAST,'stand'],[640,LEKIU,'proud']];cr.forEach(([x,s,q],i)=>fig(c,x,900,.78,i%2?-1:1,lpP(P[q],P.stand,.3+.3*Math.sin(t*1.4+i)),s,{rim:'#ffd890'}));
 c.fillStyle='#5b3117';for(const[x,y]of[[360,900],[394,900],[377,868],[560,900]]){c.beginPath();c.roundRect(x-16,y-32,32,32,5);c.fill();c.strokeStyle='#c98f45';c.lineWidth=2;c.strokeRect(x-12,y-24,24,16)}
 c.restore();const w=wave(c,985,9,110,t*.9,'#0f3440',rg('#ffe0a0',.3));c.save();c.translate(-110*p,0);palm(c,1830,1130,620,'#120d0a',t,5,-.9);c.restore()};
// 3 lima sahabat
SC.friends=(c,t,d,q,X)=>{const z=1.08-.08*ss(0,8,t);sky(c,[[0,'#3a1430'],[.35,'#b2442f'],[.6,'#f7a944'],[.8,'#ffe09a']]);cam(c,z,0,-20*(z-1)*5);sun(c,W/2,560,250,'#ffb648','#fff4c8');for(let i=0;i<9;i++)cloud(c,(i*280+t*9)%2400-200,180+hs(i+5)*360,1+hs(i)*.9,rg('#7a2430',.32),i+21);gulls(c,t,300,250,5,'#4a1828');
 hills(c,790,150,.0026,14,'#a04a34');hills(c,840,120,.0034,31,'#6b2a30');c.fillStyle='#1b0c17';c.beginPath();c.moveTo(-300,1000);c.quadraticCurveTo(500,820,W/2,815);c.quadraticCurveTo(1420,820,W+300,1000);c.lineTo(W+300,H+1000);c.lineTo(-300,H+1000);c.fill();
 c.strokeStyle='#1b0c17';c.lineWidth=3;for(let i=0;i<190;i++){const x=i*11-60,u=(x-W/2)/1100,y=822+u*u*165,h=15+hs(i)*24,sw=Math.sin(t*1.6+x*.01)*7;c.beginPath();c.moveTo(x,y+8);c.quadraticCurveTo(x+sw*.4,y-h*.5,x+sw,y-h);c.stroke()}
 const n0=q[2][0],L=q[2][1];const F=[['HANG TUAH',W/2,820,2.18,TUAH,'proud',q[1][0]-.1,1],['JEBAT',1150,836,1.72,JEBAT,'proud',n0+X.nm[0],-1],['KASTURI',770,836,1.72,KAST,'stand',n0+X.nm[1],1],['LEKIR',1312,850,1.6,LEKIR,'stand',n0+X.nm[2],-1],['LEKIU',608,850,1.6,LEKIU,'proud',n0+X.nm[3],1]];
 [3,4,1,2,0].forEach(i=>{const[f,x,y,s,st,ps,at,fc]=F[i];const u=ss(at-.35,at+.5,t);if(u<=0)return;const br=Math.sin(t*1.5+i)*1.4,pp={...P[ps]};pp.le+=br*.4;pp.a1+=br;c.save();c.globalAlpha=u;fig(c,x+(1-u)*fc*-70,y,s,fc,pp,st,{rim:'#ffdc8c',belt:1,rx:-1.8});c.restore();
  const v=ss(at-.05,at+.6,t);c.save();c.globalAlpha=v;c.shadowColor='rgba(30,5,15,.8)';c.shadowBlur=14;txt(c,f,x,y+(i?50:112)+(1-v)*14,i?33:44,'#ffe3a0','Cinzel','center',3,700);c.restore()})};
// 4 lanun
SC.pirates=(c,t,d)=>{const fl=[1.25,3.55].reduce((a,k)=>a+(t>k?Math.exp(-(t-k)*5)*(.7+.3*Math.sin(t*70)):0),0);sky(c,[[0,mix('#060b1c','#8fb0e0',cl(fl*.7))],[.5,mix('#16304a','#b8d0f0',cl(fl*.7))],[.75,'#3a6272']]);cam(c,1.04+.05*t/d,Math.sin(t*1.1)*9,Math.sin(t*1.4)*7,()=>c.rotate(0));
 glow(c,1330,230,380,'#bcd6ff',.35);c.fillStyle='#e8f0ff';c.beginPath();c.arc(1330,230,62,0,7);c.fill();for(let i=0;i<11;i++)cloud(c,(i*250+t*30)%2500-250,90+hs(i+1)*270,1.5+hs(i)*1.2,rg('#0a1426',.62),i+41);
 if(fl>.05){c.save();c.strokeStyle=rg('#eaf3ff',cl(fl*1.4));c.shadowColor='#a8c8ff';c.shadowBlur=30;c.lineWidth=5;let x=t<3?520:1640,y=60;c.beginPath();c.moveTo(x,y);for(let i=0;i<9;i++){x+=(hs(i+Math.floor(t))-.5)*110;y+=62;c.lineTo(x,y)}c.stroke();c.restore()}
 wave(c,640,16,120,t*1.1,'#163c50',rg('#9cc8dc',.35));wave(c,700,20,140,t*1.2+2,'#113144',rg('#9cc8dc',.3));
 const adv=ss(.2,3.2,t),by=(x,ph)=>770+Math.sin(t*1.7+ph)*17,rt=(ph)=>Math.sin(t*1.7+ph+1)*.045;
 c.save();c.translate(1370-adv*70,by(0,2));c.rotate(rt(2));ship(c,0,0,1.55,0,'#0c0d16','#3d1a22',0,0,'#7ea8c0');[[-150,'parry'],[-20,'up'],[115,'ready']].forEach(([x,q],i)=>{const u=.5+.5*Math.sin(t*4+i*2);fig(c,x,-26,1.1,-1,lpP(P[q],P.up,u*.7),LANUN,{rim:'#8fbcd4',w1:'sword'})});c.restore();
 c.save();c.translate(lp(330,640,adv),by(0,0)+20);c.rotate(rt(0));const cr=[[-205,LEKIU,'ready'],[-110,LEKIR,'up'],[-10,KAST,'ready'],[90,JEBAT,'up'],[198,TUAH,'lunge']];cr.forEach(([x,s,q],i)=>{const u=.5+.5*Math.sin(t*4.2+i*1.7);fig(c,x,-12,1.22,1,lpP(P[q],i==4?P.ready:P.up,u*(i==4?.35:.45)),s,{rim:i==4?'#ffe0a0':'#a8d0e4',w1:'keris'})});ship(c,0,0,1.3,3,'#110d12','#000',0,0,'#d9a860');c.restore();
 for(let k=0;k<3;k++)spark(c,985+k*22,560-k*28,(t-2.5-k*.75)/.45);
 const f=wave(c,850,24,150,t*1.5+1,'#0c2636',rg('#b4dcec',.4));wave(c,955,28,190,t*1.7+4,'#071826',rg('#b4dcec',.25));
 c.strokeStyle='rgba(190,215,235,.26)';c.lineWidth=1.6;c.beginPath();for(let i=0;i<230;i++){const x=hs(i)*2300-150-((t*260)%400),y=((hs(i*3)*2300+t*1500*(.8+hs(i)*.4))%2300)-600;c.moveTo(x,y);c.lineTo(x-13,y+48)}c.stroke();px(c);if(fl>.02){c.fillStyle=rg('#dce9ff',cl(fl)*.22);full(c)}};
// balairung
function hall(c,t,m){const[bg1,bg2,pil,drp,lit]=m;c.fillStyle=lg(c,0,0,0,H,[[0,bg1],[1,bg2]]);c.fillRect(-300,-1000,W+600,H+2000);
 c.strokeStyle=rg(lit,.09);c.lineWidth=2;for(let y=-610;y<760;y+=76)for(let x=-100;x<2050;x+=76){c.beginPath();c.moveTo(x,y-26);c.lineTo(x+26,y);c.lineTo(x,y+26);c.lineTo(x-26,y);c.closePath();c.stroke();c.strokeRect(x-6,y-6,12,12)}
 glow(c,1420,480,760,lit,.42);
 // langsir & singgahsana
 c.fillStyle=drp;c.beginPath();c.moveTo(1130,90);c.lineTo(1710,90);c.quadraticCurveTo(1700,400,1690,690);c.lineTo(1150,690);c.quadraticCurveTo(1140,400,1130,90);c.fill();c.save();c.clip();for(let i=0;i<20;i++){c.fillStyle=i%2?'rgba(0,0,0,.14)':'rgba(255,240,180,.07)';c.fillRect(1130+i*30,90,15,640)}c.restore();
 c.fillStyle='#e0ac3c';for(let i=0;i<20;i++){c.beginPath();c.moveTo(1130+i*29.5,88);c.lineTo(1159+i*29.5,88);c.lineTo(1144+i*29.5,124);c.fill()}
 c.fillStyle=mix(pil,'#000000',.25);c.fillRect(1090,690,660,34);c.fillRect(1040,724,760,34);c.fillRect(990,758,860,40);c.fillStyle='#d9a53a';for(const[x,y,w]of[[1090,690,660],[1040,724,760],[990,758,860]])c.fillRect(x,y,w,4);
 c.fillStyle='#8a1f22';c.beginPath();c.roundRect(1300,650,240,42,18);c.fill();c.strokeStyle='#e8b84a';c.lineWidth=3;c.stroke();
 // payung
 c.fillStyle='#e3b341';c.fillRect(1584,330,7,362);c.beginPath();c.moveTo(1440,345);c.quadraticCurveTo(1500,232,1588,224);c.quadraticCurveTo(1676,232,1736,345);c.closePath();c.fill();c.fillStyle='#b27d1c';for(let i=0;i<14;i++){c.beginPath();c.arc(1451+i*21,346,10,0,PI);c.fill()}
 c.fillStyle=lg(c,0,790,0,H,[[0,mix(bg2,'#000000',.15)],[1,'#0a0508']]);c.fillRect(-300,797,W+600,1600);c.fillStyle=rg(lit,.10);for(let i=0;i<7;i++)c.fillRect(-300,810+i*i*7+i*8,W+600,2)}
function pillars(c,pil,off=0){for(const x of[150,860,1880]){c.save();c.translate(x+off,0);c.fillStyle=lg(c,-34,0,34,0,[[0,mix(pil,'#000000',.45)],[.4,pil],[1,mix(pil,'#000000',.6)]]);c.fillRect(-32,-1000,64,1810);c.fillRect(-46,780,92,40);c.fillRect(-46,70,92,24);c.fillStyle='#d9a53a';c.fillRect(-32,110,64,5);c.fillRect(-32,740,64,5);c.strokeStyle='rgba(217,165,58,.5)';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(0,135+i*26);c.lineTo(18,148+i*26);c.lineTo(0,161+i*26);c.lineTo(-18,148+i*26);c.closePath();c.stroke()}c.restore()}}
function lamp(c,x,y,t,col='#ffc25a'){c.strokeStyle='#b8862e';c.lineWidth=2.5;c.beginPath();c.moveTo(x,-1000);c.lineTo(x,y-20);c.stroke();c.fillStyle='#b8862e';c.beginPath();c.moveTo(x-28,y-8);c.quadraticCurveTo(x,y+30,x+28,y-8);c.fill();const f=1+.12*Math.sin(t*11+x)+.1*ns(t*9+x);glow(c,x,y-20,200*f,col,.5);c.fillStyle='#fff0b0';c.beginPath();c.moveTo(x-7,y-10);c.quadraticCurveTo(x-6,y-24,x,y-38*f);c.quadraticCurveTo(x+6,y-24,x+7,y-10);c.fill()}
SC.court=(c,t,d)=>{cam(c,1.02+.06*t/d,-40*t/d,0);const pil='#6b2a1a';hall(c,t,['#3a1512','#7a3a1c',pil,'#c98f22','#ffc860']);seated(c,1420,655,1.75,-1,SULTAN,{rim:'#fff0b0',tilt:3+2*Math.sin(t)});pillars(c,pil);lamp(c,520,300,t);lamp(c,1010,260,t+3);
 seated(c,1850,872,1.35,-1,LEKIR,{rim:'#ffce78'});seated(c,1690,905,1.45,-1,BENDA,{rim:'#ffce78',tilt:Math.sin(t*1.2)*3});
 const u=ss(.1,1.3,t);[[250,KAST,2],[400,JEBAT,1]].forEach(([x,s,i])=>fig(c,x,900,1.5,1,P.sembah,s,{rim:'#ffce78'}));fig(c,690,915,1.75,1,lpP(P.kneel,P.sembah,u),TUAH,{rim:'#ffe3a0'})};
// 5 Majapahit
function candi(c,x,y,s,dir,col,lit){c.save();c.translate(x,y);c.scale(s*dir,s);let w=250,yy=0;for(let i=0;i<9;i++){const h=78-i*4;c.fillStyle=mix(col,'#000000',.05*(i%2));c.fillRect(0,yy-h,w,h+1);c.fillStyle=mix(col,'#ffffff',.08);c.fillRect(0,yy-h-9,w+17,13);c.fillStyle=rg(lit,.5);c.fillRect(0,yy-h-10,w+17,2.5);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;for(let k=1;k<4;k++)c.strokeRect(w*k/4-15,yy-h+16,30,h-30);c.fillStyle=mix(col,'#ffffff',.05);poly(c,[[w+2,yy-h-9],[w+17,yy-h-9],[w+19,yy-h-34]]);c.fill();yy-=h;w-=24}poly(c,[[0,yy],[30,yy],[0,yy-70]]);c.fill();c.restore()}
SC.gate=(c,t,d)=>{const p=t/d,hit=[2.7,3.7,4.6,5.35];const sh=hit.reduce((a,k)=>a+(t>k?Math.exp(-(t-k)*8):0),0);sky(c,[[0,'#24103a'],[.4,'#7a2a4c'],[.68,'#f08a4a']]);cam(c,1.03+.12*ss(1.8,5.5,t),Math.sin(t*60)*5*sh,-38+Math.sin(t*47)*4*sh);sun(c,W/2,560,150,'#ff9850','#ffeab0');for(let i=0;i<7;i++)cloud(c,(i*320+t*8)%2400-200,150+hs(i+5)*260,1.1+hs(i)*.7,rg('#3a1238',.45),i+61);
 hills(c,800,260,.0016,52,'#6a2a48');c.save();c.fillStyle='#4a1c3a';for(const[x,s]of[[210,.42],[1720,.5]]){candi(c,x,800,s,1,'#4a1c3a','#a04858');candi(c,x,800,s,-1,'#4a1c3a','#a04858')}c.restore();
 candi(c,W/2-265,850,1.06,-1,'#6b2c26','#ff9a5a');candi(c,W/2+265,850,1.06,1,'#6b2c26','#ff9a5a');c.fillStyle=lg(c,0,840,0,H,[[0,'#5a2428'],[1,'#160812']]);c.fillRect(-300,845,W+600,1600);c.fillStyle='rgba(255,170,100,.16)';for(let i=0;i<6;i++)c.fillRect(-300,850+i*i*9,W+600,2.5);
 for(const x of[300,1620]){c.fillStyle='#2a1014';c.fillRect(x-7,720,14,170);c.beginPath();c.moveTo(x-28,715);c.lineTo(x+28,715);c.lineTo(x+14,745);c.lineTo(x-14,745);c.fill();glow(c,x,680,230,'#ff9a3c',.55);torch(c,x,722,105,t)}
 const T=kf(t,[[0,P.stand],[1.2,P.stand],[2,P.ready],[2.45,P.up],[2.7,P.lunge],[3.2,P.ready],[3.7,P.parry],[4.2,P.up],[4.6,P.lunge],[5,P.up],[5.35,P.lunge],[5.7,P.lunge],[6.4,P.proud]]),M=kf(t,[[0,P.proud],[1.4,P.proud],[2.1,P.ready],[2.7,P.parry],[3.35,P.up],[3.7,P.lunge],[4.2,P.ready],[4.6,P.parry],[5.1,P.ready],[5.35,P.parry],[6.1,P.wound]]);
 const tx=kf1(t,[[0,560],[1.8,700],[2.7,830],[3.2,790],[3.7,770],[4.6,850],[5.35,890]]),mx=kf1(t,[[0,1370],[1.8,1240],[2.7,1110],[3.7,1060],[4.6,1130],[5.35,1200],[6.1,1330]]);
 for(const x of[tx,mx]){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,932,120,13,0,0,7);c.fill()}
 fig(c,mx,930,2.0,-1,M,TAMING,{rim:'#ffc080',w1:t<5.4?'keris':null});if(t>=5.4){const u=cl((t-5.4)/.8);c.save();c.translate(mx-70+u*130,930-Math.sin(u*PI)*330-6);c.rotate(u*9+1.7);keris(c,125,'#e8ece4','#7a4a1c');c.restore()}
 fig(c,tx,930,1.92,1,T,TUAH,{rim:'#ffd8a0',w1:'keris'});hit.forEach((k,i)=>spark(c,(tx+mx)/2+10,640+(i%2)*40,(t-k)/.5));embers(c,30,t,0,W,900,600,'#ffb060',3)};
const kf1=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0])return lp(ks[i-1][1],ks[i][1],ss(ks[i-1][0],ks[i][0],t));return ks[ks.length-1][1]};
// 6 keris
SC.keris=(c,t,d)=>{const g=c.createRadialGradient(540,820,60,540,820,1150);g.addColorStop(0,'#5a3410');g.addColorStop(.45,'#2a1210');g.addColorStop(1,'#08040a');c.fillStyle=g;full(c);cam(c,1+.06*t/d);
 c.save();c.translate(W/2,470);c.rotate(t*.05);c.globalCompositeOperation='lighter';for(let i=0;i<24;i++){c.rotate(PI/12);c.fillStyle=lg(c,0,0,0,-900,[[0,rg('#ffb84a',.16*(.6+.4*Math.sin(t*1.5+i*2)))],[1,rg('#ffb84a',0)]]);poly(c,[[0,0],[-62,-900],[62,-900]]);c.fill()}c.restore();
 c.save();c.translate(W/2,470);c.strokeStyle=rg('#e8b04a',.32);c.lineWidth=2.4;for(let r=0;r<2;r++){c.save();c.rotate((r?-1:1)*t*.06);const n=r?32:24,R=r?430:345;for(let i=0;i<n;i++){c.rotate(2*PI/n);c.beginPath();c.moveTo(0,-R);c.quadraticCurveTo(34,-R-24,0,-R-62);c.quadraticCurveTo(-34,-R-24,0,-R);c.stroke();c.beginPath();c.arc(0,-R-22,5,0,7);c.stroke()}c.beginPath();c.arc(0,0,R-8,0,7);c.stroke();c.restore()}c.restore();
 const u=ss(0,1.8,t),L=560;glow(c,W/2,470,560,'#ffc860',.5*u);c.save();c.translate(W/2,lp(860,735,u)+Math.sin(t*1.3)*7);c.rotate(Math.sin(t*.6)*.035);c.globalAlpha=ss(0,.7,t);
 const w=L*.1;c.shadowColor='#ffcf70';c.shadowBlur=46;blade(c,L,w,9);c.fillStyle=lg(c,-w,0,w,0,[[0,'#6d6a66'],[.42,'#e9e6da'],[.52,'#8d8a84'],[1,'#3c3a3e']]);c.fill();c.shadowBlur=0;
 c.save();blade(c,L,w,9);c.clip();c.lineWidth=1.7;for(let k=-5;k<=5;k++){c.strokeStyle=k%2?'rgba(255,250,230,.5)':'rgba(30,24,30,.45)';c.beginPath();for(let i=0;i<=120;i++){const v=i/120,o=Math.sin(v*PI*9)*w*.36*(1-v*.3)*ss(0,.12,v)+k*6*(1-v*.8)+Math.sin(v*60+k*2)*2.6;c[i?'lineTo':'moveTo'](o,-v*L)}c.stroke()}
 const sy=-((t*.55)%1.6)*L;c.fillStyle=lg(c,0,sy-90,0,sy+90,[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,255,240,.95)'],[1,'rgba(255,255,255,0)']]);c.fillRect(-120,sy-90,240,180);c.restore();
 // hulu emas
 const G=lg(c,-w*1.4,0,w,0,[[0,'#8a5a14'],[.4,'#ffe596'],[.65,'#d49a2c'],[1,'#6d420c']]);c.fillStyle=G;c.beginPath();c.moveTo(-w*1.7,-4);c.quadraticCurveTo(-w,8,-w*.45,8);c.lineTo(w*.5,8);c.lineTo(w*.95,-4);c.closePath();c.fill();c.beginPath();c.ellipse(0,18,w*.55,12,0,0,7);c.fill();
 c.beginPath();c.moveTo(-w*.36,26);c.quadraticCurveTo(-w*.55,70,-w*.34,104);c.quadraticCurveTo(-w*1.35,112,-w*1.42,142);c.quadraticCurveTo(-w*1.0,172,-w*.2,166);c.quadraticCurveTo(w*.95,158,w*.62,96);c.quadraticCurveTo(w*.42,60,w*.36,26);c.closePath();c.fill();c.strokeStyle='#5f3a0a';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-w*.4,40+i*13);c.quadraticCurveTo(0,50+i*13,w*.46,38+i*13);c.stroke()}c.beginPath();c.arc(-w*.3,136,11,0,5);c.stroke();c.beginPath();c.arc(w*.12,128,7,0,5);c.stroke();c.fillStyle='#c0202c';c.beginPath();c.arc(0,18,6.5,0,7);c.fill();c.restore();
 embers(c,70,t,W/2-520,W/2+520,980,900,'#ffd070',9,1.2);c.save();px(c);const a=ss(2.6,3.6,t);c.globalAlpha=a;c.shadowColor='#000';c.shadowBlur=20;txt(c,'TAMING SARI',540,300,104,gold(c,220,305),'Cinzel','center',10,700);c.restore()};
// 7 peta
const pj=(lo,la)=>[150+(lo-22)*(1620/104),915-(la+10)*14.9];
SC.map=(c,t,d,q,X)=>{c.fillStyle='#d9b77c';full(c);const p=t/d;cam(c,1.10-.07*ss(0,d,t),0,0);c.fillStyle='#8fa695';c.fillRect(-300,-1000,W+600,H+2000);c.strokeStyle='rgba(60,80,80,.20)';c.lineWidth=1.5;for(let i=0;i<34;i++)for(let j=0;j<44;j++){const x=i*66-60+(j%2)*33,y=j*52-540+Math.sin(t+i)*2;c.beginPath();c.arc(x,y,13,PI*1.15,PI*1.85);c.stroke()}
 c.save();c.shadowColor='rgba(50,30,10,.55)';c.shadowBlur=20;c.fillStyle='#e6c98f';c.strokeStyle='#5a3515';c.lineWidth=2.4;c.lineJoin='round';const pa=landPath();c.fill(pa,'evenodd');c.shadowBlur=0;c.stroke(pa);c.restore();
 c.save();c.clip(pa,'evenodd');c.strokeStyle='rgba(120,72,30,.45)';c.lineWidth=2;for(let i=0;i<170;i++){const x=hs(i)*W,y=hs(i*5+2)*H*1.3-430;c.beginPath();c.moveTo(x-13,y+8);c.lineTo(x,y-9);c.lineTo(x+13,y+8);c.moveTo(x,y-9);c.lineTo(x+4,y+6);c.stroke()}c.restore();
 // kompas
 c.save();c.translate(900,790);c.globalAlpha=.8;c.rotate(Math.sin(t*.5)*.04);for(let i=0;i<8;i++){c.fillStyle=i%2?'#8a5a26':'#5a2a12';const R=i%2?48:84;c.beginPath();c.moveTo(0,-R);c.lineTo(10,-13);c.lineTo(0,0);c.lineTo(-10,-13);c.fill();c.rotate(PI/4)}c.restore();
 const M=[102.2,2.2],s0=q[0][0],L=q[0][1];const R=[['INDIA',[M,[99,4.8],[95.4,6.8],[88,8.5],[82,11],[80.3,13.1]],s0+X.nm[0]+.1,[79,20.5]],['CHINA',[M,[104.2,1],[107,5],[110.8,11],[113.5,17.5],[113.7,22.4]],s0+X.nm[1]+.1,[109,31]],['RUM',[M,[95.2,6],[80.5,5],[66,9.5],[52,13],[43.6,12.3],[38.5,20],[32.8,29.6],[31.5,32.2],[27.3,35.5],[26.3,39.5],[28.9,41]],s0+X.nm[2]+.75,[39.5,42.6]]];
 R.forEach(([n,w,at,lb],i)=>{const u=ss(at-1.0,at+(i==2?1.6:.55),t);if(u<=0)return;const P2=smooth(w.map(z=>pj(...z)));const N=Math.max(2,Math.floor(P2.length*u));c.save();c.strokeStyle='#a3201c';c.lineWidth=6;c.lineCap='round';c.setLineDash([15,13]);c.beginPath();for(let k=0;k<N;k++)c[k?'lineTo':'moveTo'](...P2[k]);c.stroke();c.setLineDash([]);const e=P2[N-1],b=P2[Math.max(0,N-6)];ship(c,e[0],e[1]-8,.36,0,'#3a1a0c','#a3201c',t,i);
  const v=ss(at-.15,at+.45,t),z=pj(...lb),en=P2[P2.length-1];c.globalAlpha=v;c.fillStyle='#a3201c';c.beginPath();c.arc(...en,11,0,7);c.fill();c.strokeStyle='#ffe9bd';c.lineWidth=3;c.stroke();c.shadowColor='#f2dcae';c.shadowBlur=16;for(let k=0;k<3;k++)txt(c,n,z[0],z[1],62,'#4a1a0c','Cinzel','center',8,700);c.restore()});
 const m=pj(...M),pu=(t*.8)%1;c.strokeStyle=rg('#a3201c',1-pu);c.lineWidth=5;c.beginPath();c.arc(...m,14+pu*46,0,7);c.stroke();c.fillStyle='#a3201c';c.beginPath();c.arc(...m,14,0,7);c.fill();c.fillStyle='#ffe9bd';c.beginPath();c.arc(...m,6,0,7);c.fill();c.save();c.shadowColor='#f4e6c0';c.shadowBlur=16;for(let k=0;k<6;k++)txt(c,'MELAKA',m[0]+34,m[1]+42,46,'#7a1512','Cinzel','left',4,700);c.restore();
 px(c);c.strokeStyle='#5a3515';c.lineWidth=5;c.strokeRect(28,28,CW-56,CH-56);c.lineWidth=2;c.strokeRect(42,42,CW-84,CH-84);c.fillStyle='rgba(150,95,40,.13)';full(c)};
let _lp;function landPath(){if(_lp)return _lp;_lp=new Path2D();for(const poly of MAP)for(const r of poly){const wr=r.some(q=>q[0]>100)&&r.some(q=>q[0]<-100);r.forEach((q,i)=>{const z=pj(cl(wr&&q[0]<-100?q[0]+360:q[0],-20,170),cl(q[1],-60,85));_lp[i?'lineTo':'moveTo'](z[0],z[1])});_lp.closePath()}return _lp}
function smooth(p){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],e=p[i+1],f=p[Math.min(p.length-1,i+2)];for(let k=0;k<16;k++){const t=k/16,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(e[j]-a[j])*t+(2*a[j]-5*b[j]+4*e[j]-f[j])*t2+(3*b[j]-a[j]-3*e[j]+f[j])*t3)))}}o.push(p[p.length-1]);return o}
// 8 fitnah
SC.fitnah=(c,t,d,q)=>{const p=t/d,j=ss(q[1][0],q[1][0]+1.6,t);cam(c,1.04+.08*p,-20+40*p,0);const pil='#4a1420';hall(c,t,['#160812',mix('#3a1220','#5a0f16',j),pil,mix('#7a4a1c','#7a1c1c',j),mix('#d88a3c','#ff4a30',j)]);seated(c,1420,655,1.75,-1,SULTAN,{rim:'#ffb070',tilt:-4+9*j});pillars(c,pil);lamp(c,520,300,t,'#ff9a4a');
 // pembisik
 const wsp=Math.sin(t*3)*3;[[1075,762,1.35,1,LEKIU],[1190,775,1.4,1,KAST]].forEach(([x,y,s,f,st],i)=>seated(c,x,y+40,s,f,{...LANUN,ban:0,cloth:i?'#2c1a2e':'#22222e',head:'#3a2432',gold:'#a8764a'},{rim:'#e07a4a',tilt:i?10+wsp:-3+wsp*.6}));
 c.save();c.globalAlpha=.75*ss(.6,1.6,t)*(1-j*.6);c.strokeStyle='#ff8a5a';c.lineWidth=2.5;for(let k=0;k<4;k++){const u=(t*.45+k/4)%1;c.globalAlpha=(1-u)*.7*ss(.4,1.4,t);c.beginPath();c.arc(1250,650,24+u*150,-.75,.35);c.stroke()}c.restore();
 fig(c,560,905,1.8,1,lpP(P.sembah,P.kneel,j),TUAH,{rim:mix('#ffb070','#ff6a50',j)});
 // dua pengawal bertombak
 const g=ss(q[1][0]+.6,q[1][0]+1.9,t);if(g>0){c.save();c.globalAlpha=g;for(const[x,f]of[[lp(120,330,g),1],[lp(960,790,g),-1]])fig(c,x,912,1.8,f,{...P.stand,a1:42,e1:78},{...LANUN,ban:0,head:'#4a1c1c',gold:'#c98a4a'},{rim:'#ff7a50',w1:'spear',wa:176});c.restore()}
 // bayang keris
 px(c);c.fillStyle=rg('#3a0008',.28*j);full(c)};
SC.hidden=(c,t,d)=>{sky(c,[[0,'#050d18'],[.6,'#123240'],[1,'#0a1c22']]);cam(c,1.12-.07*t/d,0,0);glow(c,430,230,340,'#c4dcff',.4);c.fillStyle='#e6eefc';c.beginPath();c.arc(430,230,54,0,7);c.fill();for(let i=0;i<5;i++)cloud(c,(i*420+t*10)%2400-200,160+hs(i)*180,1.4,rg('#0a1a28',.55),i+81);
 hills(c,640,240,.0024,71,'#0f2c36');for(let i=0;i<9;i++)palm(c,-60+i*250+hs(i)*90,840,390+hs(i+3)*170,'#0b2129',t,i,hs(i)>.5?1:-1);c.fillStyle='#071318';c.beginPath();c.moveTo(-300,880);c.quadraticCurveTo(W/2,820,W+300,890);c.lineTo(W+300,H+1000);c.lineTo(-300,H+1000);c.fill();
 // pondok
 c.save();c.translate(1060,870);c.fillStyle='#120b0a';for(const x of[-290,-150,150,290])c.fillRect(x-9,-90,18,110);c.fillRect(-330,-104,660,22);const fl=1+.07*ns(t*8);c.fillStyle=lg(c,0,-380,0,-100,[[0,'#6b3512'],[1,'#c4701f']]);c.fillRect(-290,-380,580,278);glow(c,30,-230,430*fl,'#ffb04a',.75);c.fillStyle='rgba(60,25,8,.5)';for(let i=0;i<15;i++)c.fillRect(-290+i*40,-380,3,278);
 seated(c,-105,-106,1.55,1,TUAH,{rim:'#ffdc90',tilt:9});fig(c,150,-104,1.2,-1,{...P.stand,a1:46,e1:74,hd:9,le:7,a2:10,e2:20},BENDA,{rim:'#ffdc90'});
 c.fillStyle='#8a5a20';c.fillRect(20,-112,34,8);c.fillStyle='#fff0b0';c.beginPath();c.moveTo(31,-114);c.quadraticCurveTo(32,-130,37,-146*fl);c.quadraticCurveTo(43,-130,43,-114);c.fill();glow(c,37,-128,120,'#ffe090',.8);
 c.fillStyle='#120b0a';for(const x of[-300,285])c.fillRect(x,-390,16,300);roof(c,0,-372,640,190,50);c.strokeStyle='rgba(120,90,60,.22)';c.lineWidth=3;for(let i=0;i<26;i++){c.beginPath();c.moveTo(-160+i*13,-558);c.lineTo(-345+i*28,-378);c.stroke()}c.restore();
 for(let i=0;i<34;i++){const x=hs(i)*W+Math.sin(t*.7+i)*40,y=500+hs(i*3)*420+Math.cos(t*.9+i*2)*24,a=Math.max(0,Math.sin(t*2+i*2.3));glow(c,x,y,15,'#d8ff8a',a*.9)}palm(c,90,1150,820,'#03090c',t,14,.6);palm(c,1890,1160,700,'#03090c',t,17,-.7)};
// 9 amuk
function pyre(c,t,k=1){c.fillStyle=lg(c,0,-100,0,900,[[0,'#120308'],[.45,'#4a0c10'],[1,'#d4501c']]);c.fillRect(-300,-1000,W+600,H+2000);glow(c,W/2,640,1000,'#ff6a20',.5*k);for(let i=0;i<9;i++){const u=(t*.07+hs(i))%1;glow(c,hs(i*3)*W+u*180,640-u*760,300+u*220,'#0a0204',.55*Math.sin(u*PI),'source-over')}}
SC.amok=(c,t,d,q)=>{const p=t/d,z=lp(1.02,1.30,ss(1,8.5,t)),sk=Math.sin(t*31)*1.6;cam(c,z,sk,lp(0,-62,ss(1,8.5,t)));pyre(c,t);flames(c,330,1590,650,330,t,1,1);istana(c,W/2,800,1.5,'#1a0609','#ffb03a','#ff8a2a');flames(c,380,840,480,190,t+4,.95,4);flames(c,1130,1560,600,230,t+9,.95,6);flames(c,820,1110,325,120,t+2,.95,8);
 c.fillStyle='#14060a';c.fillRect(-300,800,W+600,1600);c.fillStyle='rgba(255,120,40,.25)';c.fillRect(-300,800,W+600,3);for(let i=0;i<7;i++){c.fillStyle=mix('#4a1512','#1a080a',i/7);c.fillRect(W/2-190-i*26,800+i*20,380+i*52,20);c.fillStyle='rgba(255,140,60,.4)';c.fillRect(W/2-190-i*26,800+i*20,380+i*52,2.4)}
 const T=kf(t,[[0,P.kneel],[1.6,P.kneel],[3.4,P.proud],[4.4,P.up],[6.0,P.up],[6.5,P.lunge],[7.1,P.up],[7.7,P.lunge],[8.5,P.up]]);fig(c,W/2,860,1.62,1,{...T,le:T.le+Math.sin(t*2)*1.5},JEBAT,{rim:'#ffb050',w1:'keris',ry:-2.2,wa:t<3?lp(60,T.e1,ss(1.6,3,t)):T.e1});
 // pengawal gentar
 const bk=ss(4,6.2,t)*90;[[430,1],[270,1],[1490,-1],[1660,-1]].forEach(([x,f],i)=>{const u=.5+.5*Math.sin(t*2.6+i);fig(c,x-f*bk,985+(i%2)*14,1.36,f,lpP(P.ready,P.parry,u*.8),{...LANUN,ban:0,head:'#3a1a1a',gold:'#a8683a'},{rim:'#ff8a3c',w1:'spear',wa:118+u*8,rx:1.8})});
 flames(c,-200,330,1130,230,t+6,.9,11);flames(c,1600,2150,1130,250,t+3,.9,13);embers(c,120,t*1.6,0,W,1000,1000,'#ffa040',20,1.3)};
// 10 duel
SC.duel=(c,t,d,q,X)=>{const e=q[2][0],E0=e-X.sh,tk=t<3.4?t:Math.max(3.4,t-X.sh),hits=[5.55,6.15,6.75,7.5,8.2,8.95].map(v=>v+X.sh),dead=e+.1,sh=hits.reduce((a,k)=>a+(t>k?Math.exp(-(t-k)*9):0),0),calm=ss(dead,dead+2.5,t);
 cam(c,1.03+.16*ss(4.5,9,tk)+.05*calm,Math.sin(t*57)*7*sh-190*calm,-34-calm*36+Math.sin(t*49)*5*sh);pyre(c,t,1-.35*calm);c.save();c.globalAlpha=1-.45*calm;flames(c,-200,2100,838,lp(460,260,calm),t*lp(1,.55,calm),1,2);c.restore();
 // rangka balai
 c.fillStyle='#160609';for(const x of[90,560,1360,1830]){c.fillRect(x-26,-1100,52,1940);c.fillRect(x-40,120,80,20)}c.fillRect(-300,60,W+600,46);c.fillStyle='rgba(255,140,60,.55)';for(const x of[90,560,1360,1830])c.fillRect(x<W/2?x+22:x-26,-1100,4,1940);c.fillRect(-300,104,W+600,3);
 c.fillStyle=lg(c,0,830,0,H,[[0,'#3a0f10'],[1,'#0c0407']]);c.fillRect(-300,836,W+600,1600);c.fillStyle='rgba(255,140,60,.3)';for(let i=0;i<6;i++)c.fillRect(-300,836+i*i*9+i*3,W+600,2.6);
 const A=[[0,P.stand],[3.4,P.stand],[4.8,P.ready],[5.3,P.up],[5.55,P.lunge],[5.95,P.ready],[6.15,P.parry],[6.5,P.up],[6.75,P.lunge],[7.2,P.ready],[7.5,P.parry],[7.95,P.up],[8.2,P.lunge],[8.6,P.up],[8.95,P.lunge],[E0+.2,P.lunge],[E0+1.3,P.stand],[E0+3.0,P.stand],[E0+4.1,P.kneel]],B=[[0,P.proud],[3.6,P.proud],[4.9,P.ready],[5.55,P.parry],[5.9,P.up],[6.15,P.lunge],[6.5,P.ready],[6.75,P.parry],[7.2,P.up],[7.5,P.lunge],[7.9,P.ready],[8.2,P.parry],[8.6,P.up],[8.95,P.parry],[E0+.1,P.wound]];
 const ax=kf1(tk,[[0,430],[3.6,610],[5.55,800],[6.15,760],[6.75,840],[7.5,790],[8.2,860],[8.95,880],[E0+1.3,890],[E0+3.1,1345]]),bx=kf1(tk,[[0,1430],[4.4,1290],[5.55,1090],[6.15,1040],[6.75,1130],[7.5,1080],[8.2,1150],[8.95,1170],[E0+.2,1180]]);
 c.fillStyle='rgba(0,0,0,.4)';for(const x of[ax,bx]){c.beginPath();c.ellipse(x,942,130,13,0,0,7);c.fill()}
 const fall=ss(e+.5,e+1.7,t),bp=lpP(kf(tk,B),{le:2,hd:-6,a1:30,e1:12,a2:-14,e2:-8,t1:10,k1:2,t2:-4,k2:-8},fall);
 const ta={...kf(tk,A)};if(t>e+1.2&&t<e+3.2){const w=ss(e+1.2,e+1.5,t)*(1-ss(e+2.8,e+3.2,t)),f=Math.sin((t-e)*6.6);ta.t1=lp(ta.t1,24*f,w);ta.k1=lp(ta.k1,24*f-14*(1-f)*.5,w);ta.t2=lp(ta.t2,-24*f,w);ta.k2=lp(ta.k2,-24*f-14*(1+f)*.5,w)}const tu=()=>fig(c,ax,940-6*ss(e+2,e+3,t),1.95,1,ta,TUAH,{rim:'#ffd08a',w1:t<e+1.2?'keris':null,belt:t>=e+1.2});if(t>e+.6)tu();
 c.save();c.translate(bx+fall*0,940-fall*26);c.rotate(fall*PI*.47);fig(c,0,fall*0,2.0,-1,bp,JEBAT,{rim:'#ffb060',w1:t<e?'keris':null,rx:fall>.5?1.5:-2.4});c.restore();
 if(t>=e){const u=cl((t-e)/.7);c.save();c.translate(bx-120-u*60,940-Math.sin(u*PI)*120-8);c.rotate(-1.62-u*6.28);keris(c,130,'#d8d4cc','#7a4a1c');c.restore()}
 if(t<=e+.6)tu();
 hits.forEach((k,i)=>spark(c,(ax+bx)/2+8,625+(i%3)*32,(t-k)/.5));embers(c,100,t*lp(1.4,.6,calm*.2),0,W,1000,1000,'#ffa040',50,1.2);
 px(c);const fl=t>e-.35?Math.exp(-(t-(e-.35))*5):0;if(t>e-.35){c.fillStyle=rg('#fff0d0',fl*.8);full(c)}c.fillStyle=rg('#0a0618',.38*calm);full(c)};
// 11 pilihan
SC.choice=(c,t,d,q)=>{const p=t/d,g=ss(0,1,t);c.fillStyle=lg(c,0,0,CW,0,[[0,'#d99a2e'],[.42,'#6b3c12'],[.5,'#120810'],[.58,'#5a1018'],[1,'#b02a24']]);full(c);cam(c,1+.05*p);
 glow(c,640,480,460,'#ffd878',.65);glow(c,1280,480,460,'#ff5a3c',.6);c.save();c.globalAlpha=.22;istana(c,430,860,.92,'#3a1c08',null,null);c.restore();c.save();c.globalAlpha=.5;flames(c,1010,2200,900,330,t*.8,1,3);c.restore();
 c.fillStyle='#0d060a';c.fillRect(-300,880,W+600,1600);fig(c,665,882,2.6,-1,{...P.proud,le:0,hd:4+2*Math.sin(t*.9),a1:20,e1:40},TUAH,{rim:'#fff0b0',belt:1,rx:-1.6});fig(c,1255,882,2.6,1,{...P.proud,le:-2,hd:-3+2*Math.sin(t*.8+1)},JEBAT,{rim:'#ffa070',belt:1,rx:-1.6});
 const l=ss(q[1][0],q[1][0]+1.5,t);c.save();c.translate(W/2,790);c.rotate(Math.sin(t*1.25)*.10*(1-l*.8));glow(c,0,-240,330,'#fff0c0',.4+.25*l);keris(c,470,lg(c,-30,0,30,0,[[0,'#ffe6a8'],[.5,'#f4f0e4'],[1,'#ff9a80']]),'#c98f2e');c.restore();
 px(c);const L=q[0][1];c.shadowColor='rgba(0,0,0,.75)';c.shadowBlur=22;c.globalAlpha=ss(q[0][0]+.1,q[0][0]+.9,t);txt(c,'RAJA',265,440,74,'#fff0c0','Cinzel','center',10,700);c.globalAlpha=ss(q[0][0]+L*.5,q[0][0]+L*.5+.8,t);txt(c,'KEADILAN',778,440,74,'#ffd8c8','Cinzel','center',2,700)};
// 12 penutup
SC.ending=(c,t,d,q)=>{const p=t/d;sky(c,[[0,'#1d3a5c'],[.35,'#c8786a'],[.55,'#ffc06a'],[.7,'#fff0b8']]);cam(c,1.12-.09*ss(0,d,t),-20,10);sun(c,1130,lp(700,560,ss(0,d,t)),130,'#ffc050','#fffbe0');for(let i=0;i<9;i++)cloud(c,(i*290+t*9)%2500-200,130+hs(i+3)*380,1.1+hs(i)*.9,rg('#ffe6c0',.36),i+91);gulls(c,t,1050,260,8,'#5a2c34');
 sea(c,700,'#f2a860','#6a3a4c',t,1130,'#fff0b0');[[1500,716,.32,0],[1290,730,.46,0],[1660,772,.8,0],[930,712,.24,1]].forEach(([x,y,s,k],i)=>ship(c,x+t*(5+12*s),y,s,k,'#3a1a24','#b04a34',t,i,'#ffd890'));wave(c,930,12,120,t*.8,'#4a2c44',rg('#ffd890',.3));
 c.fillStyle='#120a14';c.beginPath();c.moveTo(-300,760);c.quadraticCurveTo(200,790,470,808);c.lineTo(760,822);c.quadraticCurveTo(800,840,770,900);c.quadraticCurveTo(820,980,900,H+1000);c.lineTo(-300,H+1000);c.fill();c.strokeStyle='#120a14';c.lineWidth=3;for(let i=0;i<70;i++){const x=i*10-40,y=780+x*.055,h=12+hs(i)*22,w=Math.sin(t*1.5+i*.2)*6;c.beginPath();c.moveTo(x,y+12);c.quadraticCurveTo(x,y-h*.4,x+w,y-h);c.stroke()}
 palm(c,130,810,470,'#120a14',t,6,.7);fig(c,610,816,2.0,1,{...P.proud,le:-2+Math.sin(t)*.6,a1:36},TUAH,{rim:'#ffe6a0',belt:1,rx:2});
 px(c);const a=ss(q[1][0]-.1,q[1][0]+1.2,t);if(a>0){c.fillStyle=rg('#140818',.30*a);full(c);c.shadowColor='rgba(40,8,20,.9)';c.shadowBlur=34;c.globalAlpha=a;txt(c,'“Takkan Melayu',540,430+(1-a)*16,128,'#fff3cc','CormI','center',1,700);c.globalAlpha=ss(q[1][0]+.6,q[1][0]+1.9,t);txt(c,'hilang di dunia.”',540,565,128,'#fff3cc','CormI','center',1,700)}};
SC.credits=(c,t,d)=>{px(c);const g=c.createRadialGradient(540,860,50,540,860,1200);g.addColorStop(0,'#3a1a1c');g.addColorStop(1,'#0a050a');c.fillStyle=g;c.fillRect(0,0,CW,CH);c.strokeStyle=rg('#e8b04a',.2);c.lineWidth=2;for(const y of[190,1640])for(let x=0;x<=CW;x+=60){c.beginPath();c.moveTo(x,y-30);c.lineTo(x+30,y);c.lineTo(x,y+30);c.lineTo(x-30,y);c.closePath();c.stroke();c.strokeRect(x-6,y-6,12,12)}
 c.globalAlpha=ss(.05,.6,t);txt(c,'CATATAN',540,480,76,gold(c,420,485),'Cinzel','center',14,700);
 [['Kisah ini berdasarkan','Hikayat Hang Tuah, sebuah','karya sastera Melayu klasik.'],['Dalam Sejarah Melayu, lawan','Hang Tuah ialah Hang Kasturi,','bukan Hang Jebat.'],['Ahli sejarah masih membahaskan','sama ada Hang Tuah','benar-benar wujud.']].forEach((q,i)=>{c.globalAlpha=ss(.25+i*.25,.9+i*.25,t);q.forEach((s,j)=>txt(c,s,540,620+i*230+j*62,56,'#f6e4c2','Corm','center',.5,600))});
 c.globalAlpha=ss(1.1,1.8,t)*.9;txt(c,'Animasi, suara dan muzik',540,1370,42,'#d9a95a','CormI','center',1,600);txt(c,'dijana oleh komputer',540,1422,42,'#d9a95a','CormI','center',1,600)};

// kamera menegak: [zum, x, y]
const VW={title:()=>[1.2,960,700],harbour:(t,d)=>[1.28,lp(440,1190,ss(.6,d-.4,t)),690],friends:(t)=>[1.16,960,660],
pirates:(t)=>[.88,lp(590,935,ss(.2,3.0,t)),690],court:(t,d)=>[lp(1.02,.95,ss(.3,d-1,t)),lp(860,1140,ss(.3,d-1,t)),670],gate:(t)=>[lp(1.0,1.14,ss(1.2,3,t)),lp(960,1000,ss(4,6,t)),700],keris:()=>[1.18,960,650],
map:(t,d,q,X)=>{const a=q[0][0]+X.nm[1]+.3,b=q[0][0]+X.nm[2]+1.6;return[lp(1.0,.64,ss(a-.6,b-.2,t)),lp(1330,930,ss(a-.6,b-.2,t)),lp(700,750,ss(a,b,t))]},
fitnah:(t,d,q)=>[1.1,lp(1290,690,ss(q[1][0]-.5,q[1][0]+1.2,t)),680],hidden:()=>[1.28,1060,700],amok:()=>[1.04,960,690],
duel:(t,d,q,X)=>{const e=q[2][0];return[lp(.92,1.08,ss(3.6+X.sh,6+X.sh,t)),lp(960,1225,ss(e+.6,e+3,t)),lp(720,740,ss(e,e+2,t))]},choice:()=>[.98,960,650],ending:(t,d)=>[1.12,lp(790,890,ss(0,d,t)),680],credits:()=>[1,540,960]};
