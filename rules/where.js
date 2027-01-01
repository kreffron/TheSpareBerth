// Where things are, once a place has been made bigger. The story was written for smaller maps, so a place can say that one
// part of the old floor now stands somewhere else:  moved:[[x0,y0,x1,y1,dx,dy],…]  and everything pinned to it goes along.
import {PLACES} from './places.js';
export function at(place,x,y){for(const[a,b,c,d,dx,dy]of PLACES[place]?.moved||[])if(x>=a-.5&&x<c+.5&&y>=b-.5&&y<d+.5)return[x+dx,y+dy];return[x,y]}
// Scenery can stand between the pieces, or off the edge of the map altogether. That goes to the same sort of place on the new one
export function out(place,x,y){const P=PLACES[place],m=P?.moved;if(!m)return[x,y];const a=at(place,x,y);if(m.some(([a,b,c,d])=>x>=a-.5&&x<c+.5&&y>=b-.5&&y<d+.5))return a;const[w,h]=P.old||[P.map[0].length,P.map.length],W=P.map[0].length,H=P.map.length,f=(v,o,n)=>v<0?v:v>=o?n+v-o:v/o*n;return[f(x,w,W),f(y,h,H)]}
// …and back again, for whatever chooses a chair by where it used to be
export function was(place,x,y){for(const[a,b,c,d,dx,dy]of PLACES[place]?.moved||[]){const p=x-dx,q=y-dy;if(p>=a-.5&&p<c+.5&&q>=b-.5&&q<d+.5)return[p,q]}return[x,y]}
// Found by looking at the floor itself, so it's in the right spot already
const LOOSE=/^(bag-|cup-|wire|alarm|stair-)/;
export const shift=(place,l)=>PLACES[place]?.moved?l.map(o=>{if(LOOSE.test(o.id))return o;const[x,y]=at(place,o.x,o.y);return{...o,x,y}}):l;
// Fights were laid out by distance as much as by place. Anybody who'd now be a long march away stands as far from you as they used to instead.
const step=(place,x,y,lead)=>{const p=at(place,x,y);if(!lead)return p;const o=was(place,lead.x,lead.y),d0=Math.hypot(x-o[0],y-o[1]),map=PLACES[place].map,d1=lit(map,lead).get(p.map(Math.round)+'')??99;if(d1<=d0*1.35+4)return p;const open=(a,b)=>map[b]?.[a]==='.',seen=lit(map,lead);let best=p,k=1e9;for(let b=0;b<map.length;b++)for(let a=0;a<map[b].length;a++){const w=seen.get(a+','+b);if(w===undefined||!open(a,b))continue;const e=Math.abs(w-d0*1.15)*1.5+Math.hypot(a-p[0],b-p[1])*.35+Math.hypot(a-lead.x-(x-o[0]),b-lead.y-(y-o[1]))*.6;if(e<k){k=e;best=[a,b]}}return best};
let memo=null;function lit(map,from){const id=from.x+','+from.y;if(memo?.map===map&&memo.id===id)return memo.d;const d=new Map([[id,0]]),q=[[from.x,from.y]];for(let i=0;i<q.length;i++){const[x,y]=q[i],w=d.get(x+','+y);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=map[y+b]?.[x+a],k=(x+a)+','+(y+b);if((c==='.'||c==='^')&&!d.has(k)){d.set(k,w+1);q.push([x+a,y+b])}}}memo={map,id,d};return d}
export const foes=(place,l,lead)=>PLACES[place]?.moved?l.map(([k,x,y,...r])=>[k,...step(place,x,y,lead),...r]):l;
export const goal=(place,g,lead)=>!g||!PLACES[place]?.moved?g:{...g,zone:g.zone?.map(([x,y])=>at(place,x,y)),points:g.points?.map(([x,y,...r])=>[...step(place,x,y,lead),...r]),waves:g.waves?.map(w=>({...w,foes:foes(place,w.foes,lead)})),ward:g.ward&&foes(place,[g.ward],lead)[0]};

// "Get back to the lift" was written when the lift was fifteen steps away. If it's a long walk now, getting well clear along the way there is enough.
export function clear(map,from,zone,far=17){if(!zone?.length)return zone;const open=(x,y)=>{const c=map[y]?.[x];return c==='.'||c==='^'},key=(x,y)=>x+','+y,back=new Map([[key(from.x,from.y),null]]),q=[[from.x,from.y]],goal=new Set(zone.map(([x,y])=>key(x,y)));let end=null;
  for(let i=0;i<q.length&&!end;i++){const[x,y]=q[i];if(goal.has(key(x,y))){end=[x,y];break}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=key(x+a,y+b);if(!back.has(k)&&open(x+a,y+b)&&(!a||!b||open(x+a,y)&&open(x,y+b))){back.set(k,[x,y]);q.push([x+a,y+b])}}}
  if(!end)return zone;const way=[end];while(back.get(key(...way[0])))way.unshift(back.get(key(...way[0])));if(way.length<=far+3)return zone;const[cx,cy]=way[far],near=[];for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++)if(open(x,y)&&Math.hypot(x-cx,y-cy)<2.3)near.push([x,y]);return near}
