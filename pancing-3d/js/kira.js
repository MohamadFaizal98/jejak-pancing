// kira.js — kira bilangan pemain dengan GoatCounter (tanpa cookie dan tanpa nama). Hanya di laman web sebenar.
const AKAUN='jejakpancing',HIDUP=location.hostname.endsWith('.github.io')&&!window.claude;
let sedia=null;
const muat=()=>sedia||(sedia=new Promise((ya,tak)=>{window.goatcounter={no_onload:true};const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=`https://${AKAUN}.goatcounter.com/count`;s.onload=ya;s.onerror=tak;document.head.append(s)}));
const kira=(path,title,event=false)=>{if(HIDUP)muat().then(()=>window.goatcounter.count?.({path,title,event})).catch(()=>{})};
export const kiraBuka=()=>kira('/jejak-pancing','Buka permainan');
export const kiraMula=()=>kira('mula-bermain','Tekan Mula bermain',true);
