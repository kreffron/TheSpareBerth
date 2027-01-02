// Two chapters that share a flag: finishing the one would quietly finish the other. node tools/dupes.mjs (wants “shared 0”)
import fs from 'node:fs';
const D=new URL('../rules/',import.meta.url),at={};let bad=0;
for(const f of fs.readdirSync(D).filter(f=>f.endsWith('.js'))){const t=fs.readFileSync(new URL(f,D),'utf8');
  for(const m of t.matchAll(/\{f:'([^']+)'/g))(at[m[1]]??=[]).push(['step',f,t.slice(0,m.index).split('\n').length]);
  for(const m of t.matchAll(/(?<![\w$])(?:set|won|lost):'([^']+)'/g))(at[m[1]]??=[]).push(['answer',f,t.slice(0,m.index).split('\n').length])}
for(const k of['flag','oy-4'])delete at[k];   // kit.js’s example, and the one job on the Rest that’s on purpose both on the main road and beside it
for(const k in at){const s=at[k].filter(q=>q[0]==='step'),a=at[k].filter(q=>q[0]==='answer');if(s.length>1||s.length&&a.some(q=>q[1]!==s[0][1])||new Set(a.map(q=>q[1])).size>1){bad++;console.log(k,at[k].map(q=>q.join(':')).join('  '))}}
console.log('shared',bad);
