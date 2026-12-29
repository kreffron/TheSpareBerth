// More of Secunda: the piece that’s dark, and two small jobs.
import {tell,choose,chat,crew,aboard,known} from './kit.js';
import {battle} from './tern2.js';
import {S3} from './ring.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
const after=(w,k,...l)=>w.story.splice(w.story.findIndex(c=>c.f===k)+1,0,...l);export {after};
S3.cast({mia:['A girl who can count','kid'],grumm:['Mr. Grumm, shoes','walk5'],celli:['Ottilie, with a cello','walk2']});
S3.door('residence','dark',25,6,'The dark piece',[1,7],'a3-page',$=>tell($,`At the end of the hall there's a gray door, with a chair against it. Somebody's put the chair there on purpose.`));S3.door('dark','residence',0,7,'Back into the light',[24,6]);
after(S3,'a3-page',
{f:'a3-chair',id:'chair',at:['residence',22,7,'A chair, up against a door'],who:[['maren',21,6,1.4]],goal:'Maren\'s stopped in the hall. She\'s looking at a chair.',run:async $=>{
  await tell($,`maren: Before we go anywhere, there's something that I haven't told you. I haven't told anybody.
   maren: When I turned that part off, we got them all out. We counted. Eleven thousand, two hundred and six went in, and eleven thousand and two hundred came out.
   juno: Six short.
   maren: We looked for a week. And then, one night, there was somebody on the intercom. From inside.
   She's holding the back of the chair.
   maren: It said, "Maren, dear, let me in. It's cold." It was very polite. It was *my voice*.`);
  await tell($,`Nobody says anything. You can see Juno's hand go to her belt.
   neve!: …Captain. It was on that ship. The *Candlemas*. It was on that ship, and we welded it shut.
   tomas: They go where the air's running out. I've been thinking about it for a year. They don't want us. They want what we're breathing.
   maren: There are six people in there. I put a chair against the door. I've sat in the kitchen for eleven weeks, and I've listened to it ask.`);
  await choose($,'It\'s quite a small chair.',{move:['Move the chair.',`It isn't heavy. She watches you put it down against the wall.
     maren: I should come. I ought to come.
     moru!: You should put the kettle on. There will be six.`,{set:'ch-move',like:['moru',3]}],
    ask:['"What else does it say?"',`maren: It does my husband. He's been dead for twelve years. It's got his cough.
     She goes and stands by the sink, with her back to you. The tap's running. There isn't anything under it.`,{set:'ch-ask',like:['neve',2]}]})}},
{f:'a3-dark',goal:'Get the lights back on. There are three breakers, and it\'s very dark, and you aren\'t alone.',need:3,parts:[
  {f:'dk-a',at:['dark',7,3,'The first breaker, in a hat shop'],run:async $=>{await $.ui.fx?.('echo','hush');await tell($,`Your lamp makes a small room, and the small room moves when you do.
     It's a street. It's got trees in tubs, and they've all died standing up. The shops still have their signs out. OPEN, says the hat shop.
     There are heads in the window. They're only for the hats. You're nearly sure. You count them, and there are nine.`);
     await choose($,'The breaker\'s at the back. You\'ll have to walk past them.',{count:['Count them again on the way out.',`Eight.
       neve: I hate this. I hate this. I hate this.
       The ninth stand's still there. It's rocking, very slightly.`,{like:['neve',1]}],
      no:['Don\'t count them.',`You pull the switch. One lamp comes on, a long way down the street. It's yellow, and it's no bigger than a star.
       It's enough to see the window by. You don't look at the window.`]})}},
  {f:'dk-b',at:['dark',17,11,'The second breaker, by a telephone'],run:async $=>{await tell($,`There's a public telephone, on the corner. The receiver's off. It's hanging down by its wire.
     It's talking.
     mt: …said I'd only be a minute. I'd only be a minute. Captain? I've found the breaker. It's just down here. It's quite all right. It's just down here.
     You look round. Tomas is right behind you. He's got his hand over his own mouth.`);
     await choose($,'It\'s got him almost perfectly. It\'s only that it doesn\'t know when to stop for breath.',{hang:['Hang up.',`*Click.*
       There are nine other telephones on this street. They all start to ring.`,{like:['tomas',2]}],
      talk:['Pick it up. "Who did you used to be?"',`It doesn't say anything for a while. There's a sort of rustle.
       mc: Please. We're still in here.
       mc: Cold.
       It isn't anyone's voice, that one. It's very small. You don't think that it's used it before.`,{set:'dk-talk',like:['moru',3]}]})}},
  {f:'dk-c',at:['dark',26,4,'The third breaker, at the bottom of some stairs'],run:async $=>{await tell($,`There's a school. There are little coats, on little pegs. It's gone eleven weeks, and somebody's drawn on the wall, in chalk. There's a row of lines, in fives.
     You can hear children, down there. They're singing. It's very quiet, and it's a bit flat.
     juno: That's them. That isn't us. That's not anybody that we know. That's really —
     neve: How do you know?
     juno: They've got the words wrong. It never gets the words wrong.`);
     await tell($,`Behind a mattress, behind a door, there's one teacher, and five kids, and a tank with a sock tied round the valve. She's got a chair leg in both hands.
     mia: What's seven times eight?
     It takes you a second.
     mia: …Miss! They got it right! They had to think about it!
     It turns out that it doesn't know its tables. They'd worked that out by the second night.`);$.set('dk-kids')}}],
  run:async $=>{$.set('a3-dark');await $.move('dark',9,7);await tell($,`All of the lights come on.
   They come on one after another, all the way up the street, very fast.
   And you see how many of them there are.`)}},
{f:'a3-voices',id:'voices',at:['dark',15,7,'All of them, standing very politely in the road'],who:[['twelve',19,6,-1.5],['mj',21,8,-1.5],['mt',11,8,1.5],['mn',8,6,1.4],['my',22,5,-1.4],['mc',13,3,.2]],goal:'The lights are on. You wish that they weren\'t.',run:async $=>{
  await tell($,`They're standing in the street. They're on the roofs. They've got too many places to bend. There's one in a hat.
   They aren't doing anything. They've just got their heads on one side.
   mj: Stay where I can hear you.
   mn: Seal it. Seal it. Seal it.
   my: What do *you* want.`);
  if(f($,'dk-talk'))await tell($,`mc: …Cold.`);
  const a=await choose($,'The kids are behind you. There\'s a full tank on Tomas\'s back. Every one of those faces is turned towards it.',{air:['Take the tank off. Put it down in the road. Open it.','',{skill:'insight',dc:f($,'dk-talk')?16:21,win:`It hisses. They all come down. They come down off the roofs without any noise, and they get round it, in a ring.
     They don't take it. They just stand in it. One of them's got its hands out.
     Something happens to the places where their faces go. They stop looking for anybody else's.
     tomas: That's all that it was. That's all that it ever was. They're only… They'd run out. Whoever they were. They'd run out, and they never knew they could stop.
     When the tank's empty, there's nobody there. There's some frost, in the shape of a great many hands. They're all quite small. They're all open.`,lose:`It hisses. They all come down at once.
     They don't want to share.`,won:'vo-air'}],
    stay:['Take your own mask off. Go and sit down with them.',`Somebody behind you says a word that they shouldn't.
     It's very cold. It's like sitting down in a stream. They've all come round. You can't see any faces. You've got one breath, and you use it. You tell them your name, and what you had for breakfast.
     There's a hand on your sleeve, and then another. They aren't pulling.
     tomas: Now! Now! Get that tank open! Slowly!
     It hisses. It goes on hissing for a long time. When you can see again, there's frost all down your arm. It's in the shape of fingers. They're all quite small.`,{if:known($,'p'),tag:'Known for putting people first',lean:'p3',set:'vo-air',like:['moru',4]}],
    run:['"Everybody hold your breath. Now walk."',`You walk. You don't run. You can hear your own heart. You've got a child's hand in each of yours, and you're squeezing it, one, two, three.
     You're forty feet from the door when somebody sneezes.
     It's Ledger. It hasn't got a nose.`,{like:['ledger',1]}],
    fight:['"Juno. The one in the hat."',`juno: That one’s down.`,{like:['juno',2]}]});
  if(!f($,'vo-air'))await battle($,[['stalker',19,6,'The Twelfth'],['stalker',21,9,'Echo 1'],['stalker',13,3,'Echo 2'],['stalker',10,10,'Echo 3'],['stalker',23,5,'Echo 4'],['stalker',18,11,'Echo 5']],{scale:.74,goal:{type:"reach",need:3,text:"Don’t stop to fight them. Get three of you to the far door, with the children."}},`You wake up, and somebody's holding your hand. "What's nine times six?" says a small voice. You tell it. "Oh, good," it says.`);
  await tell($,`Maren's in the doorway. She's come after all. She's in Moru's boots.
   She's counting. You can see her lips going. She gets to six, and she stops, and she does it again.
   mia: Are you the Resident? You've got my mum's letter. She wrote you nine.
   maren: Yes. I've got them all. I'm so sorry. I read every one.
   maren: Shall we go and answer it?`);$.pay(120);$.find()}});
