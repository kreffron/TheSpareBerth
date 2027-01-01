// The Spare Berth as somewhere people live: what you’ve had fitted, and who’s about when you come home.
import {tell} from './kit.js';
import {MOD,isMod,cost as modCost,raise,nameOf,two,slotOf} from './mods.js';
import {fair} from './bonds.js';import {has} from './moves.js';
// [name, what it does, price, what it needs]
export const REFIT={
  galley:['A real galley','Range, sink, and a cold box that shuts. One more breather between full rests',300],
  garden:['A garden','Planters all round the commons. Everybody thinks a little better of you',260],
  lockers:['Charge lockers','Stocked whenever you come home from a fight: a blast, a cold and a spike charge, up to two of each',340],
  gym:['A deck gym','Targets and mats in the hold. +1 hit point a level for everyone',420],
  racks:['Charging racks','By the airlock, where the suits hang. +3 shield for everyone',480],
  ears:['A listening post','Two more screens in the cockpit. +2 Systems and Perception for everyone',380],
  doc:['An autodoc','It came out of a hospital ship. Everyone carries another medkit',520],
  shop:['A machine shop','Turns any fitting into its better self, for a price',450]};
export const fitted=(S,k)=>(S.refit||[]).includes(k);
export const refitCost=(S,party,k)=>Math.round(fair(S,REFIT[k][2])*(has(party,'haggle')?.75:1)/5)*5;
const f=($,...k)=>$.any(...k),on=($,k)=>fitted($.S,k);
export const crewAll=S=>[...(S.crew||[]),...(S.bench||[])];
// Whoever’s got something to say about it says it, the day it goes in
const NEWS={
  galley:[{who:'tomas',t:`It takes a day and a half. Nobody's allowed to help, and then everybody's asked.
    tomas: It's got a pilot light. Look at that. It just stays on.
    juno: You've cried at a stove.
    tomas: I've had something in my eye.
    He makes soup for twelve, and there aren't twelve of you, and it all goes.`}],
  garden:[{who:'moru',t:`There's earth on the floor of the commons, for the first time ever, and nobody's cross about it.
    moru: You are putting your hand in. No, no. Flat. You are asking it how it is.`},{who:'neve',t:`There's earth on the floor of the commons, for the first time ever, and nobody's cross about it.
    neve: We never had one of these. In the place. We had a picture of one.
    neve: That one's mine. The ugly one. Nobody's to be nice to it but me.`}],
  lockers:[{who:'cass',t:`He's lined them up by size, and then by color, and then by size again.
    cass: Every one signed for, sir. I've not lost a round since I was twenty.
    cass: I've not fired many, either. I think that's how.`},{who:'juno',t:`She counts them twice, and shuts the door, and leans on it.
    juno: I don't like that we need them. I like it a lot better than not having them.`}],
  gym:[{who:'juno',t:`juno: Right. Who's first?
    Nobody's first.
    juno: I was a loader for nine years. I'm not going to hurt you.
    tomas: That's just what the last man said about you.`}],
  racks:[{who:'neve',t:`Six little green lights, in a row, by the airlock. She's sat down on the floor to look at them.
    neve: They sort of breathe. Look. In, and out.
    neve: I'm not being soft. I'm checking the current.`}],
  ears:[{who:'neve',t:`She's got one earphone in, and her feet up on something that cost four hundred marks.
    neve: You can hear everything. There's a man on Kestrel who sings when he thinks he's off the air.
    neve: I'm not going to tell him.`}],
  doc:[{who:'tomas',t:`It has a glass lid, and a calm voice, and it's already told Tomas that he ought to lose some weight.
    tomas: I'm not getting in it.
    juno: You'll get in it when I put you in it.
    tomas: …It's got a nice manner, I'll give it that.`}],
  shop:[{who:'tomas',t:`He's put his own tools away in the drawer, one at a time. You think it's a sort of moving in.
    tomas: I could make anything, with this. I could make another one of it.
    tomas: I won't. I'll do your sights. But I want you to know I could.`}]};
export async function refit($,k){const S=$.S,c=refitCost(S,$.party,k);if(fitted(S,k)||(S.money||0)<c)return false;S.money-=c;(S.refit||=[]).push(k);
  if(k==='galley')$.perk('rests');if(k==='doc')$.perk('kits');if(k==='racks')$.perk('sp');if(k==='garden')for(const w of crewAll(S))S.likes[w]=(S.likes[w]||0)+1;$.muster(false);return true}
