// The party down the left side. Tap somebody to take control of them.
import * as V from './view.js';
const $=id=>document.getElementById(id);let rows=new Map();
export function draw(units,{now,ready=null,on}){const box=$('crew');box.hidden=!units.length;const ids=units.map(u=>u.id+(u.look||'')).join();if(box.dataset.ids!==ids){box.dataset.ids=ids;box.innerHTML='';rows.clear();units.forEach((u,i)=>{const b=document.createElement('button');b.innerHTML='<span class="pic"></span><span class="nm"></span><i class="sp"><b></b></i><i class="hp"><b></b></i><i class="ch"><b></b></i>';b.querySelector('.nm').textContent=u.name;try{b.querySelector('.pic').style.backgroundImage=`url(${V.face(u)})`}catch{}box.append(b);rows.set(u.id,b)})}
  for(const u of units){const b=rows.get(u.id);if(!b)continue;b.onclick=()=>on(u);b.setAttribute('aria-label',`${u.name}, ${u.hp} of ${u.hpMax} hit points`);b.className=(u===now?'now ':'')+(u.down||u.dead?'out ':'')+(ready?.includes(u)&&u!==now?'ready ':'');const set=(k,v,m)=>{const e=b.querySelector('.'+k);e.hidden=!m;if(m)e.firstChild.style.width=Math.max(0,Math.min(100,100*v/m))+'%'};set('hp',u.hp,u.hpMax);set('sp',u.sp,u.spMax);set('ch',u.charge,u.chargeMax)}}
export const hide=()=>{$('crew').hidden=true};
export const reset=()=>{$('crew').dataset.ids='';rows.clear()};