// ---------- small jobs ----------
S3.side('spoken','Is He Spoken For?',['a3-soup'],[
 {f:'sk-1',at:['arrivals',8,2,'Mrs. Pruett, straightening her cardigan'],who:[['pruett',8,1,0]],if:$=>aboard($,'ledger'),text:'Mrs. Pruett would like to have tea with Ledger. She\'s filled in a form about it. So has he.',run:async $=>{await tell($,`pruett: Your friend. The tall one, with the printer. Does he, would you say, have… hobbies?
   ledger!: I have forms.
   He's right behind you. All of his lights have gone the color of a sunset.
   pruett: So have I, dear. So have I.
   They look at each other through the little window. Neither of them's got the right form for what comes next.`);
   await choose($,'They\'re both looking at you.',{form:['"Ledger. Print her a new one."',`He thinks. He goes *chunk*.
     It's a very small form, with one box on it. It says TEA? and there's room for a tick.
     pruett: …In triplicate?
     ledger!: Naturally.`,{set:'sk-form',like:['ledger',4]}],talk:['"You could just ask her."',`ledger!: Without anything in writing?
     He goes over to the counter. It takes him a while.
     ledger!: Mrs. Pruett. Would you care for some tea.
     pruett: Oh! It's *Beryl*.`,{set:'sk-talk',like:['ledger',3]}]})}},
 {f:'sk-2',at:['long',20,12,'Two cups of tea, and a great deal of paper'],wait:$=>f($,'a3-page'),who:[['pruett',21,13,-1]],text:$=>f($,'sk-form')?'There\'s a filing cabinet, in the back of the tea shop on the Long Mile. There\'s one form in it. It\'s ticked.':'Ledger went for tea. He says that he didn\'t write any of it down. He says that he thinks that he\'ll remember.',run:async $=>{await tell($,`They've been here for two hours. He's shown her how he indexes. She's shown him how she does her sevens.
   pruett: He doesn't drink it. He just holds it, so that I'm not on my own.
   ledger!: It is warm. I did not know that one was allowed simply to hold it.
   pruett: I've got forty-one years till my pension. I thought I might take up travel.`);await choose($,'He\'s got a crumb on him. You don\'t know how. He seems to be very proud of it.',{write:['"You could write to each other."',`They both go very quiet.
     ledger!: Correspondence.
     He says it very quietly.`,{like:['ledger',3]}],go:['Leave them to it.',`You put a coin down for the tea. When you look back through the window, she's doing up a button on his chest that isn't a button. It's a fuse.`,{like:['ledger',2]}]});$.pay(40)}}]);
