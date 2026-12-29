// Tern, more of it: a bad night, a chase, a cold hold, and the things that people only tell you once you’ve stayed a while.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {T} from './tern.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
T.cast({ane:['Ane, from the eastern hulls','ane'],otto:['Otto, from the eastern hulls','otto'],berth:['Bertha',null],siv:['Siv, who left a hat','siv'],jonas:['Jonas, who kept his','jonas'],pell2:['Quartermaster Dunn','dunn'],kid:['A child','nils'],machine:['The machine',null]});
const after=(flag,...c)=>{const i=T.story.findIndex(q=>q.f===flag);T.story.splice(i+1,0,...c)};
// ---------- a bad night, after the count ----------
after('tn-store',{f:'tn-storm',meet:['skerry',16,10,`You come up out of the Larder with your arms full.`],goal:'The wind\'s got up in Skerry. Somebody\'s banging a pan. That means everybody out.',parts:[
 {f:'sm-roof',at:['skerry',11,11,'A roof, thinking about leaving'],who:[['gudrun',12,10,-1.4]],run:async $=>{await tell($,`It's a green hull. It's been upside down for sixty years, and tonight it's remembered it's a boat. It's lifting. There's a rope over it, and Gudrun's on the end of the rope, and her feet aren't always on the ground.
    gudrun: Lovely evening!`);
   await choose($,'It goes up. It comes down. It\'s got four people inside.',{hold:['Get on the rope.','',{skill:'athletics',dc:19,win:`You lean. She leans. There's a long moment when it's just about even between you and the whole of the sky. And then it sits down, with a thump.`,lose:`You go up with it. You get a very good view of the town. When it comes down, it comes down on the woodshed.
      gudrun: We'd too much wood.`,won:'sm-held',like:['juno',1]}],
     nail:['"Tomas! What\'ve we got that\'s heavy?"',`tomas: The cheeses!
      Sixty wooden cheeses. He has them in a net and over the keel in four minutes. It looks like a hat.
      gudrun: Are those… I'm not going to ask.`,{if:crew($,'tomas'),set:'sm-held',like:['tomas',1]}],
     out:['Get them out. Let the roof go.',`They come out in their socks. The hull goes over once, quite slowly, and it sails off down the hill in the dark with its lamp still lit.
      gudrun: Well, that's my in-laws' ceiling.`]})}},
 {f:'sm-lamp',at:['skerry',26,10,'A small voice, from inside a snowdrift'],who:[],run:async $=>{await tell($,`kid: I'm not lost.
    You dig. There's a hood, and there's a nose.
    kid: I'm not. I was taking Mrs. Finch some fish. I've still got it.
    She has. It's the fish. You've met this fish.`);
   await choose($,'It\'s forty yards to the nearest door. You can\'t see your own hand.',{carry:['Put her inside your coat.',`She's all elbows. She tells you left, and she tells you right. She's never wrong. She's got her eyes shut.
      kid: You go by the smell.`,{like:['cass',1]}],
     rope:['Tie everyone together, and go by the pipe.','',{skill:'survival',dc:18,win:`You find the pipe with your shin. You could kiss it. It's barely warm, but it goes where it goes.`,lose:`You find the pipe. It's the wrong pipe. You arrive, all six of you, in Magnus's bath.
      magnus: Is it the meeting?`}]})}},
 {f:'sm-store',at:['larder',8,6,'Water, coming under the door'],who:[['magnus',9,8,.5]],run:async $=>{await tell($,`magnus: It's the drain! It's backed up! It'll get the flour!
    There's one sack of real flour. He's standing on a keg, with the sack on his head.
    magnus: I can do this all night! I've very good balance!`);
   await choose($,'There\'s a grating, under two feet of black water, and there\'s something stuck in it.',{dive:['Hold your breath.',`It's so cold that it's a noise. You get your fingers round it, and you pull.
      It's a cheese.
      magnus: …That's one of my better ones.`,{like:['cass',1]}],
     sluice:['Break the ice wall. Let it out into the old tunnel.','',{skill:'engineering',dc:19,win:`Three taps. It goes like a window. The whole lot goes roaring off down the hill, and it's halfway to the sea before it's a slide.
      By morning, every child in Skerry's found it.`,lose:`It goes. So does the shelf. So do nineteen of the barrels, very fast, one after another, like a school let out.`}]})}}],run:async $=>{await tell($,`And then the wind drops, all at once. And you can hear engines.
   ragna: That's not ours.
   They've waited until everybody's got their hands full. There are eight of them, with sledges, and they're at the back of the Keel, taking the stove.`);
  await battle($,[['enforcer',18,4,'Bailiff Sergeant'],['trooper',15,2,'Bailiff 1'],['trooper',19,5,'Bailiff 2'],['burner',27,8,'Bailiff with a torch'],['spotter',28,5,'Bailiff’s Lookout'],['raider',17,13,'Bailiff’s Driver']],{scale:.92,goal:{type:"stop",text:"The sergeant’s got the big stove on a sledge, and he’s pulling it himself. Don’t let him get it down the hill."}},`You wake up under a stove. It's not lit. It's just that it's the only thing they couldn't lift, with you holding on to it.
    una: Again, please. We've got a kettle on it.`);
  await tell($,`They go. They leave a sledge, and a hat, and one very small stove that nobody's ever seen before.
   una: We'll say that that's ours.`)}});
