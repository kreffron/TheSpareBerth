// Raised ground: you can walk up steps but not up a ledge, and being higher is worth something.
import test from 'node:test';import assert from 'node:assert/strict';import * as E from '../rules/engine.js';import {PLACES} from '../rules/places.js';
const map=['..........','..........','..........','..........'];map.ups=[0,0,0,0].map(()=>[0,0,.5,1,1.5,1.5,1.5,0,0,0]);
const u=(x,y,side='hero')=>({x,y,side,hp:9,hpMax:9,sp:0,cond:{},weapons:[],t:{},level:1});
const gun={range:[12,12],dice:'1d6',bonus:0,atk:3},blade={melee:true,dice:'1d6',bonus:0,atk:3};
test('steps can be walked, ledges can’t',()=>{const a=u(1,1),s={map,units:[a]},m=E.reach(s,a,20);assert.ok(m.has(105));assert.equal(m.get(104).d,3);assert.ok(!m.has(107),'nobody jumps off the far side')});
test('high ground helps the one who’s on it, and only at range',()=>{const hi=u(5,1),lo=u(8,1,'enemy'),s={map,units:[hi,lo],round:1};assert.equal(E.attackMods(s,hi,lo,gun).high,2);assert.equal(E.attackMods(s,lo,hi,gun).high,0);assert.equal(E.attackMods(s,lo,hi,gun).cov,2);
  const by=u(7,1,'enemy'),edge=u(6,1);assert.ok(!E.canHit({map,units:[by,edge]},by,edge,blade));assert.ok(E.canHit({map,units:[by,edge]},by,edge,gun))});
test('every raised floor can be got to, and every step on the way is a step',()=>{for(const id in PLACES){const p=PLACES[id];if(!p.rise)continue;const s={map:p.map,units:[]};for(const[x0,y0,x1,y1]of p.rise){const f=u(x0,y0);let from=null;for(let y=0;y<p.map.length&&!from;y++)for(let x=0;x<p.map[0].length&&!from;x++)if(E.open(p.map[y][x])&&!p.map.ups[y][x]&&E.floor(p.map).has(x+','+y))from=u(x,y);s.units=[from];const m=E.reach(s,from,400);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(E.open(p.map[y][x]))assert.ok(m.has(y*100+x),`${id} ${x},${y}`)}}});
