// How strong is each class? Swap one member of the standard party and compare. node tests/classes.js [fights] [levels]
import {build,CLASS} from '../rules/hero.js';import {makeEnemy,newFight,rng} from '../rules/engine.js';import {autoFight} from '../rules/ai.js';import {MAPS,place} from '../rules/maps.js';import {THREAT,BUDGET,rankFor} from '../rules/data.js';import {encounter} from './balance.js';
const N=+process.argv[2]||300,L=process.argv[3]?process.argv[3].split(',').map(Number):[1,2,3,5,8,11,14,17,20];
const base=[['vanguard','shock'],['infiltrator','ghost'],['fieldtech','medic'],['adept','warden']];
const comps={'standard party':base};const slot={pathfinder:1,keeper:0,marshal:3,riftblade:1};for(const c in slot)for(const p in CLASS[c].paths)comps[c+' '+p]=base.map((b,i)=>i===slot[c]?[c,p]:b);
comps['all four new']=[['pathfinder','spotter'],['keeper','hearth'],['marshal','tactician'],['riftblade','edge']];
console.log('win % on hard fights (hp lost %), by level'.padEnd(24),L.join('      '));
for(const k in comps){const row=[];for(const l of L){let w=0,t=0;for(let i=0;i<N;i++){const r=rng(i*77+l),h=comps[k].map(([cls,path],j)=>build({name:'H'+j,cls,path,id:j},l)),map=MAPS[i%3],e=encounter(r,BUDGET[l][1]).map((q,j)=>makeEnemy(q,j+1,rankFor(l))),u=[...h,...e];place(u,map,i);const s=newFight({map,units:u,seed:i*13+l});w+=autoFight(s)==='hero';t+=h.reduce((x,y)=>x+y.stats.taken,0)/h.reduce((x,y)=>x+y.hpMax,0)}row.push(`${Math.round(100*w/N)}(${Math.round(100*t/N)})`.padEnd(8))}console.log(k.padEnd(24),row.join(''))}
