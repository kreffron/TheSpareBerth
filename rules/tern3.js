// Tern, the end of it: the Hundred Steps, a name nobody wanted said, the relief of Post Eleven, and who feeds whom.
import {tell,choose,chat,crew,aboard,known} from './kit.js';import {parts,Count} from './leave.js';
import {must} from './perpetua.js';
import {T} from './tern.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
T.chapter({f:'tn-steps',goal:'Landfall is camped in the old quarry, the Hundred Steps. Find a way in to Rask.',need:2,parts:[
  {f:'rs-boys',at:['redoubt',9,2,'Boys, round a stove'],who:[['recruit',10,3,-1.2]],run:async $=>{await tell($,`There are about twenty of them. They're all somebody's son or daughter, and they've all got the same hat. Somebody's grandmother has been busy.
     recruit: You're the ones from the ship. We heard. We have the log on as well. Everybody does.
     recruit: Is it right? Are our mams hungry?`);
    await choose($,'They\'re eating porridge. They\'re eating it as if it might be taken off them.',{home:['"They\'ve got nineteen days of food left, at home. Did anybody say?"','',{skill:'persuasion',dc:20,lever:'hu-boys',win:`Nobody says anything. A girl at the back puts her spoon down, very carefully, so that it doesn't make a noise.
      recruit: He said they were fine. He said they'd got lamps in.
      By the time that you get to the top of the steps there are eleven hats on the ground.`,lose:`recruit: That's what he said you'd say.
      But he's stopped eating.`,won:'rs-left',like:['cass',1]}],
      join:['"Where do I sign up?"','',{skill:'deception',dc:19,win:`They're so pleased. They find you a hat. They tell you where everything is, all at once: the guns, and the grain, and the big warm box that runs the heaters.`,lose:`"You're old," says somebody, not unkindly.`,won:'rs-hat'}],
      leave:['Leave them to their breakfast.',`You take the long way round. Behind you, somebody starts to sing. It's the same thing that Eskil was singing.`]})}},
  {f:'rs-core',at:['redoubt',19,13,'A big square box, humming'],run:async $=>{await tell($,`It's the core. It's about as big as a coffin, and it's got forty heaters hung off it, on a string.
     tomas: Hello. Oh, you poor thing. What have they got you doing?`);
    await choose($,'It\'s the only thing between twenty children and thirty below. It\'s the only thing between six hundred people and no fish.',{swap:['Rig their heaters to the generator on the crawler. Take the core.','',{skill:'engineering',dc:20,win:`It takes twenty minutes, and nobody's heater so much as flickers.
      tomas: You see? You only ever had to ask it.`,lose:`Half of the heaters go out. Somebody shouts. You've got it on the sledge, though, and you're not giving it back.`,won:'rs-warm',like:['tomas',1]}],
      take:['Take it now. They\'ve got coats.',`The lights go down all along the quarry, one step at a time. It's very quiet, and then it isn't.
       juno: There's kids in those tents.
       You tell her they've got coats.`,{set:'rs-cold',like:['juno',-1]}],
      mark:['Leave it for now. Mark it for the way out.',`You chalk a cross on it. You feel a bit silly. It's the only square box in the place.`]})}},
  {f:'rs-ilse',at:['redoubt',20,8,'A woman, checking a list twice'],who:[['ilse',21,7,-1]],run:async $=>{await tell($,`She's got short gray hair, and a pencil, and a rifle that she isn't holding, because she doesn't need to.
     ilse: You're loud. All of you. It's the boots.
     ilse: I'm Ilse. I do the lists. He does the talking. If you've come to shoot anybody, could you do it after two? I've got forty blankets to get round.`);
    await choose($,'There\'s a line on her list that\'s been crossed out. It\'s been crossed out so hard that it\'s gone through. It says INTENT, 7.',{seven:['"There were seven of them. They\'d sat down together."',`She doesn't look up. The pencil's stopped, though.
      ilse: We were told that it was a gunship.
      ilse: I hung the third charge. It was the third one that got her. I've done the angles.
      ilse: I went in, afterwards. I'm the only one that did. I thought, if I do the lists, then at least somebody will always know how many.`,{set:'ilse-true',like:['neve',1]}],
      food:['"Why\'s the grain up here, and not down there?"',`ilse: Because if they're fed, they'll say thank you, and shut the door. He's right about that. I grew up here too.
      ilse: He's right about nearly everything. It's the ones who're right about nearly everything you want to watch.`,{set:'ilse-doubt'}],
      after:['"What happens after two?"',`ilse: The relief ship. Didn't you know? She's coming in tomorrow. *Constancy*. Two hundred and forty aboard. He's very pleased. He's been waiting for one of those.`,{set:'ilse-ship'}]})}}],run:async $=>{await tell($,`There's a tent at the top with a carpet in it, and a green lamp in the window.`)}},
{f:'tn-rask',id:'rask',at:['redoubt',14,13,'Aksel Rask, with the door open'],who:[['rask',14,12,0],['ilse',16,12,-1]],goal:'Talk to Aksel Rask. He\'s left the door open.',run:async $=>{await must($,'neve','Neve\'s come up on the second sledge. She didn\'t ask. She\'s got her hood down. "He knows me," she says. "It\'s better if it\'s me."');await must($,'cass','Cass is waiting by the carpet. He\'s wiped his feet.');
  await tell($,`rask: Come in. Sit down. It's only oats, I'm afraid, but there's a lot of it.
   rask: Hello, Neve.
   neve: Hello, Aksel.
   rask: You look tired. Is it still forty a year? They talk about you, you know. They call you the Ferry.
   cass: …
   Cass has got his spoon halfway up. He's stopped.`);
  await tell($,`rask: You've been to the *Intent*. All right. Then I won't insult you.
   rask: I strung those charges. I was told that she was a gunship, and I believed it for about a day and a half. And then I stood in that hold. And I thought: I can carry this down the hill, and they'll weep, and they'll thank Earth for it. And they'll go back to paying. And in ten years there'll be another bill.
   rask: Or I can wait until they're ready to be angry. I'd got it down for the spring.
   rask: And then that young man reads it out over the soup, and I look down the hill, and they're coming out with a pram.
   cass: I'm sorry, sir.
   rask: You really are, aren't you?`);
  const a=await choose($,'He really is sorry. He\'s sorry in the way that people are about the weather.',{nils:['"Nils is nine. How angry do you need him?"',`It goes in. You can see it go in. You can see him take it out again, and look at it, and put it with the others.
     rask: I know how old he is. I'm his uncle.`,{like:['cass',1],set:'rask-nils'}],
    right:['"You\'re right about Earth. You\'re wrong about them."',`rask: Am I? You had supper down there. Did anybody tell you they were hungry?
     rask: You can't save people like that. You can only wait until they fall over, and make sure you're standing there.`],
    letter:['"I\'d like my letter."',`rask: It's in the sewing box. Help yourself.
     He waves at it. He means it. It's got a pincushion on top.`]});
  await tell($,`It's the fourth sheet, the same cream paper. You read it standing up.
   "…Landfall was informed of this at the same time as you, by its own sources, and has chosen to say nothing. We understand that it finds the silence useful. We'd ask you to forgive them. We have all found it useful…"
   ledger: That is another of them. I have put it next to the others. The edges fit, but the words do not. There is something laid across it. It wants a key.`);$.set('letter-4');
  await tell($,`neve: You knew. You all knew nobody was coming. You've been recruiting off it.
   rask: And they came, didn't they?
   rask: There's a ship due at Post Eleven tomorrow. The *Constancy*. Two hundred and forty people in blue. I'd like the codes for the post's air, Neve. Just the outer ring. I'd like the lights to go out on something that they'll notice.`);
  await tell($,`Nobody moves.
   rask: You did it for us before. You were quick about it.
   rask: Corrigan. She never told you? It was the best thing we ever –
   cass: What did he say?`);
  const b=await choose($,'It\'s very warm in here. Neve\'s looking at you. It isn\'t a plea. She\'s just waiting to see which way it\'s going to come from.',{her:['"Neve. You tell him. I\'m right here."',`neve: It was me. It was my codes.
     neve: They said it'd be empty. They said they'd just put the lights out. I gave them the numbers over a cup of tea. It was two hundred and six people, Cass. I've got a list.
     neve: He's number ninety-one. Dele Idowu. Music. I didn't know he'd got a brother. I'd have… I don't know what I'd have done.`,{set:'co-neve',like:['neve',3]}],
    you:['Tell him yourself. Plainly.',`You say it. It doesn't take long. It's surprising how short it is.
     neve: It's true.
     neve: He's ninety-one. On my list. I know all of them.`,{set:'co-you'}],
    lie:['"He\'s lying, Cass. He wants you angry."',`cass: Oh.
     He looks at you. He looks at Neve. He's twenty-three, and he's been listening to people on a radio for two years, on his own, in the dark. He knows what it sounds like.
     cass: No, sir. He isn't.
     cass: I wish you hadn't done that.`,{set:'co-lie',like:['cass',-3]}]});
  await tell($,`Cass puts the bowl down. He puts the spoon in it, and he moves it so that it's straight.
   cass: He'd got a concert. He was going to play the slow one.
   cass: I joined up to find you, ma'am. I'd narrowed it down to a ferry pilot. I was going to say something. I'd written it out.
   Rask is watching. He's leaning in, a very little. He's waiting. You've seen that look, on somebody at a hole in the ice.`);
  await tell($,`cass: And you'd like me to be angry, sir, wouldn't you? You'd like me to do it now. In here. It'd be useful.
   cass: No, thank you.
   He stands up. He's a lot taller than Rask. Nobody'd noticed, including him.
   cass: Aksel Rask, there are two hundred and forty people coming to my post, and I'm in. I'm on watch. You're not having the codes. And I'm arresting you, for the *Good Intent*. I've got a form.`);$.like('cass',1);
  if(f($,'rs-left')||f($,'ilse-true')){await tell($,`ilse: I'd go with him, Aksel.
     She's got the rifle now. She isn't pointing it at you.
     ilse: I've made a list. It's got us on it.
     It would have been a quiet sort of ending. But there are nine people outside who've heard every word, and they haven't got lists.`);$.set('ilse-turned')}
  await battle($,[['rogue',14,10,'Landfall Captain Voll'],['trooper',9,11,'Landfall Rifle 1'],['trooper',19,11,'Landfall Rifle 2'],['burner',12,8,'Landfall Welder'],['mender',16,8,'Landfall Medic'],...(f($,'ilse-turned')||f($,'rs-hat')?[]:[['spotter',21,4,'Landfall Lookout'],['raider',6,8,'Landfall Hauler']])],{scale:f($,'ilse-turned')?.82:.95,goal:{type:"leader",text:"Put Voll down, and the rest will start thinking about their mothers."}},`You wake up on the carpet. Somebody's put a cushion under your head. It's Cass. He's holding a table leg, and he's in the doorway, and nobody's got past him yet.`);
  await tell($,`Rask hasn't moved. He's sitting among the bowls with his hands on his knees.
   rask: You'll feed them. And they'll say thank you. And it'll all go on.
   cass: Yes, sir. I expect it will.`);
  await choose($,'He\'s the last person on Tern with a green lamp.',{take:['"Bring him home. His people can decide."',`ilse: His mother's still got his chair.`,{set:'rask-home',like:['cass',1]}],
    go:['"Get off this world, Aksel."',`He goes at dawn, on foot, toward the eastern hulls. He takes the lamp. You don't find out what he does with it until much later.`,{set:'rask-gone'}],
    work:['"There\'s two hundred tons to carry down that hill. You\'re on the first sledge."',`rask: …That's it?
     You say it isn't. It's only the first sledge. There are four hundred.
     He gets up. He looks round for his gloves. Somebody hands them to him. It's Ilse.
     rask: And after that?
     ilse: After that, there's the washing-up.`,{if:known($,'d'),tag:'Known for doing your duty',lean:'d2',set:'rask-home',like:['cass',2]}],
    lock:['"Post Eleven\'s got a cell. Hasn\'t it?"',`cass: It's got the herbs in it, sir. I can move the herbs.`,{set:'rask-cell'}]});await $.level(Math.min(15,$.S.level+1))}},
{f:'tn-truth',id:'ct',at:['redoubt',22,11,'Cass, sitting on a sledge'],who:[['cass',22,10,2.4]],goal:'Cass has gone to sit on his own. Somebody should go after him.',run:async $=>{await tell($,`He's got the clarinet case on his knees. He's not opened it.
   cass: I've been trying to be angry at her. I had it all ready. It's five years' worth. And then she knew what number he was.`);
  const a=await choose($,'It\'s so cold that the stars have got edges.',{moved:['"She\'s moved four hundred and thirty people since. She counts them against it."',`cass: Does it work?
     You say you don't think so.
     cass: No. I've had sixteen. It doesn't, does it?`,{like:['cass',1],set:'co-understand'}],
    angry:['"You\'re allowed to be angry, Cass."',`cass: Is there a form?
     It takes you both a moment. And then he's laughing, and then it's not laughing, and you sit there, and you look at the stars, until he's finished.`,{like:['cass',2],set:'co-wept'}],
    order:['"I need you both. Can you work with her?"',`cass: Yes, sir.
     cass: I'd have liked you to have asked it the other way round. But yes, sir.`,{set:'co-order'}]});
  await tell($,`Neve's come up behind you. She doesn't make any noise. She's got a piece of paper, and it's been folded so often that it's coming apart.
   neve: You can have it. The list. I know it by heart anyway.
   cass: No, ma'am. You keep it.
   cass: Would you… Would you read me the ones on either side of him? I'd like to know who he was sitting with.
   She sits down on the other end of the sledge.
   neve: Ninety. Anna Bright. She was nine. She'd got a recorder.`);$.set('co-done');$.like('neve',1)}},
{f:'tn-heat',goal:'Take the core back to the Kettle, and wake it up.',parts:[{f:'he-core',at:['kettle',4,9,'The empty place, with bolts round it'],run:async $=>{await tell($,`It goes in with a sound like somebody sitting down in their own chair. The bolts are still in their tin.
    tomas: Blue scarf. Slowly. Now the yellow. Now, everybody who isn't me, go and stand behind something.
    A cough. A long, long breath, coming up from somewhere under the world. And every pipe in the place starts to sing.`);
    await tell($,`gudrun: You'll want to look out of the window. There's men on the road.
     They've come from the quarry. They're the ones who didn't hang up their hats. They've got the last of the charges, and they've worked out that a cold town's an angry one.`);
    await battle($,[['burner',19,12,'Landfall Welder 1'],['trooper',22,3,'Landfall Rifle 1'],['raider',24,9,'Landfall Hauler 1'],['burner',14,9,'Landfall Welder 2']],{scale:.72,goal:{type:'seize',need:5,text:'Stay between them and the Kettle while it wakes.',waves:[{at:2,foes:[['trooper',24,13,'Landfall Rifle 2'],['spotter',20,2,'Landfall Lookout']]},{at:4,foes:[['enforcer',17,9,'Landfall Sergeant'],['raider',19,12,'Landfall Hauler 2']]}]}},`You wake up. It's still running. Gudrun's sitting on the blue valve with a frying pan.
      gudrun: They've gone round the back. I'd get up if I were you.`)}}],run:async $=>{await tell($,`It's an hour before anybody notices. Then there's a drip. It's off the roof of the Keel. There's another.
    nils: It's raining!
    It isn't. It's just that somewhere's got warm. But he's never seen it, and he's got his tongue out, and nobody's going to tell him.
    pip: Shh. Everybody. Shh.
    You shh. And from a long, long way down, under the street, under the ice, something whistles.`)}},
{f:'tn-relief',id:'vane',at:['post',14,7,'Six people in clean blue uniforms'],who:[['vane',14,6,-1.5],['ensign',16,7,-1.5]],goal:'There are six people in clean blue uniforms at Post Eleven. Cass has been waiting two years for this.',run:async $=>{await must($,'cass','Cass is already at the lock. He\'s pressed it again. He\'s got his cap on.');await tell($,`Cass is at attention. He's crying a bit, and he's got it well under control.
    vane: You're Idowu? Good Lord. Where's everybody else?
    cass: On their rounds, sir. I mean… There's only me, sir. The watch has been kept. It's all in the log.
    vane: I'm sure it is. Commander Vane, *Constancy*. You're relieved, Patrolman. Well done. There's a medal for this, I think. Ensign, is there a medal?
    ensign: There's a letter, sir.`);
  await tell($,`vane: Right. We're to strip the post. Reserve air, fuel, instruments. You're to come along with it. Four hours.
    cass: And the grain, sir? For Tern?
    vane: What grain?
    cass: …The relief, sir.
    vane: You're the relief. I mean, we're relieving *you*. There's nothing in here about Tern. They left, didn't they?`);
  await tell($,`It's very quiet. The kettle clicks off.
    cass: There are six hundred and eleven people down there, sir. If something goes wrong with the Kettle again, then that's their air.
    vane: I know. I can count. I've got Secunda on half rations and a riot every week. I don't like it. I've got it in writing.`);
  const a=await choose($,'He\'s gray in the face. There\'s a darn in his glove. He\'s not a wicked man. He\'s just been handed a piece of paper.',{page:['"Page one, Commander. What does your oath say the post is?"','',{skill:'persuasion',dc:21,lever:'co-wept',win:`cass: "The watch shall be kept wheresoever there be persons in want of it." It's on page one, sir. I used to think it was about the station.
      Vane takes the book. He's not opened one in years. He reads it, with his lips moving.
      vane: Well, blast.`,lose:`vane: It says a lot of things, son. I had it by heart, once.`,won:'va-turned',like:['cass',2]}],
    letter:['Show him the letter. All four parts.','',{skill:'insight',dc:20,win:`He reads the first page, and he sits down on somebody's bunk. It creaks. It hasn't been sat on for two years.
      vane: "Look to your own defense, and your own bread." Eleven weeks. They've had this for eleven weeks. And they sent me out here for some bottles of air.`,lose:`vane: That's above my grade. That's a long way above my grade. I didn't see that.
      He's gone even grayer.`,won:'va-turned'}],
    cass:['"It isn\'t my post. Cass?"',`Everybody looks at him. He'd very much like it if they didn't.
      cass: I can't be relieved, sir. I'm sorry. I've looked it up. It's got to be "properly". And I don't think… I don't think that this is properly.
      cass: I'd like to stay on watch. You can put it down as mutiny. I've got the form.`,{set:'ca-refused',like:['cass',3]}]});
  if(f($,'ca-refused')&&!f($,'va-turned')){const c=await choose($,'Vane looks at the form. It\'s been filled in. It\'s got yesterday\'s date on it.',{tea:['Put the kettle on.',`There are twelve cups. There've always been twelve cups. You take down eight.
      ensign: Sir? I'm from Pell. My mum's on half rations too. I don't… I'm not carrying that. Sir.
      Another one of them puts down his crate. And another.
      vane: Oh, for heaven's sake. All right! All right. Milk?`,{set:'va-turned'}],push:['"You heard him, Commander."',`vane: I did. I was rather hoping that I hadn't. Sergeant.`]})}
  if(!f($,'va-turned')){await tell($,`vane: I've got my orders. I'm sorry. I really am. Sergeant, clear the corridor.
     cass: Sir, please don't. I've just done that floor.`);
    await battle($,[['enforcer',19,7,'Marine Sergeant'],['trooper',20,5,'Marine 1'],['trooper',21,6,'Marine 2'],['gunner',17,6,'Marine Gunner'],['mender',19,9,'Marine Medic']],{scale:.86,goal:{type:"leader",text:"They’re only doing what the sergeant says. Put him down, gently."}},`cass: They've had a tenth, sir. They've got to come back for the rest. I've, ah. I've moved the labels.`);await tell($,`Nobody's dead. Cass went round and checked. He's bandaging the sergeant.
     vane: I'm going to report that you had twelve men.
     cass: Thank you, sir. We did.`);$.set('va-beaten')}
  else await tell($,`vane: I've got sixty tons of stores in the hold that nobody's written down. I was going to be clever with it. How many did you say? Six hundred?
     cass: And eleven, sir.
     vane: I'll have to put it down as something.
     cass: There's a form, sir. It's called "Relief".`)}},
{f:'tn-meet2',id:'sledges',at:['skerry',18,11,'Sledges, and a lot of shouting'],who:[['una',12,11,1.5],['magnus',21,11,-1.5],['ragna',18,13,3],['eskil',14,14,2.6],['birk',20,14,-2.4],['lotte',19,15,3],['gudrun',15,12,1.2],['nils',17,15,3],['solveig',16,16,3],['pip',12,14,2]],goal:'The sledges are coming up into Skerry, and nobody\'s in charge of them. Go and see.',run:async $=>{const told=any($,'una-self','una-told');
  await tell($,`Nobody's called a meeting. It's just that all of the sledges have got here at once, and they won't fit through the Store door.
     There's forty tons of oats in the street. Every sack's got GOOD WISHES printed on it.
     ragna: Who's counting? Somebody's got to be counting!
     magnus: Don't ask me to count anything.
     Someone's dropped a sack on one of his cheeses, and it's split. It's pine.
     birk: That's wood.
     magnus: They're all wood. There's sand in the flour. It was nineteen days, and that was a week ago. I made them with little holes.
     eskil: I had a bite of one in November. I didn't like to say.`);
  await tell($,`ragna: It was my last cake!
     She's shouted it. Nobody shouts in Skerry. You can hear it go off down the hill.
     lotte: We've had next door's fish four times!
     gudrun: You looked hungry!
     lotte: *You* looked hungry!
     And then it's all of them. Three hundred people are standing in the snow, shouting at one another about who was thinner. There's ninety years of it. Solveig's got the smaller children under her coat, and she's shouting as well.`);
  if(f($,'una-self'))await tell($,`Una comes out of the Keel. You're next to her, not in front. It goes quiet from the back.
     She tells them. It's all of it: the light, and the bang, and the bell, and what she said in that room about her grandfather. It takes four minutes.
     una: That's what I did. I'd like somebody to be angry with me now, please. I've been waiting for ever so long.
     gudrun: I had a boy who'd be six.
     una: I know, Gudrun.
     gudrun: You held my hand. You stood there and held my hand, and you *knew*.
     She goes in, and she shuts her door. You can hear the bolt. You didn't know that anybody here had one.`);
  else if(f($,'una-told'))await tell($,`You tell them why. You have to shout it, and it isn't something that you'd choose to shout. Una stands on the step of the Keel with her hands folded, and nods at the places where you've got it right.
     gudrun: I had a boy who'd be six.
     It's all she says. She says it quite gently. Then she goes in, and she shuts her door, and you can hear the bolt. You didn't know that anybody here had one.`);
  else await tell($,`Una's come out with a broom. She's sweeping the step of the Keel. They're shouting about cake, and about fish, and nobody's said one word to her.
     gudrun: Good evening, Una.
     It's perfectly polite. Una looks as though she'd sooner have been hit.
     cass: …`);
  const a=await choose($,'Somebody\'s put a sack in your arms. About sixty people have stopped shouting, to see where you\'re going to put it down.',{earth:['Read out the label. "Somebody sent you this, and never heard back. Write to them. As equals."',`cass: I'd be very proud, sir. If they would. I'd come down and bring it myself. I'd wear my gloves.
      birk: What do you say, though? To people that you've…
      una: "As equals". You'd have to write that down for us, Captain. In quite big letters.
      It's the first thing she's said that anybody's looked round for.`,{if:f($,'va-turned'),set:'tn-earth',like:['cass',1]}],
    landfall:['"Rask had one thing right. There are ten more worlds like this one. Stand with them, and feed each other."',`ilse: I'd bring you the names. I've got them all. There are good people on that list. It's only the one at the top that needs crossing out.
      ragna: No more charges. No more secrets. If we join it, then we'll be it, and it'll have to put up with us.`,{if:f($,'ilse-turned')||f($,'rask-home'),set:'tn-league',like:['neve',1]}],
    trade:['"Four thousand people at Halfway have got no beds and no water. You\'ve got two hundred empty ships, and a world made of ice. *They* need *you*."',`The rest of the shouting stops. You can see them all starting to count.
      magnus: How many beds?
      ragna: You mean that they're in trouble? Well, why didn't you say so? Those poor people! Birk, how many of those hulls'll still hold heat? We've got too much ice. We've got more than we know what to do with!
      cass: Sir. That was… Sir, that was beautiful.`,{set:'tn-trade',like:['cass',2]}],
    own:['Put it down on the nearest step. "It\'s yours. You don\'t owe anybody for it."',`birk: That's not my step. That's next door's.
      He looks at it. He looks at next door.
      birk: Oh, hang it. Come round and have some, then.`,{set:'tn-own'}]});
  if(a.id==='earth')$.stand('protectorate',2),$.stand('landfall',-1);if(a.id==='landfall')$.stand('landfall',2),$.stand('protectorate',-1);if(a.id==='trade')$.stand('protectorate',1),$.stand('landfall',1);
  if((a.id==='own'||a.id==='trade'&&!told)&&!any($,'dr2-a','le-tea')){$.set('tn-lost');await tell($,`It's more than a week before everybody in Skerry's speaking to everybody else.
     Old Harald Sorley says he isn't hungry. He says it on the Monday, and on the Tuesday, and on the Wednesday. Next door's got its door shut, and there's nobody to say, "Yes, you are."
     cass: He used to wave, sir. When I went over. I never knew that that was him.`)}
  await tell($,`There isn't a vote. Nobody thinks of it. By dark the street's empty and the Store's full, and it turns out that it's been decided.
    There's a lamp in every window again. But there are doors shut all the way down the hill, and nobody's crossing the street.`)}},
{f:'tn-night',at:['skerry',16,10,'Bells, from the Strand'],who:[['una',14,8,.4],['ragna',17,8,-.6],['cass',18,11,-1]],goal:'Bells are ringing down at the Strand. Go and see.',run:async $=>{await tell($,f($,'rask-gone')?`ragna: It's Aksel. He's got them all. He's been round the eastern hulls. He's got everybody who's cold, and everybody who's cross.`:`ragna: It's the bond men! It's all of them. They've had word that there's two hundred tons of something, and there's not a thing in Skerry that they haven't got a paper on.`,`una: How many?
     ragna: *Too* many.
     una: Good Lord. She's learned to say it.
     And then somebody comes out of the blue hull with a bread knife. And somebody comes out of the pale one with half a door. There's a big woman in a gray scarf with a soup ladle, and she's got twelve children behind her, and she's telling them very firmly to go in.`);
  const own=f($,'rask-gone')?'Landfall':'Bailiff';
  await battle($,[['trooper',3,6,own+' Rifle 1'],['raider',2,4,own+' Hand 1'],['burner',4,9,own+' Torch'],['spotter',2,10,own+' Lookout']],{scale:.72,goal:{type:'guard',ward:['enforcer',15,9,'Una Thorsen','una'],text:'Hold the street with half the town behind you. Keep Una on her feet.',waves:[{at:2,foes:[['trooper',14,17,own+' Rifle 2'],['trooper',11,17,own+' Rifle 3']]},{at:4,foes:[['enforcer',28,8,own+' Sergeant'],['mender',29,9,own+' Medic']]}]}},`You wake up in a chair. It's your chair. It's got your name on it, in chalk. Three hundred people are standing in front of it.
     una: Get up, Captain. You've had your go at speaking. Now it's the other bit.`);
  await tell($,`They run. They run as far as the ice, and they stop, because Eskil's down there with Bertha.
    "THE COUNCIL APOLOGIZES," says Bertha, "FOR ANY INCONVENIENCE."`);await $.level(Math.min(15,$.S.level+1))}},
{f:'tn-lamp',id:'lamp',at:['skerry',14,5,'A dark window'],who:[['nils',15,6,-2.4],['cass',13,7,2]],goal:'It\'s late, and it\'s over. There\'s something odd about the Speaker\'s window.',run:async $=>{await $.ui.fx?.('lamps',1);await tell($,`It's snowing: the soft sort. There's a lamp in every window in Skerry.
    All but one.
    nils: She's put it out. Una's put her lamp out.
    It's a small red hull, at the end of the row. There's nothing in the window but the dark. You can just see her, behind it, sitting very straight at the table with her hands in front of her.
    cass: Nobody's ever done that, sir. Not in ninety years.
    Nobody's been to see her since the sledges came. They nod. They say good evening.`);
  await tell($,`A door opens. It's Gudrun. She's got a pan with a cloth on it. She doesn't hurry. She goes across the snow, and she doesn't knock.
    gudrun: I'm still angry.
    una: I should hope so.
    gudrun: Budge up, then.
    Another door opens. Then there's Birk, with a fish. And there's Magnus, and he's got a real cheese; you don't know where he's had it. There's Eskil${f($,'tn-toes')?', on his stick':''}, and Pipaluk, and Lotte with the baby.`,
    f($,'tn-lost')?`Harald Sorley's chair goes by, with nobody in it, because somebody thought it ought to come.`:`Old Harald Sorley's got the cake plate. There's a cake on it.`);
  await $.ui.fx?.('lamps');await tell($,`And then there's a window that goes dark, across the street. And there's another. All the way down the hill, one after the other, they're putting them out. And every time that one goes out, a door opens.
    solveig: Would you look at that. That's the best thing I've ever seen, and I've seen the Pope.
    cass: Sir? Have we got anything?`);
  await choose($,'It\'s completely dark, and the whole street\'s full of people carrying dinner.',{biscuits:['"We\'ve got biscuits. It\'s Thursday."',`He runs. He falls over twice.`,{like:['cass',2]}],
    ask:['Put your own lamp out.',`You stand there, in the dark, with nothing in your hands. It's a good deal harder than you'd have thought.
      It takes about four seconds. It's a small mitten, and it's got a boiled egg in it.
      nils: You can have half.`,{set:'tn-egg',like:['cass',1]}],
    watch:['Stand and watch.',`You think you'll remember it. You think it might be the sort of thing that you get out, and look at.`]});$.goal('Say goodbye to Skerry, and lift off from the Spare Berth.')}},
{f:'tn-done',id:'tnleave',at:['ship',22,7,'Lift off'],goal:'The Spare Berth is ready.',run:async $=>{$.set('tn-over');await tell($,`Cass has got his bag. It's a very small bag.
    cass: I've left the tapes running, sir. And Lotte's coming up on Sundays, and Birk's doing the log. He can't spell. I said it didn't matter.
    cass: I hung the coat back up. It isn't empty. It's just… It's covered.`,
    `cass: Una says I'm to tell you, sir. There was a lady here, the day before we landed. Gray gloves. She'd some lads with her in masks, and one of them had got frostbite. Sister Solveig gave them all supper.
    cass: She asked if you'd been by. And when they'd gone, there were nine days' rations under the plates. She'd thought that nobody saw.
    caldis!: She'll have gone without, you know. She always… They always do, that sort.
    He's drying the same cup. He's been drying it for some time.`,
    f($,'co-wept','co-neve')?`Neve's in the doorway. She's got a cup in each hand. She holds one of them out, and doesn't say anything, and he takes it, and he doesn't either.`:`Neve's in the doorway. She goes away again, before he's looked up.`);
  const{finish}=await import('./chart.js');await finish($,'tn',summary($),{title:'Tern',text:Count(parts($.S))+' parts of the letter. Six hundred and eleven people have had their supper.'})}});
