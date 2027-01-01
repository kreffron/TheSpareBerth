// Everything Act 1 asks of whoever is drawing it, found by playing Act 1 many times with different answers and writing down what was asked for.
// node tools/act1.mjs [games=24]  → /tmp/act1.json, and unreal/ACT1.md (the checklist for the Unreal build)
import fs from 'fs';const R=new URL('../rules/',import.meta.url).href,I=f=>import(R+f+'.js');
const E=await I('engine'),{Story}=await I('story'),{start,spots,PEOPLE}=await I('act1'),G=await I('guide'),{PLACES}=await I('places'),{WORDS}=await I('reels'),{ROLE}=await I('roles'),{ENEMIES,NEWER}=await I('data'),H=await I('hero');await I('worlds');
const N=+process.argv[2]||24,add=(o,k,v=1)=>{(o[k]||=new Set()).add(v)},inc=(o,k)=>{o[k]=(o[k]||0)+1};
const places={},speakers={},films=[],filmN={},fx={},fights={},calls={},games=[],asks={n:0,options:0},spotsSeen={},notes=new Set(),sounds=new Set(),moods=new Set(),chapters=[];let errors=[];
for(let g=0;g<N;g++){const r=E.rng(g*131+7),pick=a=>a[Math.floor(r()*a.length)];let $,n=0,lines=0;const seq=[];
  const base={line(w,t){lines++;if(w&&w!=='you')add(speakers,w,$.S.place);inc(calls,'line')},
    ask(p,os){asks.n++;asks.options+=os.length;inc(calls,'ask');if(/mark/.test(p)&&/You have/.test(p)||/Rounds /.test(p))return os.at(-1);const no=os.filter(o=>!/^(no|bye|done)$/.test(o.id));if(os.some(o=>o.id==='done')&&r()<.4)return os.at(-1);return pick(no.length?no:os)},
    fx(k,w){inc(calls,'fx');if(k==='reel'){if(w.k==='hold')return;if(!filmN[w.k])films.push(w.k);inc(filmN,w.k)}else add(fx,k,typeof w==='string'?w:'')},
    fight(party,list,place,goal){inc(calls,'fight');const key=$.S.place+': '+list.map(u=>u.name).join(', ');(fights[key]||={place:$.S.place,foes:list.map(u=>[u.name,u.kind||u.type||'']),goal:goal?.type||'all',n:0,party:new Set()}).n++;fights[key].party.add(party.length);return true},
    note(t){inc(calls,'note');notes.add(String(t).slice(0,60))},sound(k){inc(calls,'sound');sounds.add(String(k))},mood(k){inc(calls,'mood');moods.add(String(k))},travel(p){inc(calls,'travel');add(places,p,g)}};
  const ui={...base,rolled(){inc(calls,'rolled')},levelup(){inc(calls,'levelup')},refresh(){inc(calls,'refresh')},end(){inc(calls,'end')},xp(){inc(calls,'xp')},goal(){inc(calls,'goal')},party(){inc(calls,'party')},tip(){inc(calls,'tip')}};
  try{$=new Story(ui,g+3);$.begin({name:'Ada',look:g%2?'pilot-m':'pilot-f',origin:pick(Object.keys(H.ORIGINS)),background:pick(Object.keys(H.BACKGROUNDS)),cls:Object.keys(H.CLASS)[g%Object.keys(H.CLASS).length],path:null});await start($);
    const cnt={};while(!$.has('act1-done')&&n++<2500){const l=spots[$.S.place]($),m=G.markers($).filter(m=>l.some(q=>q.id===m.id)),main=m.filter(q=>q.kind==='main'),side=m.filter(q=>q.kind!=='main');
      let s=(side.length&&r()<.6?l.find(x=>x.id===pick(side).id):null)||(main.length&&r()<.75?l.find(x=>x.id===pick(main).id):null)||[...l].sort((a,b)=>((cnt[$.S.place+a.id]||0)+r()*2)-((cnt[$.S.place+b.id]||0)+r()*2))[0];
      cnt[$.S.place+s.id]=(cnt[$.S.place+s.id]||0)+1;add(places,$.S.place,g);add(spotsSeen,$.S.place,s.id+' | '+s.label);const goal=$.S.goal;await $.place(s.x,s.y).catch(()=>{});if($.party.some(u=>u.hp<u.hpMax/2))$.rest(true);await s.run($);if($.S.goal!==goal&&$.S.goal&&seq.at(-1)!==$.S.goal)seq.push($.S.goal)}
    games.push({g,done:$.has('act1-done'),steps:n,lines,level:$.S.level,crew:$.S.crew.join(','),goals:seq.length});if(seq.length>chapters.length)chapters.splice(0,chapters.length,...seq)}
  catch(e){errors.push(g+': '+String(e.stack||e).slice(0,300));games.push({g,done:false,steps:n,error:true})}}
