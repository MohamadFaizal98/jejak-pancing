// Memadatkan imbasan CC0 Poly Haven kepada GLB kecil. Guna: node padat-model.mjs <folder mentah> <folder keluar>
import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS,EXTTextureWebP} from '@gltf-transform/extensions';
import {weld,simplify,dedup,prune,meshopt,flatten,join} from '@gltf-transform/functions';
import {MeshoptSimplifier,MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import sharp from 'sharp'; import fs from 'fs';
const [,,IN,OUT]=process.argv;
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
// nama: [segi tiga sasaran setiap nod, saiz tekstur, nod yang disimpan]
const J={rock_moss_set_01:[1100,1024],root_cluster_01:[5000,512],dead_tree_trunk:[2600,512],tree_stump_01:[2200,512],
 fern_02:[700,512],anthurium_botany_01:[1100,512,/_(a|c|d)$/],calathea_orbifolia_01:[650,512,/_(a|b|c)$/],
 shrub_03:[900,512],grass_medium_02:[420,512],metal_jerrycan_green:[900,512],wooden_crate_01:[900,512],barra:[3500,1024]};
for(const [n,[tri,px,keep]] of Object.entries(J)){
  const src=n=='barra'?`${IN}/m/barra/barra.glb`:`${IN}/m/${n}/${n}.gltf`;
  const d=await io.read(src),root=d.getRoot();
  if(keep) for(const q of root.listNodes()) if(q.getMesh()&&!keep.test(q.getName())) q.dispose();
  for(const q of root.listNodes()) if(!/barra|jerrycan|crate/.test(n)&&q.getMesh()) q.setTranslation([0,0,0]);
  await d.transform(weld());
  for(const m of root.listMeshes()){ let t=0; for(const p of m.listPrimitives()) t+=p.getIndices().getCount()/3;
    m._t=t; }
  const ratio=Math.min(1,...root.listMeshes().map(m=>tri/m._t).sort((a,b)=>b-a).slice(0,1));
  for(const m of root.listMeshes()) for(const p of m.listPrimitives()){
    const {simplifyPrimitive}=await import('@gltf-transform/functions');
    simplifyPrimitive(p,{simplifier:MeshoptSimplifier,ratio:Math.min(1,tri/m._t),error:n.match(/fern|anth|cala|shrub|grass/)?0.4:0.06,lockBorder:false}); }
  await d.transform(prune(),dedup());
  const af=fs.existsSync(`${IN}/m/${n}/textures`)?fs.readdirSync(`${IN}/m/${n}/textures`).find(f=>/^alpha/i.test(f)):null;
  d.createExtension(EXTTextureWebP).setRequired(true);
  for(const mt of root.listMaterials()){
    const b=mt.getBaseColorTexture(),nn=mt.getNormalTexture(),r=mt.getMetallicRoughnessTexture();
    let im=sharp(Buffer.from(b.getImage())).resize(px,px).removeAlpha();
    if(af){ const a=await sharp(`${IN}/m/${n}/textures/${af}`).resize(px,px).toColourspace('b-w').extractChannel(0).raw().toBuffer();
      im=sharp(await im.raw().toBuffer(),{raw:{width:px,height:px,channels:3}}).joinChannel(a,{raw:{width:px,height:px,channels:1}});
      mt.setAlphaMode('MASK').setAlphaCutoff(.45).setDoubleSided(true); }
    b.setImage(await im.webp({quality:84,alphaQuality:80}).toBuffer()).setMimeType('image/webp').setURI('');
    if(nn) nn.setImage(await sharp(Buffer.from(nn.getImage())).resize(px,px).webp({quality:82}).toBuffer()).setMimeType('image/webp').setURI('');
    if(r) mt.setMetallicRoughnessTexture(null); mt.setOcclusionTexture(null).setMetallicFactor(0).setRoughnessFactor(af?.62:.85).setEmissiveTexture(null);
  }
  await d.transform(prune(),meshopt({encoder:MeshoptEncoder,level:'medium'}));
  await io.write(`${OUT}/${n}.glb`,d);
  console.log(n,root.listMeshes().map(m=>m.getName()+':'+m.listPrimitives().reduce((s,p)=>s+p.getIndices().getCount()/3,0)).join(' '),(fs.statSync(`${OUT}/${n}.glb`).size/1024|0)+'KB');
}
