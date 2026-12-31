// Going easy on the graphics card: only draw what can be seen, and let go of what's been left behind.
import * as T from 'three';
const each=(root,f)=>root.traverse(f),mats=o=>[o.material].flat().filter(Boolean);
// ---------- what's been left behind ----------
// Everything in the last place that isn't in this one gives its memory back. If it's ever wanted again it's sent across again, and nobody notices.
let used=new Set();
const gather=(scene,s=new Set())=>{each(scene,o=>{if(o.geometry)s.add(o.geometry);for(const m of o.material?mats(o):[])for(const k in m){const t=m[k];if(t?.isTexture&&!t.isRenderTargetTexture&&k!=='envMap'&&!t.userData?.keep)s.add(t)}});return s};
export const leaving=scene=>{gather(scene,used)};
export function sweep(scene){const now=gather(scene);let n=0;for(const x of used)if(!now.has(x)){x.dispose();n++}used=now;return n}
// ---------- what can be seen ----------
let list=[],at=new T.Vector3(1e9,0,0),beat=0;const v=new T.Vector3(),FAR=1;
// Whatever stays put gets a proper outline, so the camera can skip it when it's looking the other way
const LEAFY=/grass|flower|fern|clover|petal|pebble|_glow|mushroom|beans|plant_7|weed|bush_common/;export function survey(stage,skip,light=false){list=[];beat=0;each(stage,o=>{if(light&&o.isMesh&&LEAFY.test(o.name))o.castShadow=false;if(!o.isMesh||o.isSkinnedMesh||skip.has(o)||o.userData.wallish||o.frustumCulled&&!o.isInstancedMesh&&o.geometry.boundingSphere?.radius>40)return;const m=mats(o)[0];if(!m||m.isShaderMaterial||m.side===T.BackSide&&!o.isInstancedMesh)return;
  list.push({o,mist:m.fog!==false&&!(o.renderOrder>0),leaf:o.isInstancedMesh&&LEAFY.test(o.name)?/beans/.test(o.name)?64:40:0,v:o.isInstancedMesh?o.instanceMatrix.version:0,moved:0,r:0,c:new T.Vector3(),off:false})});at.set(1e9,0,0)}
function measure(q){const o=q.o;if(o.isInstancedMesh){o.boundingSphere=null;o.computeBoundingSphere();q.c.copy(o.boundingSphere.center);q.r=o.boundingSphere.radius;o.boundingSphere.radius=q.r*1.05+.6}
  else{const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();q.c.copy(g.boundingSphere.center);q.r=g.boundingSphere.radius;if(!g.userData.eased&&isFinite(q.r)){g.userData.eased=1;g.boundingSphere.radius=q.r*1.05+.35}}
  if(!isFinite(q.r)||q.r<=0){o.frustumCulled=false;q.dead=true;return}o.frustumCulled=true}
// near: how small a thing has to look before it's left out. It goes up as the machine slows down.
export function look(cam,near,mist=1e9){if(!list.length)return;const first=!beat;if(!first&&++beat%10)return;beat||=1;const far=cam.position.distanceToSquared(at)>1;
  for(const q of list){const o=q.o;if(q.dead)continue;if(o.isInstancedMesh){const n=o.instanceMatrix.version;if(first)measure(q);else if(n!==q.v){if(++q.moved>6){o.frustumCulled=false;if(q.off)o.layers.enable(0);q.dead=true;continue}measure(q)}q.v=n}else if(first)measure(q)}
  if(!first&&!far)return;at.copy(cam.position);for(const q of list){if(q.dead)continue;const o=q.o;v.copy(q.c).applyMatrix4(o.matrixWorld);const s=o.matrixWorld.getMaxScaleOnAxis(),d=v.distanceTo(cam.position)-q.r*s,off=near>0&&(q.r*s<4&&d>q.r*s*near||q.leaf>0&&d>q.leaf)||q.mist&&d>mist;if(off!==q.off){q.off=off;off?o.layers.disable(0):o.layers.enable(0)}}}
export const all=()=>{for(const q of list)if(q.off){q.off=false;q.o.layers.enable(0)}at.set(1e9,0,0)};

// ---------- fewer, bigger pieces ----------
// A model can come in a dozen plain colors, and every color's another trip to the card. Plain ones that shine the same get melted down into one, with the color in the paint instead.
const cast=new WeakMap(),plain=m=>m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!m.map&&!m.normalMap&&!m.roughnessMap&&!m.metalnessMap&&!m.emissiveMap&&!m.aoMap&&!m.alphaMap&&!m.transparent&&!m.alphaTest&&!m.flatShading&&m.emissive.getHex()*m.emissiveIntensity===0&&m.onBeforeCompile===T.Material.prototype.onBeforeCompile;
const near=(v,s)=>Math.round(v/s)*s;
export function parts(src){let l=cast.get(src);if(l)return l;src.updateWorldMatrix(true,true);const by=new Map();src.traverse(o=>{if(!o.isMesh)return;const m=o.material,k=Array.isArray(m)||o.isSkinnedMesh?o.uuid:plain(m)?'plain'+[near(m.roughness,.25),near(m.metalness,.34),m.side,m.envMapIntensity]:m.uuid+(o.geometry.attributes.uv1?1:0);by.get(k)?.push(o)||by.set(k,[o])});
  l=[];for(const g of by.values())l.push(g.length<2?g[0]:melt(g));cast.set(src,l);return l}