// ---------- the fork: down the hole, or up to the Kettle ----------
T.fork('tn-storm',{f:'tn-fork',id:'breakfast',at:['skerry',16,10,'Breakfast, out in the snow'],who:[['ragna',17,9,-.6],['pip',14,9,1],['magnus',18,11,-1.6],['birk',15,12,3]],goal:'It\'s the morning after. Skerry\'s having its breakfast in the street. Go and sit down with them.',run:async $=>{await tell($,`There's a table out in the snow, because the roof's off the room that it was in. They're all sitting round it as though that's where it had always been.
   pip: I was at the hole before it was light. There's still some of them down there. Fish. I could hear them. And there's something going up and down after them, with a lamp on it. It was at it all night.
   pip: You could have a look today, or you could have a look tomorrow. I don't know that they'll wait for tomorrow.`,`Magnus has got his hand flat on the pipe that runs under the street. He's had it there for some time.
   magnus: It was warm on Sunday. Well. It was less cold. That's the Kettle, up at the back. Nobody's been in since Tor died. Somebody ought to. Somebody with a spanner.
   ragna: Where's Eskil? He's not had his tea.
   birk: He'll have gone fishing.
   There's a cup at the end of the table, with a saucer on the top to keep it warm.`);
  await choose($,'You can go down, or you can go up. You won\'t get both done before dark.',{sea:['"Show me the hole."',`pip: Bring a hat. You won't need it. It's just that I like to see a person bring a hat.
     Magnus takes his hand off the pipe, and puts it back in his pocket.`,{set:'tn-fork-sea'}],
    kettle:['"We\'ll get the heat on first."',`magnus: Oh, good. It's through there. It's got scarves on it. I don't know why.
     Pipaluk's already got up.
     pip: I'll go and tell them, then.
     It takes you a moment to see that she means the fish.`,{set:'tn-fork-kettle'}]})}},{sea:['tn-dive0','tn-dive'],kettle:['tn-kettle','tn-mile']});
// ---------- out on the ice, on the way to the quarry ----------
after('tn-una',{f:'tn-chase',at:['mile',15,9,'Pipaluk, holding a rope with a sail on the end of it'],who:[['pip',17,10,-1.4]],goal:'The quarry\'s across the White Mile. Pipaluk\'s got something quicker than walking.',run:async $=>{await tell($,`pip: You'll not walk it. They've got a lookout on the ridge. He'll see you in about a day and a half, and he'll have time to finish his book.
   pip: So we'll go fast. Sit there. Hold that. If it goes tight, let go of it. If it goes loose, then don't.
   juno: Which one's this?
   pip: That one's your seatbelt.`);
  await tell($,`There's a jerk, and then there isn't any ground. There's just a hiss. The whole world's gone past before you've had time to look at it. Cass is making a noise. It takes you a moment to see that he's laughing.`);
  await choose($,'There are two white sails coming off the ridge, and they aren\'t Pipaluk\'s.',{crack:['"Take the thin ice."',`pip: Do you know what you just said?
     You go over it so fast that it hasn't got time to be frightened. There's a line of black opening up behind you. One of the two sails turns very sharply left.`,{set:'ch-crack',like:['neve',1]}],
    turn:['"Turn into them."','',{skill:'piloting',dc:20,win:`They weren't expecting that. Nobody expects that. One of them goes over on one runner, and stays there, going round and round.`,lose:`They weren't expecting that. Neither was Pipaluk. There's a crunch, and there's a good deal of sky.`,won:'ch-crack'}],
    shoot:['"Cass. Can you hit a rope, from here?"',`cass: At this speed, sir? No, sir.
     He breathes out. *Tick.*
     The sail comes down over all three of them, like somebody putting the cover on a parrot.
     cass: Oh.`,{if:crew($,'cass'),set:'ch-crack',like:['cass',1]}]});
  await battle($,[['trooper',22,5,'Landfall Outrider 1'],['raider',24,10,'Landfall Outrider 2'],['gunner',27,8,'Landfall Gunner'],['mender',26,12,'Landfall Medic'],...(f($,'ch-crack')?[]:[['trooper',12,4,'Landfall Outrider 3'],['spotter',30,9,'Landfall Lookout']])],{scale:f($,'ch-crack')?.8:.95,goal:{type:"stop",text:"One of them’s turned for the quarry, to warn them. Don’t let him get there."}},`pip: You let go of it.
    You say it went tight.
    pip: That's the other one.`);
  await tell($,`One of them's got a book in his pocket. It's a good one. He asks if he can have it back.
   pip: Quarry's down there. I'll wait. If you hear me whistle, then run. If you don't hear me whistle, then I'd run.`)}});
