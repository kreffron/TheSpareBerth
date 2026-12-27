// Puts the guns from Quaternius’s Modular Sci-Fi Guns (CC0) into one file, pointing the way the old ones do, the same size as the old ones.
// node tools/armory.mjs "<…/Guns/glTF/>" out.glb   (needs @gltf-transform and meshoptimizer)
import {NodeIO,Document,getBounds} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import * as F from '@gltf-transform/functions';import fs from 'fs';
const [,,D,out]=process.argv,io=new NodeIO().registerExtensions(ALL_EXTENSIONS),kit=new Document(),scene=kit.createScene('armory');
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.gltf')&&f!=='Grenade.gltf').sort()){const d=await io.read(D+f),n='w_'+f.replace('.gltf','').toLowerCase(),b=getBounds(d.getRoot().listScenes()[0]),len=b.max[0]-b.min[0],pistol=/pistol/.test(n),k=pistol?.44/.94:/smg_1|crossbow/.test(n)?.42:.5;
  const map=F.mergeDocuments(kit,d);for(const sc of d.getRoot().listScenes()){const s2=map.get(sc),g=kit.createNode(n);for(const c of s2.listChildren()){s2.removeChild(c);g.addChild(c)}g.setRotation([0,1,0,0]).setScale([k,k,k]);scene.addChild(g);s2.dispose()}}
const b=kit.getRoot().listBuffers();kit.getRoot().listAccessors().forEach(a=>a.setBuffer(b[0]));b.slice(1).forEach(x=>x.dispose());
await kit.transform(F.dedup(),F.weld(),F.join({keepNamed:false}).name?F.dedup():F.dedup(),F.prune(),F.quantize());await io.write(out,kit);console.log(fs.statSync(out).size/1024|0,'KB')
