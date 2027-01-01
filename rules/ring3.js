// More of Secunda: the piece that’s dark, and two small jobs.
import {tell,choose,chat,crew,aboard,known} from './kit.js';
import {battle} from './tern2.js';
import {S3} from './ring.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
const after=(w,k,...l)=>w.story.splice(w.story.findIndex(c=>c.f===k)+1,0,...l);export {after};
S3.cast({mia:['A girl who can count','kc1'],grumm:['Mr. Grumm, shoes','n-grumm'],celli:['Ottilie, with a cello','n-celli']});
S3.door('residence','dark',25,6,'The dark piece',[1,7],'a3-page',$=>tell($,`At the end of the hall there's a gray door, with a chair against it.`));S3.door('dark','residence',0,7,'Back into the light',[24,6]);
after(S3,'a3-page',
{f:'a3-chair',id:'chair',at:['residence',22,7,'A chair, up against a door'],who:[['maren',21,6,1.4]],goal:'Maren\'s stopped in the hall. She\'s looking at a chair.',run:async $=>{
  await tell($,`maren: Before we go anywhere, there's something that I haven't told you. I haven't told anybody.
   maren: When I turned that part off, we got them all out. We counted. Eleven thousand, two hundred and six went in, and eleven thousand and two hundred came out.
   juno?: Six short.
   maren: We looked for a week. And then, one night, there was somebody on the intercom. From inside.
   maren: It said, "Maren, dear, let me in. It's cold." It was polite. It was *my voice*.`);
  await tell($,`You can see Juno's hand go to her belt.
   neve!: Captain. It was on that ship. The *Candlemas*. It was on that ship, and we welded it shut.
   tomas!: They go where the air's running out. They don't want us. They want what we're breathing.
   maren: There are six people in there. I've sat in the kitchen for eleven weeks, and I've listened to it ask.`);
  await choose($,'It\'s quite a small chair.',{nay:['"No. You put it there. You move it."',`She looks at it for a long time. It takes her both hands. It's only a kitchen chair.
     It leaves four marks on the floor. She stands on one of them.`,{set:'ch-hers',like:['juno',2],lean:'s1'}],move:['Move the chair.',`maren: I should come. I ought to come.
     moru!: You should put the kettle on. There will be six.`,{set:'ch-move',like:['moru',3]}],
    ask:['"What else does it say?"',`maren: It does my husband. He's been dead for twelve years. It has his cough.
     The tap's running. There isn't anything under it.`,{set:'ch-ask',like:['neve',2]}]})}},
{f:'a3-dark',goal:'Get the lights back on. There are three breakers, and it\'s dark, and you aren\'t alone.',need:3,parts:[
  {f:'dk-a',at:['dark',7,3,'The first breaker, in a hat shop'],run:async $=>{await $.ui.fx?.('echo','hush');await tell($,`Your lamp makes a small room, and the small room moves when you do.
     A street. The trees in the tubs have all died standing up. The shops still have their signs out. OPEN, says the hat shop.
     There are heads in the window. Nine of them.`);
     await choose($,'The breaker\'s at the back. You\'ll have to walk past them.',{count:['Count them again on the way out.',`Eight.
       neve: I hate this.`,{like:['neve',1]}],
      no:['Don\'t count them.',`You pull the switch. One lamp comes on, a long way down the street. It's yellow, and it's no bigger than a star.
       You don't look at the window.`]})}},
  {f:'dk-b',at:['dark',17,11,'The second breaker, by a telephone'],run:async $=>{await tell($,`On the corner, the receiver of a public telephone's hanging down by its wire.
     The receiver's talking.
     mt: …said I'd only be a minute. I'd only be a minute. Captain? I've found the breaker. It's just down here.
     Tomas is right behind you. He has his hand over his own mouth.`);
     await choose($,'It\'s got him almost perfectly. It\'s only that it doesn\'t know when to stop for breath.',{hang:['Hang up.',`*Click.*
       There are nine other telephones on this street. They all start to ring.`,{like:['tomas',2]}],
      talk:['Pick it up. "Who did you used to be?"',`It doesn't say anything for a while.
       mc: Please. We're still in here.
       mc: Cold.
       It isn't anyone's voice, that one. You don't think it's used it before.`,{set:'dk-talk',like:['moru',3]}]})}},
  {f:'dk-c',at:['dark',26,4,'The third breaker, at the bottom of some stairs'],run:async $=>{await tell($,`Little coats, on little pegs. There's chalk on the wall, too: a long row of lines, in fives.
     There are children singing, down there. It's quiet, and a bit flat.
     juno!: That's them. That isn't us. That's not anybody that we know. That's really —
     neve: How do you know?
     juno: They've got the words wrong. It never gets the words wrong.`);
     await tell($,`Behind a mattress, behind a door, there's one teacher, and five kids, and a tank with a sock tied round the valve.
     mia: What's seven times eight?
     It takes you a second.
     mia: Miss! They got it right! They had to think about it!`);$.set('dk-kids')}}],
  run:async $=>{$.set('a3-dark');await $.move('dark',9,7);await tell($,`The lights come on one after another, all the way up the street, fast.`)}},
{f:'a3-voices',id:'voices',at:['dark',15,7,'All of them, standing politely in the road'],who:[['twelve',19,6,-1.5],['mj',21,8,-1.5],['mt',11,8,1.5],['mn',8,6,1.4],['my',22,5,-1.4],['mc',13,3,.2]],goal:'The lights are on. You wish they weren\'t.',run:async $=>{
  await tell($,`They're standing in the street, with too many places to bend. One's in a hat.
   They aren't doing anything. They've just got their heads on one side.
   mj: Stay where I can hear you.
   mn: Seal it. Seal it. Seal it.
   my: What do *you* want.`);
  if(f($,'dk-talk'))await tell($,`mc: …Cold.`);
  const a=await choose($,'The kids are behind you. There\'s a full tank on Tomas\'s back. Every one of those faces is turned toward it.',{air:['Take the tank off. Put it down in the road. Open it.','',{skill:'insight',dc:f($,'dk-talk')?16:21,win:`It hisses. They come down off the roofs without any noise, and they get round it, in a ring.
     They don't take it. One of them's got its hands out.
     Something happens to the places where their faces go. They stop looking for anybody else's.
     tomas: That's all that it was. That's all that it ever was. They'd run out. Whoever they were. They'd run out, and they never knew they could stop.
     When the tank's empty, there's only some frost, in the shape of a great many hands. They're all open.`,lose:`It hisses. They all come down at once.
     They don't want to share.`,won:'vo-air'}],
    stay:['Take your own mask off. Go and sit down with them.',`It's cold. It's like sitting down in a stream. They've all come round. You've got one breath, and you use it. You tell them your name, and what you had for breakfast.
     There's a hand on your sleeve, and then another.
     tomas: Now! Now! Get that tank open! Slowly!
     When you can see again, there's frost all down your arm. It's in the shape of fingers. They're all quite small.`,{if:known($,'p'),tag:'Known for putting people first',lean:'p3',set:'vo-air',like:['moru',4]}],
    run:['"Everybody hold your breath. Now walk."',`You walk. You've got a child's hand in each of yours, and you're squeezing it, one, two, three.
     You're ten yards from the door when somebody sneezes.
     It's Ledger. It hasn't got a nose.`,{like:['ledger',1]}],
    fight:['"Juno. The one in the hat."',`juno: That one’s down.`,{like:['juno',2]}]});
  if(!f($,'vo-air'))await battle($,[['stalker',19,6,'The Twelfth'],['stalker',21,9,'Echo 1'],['stalker',13,3,'Echo 2'],['stalker',10,10,'Echo 3'],['stalker',23,5,'Echo 4'],['stalker',18,11,'Echo 5']],{scale:.74,goal:{type:"reach",need:3,text:"Don’t stop to fight them. Get three of you to the far door, with the children."}},`"What's nine times six?" says a small voice. You tell it. "Oh, good," it says.`);
  await tell($,`Maren's in the doorway. She's in Moru's boots.
   You can see her lips going. She gets to six, and she stops, and she does it again.
   mia: Are you the Resident? You've got my mum's letter. She wrote you nine.
   maren: Yes. I have them all. I'm so sorry. I read every one.
   maren: Shall we go and answer it?`);$.pay(120);$.find()}});