// ---------- Commander Sable, off duty ----------
after('tn-heat',{f:'tn-lemon',id:'sable',at:['kettle',14,3,'Somebody, by the lemon trees'],who:[['sable',15,4,-.8]],goal:'Everybody\'s gone outside to look at the drip. There\'s one person who hasn\'t.',run:async $=>{await tell($,`She's standing by the lemon trees, with her hands held out to the pipe. She's put her sword down on the far side of the room, where you can see it.
   sable: You can put that away, Captain. I'm not working.
   She's still got the mask on. There's frost in the corners of it.
   sable: I had orders to take your letter off you while you were mending that. I thought I'd wait until you'd finished. And then it started up, and it seemed a pity to spoil it.
   sable: One of my boys has got frostbite. The nun gave him soup. She never asked him what he was for.
   She coughs. It goes on for rather a long time.`,crew($,'caldis')&&`Caldis has stopped, halfway down the stair. He doesn't come any nearer, and he doesn't say one word. She hasn't looked round.`);
  await choose($,'There seems to be a truce. It smells of lemons.',{cough:['"How long have you had that cough?"','',{skill:'medicine',dc:18,win:`sable: Since the spring. We've all got it. It's only the air.
      You listen. It isn't a cold. It keeps time with something, and the something's a very small click, inside the mask.`,lose:`sable: Everybody's got a cough, Captain. It's winter.`,won:'sb-cough'}],
    why:['"Why do you do it?"',`sable: Because she asked me to, and she'd been sitting on the floor. I'd never seen her on the floor.
      sable: She says that if anybody puts those four pages together, there won't be a Hyades by the summer. I've known her for twenty years, and she's never once been wrong.
      You ask her what happens if she is.
      sable: Then I've been very busy, haven't I?`,{set:'sb-why'}],
    sit:['Stand next to her. Hold your hands out as well.',`It's a good pipe. Neither of you says anything for some time.
      sable: I had a brother who couldn't have borne this. He'd have had to tell us both a story. There'd have been a duke in it.
      She stops, as though she'd heard somebody else say it.`,{set:'sb-duke',like:['caldis',1]}]});
  await tell($,`sable: I shall have to ask you for it again. I'll only ask once more. I'd be so glad if you'd think about it.
   She's got one glove. She puts it on her right hand, and she takes the back way out.`);$.set('sb-met')}});
// ---------- the Constancy, before anyone decides anything ----------
after('tn-lemon',{f:'tn-hold',goal:'The Constancy has docked at Post Eleven, and nobody\'s come out. Go aboard and see what she\'s carrying.',parts:[
 {f:'co-crates',at:['relief',5,6,'Crates, stacked to the roof'],run:async $=>tell($,`They're empty. They're all empty. They're the big gray ones, with POST ELEVEN, AIR, stenciled on the side in wet paint. There's space for all of it. There's space for the kettle.
   ledger: They have brought two hundred and forty people, and nothing at all to give anybody. I would not call it a relief ship. I would call it a bucket.`)},
 {f:'co-sick',at:['relief',12,4,'The sick bay'],who:[['ensign',13,4,-1.5]],run:async $=>{await tell($,`There are two beds, and there are nine people. They're not hurt. They're just thin. One of them's asleep with a spoon in his hand.
   ensign: They fainted. On watch. It isn't catching. It's… We're on a third.
   ensign: We haven't been paid since the spring. We only stay on because it's warm.
   cass: We've got biscuits.
   ensign: You've got what?`);$.set('co-thin')}},
 {f:'co-orders',at:['relief',19,2,'A desk, with a lamp flashing on it'],run:async $=>{await tell($,`There's a telephone on the desk. The lamp on it's marked LANE, and it's flashing. You pick it up.
   honor: Resident? …No. You breathe differently. Who's that?
   You tell her.
   honor: A courier! How nice. It's four in the morning here, and I'm after one small number, and nobody will give it to me. How many ships have you got, out there, that could still make a long crossing?`);
   await choose($,'She\'s got a pleasant, tired sort of voice. You can hear a pencil.',{one:['"I\'ve got one."',`honor: One. And what does she carry?
     You tell her. It's eleven people, and a lot of rope, and a berth that you keep empty.
     honor: Empty? Whatever for?
     You say it's for whoever needs it.
     The pencil's stopped.
     honor: No. I can't get that to add up. I shall have to come back to it.`,{set:'wh-one'}],
    why:['"What\'s it for?"',`honor: I'm making a list. I've been making it for thirty-five years. It's terribly dull, and somebody's got to.
     You ask her what it's a list of.
     honor: Chairs, mostly.`],
    lots:['"Hundreds."',`honor: No, you haven't. But thank you. It's a long time since anybody's tried to cheer me up.`]});$.set('wh-rang');
   await tell($,`honor: Look after her, won't you? Good night, Captain.
   The lamp goes out.
   tomas: There's only one lane that needs a lamp like that. How far off *was* she?
   There's one sheet of paper under the telephone. It's very short. "Collect reserve air. Collect watchman, if any. Do not engage with the population. Do not promise anything. M. Achterberg, Resident."
   And at the bottom, very small: "Copy to Miss H. Whitcombe, Chicago, who asked how many ships."
   Something's been written under it, in pencil, and rubbed out, and written again. "Is this who we are now?"
   caldis: That's her hand, at the top. I know it well. I've had letters.
   He seems to hear himself. He goes and looks at a crate.`);$.set('cal-hint')}}],run:async $=>{await tell($,`And that's when the lights go red.
   ensign: That's the air! That's the stores! Somebody's in the pipe!
   It's a cleaner. It's a cleaning machine, off a much bigger ship, and it's got into the vents, and it's been living on whatever it could find. There's a whole family of them.
   machine: DUST. DUST. *DUST.*`);
  await choose($,'She fills up the whole of the corridor. There are five small ones behind her, holding on to her hose.',{ask:crew($,'ledger')&&['"Ledger. What does she want?"',`ledger: She wishes to know where the ship is that she is supposed to be cleaning. I have told her that it is not her fault. It left without her.
      The big brush stops going round.
      ledger: I have told her that there is a great deal of dust in Skerry. She would like the address.`,{like:['ledger',3]}],mess:['Tip out a sack of flour, at the far end.','',{skill:'sleight',dc:19,win:`You've never seen anybody so happy. She goes past you without touching the walls. All five of the small ones go after her, in a line.
      ensign: That's the bread, though.`,lose:`You drop it. It goes everywhere. It's mostly on you.
      It takes them ten minutes. They do behind your ears.
      ensign: You're all right. You've been polished, that's all.`}],bag:['Get round the back, and find the bag.','',{skill:'engineering',dc:20,win:`It's full. It's been full for about four years. There are eleven caps in it, and a boot.
      You empty it for her. She makes a noise like a kettle being taken off, and she sits down.`,lose:`There's a flap. There's a catch. There's four years of fluff.
      ensign: You're all right. You've been polished, that's all.`,like:['tomas',1]}]});
  await tell($,`ensign: We thought she was haunted. We've had a priest.
   He shakes your hand. He's about nineteen. He's got a biscuit in his other one, and he's holding it very carefully.
   ensign: The Commander's at the lock. He's not… He's all right. He's just been carrying it for a long time.`)}});
