// node split_glb.mjs in.glb upper.glb lower.glb  → the same model as two files with one origin, cut by height so each half has about the same number of triangles. Nothing is simplified.
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
const[,,a,u,l]=process.argv;const io=()=>new NodeIO().registerExtensions(ALL_EXTENSIONS);
{const d=await io().read(a),p=d.getRoot().listMeshes()[0].listPrimitives()[0],P=p.getAttribute('POSITION').getArray(),I=p.getIndices().getArray(),n=I.length/3,c=new Float32Array(n);
for(let t=0;t<n;t++)c[t]=(P[I[t*3]*3+1]+P[I[t*3+1]*3+1]+P[I[t*3+2]*3+1])/3;const s=Float32Array.from(c).sort();globalThis.CUT=s[n>>1];console.log('cut at y',CUT.toFixed(4),'tris',n)}
for(const[out,top,name]of[[u,1,'upper'],[l,0,'lower']]){const d=await io().read(a),mesh=d.getRoot().listMeshes()[0],p=mesh.listPrimitives()[0],I=p.getIndices().getArray(),P=p.getAttribute('POSITION').getArray(),nv=P.length/3,map=new Int32Array(nv).fill(-1),J=[];let k=0;
for(let t=0;t<I.length;t+=3){const y=(P[I[t]*3+1]+P[I[t+1]*3+1]+P[I[t+2]*3+1])/3;if((y>=CUT)!=!!top)continue;for(let j=0;j<3;j++){const v=I[t+j];if(map[v]<0)map[v]=k++;J.push(map[v])}}
for(const sem of p.listSemantics()){const A=p.getAttribute(sem),src=A.getArray(),e=A.getElementSize(),dst=new src.constructor(k*e);for(let v=0;v<nv;v++)if(map[v]>=0)for(let j=0;j<e;j++)dst[map[v]*e+j]=src[v*e+j];A.setArray(dst)}
p.getIndices().setArray(Uint32Array.from(J));mesh.setName('Perpetua-'+name);d.getRoot().listNodes().forEach(x=>x.setName('Perpetua-'+name));await io().write(out,d);console.log(name,'tris',J.length/3,'verts',k)}
