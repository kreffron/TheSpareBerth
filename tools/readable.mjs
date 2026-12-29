// The whole script, for reading and marking up: every scene, with every answer you could give and what comes of it.   node tools/readable.mjs outdir [seed]
import * as Loot from '../rules/loot.js';import {writeFileSync,mkdirSync} from 'fs';import * as E from '../rules/engine.js';import {Story} from '../rules/story.js';import {PLACES} from '../rules/places.js';import {start,spots,PEOPLE} from '../rules/act1.js';import {start as act2} from '../rules/perpetua.js';import * as G from '../rules/guide.js';import '../rules/worlds.js';
const dir=process.argv[2],seed=+process.argv[3]||4;mkdirSync(dir,{recursive:true});
let ev=[],picks=[],n=0,force=null,limit=0;const base=()=>E.rng(seed*7+11);let rr=base();
class Stop extends Error{}
const ui={here:()=>true,line(w,t){ev.push({k:'line',w,t,p:$.S.place})},ask(q,os){const l=os.filter(o=>!o.disabled);const i=n++;const pk=picks[i];ev.push({k:'ask',q,os:l.map(o=>({t:o.text,s:o.skill||(o.hack?'systems':o.lock?'sleight':'')})),p:$.S.place});if(n>80)throw new Stop();if(!pk&&i>=limit)throw new Stop();const j=Math.min(pk?.i??0,l.length-1);force=(pk?.ok??true)?.98:.001;return l[j]},
 rolled(){force=null},hack(){return{ok:force===null||force>.5}},lock(){return{ok:force===null||force>.5}},travel(){},levelup(l){ev.push({k:'level',l})},refresh(){},end(){},opening:()=>null,wire(){},shop(){},loot(_,b){for(const i of b.items.splice(0))Loot.take($,i)},fight(a,f){force=null;ev.push({k:'fight',t:[...new Set(f.map(u=>u.name.replace(/ \d+$/,'')))].join(', '),p:$.S.place});return true},fx(){},parlor(){return{wins:1,net:20,rounds:3}},race(){return{place:1,time:60,lamps:5}},bells(){return{good:true,share:.8}},play3(){return{runs:4,hits:4,landed:12,lost:0}},note(){},sound(){}};
