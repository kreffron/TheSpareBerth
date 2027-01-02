// What's at stake with the crew. Two things.
//  1. Terms. The four who join in Act 2 come aboard gladly, or plainly, or under protest, depending on what you did on their world (Neve's are in neve.js).
//  2. Leaving. Somebody who has stopped trusting you says so (creed.js, "a word"). If it comes to it a second time, or they think badly enough of you,
//     there's a bag by the ramp. You can still say something true. If you don't, or you leave port without trying, they go.
//     Never before they've seen one world through with you, never once Brendan's Rest has begun, and never more than two in a game.
//     Whoever went is on the dock at Secunda. It's bigger than a quarrel, and they say so.
import {tell} from './kit.js';import {chill} from './character.js';import {doneOf} from './leave.js';
const NAME={juno:'Juno',tomas:'Tomas',neve:'Neve',caldis:'Caldis',ledger:'Ledger',cass:'Cass',moru:'Moru'},AT={juno:[11,3],tomas:[4,6],neve:[7,12],caldis:[13,12],ledger:[3,3],cass:[16,14],moru:[20,13]};
const aboard=($,c)=>$.S.crew.includes(c)||($.S.bench||[]).includes(c),likes=($,c)=>$.S.likes?.[c]||0;

// ---------- terms ----------
export const TERMS={
  caldis:$=>$.has('pp-tell')?'good':$.has('pp-cover')?'poor':'fair',
  ledger:$=>$.has('om-off')?'good':$.has('om-farm')?'fair':'poor',
  cass:$=>$.has('tn-earth')?'good':$.has('tn-league')?'poor':'fair',
  moru:$=>$.has('ha-law')&&$.has('me-land')?'good':$.has('ha-sums')?'poor':'fair'};
const WHEN={caldis:'pp-done',ledger:'om-done',cass:'tn-done',moru:'br-done'};
const WELCOME={
  caldis:{good:`caldis!: You told them. Four thousand people, and you told them. I've waited a long time to be on a side that I didn't have to apologize for.`,
    poor:`caldis!: You covered it up very well, Captain. I've seen it done worse by professionals. I'll come. I'd like it understood that I'm coming for the ship.`},
  ledger:{good:`ledger!: Nobody owns the rain. I have written that down. I find that I should like to see what else you do.`,
    poor:`ledger!: You gave the key to one man. I have known a number of keys. I will come with you, and I will keep a second set of books.`},
  cass:{good:`cass!: "As equals," sir. You said it to them, and they wrote it down. I'd follow that anywhere. Permission to say so.`,
    poor:`cass!: You put my town in with Landfall, sir. I'll serve. I want it noted that I asked for a transfer, and that there wasn't anywhere to transfer to.`},
  moru:{good:`moru!: You are keeping the law, and you are landing them. I am coming with you. I am not needing to be asked twice.`,
    poor:`moru!: You are being right about the sums. I am coming, because the door is open now and somebody is having to go through it. I am not yet liking you.`}};
export const termsOf=($,c)=>['good','fair','poor'].find(k=>$.has(`terms-${c}-${k}`))||null;
// Called as a scene ends. The first time one of the four is aboard, it's settled how
export async function settle($){if(!$.has('act2'))return;const J=$.S.joined||={};for(const c of['juno','tomas','neve'])if(aboard($,c)&&J[c]===undefined)J[c]=0;
  // Not when they come aboard, but once their own world's been settled: it's what you did there that they're judging. (Until 1.70 it was asked too soon, and the answer was always the same.)
  for(const c in TERMS){if(!aboard($,c))continue;if(J[c]===undefined)J[c]=doneOf($.S);if(termsOf($,c)||!$.has(WHEN[c]))continue;const t=TERMS[c]($),n=likes($,c),k=t==='good'?n<0?'fair':'good':t==='poor'?n>=10?'fair':'poor':n>=9?'good':n<0?'poor':'fair';$.set(`terms-${c}-${k}`);
    if(k==='good'){$.like(c,3,1);await tell($,WELCOME[c].good);$.ui.note?.(`${NAME[c]} has come aboard gladly`)}else if(k==='poor'){$.like(c,-2,1);await tell($,WELCOME[c].poor);chill($,c,6)}}
  for(const c in NAME)if(aboard($,c)&&likes($,c)<=-4)strike($,c)}

