// Things that go wrong and stay wrong: the order of the three worlds, somebody taken off the crew, and Brother Anselm
import test from 'node:test';import fs from 'node:fs';import assert from 'node:assert/strict';
import {Story} from '../rules/story.js';import '../rules/worlds.js';
import {mark,late,undone,HURT} from '../rules/setbacks.js';import {fly} from '../rules/chart.js';import {S3} from '../rules/ring.js';import {stranger} from '../rules/leave.js';
const start=()=>{const said=[],$=new Story({line(w,t){said.push([w,t])},say(l){said.push(...l)},ask:(p,o)=>o.find(x=>x.if!==false)||o[0],rolled(){},travel(){},levelup(){},refresh(){},note(){}},5);$.begin({name:'A',look:'pilot-f',origin:'station',background:'medic',cls:'marshal',path:null});const S=$.S;S.flags.add('act2');S.flags.add('ac');S.level=17;S.crew=['juno','tomas','cass'];S.bench=['neve','caldis','ledger','moru'];S.port='ac';for(const w of[...S.crew,...S.bench])(S.met||={})[w]=1;$.muster(true);return{$,S,said}};

test('the first of the three to be finished is remembered, and the last is marked as hurt',()=>{const{S}=start();
  mark(S,'om');assert.deepEqual(S.order,['om']);assert.ok(![...S.flags].some(k=>k.startsWith('late-')));
  mark(S,'tn');assert.deepEqual(S.order,['om','tn']);assert.ok(S.flags.has('late-pp'));
  mark(S,'pp');assert.equal(S.order.length,3);assert.equal([...S.flags].filter(k=>k.startsWith('late-')).length,1);
  mark(S,'br');assert.equal(S.order.length,3)});
test('an old save with no list starts from whatever is already over',()=>{const{S}=start();S.flags.add('pp-done');mark(S,'tn');assert.deepEqual(S.order,['pp','tn']);assert.ok(S.flags.has('late-om'))});
test('coming back to the one left till last is told once, and each of the three has a line for its card',async()=>{const{$,S,said}=start();mark(S,'pp');mark(S,'om');
  await late($,'tn');const n=said.length;assert.ok(n>3);assert.ok(said.some(([w,t])=>/four, since the last boat/.test(t)));await late($,'tn');assert.equal(said.length,n);
  for(const k of['pp','om','tn'])assert.ok(HURT[k].length>20)});
test('the one finished first comes apart on the way to Secunda, once, whichever it was',async()=>{for(const[k,re]of[['pp',/breakers/],['om',/Clearance came back/],['tn',/lock on the store/]]){const{$,S,said}=start();mark(S,k);
  await undone($);assert.ok(said.some(([w,t])=>re.test(t)),k);assert.ok(S.flags.has('un-'+k));const n=said.length;await undone($);assert.equal(said.length,n)}
  const{$,said}=start();await undone($);assert.equal(said.length,0)});
test('somebody who is held cannot fight, speaks only where the story puts them, and comes back to the same place',async()=>{const{$,S,said}=start();
  await $.hold('cass');assert.deepEqual(S.crew,['juno','tomas','neve']);assert.ok(!S.bench.includes('cass'));assert.equal($.party.length,4);assert.ok(stranger(S,'cass'));
  S.place='long';await $.say([['cass','Sir.'],['cass!','Sir!'],['juno','Here.']]);assert.deepEqual(said.map(x=>x[0]),['cass','juno']);
  const kept=JSON.parse(JSON.stringify({...S,flags:[...S.flags]}));assert.equal(kept.held.w,'cass');
  await $.free();assert.deepEqual(S.crew,['juno','tomas','cass']);assert.equal(S.bench[0],'neve');assert.ok(!S.held);
  await $.hold('moru');assert.deepEqual(S.crew,['juno','tomas','cass']);assert.ok(!S.bench.includes('moru'));await $.free();assert.ok(S.bench.includes('moru'))});
test('Secunda has the arrest, the release and the last day written in',()=>{const src=n=>fs.readFileSync(new URL('../rules/'+n,import.meta.url),'utf8');
  assert.match(src('ring.js'),/hold\('cass'\)/);assert.match(src('ring2.js'),/await \$\.free\(\)/);assert.match(src('ring3.js'),/set\('an-gone'\)/);
  const all=[...S3.story,...S3.story.flatMap(c=>c.parts||[])];for(const k of['a3-crack','a3-door','a3-guns','a3-land','po-tern'])assert.ok(all.find(c=>c.f===k),k)});
test('flying back to the Perpetua when she was left till last says that Pell has shut',async()=>{const{$,S,said}=start();S.flags.delete('ac');for(const k of['pp','pp-in','om','om-done','tn','tn-done','late-pp','hers-hail'])S.flags.add(k);S.order=['om','tn'];S.port='tn';S.place='ship';
  await fly($,'pp');assert.equal(S.port,'pp');assert.ok(said.some(([w,t])=>/Pell\. Closed, as of Tuesday/.test(t)));assert.ok(S.flags.has('late-seen'))});
