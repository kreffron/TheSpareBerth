// Tripwires and alarm boxes: what people leave about when they’d rather not have visitors.
// S.wires[id]: undefined nobody’s noticed, 'seen', 'gone', or 'ours', which means that it’s been turned round.
import {PLACES} from './places.js';import * as E from './engine.js';import {tell} from './kit.js';
const TENSE=/^(works|intake|guard|mine|deep|flats|cutter|drive|helm|hollow|redoubt|seabed|hulk|spine|tunnel|lungs|six|baggage)$/;
const h=(x,y,p)=>{let n=x*73+y*151;for(const c of p)n=(n*31+c.charCodeAt(0))%9973;return n};
const memo={};
export function wires(place){if(memo[place])return memo[place];const P=PLACES[place];if(!TENSE.test(place)||!P)return memo[place]=[];const m=P.map,at=(x,y)=>m[y]?.[x]||'#',o=[];
  for(let y=1;y<m.length-1;y++)for(let x=2;x<m[0].length-2;x++){if(at(x,y)!=='.'||!E.floor(m).has(x+','+y))continue;const shut=(a,b)=>!E.open(at(a,b)),ns=shut(x,y-1)&&shut(x,y+1)&&!shut(x-1,y)&&!shut(x+1,y),ew=shut(x-1,y)&&shut(x+1,y)&&!shut(x,y-1)&&!shut(x,y+1);if(ns||ew)o.push({id:`wire-${place}-${x}-${y}`,x,y,across:ew,dc:h(x,y,place)%7})}
  const out=[];for(const w of o.sort((a,b)=>h(a.x,a.y,place)-h(b.x,b.y,place)))if(out.length<2&&!out.some(q=>E.dist(q,w)<6))out.push(w);return memo[place]=out}
