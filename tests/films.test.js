// The films of Acts 2 and 3: each has words, each has a chapter to play before, and the words reach whatever's showing the game.
import test from 'node:test';import assert from 'node:assert/strict';
import '../rules/worlds.js';import {WORDS,reel} from '../rules/reels.js';import {FILMS} from '../rules/arrivals.js';import {PLACES} from '../rules/places.js';
const NEW=['inari','acttwo','perpetua','ombra','tern','rest','left-pp','left-om','left-tn','left-br','secunda','parade','lanes','assembly','earth','chicago','dunes'];
test('every new film has words, with no straight quotes in them',()=>{for(const k of NEW){assert.ok(WORDS[k]?.length>=1,k);for(const t of WORDS[k]){assert.ok(!/['"]/.test(t),k+': '+t);assert.ok(t.length<150,k)}}});
test('every film that plays before a chapter names a film that exists',()=>{assert.equal(FILMS.length,9);for(const[w,k,film]of FILMS){assert.ok(WORDS[film],film);assert.ok([...w.story,...w.story.flatMap(c=>c.parts||[])].some(c=>c.f===k),k)}});
test('a screen gets the film by name, with its words; with no screen, the words are still said',async()=>{const got=[];await reel({ui:{fx:(kind,o)=>got.push([kind,o.k,o.cap.length])}},'tern');assert.deepEqual(got,[['reel','tern',3]]);const said=[];await reel({ui:{},say:l=>said.push(...l)},'secunda');assert.deepEqual(said.map(l=>l[1]),WORDS.secunda)});
test('the four rooms of the Perpetua that go round a curve say so',()=>{for(const k of['prom','suites','ninth','glass'])assert.ok(PLACES[k].bend>10,k);assert.equal(PLACES.casino.bend,undefined)});
