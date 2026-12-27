// The panels where the player decides who they are: creation, leveling up, and the end of an act.
import {asks,gift,known} from '../rules/moves.js';import * as V from './view.js';
import {ABILITIES,LOOKS,BODY,ORIGINS,BACKGROUNDS,CLASS,TALENT,build,news} from '../rules/hero.js';
import {FACTIONS} from '../rules/story.js';
import {SKILL_NAME} from '../rules/talk.js';
import {play} from './sound.js';
const $=id=>document.getElementById(id),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
function open(title,text){const s=$('sheet');s.hidden=false;s.innerHTML='';s.scrollTop=0;s.append(el('h2','',title));if(text)s.append(el('p','',text));return s}
const close=()=>{$('sheet').hidden=true};
// A list where one thing is chosen. on(id) runs with each change.
function choices(parent,list,now,on){const g=el('div','opts');for(const[id,name,text]of list){const b=el('button','',name);if(text)b.append(el('small','',text));b.dataset.id=id;b.setAttribute('aria-pressed',id===now);b.onclick=()=>{play('select');for(const x of g.children)x.setAttribute('aria-pressed',x===b);on(id)};g.append(b)}parent.append(g);return g}
function foot(parent,label,back){const f=el('div','foot');if(back){const b=el('button','back','Back');f.append(b);b.onclick=()=>{play('click');back()}}const n=el('button','next',label);f.append(n);parent.append(f);return n}

const DIFF=[[0,'Story','Fewer, weaker enemies. For people here for the conversations.'],[1,'Normal','Cover and targets matter. You’ll lose now and then.'],[2,'Hard','More of them, and tougher. Use everything you have.']];
export async function create(){const me={name:'',look:'pilot-f',origin:'station',background:'soldier',cls:'vanguard',path:null,boosts:[],talents:[],diff:1};let fig=null,u=null,turnNo=0;
  const spot={x:8,y:8};await V.setPlace('ship');
  const show=async()=>{const n={id:'you',look:me.look,cls:me.cls,name:'',side:'npc',...spot,turn:-1.45,calm:true,hp:1,hpMax:1,sp:0,spMax:0};const my=++turnNo;await V.prep([n]);if(my!==turnNo)return;if(u)V.drop(u);u=n;fig=new V.Figure(u);fig.tag.hidden=true;const t=innerWidth<innerHeight;V.shot(V.pos(spot.x,spot.y),-1.45,t?5.6:4.6,.1,t?-.3:1)};V.slide(true);
  await show();
  const steps=[
    s=>{open('Who are you?','You captain the Spare Berth, the oldest courier in the Hyades.');const sh=$('sheet'),l=el('label','','Name'),i=el('input');i.maxLength=16;i.value=me.name;i.placeholder='Captain';i.autocomplete='off';i.oninput=()=>me.name=i.value.trim();l.append(i);sh.append(l);const[w,b]=me.look.split('-');sh.append(el('h3','','You are a'));choices(sh,Object.entries(BODY),b,k=>{me.look=me.look.split('-')[0]+'-'+k;show()}).classList.add('pair');sh.append(el('h3','','What you wear'));choices(sh,Object.entries(LOOKS),w,k=>{me.look=k+'-'+me.look.split('-')[1];show()}).classList.add('trio')},
    s=>{open('Where are you from?');choices($('sheet'),Object.entries(ORIGINS).map(([k,v])=>[k,v.name,v.text]),me.origin,k=>me.origin=k)},
    s=>{open('What did you do before?');choices($('sheet'),Object.entries(BACKGROUNDS).map(([k,v])=>[k,v.name,`${v.text} Trained in ${v.skills.map(x=>SKILL_NAME[x]).join(' and ')}.`]),me.background,k=>me.background=k)},
    s=>{open('How do you fight?','You choose a path within your class at level 3.');choices($('sheet'),Object.entries(CLASS).map(([k,v])=>[k,v.name,v.text]),me.cls,k=>{me.cls=k})},
    s=>{open('How hard should fights be?','You can change this at any time in Options.');choices($('sheet'),DIFF,me.diff,k=>me.diff=k)}];
  for(let i=0;i<steps.length;){const d=await new Promise(r=>{steps[i]();const n=foot($('sheet'),i<4?'Next':'Begin',()=>r(-1));n.onclick=()=>{play('confirm');r(1)}});i+=d;if(i<0){V.slide(false);close();V.drop(u);return null}}
  V.slide(false);close();V.drop(u);me.name||='Captain';return me}

