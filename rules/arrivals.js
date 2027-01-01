// Where the films of Acts 2 and 3 play. The words are in reels.js; what's seen is in game/reel.js for the browser, and unreal/FILMS.md says what
// each one ought to show. This file is loaded before the others that add things to the same chapters, so a film is always the last thing before its scene.
import {reel} from './reels.js';import {T} from './tern.js';import './tern3.js';import {B} from './rest.js';import './rest2.js';import './rest3.js';import {S3} from './ring.js';import './ring2.js';import {C} from './chicago.js';
const find=(w,k)=>[...w.story,...w.story.flatMap(c=>c.parts||[])].find(c=>c.f===k);
const before=(w,k,film)=>{const c=find(w,k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{await reel($,film);return run?.($)}};
export const FILMS=[[T,'tn-call','tern'],[B,'br-land','rest'],[S3,'a3-call','secunda'],[S3,'a3-mile','parade'],[S3,'a3-lanes','lanes'],[S3,'a3-session','assembly'],[C,'ci-down','earth'],[C,'ci-land','chicago'],[C,'ci-dunes','dunes']];
for(const[w,k,film]of FILMS)before(w,k,film);
