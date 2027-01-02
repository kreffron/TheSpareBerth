// A world as a list of chapters. The world’s own files say what happens; this works out who stands where,
// what can be walked up to, what the journal says and where the marker points.
//   chapter  {f:'flag', at:[place,x,y,label], who:[[id,x,y,turn]], goal:'…', run($)}        run may return false: “not yet”.
//   gather   {f:'flag', goal, parts:[{f,at,who,run}], need:n, meet:[place,x,y,`on the way there`], run($)}                        any order, then run.
import {EXTRA} from './guide.js';import {stranger,together} from './leave.js';
export {known,famous,top} from './character.js';
const has=($,k)=>!k||[k].flat().every(x=>x[0]==='!'?!$.has(x.slice(1)):$.has(x));
// Jobs that won’t keep (deepen.js): what the journal adds while there’s still time
export const NOTE={};
export const ok=($,w)=>typeof w==='function'?!!w($):has($,w);
export class World{
  constructor(id,open){this.id=id;this.open=open;this.story=[];this.sides={};this.titles={};this.talks=[];this.folk=[];this.doors=[];this.things=[];this.names={}}
  cast(o){for(const k in o)o[k][0]=curl(o[k][0]);Object.assign(this.names,o);return this}
  chapter(...l){this.story.push(...l);return this}
  // A mission on the side: open when, then its steps in order. Each step’s text is what the journal says once it’s behind you.
  side(id,title,when,steps){this.titles[id]=curl(title);this.sides[id]={when,steps};EXTRA[id]=$=>{const s=this.step($,id);if(!s)return null;const p=this.live($,s)[0];return p?[p.at[0],p.id||p.f]:null};return this}
  // Somebody to talk to: who, where, which way they face, what their label says, when they’re there, and what they say
  talk(place,id,x,y,turn,label,when,run){this.talks.push({place,id,x,y,turn,label,when,run});return this}
  stand(place,id,x,y,turn,when){this.folk.push({place,id,x,y,turn,when});return this}
  thing(place,id,x,y,label,when,run){this.things.push({place,id,x,y,label,when,run});return this}
  // A way through. when: is it open; shut: what happens if you try it too soon (left out, it isn’t shown at all)
  door(a,b,x,y,label,to,when,shut){this.doors.push({a,b,x,y,label,to,when,shut});return this}
  // A fork: two leads, and you say which one comes first. ways: {name:[chapters]}, in the order that they’re written. Whatever’s left till
  // second has had time to go wrong. A game that was already past it never sees it.
  fork(after,c,ways){const i=this.story.findIndex(q=>q.f===after),all=Object.values(ways).flat();if(i<0)throw new Error('No chapter '+after);c.if=$=>!all.some(k=>$.has(k));this.story.splice(i+1,0,c);(this.forks||=[]).push({f:c.f,ways});return this}
  order($){let l=this.story;for(const k of this.forks||[]){const[a,b]=Object.entries(k.ways);if(!$.has(k.f+'-'+b[0]))continue;const g=q=>l.filter(c=>q[1].includes(c.f)),A=g(a),Z=g(b),i=l.findIndex(c=>A.includes(c)||Z.includes(c)),rest=l.filter(c=>!A.includes(c)&&!Z.includes(c));l=[...rest.slice(0,i),...Z,...A,...rest.slice(i)]}return l}
  now($){return this.open($)?this.order($).find(c=>!$.has(c.f)&&(!c.if||ok($,c.if))):null}
  step($,id){const S=this.sides[id];if(!S||!this.open($)||$.S.quests?.[id]?.d)return null;if(!$.S.quests?.[id]&&!ok($,S.when))return null;const s=this.left($,S);return s&&(!s.wait||ok($,s.wait))?s:null}
  // if: some people never see this step. wait: everybody does, but not yet.
  left($,S){return S.steps.find(s=>!$.has(s.f)&&(!s.if||ok($,s.if)))||null}
  live($,c){if(!c)return[];if(!c.parts)return[c];const l=c.parts.filter(p=>!$.has(p.f)&&(!p.if||ok($,p.if)));if(l.length||$.has(c.f))return l;
    // Every part done, but what comes after them was cut short (a game closed in the middle of a fight): the last one brings it on again
    const last=c.parts.filter(p=>p.at&&(!p.if||ok($,p.if))).at(-1);return last?[last]:[]}
  aim($){const c=this.now($);return this.live($,c).map(p=>[p.at[0],p.id||p.f])}
  begin($){const c=this.now($);if(c?.goal)$.goal(curl(c.goal))}
  async done($,c,p){if(!(c!==p&&$.has(p.f))&&await p.run?.($)===false)return;$.set(p.f);if(c!==p){const left=c.parts.filter(q=>!$.has(q.f)&&(!q.if||ok($,q.if))).length,did=c.parts.filter(q=>$.has(q.f)).length;if(left&&did<(c.need||99))return $.ui.refresh?.();if(c.meet&&$.S.place!==c.meet[0]){await tell($,c.meet[3]);await $.move(...c.meet.slice(0,3))}if(await c.run?.($)===false)return;$.set(c.f)}if(this.story.includes(c))this.begin($);await $.ui.refresh?.()}
  async sideDone($,id,c,p){const S=this.sides[id],T=this.titles[id];if(!(c!==p&&$.has(p.f))&&await p.run?.($)===false)return;$.set(p.f);
    if(c!==p){const left=c.parts.filter(q=>!$.has(q.f)&&(!q.if||ok($,q.if))).length,did=c.parts.filter(q=>$.has(q.f)).length;if(left&&did<(c.need||99)){if(!$.S.quests?.[id])$.quest(id,curl(T),curl((c.goal||c.text||'')+(NOTE[id]?.($)||'')));return $.ui.refresh?.()}if(await c.run?.($)===false)return;$.set(c.f)}
    const more=this.left($,S);const txt=(typeof c.text==='function'?c.text($):c.text)||c.goal||$.S.quests?.[id]?.s||'';$.quest(id,curl(T),curl(txt+(more?NOTE[id]?.($)||'':'')),!more);await $.ui.refresh?.()}
  active($){return Object.keys(this.sides).map(id=>[id,this.step($,id)]).filter(q=>q[1])}
  people($,place){if(!this.open($))return[];const o=[],add=(id,x,y,turn)=>{id=frankie($,id);if(!$.S.crew.includes(id)&&!o.some(q=>q.id===id))o.push({id,x,y,turn:turn||0})};
    const c=this.now($);for(const p of[...(c?.who?[c]:[]),...this.live($,c)])for(const[id,x,y,t,w,q]of p.who||[])if((w||p.at?.[0]||c.at?.[0])===place&&(!q||q($)))add(id,x,y,t);
    for(const[,s]of this.active($))for(const p of this.live($,s))for(const[id,x,y,t,w,q]of p.who||[])if((w||p.at[0])===place&&(!q||q($)))add(id,x,y,t);
    for(const t of[...this.talks,...this.folk])if(t.place===place&&ok($,t.when))add(t.id,t.x,t.y,t.turn);return o}
  spots($,place,p0){const p=(id,x,y,label,...r)=>p0(id,x,y,curl(typeof label==='function'?label($):label),...r);for(const d of this.doors)if(d.a===place){const open=ok($,d.when)&&this.open($);if(open)p('to'+d.b,d.x,d.y,d.label,$=>$.move(d.b,...d.to),true);else if(d.shut&&this.open($))p('to'+d.b,d.x,d.y,d.label,d.shut,true)}
    if(!this.open($))return;const c=this.now($);for(const q of this.live($,c))if(q.at[0]===place)p(q.id||q.f,q.at[1],q.at[2],q.at[3],$=>this.done($,c,q));
    for(const[id,s]of this.active($))for(const q of this.live($,s))if(q.at[0]===place)p(q.id||q.f,q.at[1],q.at[2],q.at[3],$=>this.sideDone($,id,s,q));
    const busy=new Set();for(const q of[...this.live($,c),...this.active($).flatMap(([,s])=>this.live($,s))])for(const w of q.who||[])busy.add(w[0]);
    for(const t of this.talks)if(t.place===place&&ok($,t.when)&&!busy.has(t.id))p(t.id,t.x,t.y,t.label,t.run);
    for(const t of this.things)if(t.place===place&&ok($,t.when))p(t.id,t.x,t.y,t.label,t.run)}
  // The first door on the shortest way there
  route($,to){const from=$.S.place;if(from===to)return null;const seen=new Set([from]);let q=[[from,null]];while(q.length){const n=[];for(const[at,first]of q)for(const d of this.doors)if(d.a===at&&!seen.has(d.b)&&ok($,d.when)){const f=first||'to'+d.b;if(d.b===to)return f;seen.add(d.b);n.push([d.b,f])}q=n}return null}
}
export const n=($,k,l)=>$.next(k,l);
// Frankie is a sister, a brother or a friend: whichever you said, that first day on Kestrel
export const kin=$=>$.has('fr-b')?'brother':$.has('fr-f')?'friend':'sister';
export const frankie=($,id)=>id==='frankie'&&$.has('fr-b')?'frankm':id;
// Conversation written the way it’s spoken. Each line is “name: words”, and a line without a name is what you see.
// “name!: words” is said even if that person stayed aboard: they’ve come down for it. “name?: words” is theirs if they’re here, and yours if they aren’t.
export function curl(t){return t.replace(/(^…?|[\s(—])"/g,'$1“').replace(/"/g,'”').replace(/(^|[\s“(—])'(?=[A-Z][a-z]|I |nobody)(?!Cause|Til|Eighteen)/g,'$1‘').replace(/'/g,'’').replace(/\.\.\./g,'…')}
export const script=t=>t.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^([a-z][a-z0-9]*|@)([!?]?): (.*)$/);return m?[m[1],curl(m[3]),m[2]]:['',curl(l)]});
// Companions only speak if they came. Aboard the ship, everybody’s in earshot.
const BAND=['juno','tomas','neve','caldis','ledger','cass','moru'];
// Anybody who hasn’t joined you is only ever met at home; on the liner, the first three are always all there
const here=($,w)=>{if(!BAND.includes(w))return true;if(stranger($.S,w))return false;const S=$.S;return S.crew.includes(w)||!(S.bench||[]).includes(w)||S.place==='ship'||together(S,w)||!!$.ui.here?.(w)};
const up=($,l)=>l[2]?!stranger($.S,l[0]):here($,l[0]);
// If the one who’d have asked stayed aboard, then you ask it yourself, so that nobody’s left answering a question that nobody put
const MINE=/would you like me|\bfor me\?|\bMay I (?!be)|^Lefty/i;
export const standIn=($,l,at)=>{const q=l[at],n=l[at+1];return BAND.includes(q[0])&&!up($,q)&&n&&n[0]&&n[0]!==q[0]&&n[0]!=='you'&&up($,n)&&/\?["”*…]*$/.test(q[1])&&!MINE.test(q[1])};
// “He takes off his glasses” is about whoever’s just spoken. If they aren’t here, then nor are the glasses
const HE=['tomas','caldis','cass'],SHE=['juno','neve','moru'];
export const leans=($,l,at)=>{const p=l[at-1];return !l[at][0]&&!!p&&BAND.includes(p[0])&&!up($,p)&&(HE.includes(p[0])&&/^(He|His)\b/.test(l[at][1])||SHE.includes(p[0])&&/^(She|Her)\b/.test(l[at][1]))};
export const tell=($,...t)=>$.say(t.filter(Boolean).flatMap(script).map(l=>l[2]!=='?'?l:here($,l[0])?[l[0],l[1],'']:['you',l[1],'']).map((l,i,a)=>standIn($,a,i)?['you',l[1],'']:leans($,a,i)?null:l).filter(l=>l&&up($,l)).map(l=>[l[0]&&l[2]?l[0]+'!':frankie($,l[0]),l[1]]));
// {id:[text, reply, {skill,dc,win,lose,if,as,set,like}]}. The reply is a script; win and lose are for when there’s a roll.
export async function choose($,prompt,o){const list=Object.entries(o).filter(([,v])=>v).map(([id,[text,reply,x={}]])=>({id,text:curl(text),...x,liked:x.like?.[0],say:undefined,set:undefined,like:undefined}));const a=await $.ask(curl(prompt),list),[,reply,x={}]=o[a.id];
  if(x.set)$.set(...[x.set].flat());if(x.like)$.like(...x.like);if(reply&&(!a.own||a.more))await tell($,reply);if(x.skill)await tell($,a.ok?x.win:x.lose);if(a.ok&&x.won)$.set(...[x.won].flat());if(x.skill&&!a.ok&&x.lost)$.set(x.lost);return a}
// The same person, a different thing each time
export const chat=(k,...l)=>$=>tell($,$.next(k,l));
export const crew=($,k)=>$.S.crew.includes(k);
export const aboard=($,k)=>crew($,k)||($.S.bench||[]).includes(k);
// Somebody speaks up only if they came
export const if_=($,k,t)=>crew($,k)?t:'';
