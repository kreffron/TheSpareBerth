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

// What you’ve ever done, on this device, whichever game it was in. mark(k) says whether it’s new
const DONE='spare-berth-marks',KEPT='spare-berth-kept';
export const marks=()=>{try{return JSON.parse(localStorage.getItem(DONE))||{}}catch{return{}}};
export const mark=k=>{const m=marks();if(m[k])return false;m[k]=Date.now();try{localStorage.setItem(DONE,JSON.stringify(m))}catch{return false}return true};
// …and what you take with you when you begin again
export const kept=()=>{try{return JSON.parse(localStorage.getItem(KEPT))}catch{return null}};
export const keepsake=k=>{try{localStorage.setItem(KEPT,JSON.stringify(k))}catch{}};

// A saved game as a piece of text, to carry to another phone or computer. It checks itself on the way in.
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},through=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
export async function pack(i){const t=read(i);if(!t)return null;const u=new TextEncoder().encode(t);return 'BERTH1:'+b64(await through(u,new CompressionStream('deflate-raw')))}
export async function unpack(code){try{const t=code.replace(/\s+/g,'').match(/BERTH1:([A-Za-z0-9+\/=]+)/);if(!t)return null;const s=new TextDecoder().decode(await through(Uint8Array.from(atob(t[1]),c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))),d=JSON.parse(s);return d?.v===1&&d.hero&&CLASS[d.hero.cls]&&PLACES[d.place]&&Array.isArray(d.flags)?s:null}catch{return null}}