// ---------- small jobs ----------
S3.side('spoken','Is He Spoken For?',['a3-soup'],[
 {f:'sk-1',at:['arrivals',8,2,'Mrs. Pruett, straightening her cardigan'],who:[['pruett',8,1,0]],if:$=>aboard($,'ledger'),text:'Mrs. Pruett would like to have tea with Ledger. She\'s filled in a form about it. So has he.',run:async $=>{await tell($,`pruett: Your friend. The tall one, with the printer. Does he, would you say, have *hobbies*?
   ledger!: I have forms.
   All of his lights have gone the color of a sunset.
   pruett: So have I, dear. So have I.
   Neither of them's got the right form for what comes next.`);
   await choose($,'They\'re both looking at you.',{form:['"Ledger. Print her a new one."',`He thinks. He goes *chunk*.
     It's a small form, with one box on it. It says TEA? and there's room for a tick.
     pruett: …In triplicate?
     ledger!: Naturally.`,{set:'sk-form',like:['ledger',4]}],talk:['"You could just ask her."',`ledger!: Without anything in writing?
     ledger!: Mrs. Pruett. Would you care for some tea.
     pruett: Oh! It's *Beryl*.`,{set:'sk-talk',like:['ledger',3]}]})}},
 {f:'sk-2',at:['long',20,12,'Two cups of tea, and a great deal of paper'],wait:$=>f($,'a3-page'),who:[['pruett',21,13,-1]],text:$=>f($,'sk-form')?'There\'s a filing cabinet, in the back of the tea shop on the Long Parade. There\'s one form in it. Nobody\'s ticked it, and nobody\'s thrown it away.':'Ledger went for tea. He held the cup for two hours. Then he told Mrs. Pruett no, and he told her why.',run:async $=>{await tell($,`They've been here for two hours. He's shown her how he indexes. She's shown him how she does her sevens.
   pruett: He doesn't drink it. He just holds it, so that I'm not on my own.
   ledger!: It is warm. I did not know that one was allowed simply to hold it.
   pruett: I've got forty-one years till my pension. I thought I might take up travel.
   ledger!: Mrs. Pruett. I have to say something. I have ruled a line above it, so that you will know where it starts.
   ledger!: I was built to count what is missing. It is the whole of what I am for. If I sat here every day, I would begin to count you.
   ledger!: I would know, to the hour, how long you had. I would not be able to stop. I do not think that it would be kind.`);await choose($,'She\'s put her cup down on the saucer, exactly in the middle.',{write:['"You could write to each other."',`ledger!: Correspondence. Yes. One may count letters. They do not mind it.
     pruett: I'll put the date at the top, dear. So that you can.`,{like:['ledger',2]}],go:['Say nothing. It\'s theirs.',`pruett: I know how long I've got, you silly article. I count it myself. Everybody does.
     pruett: I'll keep the other cup out. It's no trouble. It's only a cup.
     He doesn't go back. Twice, in the week after, he asks you whether the tea shop's still open.`,{like:['ledger',1]}]});$.pay(40)}}]);
