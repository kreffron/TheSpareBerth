// The chart in the cockpit. After Act 1, three worlds can be visited in any order, left half done, and come back to.
import * as P from './perpetua.js';import * as O from './ombra.js';import * as Tern from './tern3.js';import {T} from './tern.js';import * as Rest from './rest3.js';import {B} from './rest.js';
import {parting} from './stakes.js';
import * as Ring from './ring.js';import {L} from './extra1.js';import {O2} from './extra2.js';
import {tell} from './kit.js';import {lanes,lanesLine} from './lanes.js';import {hail} from './hers.js';import {mark,late,undone,HURT} from './setbacks.js';import {grain} from './grain.js';import {reel,WORDS} from './reels.js';import {MAP,THREE,port,over,doneOf,parts,chartGoal,CLOSES,goodbye} from './leave.js';import {arrive} from './back.js';import {onTheWay} from './way.js';
const f=($,...x)=>$.has(...x);
const begun=($,k)=>f($,MAP[k].begun);
// ---------- when it would be the wrong moment to go ----------
const NOTNOW={
  tn:['tn-storm','tn-out','tn-heat','tn-hold','tn-relief','tn-meet2','tn-night'],
  br:['br-fog','br-hail','br-wind','br-gray0','br-under','br-scrub','br-coal','br-meet','br-cause','br-beds','br-stand']};
export function hot($){const x=(a,b)=>f($,a)&&!f($,b),k=port($.S);
  if(k==='pp')return x('din-on','din-done')||x('pp-truth','gl-done')||x('pp-gala','pp-done');
  if(k==='om')return x('ra-done','sd-done')||x('se-done','vi-done')||x('ki-done','fl-done');
  const w={tn:T,br:B}[k],c=w?.now($);return!!c&&NOTNOW[k].includes(c.f)}
const STAY={pp:`juno!: Leave? With four thousand people on her, and that going on? No, Captain. After.`,om:`juno!: You can hear it from here. We're not lifting off in the middle of that.`,
  tn:`juno!: There are people down there with a rope in their hands. We'll go when they've put it down.`,br:`juno!: They're counting on us being there when it gets dark. The other one'll keep.`};
// ---------- what the chart says ----------
const NOTE={pp:['Ilya Marsh has sent you two tickets. He knows where one part of the letter is.','A liner that never docks. Four thousand people, and a fountain.'],
  om:['A farmers’ band, faint. Somebody’s reading out names.','Farms in the light, and the forest underneath them.'],
  tn:['Somebody’s calling, correctly, on an old patrol band.','Ice. Six hundred people, and a lamp in every window.'],
  br:['There’s a bell on the radio, every hour. It’s been ringing for two hundred years.','A hospital on a rock. They take anybody.'],
  ac:['The Resident has page two. Once you leave for Secunda, there’s no coming back to the others.','']};
const own=k=>Object.keys({...({pp:P.TITLES,om:O.TITLES}[k]||{}),...({pp:L,om:O2,tn:T,br:B}[k]?.titles||{})});
// Which world a side mission belongs to, for the journal
export const worldOfQuest=id=>['pp','om','tn','br'].find(k=>own(k).includes(id))||null;
const unfinished=($,k)=>{const ids=own(k);return Object.entries($.S.quests||{}).filter(([id,q])=>!q.d&&ids.includes(id)).map(([,q])=>q.t)};
export function chart($){const S=$.S,here=port(S),n=doneOf(S),o=[];for(const k of[...THREE,'br','ac']){
    const shut=k==='br'?n<3:k==='ac'?!over(S,'br'):false,b=begun($,k),d=over(S,k);if(k==='ac'&&shut)continue;
    o.push({id:k,name:MAP[k].name,here:k===here,shut,state:shut?'shut':d?'done':b?'going':'new',main:!shut&&!d,note:(shut?'You’ll need all four parts of the letter first.':NOTE[k][b?1:0]||NOTE[k][0])+(n===2&&!d&&THREE.includes(k)?' This one has waited longest, and it’ll show.':n===1&&!d&&!b&&THREE.includes(k)?' Whichever you leave till last will have waited.':''),left:b?unfinished($,k):[]})}o.lanes=lanes(S);return o}