S3.side('shoes','A Pair of Sensible Shoes',['a3-voices'],[
 {f:'so-1',at:['dark',11,9,'A man, taking the shutters off a shoe shop'],who:[['grumm',12,9,-1.5]],text:'Mr. Grumm had the shoe shop in the dark piece. Maren Achterberg turned his lights off. She remembers his name.',run:async $=>{await tell($,`grumm: Eleven weeks! Eleven weeks in a corridor. My wife's sister snores. I'll tell you what I'd say to that woman, if she'd got the nerve to come down here.
   He's got a list. He's been working on it. It's quite long.
   grumm: I'd say… She came to see us, you know. The day that it went off. She stood just there. She hadn't got a coat on. She said, "Mr. Grumm, I'm sorry about the brown brogues."
   grumm: I'd had them in the window. She'd been looking at them.`);
   await choose($,'He\'s turned over the list. He\'s looking at the back of it.',{shoes:['"She hasn\'t got any shoes."',`grumm: What? What do you mean, she hasn't got any…
     You tell him about the kitchen floor.
     He doesn't say anything. He goes into the back. You can hear boxes.`,{set:'so-told',like:['moru',2]}],list:['"Do you want to read it to her?"',`grumm: Yes! …Yes. I'll need to put a tie on.
     He's gone for ages. When he comes out, he's got a tie, and the list, and a box.`,{like:['juno',2]}]})}},
 {f:'so-2',at:['residence',15,8,'Mr. Grumm, on one knee'],who:[['grumm',16,8,-1.5],['maren',14,8,1.5]],text:'They\'re brown brogues. They\'re a five and a half. He\'d had them put by.',run:async $=>{await tell($,`He read her the list. All of it. She stood there, and she said, "Yes," and "Yes, I did," and "I'm sorry," in all the right places.
   Then there's a bit of a silence.
   grumm: You've got a high instep. I'd noticed. You'll want the laces crossed under.
   maren: Mr. Grumm, I can't possibly —
   grumm: Foot.
   She gives him her foot.`);await tell($,`She walks up the hall in them, and she walks back. They squeak.
   maren: They're lovely. They're just as nice as I'd thought.
   grumm: They'll give a bit. You've got to go out in them, mind.
   maren: Yes. I expect that I'd better.`);$.pay(60)}}]);