// ---------- the eastern hulls ----------
T.side('east','The Eastern Hulls',['tn-storm'],[
 {f:'ea-1',at:['strand',27,15,'A path that nobody\'s cleared'],who:[['otto',27,14,1]],text:'There are people out at the eastern hulls who never come to the Keel. Skerry says that they like it that way. Otto says that nobody\'s asked.',run:async $=>{await tell($,`otto: You'll want to go back. This is where we live. Us that owe.
   otto: Bond-jumpers. From Inari, mostly. We came on the last ship, before they stopped. We never got a lamp.
   You ask him why not.
   otto: Nobody said. We thought you had to be given one. And they thought we didn't want to come. It's been six years.
   juno: You daft, daft… Which shaft?
   otto: Four.
   She doesn't say anything. She sits down on the step next to him, and she gets out her tin.`);$.like('juno',1)}},
 {f:'ea-2',at:['mile',31,14,'Smoke, from a hull with no lamp'],who:[['ane',30,14,1.4],['otto',32,13,-1.4]],text:'The people at the eastern hulls had been trading for food with whoever\'d come. It turned out to be Dray, and the price had gone up.',run:async $=>{await tell($,`ane: We've a deal. We tell the bond men who's got what, down in the town, and they leave us a sack.
   She says it straight out. She's got two little boys behind her.
   ane: I'm not proud of it. I'm fed. I've done both, and I know which one I'd sooner be ashamed of.`);
   await choose($,'That\'s how they knew about Harald\'s stove. That\'s how they knew about the door.',{hear:['"Who\'s coming for the next lot?"',`ane: They are. About now. I was going to tell them about the Kettle.
      She looks at the boys.
      ane: I was going to tell them I'd forgotten. I hadn't worked out what happens after that.`,{like:['juno',1]}],
     angry:['"There\'s a baby down there with no front door."',`ane: I know. I can hear it, when the wind's right.
      You wish you hadn't said it, and you'd say it again.`,{like:['cass',1]}]});
   await tell($,`Something crunches, outside. It's a lot of boots.`);
   await battle($,[['enforcer',26,14,'Bailiff Collector'],['trooper',24,12,'Bailiff 1'],['trooper',27,10,'Bailiff 2'],['burner',29,9,'Bailiff with a torch'],['mender',25,15,'Bailiff’s Medic']],{scale:.76,goal:{type:'guard',ward:['trooper',30,13,'Ane','ane'],text:'Keep them away from Ane\'s door.'}},`You wake up indoors. It's four families to a hull, and they've given you the bed.`);$.pay(90)}},
 {f:'ea-3',at:['skerry',4,4,'Una\'s own front door'],who:[['otto',5,3,.4],['ane',3,3,.6],['una',4,2,0]],text:$=>f($,'ea-lamp')?'There are fourteen new lamps on Tern, at the eastern end. You can see them from the Keel.':'Una went out to the eastern hulls herself, with a lamp under each arm. It took her six years and twenty minutes.',run:async $=>{await tell($,`They've stopped at the gate. They won't come any nearer.
   una: Who's that? Is that… You're the ones from the east. We thought that you'd… We've left you alone. We thought you liked it.
   otto: We thought you did.`);
   await choose($,'It goes on for a bit. Nobody\'s going to say it. It\'s killing them.',{lamp:['Take the lamp out of Una\'s window. Put it in Otto\'s hands.',`una: That's my lamp.
      You say she's got too many.
      una: I've got one.
      una: …Yes. Yes, I have. Far too many. I don't know where to put them all. You'd be doing me a kindness.`,{set:'ea-lamp',like:['cass',2]}],
     tell:['"Ane\'s been talking to the bond men. She\'s stopped. She\'d like to say so."',`It's very quiet.
      ane: I would. I'd like to say so.
      una: Would you like to come in and say it where it's warm?`,{like:['juno',1]}]});$.pay(60)}}]);
