// The page itself: two things with one name once sent the breather button to another chapter.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'fs';
const h=fs.readFileSync('index.html','utf8'),js=fs.readdirSync('game').filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync('game/'+f,'utf8')).join('\n');
test('no two things on the page share a name',()=>{const ids=[...h.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(ids.filter((x,i)=>ids.indexOf(x)!==i),[])});
test('every button on the main menu does something',()=>{const m=h.slice(h.indexOf('id="fights"'),h.indexOf('id="arena"'));for(const[,id]of m.matchAll(/<button id="([^"]+)"/g))assert.ok(js.includes(`$('${id}').onclick`),id)});
test('every piece of music is there, and in the credits',()=>{const j=JSON.parse(fs.readFileSync('assets/music/index.json')),slots=Object.keys(j);for(const s of slots)assert.ok(fs.existsSync(`assets/music/${s}.mp3`),s);const c=fs.readFileSync('game/credits.js','utf8');const n=[...c.slice(c.indexOf('TUNES='),c.indexOf('];')).matchAll(/\['/g)].length;assert.equal(n,slots.length)});