const v3=new T.Vector3(),nm=new T.Matrix3(),I=new T.Matrix4();
function melt(g){const p=plain(g[0].material),keys=['position','normal',...(!p&&g.every(o=>o.geometry.attributes.uv)?['uv']:[])],n=g.reduce((t,o)=>t+o.geometry.attributes.position.count,0),q=g.reduce((t,o)=>t+(o.geometry.index?.count||o.geometry.attributes.position.count),0),A={position:new Float32Array(n*3),normal:new Float32Array(n*3)},paint=p||g.some(o=>o.material.vertexColors),ix=n>65535?new Uint32Array(q):new Uint16Array(q);if(keys[2])A.uv=new Float32Array(n*2);if(paint)A.color=new Float32Array(n*3);let at=0,j=0;
  for(const o of g){const G=o.geometry,P=G.attributes.position,N=G.attributes.normal,U=G.attributes.uv,C=o.material.vertexColors&&G.attributes.color,c=o.material.color;nm.getNormalMatrix(o.matrixWorld);const turned=o.matrixWorld.determinant()<0;for(let i=0;i<P.count;i++){v3.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld).toArray(A.position,(at+i)*3);if(N)v3.fromBufferAttribute(N,i).applyMatrix3(nm).normalize().toArray(A.normal,(at+i)*3);if(A.uv){A.uv[(at+i)*2]=U.getX(i);A.uv[(at+i)*2+1]=U.getY(i)}if(paint){const k=(at+i)*3,r=p?c.r:1,s=p?c.g:1,b=p?c.b:1;A.color[k]=r*(C?C.getX(i):1);A.color[k+1]=s*(C?C.getY(i):1);A.color[k+2]=b*(C?C.getZ(i):1)}}
    const m=G.index?.count||P.count;for(let i=0;i<m;i+=3){const a=G.index?G.index.getX(i):i,b=G.index?G.index.getX(i+1):i+1,d=G.index?G.index.getX(i+2):i+2;ix[j++]=at+a;ix[j++]=at+(turned?d:b);ix[j++]=at+(turned?b:d)}at+=P.count}
  const G=new T.BufferGeometry();for(const k in A)G.setAttribute(k,new T.BufferAttribute(A[k],k==='uv'?2:3));G.setIndex(new T.BufferAttribute(ix,1));if(!g[0].geometry.attributes.normal)G.computeVertexNormals();let m=g[0].material;if(paint&&!m.vertexColors||p){m=m.clone();m.vertexColors=true;if(p)m.color.set(0xffffff)}return{isMesh:true,geometry:G,material:m,matrixWorld:I}}

// Lots of small things that never move, made into one: [{geometry,matrix}]
export function bake(l){const uv=l.every(o=>o.geometry.attributes.uv),n=l.reduce((t,o)=>t+o.geometry.attributes.position.count,0),q=l.reduce((t,o)=>t+(o.geometry.index?.count||o.geometry.attributes.position.count),0),P=new Float32Array(n*3),N=new Float32Array(n*3),U=uv&&new Float32Array(n*2),ix=n>65535?new Uint32Array(q):new Uint16Array(q);let at=0,j=0;
  for(const{geometry:G,matrix:M}of l){const p=G.attributes.position,s=G.attributes.normal,u=G.attributes.uv,m=G.index?.count||p.count;nm.getNormalMatrix(M);for(let i=0;i<p.count;i++){v3.fromBufferAttribute(p,i).applyMatrix4(M).toArray(P,(at+i)*3);v3.fromBufferAttribute(s,i).applyMatrix3(nm).normalize().toArray(N,(at+i)*3);if(U){U[(at+i)*2]=u.getX(i);U[(at+i)*2+1]=u.getY(i)}}for(let i=0;i<m;i++)ix[j++]=at+(G.index?G.index.getX(i):i);at+=p.count}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));if(U)g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(ix,1));return g}

// On a small screen: nothing low and plentiful throws a shadow, and there's a third less of what grows in rows
export function small(stage){const box=new T.Box3(),M=new T.Matrix4(),v=new T.Vector3();let n=0;stage.traverse(m=>{if(!m.isInstancedMesh||m.count<3)return;const g=m.geometry,tris=(g.index?g.index.count:g.attributes.position.count)/3;if(tris<300)return;let q=m,name='';while(q&&!name){name=q.name;q=q.parent}
  if(!g.boundingBox)g.computeBoundingBox();m.getMatrixAt(0,M);box.copy(g.boundingBox).applyMatrix4(M);const h=box.getSize(v).y;if(h<1.25&&m.castShadow){m.castShadow=false;n+=tris*m.count}
  if(m.count>=10&&!m.userData.pared&&/^(w_beans|flower_|grass_|mushroom|w_glow|fm_)/.test(name)){m.userData.pared=true;let k=0;for(let i=0;i<m.count;i++){if(i%3===1)continue;if(k!==i){m.getMatrixAt(i,M);m.setMatrixAt(k,M);if(m.instanceColor){m.instanceColor.copyAt(k,m.instanceColor,i)}}k++}n+=tris*(m.count-k);m.count=k;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}});return Math.round(n)}
