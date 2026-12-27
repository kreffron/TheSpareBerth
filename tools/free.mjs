// node tools/free.mjs place…   what’s standing where: # wall, o furniture, a added furniture, p somebody or something to use, . nothing
import {PLACES} from '../rules/places.js';import '../rules/act1.js';import {WORLDS} from '../rules/worlds.js';import {HOMES} from '../game/homes.js';
for(const id of process.argv.slice(2)){const P=PLACES[id],g=P.map.map(r=>[...r].map(c=>/[.PX]/.test(c)?c==='P'?'P':'.':c)),put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(g[y]?.[x]&&g[y][x]!=='#')g[y][x]=c};
for(const a of HOMES[id]?.add||[])put(a[1],a[2],'a');
for(const w of WORLDS){for(const c of[...w.story,...Object.values(w.sides).flatMap(s=>s.steps)])for(const q of c.parts||[c]){if(q.at?.[0]===id)put(q.at[1],q.at[2],'p');for(const o of[...(q.who||[]),...(c.parts?c.who||[]:[])])if((o[4]||q.at?.[0]||c.at?.[0])===id)put(o[1],o[2],'p')}for(const t of[...w.talks,...w.folk,...w.things])if(t.place===id)put(t.x,t.y,'p');for(const d of w.doors){if(d.a===id)put(d.x,d.y,'d');if(d.b===id)put(d.to[0],d.to[1],'d')}}
console.log(`== ${id} ${P.style}`);console.log('    '+g[0].map((_,i)=>i%10).join(''));g.forEach((r,i)=>console.log(String(i).padStart(3)+' '+r.join('')))}
