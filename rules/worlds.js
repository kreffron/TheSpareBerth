// Every world made with kit.js, in the order they’re visited. Importing them here is what adds them to the game.
import * as Tern from './tern3.js';import {T} from './tern.js';import './tern4.js';import './tern5.js';
import * as Rest_ from './rest3.js';import {B} from './rest.js';import './rest2.js';import './rest4.js';import './rest5.js';
import './tern6.js';import './rest6.js';import {L} from './extra1.js';import {O2} from './extra2.js';
import * as Ring_ from './ring.js';import {S3} from './ring.js';import './ring2.js';import './ring3.js';import {C} from './chicago.js';import './chicago2.js';import './ballad.js';import './petition.js';import './powers.js';import './echoes.js';
import * as Wanted from './wanted.js';import {aboard} from './company.js';import {tell,choose} from './kit.js';import {LATER} from './perpetua.js';import {closes} from './leave.js';
const f=($,k)=>$.has(k);
export {Tern};export const Rest={...Rest_,sample:($,base)=>Rest_.sample($,base,Tern.sample)};
export const Ring={...Ring_,sample:($,base)=>Ring_.sample($,base,Rest.sample)};
// L and O2 have no story of their own: they add missions to the liner and to Ombra
export const WORLDS=[T,B,S3,C,L,O2];export const EXTRAS=[L,O2];
for(const[k,w]of[['pp-done',L],['om-done',O2],['tn-done',T],['br-done',B],['ac-done',S3],['chi-done',C]])closes(k,w.titles);
// Each world: its flag when it’s begun, its flag when it’s over, and the one that has to be over first.
const ORDER=[{w:T,on:'tn',off:'tn-done',after:'om-done',star:['tnstar','A very formal radio',Tern.start]},{w:B,on:'br',off:'br-done',after:'tn-done',star:['brstar','A bell, on the radio',Rest_.start]},{w:S3,on:'ac',off:'ac-done',after:'br-done',star:['acstar','Secunda, on the chart',Ring_.start]},{w:C,on:'ch',off:'chi-done',after:'ac-done',star:['chstar','Earth',Ring_.start]}];
// Act 3 opens when it’s finished: the tests can always get in
export const SOON={act3:false};
const now=$=>ORDER.find(o=>f($,o.on)&&!f($,o.off)),next=$=>ORDER.find(o=>f($,o.after)&&!f($,o.on)&&!(SOON.act3&&(o.w===S3||o.w===C)));
export const NOW=$=>now($)?.w||null;
const m=LATER.main,r=LATER.route;
LATER.main=$=>now($)?now($).w.aim($):next($)?[['ship',next($).star[0]]]:f($,'chi-done')||SOON.act3&&f($,'br-done')?[]:m($);
LATER.route=($,to)=>now($)?now($).w.route($,to):f($,'tn')?T.route($,to)||B.route($,to)||S3.route($,to)||C.route($,to):r($,to);
// Once a world’s over, its places are closed: the ship has gone. The next one is called from the cockpit.
for(const o of ORDER){const open=o.w.open;o.w.open=$=>open($)&&!f($,o.off)}
{const s=T.spots;T.spots=function($,id,p){if(id==='ship'){const n=next($);if(n)p(n.star[0],22,7,n.star[1],n.star[2]);Wanted.spot($,p);aboard($,p,tell,choose)}return s.call(this,$,id,p)}}