S3.side('shoes','A Pair of Sensible Shoes',['a3-voices'],[
 {f:'so-1',at:['dark',11,9,'A man, taking the shutters off a shoe shop'],who:[['grumm',12,9,-1.5]],text:'Mr. Grumm had the shoe shop in the dark piece. Maren Achterberg turned his lights off. She remembers his name.',run:async $=>{await tell($,`grumm: Eleven weeks! Eleven weeks in a corridor. My wife's sister snores. I'll tell you what I'd say to that woman, if she'd got the nerve to come down here.
   He has a list. It's quite long.
   grumm: I'd say… She came to see us, you know. The day that it went off. She stood just there. She hadn't got a coat on. She said, "Mr. Grumm, I'm sorry about the brown brogues."
   grumm: I'd had them in the window. She'd been looking at them.`);
   await choose($,'He\'s turned over the list. He\'s looking at the back of it.',{shoes:['"She hasn\'t got any shoes."',`grumm: What? What do you mean, she hasn't got any…
     He goes into the back. You can hear boxes.`,{set:'so-told',like:['moru',2]}],list:['"Do you want to read it to her?"',`grumm: Yes! …Yes. I'll need to put a tie on.
     When he comes out, he's got a tie, and the list, and a box.`,{like:['juno',2]}]})}},
 {f:'so-2',at:['residence',15,8,'Mr. Grumm, on one knee'],who:[['grumm',16,8,-1.5],['maren',14,8,1.5]],text:'They\'re brown brogues, a five and a half. He\'d had them put by. He read her the whole list first, and he charged her for the shoes.',run:async $=>{await tell($,`He read her the list. All of it. She stood there, and she said, "Yes," and "Yes, I did," and "I'm sorry," in all the right places.
   It didn't help. You could see it not helping. He got to the end, and he looked at the back of the paper, in case there was any more.
   grumm: You've got a high instep. I'd noticed. You'll want the laces crossed under.
   maren: Mr. Grumm, I can't possibly —
   grumm: Foot.
   She gives him her foot.`);await tell($,`She walks up the hall in them, and she walks back. They squeak.
   maren: They're lovely. They're just as nice as I'd thought.
   grumm: They're fourteen marks. I'll take it now.
   She finds it. He counts it, and he writes her out a receipt.
   grumm: I'd thought that I'd feel different, once you'd said it. I've the same list. I'll keep it by.
   He shuts the box. He goes home the long way, past the corridor where he slept for eleven weeks.`);$.pay(60)}}]);