// ---------- the doctor's round ----------
T.side('round','The Doctor\'s Round',['tn-dive'],[
 {f:'dr2-1',at:['skerry',17,14,'Sister Solveig\'s medicine shelf'],who:[['solveig',18,14,-1.4]],text:'Tern\'s last doctor left in the spring. Sister Solveig has a list of who\'s poorly, and a shelf with one bottle on it.',run:async $=>{await tell($,`solveig: That's iodine. That's all of it. I've been putting it on everything. It's very good for morale: it stings.
   solveig: There's Harald's chest. There's the Dahl girl's ear. There's Magnus, who isn't sleeping. And there's old Hanne, and there's nothing wrong with old Hanne, and it's the one that I'm frightened of.
   solveig: I don't want you to give me anything, mind. But if you happened to have too much…`)}},
 {f:'dr2-2',wait:'tn-hulk',at:['hulk',22,9,'A locked case, with a red cross on it'],text:'The Good Intent was carrying medicine. Somebody\'d been guarding it.',run:async $=>{await tell($,`It's all there. Every bottle's in its own little sock. There's a card. "For chests, for ears, for not sleeping. For anything else, sit with them. Dr. L. Chen."
   tomas: She'd labeled it. She didn't know who'd be opening it, and she'd labeled it for them.
   A click, behind you, and then a hum. The sick bay's got a nurse. It's got six arms, and it's been waiting for four years for somebody to be unwell.`);
   await battle($,[['walker',18,7,'The Night Nurse'],['drone',14,7,'Orderly 1'],['drone',24,10,'Orderly 2'],['stalker',11,7,'Surgical Arm'],['mender',20,7,'Drip Stand']],{scale:.82,way:{q:"“VISITING HOURS ARE OVER,” it says.",text:"“We’re not visitors. We’re admissions.”",skill:"deception",dc:17,win:"It looks at its list. It looks at you. \"BEDS NINE TO TWELVE,\" it says. \"NO TALKING.\" It holds the door.",lose:"It looks at its list. \"NOTHING BY MOUTH,\" it says. That's worse."}},`You're in bed. You're tucked in so tightly that you can't move your arms. There's a chart. It says NIL BY MOUTH.`);
   await tell($,`It goes down very gently. The last thing that it does is straighten a pillow.`);$.find();$.find()}},
 {f:'dr2-3',goal:'A few doors, and one bag of medicine.',text:$=>f($,'dr2-sat')?'Harald’s chest, the Dahl girl’s ear and Magnus’s nights are mended. You sat with Hanne. It was the only thing that worked.':'Harald’s chest, the Dahl girl’s ear and Magnus’s nights are mended. Hanne took the pills, and said thank you, and shut the door.',parts:[
  {f:'dr2-a',if:'!tn-lost',at:['strand',8,13,'Harald Sorley\'s hull'],who:[['ragna',9,13,-1.4]],run:async $=>{await tell($,`ragna: He says it's nothing. He's been saying it since September.
     There's a very old man, in a very big bed. He tells you that he's got too much chest.`);await choose($,'He\'s got a spoon ready.',{listen:['Listen to it properly.','',{skill:'medicine',dc:18,win:`It's the left one. It's not the lung. It's the damp. They've been drying the bedclothes over the bed.
      ragna: I was being careful of the stove.`,lose:`It's a chest, with a rattle in it. You give him the bottle marked CHESTS, and hope that Dr. Chen knew her business. She did.`,like:['tomas',1]}],dose:['Give him the bottle marked CHESTS.',`He drinks it. He goes purple. He says a word that Ragna didn't know he knew.
      ragna: Harald!
      She's delighted.`]})}},
  {f:'dr2-b',at:['skerry',22,15,'The Dahl girl, with a scarf round her head'],who:[['kid',21,15,1.4]],run:async $=>tell($,`kid: It's not sore. It just shouts.
     Four drops. She holds your sleeve. She's very brave, and she tells you so, all the way through.
     kid: Oh! It's gone all quiet. Is it always this quiet?
     She goes and stands under the eaves for the rest of the afternoon, listening to the snow.`)},
  {f:'dr2-c',at:['larder',16,3,'Magnus Bly, awake'],who:[['magnus',15,3,1.4]],run:async $=>tell($,`magnus: I lie down, and I start counting. Everybody else counts sheep. I count sacks.
     You give him the bottle marked NOT SLEEPING. He reads the label. "Two drops," he reads. "Then tell somebody what it is."
     magnus: …I've done that bit.
     He's asleep before you've got the lid on. He's sitting up. He's got one hand on a cheese.`)},
  {f:'dr2-d',at:['skerry',27,2,'Hanne Rask\'s door'],who:[['hanne',28,2,-1]],run:async $=>{await tell($,`hanne: There's nothing the matter with me. I'm just a bit slow to get up.
     It's very tidy. There are two chairs, and one of them's got a cushion on it that nobody's sat on.`);await choose($,'You look in the bag. "For anything else, sit with them."',{sit:['Sit in the other chair.',`She doesn't say anything for a bit. Neither do you. There's a clock.
      hanne: He used to do that. Kick the leg.
      You've been kicking the leg. You stop. "No," she says. "Don't stop."
      It gets dark. She makes tea at about four. She hadn't meant to. It's just that there was somebody there.`,{set:'dr2-sat',like:['cass',1]}],pill:['Give her something for it.',`hanne: Thank you. That's very kind. I'll have it later.
      She puts it on the shelf. There's a row of them.`]})}}],run:async $=>{await tell($,`solveig: That's the list. That's the whole list. I've never got to the bottom of it before.
   She turns it over, to see if there's anything on the back.
   solveig: It'll be longer tomorrow. But that's tomorrow's. Sit by the cat.`);$.pay(90)}}]);