S3.talk('dark','celli',20,8,-1.5,'Ottilie, with a cello','a3-voices',chat('xcel',`celli: It's got a wonderful echo. …Sorry. That was in very poor taste.`,`celli: I'm doing requests. Somebody asked for *anything that isn't a lullaby*.`));
after(S3,'a3-voices',{f:'a3-guns',id:'ramp',at:['arrivals',4,8,'Eleven thousand people, and five closed doors'],who:[['voll',5,8,1.2],['drayman',10,8,-1.5],['vane',4,10,1.6],['halb',13,8,-1.4]],goal:'The crack\'s getting longer. They\'re all down at the docks, and nobody\'s opened a door.',run:async $=>{
  await tell($,`They've got prams. They've got birdcages. There's a man with a bath on his back.
   There are five ramps, and there's a line of guns at the bottom of every one. Nobody's pointing them at the people. They're all pointing them at each other.
   voll: You open yours, Rusk, and I'll open mine.
   drayman: And have you walk off with my hull?
   vane: I'm ordered to hold this dock. I'm holding it.
   Overhead, something undoes itself, with a long rip. A bit of plaster comes down, and lands in somebody's soup.`);
  await tell($,`Mrs. Pruett's got up on her counter.
   pruett: Excuse me. Excuse me. Would whoever's next like to come forward, please?
   Nobody does. They're all looking at the ramps.
   And then somebody lets go of somebody's hand. It's the girl from the school. It's Mia. She walks out across the empty bit in the middle. It takes her a long time. She stops at the first gun.
   mia: Are you full?`);
  const a=await choose($,'You can hear the plaster falling. Four captains have all looked at their boots.',{go:['Go and stand behind her.',`You don't say anything. You just go and stand there. So does Juno. So does a man with a bath.
     halb: …No.
     She sounds as though she'd had something stuck in her throat.
     halb: No, sweetheart. We've six hundred beds, and a pianist.
     halb: DOWN RAMP!`,{set:'gu-stand',like:['juno',3]}],
    law:['"It\'s the oldest law there is. You all swore it. Every one of you."',`moru: Whoever is out there.
     She isn't loud. It goes right to the back.
     vane: …You let them in. God help me. It's on the badge.
     vane: Sergeant! Get those guns off my ramp! Somebody'll trip on them!`,{set:'gu-law',like:['moru',4]}],
    shame:['"Which one of you wants to be the last?"',`They all look at one another. You can see it going round.
     caldis: I've attended a number of balls. It's always the same. Nobody wants to be first. But I've seen men break their ankles so as not to be last.
     Three ramps come down at once. One of them lands on Voll's foot.`,{set:'gu-shame',like:['caldis',3]}]});
  await tell($,`It's like a cork coming out.
   They go up the Company's ramp, and they go up Landfall's. There's a Dray man carrying a pram. There's a boy with somebody else's boots on, and he's got a birdcage in each hand.
   voll: Mind your head. Mind your… There's a step, love.
   drayman: There's children in my cabin. There's jam.
   juno: You all right?
   drayman: Do you know how long it is since anybody asked me for a plate?
   It takes four hours. Nobody counts. Afterwards, it turns out that they'd all got on.`);
  await tell($,`There were five ramps, and only four of them came down. The fifth is Meliora's. You go and knock on it.
   hart!: Captain! I'm so sorry. We're Thursday week.
   There's a long window in the side. You can see six hundred beds, all made up, with a folded towel on each.
   You tell her that there's nobody in them.
   hart!: No. They're reserved.
   She sails at ten past four. It's exactly the time that it said on the timetable.`,f($,'ha-boy')&&`There's a boy on the dock with no coat on. He's got four of Meliora's air tanks on a trolley. He says that nobody'd scheduled them.`);
  if(f($,'vo-heard','ru-sand'))await tell($,`You pass Voll, and Overseer Rusk, sitting on the same crate. They aren't talking. He's holding a baby. She's holding its hat.`);
  $.pay(100);$.stand('protectorate',1);$.stand('landfall',1)}});