S3.talk('dark','celli',20,8,-1.5,'Ottilie, with a cello','a3-voices',chat('xcel',`celli: It has a wonderful echo. Sorry. That was in poor taste.`,`celli: I'm doing requests. Somebody asked for *anything that isn't a lullaby*.`));
after(S3,'a3-voices',{f:'a3-guns',id:'ramp',at:['arrivals',4,8,'Eleven thousand people, and five closed doors'],who:[['voll',5,8,1.2],['drayman',10,8,-1.5],['vane',4,10,1.6],['halb',13,8,-1.4]],goal:'The crack\'s getting longer. They\'re all down at the docks, and nobody\'s opened a door.',run:async $=>{
  await tell($,`They've got prams. There's a man with a bath on his back.
   There are five ramps, and there's a line of guns at the bottom of every one. They're all pointing them at each other.
   voll: You open yours, Maddox, and I'll open mine.
   drayman: And have you walk off with my hull?
   vane: I'm ordered to hold this dock. I'm holding it.
   Overhead, something undoes itself, with a long rip.`);
  await tell($,`Mrs. Pruett's got up on her counter.
   pruett: Excuse me. Excuse me. Would whoever's next like to come forward, please?
   They're all looking at the ramps.
   And then the girl from the school lets go of her mother's hand. She walks out across the empty bit in the middle. She stops at the first gun.
   mia: Are you full?`);
  const a=await choose($,'Four captains have all looked at their boots.',{go:['Go and stand behind her.',`You just go and stand there. So does Juno. So does a man with a bath.
     halb: …No.
     halb: No, sweetheart. We've six hundred beds, and a pianist.
     halb: DOWN RAMP!`,{set:'gu-stand',like:['juno',3]}],
    law:['"It\'s the oldest law there is. You all swore it. Every one of you."',`moru: Whoever is out there.
     She isn't loud. It goes right to the back.
     vane: You let them in. God help me. It's on the badge.
     vane: Sergeant! Get those guns off my ramp! Somebody'll trip on them!`,{set:'gu-law',like:['moru',4]}],
    shame:['"Which one of you wants to be the last?"',`caldis: I've attended a number of balls. It's always the same. Nobody wants to be first. But I've seen men break their ankles so as not to be last.
     Three ramps come down at once. One of them lands on Voll's foot.`,{set:'gu-shame',like:['caldis',3]}]});
  await tell($,`
   They go up the Company's ramp, and they go up Landfall's. There's a boy with his father's boots on, and he has a birdcage in each hand.
   drayman: There's children in my cabin. There's jam.
   juno: You all right?
   drayman: Do you know how long it is since anybody asked me for a plate?
   It takes four hours. Afterward, it turns out that they'd all got on.`);
  await tell($,`There's a pot by the wall. It's still warm, and there's nobody stirring it.
   pruett: He's gone back up the Parade, dear. There were some who couldn't manage the stairs. He's been bringing them down two at a time, on a bread trolley.
   pruett: I did say. He said that it was a great nuisance, and he went.
   Overhead, the long rip starts again. This time it doesn't stop.
   tomas!: That's the fence gone. The doors will come down by themselves. Captain, the one at the top of the ramp —
   Moru's already running. You hadn't known that she could.`);
  await tell($,`It's coming down the way that the big ones do, slowly, as if there were all the time in the world. There's a bread trolley under it, with two old men on it, and it's stuck.
   anselm: Ah! Good. Take the front. It is the left wheel. It has opinions.
   He's on the far side, pushing. You pull. It comes through all at once, and the two old men with it, and the door takes the last foot.
   One of them's Dray, and the other's Landfall. They've got the same cough. They're holding on to each other's sleeves.
   There's a small round window in the door, and there's a face in the window. He isn't out of breath. He's looking at the trolley, to see that they're both on it.`);
  await tell($,`tomas!: It won't open. Not against that. Not till there's air on both sides of it again. That's what it's for.
   There's a grille, by the window. It crackles.
   anselm: So. There is one more. Frau Bitterli. She is ninety-one, and she will not leave the budgerigar, and I could not carry the three of us.
   anselm: I have said that I will come back and sit with her. One should not say it and then not.
   His bag's on the trolley, under the Landfall man's feet. He'd put it there himself, before he set off. He'd known which trip it was.`);
  await choose($,'He\'s waiting, politely, in case you\'ve got something to say.',{pot:['"What do I do about the pot?"',`anselm: Stir it. From the bottom. And do not let the Company's people salt it. They have heavy hands.
     anselm: The bowls go back to Mrs. Pruett. She has counted them.`,{set:'an-pot',like:['moru',3]}],
    stay:['"Brother. Stay at the window."',`anselm: I would like that very much. But she is by herself, and you are not.
     anselm: You have a full ship. It was always a good one. I knew it on Kestrel, when there were only the three of you, and the soup was worse.`,{set:'an-stay',like:['tomas',2]}],
    hand:['Put your hand on the glass.',`He looks at it. He puts his own against it, on the other side. It's a big hand. There's a burn on it, from the pot.
     anselm: There. That is quite enough of that.`,{set:'an-hand',lean:'p1',like:['moru',3]}]});
  await tell($,`anselm: Moru. You will want the bag. Everything is in it. I do not know where the scissors have got to.
   moru!: I am not wanting the bag.
   anselm: No. Take it anyway.
   anselm: It is nearly Vespers. There are two of us, so it can be sung properly. You will excuse me.
   He goes up the Parade. He doesn't hurry. You can see him as far as the tea shop, and then the lamps go out, one after another, all the way up.
   The grille stays on for a while. There's a thin old voice, and a deep one that can't keep to the tune. There's a budgerigar.
   Then it's only the noise like blowing across a bottle. And then it isn't that, either.`);
  await tell($,`Moru's picked up the bag. She's holding it the way that he did, by the one handle that's left.
   moru!: I am carrying it. I am not saying for how long.
   pruett: I've counted them on, dear. I'm two short. I've put both names in the book.
   vance: Nine hundred, on leeks. It doesn't work.
   Dr. Nwosu's picked up the pot. It takes both arms. She goes up the Company's ramp with it, and nobody asks her for a ticket.`);$.set('an-gone');
  await tell($,`There were five ramps, and only four of them came down. The fifth is Meliora's. You go and knock on it.
   hart!: Captain! I'm so sorry. We're Thursday week.
   Through the long window in the side, you can see six hundred beds, all made up, with a folded towel on each.
   you: There's nobody in them.
   hart!: No. They're reserved.
   She sails at ten past four. It's exactly the time that it said on the timetable.`,f($,'ha-boy')&&`A boy with no coat on has brought four of Meliora's air tanks up the dock, on a trolley. He says nobody'd scheduled them.`);
  if(f($,'vo-heard','ru-sand'))await tell($,`You pass Voll, and Overseer Maddox, sitting on the same crate. He's holding a baby. She's holding its hat.`);
  $.pay(100);$.stand('protectorate',1);$.stand('landfall',1)}});