const $=new Story(ui,seed);Object.defineProperty($,'r',{get:()=>()=>force??rr(),set(){},configurable:true});
const snap=()=>structuredClone($.S),back=s=>{$.S=structuredClone(s);$.party=[];$.t=null;$.muster(false)};
let runs=0;const vr=E.rng(seed*31+5);
async function run(s,fn,pk,all){back(s);ev=[];picks=pk;n=0;force=null;rr=base();limit=all?1e9:pk.length;runs++;try{await fn()}catch(e){if(!(e instanceof Stop))ev.push({k:'line',w:'',t:'!!! '+e.message+' '+(e.stack||'').split('\n')[1]})}return ev}
const same=(a,b)=>a.k===b.k&&a.w===b.w&&a.t===b.t&&a.q===b.q;
const seg=(e,k)=>{let c=0;const o=[];for(let i=0;i<e.length;i++){if(e[i].k==='ask'){c++;if(c>k)return{l:o,next:e[i],rest:e.length-i};continue}if(c===k)o.push(e[i])}return{l:o,next:null}};
// Turns one scene into a nested list: {k:'choice',q,os:[{t,s,l:[…],bad:[…]}]}
async function explore(s,fn){const done=new Set();
  async function trunk(prefix,depth,until){const out=[];let pk=prefix;for(let g=0;g<45;g++){const e=await run(s,fn,pk),{l,next}=seg(e,pk.length);if(g===0||!pk.shown)out.push(...l);if(!next)break;if(until?.has(next.q))break;
      const q=next.q,res=[];for(let i=0;i<next.os.length;i++){const o=next.os[i],a=seg(await run(s,fn,[...pk,{i,ok:true}]),pk.length+1);let bad=null;if(o.s){bad=seg(await run(s,fn,[...pk,{i,ok:false}]),pk.length+1)}res.push({i,o,a,bad,key:q+'|'+o.t})}
      const fresh=res.filter(r=>!done.has(r.key)),hub=res.filter(r=>r.a.next?.q===q),freshHub=fresh.filter(r=>r.a.next?.q===q);
      // where the story goes from here
      let main;if(freshHub.length)main=freshHub[0];else{const ex=res.filter(r=>r.a.next?.q!==q);if(!ex.length)break;let best=-9;for(const r of ex){const len=(await run(s,fn,[...pk,{i:r.i,ok:true}],true)).length;if(len>best+3){best=len;main=r}}const say=/You haven’t been|Not finished|We’re done here|^Cast off|^Open the doors/;main=res.find(r=>say.test(r.o.t))||(/Where to\?/.test(q)?res.find(r=>/Stay where/.test(r.o.t)):0)||main;if(process.env.VARY&&!say.test(main.o.t)&&!/Where to/.test(q)&&ex.length)main=ex[Math.floor(vr()*ex.length)]}
      const show=freshHub.length?freshHub:fresh.length?fresh:[];
      const lists=show.flatMap(r=>[r.a.l,...(r.bad?[r.bad.l]:[])]);let cut=0;const inHub=!!freshHub.length;
      if(!inHub&&lists.length>1&&show.includes(main))for(;;){const x=lists.map(l=>l[l.length-1-cut]);if(x.some(v=>!v)||!x.every(v=>same(v,x[0])))break;cut++}
      const trim=l=>cut?l.slice(0,l.length-cut):l;const os=[];
      for(const r of show){done.add(r.key);let l=trim(r.a.l),bad=r.bad?trim(r.bad.l):null;if(bad&&bad.length===l.length&&bad.every((v,i)=>same(v,l[i])))bad=null;
        const nn=r.a.next;if(!inHub&&r!==main&&nn&&nn.q!==main.a.next?.q&&depth<2&&!done.has('q'+nn.q)){done.add('q'+nn.q);const sub=await trunk(Object.assign([...pk,{i:r.i,ok:true}],{shown:true}),depth+1,new Set([q,main.a.next?.q]));l=[...l,...sub.slice(sub.findIndex(v=>v.k==='choice')<0?sub.length:sub.findIndex(v=>v.k==='choice'))]}
        os.push({t:r.o.t,s:r.o.s,l,bad})}
      if(os.length)out.push({k:'choice',q,os,p:next.p});
      if(cut)out.push(...main.a.l.slice(main.a.l.length-cut));
      pk=Object.assign([...pk,{i:main.i,ok:true}],{shown:show.includes(main)||!os.length&&main.a.l.length===0});if(!show.includes(main))pk.shown=false}
    trunk.last=pk;return out}
  const o=await trunk([],0,null);await run(s,fn,trunk.last,true);return o}