export function summary($){const x=k=>f($,k),o=[];o.push(x('tn-earth')?'Tern signed the Common Air again, as an equal. It’s in big letters.':x('tn-league')?'Tern joined Landfall, and is making it hold its meetings on a Tuesday.':x('tn-trade')?'Halfway needed water and beds. Tern had far too much of both, and was delighted to help.':'Tern ate the oats, and owes nobody anything.');
  o.push(x('una-self')?'Una Thorsen told them herself. You stood next to her.':x('una-told')?'You told Skerry why Una had done it.':'Una Thorsen never said why she’d kept it. Nobody’s asked her.');o.push(x('va-turned')?'The Constancy came for the air, and left sixty tons of dinner.':'Commander Vane reports that Post Eleven has twelve men.');
  o.push(x('co-neve')?'Neve told Cass about Corrigan Station herself.':x('co-lie')?'You lied to Cass about Corrigan Station. He knew.':'You told Cass about Corrigan Station.');if(x('tn-toes'))o.push('There’s fish under the ice again. Old Eskil went out for one that nobody needed, and lost two toes.');if(x('tn-fewfish'))o.push('Old Eskil came home with all of his toes. There were fourteen fish left, and nobody’s to touch them until Pipaluk says.');if(x('tn-lost'))o.push('Harald Sorley said that he wasn’t hungry.');o.push(x('rask-home')?'Aksel Rask is home. His mother’s lit the green lamp, and he’s peeling potatoes.':x('rask-gone')?'Aksel Rask walked away, with his lamp.':'Aksel Rask is in the cell at Post Eleven, with the herbs.');
  for(const k in $.S.quests)if($.S.quests[k].d&&T.titles[k])o.push($.S.quests[k].s);return o}