// ---------- the chair ----------
S3.side('standby','Stand By',['a3-lanes'],[
 {f:'by-1',at:['lanes',19,10,'Wilf, asleep, with his eyes open'],who:[['wilf',20,10,-1.5]],text:'You took the chair in Secunda Control, so that Wilf could lie down for ten minutes. He slept for six hours.',run:async $=>{await tell($,`wilf: Stand by. Stand by. Stand by. Stand…
   He's saying it to a cup.
   cass: When were you last relieved, Control?
   wilf: What's relieved?
   There are sixteen ships on the board. There are six arms. They've all been told that they're next.`);
   const a=await choose($,'It\'s a very old chair. It\'s got a cushion on it that somebody\'s mum made.',{sit:['"Go and lie down. I\'ll take it."',`wilf: You can't. You've got to be qualified.
     He's asleep before he's got to the end of it. He's under the desk. He's got his shoes on.`],later:['"Hold on a bit longer."',`wilf: Righto. Stand by.`]});if(a.id==='later')return false;
   const r=$.ui.play3?await $.ui.play3('standby'):{landed:12+Math.floor($.r()*5),lost:0};if(!r)return false;
   if(r.lost<=1)$.set('by-all');
   await tell($,r.lost<=1?`You've got them all down. There's a sort of silence, and then every radio on the board goes at once. It's people saying thank you. They don't seem to have had the chance for a while.
     vane!: Control, this is the fleet. Who *is* that?`:`Some of them got tired of waiting. Most of them didn't. Nobody's hit anybody. By the standards of this week, it's a triumph.`);
   await tell($,`wilf: …Stand by, says somebody, from under the desk.`);$.like('cass',2);$.pay(80)}}]);
