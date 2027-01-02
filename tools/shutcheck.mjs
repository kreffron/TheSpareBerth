// After tools/shut.py: does everything you could get to before still have a way to it, steps and ledges counted? Prints squares to give back, as [place,x,y], for shut.py's last argument.
//   node tools/shutcheck.mjs [/tmp/back.json]   (adds to that file what it finds, and says how many)
import fs from 'fs';import * as E from '../rules/engine.js';import {PLACES} from '../rules/places.js';
const file=process.argv[2],back=file&&fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[],u=(x,y)=>({x,y,id:'t',side:'hero',speed:6,hp:1});let found=0;
const reach=(map,from)=>E.reach({map,units:[from]},from,400),start=map=>{const F=E.floor(map);for(let y=0;y<map.length;y++)for(let x=0;x<map[0].length;x++)if(E.open(map[y][x])&&!(map.ups?.[y]?.[x])&&F.has(x+','+y))return u(x,y);return null};
for(const id in PLACES){const p=PLACES[id],fx=p.map.fixed;if(!fx?.size)continue;const put=(keep)=>{const m=p.map.map((r,y)=>[...r].map((c,x)=>fx.has(x+','+y)&&!keep.has(x+','+y)?c:fx.has(x+','+y)?'.':c).join(''));if(p.map.ups)m.ups=p.map.ups;return m};
  const all=new Set(fx),was=put(all),s0=start(was);if(!s0)continue;const R0=reach(was,s0),lostWith=keep=>{const m=put(keep);if(!E.open(m[s0.y][s0.x]))return 1e9;const R=reach(m,s0);let n=0;for(const k of R0.keys()){const x=k%100,y=(k-x)/100;if(E.open(m[y][x])&&!R.has(k))n++}return n};
  const keep=new Set();let lost=lostWith(keep);while(lost>0){let best=null,bn=lost;for(const k of fx){if(keep.has(k))continue;keep.add(k);const n=lostWith(keep);keep.delete(k);if(n<bn){bn=n;best=k}}if(!best){console.error(id,'still cut off:',lost);break}keep.add(best);lost=bn}
  for(const k of keep){const[x,y]=k.split(',').map(Number);back.push([id,x,y]);found++}if(keep.size)console.error(id,'gives back',[...keep].join(' '))}
if(file)fs.writeFileSync(file,JSON.stringify(back));console.log(found,'squares to give back');