// People who’ve something to say when there’s nothing pressing
T.talk('post','cass',9,7,0,'Cass, on watch','cass-gone',chat('tcass','cass: All quiet, sir.'))
.talk('strand','ragna',10,6,-1.5,'Ragna, harbormistress',['tn-strand','!tn-meet2'],chat('trag',`ragna: You're thin. Has nobody told you?`,`ragna: I was saying to Harald. I said, "They're never government. They wipe their feet."`,`ragna: Those hulls? My gran came in that one. Third from the left. There were ninety of them, and a cow.`))
.talk('strand','ragna',10,6,-1.5,'Ragna, harbormistress','tn-meet2',chat('trag2',`ragna: I'm hungry. There! I've said it four times today. It gets easier. Birk says I'm showing off.`,`ragna: Somebody's given me an egg. I don't know what to do with myself.`))
.talk('strand','pip',22,13,-2.4,'Pipaluk',['tn-dive'],$=>tell($,$.next('tpip',f($,'tn-fewfish')?[`pip: Fifteen! I counted it twice. It's about as long as a match.`,`pip: Nobody's to fish till I say. I've told them. I've told Eskil twice.`,`pip: I tug twice, now, even when there's nobody up here. It's just to say.`]:[`pip: Shh.`,`pip: There's a big one down there. I've named her after my mother. She won't come when she's called.`,`pip: I tug twice, now, even when there's nobody up here. It's just to say.`])))
.talk('skerry','gudrun',10,6,-1.5,'Gudrun','ho-a',$=>tell($,$.next('tgud',f($,'tn-lamp')?[`gudrun: Come in. There's nothing much. That's allowed now.`,`gudrun: The little one asked for seconds. Out loud. I had to go and stand in the yard.`]:[`gudrun: You'll have some more? There's heaps.`,`gudrun: I've turned the lamp up. It was looking a bit low.`])))
.talk('skerry','lotte',26,11,-2,'Lotte','ho-b',$=>tell($,$.next('tlot',f($,'tn-relief')?[`lotte: He said no to a commander? Cass did?
   lotte: I'm going to have to sit down. Hold Cassius.`]:[`lotte: Is he eating? He says he's eating.`,`lotte: I left him the recipe. I didn't leave him any sugar. I think about that.`])))
