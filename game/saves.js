// Saved games: one that keeps itself, and five the player chooses
import {PLACES} from '../rules/places.js';import {CLASS} from '../rules/hero.js';
const AUTO='spare-berth-1',key=i=>i==='auto'?AUTO:'spare-berth-slot-'+i;export const SLOTS=['auto',1,2,3,4,5];
export const read=i=>{try{return localStorage.getItem(key(i))}catch{return null}};
export const write=(i,text)=>{try{localStorage.setItem(key(i),text);return true}catch{return false}};
export const erase=i=>{try{localStorage.removeItem(key(i))}catch{}};
// What to show about a save, or null when the slot is empty or can't be read
export function about(i){try{const d=JSON.parse(read(i));if(!d?.hero)return null;const t=d.at&&new Date(d.at);return{name:d.hero.name||'Captain',cls:CLASS[d.hero.cls].name,level:d.level,place:PLACES[d.place]?.name||'',goal:d.goal,when:t?t.toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):''}}catch{return null}}
// The ready-made start of Act 2 keeps its own save, apart from your real game
export const TRY='try-2',TRY3='try-3',TRY4='try-4',TRY5='try-5',TRY6='try-6';
export const any=()=>SLOTS.some(i=>about(i));
