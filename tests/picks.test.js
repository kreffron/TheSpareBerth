// The side stories that the journal puts first are real ones, and there are about forty of them
import test from 'node:test';import fs from 'node:fs';import assert from 'node:assert/strict';
import {PICKS,picked} from '../rules/picks.js';import {WORLDS} from '../rules/worlds.js';
test('every pick is a side story that exists, and there are about forty',async()=>{const ids=new Set();for(const W of WORLDS)for(const k in W.titles||{})ids.add(k);
  for(const f of fs.readdirSync(new URL('../rules/',import.meta.url)).filter(f=>f.endsWith('.js'))){const m=await import('../rules/'+f).catch(()=>({}));for(const key in m)if(/^TITLES?$/.test(key)&&m[key]&&typeof m[key]==='object')for(const k in m[key])ids.add(k)}
  const missing=[...PICKS].filter(k=>!ids.has(k));assert.deepEqual(missing,[]);assert.ok(PICKS.size>=36&&PICKS.size<=48);assert.ok(picked('hooks'));assert.ok(!picked('nothing'))});