export async function levelUp(l,hero,S){const was=build(hero,l-1),c=CLASS[hero.cls],up=[`Hit points ${was.hpMax} to `];const talk=news(hero.cls,l);
  play('victory2');open(`Level ${l}`);const sh=$('sheet');let ready=()=>true,n;const open_=[],check=()=>{if(n)n.disabled=!(ready()&&open_.every(f=>f()))};
  const list=el('ul');sh.append(list);
  if(l===3){sh.append(el('h3','',`Choose your ${c.name.toLowerCase()} path`));let p=null;choices(sh,Object.entries(c.paths).map(([k,v])=>[k,v[0],v[1]]),null,k=>{p=k;hero.path=k;check()});ready=()=>!!p}
  if(l>=4&&(l-1)%3===0){const pick=[],sc=was,base={};sh.append(el('h3','','Raise two abilities by 1'));const g=el('div','opts two'),mod=Object.fromEntries(Object.keys(ABILITIES).map(k=>[k,0]));const scores=scoresOf(hero,l-1);
    for(const k in ABILITIES){const b=el('button','',ABILITIES[k]);const m=el('small','',`${scores[k]}${k===c.main?', your main ability':''}`);b.append(m);b.dataset.id=k;b.disabled=scores[k]>=20;b.setAttribute('aria-pressed',false);b.onclick=()=>{play('select');const i=pick.indexOf(k);if(i>=0)pick.splice(i,1);else{pick.push(k);if(pick.length>2)pick.shift()}for(const x of g.children){const on=pick.includes(x.dataset.id);x.setAttribute('aria-pressed',on);x.lastChild.textContent=`${scores[x.dataset.id]}${on?' to '+(scores[x.dataset.id]+1):x.dataset.id===c.main?', your main ability':''}`}(hero.boosts??=[])[(l-1)/3-1]=[...pick];check()};g.append(b)}sh.append(g);ready=()=>pick.length===2}
  // Everything else a level asks you, one after another. Nothing moves on until every question’s been answered.
  for(const q of asks(hero,l,was.chargeMax)){let got=null;sh.append(el('h3','',q.ask));choices(sh,q.from,null,k=>{got=k;if(q.what==='last')hero.last=k;else{const have=known({...hero,id:'you'},l-1)[q.what];hero[q.what]=[...Array(q.slot)].map((_,i)=>(hero[q.what]||[])[i]||have[i]);hero[q.what][q.slot]=k}check()});open_.push(()=>!!got)}
  const g=gift(hero,l);if(g){const c0=el('p','grown');c0.append(el('b','',`${c.paths[hero.path][0]}: ${g[0]}. `),g[1]);sh.append(c0)}
  if(l>=6&&l%3===0){sh.append(el('h3','','Choose a talent'));let p=null;const slot=l/3-2;choices(sh,Object.entries(TALENT).filter(([k])=>!(hero.talents||[]).slice(0,slot).includes(k)&&(k!=='reserves'||was.chargeMax)).map(([k,v])=>[k,v[0],v[1]]),null,k=>{p=k;(hero.talents??=[])[slot]=k;check()});ready=()=>!!p}
  const now=build(hero,l);list.append(el('li','',`Hit points ${was.hpMax} to ${now.hpMax}`));if(now.chargeMax>was.chargeMax)list.append(el('li','',`Charge ${was.chargeMax} to ${now.chargeMax}`));if(now.spMax>was.spMax)list.append(el('li','',`Shield ${was.spMax} to ${now.spMax}`));for(const t of talk)list.append(el('li','',t));if(l>=6&&l%3===0&&S.S.crew.length)list.append(el('li','','Everyone in your crew learned a talent too. You can pick a different one in the menu, under Character'));
  n=foot(sh,'Continue');check();await new Promise(r=>n.onclick=()=>{play('confirm');r()});close()}
const scoresOf=(h,l)=>{const u=build(h,l),c=CLASS[h.cls],o={};for(const k in ABILITIES)o[k]=u.scores[k];return o};
export async function summaryCard(list,S,card){play('victory');const sh=card?open(card.title,card.text):open('End of Act 1','Nobody is coming from Earth. The Hyades is on its own.'),u=el('ul');for(const t of list)u.append(el('li','',t));sh.append(u);const f=Object.entries(S.S.standing).filter(x=>x[1]);if(f.length)sh.append(el('p','',`Standing: ${f.map(([k,v])=>`${FACTIONS[k]} ${v>0?'+':'−'}${Math.abs(v)}`).join(', ')}`));if(card?.note)sh.append(el('p','',card.note));if(!card)sh.append(el('p','','Act 2 begins at Halfway Station. Your game is saved here, so you can stop for the night.'));let go=false;const n=foot(sh,card?'Main menu':'Begin Act 2');await new Promise(r=>{n.onclick=()=>{play('confirm');go=true;r()};if(!card){const m=el('button','back','Main menu');n.before(m);m.onclick=()=>{play('click');r()}}});close();return go}
