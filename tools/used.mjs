// Every square that the story, the people and the fights use, place by place: node tools/used.mjs out.json
import {readFileSync,writeFileSync,rmSync} from 'fs';import {execSync} from 'child_process';
let t=readFileSync(new URL('./readable.mjs',import.meta.url),'utf8');const rep=(a,b)=>{if(!t.includes(a))throw Error('missing '+a);t=t.replace(a,()=>b)};
rep("let k=0,stuck=0;","const USED=globalThis.USED={},mark=(p,x,y)=>{if(x!==undefined)(USED[p]??={})[Math.round(x)+','+Math.round(y)]=1};globalThis.mark=mark;let k=0,stuck=0;");
rep("P=$.S.place;let did=false;","P=$.S.place;let did=false;for(const q of l)mark(P,q.x,q.y);for(const q of People[P]?.($)||[])mark(P,q.x,q.y);mark(P,$.S.x,$.S.y);");
rep("import {start,spots,PEOPLE}","import {start,spots,people as People,PEOPLE}");
rep("fight(a,f){force=null;","fight(a,f,m,g){force=null;try{const M=globalThis.mark;for(const u of [...a,...f,...(g?.waves||[]).flatMap(w=>w.units||w.foes||[]),...(g?.ward?[g.ward]:[])])M?.($.S.place,u.x,u.y);for(const q of [...(g?.zone||[]),...(g?.points||[])])Array.isArray(q)?M?.($.S.place,q[0],q[1]):M?.($.S.place,q.x,q.y)}catch{}");
t=t.replace(/writeFileSync\(dir\+'\/book\.json'.*\n/,"writeFileSync(dir+'/used.json',JSON.stringify(Object.fromEntries(Object.entries(USED).map(([k,v])=>[k,Object.keys(v)]))));\n");
const f=new URL('./_used.mjs',import.meta.url);writeFileSync(f,t);const all={};try{for(const s of[4,11,12,13]){execSync(`node ${f.pathname} /tmp/u${s} ${s}`,{env:{...process.env,VARY:s===4?'':'1'},stdio:['ignore','ignore','inherit']});const d=JSON.parse(readFileSync(`/tmp/u${s}/used.json`));for(const k in d)all[k]=[...new Set([...(all[k]||[]),...d[k]])]}}finally{rmSync(f)}
writeFileSync(process.argv[2],JSON.stringify(all));console.log(Object.entries(all).map(([k,v])=>k+' '+v.length).join(', '));