// ---------- leaving ----------
export const gone=(S,c)=>(S.gone||[]).includes(c);
export const canGo=($,c)=>$.has('act2')&&!$.has('ac')&&!$.has('br')&&aboard($,c)&&($.S.walked||0)<2&&!$.has('stay-'+c)&&doneOf($.S)>(($.S.joined||{})[c]??99)&&(likes($,c)<=-3||$.has('rift-stood-'+c));
// They've had nothing to say to you twice now, or they think badly enough of you
export function strike($,c){if(!$.has('bag-'+c)&&canGo($,c)){$.set('bag-'+c);$.ui.note?.(`${NAME[c]} has packed a bag. It’s by the ramp`)}}
export const packing=$=>Object.keys(BAG).filter(c=>$.has('bag-'+c)&&!$.has('stay-'+c)&&!$.has('gone-'+c)&&aboard($,c));
export function spots($,p){for(const c of packing($))p('bag-'+c,AT[c][0],AT[c][1],`${NAME[c]}, with a bag`,bag(c))}
const BAG={
  juno:{open:`There's a kit bag by the ramp. It's been packed the way you pack when you've done it a lot.
      juno!: I said I'd come as far as I could stand. This is it. This is as far.
      juno!: Say something true, and I'll put it back under the bunk. I'm not asking for nice.`,ask:'She’s got her coat on. She hasn’t done it up.',
    own:['“I’ve been wrong, and you told me, and I didn’t listen. I’m listening.”',`juno!: …Right.
      She kicks the bag under the bench with the side of her boot.
      juno!: You're on the washing-up. For a month.`],
    talk:['“We’re nearly there, Juno. Don’t get off before the end.”',`juno!: That's not an answer. It's a good reason, though. I'll take a good reason. For now.`,`juno!: That's what he used to say. "Nearly there."`],
    gone:`Juno goes down the ramp with the bag on her shoulder. She counts you all past, out of habit. She gets to the end, and she's one short, and it's her.`,
    back:`juno!: Don't. I'm not back for you. There's half a world in that queue, and I can lift things.
      juno!: …I kept the fare. I'll want it stamped.`},
  tomas:{open:`Tomas has the kettle in a box. It's the first thing he'd pack.
      tomas!: I followed a bad order once, my dear, for two years. I promised myself that I'd notice sooner the next time.
      tomas!: I've noticed. I'd like very much to be talked out of it.`,ask:'He’s holding the box the way you’d hold somebody else’s baby.',
    own:['“You noticed right. I’ve been turning into the man you’re thinking of. Help me not to.”',`tomas!: Oh, my dear. That's all I wanted.
      He unpacks the kettle. He has to look for somewhere to put the box.`],
    talk:['“The ship doesn’t run without you, Tomas. You know it doesn’t.”',`tomas!: That's true, and it's flattery, and I'm going to let it work. Put the kettle on.`,`tomas!: It'll run. I've written it all down. It's in the drawer with the fuses.`],
    gone:`Tomas shakes hands with everybody, twice. He's labeled the fuses. The last one says: "This one was you. Mind it."`,
    back:`tomas!: I heard that the lanes were closing, and I thought: well, I know a little about that.
      tomas!: I'm not staying, my dear. I'm only here until it's mended.`},
  neve:{open:`Neve isn't packing. She never unpacked. She's sitting on the bag.
      neve!: I've left a lot of places. You get a feel for the day before. It's today.
      neve!: You get one go. Don't be charming.`,ask:'She’s looking at the airlock, not at you.',
    own:['“I’ve made you keep things you didn’t want to keep. I won’t ask again.”',`neve!: …That's the one.
      She gets off the bag. She doesn't unpack it. She puts it where she can see it.`],
    talk:['“Where would you go? There isn’t anywhere that isn’t this.”',`neve!: That's a horrible thing to say to somebody. It's true, though. All right. One more world.`,`neve!: There's always somewhere. It's the only thing I'm good at.`],
    gone:`You don't see Neve go. There's a space where the bag was, and somebody's put your cabin door straight.`,
    back:`neve!: I was passing. I wasn't. I saw the queue, and I thought, I know how to open a gate.
      neve!: We're not all right. We're just here.`},
  caldis:{open:`Caldis has one glove on, and his sword across his knees. Neve has given it back to him. That ought to worry you.
      caldis!: I have been on a great many sides, Captain. I can tell when one of them has stopped deserving to win. There's a smell.
      caldis!: Tell me that I'm wrong. I should so like to be.`,ask:'He hasn’t made a joke yet. You keep waiting for it.',
    own:['“You’re not wrong. I’d sooner be told by you than find out from the wreckage.”',`caldis!: Good heavens. Humility. I shall have to sit down.
      He is sitting down. He takes the glove off, and puts it with the other one.`],
    talk:['“You wanted to win once, on a side that was worth it. It’s still this one.”',`caldis!: It may be. I'll stay until I can tell. That's a longer commitment than my engagement was.`,`caldis!: It was. That's the trouble with sides, Captain. They move, and you're left standing where one used to be.`],
    gone:`Caldis bows to each of you, and lowest to whoever's cooking. He goes down the ramp whistling, which he only does when he minds.`,
    back:`caldis!: I find that I couldn't stay away. It's most annoying.
      caldis!: Don't read anything into it, Captain. I'm here for everybody else.`},
  ledger:{open:`Ledger has put its pencils in the box, points down.
      ledger!: I came with you until the count was finished. Then I found another reason. I have looked for a third, and I have not found it.
      ledger!: If you have one, I should be glad to write it down.`,ask:'It has taken its hat off. You’ve never seen it do that indoors.',
    own:['“Then stay to keep the count on me. Somebody ought to.”',`ledger!: That is a reason. It is not a comfortable one. I will take it.
      It takes the pencils out again, one at a time, and sharpens the first.`],
    talk:['“There are more names to come, Ledger. You know there are.”',`ledger!: There are. I had hoped that you would not say so. I will stay for them.`,`ledger!: There are. I do not wish to be standing next to the reason for them.`],
    gone:`Ledger leaves its hat on the hook. It says that a hat is for people who are going somewhere they will be seen.`,
    back:`ledger!: I have been counting this queue. Somebody ought to.
      ledger!: I will stand with you while I do it. That is all that it means.`},
  cass:{open:`Cass is at attention by the ramp, with his kit at his feet and the clarinet case on top.
      cass!: Sir. I request to be relieved.
      cass!: I swore to something. I don't think it's here anymore, sir. I'd be glad to be told where it's gone.`,ask:'He’s looking at a point just over your shoulder.',
    own:['“It’s gone because I put it down. Help me pick it up, Patrolman.”',`cass!: Sir. …Yes, sir.
      He doesn't move for a moment. Then he picks up the kit, and carries it back in, in step.`],
    talk:['“Request denied. I need you at your post.”',`cass!: Sir. That's an order I can follow, sir. I'd only like it logged that I asked.`,`cass!: With respect, sir, you aren't properly in my chain of command. I looked it up.`],
    gone:`Cass salutes, and holds it until the ramp's shut. You can hear the clarinet for a while, from the dock. It's a march. He's playing it slowly.`,
    back:`cass!: Reporting, sir. Not to you, sir. To this.
      cass!: I'll take your orders while it lasts.`},
  moru:{open:`Moru is standing in the airlock. She isn't going out of it, and she isn't coming in.
      moru!: I am keeping doors open. You are closing them. I am not knowing which of us is on the wrong ship.
      moru!: I am asking you to tell me.`,ask:'She has one hand flat on the frame.',
    own:['“I’ve been closing them. Stand there and stop me.”',`moru!: Yes. I am doing that.
      She comes in, and she leaves the inner door open behind her. Nobody shuts it for the rest of the day.`],
    talk:['“A ship has to close its doors, Moru, or there’s no air.”',`moru!: That is true. I am not liking it. I am staying, and I am watching the doors.`,`moru!: That is what they are all saying. It is why I am having a hinge and no door.`],
    gone:`Moru goes out, and she doesn't close the airlock behind her. You have to do it yourself.`,
    back:`moru!: The door here is being very big, and nobody is keeping it. I am keeping it.
      moru!: You may be standing next to me.`}};
