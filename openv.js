const {chromium}=require('playwright'),fs=require('fs'),S=__dirname;
const topo=require('topojson-client');
module.exports=async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log(m.text()));
 const w=JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-50m.json')));const g=topo.feature(w,w.objects.land);let P=[];for(const f of g.features||[g])P.push(...(f.geometry.type=='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates));
 P=P.filter(r=>r[0].some(q=>q[0]>8&&q[0]<145&&q[1]>-25&&q[1]<65));
 await p.goto('file://'+S+'/rv/index.html');const tl=JSON.parse(fs.readFileSync(S+'/r/tl.json'));await p.evaluate(([a,b])=>init(a,b),[tl,P]);return{b,p,tl}};
