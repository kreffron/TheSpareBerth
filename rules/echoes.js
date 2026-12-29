// What people remember. The small things you did, coming back to you through somebody you'd forgotten to expect;
// and the five powers, who have been keeping count as well.
import {tell,choose,aboard,crew} from './kit.js';
import {battle} from './tern2.js';
import {of,warm,cold,best,friends} from './standing.js';
import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {S3} from './ring.js';import {C} from './chicago.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
// Something more to say at a chapter that's already written: before it starts, or once it's done
function at(w,k,o){const c=[...w.story,...w.story.flatMap(c=>c.parts||[]),...Object.values(w.sides).flatMap(s=>s.steps.flatMap(q=>[q,...(q.parts||[])]))].find(c=>c.f===k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{if(o.first)await o.first($);if(await run?.($)===false)return false;if(o.last)await o.last($)}}
const say=($,...t)=>{const l=t.filter(Boolean);return l.length?tell($,...l):null};

// ---------- Secunda: people turning up ----------
at(S3,'a3-soup',{last:$=>say($,f($,'an-socks')&&`He's hitched up his habit, to get at the big pot. He's wearing a pair of socks. They're orange, and they don't match, and you know exactly where he got them.
   anselm: They are not beautiful. But I have not had cold feet since March.`)});
at(S3,'po-tern',{first:$=>say($,
 f($,'tn-paid')&&`una: Before I forget. Ragna says that I'm to give you this.
   It's an envelope, with a hundred and twenty marks in it. She's written on the front: YOU OVERPAID. I HAVE NOT SLEPT.`,
 f($,'tn-count')&&`una: Ragna sends her regards. She says that she's counted the harbor money again, and you were right, and she'll thank you not to mention it.`,
 f($,'tn-kept')&&`una: And there's this, from Magnus.
   It's a very small cheese. You knock on it. It isn't wood.
   una: He says that you're to have the first one that's real.`,
 any($,'ck-ate','ck-said','ck-shared','ck-tie')&&`una: They've had the cake contest again. There was flour. There were nineteen cakes on the table, and for a minute nobody would touch them. They only wanted to look.`)});
at(S3,'a3-d1',{last:$=>f($,'d1-open')?say($,f($,'ea-edda')&&`There's a very old lady, near the front of the rope, in a lace collar. She's pulling harder than anybody.
   edda: I told them it was only the summers. Is it true that you're going? To the real one?
   edda: Then you'll want to look out for the buses. They never stop where they say they will.`,f($,'tr-name')&&`Something the size of a shoebox rolls up, and bumps your foot. It's a tea tray. It goes *bip*, twice.
   halb: That's Gerald. He's been elected to something.`):null});
at(S3,'a3-d2',{last:$=>f($,'d2-open')?say($,f($,'cs-swap')&&`There are two men on the far side, with a spade each. They're arguing about whose root it is.
   tully: It came up on *my* side.
   perrin: It's got my worms in it.
   nasrin: They've been like this since they swapped houses. They've never been so happy.`):null});
at(S3,'a3-lobby',{first:$=>say($,f($,'wi-good')&&`There's a cup of tea waiting for you at the top of the steps. It's hot. There's a label tied to the handle. It says, STAND BY.`)});
at(S3,'a3-coup',{first:$=>say($,f($,'un-lamp')&&`Every light on the way to the Lane Hall has gone out. All but one. It's in a window, on the Long Mile: a green lamp, turned right up.
   You run by it. It's enough to see your feet by.`),last:$=>say($,any($,'end-reform','end-charter')&&f($,'vo-asked')&&`Voll's looking at you, over Rask's shoulder.
   voll: You asked me what happened the morning after. I've been thinking about it ever since. I'd only ever got as far as the night.`,f($,'la-tomas')&&`wilf: It ought to have come apart, you know. The ring. About an hour ago.
   tomas: I moved the load about.
   wilf: I know. I put it in the book. I put, "Asked nicely."`)});

// ---------- the powers, on the Long Mile ----------
// They've all been keeping count of you. Before they say what they want, they say what they think.
at(S3,'po-vane',{first:$=>say($,warm($,'protectorate')?`Every man in the line comes to attention as you go by. It goes rattling down the street ahead of you.
   vane: At ease. They've read your file. They passed it round. I'm told that there was some cheering.`:cold($,'protectorate')?`Nobody salutes. There's a poster on the wall, with a drawing on it. It's got your nose.
   vane: I had them take down the other four. I thought we might leave you one.`:null)});
at(S3,'po-rask',{first:$=>say($,warm($,'landfall')?`Somebody's shouted your name. There are forty of them round you before you've reached the bandstand, and they all want to know if it's true about the barn.
   voll: Let them breathe. That's the Captain. That's the one who —
   He runs out. He shakes your hand instead. He's got a grip like a vice.`:cold($,'landfall')?`The drumming stops when you walk up. A girl with a rifle spits, and it's not very near you, but it's nearer than it needed to be.
   voll: We know whose side you were on. Say what you've come to say.`:null)});
at(S3,'po-dray',{first:$=>say($,warm($,'dray')?`There's a clean cup on the table, with a saucer. She turns it the right way up when she sees you.
   drayman: You've been fair to the company. I don't get to say that to many people. I've written it down, so that I'll believe it later.`:cold($,'dray')?`The man by the door has a folder with your name on it. It's about as thick as a brick.
   drayman: Damage to the ore dock. Loss of bonds, thirty-one. One pump. Do you know what you've cost us, Captain?
   juno: Not enough.`:null)});
at(S3,'po-tern',{last:$=>say($,warm($,'meliora')?`Somebody's holding an umbrella over you. It isn't raining. It's a very tall woman, in white, and she looks as though she hasn't slept.
   solheim: Captain. They asked if anybody from Meliora would vouch for you. I found that I'd stood up.
   solheim: We can turn the scrubbers over to the dark piece in an hour. It isn't authorized. I'm going to go and do it now, before I'm asked if it is.`:cold($,'meliora')?`There's a tall woman, in white, on the opposite pavement. She sees you. She crosses the road, away from you, and she goes on looking back over her shoulder until she walks into a tree.
   ledger: That was Director Solheim. She has sent me a bill. It is for weather.`:null)});
at(S3,'a3-guns',{last:$=>{const k=best($);return of($,k)>=1?say($,{protectorate:`You find out later that it was Vane's sergeant who'd moved first. He'd got his hand on the lever before the little girl was halfway across. "I'd read about you, sir," he says. "I thought that you'd want it open."`,dray:`You find out later that Rusk's was the first door to be unlocked. She'd done it herself, before anybody'd said a word. She's put it down as a ventilation test.`,landfall:`You find out later that it was Landfall who'd gone first. There were six of them, with their shoulders to the ramp, and nobody had given an order. "It's what the Captain'd do," one of them had said. They'd had a bit of an argument about it.`,meliora:`You find out later that there'd been a sixth ship. It was a long white one, right at the end. The door had been open since six that morning. There was a card on it, in very neat writing. PLEASE COME IN. NO FORMS.`,oyelaran:`You find out later who'd held the other ships back, to make room. There's a man in Traffic with a pencil. He'd been shouting out names since dawn.`}[k]):null}});
at(S3,'a3-session',{last:$=>{const n=friends($);return say($,n.length>=3&&`Una's leaning on the rail, next to you. She's looking at the hands.
   una: That's company people, over there. And that's Landfall. They're sitting in the same row.
   una: You didn't do that today. You did that one at a time.`,!n.length&&`Una's leaning on the rail, next to you.
   una: You haven't got a lot of friends up there, Captain. They didn't vote for you. They voted for it.
   una: That's a good deal harder to get. I should be quite proud.`)}});

// ---------- Chicago ----------
at(C,'ci-winnie',{last:$=>{const t=f($,'pg-know')?'We do know how they work.':f($,'pg-law')?'It does not say who.':f($,'pg-risk')?'It could finish us as well. We have thought about that. We are coming anyway.':null;return say($,t&&`She's turned the second page over, to see if the *k* had gone through. There's something on the back. It's in pencil, in very square capitals, and it wasn't there when she posted it.`,t&&(f($,'pg-know')?`winnie: "We do know how they work."
   ledger!: The Captain said it, in the kitchen. It seemed to be the answer. I thought that it ought to travel with the question.`:f($,'pg-law')?`winnie: "It doesn't say who."
   ledger!: Somebody said it, in the kitchen. I thought that it ought to travel with the letter. It is only four words. They are quite heavy.`:`winnie: "It could finish us as well. We've thought about that. We're coming anyway."
   ledger!: The Captain said the first part. The rest is my own. I hope that it was in order.`),t&&`She reads it again. She folds it up along the old creases. She puts it in her hat.`)}});
at(C,'rd-boat',{first:$=>say($,f($,'ci-post')&&`Somebody's been at the sea wall with a brush. The letters are six feet high, and they're still wet. SOMEBODY WROTE BACK.
   lupe: That was my mom. She borrowed a ladder.`,f($,'ci-berth')&&`Somebody's nailed an old cupboard door to the post where your ship's tied up. BERTH 1, it says. RESERVED.
   lupe: You asked for a berth. I never got to give anybody one.`,f($,'ci-mask')&&`kidc: Hey. Hey, Captain. Here.
   It's your mask. He's kept it in his hat.
   kidc: I only used it twice. I saved you half.`)});
at(C,'ci-river',{first:$=>say($,f($,'na-light')&&`You come down State Street in the dark, and it isn't dark. There's a light at the end of it, up high, blue and gold. It's one bulb, in one church, and the doors are open.
   Half the street's walking by it.`),last:$=>say($,f($,'na-both')&&`One of the guards who's put his gun down is singing, under his breath, to keep his teeth from chattering. He's got a lovely voice.
   card!: Ah! There you are. How's the chest?`)});
at(C,'ci-lungs',{last:$=>say($,any($,'rd-boats')&&`Out on the lake, through the round window, there's a string of small lights. It's coming round behind the bright one. There are about two hundred of them, and one of them's a bathtub.`,f($,'ev-true')&&`cass: Still frightened, sir?
   You say that you are.
   cass: Oh, good. So am I. I'd have been worried if it was only me.`,f($,'ev-thanks')&&`tomas: You said that you'd had a very good crew.
   caldis: He's leaking again.
   tomas: It's the oil.`,f($,'ev-juno')&&`juno: You asked what I'd say. If it was me that had to say it.
   She's rolling her shoulders, one and then the other.
   juno: I'd say, whoever's got hold of it, we've all got to be able to get our hands on it. So. Let's go and get our hands on it.`)});
at(C,'ci-last',{last:$=>say($,any($,'el-valve','el-come')&&`Rosemary coughs. She's holding a very small brass screw, between finger and thumb.
   sub: These'd be yours, dear. There are nine of them. One off each.
   whit: Those are my… What do they do?
   sub: They let you come back up.`)});
at(C,'ci-steps',{first:$=>say($,f($,'rd-beds')&&`They've started carrying people up. There are two hundred cots in the church, and every corner's been folded square. They're putting them in as they come: brass buttons, apron, brass buttons. Nobody's asked for a line down the middle.`,f($,'rd-bell-on')&&`You can still hear the bell. Somebody ought to go and tell him. He's been at it for three hours.
   nurseb!: I've told him. He says that he's got his second wind.`)});
at(C,'ci-answer',{first:$=>say($,f($,'rd-joke')&&`Somebody's put the mayor's joke up on a poster, by the ticket window. Somebody else has corrected the ending.`,f($,'oy-fleet')&&`There's a new line on the big board, right at the top. ARRIVED, it says: thirty-one ships. Somebody with very neat handwriting has put them in order.`)});
at(C,'ci-dunes',{first:async $=>{if($.S.place!=='dunes')await $.move('dunes',4,8);await say($,any($,'lo-all','lo-juno')&&`Benny's got a jar. He's carried it all the way, on his knees. It's full of quarters, and there's a bit of paper round every one, with a name on it.
   benny: It's four hundred and eleven dollars. It's the street. They all chipped in. And I went to pay it off, and there wasn't anybody at the desk.
   juno: So what're you going to do with it?
   benny: Give it back, I guess. It's gonna take me a year.`,f($,'ra-ride')&&`motor: Look left.
   Everybody on the whole beach looks left.
   motor: Ha! Forty years.`,f($,'rd-kids')&&`The admiral's fleet is in. He's counting them off along the water's edge, with his hat on straight. He's got to a hundred and ninety-nine, and he won't sit down.
   Splash. It's the bathtub.
   kidc: Two hundred. Okay. Now we can eat.`,f($,'cass-dele')&&crew($,'cass')&&`Cass has brought the clarinet. He plays it badly. He's playing something that you've heard him hum, on watch, and never got to the end of.
   cass: It's one of Dele's, sir. He used to make the little ones do it with spoons.`)}});

// ---------- the powers, in Act 2: somebody's been sent ----------
// One visit from each of them. What they've come for depends on what you've done to them.
T.cast({writ:['Mr. Tolliver, from Dray','clerk'],solheim:['Director Solheim','solheim']});B.cast({solheim:['Director Solheim','solheim'],warrant:['Lieutenant Sharma, of the patrol','cop'],gorse:['Gorse, from Landfall','landfall-f']});
T.side('send1','Somebody from the Company',$=>f($,'tn-houses')&&(warm($,'dray')||cold($,'dray')),[{f:'sn-1',at:['strand',8,12,$=>warm($,'dray')?'A crate, with a man from Dray on it':'A man from Dray, with a very long document'],who:[['writ',8,13,3]],
 text:$=>f($,'sn-gift')?'Dray Consolidated has sent you a set of shields, and a man to see that you signed for them.':f($,'sn-paid')?'Dray sent a man to take the ship. You paid him to go home. He was very relieved.':'Dray sent a man to take the ship. He\'s gone home without it.',run:async $=>{
  if(warm($,'dray')){await tell($,`writ: Captain? Compliments of the Overseer. She says that you've been reasonable. I've never had to deliver that before. I wasn't sure how to say it.
    He gets down off the crate. It's full of straw, and there's a set of rock shields in it, the good ones, the ones that they keep for the rescue crews.
    writ: She says to tell you there isn't an invoice. I did ask. Twice.
    juno: What's the catch?
    writ: I looked for one of those as well.`);$.perk('sp');$.set('sn-gift');return}
  await tell($,`writ: Captain? Tolliver. Recoveries. It's nothing personal.
    It runs to twelve pages. Your ship's on the front, with the number that she cost, and then a much bigger number.
    writ: In respect of the ore dock. And thirty-one bonds. And there's a pump. I'm to take possession of the vessel, and I'm to do it nicely.
    He looks at the *Spare Berth*. He looks at the sea, which has got ice in it.
    writ: I don't actually know how to drive one.`);
  const a=await choose($,'His shoes are wet through. He\'s come eleven days to do this.',{
   pay:['"What would it take for you not to have found us?" (150 marks)',`writ: That's not… I'm not allowed…
     He thinks about the eleven days. He thinks about the eleven days back.
     writ: You were very hard to find.`,{if:($.S.money||0)>=150,set:'sn-paid'}],
   read:['"Page six. You\'ve charged us for the air that those people breathed while they were being rescued."','',{skill:'lore',dc:17,win:`He turns to page six. He reads it with his finger.
     writ: That's… Oh. Oh, that isn't very nice, is it?
     He tears it out. Then he sees that page seven follows on from it, and he tears that out as well. By the time he's finished, it's a cover sheet.`,lose:`writ: Yes, sir. Item forty. It's itemized.
     He's got two large friends on the jetty. They've been looking at their watches.`,won:'sn-torn',like:['juno',2]}],
   juno:['Look at Juno.',`juno: Tolliver. You were on the bond desk. On Three.
     writ: …Miss Abara?
     juno: You gave my Imani a boiled sweet. When I was signing hers. You couldn't look at me.
     It's a while before he says anything. The wind's got hold of his twelve pages, and he lets it.
     writ: I couldn't find you. I looked everywhere.`,{if:aboard($,'juno'),set:'sn-torn',like:['juno',4]}]});
  if(f($,'sn-paid'))$.pay(-150);else if(!f($,'sn-torn')){await battle($,[['enforcer',10,12,'Recovery Agent Stubbs'],['trooper',12,11,'Recovery Agent 1'],['trooper',9,9,'Recovery Agent 2'],['gunner',14,12,'Recovery Agent 3'],['drone',12,8,'Company Drone']],{scale:.7,goal:{type:"leader",text:"Stubbs is the only one on commission. Put him down."}},`You wake up in your own bunk. There's a note on the blanket. "Couldn't get it started," it says. "Sorry about your eye. T. Tolliver."`)}
  $.stand('dray',1)}}]);
T.side('send2','A Dry Coat',$=>f($,'tn-kettle')&&(warm($,'landfall')||cold($,'landfall')),[{f:'sn-2',at:['mile',12,9,$=>warm($,'landfall')?'A cairn, with a hat on it':'A cairn, with a wire on it'],
 text:$=>f($,'sn-hut')?'Landfall leaves dry coats on the White Mile, for whoever needs one. They\'ve started leaving yours by name.':'Landfall had left you something on the White Mile. You found it first.',run:async $=>{
  if(warm($,'landfall')){await tell($,`It's a heap of stones, as high as your waist. There's a flat one, on the top, and under it there's a tin. It's got matches in it, and chocolate, and four dry coats rolled up as tight as sausages.
    The card's been written by somebody who presses hard. FOR THE CAPTAIN FROM THE BARN. TURN THE HAT ROUND IF YOU'VE USED IT AND WE'LL FILL IT UP.
    neve: They've put my size.`);$.perk('kits');$.set('sn-hut');return}
  await tell($,`It's a heap of stones, as high as your waist. It's got a wire round it, about as thick as a hair. It goes off under the snow to something square.
    There's a card. TRAITORS THIS WAY, it says, with an arrow.
    neve: That's Landfall's. That's how I'd do it. No. I'd have done the wire white.`);
  const a=await choose($,'Neve\'s lying on her front in the snow. She\'s got her tongue between her teeth.',{
   cut:['Let her work.','',{skill:'sleight',dc:18,win:`It takes her four minutes. She sits up with it in her lap. It's a tin of beans, with a clock in it.
     neve: They've not even… There's nothing *in* it. It's only the bang. They wanted us to jump.
     She thinks about that. She turns the card over, and writes on the back, NICE KNOT, and puts it all back as it was.`,lose:`It goes off. It's mostly snow. When it stops coming down, there are six of them standing round the edge of it, looking rather surprised that it worked.`,won:'sn-knot',like:['neve',3]}],
   leave:['Leave a coat under the top stone, and go round.',`It's your second-best one. You leave the matches, too.
     When you come back that way, the wire's gone. So has the coat. The card's still there. Somebody has crossed out TRAITORS. They haven't thought of what to put instead.`,{set:'sn-knot',like:['moru',2]}]});
  if(!f($,'sn-knot'))await battle($,[['raider',15,7,'Landfall Scout 1'],['raider',10,6,'Landfall Scout 2'],['trooper',17,10,'Landfall Rifle 1'],['trooper',9,12,'Landfall Rifle 2'],['burner',16,12,'Landfall Welder']],{scale:.7,goal:{type:"stop",text:"That one’s seen you, and he’s off to tell somebody. Stop him."}},`You wake up under a pile of coats. "You'll live," says somebody. "We didn't think that you'd be so old."`);
  $.stand('landfall',1)}}]);
B.side('send3','The Lieutenant Regrets',$=>f($,'br-land')&&(warm($,'protectorate')||cold($,'protectorate')),[{f:'sn-3',at:['stair',9,12,$=>warm($,'protectorate')?'An officer, looking for somebody to salute':'An officer, with a warrant'],who:[['warrant',8,12,1.4]],
 text:$=>f($,'sn-pass')?'You\'ve got a letter of safe conduct. It\'s signed by a commander, and it\'s got tea on it.':'The patrol had a warrant for you. Lieutenant Sharma seems to have dropped it in the sea.',run:async $=>{
  if(warm($,'protectorate')){await tell($,`warrant: Captain! Lieutenant Sharma, sir, off the cutter. I'm to give you this, and I'm to say that Commander Vane says that it isn't much.
    It's a letter of safe conduct, with a seal on it, and a ring where somebody's put down a mug.
    warrant: There's nobody left to honor it, really. But there are a good many of us who would.`);$.set('sn-pass');$.perk('rests');return}
  await tell($,`warrant: Captain. Lieutenant Sharma. I've a warrant here for your arrest. It's for… There's quite a lot of it, sir.
    She holds it out at arm's length. She's about twenty-three. There's a queue of sick people going past, behind her, up two hundred steps, and she keeps having to move her elbow.
    warrant: I'm to bring you back to Secunda. It says "forthwith."`);
  const a=await choose($,'An old man on two sticks has stopped, next to her, to get his breath. She\'s given him her arm without noticing.',{
   after:['"After we\'ve got them all up the steps."',`warrant: I… Yes. Obviously. After that.
     It takes till dark. She carries a gramophone, two babies, and a man called Osric's teeth. When she comes to look for the warrant, it's not in her pocket.
     warrant: I must have put it down.
     She's looking at the sea.`,{set:'sn-sea',like:['moru',3]}],
   cass:['Cass salutes. "On whose signature, ma\'am?"',`She looks. She turns it over.
     warrant: It's a stamp. It's just… It's a stamp. There isn't anybody's name.
     cass: I had eleven of those, ma'am. I answered every one. I found out that there wasn't anybody at the other end.
     She folds it up small. She folds it till it won't fold any more.`,{if:aboard($,'cass'),set:'sn-sea',like:['cass',4]}],
   run:['"You\'d have to catch us."',`warrant: …Is that a no, sir?
     neve: I'd take it as one.
     The officer sighs. She blows a whistle. She does seem genuinely sorry about it.`,{like:['neve',1]}]});
  if(!f($,'sn-sea'))await battle($,[['trooper',14,6,'Marine 1'],['trooper',11,5,'Marine 2'],['enforcer',13,4,'Marine Sergeant'],['spotter',15,3,'Marine Lookout'],['mender',12,3,'Marine Medic']],{scale:.68,goal:{type:"leader",who_:"Marine Sergeant",text:"Put the sergeant down, and they’ll have to think for themselves."}},`You wake up on the jetty, with your boots off. "I'll put that you got away," says the lieutenant. "I'd rather you did. You're bleeding on my form."`);
  $.stand('protectorate',1)}}]);
B.side('send4','Something for the Garden',$=>f($,'br-door')&&(warm($,'meliora')||cold($,'meliora')),[{f:'sn-4',at:['orchard',14,3,$=>warm($,'meliora')?'A very tall woman, with a flowerpot':'A very tall woman, with an invoice'],who:[['solheim',15,3,-1.5]],
 text:$=>f($,'sn-pot')?'Director Solheim has given the monks a tree. It\'s the first thing she\'s ever given away. She\'s written to ask how it is.':'Director Solheim came to charge you for the rain. She stayed for lunch.',run:async $=>{
  if(warm($,'meliora')){await tell($,`solheim: I had to sign for it. I'd never seen the form. There isn't a box for why.
    It's a cutting, four inches high, with two leaves on it, and it's leaning towards Moru.
    solheim: It's off the oldest one. It ought to clean the air for about sixty people. I thought… You've got rather more than that. But I thought that it'd be a start.
    moru!: It is a very good start. What is it called?
    solheim: It's got a number.
    moru!: No.
    solheim: …No. I suppose that it hasn't.`);$.set('sn-pot');$.perk('mk');return}
  await tell($,`solheim: Captain. I'm here in respect of the rain.
    She's got an invoice. It's on very good paper. The wind keeps turning it over for her.
    solheim: You've cost us a planet. I've been asked to put a figure on it. I've been on a boat for eight days, putting a figure on it, and I can't get it to come out.
    She sits down under an apple tree, rather suddenly. One of the bees has settled on her cuff.`);
  await choose($,'She\'s watching it as if nobody\'d ever told her that they moved.',{
   figure:['"What have you got so far?"',`solheim: Four hundred million. And then I had to put in what they grew on it. And then I had to put in who'd eaten it.
     solheim: It's a minus number. It's been a minus number the whole time. We ought to have been paying them.`,{set:'sn-sum',like:['ledger',3]}],
   apple:['Give her an apple.',`She looks for somewhere to put the invoice. In the end she folds it into a sort of cup, and puts the core in it.
     solheim: Is there a charge for these?
     moru!: You could wash up.`,{set:'sn-sum',like:['moru',3]}]});
  $.stand('meliora',2)}}]);

// ---------- signs of the Common Air ----------
// "Nobody's refused air, water or a berth." Every world's got it written down somewhere. No two of them have kept it the same way.
L.thing('prom','airsign',12,3,'A very small notice, in a gold frame','pp-below',$=>tell($,`It's beside the fountain, at about the height of a child. AIR IS PROVIDED WITH THE COMPLIMENTS OF THE HOUSE.
   There's a line under it, in smaller letters. You have to bend down. THIRD CLASS IS REQUESTED TO USE THE DECK BELOW.
   neve: There isn't a deck below. There's just pipes.`));
O2.thing('terrace','airsign',18,6,'The rain bill, nailed to a post','om-ledger',$=>tell($,`It's a printed form. AIR: NO CHARGE. It's quite proud of it. It's got a box round it.
   And then: LIGHT, FOR THE USE OF. RAIN, FOR THE USE OF. SOIL, HIRE OF. BEES, LOAN OF, TWO. There's a total at the bottom, and somebody's worked it out in pencil, to see how old they'll be.
   A hundred and sixty-one.`));
T.thing('skerry','airsign',13,8,'A slate, hung up by the pump','tn-houses',$=>tell($,`It's chalk. It gets wiped every night. BIRK: ONE TANK SPARE. GUDRUN: HALF, AND A BLANKET. MAGNUS: NONE, SORRY. Then it goes on for a while, and right at the bottom, in different writing: MAGNUS, THERE'S ONE ON YOUR STEP. DON'T MAKE A FUSS.
   Nobody's signed that one.`));
B.thing('door','airsign',17,11,'The Rule, cut into the stone','br-door',$=>tell($,`There used to be forty rules. You can see where they were. They've been chiseled off, one at a time, by a great many different hands, over two hundred years.
   There's a date by each gap. The last one that went was NO GOATS.
   There's one left. It's worn so smooth that you have to read it with your fingers. LET THEM IN.`));
S3.thing('arrivals','airsign',14,10,'A chart of collar settings','a3-land',$=>tell($,`RESIDENTS: FIVE. VISITORS: THREE. PERSONS IN A QUEUE: TWO.
   There's a picture of a smiling lady, breathing in through her nose. BREATHE LESS, she's saying. FEEL MORE.
   Somebody's drawn a mustache on her. Somebody else has drawn her an extra tank.`));
C.thing('loop','airsign',26,8,'A post, with a slot in it','ci-loop',$=>tell($,`ONE HOUR: ONE DOLLAR. The paint's thick. You can see that there's something underneath, where the damp's got in. You pick at it with your thumbnail.
   PUBLIC AIR, it says. FREE. PLEASE DO NOT WASTE. CITY OF CHICAGO, 2311.
   juno: It used to be free.
   juno: Somebody had to come round with a brush. Somebody stood here, and painted over it.`));
