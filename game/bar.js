// The fight bar: a picture for everything you can do, in two rows, with a tab for each kind.
// Green dot: it takes your action. Orange triangle: it takes your bonus. Hold one down to keep it on the first page.
import {ICON} from './icons.js';import {set as SET} from './settings.js';
const TINT={kinetic:'#e6ecec',thermal:'#ff9d57',shock:'#86dcff',force:'#cda6ff'},HEAL=/^(kit|touch|second|surge|rally|p:(patch|recharge|swarm|steady|ward|reboot|bubble|shelter|drink)|s:(second|bolster))$/;
const svg=k=>`<svg viewBox="0 0 512 512" aria-hidden="true">${ICON[k]||ICON.mark}</svg>`;
// A weapon with no picture of its own borrows one from whatever it's most like
function gun(g){const b='w:'+String(g.id).split(/[.~]/)[0];if(ICON[b])return b;if(g.melee)return g.type==='force'?'w:fork':g.type==='shock'?'w:arcmaul':g.twoHanded?'w-club':'w-blade';return g.type==='thermal'?'w-heat':g.type==='shock'?'w-shock':g.type==='force'?'w-force':g.twoHanded?'w-long':'w-gun'}
const look=(b,me)=>{if(b.id.startsWith('w:')){const g=me.weapons.find(w=>'w:'+w.id===b.id)||{};return[gun(g),TINT[g.type]||'#e6ecec']}return[ICON[b.id]?b.id:'mark',HEAL.test(b.id)?'#86ecab':b.id.startsWith('p:')?'#a9d8ff':b.cls.includes('stunt')?'#ffd27a':/^(lever|work|ask)$/.test(b.id)?'#86ecab':'#d5e6e6']};
// The little number in the corner: how hard, how many, or what it costs
const note=(b,me,s)=>{const t=b.sub||'';if(b.id.startsWith('w:'))return(t.match(/^[\d–-]+/)||[''])[0]+(t.match(/×\d+/)?' '+t.match(/×\d+/)[0]:'');if(b.id.startsWith('p:'))return(t.match(/^(\d+) Charge/)||[])[1]?t.match(/^(\d+)/)[1]+'◆':'';if(b.id==='kit')return'×'+(me.kits||0);if(b.id==='bag')return(t.match(/\d+/)||[''])[0]&&'×'+t.match(/\d+/)[0];if(b.id==='dash'||b.id==='rush')return(t.match(/\+\d+/)||[''])[0];return''};
export const TABS=['All','Powers','Skills','Moves'];
// box: where it goes. B: every button. kind: which tab one belongs to. Returns nothing; it only draws
export function draw(box,{B,me,on,pins,kind,tab,go,setTab,hold}){
  const wide=innerWidth>=900,room=wide?99:10,main=B.filter(b=>b.id!=='end'),first=b=>/^w:/.test(b.id)?0:/^(lever|work|ask|undo)$/.test(b.id)?1:pins.includes(b.id)?2:/^(kit|bag)$/.test(b.id)?3:kind(b.id)==='Skills'?4:kind(b.id)==='Powers'?5:6;
  const all=main.map((b,i)=>[first(b),i,b]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(q=>q[2]),many=all.length>room,tabs=many?TABS.filter(t=>t==='All'||all.some(b=>kind(b.id)===t)):[],now=tabs.includes(tab)?tab:'All',shown=now==='All'?all.slice(0,room):all.filter(b=>kind(b.id)===now);
  const was=box.querySelector('.slots')?.scrollLeft||0,same=box.dataset.tab===now+me.id;box.dataset.tab=now+me.id;box.innerHTML='';box.className='bar';
  if(tabs.length){const r=document.createElement('div');r.className='tabs';for(const t of tabs){const e=document.createElement('button'),n=t==='All'?0:all.filter(b=>kind(b.id)===t&&b.on).length;e.textContent=t==='All'?'Main':t;if(t!=='All'){const i=document.createElement('i');i.textContent=n;e.append(i)}e.className=t===now?'open':'';e.dataset.id='g:'+t;e.setAttribute('aria-pressed',t===now);e.onclick=()=>setTab(t);r.append(e)}box.append(r)}
  const w=document.createElement('div');w.className='deck';const g=document.createElement('div');g.className='slots';
  for(const b of shown){const e=document.createElement('button'),[k,c]=look(b,me),n=note(b,me),fast=/\bbonus\b/.test(b.cls),free=/^(undo)$/.test(b.id);e.className='slot '+b.cls+(on(b.id)?' on':'')+(pins.includes(b.id)?' pinned':'');e.style.setProperty('--c',c);e.innerHTML=svg(k)+(n?`<em>${n}</em>`:'')+(free?'':`<i class="${fast?'tri':'dot'}"></i>`);e.disabled=!b.on;e.dataset.id=b.id;e.setAttribute('aria-label',b.label+(b.sub?', '+b.sub:''));e.title=b.label+(b.sub?'\n'+b.sub:'');
    e.onclick=()=>{if(e.held){e.held=false;return}go(b)};if(kind(b.id)&&many)hold(e,b);const nth=g.children.length;if(nth<10){const u=document.createElement('u');u.textContent=nth===9?'0':nth+1;e.dataset.key=u.textContent;e.append(u)}g.append(e)}
  w.append(g);const end=B.find(b=>b.id==='end');if(end){const e=document.createElement('button');e.className='end';e.dataset.id='end';e.innerHTML=svg('end')+'<span>End turn</span>';e.onclick=()=>go(end);w.append(e)}box.append(w);if(same)g.scrollLeft=was;
  if(now!=='All'&&!SET.pinned){const p=document.createElement('p');p.className='pinhint';p.textContent='Hold one down to keep it on the first page. Up to three.';box.append(p)}
  // What's under your finger, in words
  const cur=B.find(b=>on(b.id));return cur?cur.label+(cur.sub?` <span>${cur.sub}</span>`:''):''}