const STATE={new:'You haven’t been',going:'Not finished',done:'Finished',shut:'Not yet'};export {STATE};
// ---------- going ----------
export async function rise($){await $.floor()}
async function open($){const l=chart($),ui=$.ui.chart;let k;
  if(ui)k=await ui(l);else{const a=await $.ask([lanesLine($.S),'Where to?'].filter(Boolean).join(' '),[...l.filter(q=>!q.shut&&!q.here).map(q=>({id:q.id,text:`${q.name}. ${STATE[q.state]}.`})),{id:'no',text:'Stay where we are.'}]);k=a.id==='no'?null:a.id}
  if(k&&l.some(q=>q.id===k&&!q.shut&&!q.here))await fly($,k)}
// The last look back: the first time you leave somewhere that you've finished with
const leaving=async($,was)=>{if(MAP[was]&&over($.S,was)&&WORDS['left-'+was]&&!f($,'left-'+was)){$.set('left-'+was);await reel($,'left-'+was)}};
export async function fly($,k){const S=$.S,was=port(S);if(k===was)return;if(hot($))return tell($,STAY[was]);await parting($);
  if(k==='ac'){if(!await goodbye($,'ac','to any of them'))return;await leaving($,was);S.port='ac';await undone($);return Ring.start($)}
  (S.goals||={})[was]=S.goal;S.port=k;const first=!begun($,k);await leaving($,was);// The days in between. One line, over the ship; more says where you're going and which of its looks to use
  await reel($,'flight',{to:k,n:S.flew=(S.flew||0)+1},[$.next('fly',[
    `The *Perpetua* had a string quartet. You've got Tomas, telling the engine about his knee.`,`Five days.`,`Quiet, between places.`,
    `Juno flies with her boots off. She says she can feel it through the floor.`,`Six days, and one shower. There's a rota. There's a second rota, for arguing about the rota.`,`There's a star that you steer by, and it isn't where it was when the light left. Nobody mentions it.`].filter((t,i)=>i||over(S,'pp'))).replace(/'/g,'’')]);
  await $.move('ship',21,7);await $.floor();$.muster(false);if(!await hail($))await grain($);await onTheWay($);await late($,k);
  if(first)return BEGIN[k]($);
  $.goal(over(S,k)?chartGoal(S):S.goals[k]||S.goal);if(over(S,k))await arrive($,k);await $.ui.refresh?.()}
const BEGIN={pp:async $=>{$.goal('Take the tender across to the Perpetua. Ilya Marsh is somewhere aboard, and so is a part of the letter.');await $.ui.refresh?.()},om:O.start,tn:Tern.start,br:Rest.start};
// Somewhere’s finished. If that’s the last of the three, Ledger has something to show you.
export async function finish($,k,list,card){const S=$.S;mark(S,k);if(f($,'late-'+k)&&HURT[k])list=[...list,HURT[k]];$.set(MAP[k].over);S.port=k;if(doneOf(S)===3&&!f($,'four')){$.set('four');await four($)}$.goal(chartGoal(S));
  const n=parts(S);await $.ui.end?.(list,{...card,note:k==='br'?'Act 3 begins on Secunda. It’s on the chart, in the cockpit. You can still go back to anywhere first.':n===4?'That’s all four. The next place is on the chart.':'The chart’s in the cockpit. You can go on to somewhere new, and you can always come back.'})}
async function four($){await tell($,`ledger!: Four parts. There is a pattern of small holes in the margin. I had taken it for damp. It is a cipher. It is an old one: monks used it.
    tomas!: Monks?
    ledger!: There is a mark in the corner. It is a ship with a cross on the sail. I have seen it once before, on a parcel of socks.
    juno!: That's Brendan's Rest. That's the hospice. They take anybody.`)}
export const spots=($,p)=>{if(!f($,'pp')||f($,'ac')||f($,'ch'))return;p('chart',22,5,'The chart',open)};
export const free=$=>port($.S)&&!f($,'ac')&&!hot($);
export {CLOSES};