const boxes={};export function alarm(place){if(place in boxes)return boxes[place];const P=PLACES[place];if(!TENSE.test(place)||!P)return boxes[place]=null;const m=P.map,at=(x,y)=>m[y]?.[x]||'#',o=[];for(let y=1;y<m.length;y++)for(let x=1;x<m[0].length-1;x++)if(at(x,y)==='.'&&E.floor(m).has(x+','+y)&&at(x,y-1)==='#'&&!(P.props||[]).some(q=>Math.abs(q.x-x)+Math.abs(q.y-y)<2))o.push({x,y});o.sort((a,b)=>h(a.x,a.y,place+'!')-h(b.x,b.y,place+'!'));return boxes[place]=o[0]?{id:'alarm-'+place,...o[0]}:null}
export const state=(S,w)=>S.wires?.[w.id];
const mark=(S,w,v)=>{(S.wires||={})[w.id]=v};
const ready=S=>S.flags.has('dockdone')||S.level>1;
// Does anybody notice? The best pair of eyes there, against how well it’s been hidden.
export const notices=(S,party,w)=>10+Math.max(...party.map(u=>u.skill.perception))>=8+w.dc+Math.floor(S.level*.4);
// Walking about: call it whenever the front of the line is on a new tile. Returns what happened: {seen:w} or {boom:w, hurt:[[unit,n]…]}
export function tread($,x,y,skip=()=>false){const S=$.S;if(!ready(S))return null;for(const w of wires(S.place)){const st=state(S,w);if(st&&st!=='seen'||skip(w))continue;const d=E.dist(w,{x,y});if(!st&&d<=3&&d>0&&notices(S,$.party,w)){mark(S,w,'seen');return{seen:w}}if(d===0&&st!=='seen')return bang($,w)}return null}
export function bang($,w){const S=$.S;mark(S,w,'gone');const n=E.rollDice($.r,1+Math.ceil(S.level/4)+'d6'),hurt=[];for(const u of $.party){const got=Math.min(u.hp-1,E.d20($.r)+u.saves.dex>=12+Math.floor(S.level/3)?n>>1:n);if(got>0){u.hp-=got;hurt.push([u,got])}}(S.loud||={})[S.place]=1;return{boom:w,hurt}}
export function spots($,place,p){const S=$.S;if(!ready(S))return;for(const w of wires(place))if(state(S,w)==='seen')p(w.id,w.x,w.y,'Tripwire',$=>wire($,w));const a=alarm(place);if(a&&!S.quiet?.[place]&&!S.loud?.[place])p(a.id,a.x,a.y,'Alarm box',$=>box($,a))}
async function wire($,w){const S=$.S,dc=11+Math.floor(S.level*.45)+(w.dc>>1);await tell($,$.next('wire-t',['It’s at the height of your shin. It’s been put there by somebody who’s done it before.','A thread, right across, with a gray box on the end of it. It’s ticking, very quietly, like something asleep.','There’s a wire. There’s a man’s sock, hung on it to dry. You don’t suppose that he meant to.']));
  const a=await $.ask('What do you do with it?',[{id:'cut',text:'Take it to bits, and keep the bits.',skill:'engineering',dc},{id:'cut',text:'Slip the pin out with two fingers.',skill:'sleight',dc:dc+1},{id:'ours',text:'Turn it round, so that it’s waiting for them.',skill:'systems',dc:dc+2},{id:'bang',text:'Stand well back, and throw something at it.'},{id:'leave',text:'Step over it.'}]);
  if(a.id==='leave')return;if(a.id==='bang'){mark(S,w,'gone');(S.loud||={})[S.place]=1;await $.ui.wire?.(w,'boom');return tell($,'It’s *very* loud. Somewhere, a long way off, a dog starts up. You didn’t know that they had a dog.')}
  if(!a.ok){const b=bang($,w);await $.ui.wire?.(w,'boom',b.hurt);return tell($,'It stops ticking. That’s the only warning that you get.')}
  if(a.id==='ours'){mark(S,w,'ours');await $.ui.wire?.(w,'ours');return tell($,'It’s only a matter of which way it’s facing. If anybody comes through here in a hurry, it’ll be them.')}
  mark(S,w,'gone');await $.ui.wire?.(w,'gone');$.charge(['frag','spike','fire'][w.dc%3]);S.scrap=(S.scrap||0)+4;$.ui.note?.('Scrap +4')}
async function box($,a){const S=$.S,dc=12+Math.floor(S.level*.45);await tell($,'A red box on the wall, with a glass front, and a small green light that says everything’s all right. Whoever’s got the other end of it would be here in a minute.');
  const r=await $.ask('It’s only a box.',[{id:'cut',text:'Make it go on thinking that everything’s all right.',skill:'systems',dc,hack:S.level>11?3:S.level>5?2:1},{id:'cut',text:'Take out the fuse.',skill:'sleight',dc:dc+1},{id:'leave',text:'Leave it alone.'}]);if(r.id==='leave')return;
  if(r.ok){(S.quiet||={})[S.place]=1;S.scrap=(S.scrap||0)+3;$.ui.note?.('Nobody’s coming. Scrap +3')}else{(S.loud||={})[S.place]=1;$.ui.sound?.('siren');await tell($,'The light goes red. Nothing else happens. Then a door bangs, somewhere, and then another one.')}}
// For a fight in this place: what’s still lying about. Ours are for them. The rest are for anybody.
export function laid(S,level){return wires(S.place).filter(w=>/seen|ours/.test(state(S,w)||'')).map(w=>({x:w.x,y:w.y,id:w.id,across:w.across,side:state(S,w)==='ours'?'hero':'wire',dc:12+Math.floor(level/3),by:{mineDice:2+Math.ceil(level/4),stats:{dmg:0},level,side:'wire'}}))}
export const spent=(S,mines)=>{for(const w of wires(S.place))if(/seen|ours/.test(state(S,w)||'')&&!mines.some(m=>m.id===w.id))mark(S,w,'gone')};
