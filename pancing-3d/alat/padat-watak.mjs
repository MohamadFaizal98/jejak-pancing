// Memadatkan watak Microsoft Rocketbox (MIT). Guna: node padat-watak.mjs <fail.glb>...
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTTextureWebP} from '@gltf-transform/extensions';import {meshopt,prune,resample} from '@gltf-transform/functions';import {MeshoptEncoder} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';
await MeshoptEncoder.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder});
for(const f of process.argv.slice(2)){const d=await io.read(f);d.createExtension(EXTTextureWebP).setRequired(true);
 for(const t of d.getRoot().listTextures()){t.setImage(await sharp(Buffer.from(t.getImage())).webp({quality:84,alphaQuality:85}).toBuffer()).setMimeType('image/webp')}
 await d.transform(resample(),prune(),meshopt({encoder:MeshoptEncoder,level:'medium'}));await io.write(f,d);console.log(f.split('/').pop(),fs.statSync(f).size>>10,'KB')}