S3.thing('lanes','chairc',17,11,'The chair in Secunda Control','by-1',async $=>{const a=await choose($,'The board\'s lit up again. It\'s always lit up.',{sit:['Sit down.',''],no:['Not now.','']});if(a.id==='sit'&&$.ui.play3)await $.ui.play3('standby')});
after(S3,'a3-eve',{f:'a3-lobby',goal:'There\'s an hour till first bell, and everybody in Secunda wants a word. Hear three of them out.',need:3,parts:[
 {f:'lb-una',at:['chamber',6,9,'Una, and a very long list of names'],who:[['una',5,9,1.5],['nasrin',5,10,1.4]],run:async $=>{await tell($,`una: I'll tell you what's wrong with mine. Since nobody else will.
   una: It's slow. You put nineteen people in a room, and they'll take a week to agree on the biscuits. If there's a fire, you don't want us. You want somebody who shouts.
   nasrin: But we'd all still be there in a week.
   una: Yes. That's the good part.`);await choose($,'There\'s a hat on the seat next to her. She\'s saving it for somebody. You can\'t think who.',{fire:['"And if there is a fire?"',`una: Then somebody'll shout, and we'll all grumble, and we'll pick up a bucket. And afterwards we'll have a meeting about the shouting.`,{like:['tomas',1]}],hat:['"Who\'s that for?"',`una: Whoever's late. There's always one.`,{like:['moru',2]}]})}},
 {f:'lb-vane',at:['chamber',19,3,'Commander Vane, folding a flag'],who:[['vane',19,2,0]],run:async $=>{await tell($,`vane: It's got moth. I've been carrying it about for twenty years, and I never opened it right out.
   vane: Here's what's wrong with mine. We got used to being thanked. You keep a light on for long enough, and you start to think that it's *your* light.
   vane: If you kept us, then somebody'd have to be able to tell us to get out. And they'd have to be able to make it stick.`);await choose($,'You hold the other end. It\'s got a hole in it, right through the middle star.',{mend:['"It could be mended."',`vane: It could. You'd always be able to see where.
     He thinks about that.
     vane: I believe that I'd rather you could.`,{like:['cass',2]}],keys:['"What if every world had a key?"',`vane: To what?
     To you, you say.
     He laughs. It makes him look about thirty. You don't think he's used it since the spring.`,{like:['ledger',2]}]})}},
 {f:'lb-rusk',at:['chamber',23,8,'Overseer Rusk, doing sums on the back of a hymn sheet'],who:[['drayman',24,8,-1.5]],run:async $=>{await tell($,`drayman: You're going to vote against me. That's fine. I only want you to have the number.
   She turns it round. It's a very big number. It's what it costs to keep nineteen worlds breathing for a day.
   drayman: Somebody's paid that. Every day. It wasn't you, and it wasn't the woman with the hat. Say what you like about us. Nobody ever suffocated in a profitable mine.
   juno: Nineteen did.
   It's very quiet. She hasn't got to ask which nineteen. She was on the other side of the gate.
   drayman: …I looked them up. When I got the key. They're on page forty. They're under *Losses*.`);await choose($,'She\'s looking at the pencil. She\'s got a very neat hand.',{cap:['"What would it take, for you not to be able to do that again?"',`She doesn't answer right away. She's looking at the question, and she's beginning to smile.
     drayman: Somebody'd have to read the losses out. Every week. To my face.`,{like:['juno',3]}],num:['"Can we keep the number?"',`drayman: Why?
     Because they'll need it, you say. Whoever wins.
     She pushes it across. She's underlined it twice.`,{set:'lb-num',like:['ledger',2]}]})}},
 {f:'lb-voll',at:['chamber',14,12,'Captain Voll, on his own, in four hundred seats'],who:[['voll',14,13,3.1]],run:async $=>{await tell($,`voll: She'd have been twenty-two. Freya. She did the lamps, on Corrigan. She rang up, and she said they'd been told to conserve. And then she didn't ring up.
   voll: You want to know what's wrong with mine? *Nothing's* wrong with it. Nobody can let you down, if you never asked them for anything.
   He's got his hand on the back of the next seat. He's patting it.`);await choose($,'You can hear them opening the doors, downstairs.',{sit:['Sit in the row behind him. Don\'t say anything.',`He goes on patting it. After a bit, he stops.
     voll: It's a terrible way to live. I wouldn't wish it on a dog.`,{set:'lb-voll2',like:['neve',3]}],name:['"There\'s a lady called Marit. She\'s got a bell with all of their names on it."',`He doesn't move at all.
     voll: Has it got an F?
     It has. You remember it. It's the hundred and fortieth. It's got a very nice tone.`,{if:f($,'mr-name'),set:'lb-voll2',like:['neve',4]}]})}}],
 run:async $=>{await tell($,`Somewhere under the seats, there's a boy going round with a broom, whistling. He's sweeping up eleven weeks of nothing. He's nearly done.`)}});
