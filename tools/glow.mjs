// node glow_glb.mjs in.glb out.glb [size]  → adds a glow picture: the warm cream parts (window bands, the glass dome, the city) light up
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,KHRMaterialsEmissiveStrength} from '@gltf-transform/extensions';import sharp from 'sharp';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);const[,,a,b,sz]=process.argv;const N=+sz||2048;const d=await io.read(a);const m=d.getRoot().listMaterials()[0],t=m.getBaseColorTexture();
const {data,info}=await sharp(t.getImage()).resize(N,N).removeAlpha().raw().toBuffer({resolveWithObject:true});const o=Buffer.alloc(N*N*3);let lit=0;
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
for(let i=0;i<N*N;i++){const r=data[i*3]/255,g=data[i*3+1]/255,bl=data[i*3+2]/255,y=(r+g)/2-bl,l=.3*r+.6*g+.1*bl,k=ss(.1,.26,y)*ss(.5,.72,l)*ss(-.02,.06,r-g+.04);if(k>.5)lit++;o[i*3]=255*k;o[i*3+1]=255*k*(.62+.3*g);o[i*3+2]=255*k*(.22+.25*bl)}
const img=await sharp(o,{raw:{width:N,height:N,channels:3}}).blur(1.2).jpeg({quality:88}).toBuffer();
const e=d.createTexture('glow').setImage(img).setMimeType('image/jpeg');m.setEmissiveTexture(e).setEmissiveFactor([1,1,1]);m.setExtension('KHR_materials_emissive_strength',d.createExtension(KHRMaterialsEmissiveStrength).createEmissiveStrength().setEmissiveStrength(1.5));
m.setName(process.env.NAME||'Hull');await io.write(b,d);console.log('lit share',(lit/N/N).toFixed(3),'glow kB',Math.round(img.length/1024));