// ---------- the chair ----------
S3.side('standby','Stand By',['a3-lanes'],[
 {f:'by-1',at:['lanes',19,10,'Wilf, asleep, with his eyes open'],who:[['wilf',20,10,-1.5]],text:'You took the chair in Secunda Control, so that Wilf could lie down for ten minutes. He slept for six hours.',run:async $=>{await tell($,`wilf: Stand by. Stand by. Stand by. Stand…
   He's saying it to a cup.
   ${f($,'cs-held')&&!f($,'cs-back')?'tomas!':'cass'}: When were you last relieved, Control?
   wilf: What's relieved?
   There are sixteen ships on the board and six arms, and every ship's been told that it's next.`);
   const a=await choose($,'It\'s an old chair. It\'s got a cushion on it that somebody\'s mum made.',{sit:['"Go and lie down. I\'ll take it."',`wilf: You can't. You've got to be qualified.
     He's asleep before he's got to the end of it. He's under the desk.`],later:['"Hold on a bit longer."',`wilf: Righto. Stand by.`]});if(a.id==='later')return false;
   const r=$.ui.play3?await $.ui.play3('standby'):{landed:12+Math.floor($.r()*5),lost:0};if(!r)return false;
   if(r.lost<=1)$.set('by-all');
   await tell($,r.lost<=1?`There's a sort of silence, and then every radio on the board goes at once. It's people saying thank you.
     vane!: Control, this is the fleet. Who *is* that?`:`Most of them didn't. Nobody's hit anybody. By the standards of this week, it's a triumph.`);
   await tell($,`wilf: …Stand by.`);$.like('cass',2);$.pay(80)}}]);