// ---------- have you got room? ----------
after(S3,'a3-guns',{f:'a3-room',id:'frankie',at:['arrivals',7,8,'Somebody who isn\'t in any of the queues'],who:[['frankie',6,8,1.5]],goal:'They\'ve nearly all gone aboard. There\'s one person left, standing by your own ramp.',run:async $=>{const o=$.S.hero.origin;
  await tell($,`There's somebody on the dock with a kitbag, reading the name on the side of your ship.
   frankie: The *Spare Berth*. You've got a nerve.
   You've had seven years to think of what to say. None of it's there.
   frankie: I wasn't going to ask. I only came down to see if it was true.`,
   o==='ground'?`frankie: You're still looking up. It's a ceiling. It's not going to rain.`:o==='vat'?`frankie: I'm still four minutes older than you.`:o==='synth'?`frankie: That's a new left hand. I'd have kept the old one.`:`frankie: You still duck. There's thirty feet up there, and you still duck.`);
  const a=await choose($,'It\'s not a big kitbag. It looks as if it might be everything.',{full:['"We weren\'t full."',`frankie: No.
     It's quiet for a bit.
     frankie: I could see in. You'd got the lamps lit. There were two bunks with nobody's coat on them, and I was forty feet away with my thumb on the button.
     frankie: You never put that in the letters. I kept on looking for it.`,{set:'fr-said',like:['juno',2]}],
    looked:['"I\'ve been looking for you."',`frankie: I know. I got the letters. I'd had about enough of you by the second one.
     frankie: You said that you were sorry. You said there'd been a mistake. There wasn't a mistake. You'd got two empty bunks. I could see in.`],
    eaten:['"Have you eaten?"',`frankie: Don't. Don't you dare be nice to me.
     frankie: …No.
     frankie: You weren't full, you know. I could see in.`]});
  await tell($,`frankie: It was about a coat.
   You know that it was. You've got it on. There's a patch inside the left sleeve, in very small stitches, and Frankie's looking at it.
   frankie: I was three days on that dock. I did two years of other people's shirts. And then I got on a raft, to come and give you a piece of my mind. There were seven of us, when we set off.
   frankie: Everybody wants me to say that it's all right. I'm not going to say it.`);
  await choose($,'You\'ve kept a berth empty for seven years. You\'ve told anybody who asked that it\'s for whoever needs it.',{yours:['"It\'s yours. It always has been."',`frankie: No, it isn't. It's been *yours*. You've been keeping it so that you could look at it.
     That goes in, and it stays in.
     frankie: Is it dry?`],
    wrong:['"I lied to you, and it nearly killed you. You don\'t have to come."',`Frankie looks at you for a good long time.
     frankie: That's the first one that I wouldn't have stamped.
     frankie: Is it dry, this berth?`,{lean:'h2',set:'fr-said'}],
    row:['"We never finished that row. Come and finish it indoors."',`frankie: Don't. I'm not laughing. It's wind.
     It's quite a lot of wind.
     frankie: Is it dry?`,{like:['neve',1]}]});
  await tell($,`You say that it's dry. You say that there's a sock behind the pipe.
   frankie: One night. I'm not unpacking.
   Frankie goes up the ramp, past you, and doesn't look round.`);$.set('fr-aboard')}});
S3.talk('ship','frankie',19,8,-1.5,'Frankie','fr-aboard',chat('frs',`frankie: I'm not stopping. I'm just sitting down.`,`frankie: Your engineer's asked me how I like my eggs. I don't know what to say to people like that.`,`frankie: Whose is the sock?`));
