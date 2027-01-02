// Furniture you can’t walk through. Every loose thing that’s put on the floor leaves its outline here. Before anybody walks,
// each outline is tried against the room: it only counts if it doesn’t cut anywhere off.
import {open,withUps} from '../rules/engine.js';
const SOFT=/tree|grass|flower|fern|shrub|leaf|leaves|moss|mush|reed|weed|kelp|vine|rug|carpet|manhole|drain|cable|puddle|rat$|hens|duck|pug|crane|window|lane|f_one|f_two|f_three|whale$|gate$|x_pipe|fan$|sconce|clock|light|glow|sail|banner|flag|bunting|wash|net$/i,POLE=/lamp|pole|sign|post|flood|hatstand|umbrella|broom|spade|pick$/i,TALL=.38,GAP=.2,CELL=.25,RAD=.34;
let about=[],raw=[],kept=[],by=new Map(),TS=1.5,W=0,H=0,map=[];export let walk=null;
export const reset=()=>{about=[];raw=[];kept=[];by=new Map();walk=null};
// box: how big the thing is; at: [x,y,z,turn,sx,sy,sz]
export function note(name,size,at){const s=at[4]||1,sy=at[5]||s,sz=at[6]||s,h=size.y*sy;if(!(h+(at[1]||0)<TALL)&&(at[1]||0)<2.2)about.push({name,x:at[0],z:at[2],r:at[3]||0,a:Math.min(1.2,size.x*s/2),b:Math.min(1.2,size.z*sz/2)});if(SOFT.test(name)||(at[1]||0)>.45||h+(at[1]||0)<TALL)return;let a=size.x*s/2,b=size.z*sz/2;if(POLE.test(name))a=b=Math.min(.16,Math.max(a,b));if(Math.max(a,b)<.1||Math.max(a,b)>(/^(r[gv]|ml|ht_watch|ht_lift)/.test(name)?3.9:2.4))return;if(/trunk|stump|root|iris/.test(name)){a*=.5;b*=.5}raw.push({name,x:at[0],z:at[2],r:at[3]||0,a,b})}
const inside=(q,x,z,g)=>{const dx=x-q.x,dz=z-q.z,c=Math.cos(q.r),n=Math.sin(q.r);return Math.abs(dx*c-dz*n)<q.a+g&&Math.abs(dx*n+dz*c)<q.b+g};
const shut=(x,z)=>{const c=map[Math.floor(z/TS+H/2)]?.[Math.floor(x/TS+W/2)];return!c||!open(c)},tight=(x,z)=>shut(x+RAD,z)||shut(x-RAD,z)||shut(x,z+RAD)||shut(x,z-RAD)||shut(x+RAD*.7,z+RAD*.7)||shut(x-RAD*.7,z+RAD*.7)||shut(x+RAD*.7,z-RAD*.7)||shut(x-RAD*.7,z-RAD*.7);
// How many separate pieces a floor is in, leaving out the crumbs
function pieces(free,w,h,diag,least){const seen=new Uint8Array(w*h),q=new Int32Array(w*h);let n=0;for(let i=0;i<w*h;i++){if(!free[i]||seen[i])continue;let a=0,b=0;q[b++]=i;seen[i]=1;while(a<b){const c=q[a++],x=c%w,y=(c/w)|0;for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){if(!j&&!k||!diag&&j&&k)continue;const X=x+k,Y=y+j;if(X<0||Y<0||X>=w||Y>=h)continue;const d=Y*w+X;if(!free[d]||seen[d]||j&&k&&(!free[y*w+X]||!free[Y*w+x]))continue;seen[d]=1;q[b++]=d}}if(b>=least)n++}return n}
// A chair that's been pushed in
export function shift(name,x,z,nx,nz,r){for(const l of[about,raw]){const q=l.find(q=>q.name===name&&Math.abs(q.x-x)+Math.abs(q.z-z)<.01);if(q){q.x=nx;q.z=nz;q.r=r}}}
export function settle(p,ts,lumps=[]){TS=ts;map=p.map;W=map[0].length;H=map.length;const w=Math.round(W*TS/CELL),h=Math.round(H*TS/CELL),at=(i,j)=>[(i+.5)*CELL-W*TS/2,(j+.5)*CELL-H*TS/2],free=new Uint8Array(w*h),tiles=new Uint8Array(W*H),mid=(x,y)=>[(x+.5-W/2)*TS,(y+.5-H/2)*TS];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const[x,z]=at(i,j);free[j*w+i]=tight(x,z)?0:1}for(let y=0;y<H;y++)for(let x=0;x<W;x++)tiles[y*W+x]=open(map[y][x])?1:0;
  let n=pieces(free,w,h,false,10),m=pieces(tiles,W,H,true,1);const out=[];
  for(const q of raw.slice().sort((a,b)=>a.a*a.b-b.a*b.b)){const R=Math.hypot(q.a,q.b)+GAP+.05,i0=Math.max(0,Math.floor((q.x-R+W*TS/2)/CELL)),i1=Math.min(w-1,Math.ceil((q.x+R+W*TS/2)/CELL)),j0=Math.max(0,Math.floor((q.z-R+H*TS/2)/CELL)),j1=Math.min(h-1,Math.ceil((q.z+R+H*TS/2)/CELL)),gone=[],lost=[];
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*w+i;if(free[k]){const[x,z]=at(i,j);if(inside(q,x,z,GAP)){free[k]=0;gone.push(k)}}}if(!gone.length)continue;
    let good=pieces(free,w,h,false,10)<=n;
    // every tile nearby must still have somewhere to stand, close to its middle
    const X=Math.floor(q.x/TS+W/2),Y=Math.floor(q.z/TS+H/2);if(good)for(let y=Y-2;y<=Y+2&&good;y++)for(let x=X-2;x<=X+2&&good;x++)if(tiles[y*W+x]&&x>=0&&x<W){const[a,b]=mid(x,y);let ok=false;for(let j=Math.floor((b-.95+H*TS/2)/CELL);j<=(b+.95+H*TS/2)/CELL&&!ok;j++)for(let i=Math.floor((a-.95+W*TS/2)/CELL);i<=(a+.95+W*TS/2)/CELL;i++)if(free[j*w+i]){ok=true;break}good=ok}
    if(!good){for(const k of gone)free[k]=1;out.push(q);continue}kept.push(q);
    for(let y=Y-2;y<=Y+2;y++)for(let x=X-2;x<=X+2;x++)if(x>=0&&y>=0&&x<W&&y<H&&tiles[y*W+x]){const[a,b]=mid(x,y);if(inside(q,a,b,.14)){tiles[y*W+x]=0;lost.push(y*W+x)}}if(lost.length&&pieces(tiles,W,H,true,1)>m)for(const k of lost)tiles[k]=1;
    for(let y=Y-2;y<=Y+2;y++)for(let x=X-2;x<=X+2;x++){const k=y*W+x;(by.get(k)||by.set(k,[]).get(k)).push(q)}}
  // Scenery that never left an outline (solid.js): a barn, a taxi, a tree trunk, a lump of ice. Each lump’s in quarters of a tile, and counts only if nothing’s cut off by it
  for(const l of lumps){const gone=[],lost=[],qs=[],near=new Map();for(let n=0;n<l.length;n+=4){const q={name:'solid',x:(l[n]+l[n+2]/2)*TS/4-W*TS/2,z:(l[n+1]+l[n+3]/2)*TS/4-H*TS/2,r:0,a:l[n+2]*TS/8,b:l[n+3]*TS/8};qs.push(q);const i0=Math.max(0,Math.floor((q.x-q.a-.3+W*TS/2)/CELL)),i1=Math.min(w-1,Math.ceil((q.x+q.a+.3+W*TS/2)/CELL)),j0=Math.max(0,Math.floor((q.z-q.b-.3+H*TS/2)/CELL)),j1=Math.min(h-1,Math.ceil((q.z+q.b+.3+H*TS/2)/CELL));
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*w+i;if(free[k]){const[x,z]=at(i,j);if(inside(q,x,z,GAP)){free[k]=0;gone.push(k)}}}
      for(let y=Math.max(0,Math.floor((l[n+1]-1)/4));y<=Math.min(H-1,(l[n+1]+l[n+3])/4);y++)for(let x=Math.max(0,Math.floor((l[n]-1)/4));x<=Math.min(W-1,(l[n]+l[n+2])/4);x++){const k=y*W+x;(near.get(k)||near.set(k,[]).get(k)).push(q);if(tiles[k]){const[a,b]=mid(x,y);if(inside(q,a,b,.14)){tiles[k]=0;lost.push(k)}}}}
    if(pieces(free,w,h,false,10)>n||pieces(tiles,W,H,true,1)>m){for(const k of gone)free[k]=1;for(const k of lost)tiles[k]=1;out.push(...qs);continue}
    kept.push(...qs);for(const[k,v]of near)(by.get(k)||by.set(k,[]).get(k)).push(...v)}
  walk=withUps(map.map((r,y)=>Array.from(r,(c,x)=>open(c)&&!tiles[y*W+x]?'#':c)),map);return{kept,out}}
export const hit=(x,z)=>{const l=by.get(Math.floor(z/TS+H/2)*W+Math.floor(x/TS+W/2));if(l)for(const q of l)if(inside(q,x,z,GAP))return true;return false};
// Something's been blown up: whatever stood on this spot isn't in the way any more
export function drop(x,z){const X=Math.floor(x/TS+W/2),Y=Math.floor(z/TS+H/2),on=q=>Math.floor(q.x/TS+W/2)===X&&Math.floor(q.z/TS+H/2)===Y;kept=kept.filter(q=>!on(q));for(const[k,l]of by)by.set(k,l.filter(q=>!on(q)));if(walk){const r=[...walk[Y]];r[X]='.';const u=walk.ups;walk=walk.map((q,j)=>j===Y?r:q);if(u)walk.ups=u}}
export const list=()=>kept,every=()=>about;