// ---------- hats ----------
T.side('hats','Eleven Hats',['tn-rask'],[
 {f:'ha-1',at:['redoubt',8,8,'A hat, on the snow'],who:[['siv',7,8,1.4]],text:'Some of Landfall\'s recruits left their hats at the quarry, and don\'t know where to go. They\'re from Skerry. They can see it from there.',run:async $=>{await tell($,`There's a girl standing over it. She's about eighteen. She's looking at the hat as if it might say something.
   siv: I took it off. And then I didn't know what to do. I can't go home. I ate. I had porridge every day for a month, and I sent my mam a letter that said it was rotten here.
   siv: She'll know. She'll look at me, and I'll be… I've put on weight.`);
   await choose($,'Down the valley, there\'s a row of little yellow lights.',{carry:['"There\'s two hundred tons of oats to be moved. They\'ll need somebody strong."',`siv: …I *am* strong.
      She picks up the hat. She looks at it. She fills it with oats.`,{set:'ha-work',like:['cass',1]}],
     mam:['"She\'ll look at you, and you\'ll be fed. What do you think that she\'ll do?"',`siv: Cry, I should think.
      You say, yes. Probably.
      siv: She never cries.`,{set:'ha-mam',like:['juno',1]}]})}},
 {f:'ha-2',at:['redoubt',20,15,'A boy who\'s kept his hat on'],who:[['jonas',19,15,1.4]],text:'Jonas wouldn\'t take his hat off. Four of his friends wouldn\'t either.',run:async $=>{await tell($,`jonas: You think you've won. You haven't. He was right. I've read it. I've read the letter.
   jonas: They'll send another bill. They always do. And who'll stand up then? Magnus?
   He's got a point, and he's got a rifle, and he's seventeen. There are four more of them behind the tent. They're trying to look like twenty.`);
   const a=await choose($,'His hands are shaking. He\'s seen you see it.',{sit:['Sit down. "Go on, then. What would you do?"','',{skill:'persuasion',dc:20,win:`He's got it all ready. It takes him half an hour. Some of it's very good.
      You say he ought to say it on Tuesday.
      jonas: They won't let me speak.
      cass: Anybody can speak. It's the rule. You just can't speak twice.`,lose:`jonas: Don't humor me.`,won:'ha-talked',like:['cass',1]}],
     neve:['Let Neve do it.',`neve: I was nineteen. I had a hat just like that.
      She tells him what happened. She doesn't make it better, and she doesn't make it worse. She tells him how many. She tells him what number ninety was carrying.
      He takes it off. He holds it in front of him with both hands.`,{if:crew($,'neve'),set:'ha-talked',like:['neve',2]}],
     take:['Take the rifle off him.','']});
   if(!f($,'ha-talked')){await battle($,[['trooper',19,14,'Landfall Jonas'],['raider',16,13,'Landfall Hat 1'],['raider',22,13,'Landfall Hat 2'],['trooper',11,15,'Landfall Hat 3'],['gunner',9,12,'Landfall Hat 4']],{scale:.8,goal:{type:"leader",text:"It’s Jonas they’re following. They’d follow anybody."}},`They've let you have your breath back. They're standing round you, looking rather worried.
      jonas: Is he… Are you all right? We didn't mean to do it that hard.`);await tell($,`Nobody's badly hurt. You were very careful, and so, it turns out, were they.`)}$.pay(60)}},
 {f:'ha-3',at:['skerry',6,10,'A row of hats, on a wall'],who:[['siv',7,10,-1.4],['jonas',8,10,-1.4]],wait:'tn-meet2',text:$=>f($,'ha-talked')?'Jonas spoke on Tuesday. It took him half an hour, and nobody’s chair creaked. They’ve put him in charge of what happens next time.':'Eleven hats came home. They’re using them for the seed potatoes.',run:async $=>{await tell($,`siv: Mam cried.
   siv: And then she said, "You've got *fat*," and she sat me down, and she gave me more.
   There are eleven hats on the wall, in a row. Somebody's put a potato in each one. They've been given names.
   jonas: That one's me. It's got more eyes.`);$.like('neve',1)}}]);
