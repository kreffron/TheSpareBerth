import {PLACES} from '/home/claude/scifi-rpg/rules/places.js';import {GIFTS} from '/home/claude/scifi-rpg/game/gifts.js';import {people,spots} from '/home/claude/scifi-rpg/rules/act1.js';import fs from 'fs';
const src=fs.readFileSync('/home/claude/scifi-rpg/game/homes.js','utf8');
const used=JSON.parse(fs.readFileSync('/tmp/used.json')),big={town:1,works:1,flats:1,mine:1,kestrel:1,gallery:1,terrace:1,skerry:1,mile:1,strand:1,deep:1,floor:1,under:1,loop:1,river:1,long:1,union:1,meadow:1,baggage:1,skin:1,arrivals:1,orchard:1,hollow:1,door:1,causeway:1,pier:1,lungs:1};
const res={},water={};
for(const id in big){const p=PLACES[id];if(!p)continue;const m=p.map,H=m.length,W=m[0].length,u=m.ups||m.map?.(()=>[])&&Array.from({length:H},()=>new Array(W).fill(0)),LO=new Set(JSON.parse(fs.readFileSync('/tmp/loose.json'))[id]||[]),U=new Set(used[id]||[]);for(const f of[...(p.fresh||[]),...(GIFTS[id]||[])])for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)U.add(Math.round(f[1]+a)+','+Math.round(f[2]+b));
 // crates, tables and the like are already in the map; anything loose isn't
 const free=(x,y)=>m[y]?.[x]==='.'&&!u[y][x]&&!U.has(x+','+y)&&!LO.has(x+','+y),op=(x,y)=>m[y]?.[x]==='.'||m[y]?.[x]==='^';
 const flood=(set,from)=>{const s=new Map(),h=(a,b)=>set.get(a+','+b)??u[b][a];let q=[from];s.set(from+'',0);for(let i=0;i<q.length;i++){const[a,b]=q[i],d=s.get(a+','+b);for(const[c,e]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+c,Y=b+e,k=X+','+Y;if(!op(X,Y)||s.has(k)||Math.abs(h(X,Y)-h(a,b))>.8)continue;s.set(k,d+1);q.push([X,Y])}}return s};
 const starts=[...U].map(k=>k.split(',').map(Number)).filter(([x,y])=>op(x,y));if(!starts.length)continue;const st=starts[0],b0=flood(new Map(),st),L=[];
 for(const[a,b]of[[1,0],[0,1]])for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)for(const n of[6,7,8,9,10]){// two steps up, n across, two steps down, and a clear square at each end
   const T=n+4;let ok=true;for(let i=-1;i<=T&&ok;i++)if(!free(x+a*i,y+b*i))ok=false;if(!ok)continue;const S=new Map();for(let i=0;i<T;i++)S.set((x+a*i)+','+(y+b*i),i===0||i===T-1?.5:i===1||i===T-2?1:1.5);
   // not hard against anything on either side
   let side=0;for(let i=0;i<T;i++)for(const s of[1,-1])if(!op(x+a*i+b*s,y+b*i+a*s))side++;if(side>T*.6)continue;
   const f=flood(S,st);if(f.size<b0.size)continue;let worst=0;for(const k of U){const d=f.get(k),e=b0.get(k);if(e===undefined)continue;if(d===undefined){worst=99;break}worst=Math.max(worst,d-e)}if(worst>8)continue;
   const cx=x+a*T/2,cy=y+b*T/2,life=Math.min(...starts.map(([X,Y])=>Math.hypot(X-cx,Y-cy)));L.push({x,y,a,b,n,worst,side,s:Math.abs(n-8)*.4+side*.12+worst*.3+Math.abs(life-6)*.25+Math.hypot(cx-W/2,cy-H/2)*.05})}
 L.sort((p,q)=>p.s-q.s);res[id]=L.slice(0,3).map(l=>[l.x,l.y,l.a?'e':'s',l.n]);console.log(id,L.length,JSON.stringify(res[id]));
 // water to cross
 const V=[];for(const[a,b]of[[1,0],[0,1]])for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(p.grid[y][x]!=='~'||!op(x-a,y-b))continue;let k=0;while(p.grid[y+b*k]?.[x+a*k]==='~')k++;if(k>4||!op(x+a*k,y+b*k))continue;V.push([x,y,a?'e':'s',k])}if(V.length)console.log('   water',V.length,JSON.stringify(V.slice(0,8)))}
fs.writeFileSync('/tmp/ways2.json',JSON.stringify(res));
