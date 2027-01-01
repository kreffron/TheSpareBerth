// The count of open lanes: it starts at Act 2, only goes down, and ends at one.
import test from 'node:test';import assert from 'node:assert/strict';
import {lanes,lanesLine} from '../rules/lanes.js';import {pages} from '../rules/codex.js';
const S=(...f)=>({flags:new Set(f),met:{},seen:[],crew:[],bench:[],hero:{cls:'marshal',path:null,level:5},foes:{}});
test('nothing to count before Act 2',()=>{assert.equal(lanes(S()),null);assert.equal(lanesLine(S()),'')});
test('it only goes down as the story moves, and ends at one',()=>{const order=['act2','pp-done','om-done','tn-done','br-done','ac','a3-lanes','a3-page','a3-session','ac-done','ch'],have=[];let last=99;
  for(const k of order){have.push(k);const l=lanes(S(...have));assert.equal(l.all,41);assert.ok(l.open<last,`${k}: ${l.open} is not under ${last}`);last=l.open}assert.equal(last,1);assert.match(lanesLine(S(...have)),/^One lane open/)});
test('Secunda’s model room agrees with the chart: nineteen, and then one goes out',()=>{assert.equal(lanes(S('act2','pp-done','om-done','tn-done','br-done','ac')).open,19);assert.equal(lanes(S('act2','ac')).open,19);assert.equal(lanes(S('act2','ac','a3-lanes')).open,18)});
test('worlds can be done in any order',()=>{assert.equal(lanes(S('act2','tn-done')).open,27);assert.equal(lanes(S('act2','om-done','tn-done')).open,25)});
test('the journal page fills in as the parts arrive',()=>{const of=f=>pages({S:S(...f)}).find(p=>p[0]==='The letter and the lanes');assert.equal(of([]),undefined);
  const a=of(['act2']),b=of(['act2','letter-2','letter-3','letter-4','letter-whole','ac','a3-lanes','a3-page','ch']);assert.equal(a[1].length,3);assert.equal(b[1].length,8);assert.equal(b[2],8);assert.ok(b[1].find(e=>e[0]==='Page two')[1].includes('air'))});
