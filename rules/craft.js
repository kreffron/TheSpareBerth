// The workbench: taking things apart, and making other things out of the bits.
import {PRICE,GOODS,WEAPONS,ARMOR} from './data.js';import {STIM,stimName,bagNote,isStim} from './stims.js';import {QUALITY,itemName,worn} from './items.js';import {PART} from './loot.js';import {fitted} from './aboard.js';import {fair} from './bonds.js';
// What it takes, in scrap. The ones marked 1 want the machine shop.
export const RECIPE={medkit:[11],gel:[7],booster:[13],antidote:[12],steadyhand:[14],charge:[15],smoke:[15],whetoil:[8],arcrounds:[10],burnrounds:[10],frag:[9],cryo:[9],spike:[11],flash:[9],fire:[11],tracer:[14,1],slugs:[16,1],riftrounds:[24,1],pull:[14,1],breach:[18,1],spare:[24,1],dust:[9],stick:[12],jacks:[12],haze:[14,1],coldrounds:[11],flarerounds:[11],glassrounds:[15,1],acidoil:[16,1],anchor:[8],salts:[15],nerve:[14],mirrordust:[18,1]};
export const recipeName=id=>GOODS[id]?.[0]||stimName(id),recipeNote=id=>GOODS[id]?GOODS[id][1]+'.':bagNote(id);
// The best pair of hands aboard: every point of Engineering above 4 saves a little
export const hands=$=>[...$.party].sort((a,b)=>b.skill.engineering-a.skill.engineering)[0];
export const thrift=$=>Math.max(.6,1-Math.max(0,hands($).skill.engineering-4)*.03);
export const cost=($,id)=>Math.max(1,Math.round(RECIPE[id][0]*thrift($)));
export const canMake=($,id)=>($.S.scrap||0)>=cost($,id)&&(!RECIPE[id][1]||fitted($.S,'shop'));
export function make($,id){if(!canMake($,id))return false;$.S.scrap-=cost($,id);if(id==='medkit')$.find();else $.charge(id);return true}
// Taking apart: parts off machines, and any gear that nobody’s using
export const partScrap=i=>Math.max(2,Math.round(PART[i][2]/3));
export const parts=S=>(S.curios||[]).filter(q=>q[0]==='p');
export function strip($){const S=$.S,n=parts(S).reduce((t,q)=>t+partScrap(q[1]),0);if(!n)return 0;S.curios=S.curios.filter(q=>q[0]!=='p');S.scrap=(S.scrap||0)+n;return n}
// Sixteen recorded games of Act 2 (1.69) broke down for 30 to 115 scrap in all, against recipes at 7 to 24 and 16 or 34 to better a thing: now about half as much again
export const gearScrap=id=>Math.max(5,Math.round((PRICE[id]||150)/11));
export function salvage($,id){const S=$.S;if(!$.spares().includes(id))return 0;S.armory.splice(S.armory.indexOf(id),1);const n=gearScrap(id);S.scrap=(S.scrap||0)+n;return n}
// All of the junk at once
export function salvageAll($){let n=0;for(const id of $.junk())n+=salvage($,id);return n}
// Making an everyday weapon or suit into a better one. The last step wants the machine shop.
const base=id=>id.split('.')[0],grade=id=>+(id.split('.')[1]||'0').split('~')[0],tail=id=>id.includes('~')?'~'+id.split('~')[1]:'';
export const next=id=>{const w=WEAPONS[id]||ARMOR[id];return w?.common&&grade(id)<3?`${base(id)}.${grade(id)+1}${tail(id)}`:null};
export const workCost=($,id)=>{const g=grade(id);return{scrap:Math.max(1,Math.round([0,16,34][g]*thrift($))),marks:Math.round(fair($.S,[0,70,190][g])/5)*5,shop:g>1}};
export const canWorkOn=($,id)=>{if(!next(id))return false;const c=workCost($,id);return($.S.scrap||0)>=c.scrap&&($.S.money||0)>=c.marks&&(!c.shop||fitted($.S,'shop'))};
export function workOn($,id){const S=$.S;if(!canWorkOn($,id)||!(S.armory||[]).includes(id))return null;const c=workCost($,id),n=next(id);S.scrap-=c.scrap;S.money-=c.marks;S.armory[S.armory.indexOf(id)]=n;if(grade(n)>2)S.master=1;const own=S.armory.filter(x=>x===id).length,h=$.holders(id);if(h.length>own){const k=h[0];S.arms[k]=S.arms[k].map(x=>x===id?n:x)}$.muster(false);return n}
export {QUALITY,itemName,worn,isStim,STIM};