S3.thing('lanes','chairc',17,11,'The chair in Secunda Control','by-1',async $=>{const a=await choose($,'The board\'s lit up again. It\'s always lit up.',{sit:['Sit down.',''],no:['Not now.','']});if(a.id==='sit'&&$.ui.play3)await $.ui.play3('standby')});
after(S3,'a3-eve',{f:'a3-lobby',goal:'There\'s an hour till first bell, and everybody in Secunda wants a word. Hear three of them out.',need:3,parts:[
 {f:'lb-una',at:['chamber',6,9,'Una, saving a seat'],who:[['una',5,9,1.5],['nasrin',5,10,1.4]],run:async $=>{await tell($,`una: I'll tell you what's wrong with mine. Since nobody else will.
   una: It's slow. You put nineteen people in a room, and they'll take a week to agree on the biscuits. If there's a fire, you don't want us. You want somebody who shouts.
   nasrin: But we'd all still be there in a week.
   una: Yes. That's the good part.`);await choose($,'There\'s a hat on the seat next to her. She\'s saving it for somebody. You can\'t think who.',{fire:['"And if there is a fire?"',`una: Then somebody'll shout, and we'll all grumble, and we'll pick up a bucket. And afterward we'll have a meeting about the shouting.`,{like:['tomas',1]}],hat:['"Who\'s that for?"',`una: Whoever's late. There's always one.`,{like:['moru',2]}]})}},
 {f:'lb-vane',at:['chamber',19,3,'Commander Vane, folding a flag'],who:[['vane',19,2,0]],run:async $=>{await tell($,`vane: It's got moth. I've been carrying it about for twenty years, and I never opened it right out.
   vane: Here's what's wrong with mine. We got used to being thanked. You keep a light on for long enough, and you start to think it's *your* light.
   vane: If you kept us, then somebody'd have to be able to tell us to get out. And they'd have to be able to make it stick.`);await choose($,'You hold the other end. It\'s got a hole in it, right through the middle star.',{mend:['"It could be mended."',`vane: It could. You'd always be able to see where.
     vane: I believe that I'd rather you could.`,{like:['cass',2]}],keys:['"What if every world had a key?"',`vane: To what?
     you: To me.
     It makes him look about thirty.`,{like:['ledger',2]}]})}},
 {f:'lb-rusk',at:['chamber',23,8,'Overseer Maddox, doing sums on the back of a hymn sheet'],who:[['drayman',24,8,-1.5]],run:async $=>{await tell($,`drayman: You're going to vote against me. That's fine. I only want you to have the number.
   It's a big number. It's what it costs to keep nineteen worlds breathing for a day.
   drayman: Somebody's paid that. Every day. It wasn't you, and it wasn't the woman with the hat. Say what you like about us. Nobody ever suffocated in a profitable mine.
   juno: Nineteen did.
   She hasn't got to ask which nineteen.
   drayman: I looked them up. When I got the key. They're on page sixty. They're under *Losses*.`);await choose($,'She\'s looking at the pencil. She\'s got a neat hand.',{cap:['"What would it take, for you not to be able to do that again?"',`drayman: Somebody'd have to read the losses out. Every week. To my face.`,{like:['juno',3]}],num:['"Can we keep the number?"',`drayman: Why?
     you: Because they'll need it. Whoever wins.
     She's underlined it twice.`,{set:'lb-num',like:['ledger',2]}]})}},
 {f:'lb-voll',at:['chamber',14,12,'Captain Voll, on his own, in four hundred seats'],who:[['voll',14,13,3.1]],run:async $=>{await tell($,`voll: She'd have been twenty-two. Freya. She did the lamps, on Corrigan. She rang up, and she said they'd been told to conserve. And then she didn't ring up.
   voll: You want to know what's wrong with mine? *Nothing's* wrong with it. Nobody can let you down, if you never asked them for anything.
   He has his hand on the back of the next seat. He's patting it.`);await choose($,'Downstairs, they\'re opening the doors.',{sit:['Sit in the row behind him. Don\'t say anything.',`He goes on patting it. After a bit, he stops.
     voll: It's a terrible way to live. I wouldn't wish it on a dog.`,{set:'lb-voll2',like:['neve',3]}],name:['"There\'s a lady called Marit. She\'s got a bell with all of their names on it."',`voll: Has it got an F?
     It has. You remember that one, the hundred and fortieth. It had a nice tone.`,{if:f($,'mr-name'),set:'lb-voll2',like:['neve',4]}]})}}],
 run:async $=>{await tell($,`Somewhere under the seats, there's a boy going round with a broom, whistling. He's sweeping up eleven weeks of nothing.`)}});
