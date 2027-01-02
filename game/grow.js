// The two things a level asks that need more than a list: a step on a tree, and where the skill points go.
// Both draw themselves into the level-up sheet, and into the Character page when you retrain.
import {TREES,MASTERY,RANK_CAP,view,fair} from '../rules/trees.js';import {step,USE,CLASS} from '../rules/hero.js';import {known,taught,ranksDue,ALL} from '../rules/moves.js';
import {SKILLS} from '../rules/data.js';import {SKILL_NAME} from '../rules/talk.js';import {ICON} from './icons.js';import {play} from './sound.js';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
// The symbol for a tree or a step
export const sym=id=>{const i=el('i','sym');i.innerHTML=`<svg viewBox="0 0 512 512" aria-hidden="true">${ICON['t:'+id]||ICON.mark}</svg>`;return i};
const STATE={have:'Learned',free:'From your path',open:'Open',shut:'Not yet'};
// Three columns of five. have: steps already paid for. got: the ones being chosen now. need: how many may be.
// on(list) is told every time the choice changes, with everything taken so far
export function trees(parent,cls,{have=[],free=[],need=0,got=[],on}={}){const box=el('div','trees');parent.append(box);got=[...got];
  const draw=()=>{box.replaceChildren();for(const t of view(cls,[...have,...got],free)){const col=el('div','tree'),hd=el('div','tree-head');hd.append(sym(t.id),el('b','',t.name),el('small','',t.text));col.append(hd);let n=0;
    for(const st of t.steps){const[name,text]=step(st.id),mine=got.includes(st.id),can=mine||st.state==='open'&&got.length<need,b=el('button','step '+(mine?'new':st.state)+(MASTERY[st.id]?' master':''));b.dataset.id=st.id;b.dataset.state=mine?'new':st.state;
      const top=el('span','step-top');top.append(sym(st.id),el('b','',name),el('em','',mine?'Chosen':STATE[st.state]));b.append(top,el('small','',text));b.disabled=!can;b.setAttribute('aria-pressed',mine||st.state==='have'||st.state==='free');b.setAttribute('aria-label',`${name}. ${mine?'Chosen':STATE[st.state]}. ${text}`);
      if(can)b.onclick=()=>{play('select');if(mine)got=fair(cls,[...have,...got.filter(x=>x!==st.id)],99,free).slice(have.length);else got.push(st.id);on?.([...have,...got]);draw()};if(n++)col.append(el('span','rung'));col.append(b)}box.append(col)}};
  draw();return{left:()=>need-got.length,got:()=>[...got]}}
// A level’s step. q is the question from rules/moves.js asks(). Returns a function that says whether it’s answered
export function treePick(parent,q,hero,l,who,changed){const have=[...q.have],got=who?known(hero,l).tree.filter(k=>!have.includes(k)).slice(0,q.need):[];if(got.length)hero.tree=[...have,...got];
  const T=trees(parent,hero.cls,{have,free:q.free,need:q.need,got,on:list=>{hero.tree=list;changed()}});return()=>T.left()<=0}
// Skill points: sixteen rows, a minus and a plus. base: what was there before this level, which can’t be taken back here
export function ranks(parent,u,{base={},points=0,now=null,on}={}){const box=el('div','ranks'),tell=el('p','done');parent.append(tell,box);const put={...(now||base)};const spent=()=>ALL.reduce((t,k)=>t+(put[k]||0)-(base[k]||0),0);
  const rows={};for(const k of[...ALL].sort((a,b)=>SKILL_NAME[a].localeCompare(SKILL_NAME[b]))){const r=el('div','rank'),less=el('button','small','−'),more=el('button','small','+'),n=el('b','n'),name=el('span','name');name.append(el('b','',SKILL_NAME[k]),el('small','',`${USE[k][0]}. ${USE[k][1]}`));r.dataset.id=k;less.dataset.id='less-'+k;more.dataset.id='more-'+k;less.setAttribute('aria-label',`One less in ${SKILL_NAME[k]}`);more.setAttribute('aria-label',`One more in ${SKILL_NAME[k]}`);
    less.onclick=()=>{if((put[k]||0)<=(base[k]||0))return play('deny');play('select');put[k]--;show()};more.onclick=()=>{if(spent()>=points||(put[k]||0)>=RANK_CAP)return play('deny');play('select');put[k]=(put[k]||0)+1;show()};r.append(name,less,n,more);box.append(r);rows[k]={r,less,more,n}}
  const show=()=>{const left=points-spent();tell.textContent=left?`${left} to spend. No more than ${RANK_CAP} in any one skill.`:'All spent.';for(const k in rows){const v=put[k]||0,q=rows[k],total=(u.skill?.[k]??0)-(u.know?.ranks?.[k]||0)+v;q.n.textContent=(total>=0?'+':'')+total;q.r.classList.toggle('on',v>(base[k]||0));q.r.classList.toggle('some',v>0);q.less.disabled=v<=(base[k]||0);q.more.disabled=!left||v>=RANK_CAP;q.r.title=v?`${v} of ${RANK_CAP} from skill points`:''}on?.(Object.fromEntries(Object.entries(put).filter(([,v])=>v>0)))};
  show();return{left:()=>points-spent()}}
export function rankPick(parent,q,hero,l,who,changed,sheet){const base=q.have,now=who?known(hero,l).ranks:null;const R=ranks(parent,sheet(),{base,points:q.points,now,on:v=>{hero.ranks=v;changed()}});return()=>R.left()<=0}
// For the Character page: what somebody has, as three small trees that can’t be pressed
export function treeShow(parent,cls,k){const free=k.grow.map(g=>g[2].move).filter(Boolean);trees(parent,cls,{have:k.tree,free,need:0})}
export {TREES,ranksDue,taught,CLASS};
