// Conversation rules. A scene is data; this file only knows how to run one.
import {dice20} from './engine.js';import {helper} from './postage.js';
export const SKILL_NAME={athletics:'Athletics',acrobatics:'Acrobatics',piloting:'Piloting',sleight:'Sleight',stealth:'Stealth',engineering:'Engineering',lore:'Lore',science:'Science',systems:'Systems',insight:'Insight',medicine:'Medicine',perception:'Perception',survival:'Survival',deception:'Deception',intimidation:'Intimidation',persuasion:'Persuasion'};
export const newTalk=scene=>({scene,flags:new Set(),used:new Set(),strain:0,standing:{},end:null});
export const has=(t,f)=>(Array.isArray(f)?f:[f]).some(x=>t.flags.has(x));
// The best speaker steps up. Leverage lowers the target by 5, once, however much you hold.
export function look(t,o,heroes){const who=o.skill?[...heroes].sort((a,b)=>b.skill[o.skill]-a.skill[o.skill])[0]:null,lever=!!o.lever&&has(t,o.lever),dc=o.skill?o.dc-(lever?5:0):0,rep=o.skill?t.rep?.(o.skill)||0:0,
    sense=o.skill==='insight'&&(who.path==='reader'||who.cls==='adept'&&who.level>=2&&!t.used.has('sense')),p=o.skill?Math.max(0,Math.min(1,(21-dc+who.skill[o.skill]+rep)/20)):1,help=o.skill&&!sense?helper(o,who,heroes,p):null,adv=sense||help?1:0;
  return{...o,who,lever,dc,adv,help,sense,rep,chance:adv?1-(1-p)**2:p}}
export const options=(t,heroes)=>t.scene.options.filter(o=>!t.used.has(o.id)&&(!o.need||has(t,o.need))&&(!o.not||!has(t,o.not))).map(o=>look(t,o,heroes));
// In conversation a natural 1 or 20 is only a number.
export function choose(t,o,r,had){t.used.add(o.id);let roll=null,dice=null,ok=true;if(o.skill){({roll,dice}=had||dice20(r,o.adv||0));if(o.sense)t.used.add('sense');ok=roll+o.who.skill[o.skill]+(o.rep||0)>=o.dc}
  const res=ok?o.win:o.lose;for(const f of res.set||[])t.flags.add(f);if(!ok)t.strain++;for(const k in res.standing||{})t.standing[k]=(t.standing[k]||0)+res.standing[k];
  let lines=res.lines;t.end=res.end||null;if(!t.end&&t.strain>=t.scene.patience){t.end='fight';lines=[...lines,...t.scene.snap]}
  return{ok,roll,dice,total:roll===null?null:roll+o.who.skill[o.skill]+(o.rep||0),lines}}
// What of a choice is said out loud: whatever’s in quotation marks, or all of it, if it’s a question. The rest is something you do
export function aloud(t){const q=[...t.matchAll(/“([^”]+)”?/g)].map(m=>m[1]);return(q.length?q.join(' '):/\?$/.test(t)?t:'').replace(/\*/g,'')}
