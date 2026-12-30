// Small, light physics: things that fall, bounce, roll, get kicked and get blown about. No library.
import * as T from 'three';
const V=T.Vector3,G=-15,bodies=[],LIMIT=170;let root=null,solid=()=>0,onLand=null;
// solid(x,z): how tall the thing at that point is (0 for open floor); floor(x,z): ground height there
let floor=()=>0;export function world(group,s,f,land){clear();root=group;solid=s;floor=f;onLand=land}
export function clear(){for(const b of bodies)b.m.parent?.remove(b.m);bodies.length=0}
const geo={},mat={},G_=(k,f)=>geo[k]??=f(),M_=(c,o={})=>mat[c]??=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.35,...o});
// a small carton, with tape on it
const carton=()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#a8845a';x.fillRect(0,0,128,128);for(let i=0;i<300;i++){x.fillStyle=`rgba(${i%2?'60,40,20':'255,235,200'},.07)`;x.fillRect(Math.random()*128,Math.random()*128,14,1)}x.fillStyle='rgba(222,200,150,.8)';x.fillRect(0,54,128,20);x.fillStyle='rgba(60,40,24,.55)';x.fillRect(0,63,128,2);x.strokeStyle='rgba(70,46,26,.6)';x.lineWidth=3;x.strokeRect(1.5,1.5,125,125);x.fillStyle='#efe8d8';x.fillRect(78,14,38,28);x.fillStyle='#3a3a3a';for(let i=0;i<4;i++)x.fillRect(82,19+i*6,i%2?20:30,2);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const KINDS={
  can:()=>[G_('can',()=>new T.CylinderGeometry(.055,.055,.17,10)),M_(0xb8432f),.07],can2:()=>[G_('can',()=>new T.CylinderGeometry(.055,.055,.17,10)),M_(0x3f7f8c),.07],
  mug:()=>[G_('mug',()=>new T.CylinderGeometry(.06,.05,.12,10)),M_(0xe6e0d3,{metalness:0}),.065],ball:()=>[G_('ball',()=>new T.SphereGeometry(.13,16,12)),M_(0xe0a11b,{metalness:0}),.13],
  box:()=>[G_('box',()=>new T.BoxGeometry(.28,.17,.2)),mat.carton??=new T.MeshStandardMaterial({map:carton(),roughness:.92,metalness:0}),.12],nut:()=>[G_('nut',()=>new T.CylinderGeometry(.05,.05,.05,6)),M_(0x8d949c,{metalness:.8}),.04],
  rock:()=>[G_('rock',()=>new T.DodecahedronGeometry(.13,0)),M_(0x6b564a,{metalness:0,roughness:1}),.11],lamp:()=>[G_('lampb',()=>new T.CylinderGeometry(.06,.08,.2,8)),M_(0xffc060,{emissive:0xff9a30,emissiveIntensity:1.2}),.09],
  case:()=>[G_('case',()=>new T.CylinderGeometry(.014,.014,.06,6)),M_(0xd8a840,{metalness:.9,roughness:.25}),.02],shard:()=>[G_('shard',()=>new T.TetrahedronGeometry(.09)),M_(0x4c5258),.05],
  chunk:()=>[G_('chunk',()=>new T.BoxGeometry(.18,.12,.22)),M_(0xc0602a),.09],plate:()=>[G_('plate',()=>new T.BoxGeometry(.3,.03,.22)),M_(0x8a9098),.06],glass:()=>[G_('glass',()=>new T.TetrahedronGeometry(.06)),M_(0x9fe4f4,{transparent:true,opacity:.7}),.03]};
// Something that starts inside a wall comes out of the nearest side of it, and not off the top
const WALL=1.25;function freeing(p,r){if(solid(p.x,p.z)<=Math.max(WALL,p.y+.02))return true;for(let d=.15;d<1.7;d+=.15)for(let i=0;i<12;i++){const x=p.x+Math.cos(i*.5236)*d,z=p.z+Math.sin(i*.5236)*d;if(solid(x,z)<=WALL&&solid(x,z)<=p.y+.1){p.x=x;p.z=z;return true}}return false}
const rnd=(a,b)=>a+Math.random()*(b-a);
export function add(kind,p,v=new V(),{life=0,spin=6,keep=false}={}){if(!root)return null;if(bodies.length>=LIMIT){const i=bodies.findIndex(b=>b.life);if(i<0)return null;root.remove(bodies[i].m);bodies.splice(i,1)}
  const[g,m,r]=KINDS[kind](),o=new T.Mesh(g,m);o.castShadow=r>.05;o.position.copy(p);if(!freeing(o.position,r))return null;o.rotation.set(rnd(0,6),rnd(0,6),rnd(0,6));root.add(o);const b={m:o,v:v.clone(),w:new V(rnd(-spin,spin),rnd(-spin,spin),rnd(-spin,spin)),r,life,t:0,sleep:keep,kind,round:kind==='ball'};if(keep){o.position.y=floor(p.x,p.z)+r;o.rotation.set(kind==='can'||kind==='can2'?(Math.random()<.5?Math.PI/2:0):0,rnd(0,6),0);b.w.set(0,0,0)}bodies.push(b);return b}