// ---------- the school run ----------
T.side('run','The Council Apologizes',['tn-mile'],[
 {f:'ru-1',at:['mile',24,13,'Bertha, waiting'],who:[['eskil',25,12,-1]],text:'Bertha the snowplow did the school run for sixty years. There hasn\'t been a school for eleven. She\'s still got the timetable.',run:async $=>{await tell($,`berth: GOOD MORNING. PLEASE HAVE YOUR BAGS READY.
   eskil: It's eight o'clock. She does it at eight o'clock. She goes to where the stops were, and she waits for four minutes, and she toots. And then she goes on to the next one.
   eskil: I used to be the boy on the step. Seventy years back. I'd got a whistle.
   He's still got it. It's on his watch chain.`);
   await choose($,'She\'s got her one lamp on. She\'s got her door open.',{teach:['"Who\'d teach them, if there was a school?"',`eskil: Well, there's Una. She did it for forty years. She stopped when the last teacher's book wore out.
      cass: I've got a book, sir. I've got the *Manual*. It's got everything in it. It's got fractions.`,{like:['cass',1]}],
     ride:['Get on.',`It's a very slow, very bumpy, very splendid ride. She stops at all nine stops. She toots at all of them.
      Behind you, one at a time, there are doors opening. There are faces.`]})}},
 {f:'ru-2',at:['mile',12,3,'Nine stops, eleven children, one snowplow'],who:[['eskil',13,4,-1.4],['nils',11,4,1]],text:'The school run ran. There was some trouble with the wreckers on the way.',run:async $=>{await tell($,`There are eleven of them. They've all got bags. There isn't anything in the bags. It's the principle.
   nils: Is it today? Is it really?
   berth: PLEASE FACE FORWARD. PLEASE DO NOT EAT THE SEATS.
   You're about halfway, and they're on the fourth verse, when you see the smoke.
   eskil: Wreckers. They're after her engine. They've been after her for years. Heads down, you lot! Not you, Captain.`);
   await battle($,[['raider',24,4,'Freight Wrecker 1'],['raider',22,8,'Freight Wrecker 2'],['burner',26,6,'Freight Cutter'],['gunner',28,3,'Freight Gunner'],['trooper',9,11,'Freight Wrecker 3']],{scale:.8,goal:{type:'guard',ward:['enforcer',15,5,'Bertha','plow'],text:'Get Bertha to the last stop. Keep the wreckers off her.',waves:[{at:3,foes:[['raider',4,12,'Freight Wrecker 4'],['enforcer',6,3,'Freight Boss']]}]}},`berth: THERE IS A SHORT DELAY. PLEASE REMAIN CHEERFUL.
     Eleven small faces are looking down at you. One of them's offering you a mitten.`);$.pay(70)}},
 {f:'ru-3',at:['thing',5,3,'A lesson, in the Keel'],who:[['una',6,2,0],['nils',5,6,3],['kid',7,6,3]],text:'There\'s a school on Tern. It\'s got one book. They\'ve got as far as laundry.',run:async $=>{await tell($,`una: "The watch shall be kept." Who can tell me what that means? Nils.
   nils: It means that somebody's got to be in.
   una: Yes, Nils.
   Something toots, outside. It's four o'clock exactly.
   berth: GOOD AFTERNOON.
   You don't know how a snowplow can sound as though it's been crying.`);$.like('cass',1);$.perk('sp')}}]);
// ---------- what Tor knitted ----------
T.side('knit','What Tor Knitted',['tn-kettle'],[
 {f:'kn-1',at:['kettle',23,12,'A knitting basket'],who:[['lund2',22,13,-.4,'kettle']],text:'Tor ran the Kettle for thirty years, and never wrote anything down. He knitted it. There are nine scarves, and nobody can read them.',run:async $=>{await tell($,`It's full of scarves. They're all different. There's plain, and there's purl, and there are little knots, and every so often there's a red stitch that doesn't go with anything.
   ledger: Oh. Oh, how lovely. It is a log. It is thirty years of pressure readings, in wool. Every row is an hour. May I hold it?
   tomas: What's the red?
   ledger: The red is when it went bang.`)}},
 {f:'kn-2',goal:'Three more scarves are still tied to the valves. Read them.',text:'The scarves are a warning. There\'s something under the Kettle that wakes up every thirty years, and it\'s been twenty-nine and a half.',parts:[
  {f:'kn-a',at:['kettle',6,8,'A scarf with a pattern of waves'],run:async $=>tell($,`It goes up, and it comes down. It goes up a bit more. It's like breathing. It's been getting slowly deeper, for as long as he'd been knitting it.
    There's a note sewn into the end. "SHE SNORES."`)},
  {f:'kn-b',at:['kettle',11,8,'A scarf with nothing on it but knots'],run:async $=>{await choose($,'It\'s knots all the way along. There\'s a long one, and there are two short.',{read:['Read it with your thumb.','',{skill:'lore',dc:19,win:`It's dots and dashes. It says IF SHE SITS UP, SING.`,lose:`It's knots. You've got your thumb stuck in one.`,won:'kn-sing'}],ledger:['Give it to Ledger.',`ledger: "If she sits up, sing." I have checked it. I have checked it twice. It does say *sing*.`,{if:crew($,'ledger'),set:'kn-sing',like:['ledger',2]}],cut:['Unpick it, very carefully.',`In the middle there's a small brass key, with a label. "BIG DOOR. DON'T."`]})}},
  {f:'kn-c',at:['kettle',20,5,'A very small scarf, half finished'],run:async $=>tell($,`It's green, and still on the needles, and about long enough for a baby.
    There's a pattern pinned to it. "FOR LOTTE'S. BY SPRING."
    Somebody's going to have to learn to knit.`)}]},
 {f:'kn-3',at:['kettle',22,9,'The big door. (Don\'t.)'],text:$=>f($,'kn-song')?'The old digger under the Kettle sat up. Everybody sang. She lay down again. It’ll be somebody else’s turn in thirty years.':'You put the old digger under the Kettle back to sleep, the hard way. Somebody ought to knit it.',run:async $=>{await tell($,`It's hot. It's red. It goes down a very long way, and there's a machine at the bottom of it that's as big as the Keel. It's the one that dug the hole. They'd never been able to get it out again. So they'd built the town on top.
   It breathes in. It opens an eye.
   machine: IS. IT. *MORNING*.`);
   const a=await choose($,'It\'s starting to sit up. There\'s a good deal of town on top of it.',{sing:['Sing.',`You can't think of anything. Nobody can. There's a dreadful pause.
      And then Cass starts. It's what Eskil was singing. It's what they were all singing, up at the quarry. It's a song about going to bed. Everybody on Tern knows it.
      machine: OH. THAT. ONE.
      By the second verse, it's got its chin on its paws. You sing it six times, to be sure. You're all rather good by the end.`,{if:f($,'kn-sing'),set:'kn-song',like:['cass',2]}],
     no:['"No. Go back to sleep."',`machine: DON'T. *WANT*. TO.`]});
   if(!f($,'kn-song')){await battle($,[['walker',21,3,'The Digger’s Left Hand'],['walker',24,12,'The Digger’s Right Hand'],['burner',16,12,'Hot Spoil 1'],['drone',19,10,'Lamp Drone 1'],['drone',23,4,'Lamp Drone 2']],{scale:.82},`You've been patted. You've been put to one side, quite gently, with a girder over you, to keep you warm.`);await tell($,`machine: ALL. *RIGHT*. FIVE. MORE. YEARS.
     It goes down with a long, hot, happy sigh, and every lemon tree in the place shakes.`)}$.loot('burner');$.pay(80)}}]);