export {BAG};
const bag=c=>async $=>{const B=BAG[c];await $.ui.fx?.('private',c);await tell($,B.open);
  const a=await $.ask(B.ask,[{id:'own',text:B.own[0]},{id:'talk',text:B.talk[0],skill:'persuasion',dc:15},{id:'let',text:'Say nothing.'}]);
  if(a.id==='own'){await tell($,B.own[1]);$.like(c,3,1);$.set('stay-'+c)}else if(a.id==='talk'&&a.ok){await tell($,B.talk[1]);$.like(c,1,1);$.set('stay-'+c)}else{if(a.id==='talk')await tell($,B.talk[2]);await go($,c)}
  await $.ui.fx?.('private');await $.ui.refresh?.()};
async function go($,c){const S=$.S;if((S.walked||0)>=2){$.set('stay-'+c);return tell($,`${NAME[c]} looks at the ramp, and then at how few of you are left. The bag goes back where it came from. Nobody says anything about it.`)}await tell($,BAG[c].gone);S.crew=S.crew.filter(x=>x!==c);S.bench=(S.bench||[]).filter(x=>x!==c);(S.gone||=[]).push(c);S.walked=(S.walked||0)+1;$.set('gone-'+c);$.muster(false);$.ui.note?.(`${NAME[c]} has left the ship`)}
// Leaving port with a bag still by the ramp: nobody waits to be asked twice
export async function parting($){for(const c of packing($))await go($,c)}
// ---------- Secunda ----------
const find=(w,k)=>[...w.story,...w.story.flatMap(c=>c.parts||[])].find(c=>c.f===k);
// Whoever went is on the dock at Secunda, and comes back aboard without being asked and without making it up
export async function back($){const S=$.S;if(!S.gone?.length)return;for(const w of[...S.gone]){S.gone=S.gone.filter(x=>x!==w);(S.bench||=[]).push(w);$.set('back-'+w);await tell($,`${NAME[w]} is on the dock, ${w==='ledger'?'with no hat':'with the bag'}.`,BAG[w].back);chill($,w,6)}$.muster(false)}
/* worlds.js calls this once every world is loaded: this file can't import Secunda itself, or the files load in a ring */
export function wire(S3){const c=find(S3,'a3-land');if(!c)throw new Error('No chapter a3-land');if(c.wired)return;c.wired=true;const run=c.run;c.run=async $=>{if(await run?.($)===false)return false;await back($)}}
