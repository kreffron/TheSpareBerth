// What happens between one place and the next. One thing on every journey, until there’s nothing left that hasn’t happened.
import {tell,choose,aboard} from './kit.js';import {battle} from './tern2.js';import {fly} from './flight.js';import {L} from './extra1.js';import {rng} from './engine.js';
const f=($,...x)=>$.has(...x);
L.cast({skip:['The skipper of the Ninepence',null],hats:['A man in a hat',null],bargel:['A girl off the ore barge','hand2'],barge:['The radio, and sixty barges',null],bait:['Somebody on a yacht',null],bargeb:['A boy off the ore barge','jonas']});
// [id, when, what]
export const WAY=[
 // ---------- a tug that’s run out of clean air ----------
 ['tug',()=>true,async $=>{await tell($,`On the second day there's a tapping on the radio. It isn't a voice. It's somebody hitting a microphone with a spoon.
   skip: …hear me? This is the *Ninepence*. Tug. Three of us. Our scrubber's gone. We've been taking it in turns to breathe.
   tomas!: They'll want a filter. A Number Four. We've got one.
   juno!: We've got *one*, Tomas.`,`She's a very small tug. Her name's been painted by somebody who ran out of room, so the last two letters are round the corner.`);
  await choose($,'It\'s five more days to anywhere. You\'d get there, without a spare. You\'d just have to be lucky.',{give:['"Give them the filter."',`Tomas goes across with it himself. He's gone for an hour. He comes back with a jar of pickled eggs, and a look on his face.
     tomas!: There's a lad of nine over there. He's been holding his breath on the odd numbers. It was a *game*, they told him.
     Nobody complains about the air for the rest of the trip. It does get a bit thick.`,{lean:'m2',like:['tomas',3],set:'way-gave'}],
   tow:['"Get a line on her. They can all come and breathe in here."',`It takes nine days, and not five. There are three more for supper. The boy sleeps in the gun locker, because he's asked to.
     At the far end, their skipper shakes your hand for so long that you have to sit down.
     skip: I'd stopped calling, you know. That was only Billy, with the spoon.`,{lean:'d2',like:['moru',2],set:'way-tow'}],
   sell:['"We\'ve got a Number Four. What have you got?"',`There's a silence. You can hear three people looking at one another.
     skip: There's sixty marks. And there's my watch.
     They send it across in a sock. Neve picks it out of the airlock. She doesn't look at you. She winds it, and she puts it on the shelf over the table, where everybody can hear it.`,{lean:'w1',like:['neve',-2],set:'way-watch'}]});if(f($,'way-watch'))$.pay(60)}],
 // ---------- somebody wants paying ----------
 ['toll',()=>true,async $=>{await tell($,`There are three boats across the lane. They've got lamps, and hats.
   hats: Good morning! This lane's now under management. It's forty marks a head.
   juno!: Whose management?
   hats: …Ours.
   neve!: Those aren't Company hats. They've *made* those hats.`);
  const a=await choose($,'They\'ve got a gun each. One of them\'s pointing the wrong way.',{run:['"Hold on to something."',''],
   talk:['"May I see your license?"','',{skill:'persuasion',dc:16,win:`hats: Our what?
     "For the lane. It'll be a green one. It's got a duck on it."
     There's a lot of whispering. You can hear drawers.
     hats: …Could you come back on Thursday?
     You tell them that you'll have to put it in the book. They let you through. One of them salutes.`,lose:`hats: Ha! There isn't a duck. My brother's got one, and it's a *swan*.
     It costs you a hundred and twenty marks. They do give you a receipt. It's very nicely done.`,won:'way-duck',lean:'w1'}],
   pay:['"Here. What do you need it for?"',`hats: What?
     "The money. What's it for?"
     Nobody says anything. Then a different voice comes on, and it's about sixteen.
     hats: The mine shut. They gave us the boats instead of the wages.
     You send across a hundred and twenty. Neve puts in a ham. When you look back, they've moved two of the boats out of the way, and they're waving with the hats.`,{lean:'m2',like:['neve',3],set:'way-ham'}]});
  if(a.id==='run'){const o=await fly($,'meter');if(o?.home)await tell($,`hats: That's not *fair!*`);else{$.pay(-Math.min($.S.money||0,120));await tell($,`You end up paying. They're very decent about it. One of them comes over with some tape.`)}}else if(a.id==='pay'||!f($,'way-duck'))$.pay(-Math.min($.S.money||0,120))}],
 // ---------- the lights go ----------
 ['dark',()=>true,async $=>{await tell($,`Everything stops.
   It isn't a bang. It's a sort of sigh. The lights go down to nothing, and then there isn't a hum anymore. You'd never noticed that there was a hum.
   tomas!: Nobody move. It's all right. It's the main relay. It's *only* the main relay.
   juno!: How long?
   tomas!: Four hours. I'll want somebody to hold the torch, and not to talk to me.`,`So there you all are, at the long table, in the dark. Somebody's found the one candle. It says HAPPY 60TH on the side.`);
  await choose($,'You can hear everybody trying not to breathe too much.',{story:['"Somebody tell a story. A true one."',`It goes round. Neve tells one about a sack of buttons. Juno's is four words long. ${aboard($,'caldis')?`Caldis tells one with a duchess in it, and he stops halfway, and he says that he's just understood it. `:''}${aboard($,'ledger')?`Ledger says that he hasn't got any stories. He's only got everything that ever happened to him, in order. They make him start at the beginning. `:''}${aboard($,'cass')?`Cass does the Post Eleven weather for the third of March. It's surprisingly good. `:''}
     When the lights come on, there's a groan. Nobody'd got to the end.`,{lean:'p2',like:['neve',2],set:'way-story'}],
   sing:['Start humming. Somebody\'ll know it.',`It takes about a minute. Then there's a bit of tune, coming up through the deck, from under the engine. It's Tomas. He's doing the low part. He's got a spanner in his teeth.
     Nobody's any good. It's the sort of song where that helps.`,{lean:'m1',like:['tomas',2],set:'way-sing'}],
   torch:['Go down and hold the torch.',`You hold it for three hours and fifty minutes. You don't talk. He says "left a bit" eleven times.
     When she starts up, he puts his hand flat on her casing, and he keeps it there.
     tomas!: Thank you. People do *talk*, you see. They can't help it.`,{lean:'d1',like:['tomas',4],set:'way-torch'}]});$.rest(true)}],
 // ---------- a very old boat ----------
 ['boat',()=>true,async $=>{await tell($,`It's a lifeboat. It's got no lights on, and it's turning over, very slowly. There's frost on the inside of the window.
   neve!: How long's it been out here?
   ${aboard($,'ledger')?`ledger!: The pattern of the hull was discontinued a hundred and four years ago.`:`tomas!: They stopped making those before my grandfather was born.`}
   There's one person in it. He's sitting up straight. He's got his best jacket on. On the wall, he's scratched a line for every day, and he's crossed them off in sevens. There are a hundred and sixty.`,`Under that, he's written: IF FOUND. I AM MATEO SANDOVAL, COOK. THERE WERE NINE OF US AND I WAS THE LAST SO I DID THE WASHING UP.`);
  await choose($,'There are nine bowls. They\'re all clean. They\'re in a stack, by size.',{words:['Say something for him. Out loud.',`You haven't got a book. You say what you can remember of it. ${aboard($,'moru')?'Moru knows the rest. She\'s got it in a language that he might have had. ':'Tomas knows some of the rest, and it turns out that Juno does, too. '}You say his name. You say "and the other eight", because he'd want you to.
     Then you let him go on, the way he'd been going. You leave a light in the window.`,{lean:'m2',like:['moru',2],set:'way-words'}],
   home:['"He\'s been out here long enough. Bring him in."',`He rides in the hold. Tomas makes the box. Somebody puts the bowls in with him, and Juno goes back, and takes one out again, and puts it on your own shelf, with the others.
     There's a chapel at the next port. The sister there writes his name in a book. She asks what he did.
     "He did the washing up," you say. She writes that down as well.`,{lean:'d2',like:['cass',2],set:'way-home'}],
   log:['"Write it all down. Somebody\'ll have been wondering."',`It takes Neve all night. She does all hundred and sixty days. Mostly they're about soup.
     You post it at the next port, with a hundred years' worth of stamps. It says, TO ANYBODY CALLED SANDOVAL.`,{lean:'h1',like:['neve',2],set:'way-log'}]})}],
 // ---------- have you got a captain? ----------
 ['wed',()=>true,async $=>{await tell($,`There's an ore barge alongside, and it's flashing a lamp at you. It's flashing the same four words, over and over.
   juno!: "Have you got a…" Captain. "Have you got a captain." *They* must have a captain. Who's driving?
   There are two of them in the airlock. She's got a clean collar on. He's got a clean everything.
   bargel: We'd like to get married, please. Our captain won't do it.
   bargeb: He's her dad.`);
  await choose($,'They\'re holding hands. They\'ve both got grease under their nails. It\'s the same grease.',{witness:['"I can\'t marry you. You do that yourselves. I can stand here while you say it."',`They hadn't thought of that. They look at one another, and they both go red.
     They say it. It isn't long. Neither of them gets a word wrong. You ask if there's anybody else who ought to hear it, and there's a cough on the barge's radio.
     "I heard," it says. "…Say it again. I wasn't recording."`,{lean:'p1',like:['juno',1],set:'way-vows'}],
   dad:['"Go and get him. I\'ll talk to him first."','',{skill:'insight',dc:16,win:`He's enormous. He stands in your galley with his hat in his hands.
     You ask him what's wrong with the boy.
     "Nothing," he says. "There's nothing wrong with him. She'll go, that's all. There's only the two of us."
     tomas!: It's an ore barge, my dear chap. It's half a mile long. Has it only got the one cabin?
     He thinks about it. You can see him moving furniture.`,lose:`He's enormous. He stands in your galley, and he doesn't say a word for ten minutes, and he eats all of the biscuits.
     Then he says, "No." And then he goes back, and he does it himself, over the loudspeaker, crying so much that they have to ask him to repeat the names.`,won:'way-dad',lean:'m1'}],
   wait:['"Have you asked him why?"',`They haven't. They'd just shouted. It was a week ago, and since then they've all been leaving one another notes.
     bargel: He'll say no.
     "Then you'll know why he said it."
     They go off, not very fast. Two days later there's a lamp, a long way astern. It says, THURSDAY. HE'S BAKING.`,{lean:'h1',like:['moru',1],set:'way-notes'}]});await tell($,`There's cake. It's mostly raisins. They've sent over the bottom half, because the top half's got them on it.`)}],
 // ---------- everybody’s going the other way ----------
 ['convoy',()=>true,async $=>{await tell($,`You have to stop. There's something across the lane, and it goes on for as far as you can see. It's barges. There are sixty of them, nose to tail, and there isn't a light on any of them.
   neve!: Who *are* they?
   There's washing on the masts. There are children in the windows. One of them waves, and then they've all seen you, and it goes all the way down the line.
   barge: Sorry, *Spare Berth!* We'll be about nine hours! Mind the end one, it hasn't got any brakes!`);
  await choose($,'They can\'t see where they\'re going. They\'re doing it by shouting.',{lamp:['Put every lamp you\'ve got on, and stand in the turning.',`You hang there for nine hours, lit up like a shop. They come up out of the dark, one after another. They go round you, and they each ring a bell.
     By the end, everybody's in the cockpit. Nobody'd said to come. There's a man on the last barge, with a very small baby, and he's holding it up so that it can see.`,{lean:'m2',like:['juno',2],set:'way-lamp'}],
   lead:['"Tell them to follow us. We\'re going back a bit."',`It's a day and a half, the wrong way, with sixty barges behind you like ducks. You take them round the ice, and through the narrow bit, and out to where they can see the beacon.
     tomas!: That's a day and a half's fuel.
     tomas!: No, I'm not complaining. I'm writing it down because I want to look at it.`,{lean:'d2',like:['tomas',2],set:'way-lead'}],
   through:['"There\'s a gap. Take it."','',{skill:'piloting',dc:17,win:`You go between the thirty-first and the thirty-second. There's about a yard in it. There's cheering, on both sides. Somebody throws a hat.`,lose:`You go between the thirty-first and most of the thirty-second.
     Nobody's hurt. It costs you a railing, and you've got somebody's washing. It takes a week to find out whose.`,lean:'w1',set:'way-gap'}]})}],
 // ---------- the same words, and somebody else saying them ----------
 ['snare',$=>f($,'way-tug'),async $=>{await tell($,`bait: …anybody? We're out of air. There are children. Please. We're out of air.
   It's a yacht, this time. She's drifting. Her lights are going on and off.
   juno!: She's drifting very *straight*.
   neve!: Somebody's reading that. It's written down. I'd know. I've written them.
   Nobody says anything. It might be. That's how it works. It might always be.`);
  const a=await choose($,'It\'s the oldest rule there is. You\'d be a different ship, if you didn\'t stop.',{ask:['"*Spare Berth*, coming alongside. How old are the children?"',`It's a long time before it answers.
     bait: …Seven?
     "All of them?"
     juno!: I'll get my coat.
     You open the lock to them anyway. You just aren't standing in front of it with the soup.`,{lean:'h1',like:['neve',2],set:'way-wise'}],
   go:['"We stop. We always stop. Get your guns, and get the soup on."',`tomas!: Both?
     "Both."
     The lock opens. There aren't any children in it.`,{lean:'m1',like:['tomas',2]}],
   shoot:['"Put one across her bow."',`Juno puts it so close that it takes off the varnish. All of the yacht's lights come on, at once. There's a good deal of shouting, and none of it sounds like children. They come across anyway. They've paid for the boat.`,{lean:'s1',like:['juno',2],set:'way-wise'}]});
  await battle($,[['raider',13,8,'Wrecker 1'],['raider',14,9,'Wrecker 2'],['gunner',9,8,'Wrecker Gunner'],['rogue',12,10,'Man With a Script'],['trooper',9,6,'Wrecker 3'],['mender',7,8,'Wrecker Medic']],{scale:f($,'way-wise')?.62:.72,goal:{type:"leader",who_:"Man With a Script",text:"He’s the one who wrote it down. Put him down, and nobody’ll know their lines."}},`You wake up on the deck. They've gone. They've taken the good kettle, and they've left the soup on.`);
  await tell($,`There are people on the yacht. They're locked in the pantry. There are eleven of them, and they'd stopped, too, when they heard it.
   An old man takes hold of your sleeve.
   "We thought that nobody'd come," he says. "After that. We thought, who's going to stop, now, for anybody?"`,a.id==='shoot'?`juno!: We nearly didn't.
   juno!: I'm only saying.`:`tomas!: Well. There's soup.`);$.pay(140);$.find();$.set('way-eleven')}]];
// They don’t come in the same order twice: each game deals them out for itself, the first time that you go anywhere
export function dealt(seed){const r=rng(seed*31+7),l=WAY.map(w=>w[0]);for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
export const next=$=>{const S=$.S;S.wayseed??=1+Math.floor($.r()*1e6);const l=dealt(S.wayseed);return l.map(id=>WAY.find(w=>w[0]===id)).find(([id,when])=>!f($,'way-'+id)&&when($))};
export async function onTheWay($){const w=next($);if(!w)return false;$.set('way-'+w[0]);await w[2]($);await $.ui.refresh?.();return true}