// ---------- a wedding ----------
T.side('wed','Corporal Finch\'s Wedding',['tn-heat'],[
 {f:'we-1a',at:['skerry',24,11,'Birk, with his good shirt on'],who:[['birk',23,10,2.8]],text:'Birk and Lotte never had a wedding. You\'ve got to give everyone a dinner, and neither of them could say why they hadn\'t.',run:async $=>{await tell($,`birk: We're not married. Nobody's said anything. You've got to give a dinner, you see. For everybody. That's how you do it. So we told people we were still thinking about it.
   birk: There's a baby. I think they've guessed that we've finished thinking.
   birk: I've got a ring. It's off a boiler. It's a good boiler.`)}},
 {f:'we-2a',goal:'A wedding on Tern wants four things: something hot, something sweet, something to stand under, and somebody to cry.',text:'You\'ve got something hot, something sweet, something to stand under, and somebody to cry.',need:4,parts:[
  {f:'we-hot',at:['kettle',16,8,'Lund, with a very large pot'],who:[['lund2',17,8,-1.2]],run:async $=>tell($,`lund2: Finch? Corporal Finch? And nobody thought to tell her sergeant?
     She's already rolling up her sleeves.
     lund2: I can do you two hundred gallons. It'll taste of pipe.`)},
  {f:'we-sweet',at:['strand',11,4,'Ragna\'s last secret'],who:[['ragna',12,4,-1.2]],run:async $=>tell($,`ragna: I've no sugar. I haven't had sugar since the *Marie*.
     She looks at you. She looks over her shoulder. She lifts up a floorboard.
     It's a very small tin. It rattles.
     ragna: It was for my funeral. You've got to have something nice. Well. They can have it plain.`)},
  {f:'we-arch',at:['farlight',16,10,'A great deal of driftwood'],who:[],run:async $=>tell($,`It's the rib of a ship, as tall as a house, and curved like a cat. It must have come off one of the first ones.
     There's a name cut into it, right at the top, where nobody'd ever have seen it. It says FINCH.
     cass: That's… That's her gran. She was the carpenter.`)},
  {f:'we-cry',at:['relief',20,8,'Commander Vane, not doing anything'],if:'tn-relief',who:[['vane',19,7,1.4]],run:async $=>tell($,`vane: A wedding? One of ours? I really don't think… I'd only stand there.
     You say that that's the job.
     vane: I've a dress uniform. I haven't had it on since my daughter… I'd have to see if it still does up.`)},
  {f:'we-cry2',at:['thing',18,7,'Magnus Bly, already crying'],if:'!tn-relief',who:[['magnus',17,7,1.4]],run:async $=>tell($,`magnus: I'm not. It's the lamps. Is it Finch? Is it little Finch?
     He'll do.`)}]},
 {f:'we-3a',wait:'tn-lamp',at:['thing',9,5,'A wedding'],who:[['birk',9,3,0],['lotte',11,3,0],['solveig',10,2,0],['cass',12,4,-1],['lund2',13,6,-2.6],['ragna',7,6,2.6],['una',6,5,1.4],['nils',12,8,3]],text:'Corporal Finch and Birk were married under the rib of her grandmother\'s ship. There was a dinner. Everybody had seconds.',run:async $=>{await tell($,`Everybody's brought a chair. Everybody's brought a dish. You can't see the tables.
   solveig: Now. I've married a hundred and four of you, and I've buried a good few more, and I'll tell you what I tell everybody. It isn't the big things. It's who gets up.
   solveig: Birk. When it's thirty below, and it's four in the morning, and he's yelling. Who gets up?
   birk: I do.
   solveig: Lotte?
   lotte: *I* do.
   solveig: Well, there you are. That'll last.`);
   await tell($,`Cass is the best man. He's got the ring. He's got it in the first place that he looks, and he's so surprised that he drops it.
   It rolls. It rolls a long way, between a great many boots, and it stops against a very old one. Harald Sorley's chair's got a cushion on it.
   lund2: Patrolman.
   cass: Yes, Sergeant?
   lund2: You've got flour on your ear.`);
   await choose($,'Somebody\'s found the other half of the tuba.',{dance:['Dance.',`You dance with everybody. You dance with the goat. At some point you're dancing with Commander Vane, and he's got his eyes shut, and he's very good.`,{like:['caldis',1]}],
     dish:['Do the dishes.',`There are four hundred plates. There's a queue of people to help you. It's warm, and there's steam, and somebody's flicking somebody else with a cloth.
      juno: This is the best bit. It's always the best bit.`,{like:['juno',1]}]});$.like('cass',2);$.perk('kits')}}]);