// A handful of pieces thrown outward
export function burst(p,kinds,n,power=5,life=5){for(let i=0;i<n;i++)add(kinds[i%kinds.length],p.clone().add(new V(rnd(-.2,.2),rnd(0,.4),rnd(-.2,.2))),new V(rnd(-1,1),rnd(.5,1.4),rnd(-1,1)).multiplyScalar(power*rnd(.5,1)),{life:life*rnd(.7,1.3),spin:14})}
// Push everything loose away from a point
export function blast(p,power,radius){for(const b of bodies){const d=b.m.position.clone().sub(p),l=d.length();if(l>radius)continue;d.y=Math.max(d.y,.3);b.v.addScaledVector(d.normalize(),power*(1-l/radius)/(.4+b.r*4));b.w.set(rnd(-14,14),rnd(-14,14),rnd(-14,14));b.sleep=false}}
// Somebody walks into it
export function kick(p,vx,vz,reach=.34){let hit=0;for(const b of bodies){if(b.life&&b.r<.04)continue;const dx=b.m.position.x-p.x,dz=b.m.position.z-p.z,d=Math.hypot(dx,dz);if(d>reach+b.r||Math.abs(b.m.position.y-p.y)>.7)continue;const s=Math.hypot(vx,vz)||2,n=d||1;b.v.x+=(dx/n*.5+vx/s*.7)*s*.55;b.v.z+=(dz/n*.5+vz/s*.7)*s*.55;b.v.y=Math.max(b.v.y,s*.22);b.w.set(rnd(-9,9),rnd(-9,9),rnd(-9,9));b.sleep=false;hit=Math.max(hit,s)}return hit}
const q=new T.Quaternion(),ax=new V();
export function step(dt){for(let i=bodies.length;i--;){const b=bodies[i],p=b.m.position;if(b.life){b.t+=dt;if(b.t>b.life){const k=1-(b.t-b.life)/.5;if(k<=0){root.remove(b.m);bodies.splice(i,1);continue}b.m.scale.setScalar(k)}}if(b.sleep){b.look=(b.look||0)+1;if(b.look%30||p.y<b.r+.03||p.y-b.r<(solid(p.x,p.z)||floor(p.x,p.z))+.05)continue;b.sleep=false}
    b.v.y+=G*dt;let nx=p.x+b.v.x*dt,nz=p.z+b.v.z*dt;if(solid(nx,p.z)>p.y+.02){b.v.x*=-.45;nx=p.x}if(solid(nx,nz)>p.y+.02){b.v.z*=-.45;nz=p.z}p.x=nx;p.z=nz;p.y+=b.v.y*dt;if(p.y<-2||!isFinite(p.x+p.y+p.z)){root.remove(b.m);bodies.splice(i,1);continue}
    const top=solid(p.x,p.z)||floor(p.x,p.z);if(top>WALL&&p.y<top-.4){freeing(p,b.r);continue}if(p.y<top+b.r){p.y=top+b.r;const s=-b.v.y;if(s>1.1){b.v.y=s*(b.round?.62:.36);b.v.x*=.8;b.v.z*=.8;b.w.multiplyScalar(.7);onLand?.(b,s)}else{b.v.y=0;const f=Math.exp(-dt*(b.round?.7:5));b.v.x*=f;b.v.z*=f;if(b.round)b.w.set(b.v.z/b.r,0,-b.v.x/b.r);else b.w.multiplyScalar(f)}
      if(b.v.lengthSq()<.004&&Math.abs(b.v.y)<.01)b.sleep=true}
    const a=b.w.length();if(a>.01)b.m.quaternion.premultiply(q.setFromAxisAngle(ax.copy(b.w).divideScalar(a),a*dt))}}
export const count=()=>bodies.length,list=()=>bodies;