export async function unveil($,k){const who=crewAll($.S),n=(NEWS[k]||[]).find(q=>who.includes(q.who));$.S.x=3;$.S.y=7;await $.ui.travel?.('ship',3,7);if(n)await tell($,n.t)}
export const extras=S=>({hale:fitted(S,'gym')?1:0,ears:fitted(S,'ears')?2:0});
export const outfit=(u,x)=>{if(x.hale)u.hp=u.hpMax+=u.level;if(x.ears){u.skill.systems+=2;u.skill.perception+=2}return u};
// Coming home
export function home($){const S=$.S;S.homes=(S.homes||0)+1;if(S.fought&&fitted(S,'lockers')){S.bag||={};let n=0;for(const k of['frag','cryo','spike'])if((S.bag[k]||0)<2){S.bag[k]=(S.bag[k]||0)+1;n++}if(n)$.ui.note?.('Charge lockers: restocked')}S.fought=false}
// ---------- the bench ----------
export const mods=S=>S.mods||=[];
export function gain($,id){mods($.S).push(id);$.ui.note?.(`Found: ${nameOf(id)}`);$.ui.tip?.('mods')}
// What comes off a big machine when it’s stopped moving: something you haven’t got, if there’s anything you haven’t
export function spoils(S,r){const owned=[...(S.mods||[]),...Object.values(S.fit||{}).flatMap(o=>Object.values(o))],k=Object.keys(MOD),hi=S.level>=13&&r()<.5?'2':'',l=k.filter(x=>!owned.includes(x+hi)),p=l.length?l:k;return p[Math.floor(r()*p.length)]+hi}
export function put($,who,slot,id){const S=$.S,F=(S.fit||={})[who]||={};if(id&&(slotOf(id)!==slot||!mods(S).includes(id)))return false;if(F[slot])S.mods.push(F[slot]);delete F[slot];if(id){S.mods.splice(S.mods.indexOf(id),1);F[slot]=id}$.muster(false);return true}
// where: a person’s id, or null for something still in the drawer
export const raiseCost=($,id)=>Math.round(raise(id)*(has($.party,'haggle')?.75:1)/5)*5;
export function better($,id,who){const S=$.S,c=raiseCost($,id);if(two(id)||!fitted(S,'shop')||(S.money||0)<c)return false;if(who){const F=S.fit?.[who]||{},s=slotOf(id);if(F[s]!==id)return false;F[s]=id+'2'}else{const i=mods(S).indexOf(id);if(i<0)return false;S.mods[i]=id+'2'}S.money-=c;$.muster(false);return true}
export const priceMod=($,id)=>Math.round(fair($.S,modCost(id))*(has($.party,'haggle')?.75:1)/5)*5;
// ---------- who’s about ----------
// Where each of them likes to be: x, y, facing, what they’re doing, what the label says, and what it needs
const POST={
  juno:[[21,8,1.57,'button','Juno, at the helm'],[15,6,3.14,'push','Juno, moving the couch'],[4,2,3.14,'speedbag','Juno, hitting something','gym'],[3,2,1.57,'pushup','Juno, on her ninetieth push-up','gym'],[12,2,0,'fold','Juno, in her doorway']],
  tomas:[[2,7,-1.57,'fixing','Tomas, under the reactor'],[8,6,-1.57,'fix','Tomas, cooking','galley'],[16,2,0,'read','Tomas, reading in his cabin'],[13,8,0,'tablet','Tomas, doing sums'],[15,9,0,'stretch','Tomas, seeing to his back']],
  neve:[[8,13,3.14,'read','Neve, reading'],[16,8,-1.57,'sweep','Neve, sweeping. She lost a bet'],[21,6,3.14,'tablet','Neve, listening in','ears'],[13,6,0,'dance','Neve, dancing. She hasn’t seen you'],[9,9,3.14,'cards','Neve, cheating at patience']],
  caldis:[[12,13,3.14,'hip','Caldis, in his cabin'],[14,8,1.57,'waltz','Caldis, waltzing with nobody'],[9,8,0,'drink','Caldis, being elegant'],[16,6,-1.57,'phone','Caldis, dictating a letter']],
  ledger:[[3,2,0,'read','Ledger, in the hold'],[16,8,-1.57,'tablet','Ledger, taking the census'],[9,8,0,'hands','Ledger, waiting for a kettle','galley'],[13,6,3.14,'water','Ledger, watering','garden']],
  cass:[[19,6,3.14,'stand','Cass, on watch'],[20,9,0,'salute','Cass, practicing'],[2,2,0,'warmup','Cass, warming up','gym'],[2,13,1.57,'lidopen','Cass, counting the bandages'],[16,13,3.14,'read','Cass, reading the manual']],
  moru:[[5,8,-1.57,'sing','Moru, humming at the engine'],[8,9,1.57,'eat','Moru, eating standing up'],[16,9,1.57,'water','Moru, in the garden','garden'],[4,9,0,'wave','Moru, saying hello to the reactor']]};
