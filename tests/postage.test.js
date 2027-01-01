// Help on long shots, and stamps.
import test from 'node:test';import assert from 'node:assert/strict';
import {Story} from '../rules/story.js';import {stamps,MAX,earn} from '../rules/postage.js';
const make=(ui={},crew=['juno','tomas','neve'])=>{const $=new Story({line(){},ask:(p,o)=>o[0],rolled(){},travel(){},levelup(){},refresh(){},...ui},5);$.begin({name:'A',look:'pilot-f',origin:'station',background:'medic',cls:'marshal',path:null});$.S.crew=crew;$.S.level=10;$.muster(true);return $};
test('a friend who’s good at it helps, but only on a long shot',async()=>{let seen;const $=make({ask:(p,o)=>(seen=o,o[0])},['juno','moru','neve']);
  await $.ask('q',[{id:'a',text:'Lift it.',skill:'athletics',dc:26},{id:'b',text:'Lift this.',skill:'athletics',dc:15}]);assert.equal(seen[0].help.id,'moru');assert.equal(seen[0].adv,1);assert.ok(seen[0].chance>.5);assert.equal(seen[1].help,null);assert.equal(seen[1].adv,0)});
test('a throw that came back can be sent again, once, for a stamp',async()=>{const got=[];const $=make({rolled(o,r){got.push(r);return true}});$.S.stamps=3;let tried=0;
  for(let i=0;i<60;i++){got.length=0;$.S.stamps=3;const a=await $.ask('q'+i,[{id:'a',text:'Talk.',skill:'lore',dc:20}]);if(!got[0].ok){tried++;assert.equal(got.length,2);assert.ok(got[1].again);assert.equal(got[1].stamps,0);assert.ok(stamps($.S)<=3);assert.equal(a.ok,got[1].ok)}else assert.equal(got.length,1)}assert.ok(tried>10)});
test('nobody’s asked twice without a stamp',async()=>{let n=0;const $=make({rolled(){n++;return true}});for(let i=0;i<30;i++){$.S.stamps=0;n=0;await $.ask('z'+i,[{id:'a',text:'Talk.',skill:'lore',dc:25}]);assert.ok(n===1)}});
test('stamps: for answering as yourself, once each, and never more than three',async()=>{const $=make();assert.equal(stamps($.S),1);const os=[{as:'medic',id:'m',text:'“Let me look at that.”'}];await $.ask('hurt',os);assert.equal(stamps($.S),2);await $.ask('hurt',os);assert.equal(stamps($.S),2);earn($,'x');earn($,'y');assert.equal(stamps($.S),MAX);const s=$.save(),$2=make();$2.load(s);assert.equal(stamps($2.S),MAX)});

test('a throw that can’t come off isn’t worth a stamp, and nobody offers',async()=>{const got=[];const $=make({rolled(o,r){got.push(r);return true}});$.S.stamps=3;await $.ask('never',[{id:'a',text:'Talk.',skill:'lore',dc:60}]);assert.equal(got.length,1);assert.equal(got[0].stamps,0);assert.equal(stamps($.S),3)});