// ---------- have you got room? ----------
after(S3,'a3-guns',{f:'a3-room',id:'frankie',at:['arrivals',7,8,'Somebody who isn\'t in any of the queues'],who:[['frankie',6,8,1.5]],goal:'They\'ve nearly all gone aboard. There\'s one person left, standing by your own ramp.',run:async $=>{const o=$.S.hero.origin;
  await tell($,`Somebody with a kitbag is reading the name on the side of your ship.
   frankie: The *Spare Berth*. You've got a nerve.
   You've had seven years to think of what to say. None of it's there.
   frankie: I wasn't going to ask. I only came down to see if it was true.`,
   o==='ground'?`frankie: You're still looking up. It's a ceiling. It's not going to rain.`:o==='vat'?`frankie: I'm still four minutes older than you.`:o==='synth'?`frankie: That's a new left hand. I'd have kept the old one.`:`frankie: You still duck. There's thirty feet up there, and you still duck.`);
  const a=await choose($,'It\'s not a big kitbag. It looks as if it might be everything.',{full:['"We weren\'t full."',`frankie: No.
     frankie: I could see in. You'd got the lamps lit. There were two bunks with nobody's coat on them, and I was across the room with my thumb on the button.
     frankie: You never put that in the letters. I kept on looking for it.`,{set:'fr-said',like:['juno',2]}],
    looked:['"I\'ve been looking for you."',`frankie: I know. I got the letters. I'd had about enough of you by the second one.
     frankie: You said you were sorry. You said there'd been a mistake. There wasn't a mistake. You'd got two empty bunks. I could see in.`],
    eaten:['"Have you eaten?"',`frankie: Don't. Don't you dare be nice to me.
     frankie: …No.
     frankie: You weren't full, you know. I could see in.`]});
  await tell($,`frankie: It was about a coat.
   You've got it on. There's a patch inside the left sleeve, in small stitches, and Frankie's looking at it.
   frankie: I was three days on that dock. I did two years of other people's shirts. And then I got on a raft, to come and give you a piece of my mind. There were seven of us, when we set off.
     you: I'm sorry.
   frankie: Everybody wants me to say it's all right. I'm not going to say it.`);
  await choose($,'You\'ve kept a berth empty for seven years. You\'ve told anybody who asked that it\'s for whoever needs it.',{yours:['"It\'s yours. It always has been."',`frankie: No, it isn't. It's been *yours*. You've been keeping it so that you could look at it.
     frankie: Is it dry?`],
    wrong:['"I lied to you, and it nearly killed you. You don\'t have to come."',`Frankie looks at you for a good long time.
     frankie: That's the first one that I wouldn't have stamped.
     frankie: Is it dry, this berth?`,{lean:'h2',set:'fr-said'}],
    row:['"We never finished that row. Come and finish it indoors."',`frankie: Don't. I'm not laughing. It's wind.
     It's quite a lot of wind.
     frankie: Is it dry?`,{like:['neve',1]}]});
  await tell($,`you: There's a sock behind the pipe.
   frankie: One night. I'm not unpacking.
   Frankie goes up the ramp, past you, and doesn't look round.`);$.set('fr-aboard')}});
S3.talk('ship','frankie',18,8,-1.5,'Frankie','fr-aboard',chat('frs',`frankie: I'm not stopping. I'm just sitting down.`,`frankie: Your engineer's asked me how I like my eggs. I don't know what to say to people like that.`,`frankie: Whose is the sock?`));