// Two of the cabins have their own conversations waiting; whoever’s owed one stays put until you’ve had it
const OWED={caldis:['ct-1','ct-2'],ledger:['lt-1','lt-2']};
const owed=($,w)=>OWED[w]&&OWED[w].some(k=>!$.has(k));
export function post($,w){const S=$.S,l=posts(w).filter(q=>!q[5]||fitted(S,q[5]));if(owed($,w))return posts(w)[0];const i=Object.keys(POST).indexOf(w);return l[((S.homes||0)+i)%l.length]}
export const people=$=>($.S.bench||[]).filter(w=>POST[w]).map(w=>{const[x,y,turn,rest]=post($,w);return{id:w,x,y,turn,rest}});
// What they say when nobody’s in trouble: [when, words]. Said once each, in order, and then the last few go round.
const w0=()=>true;
const SAY={
  juno:[[w0,`juno: She pulls to the left. She always has. I've stopped correcting it. I just aim a bit right.`],
    [$=>f($,'pp-done'),`juno: All that glass on that ship, and not one spare gasket.
      juno: I took a chandelier.
      juno: A small one.`],
    [$=>on($,'galley'),`juno: He's made me sit down for breakfast. At a table. I don't know what to do with my hands.`],
    [$=>f($,'om-done'),`juno: I keep opening the airlock to see if it's still dark. It's space. It's always dark. I don't know what I'm expecting.`],
    [$=>f($,'br'),`juno: I've been teaching Neve to land. She's good. She doesn't slow down. She'll learn, or she won't.`],
    [$=>f($,'ac'),`juno: I've never been to Earth. You're not supposed to say that. You're supposed to say you've never been back.`],
    [w0,`juno: Go on. Sit in it. It's your ship. Not like *that*.`],[w0,`juno: Listen. No, that's fine. It's when it stops doing that.`]],
  tomas:[[w0,`tomas: Pass me the… No. The other one. The one that looks like it.`],
    [w0,`tomas: I've counted the spoons. I make it twenty-three. There were seven when we left Kestrel.
      tomas: I'm not asking anybody anything. I'd just like it known that I've counted.`],
    [$=>f($,'pp-done'),`tomas: I had a letter. He says he's started putting his commas in the right place. It's the kindest thing anybody's ever written to me.`],
    [$=>on($,'garden'),`tomas: There's a tomato. Come and look at it. Don't touch it.`],
    [$=>f($,'tn'),`tomas: I've put another blanket on your bunk. I haven't said why. I'm only saying that there's one there.`],
    [$=>f($,'ac'),`tomas: When I was a boy I thought that Earth would be louder.`],
    [w0,`tomas: She's running sweet. I don't like it. I've done nothing to deserve it.`],[w0,`tomas: Tea's in the pot. It's been in the pot a while.`]],
  neve:[[w0,`neve: Did you know there's a crawlspace? There's a whole crawlspace. There's a sandwich in it. I didn't put it there.`],
    [$=>f($,'pp-done'),`neve: I kept the little soaps. All of them. I'm never going to use them. I'm just going to have them.`],
    [$=>on($,'ears'),`neve: That man on Kestrel's got a cold. He did the whole of the second verse through his nose.`],
    [$=>f($,'om-done'),`neve: It's in a book! The dark place. I found it in a book. They've got it completely wrong. I've written in the margin.`],
    [$=>f($,'br'),`neve: Tern's the only place I've ever been where everybody else was cold as well.`],
    [$=>f($,'ac'),`neve: If we get there, and it's awful, can we just say it was nice?`],
    [w0,`neve: I'm not doing anything. Why, what's gone?`],[w0,`neve: Shh. I'm being somebody else. I'll be back in a minute.`]],
  caldis:[[w0,`caldis: I was just remarking to the bucket that one could get used to this.`],
    [$=>f($,'om'),`caldis: I polished my own boots this morning. I found it extremely moving. I may do the other one tomorrow.`],
    [$=>on($,'galley'),`caldis: I've been shown how to boil an egg. Tomas was patient. There were nine casualties.`],
    [$=>f($,'tn'),`caldis: I was told as a boy that a gentleman doesn't feel the cold. I should like to go back and have a word with that man.`],
    [$=>f($,'br'),`caldis: The monks gave me a job. I washed up. I've been given medals that I was less proud of.`],
    [$=>f($,'ac'),`caldis: My uncle's portrait hangs in Secunda. I'd thought of going to see it. I've thought of a number of things to do to it.`],
    [w0,`caldis: Do carry on. I'm being ornamental.`],[w0,`caldis: One, two, three. One, two… Ah. You've been standing there for some time, haven't you?`]],
  ledger:[[w0,`ledger: I have been counting the rivets, for company. There is one more than there was yesterday. I am delighted.`],
    [$=>f($,'tn'),`ledger: Miss Neve has lent me a hat. She says it is a loan. I have entered it as a gift. I expect there will be a dispute.`],
    [$=>on($,'garden'),`ledger: I have watered the small one. I have told it how much. I believe in being open with people.`],
    [$=>f($,'br'),`ledger: I was asked, on the ice, whether I was alive. I said I should have to get back to them. Do you happen to know?`],
    [$=>f($,'ac'),`ledger: There is a large library in Chicago. I have not slept. I do not sleep. But I have noticed it, this time.`],
    [w0,`ledger: Good morning. It is not morning. I find that it helps.`],[w0,`ledger: I am waiting. I have found I am rather good at it, provided that somebody comes.`]],
  cass:[[w0,`cass: All quiet, sir. I've walked round twice. It's a short walk. I did it slowly.`],
    [$=>on($,'lockers'),`cass: I've made a list, sir. I've made a list of the lists, as well.`],
    [$=>f($,'br'),`cass: It's hot in here, sir. It isn't hot. I know it isn't. I keep taking my coat off and looking at it.`],
    [$=>f($,'br'),`cass: Neve asked me what I do on my day off. I said I'd never had one. She's written it on the wall. "Cass, Thursday."`],
    [$=>f($,'ac'),`cass: Is it true that they've got a lake, sir? That just… stays wet?`],
    [w0,`cass: Halt. Who goes… Oh. Sorry, sir. It's just that I'd got it ready.`],[w0,`cass: Nothing to report, sir. I'd like to report that it was nice.`]],
  moru:[[w0,`moru: Your engine is saying a word, over and over. It is a good word. I am not telling you. It is shy.`],
    [w0,`moru: Everybody is so quiet here. At home there are eleven hundred people breathing. I am having to do it all myself.`],
    [$=>on($,'garden'),`moru: This one is lazy. This one is a show-off. This one is dead, but it is not knowing yet, so we are being kind.`],
    [$=>on($,'galley'),`moru: The old man is giving me a small bowl. I am looking at him. He is giving me the pot.`],
    [$=>f($,'ac'),`moru: Ada is wrapped in my second-best shawl, for the voyage. The best one is for arriving.`],
    [w0,`moru: You are walking like somebody with a stone in the shoe. Sit. Tell me the stone.`],[w0,`moru: I am saying good night to the walls. Nobody else was doing it.`]]};
export {SAY,POST};
export async function chat($,w){const l=SAY[w];for(const[i,[when,t]]of l.entries()){const k=`ab-${w}-${i}`;if(!$.has(k)&&when($)){$.set(k);return tell($,t)}}const r=l.filter(q=>q[0]===w0);return tell($,r[$.next('ab-'+w,r.map((_,i)=>i))][1])}
import {spots as Seat} from './flight.js';import * as Berth from './berth.js';
// The list for one of them, on whichever ship you’ve got
const posts=w=>Berth.split()?POST[w].map((q,i)=>Berth.POST[w]?.[i]||q):POST[w];
export const spots={ship($,p){Berth.spots($,p);if(!$.has('dockdone')||!$.has('fireout')||$.has('leaving')&&!$.has('act2'))return;p('bench',4,6,'The workbench',$=>$.ui.bench?.());Seat.ship($,p);for(const w of $.S.bench||[])if(POST[w]&&!owed($,w)){const q=post($,w);p(w,q[0],q[1],q[4],async $=>$.has('act2')?(await import('./talks.js')).sit($,w):chat($,w))}}};
