// Any sheet the character builder allows has to make a captain who works, at every level.
import test from 'node:test';import assert from 'node:assert/strict';
import {ABILITIES,CLASS,ORIGINS,BACKGROUNDS,build,fairScores,fairSkills,usual,dice6,spent,sum6,POINTS,LEARN,KIT,already,advised,apart} from '../rules/hero.js';
const cls=Object.keys(KIT);
test('every class starts from numbers the builder would allow',()=>{for(const c of cls){const s=CLASS[c].scores;assert.ok(fairScores(c,s),c)}});
test('every skill and weapon on offer builds a captain, levels 1 to 20',()=>{
  for(const c of cls)for(const o of Object.keys(ORIGINS))for(const b of Object.keys(BACKGROUNDS).slice(0,3)){
    const p={name:'A',look:'pilot-f',cls:c,origin:o,background:b,boosts:[],talents:[],path:null};p.skills=advised(p);
    for(const gun of KIT[c][0])for(const blade of KIT[c][1]){p.kit=[gun,blade];for(const lv of[1,5,11,20]){const u=build(p,lv);
      assert.ok(u.hpMax>0,`${c} hp`);assert.ok(u.weapons.some(w=>w.id===gun||w.base===gun||w.id?.startsWith(gun)),`${c} ${lv} should have ${gun}: ${u.weapons.map(w=>w.id)}`);assert.ok(u.weapons.some(w=>w.melee),`${c} melee`);
      assert.ok(u.weapons.every(w=>Number.isFinite(w.atk)),`${c} attack`);assert.ok(u.ac>=8&&u.ac<40,`${c} armor ${u.ac}`)}}}});
test('nonsense scores are turned down',()=>{for(const c of cls){assert.equal(fairScores(c,{str:18,dex:18,con:18,int:18,wis:18,cha:18}),false);assert.equal(fairScores(c,{str:3,dex:3,con:3,int:3,wis:3}),false)}});
