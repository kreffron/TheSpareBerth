import test from 'node:test';import assert from 'node:assert';import * as E from '../rules/engine.js';import {build,CLASS} from '../rules/hero.js';import {WEAPONS} from '../rules/data.js';
const map=Array.from({length:14},()=>'..............');
const setup=(id,{d=3,near=false,seed=1,friend=false}={})=>{const h=Object.assign(build({name:'A',id:'you',cls:'marshal',path:Object.keys(CLASS.marshal.paths)[0]},10),{x:1,y:1,side:'hero'}),g=Object.assign(build({name:'B',id:'b',cls:'marshal',path:Object.keys(CLASS.marshal.paths)[0]},10),{x:friend?1+d+1:0,y:friend?2:13,side:'hero'});
  const t=E.makeEnemy('trooper',1,2);Object.assign(t,{x:1+d,y:1});const o=E.makeEnemy('trooper',2,2);Object.assign(o,near?{x:1+d,y:2}:{x:13,y:13});for(const u of[t,o]){u.hp=u.hpMax=400;u.sp=0;u.react=true}
  const s=E.newFight({map,units:[h,g,t,o],seed});s.on=()=>{};s.round=2;const w={...h.weapons[0],...WEAPONS[id],id,atk:5,bonus:3};return{s,h,g,t,o,w}};
const hurt=(id,o={},f)=>{const z=setup(id,o);f?.(z);return E.oddHurt(z.s,z.h,z.t,z.w)};
test('each of the odd ones does what it says',()=>{
  assert.equal(hurt('paperknife'),5);assert.equal(hurt('paperknife',{},z=>z.t.hp--),0);
  assert.equal(hurt('quiet'),4);assert.equal(hurt('quiet',{near:true}),0);
  assert.equal(hurt('wabash'),0);assert.equal(hurt('wabash',{},z=>z.s.round=1),6);
  assert.equal(hurt('noon',{d:9}),6);assert.equal(hurt('noon',{d:8}),0);
  assert.equal(hurt('gossip',{near:true}),2);assert.equal(hurt('captains',{},z=>z.g.down=true),6);
  assert.equal(hurt('psalter',{},z=>z.h.verse=9),8);assert.equal(hurt('chorus',{},z=>z.h.verse=1),5)});
test('hits, misses and sevens',()=>{let seven=0,argued=0,told=0,again=0;for(let seed=1;seed<400;seed++){
  let z=setup('marrow',{seed});let r=E.attack(z.s,z.h,z.t,z.w);if(r.roll===7){seven++;assert(r.crit&&r.hit)}
  z=setup('plumbline',{seed});z.t.ac=30;r=E.attack(z.s,z.h,z.t,z.w);if(!r.hit){argued++;assert.equal(z.t.hp,396)}
  z=setup('spoon',{seed,d:1});r=E.attack(z.s,z.h,z.t,z.w);if(r.hit){told++;assert(!z.t.react)}
  z=setup('opinion',{seed});const a=E.attackMods(z.s,z.h,z.t,z.w).aid;z.t.ac=40;r=E.attack(z.s,z.h,z.t,z.w);if(!r.hit){again++;assert.equal(E.attackMods(z.s,z.h,z.t,z.w).aid,a+5)}}
  assert(seven>5&&argued>50&&told>50&&again>50,[seven,argued,told,again].join())});
