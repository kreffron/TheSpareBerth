// Downtown City MegaKit (Quaternius, CC0) boiled down to one light kit: node opt11.mjs
import {NodeIO,Document} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import * as F from '@gltf-transform/functions';import {MeshoptSimplifier} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';
await MeshoptSimplifier.ready;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS),D='/home/claude/assets/downtown/Exports/glTF (Godot)/',O='/home/claude/scifi-rpg/assets/city.glb';
const W=['Metal_Window','Brick_Inset_Window_Curved','Brick_RedWhite_DoubleWindow','Brick_Window_CurvedDouble','Brick_Window_Trim','Brick_Window_Trim_Single','Trim_Window','Metal_FullWindow','Brick_Window_Square_Single','Metal_FirstFloor_Window','Trim_FirstFloor_Window_001','DoorFrame_Wooden','DoorFrame_Metal_Single','DoorFrame_Trim','Door_1','Door_3','Trim_FirstFloor_Wall','Metal_FirstFloor_Wall','Brick_Plain_3','Cornice_Trim_Center','Cornice_Metal_Center','Cornice_Brick_Center','Brick_HalfColumn_Center','Prop_ACUnit','Prop_Planter_Single','Prop_Bollard','Prop_ManholeCover','Prop_Drain','Sidewalk_Straight_3m','Roof_Slate_Window_1','Roof_Slate_Center'];
const LIM={};
const tri=d=>d.getRoot().listMeshes().flatMap(m=>m.listPrimitives()).reduce((a,p)=>a+p.getIndices().getCount()/3,0);
const k=new Document(),sc=k.createScene('city');
for(const n of[...W,...Object.keys(LIM)]){const d=await io.read(D+n+'.gltf'),big=LIM[n];
  for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives()){const q=p.getMaterial()?.getName()||'';if(/InteriorWall|InteriorFloor|Glass$/.test(q)&&!(q==='MI_Glass'&&/^Door/.test(n))){p.dispose();continue}for(const a of['TEXCOORD_1','COLOR_0','COLOR_1','TANGENT'])p.setAttribute(a,null)}
  await d.transform(F.prune(),F.weld());const t=tri(d),lim=big||260;if(t>lim)await d.transform(F.simplify({simplifier:MeshoptSimplifier,ratio:lim/t,error:big?.05:.012,lockBorder:false}));
  const m=F.mergeDocuments(k,d);for(const s of d.getRoot().listScenes()){const s2=m.get(s),g=k.createNode(n);for(const c of s2.listChildren()){s2.removeChild(c);g.addChild(c)}sc.addChild(g);s2.dispose()}console.log(n,t|0,'>',tri(d)|0)}
const bf=k.getRoot().listBuffers();k.getRoot().listAccessors().forEach(a=>a.setBuffer(bf[0]));bf.slice(1).forEach(x=>x.dispose());
for(const m of k.getRoot().listMaterials()){m.setMetallicRoughnessTexture(null).setOcclusionTexture(null);if(!/Brick|Trim$|MetalConcrete/.test(m.getName()))m.setNormalTexture(null)}
await k.transform(F.prune(),F.dedup());
// one material of each name
const seen={};for(const m of k.getRoot().listMaterials()){const n=m.getName();if(!seen[n])seen[n]=m}for(const me of k.getRoot().listMeshes())for(const p of me.listPrimitives()){const m=p.getMaterial();if(m)p.setMaterial(seen[m.getName()])}
await k.transform(F.prune(),F.dedup(),F.textureCompress({encoder:sharp,targetFormat:'webp',resize:[512,512],quality:74}),F.quantize());await io.write(O,k);console.log((fs.statSync(O).size>>10)+'KB',k.getRoot().listTextures().map(t=>t.getName()||t.getURI()).join(' '),Object.keys(seen).join(' '))