.talk('skerry','birk',23,10,2.8,'Birk',['ho-b'],chat('tbirk',`birk: It's a very light door. It's a sheet. You get used to it.`,`birk: She was a corporal, you know. I still salute. She hates it.`))
.talk('skerry','solveig',20,14,2.6,'Sister Solveig','ho-c',$=>tell($,$.next('tsol',f($,'tn-lamp')?[`solveig: They've put in carrots. There's a leek. I had to take the stone out to make room.
   solveig: I've kept it. It's on the altar.`,`solveig: Aksel's mother came by. She brought two bowls. I didn't ask who the other one was for. I just filled it.`]:[`solveig: Sit by the cat. You look like somebody who's been thinking.`,`solveig: I had one of Aksel's lads in last night. He'd cut his hand. I didn't ask on what. I did ask if he'd written to his mother.`,`solveig: People say, "How do you do it, Sister?" And I say I get up, and I peel something.`])))
.talk('larder','magnus',9,8,.5,'Magnus Bly','tn-store',$=>tell($,$.next('tmag',f($,'tn-meet2')?[`magnus: That's flour. That's real flour. I keep on putting my hand in it.`,`magnus: They've asked if they can keep the cheeses. For the wall. They've asked me to do some more.`]:[`magnus: Nineteen days. I've counted it again. I count it when I can't sleep, and then I can't sleep.`])))
.talk('thing','una',10,3,0,'Una Thorsen',['tn-meet1','!tn-hulk'],chat('tuna',`una: It isn't Tuesday.`,`una: I don't mind being asked things. I'd just rather that it was about the goat.`))
.talk('thing','una',10,3,0,'Una Thorsen','tn-lamp',chat('tuna2',`una: I was hungry. I'd forgotten what it was called.`,`una: They've asked me to stay on. I said, only if somebody else speaks last. They've asked Gudrun. She cried. Then she told me to sit up.`))
.talk('post','vane',14,6,-1.5,'Commander Vane',['va-turned','!tn-over'],chat('tvane',`vane: I've had two biscuits. I haven't had a biscuit since I was a lieutenant.`,`vane: I'm writing it up. How do you spell "wheresoever"?`))
.talk('skerry','eskil',6,10,.8,'Old Eskil','eskil-ok',$=>tell($,$.next('tesk',[...(f($,'tn-toes')?[`eskil: Eight's plenty. I've got a stick, now. I've always wanted a stick. You can point with it.`]:[]),`eskil: She's a good girl, Bertha. She did the school run for sixty years. She's never been told that there isn't one.`,`eskil: I'd got a bite, you know. I'd have had it, if you hadn't come. It was this big.`])));
export async function start($){$.set('act2','tn');$.S.port='tn';T.begin($);const c=T.now($);await T.done($,c,c)}
export function sample($,base){base($);$.set('act2','pp','pp-in','pp-caldis','pp-done','pp-tell','pp-told','letter-2','cal-trust','drift','om','om-farid','om-hale','sd-done','ls-fight','om-ledger','om-thirteen','om-voice','om-choice','om-off','om-done','letter-3','ho-done','la-done','dg-done','me-pump','su-done','se-done','vi-done','ki-done','bu-done','fl-done','rk-done','ep-done','bo-done','py-done','ra-done','mo-done','la-done');Object.assign($.S,{level:12,place:'ship',x:18,y:7,crew:['juno','tomas','neve'],bench:['caldis','ledger'],money:600});$.muster()}