const list=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,[...v]]));
const out={games,errors,places:Object.keys(places),speakers:list(speakers),films,filmN,fx:list(fx),fights:Object.values(fights).map(f=>({...f,party:[...f.party]})),calls,asks,spots:list(spotsSeen),sounds:[...sounds],moods:[...moods],chapters};
fs.writeFileSync('/tmp/act1.json',JSON.stringify(out));
// ---------- the checklist ----------
const LK=Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../unreal/SpareBerth/Content/Data/looks.json',import.meta.url))).map(l=>[l.Name,l])),MD=Object.fromEntries(JSON.parse(fs.readFileSync(new URL('../unreal/SpareBerth/Content/Data/models.json',import.meta.url))).map(m=>[m.Name,m])),conf=fs.readFileSync(new URL('../unreal/act1.confirmed.md',import.meta.url),'utf8').trim();
const ver=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url))).version,all=Object.keys(places).sort((a,b)=>Object.keys(places).indexOf(a)-Object.keys(places).indexOf(b));
const nm=k=>PEOPLE[k]?.[0]||'`'+k+'`',who=k=>`${nm(k)}${PEOPLE[k]?.[1]?` (\`${PEOPLE[k][1]}\`)`:''}`;
const byPlace={};for(const[k,ps]of Object.entries(list(speakers)))for(const p of ps)(byPlace[p]||=[]).push(k);
const noLook=[...new Set(Object.keys(speakers))].filter(k=>PEOPLE[k]&&!PEOPLE[k][1]),unknown=Object.keys(speakers).filter(k=>!PEOPLE[k]),kinds=new Set(Object.values(fights).flatMap(f=>f.foes.map(x=>x[1])).filter(Boolean));
const md=[`# Act 1: what the Unreal build needs`,``,`Made by \`node tools/act1.mjs\` from version ${ver}: Act 1 was played ${N} times with different answers, and this is everything the rules asked the screen for. Run it again after any change to Act 1, and read the numbers at the bottom.`,``,
 `The story, the words and the dice all come from \`core/\`. Nothing on this page has to be written in Unreal; it has to be *shown*. \`core/PROTOCOL.md\` says how each message arrives.`,``,conf,``,
 `## Places (${all.length})`,``,`| Place | Size | Name in the data | People who speak there |`,`| --- | --- | --- | --- |`,
 ...all.map(p=>`| ${PLACES[p]?.name||p} | ${PLACES[p]?.map?`${PLACES[p].map[0].length}×${PLACES[p].map.length}`:'?'} | \`${p}\` | ${(byPlace[p]||[]).map(nm).sort().join(', ')||'nobody'} |`),``,
 `The maps themselves are in \`Content/Data/places.json\`. One tile is 1.5 m.`,``,
 `## People who speak (${Object.keys(speakers).length})`,``,`Each needs a figure and a portrait. The name in brackets is the look in \`Content/Data/people.json\`; a voice on a radio has none.`,``,
 ...Object.keys(speakers).sort((a,b)=>who(a).localeCompare(who(b))).map(k=>`- ${who(k)}${ROLE[k]?': '+ROLE[k]:''}`),``,
 `## Models for those people`,``,(()=>{const used={};for(const k of Object.keys(speakers)){const l=PEOPLE[k]?.[1];if(l)(used[l]||=[]).push(nm(k))}const own=[],stand=[],none=[];for(const l of Object.keys(used).sort()){const L=LK[l],m=L&&MD[L.model];if(m)own.push(`| \`${l}\` | \`${L.model}\` | ${m.original||''} | ${[...new Set(used[l])].join(', ')} |`);else if(L?.stand_in)stand.push(`| \`${l}\` | \`${L.stand_in}\` | ${L.sewn.sex==='f'?'woman':'man'}, ${L.sewn.hair} hair ${L.sewn.hair_color}, skin ${L.sewn.skin}, ${L.sewn.wear.map(w=>w.piece+' '+w.color).join(', ')} | ${[...new Set(used[l])].join(', ')} |`);else none.push(l)}
  return[`${own.length} looks have a model of their own, ${stand.length} use a stand-in, and ${none.length} have nothing${none.length?': '+none.join(', '):''}.`,``,`| Look | Model | Made from | Who |`,`| --- | --- | --- | --- |`,...own,``,`| Look | Stand-in | Recipe | Who |`,`| --- | --- | --- | --- |`,...stand].join('\n')})(),``,
 `## Films, in the order they first play (${films.length})`,``,`Shot lists are in \`game/reel.js\`, and the words in \`rules/reels.js\`. See \`unreal/FILMS.md\`. One more, \`named\`, plays at the very start of Act 2.`,``,
 ...films.map((k,i)=>`${i+1}. \`${k}\`: ${(WORDS[k]||[]).length?(WORDS[k].length+' caption'+(WORDS[k].length>1?'s':'')):'no words'}${filmN[k]<N?` (seen in ${filmN[k]} of ${N} games: it depends on a choice)`:''}`),``,
 `## Other effects`,``,...Object.entries(list(fx)).sort().map(([k,v])=>`- \`${k}\`${v.filter(Boolean).length?': '+v.filter(Boolean).map(x=>'`'+x+'`').join(', '):''}`),``,
 `## Fights (${Object.keys(fights).length} different line-ups)`,``,`| Where | Who | How it's won | Seen |`,`| --- | --- | --- | --- |`,
 ...Object.values(fights).sort((a,b)=>all.indexOf(a.place)-all.indexOf(b.place)).map(f=>`| ${PLACES[f.place]?.name||f.place} | ${f.foes.map(x=>x[0]).join(', ')} | ${f.goal} | ${f.n} |`),``,
 `Kinds of enemy to model: ${[...kinds].sort().map(k=>'`'+k+'`').join(', ')}.`,``,
 `## Messages used`,``,`This run answers the hands-on games (locks, sneaking, hacking, flying) with dice, the way the Unreal host does, so they don't appear here.`,``,`| Message | Times asked, over ${N} games |`,`| --- | --- |`,...Object.entries(calls).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`| \`${k}\` | ${v} |`),``,
 `## The numbers`,``,`- Games played: ${N}. Finished Act 1: ${games.filter(x=>x.done).length}. Errors: ${errors.length}.`,`- Questions asked: ${asks.n}, with ${asks.options} answers offered.`,`- Levels at the end: ${[...new Set(games.map(x=>x.level))].sort().join(', ')}.`,
 `- People with no look set: ${noLook.length?noLook.map(nm).join(', '):'none'}.`,`- Speakers missing from the cast list: ${unknown.length?unknown.join(', '):'none'}.`,`- Films the rules ask for that have no entry in \`rules/reels.js\`: ${films.filter(k=>!WORDS[k]).join(', ')||'none'}.`,``];
fs.writeFileSync(new URL('../unreal/ACT1.md',import.meta.url),md.join('\n'));
console.log('games',N,'finished',games.filter(x=>x.done).length,'errors',errors.length,'places',all.length,'speakers',Object.keys(speakers).length,'films',films.length,'fights',Object.keys(fights).length);if(errors.length)console.log(errors.slice(0,3).join('\n'));