// ---------- walk ----------
const PORT={pp:'2 The Perpetua',om:'3 Ombra',tn:'4 Tern',br:'5 Brendan’s Rest',ac:'6 Secunda',ch:'7 Chicago'};
const port=()=>{const f=$.S.flags;return f.has('ch')?'7 Chicago':f.has('ac')?'6 Secunda':f.has('br')&&!f.has('br-done')?'5 Brendan’s Rest':f.has('br-done')?'5 Brendan’s Rest':({pp:'2 The Perpetua',om:'3 Ombra',tn:'4 Tern'})[$.S.port]||(f.has('act2')?'2 Between worlds':'1 Kestrel and Inari')};
const book={},seenLines=new Set(),order=[];
for(const p of (process.env.SEEN||'').split(',').filter(Boolean)){const go=l=>{for(const v of l){if(v.k==='line')seenLines.add(v.w+v.t);else if(v.k==='choice')for(const o of v.os){go(o.l);go(o.bad||[])}}};const b=JSON.parse((await import('fs')).readFileSync(p)).book;for(const w in b)for(const j in b[w])for(const s of b[w][j])go(s.l)}
const flat=l=>l.flatMap(v=>v.k==='choice'?v.os.flatMap(o=>[...flat(o.l),...flat(o.bad||[])]):[v]);
const prune=(l,own)=>l.flatMap(v=>{if(v.k==='line')return seenLines.has(v.w+v.t)?[]:[v];if(v.k!=='choice')return[v];const os=v.os.map(o=>({...o,l:prune(o.l),bad:o.bad&&prune(o.bad)})).filter(o=>o.l.length||o.bad?.length);return os.length?[{...v,os}]:[]});
const add=(where,kind,title,label,l)=>{const f=flat(l).filter(v=>v.k==='line');const fresh=f.filter(v=>!seenLines.has(v.w+v.t));if(!fresh.length)return false;if(kind!=='main'||process.env.VARY||fresh.length<f.length*.25)l=prune(l,new Set());for(const v of f)seenLines.add(v.w+v.t);((book[where]??={})[kind]??=[]).push({title,label,place:$.S.place,l});return true};
$.begin({name:'Ada',look:'pilot-f',origin:process.env.OR||'station',background:process.env.BG||'medic',cls:process.env.CLS||'marshal',path:null});
const vis={},give=k=>vis[k]=(vis[k]||0)+1;
async function play(kind,s,qid){const w=port(),before=new Set(Object.keys($.S.quests||{})),pl=PLACES[$.S.place]?.name||$.S.place;const l=await explore(snap(),s.run?()=>s.run($):s);const q2=Object.keys($.S.quests||{}).find(k=>!before.has(k));const id=qid||(kind!=='main'&&q2);const ti=id?$.S.quests[id]?.t:null;return add(w,kind==='main'?'main':ti?'side':'people',ti||pl,(s.label||'The start')+(ti?' · '+pl:''),l)}
await play('main',Object.assign(()=>start($),{label:'The opening'}));
let k=0,stuck=0;const r=E.rng(seed);
while(!$.has('chi-done')&&k++<9000){if(k%200===0)console.error(k,$.S.place,port(),runs,seenLines.size);
  if($.has('act1-done')&&!$.has('act2')){await play('main',Object.assign(()=>act2($),{label:'Act Two begins'}));continue}
  const l=spots[$.S.place]($),P=$.S.place;let did=false;
  // people and side missions here first
  for(const q of l){if(q.exit||/^(cup|wire|box|bag|seat|bench|bed|locker|shop)/.test(q.id))continue;const key=P+'/'+q.id;if((vis[key]||0)>=6||vis['x'+key]===$.S.flags.size)continue;if(G.main($).some(m=>m[1]===q.id&&m[0]===P)||G.markers($).some(m=>m.kind==='main'&&m.id===q.id))continue;give(key);const act=Object.entries($.S.quests||{}).find(([id,x])=>!x.d&&G.quest($,id)?.[1]===q.id&&G.quest($,id)?.[0]===P);const got=await play('people',q,act?.[0]);if(!got)vis['x'+key]=$.S.flags.size;did=true;break}
  if(did)continue;
  const side=Object.entries($.S.quests||{}).filter(([id,x])=>!x.d&&(vis['s'+id]||0)<14);let go=null;
  for(const[id]of side){$.S.track=id;const m=G.markers($).find(m=>m.kind==='side'&&l.some(q=>q.id===m.id));if(m){give('s'+id);go=[l.find(q=>q.id===m.id),id];break}}
  if(go){await play('people',go[0],go[1]);continue}
  const ex=l.filter(q=>q.exit&&(vis['e'+P+q.id]||0)<2);if(ex.length&&r()<.85&&!$.S.flags.has('x')){const q=ex[Math.floor(r()*ex.length)];give('e'+P+q.id);await play('people',q);if($.S.place!==P)continue}
  const gm=G.markers($).filter(m=>m.kind==='main'&&l.some(q=>q.id===m.id));const m=gm[0],before=$.S.flags.size+P;const s=m?l.find(q=>q.id===m.id):l[Math.floor(r()*l.length)];await play('main',s);if($.S.flags.size+$.S.place===before){if(++stuck>3){const o=l[Math.floor(r()*l.length)];try{await run(snap(),()=>o.run($),[],true)}catch{}stuck=0}}else stuck=0}
writeFileSync(dir+'/book.json',JSON.stringify({book,who:PEOPLE,places:Object.fromEntries(Object.entries(PLACES).map(([k,v])=>[k,v.name]))}));
console.error('done',k,runs,seenLines.size,[...seenLines].join(' ').split(/\s+/).length,$.has('chi-done'));
