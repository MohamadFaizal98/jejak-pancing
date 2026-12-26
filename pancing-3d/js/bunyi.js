// bunyi.js — semua bunyi disintesis dengan WebAudio: unggas, katak, hujan, guruh, enjin, kekili, air.
import {klem} from './dunia.js';
export class Bunyi{
  constructor(){this.a=null;this.kuat=.8;this.tb=0;this.tk=0}
  hidup(){if(this.a){this.a.resume?.();return}try{const A=this.a=new (window.AudioContext||window.webkitAudioContext)();const m=this.m=A.createGain();m.gain.value=this.kuat;const f=this.f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=20000;const c=A.createDynamicsCompressor();m.connect(f).connect(c).connect(A.destination);
      const n=A.sampleRate*3,b=this.nb=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let p=0;for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const br=this.bb=A.createBuffer(1,n,A.sampleRate),e=br.getChannelData(0);for(let i=0;i<n;i++){p=(p+.02*d[i])/1.02;e[i]=p*3.5}
      const g=(buf,ty,fr,q)=>{const s=A.createBufferSource();s.buffer=buf;s.loop=true;const F=A.createBiquadFilter();F.type=ty;F.frequency.value=fr;F.Q.value=q;const G=A.createGain();G.gain.value=0;s.connect(F).connect(G).connect(m);s.start(0,Math.random()*2);return{F,G}};
      this.angin=g(br,'lowpass',420,.4);this.airL=g(b,'bandpass',620,.6);this.hujanA=g(b,'highpass',1900,.2);this.hujanB=g(br,'lowpass',900,.2);this.ombak=g(br,'lowpass',700,.3);this.apiG=g(br,'bandpass',340,.5);this.selamG=g(br,'lowpass',160,.8);
      this.riang=[5200,4350,6100].map((fr,i)=>{const o=g(b,'bandpass',fr,26);const l=A.createOscillator(),lg=A.createGain();l.frequency.value=[38,51,27][i];lg.gain.value=0;l.connect(lg).connect(o.G.gain);l.start();o.lg=lg;return o});
      const E=this.E={o:A.createOscillator(),o2:A.createOscillator(),g:A.createGain(),f:A.createBiquadFilter()};E.o.type='sawtooth';E.o2.type='square';E.f.type='lowpass';E.f.frequency.value=300;E.g.gain.value=0;const mx=A.createGain();mx.gain.value=.4;E.o.connect(E.f);E.o2.connect(mx).connect(E.f);E.f.connect(E.g).connect(m);E.o.start();E.o2.start()}catch{this.a=null}}
  set(p,v,t=.4){if(this.a)p.setTargetAtTime(v,this.a.currentTime,t)}
  hingus({buf='nb',f=1000,f2=f,q=1,t=.2,v=.3,ty='bandpass',at=.004,d=0}){const A=this.a;if(!A)return;const t0=A.currentTime+d,s=A.createBufferSource();s.buffer=this[buf];const F=A.createBiquadFilter();F.type=ty;F.Q.value=q;F.frequency.setValueAtTime(f,t0);F.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+t);const G=A.createGain();G.gain.setValueAtTime(0,t0);G.gain.linearRampToValueAtTime(v,t0+at);G.gain.exponentialRampToValueAtTime(.0001,t0+t);s.connect(F).connect(G).connect(this.m);s.start(t0,Math.random()*2,t+.05)}
  nada({f=440,f2=f,t=.2,v=.2,ty='sine',at=.01,d=0,fm=0,fr=0}){const A=this.a;if(!A)return;const t0=A.currentTime+d,o=A.createOscillator(),G=A.createGain();o.type=ty;o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+t);if(fm){const l=A.createOscillator(),lg=A.createGain();l.frequency.value=fr;lg.gain.value=fm;l.connect(lg).connect(o.frequency);l.start(t0);l.stop(t0+t+.05)}G.gain.setValueAtTime(0,t0);G.gain.linearRampToValueAtTime(v,t0+at);G.gain.exponentialRampToValueAtTime(.0001,t0+t);o.connect(G).connect(this.m);o.start(t0);o.stop(t0+t+.05)}
  percik(v=.4){this.hingus({f:900+500*Math.random(),f2:300,q:.7,t:.16+v*.45,v:v*.5});this.hingus({f:3200,f2:1200,q:.5,t:.1+v*.2,v:v*.22,d:.02});if(v>.2)for(let i=0;i<3;i++)this.nada({f:500+600*Math.random(),f2:1100+500*Math.random(),t:.05,v:v*.05,d:.08+Math.random()*.25})}
  lontar(k){this.hingus({f:700,f2:2600+k*1400,q:1.4,t:.24,v:.16+k*.16,at:.07});this.hingus({f:4200,f2:2600,q:4,t:.9+k*.5,v:.035,at:.1,d:.18})}
  klik(v=.1){this.hingus({f:3400,q:5,t:.018,v:v*1.2,at:.001})}
  drag(v){this.hingus({f:2500+900*v,q:9,t:.03,v:.10+v*.22,at:.001})}
  rentap(){this.hingus({f:800,f2:2600,q:1.2,t:.14,v:.2,at:.03})}
  ketuk(v=.3){this.nada({f:210,f2:120,t:.07,v:v*.6,ty:'triangle',at:.002})}
  putus(){this.hingus({f:5200,f2:1200,q:1,t:.09,v:.6,at:.001});this.nada({f:900,f2:140,t:.16,v:.22,ty:'triangle'})}
  langkah(v,air,hutan){air?this.hingus({f:720,f2:380,q:.8,t:.2,v:v*.55}):this.hingus({buf:hutan?'nb':'bb',f:hutan?1500:380,f2:hutan?800:170,q:.7,t:hutan?.12:.09,v:v*(hutan?.22:1)})}
  langgar(v){this.hingus({buf:'bb',f:420,f2:90,q:.6,t:.35,v:.4+v,ty:'lowpass'});this.hingus({f:1800,f2:500,q:1,t:.18,v:v*.4})}
  guruh(j){const v=klem(1.3-j/2600,.15,1.1);for(let i=0;i<5;i++)this.hingus({buf:'bb',f:260-i*20,f2:46,q:.4,t:1.6+i*.8,v:v*(.9-i*.13),ty:'lowpass',at:.03+i*.15,d:j/340*.35+i*.28*Math.random()})}
  wang(){[1318,1760,2093].forEach((f,i)=>this.nada({f,t:.28,v:.09,d:i*.075,ty:'triangle'}))}
  berjaya(){[523,659,784,1046].forEach((f,i)=>this.nada({f,t:.5,v:.10,d:i*.11,ty:'triangle'}))}
  sonar(){this.nada({f:1500,f2:1480,t:.16,v:.03})}
  burung(){const r=Math.random(),v=.018+.03*Math.random();if(r<.4){const f=1900+1500*Math.random();for(let i=0;i<2+Math.random()*4;i++)this.nada({f:f*(1+.2*Math.random()),f2:f*(.8+.5*Math.random()),t:.09+.1*Math.random(),v,d:i*.17})}else if(r<.75){const f=1100+500*Math.random();this.nada({f,f2:f*1.5,t:.32,v});this.nada({f:f*1.45,f2:f*.9,t:.45,v,d:.4})}else for(let i=0;i<7;i++)this.nada({f:2700,f2:3300,t:.045,v:v*.8,d:i*.075,ty:'triangle'})}
  katak(){const f=190+260*Math.random(),n=3+Math.random()*6;for(let i=0;i<n;i++)this.nada({f,f2:f*.86,t:.11,v:.035+.02*Math.random(),d:i*.21,ty:'sawtooth',fm:60,fr:42})}
  kemas(dt,s){if(!this.a)return;const S=this.set.bind(this),dl=s.selam?.12:1;S(this.f.frequency,s.selam?520:20000,.12);S(this.m.gain,this.kuat*(document.hidden?0:1),.15);
    S(this.angin.G.gain,(.02+s.angin*.022)*dl);S(this.angin.F.frequency,300+s.angin*46);S(this.airL.G.gain,s.dekatAir*(.014+s.sungai*.05)*dl);S(this.ombak.G.gain,s.laut*(.10+.10*Math.sin(performance.now()/2300))*dl,.8);S(this.hujanA.G.gain,s.hujan*.10*dl);S(this.hujanB.G.gain,s.hujan*.34*dl);S(this.apiG.G.gain,s.api*.22);S(this.selamG.G.gain,s.selam?.55:0,.2);
    const h=s.hutan*(1-s.hujan*.85)*dl,sg=s.siang;this.riang.forEach((r,i)=>{const v=h*[sg*.075,(1-sg)*.06+sg*.02,(1-sg)*.05][i]*(.6+.4*Math.sin(performance.now()/(4100+i*1700)));S(r.G.gain,v,.9);S(r.lg.gain,v*.8,.9)});
    const E=this.E;if(s.enjin){const f=s.enjin.f;S(E.o.frequency,f,.06);S(E.o2.frequency,f*.5,.06);S(E.f.frequency,180+f*5.5,.08);S(E.g.gain,s.enjin.v*dl,.1)}else S(E.g.gain,0,.15);
    this.tb-=dt;if(this.tb<0){this.tb=1+Math.random()*5;if(h>.15&&!s.selam&&sg>.35)this.burung()}this.tk-=dt;if(this.tk<0){this.tk=.6+Math.random()*2.4;if((sg<.4||s.hujan>.2)&&s.dekatAir>.2&&!s.selam)this.katak()}if(s.api>.1&&Math.random()<dt*7)this.hingus({f:1500+2500*Math.random(),q:3,t:.02,v:.10*s.api,at:.001})}
}
