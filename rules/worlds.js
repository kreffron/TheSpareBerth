// Every world made with kit.js, in the order they’re visited. Importing them here is what adds them to the game.
import * as Tern from './tern3.js';import {T} from './tern.js';import './tern4.js';import './tern5.js';
import * as Rest_ from './rest3.js';import {B} from './rest.js';import './rest2.js';import './rest4.js';import './rest5.js';
import './tern6.js';import './rest6.js';import {L} from './extra1.js';import {O2} from './extra2.js';
import * as Ring_ from './ring.js';import {S3} from './ring.js';import './ring2.js';import './ring3.js';import './ring4.js';import './chicago3.js';import './chicago4.js';import './chicago5.js';import {C} from './chicago.js';import './chicago2.js';import './ballad.js';import './petition.js';import './powers.js';import './echoes.js';
import './arrivals.js';import './threads.js';import './offwatch.js';import './setbacks.js';import * as Stakes from './stakes.js';import * as Deep from './deepen.js';import './loose.js';import './hers.js';import './hard.js';import * as Wanted from './wanted.js';import {aboard} from './company.js';import {tell,choose} from './kit.js';import * as P from './perpetua.js';import * as O from './ombra.js';import * as Chart from './chart.js';import {ACT2} from './guide.js';import {closes,port,over} from './leave.js';import * as Talks from './talks.js';import {supper} from './talks.js';
const f=($,k)=>$.has(k);Stakes.wire(S3);
export {Tern};export const Rest={...Rest_,sample:($,base)=>Rest_.sample($,base,Tern.sample)};
export const Ring={...Ring_,sample:($,base)=>Ring_.sample($,base,Rest.sample)};
// L and O2 have no story of their own: they add missions to the liner and to Ombra
export const WORLDS=[T,B,S3,C,L,O2];export const EXTRAS=[L,O2];
for(const[k,w]of[['ac',L],['ac',O2],['ac',T],['ac',B],['ac-done',S3],['chi-done',C]])closes(k,w.titles);
// Act 3 goes in order: Secunda, and then Earth. Everything before it is on the chart.
const ACT3=[{w:S3,on:'ac',off:'ac-done'},{w:C,on:'ch',off:'chi-done'}];
// Act 3 opens when it’s finished: the tests can always get in
export const SOON={act3:false};
const now=$=>ACT3.find(o=>f($,o.on)&&!f($,o.off));
const SHORE={pp:{main:P.main,route:P.route},om:{main:O.main,route:O.route},tn:{main:$=>T.aim($),route:($,to)=>T.route($,to)},br:{main:$=>B.aim($),route:($,to)=>B.route($,to)}};
export const NOW=$=>now($)?.w||({tn:T,br:B}[port($.S)]?.now($)?{tn:T,br:B}[port($.S)]:null);
ACT2.main=$=>{if(now($))return now($).w.aim($);if(f($,'chi-done'))return[];const k=port($.S),s=SHORE[k];if(s&&!over($.S,k)&&(k!=='pp'||f($,'pp'))){const l=s.main($);if(l?.length)return l}return f($,'ac')?[]:supper($)?[['ship','supper'],['ship','chart']]:Deep.due($)?[['ship','guess'],['ship','chart']]:[['ship','chart']]};
ACT2.route=($,to)=>{const n=now($);if(n)return n.w.route($,to);return SHORE[port($.S)]?.route($,to)||null};
// A place that’s over closes for good only in Act 3. The three worlds stay open until you leave them for Secunda.
for(const o of ACT3){const open=o.w.open;o.w.open=$=>open($)&&!f($,o.off)}
{const s=T.spots;T.spots=function($,id,p){if(id==='ship'){Chart.spots($,(k,x,y,label,run)=>p(k,x,y,label,k==='chart'?async $=>{await Deep.guess($);return run($)}:run));Talks.spots($,p);Wanted.spot($,p);aboard($,p,tell,choose);Stakes.spots($,p);Deep.spots($,p)}return s.call(this,$,id,p)}}
