// Brendan’s Rest, the last of it: who comes to the Door at night, the sixty-fourth change, and what becomes of a very good hinge.
import {title} from './character.js';
import {tell,choose,chat,crew,aboard,known} from './kit.js';
import {must} from './perpetua.js';
import {battle} from './tern2.js';
import {B} from './rest.js';import './rest2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
B.chapter({f:'br-sable',id:'stool',at:['door',14,8,'An empty stool, and a door that won\'t shut'],goal:'Three hundred and twelve people have had their supper. Somebody ought to mind the Door tonight.',run:async $=>{await must($,'caldis','Caldis can\'t sleep. He\'s brought a blanket, and one glove, and a pack of cards. "I thought that you might like to lose," he says.');await must($,'moru','Moru\'s come out to look at the stool. She\'s walked all the way round it.');
  await tell($,`It's the small end of the night. It's stopped raining. There's you, and there's a stool, and there's a very big hole with the wind coming through it.
   caldis: I've always admired a door that has made up its mind.
   moru!: You are holding your cards where I can see them.
   caldis: Madam, I'm being *hospitable*.`);
  await tell($,`The bells go. It's the ones on the coat. It's all of them, and very soft.
   moru!: There is somebody on the stair. There are nine. They are walking very quietly, and one of them is ill.
   caldis: How can you possibly…
   moru!: I am a doorkeeper.
   They come up out of the dark like something being poured. They've got gray masks on. They don't ask if they can come in. It's an open door. They don't know what to do about it. They all stop, in a line, just outside.`);
  await tell($,`twin: Captain. I said that I'd only ask once more. I seem to be bad at that.
   twin: You've got four parts of a letter, and you're about to get the key. She'd like it back. I'd like… I'd like very much to go to bed.
   twin: Please don't make me do this in a *hospital*.
   She's swaying. It's only a very little. You wouldn't see it, if you hadn't spent the week learning what to look at.`);
  await choose($,'Caldis has put his cards down. He\'s put them down face up.',{hungry:['"Are you hungry?"',`Nobody speaks. One of the masked ones makes a small noise, and turns it into a cough.
     twin: Don't. Don't do that. I've got *orders*.`,{set:'sb-hungry',like:['moru',1]}],
    filter:['"Commander. What have you got in your air filters?"','',{skill:'science',dc:21,win:`twin: They're new. They came with a…
      She stops.
      twin: …With a bow on.
      Two of the masked ones have taken a step back. They're feeling at their throats.`,lose:`twin: I haven't the time to be *clever* with you. I did so like it, before.`,won:'sb-filter'}],
    stand:['Stand up.',`You stand up. So does Moru. It takes the light away.
     twin: Yes. I rather thought so.`]});
  await battle($,[['rogue',14,12,'Masked Adept'],['trooper',9,11,'Masked Trooper 1'],['trooper',18,11,'Masked Trooper 2'],['gunner',21,12,'Masked Gunner'],['mender',12,13,'Masked Medic'],...(f($,'sb-filter')?[]:[['enforcer',15,11,'Masked Breaker'],['raider',7,9,'Masked Climber']])],{scale:f($,'sb-filter')?.78:.92,goal:{type:'guard',ward:['enforcer',14,7,'The Doorway','moru2'],text:'Eleven hundred people are asleep behind you. Nobody gets past the Door.'}},`moru!: You are sleeping on duty. It is all right. I am doing it all the time.
    They haven't come in. They're standing at the sill, looking at the floor on the other side of it. Not one of them wants to be the first.`);
  await tell($,`It's over. They're sitting down, wherever they happened to be. And the tall one hasn't moved at all. She hasn't even got her sword out.
   twin: Would you… I'm so sorry. I seem to have…
   She goes down all at once, like a coat coming off a hook.
   Caldis gets there first. You've never seen him run. You didn't know that he *could*.`);
  await tell($,`caldis: It's the mask. It's the wretched mask. Hold her head. It's got a catch, there's a catch, on the left. She never could do the left.
   It comes off.
   She's slate blue, and she's gray right round the mouth. She's got silver eyes. She's got a face made for coins. You've been looking at it for months. You've been looking at it over breakfast.
   juno: …Well, I'll be.
   ilune: Hello, Cal.
   ilune: You've got soup on your collar.`);$.set('ilune');
  const a=await choose($,'He\'s got her head on his knees. He\'s got a glove on his left hand. She\'s got one on her right.',{door:['"Moru. Can we get a bed?"',`moru!: There is always a bed. I am *making* one.
     She picks the Commander up. She does it with one arm. She stops at the sill, and she looks at the eight in the masks.
     moru!: You are all coming in. You are letting out the warm.`,{set:'il-in',like:['caldis',2]}],
    know:['"You knew."',`caldis: Since Inari.
     caldis: I knew it by the way that she *apologized*.
     He doesn't look away from her. He looks as if he were waiting to be hit, and wouldn't mind.`,{set:'il-know'}],
    hold:['Hold her other hand.',`It's cold. It's very strong, still. She's looking at you, as if you were a sum that hadn't come out.
     ilune: I set a *bomb* for you.
     You say that you'd noticed.`,{set:'il-in',like:['caldis',3]}]});
  await tell($,`caldis: There's something else. I'd better say it while I'm on the floor. It's so hard to do *standing*.
   caldis: I've been writing to Maren Achterberg. Every week, since the Perpetua. She pays me. She paid me to tell her where you were. I thought, if I'm the one who's telling, then I can choose what's *said*. I told her that you were at the races. I told her that you'd got the gout.
   caldis: And I told her that you'd be here. Because she'd send Ilune. And I'd *see* her.`);
  const b=await choose($,'All his life, he\'s had forty ways to say a thing. He\'s only used the one.',{trust:['"You could have asked me. I\'d have invited her."',`He opens his mouth. Nothing comes out. It's the first time, in all the time you've known him.
     caldis: …Yes. I believe you would.
     He puts his forehead down on his sister's hair.`,{set:'ct-trust',like:['caldis',3]}],
    done:['"It\'s done. Is there any soup left?"',`He stares at you.
     caldis: Is that… Is that *it?*
     You say that he's been carrying it since the *Perpetua*, and that you'd think his arms were tired.
     He makes a noise. It isn't any of the forty.`,{if:known($,'m'),tag:'Known for mercy',lean:'m2',set:'ct-trust',like:['caldis',4]}],
    angry:['"There are eleven hundred people in there, Caldis."',`caldis: Yes.
     It's just that. He doesn't dress it up. It's as though he'd put down something heavy and expensive, and found out that it was only heavy.`,{set:'ct-angry',like:['juno',1]}],
    juno:['Look at Juno.',`juno: I sold out a shift, once. For Imani. I'd do it again. I'd hate it again.
     juno: You're washing up. For a *month*.
     caldis: …I should like that very much.`,{if:crew($,'juno'),set:'ct-trust',like:['caldis',2]}]})}},
{f:'br-night',goal:'Nobody\'s going to sleep tonight. There are people on the Long Ward who could do with somebody to sit with them.',parts:[
 {f:'ni-il',at:['wards',28,11,'Two people with the same face'],who:[['ilune',28,12,0]],run:async $=>{await tell($,`He's in the chair. He's asleep with his mouth open. She isn't.
    ilune: He used to do that at the *opera*.
    ilune: I've got a list of everything I've done. I keep it up to date. I was so sure that somebody'd ask me for it. I thought that there'd be a man with a desk.
    ilune: And nobody's asked me *anything*. A very fat nun came by, and asked me if I took milk.`);
   await choose($,'There\'s a little handwritten book on the blanket. It\'s open at the last page.',{forty:['"Did he ever do number forty?"',`ilune: He's just done it. He wrote it in while I was asleep. He thinks I didn't see.
      She turns it round. It's his best hand. "40. *Tell them that you're hungry.*"
      ilune: It's so *obvious*. We'd have saved a fortune.
      She's laughing. She's crying as well, and she's too tired to do them one at a time.`,{if:f($,'sr-book')||f($,'sab-room'),set:'ni-forty',like:['caldis',2]}],
     why:['"Why did you do it?"',`ilune: Because somebody was going to have to. And I thought, if it's me, then at least it'll be done *politely*.
      ilune: It's a dreadful thing, to be good at. People keep on giving you more.`],
     milk:['"And do you? Take milk?"',`ilune: I don't know. I've been drinking it black for sixteen years. It seemed more *serious*.
      You get her the milk. She has a sip. She shuts her eyes.
      ilune: Oh, for heaven's sake.`,{like:['caldis',1]}]})}},
 {f:'ni-bo',at:['wards',3,8,'Bo, who can\'t sleep'],who:[['bo',3,7,1]],run:async $=>{await tell($,`bo: Is it morning?
    You say that it's nearly.
    bo: What if I'm not better?
    She's got the chicken in with her. Nobody's supposed to have noticed. It's got a bonnet on.`);await choose($,'There\'s a good answer. You think of it about four days later.',{truth:['"Then I\'ll still be here. And so will the chicken."',`bo: She's called Bishop.
      She thinks it over. She moves up, about four inches. It's the biggest space in the whole hospital.
      You sit in it.`,{like:['moru',2]}],
     story:['Tell her a story.',`You tell her about the ship that had a fountain. You get quite a lot of it wrong. She puts you right.
      You're just getting to the bit with the duke, when you find that you've been telling it to the chicken.`,{like:['moru',1]}],
     count:['"Do you want to count the lamps with me?"',`bo: One. Two. Three. There's one that's *flickering*. Four.
      She gets to nineteen. She's got her hand in your sleeve. You go on, for a while, by yourself.`,{like:['juno',1]}]})}},
 {f:'ni-fin',at:['wards',26,7,'A trolley, with somebody behind it'],who:[['fintan',27,7,-1.4],['vance',25,6,1]],run:async $=>{await tell($,`He's sitting on the floor. Dr. Vance is sitting next to him. They've got one cup of tea.
    fintan: I'm just having a m-minute. I'm not… I'm coming *back*. I've told her what time.
    vance: Two-fifteen. It's two-eleven.
    vance: There were fifty-six. I can tell you all of them. I've not told anybody. I say "the patients".`);await choose($,'There\'s a good solid bit of wall next to them.',{sit:['Sit down as well.',`vance: Anders. He'd got a tattoo of a horse. Aylward. She was a dentist. She said that my teeth were a *disgrace*…
      It takes longer than four minutes. Nobody looks at the clock.`,{set:'ni-vance',like:['moru',2]}],round:['"You two stay there. I\'ll do the round."',`You do the round. You've never been so tired. A man in bed thirty calls you Margaret, and you find that you don't mind it at all.`,{like:['tomas',1]}]})}},
 {f:'ni-ab',at:['wards',16,8,'Mr. Abernathy, sitting up very straight'],who:[['aber',16,7,0],['pilar',18,8,-1.5]],run:async $=>{await tell($,f($,'ab-walk')?`aber: I walked a *mile*. In the sea. I carried a goat.
     pilar: He hasn't shut up about it.
     She's got hold of his hand. She's holding it as if she were cross with it.`:`aber: I pushed a pram for a mile. In the sea. There were *four* of them in it.
     pilar: He hasn't shut up about it.
     She's got hold of his hand. She's holding it as if she were cross with it.`,
     `aber: I did have a murmur, you know. I'd rather given up on it. It's been so *good* about waiting.
     He's gray. It isn't that sort of gray.
     pilar: It's his stupid heart. Fintan says that it's just… He says that it's tired.`);
    await choose($,'He\'s quite calm. He looks like a man on a platform, who\'s heard the train.',{ask:['"What do you want, Mr. Abernathy?"',`aber: D'you know, I've been lying here for eleven years, working out my last words? I'd a good one. It'd got a bit of Latin in it.
      aber: I think that I'd just like the window open.`,{like:['moru',2]}],
     moru:['"I\'ll get Moru."',`aber: Must you? She'll only make a *fuss*.
      You get Moru. She sits down on the floor, because there isn't a chair. She takes his other hand. It disappears.
      moru!: Hello, Arthur. I am hearing that you are carrying a goat.
      aber: Two *miles*, it was.`,{set:'ni-moru',like:['moru',3]}],
     stay:['Open the window. Stay.',`You can hear the sea. It's a good way down, and it's in no hurry.
      aber: That's nice. That's very *nice*. Do go on.
      You weren't saying anything. You go on.`,{like:['moru',2]}]});
    await tell($,`It's about four o'clock. He's been telling Pilar how to bet on horses. He stops, in the middle of a word, as though he'd thought of a better one.
     pilar: Arthur? …You old *fraud*.
     She doesn't let go for a long time. Nobody asks her to.
     Moru's got her needle out. It's a very small bell. She holds it up to her ear, and shakes it.
     moru!: Oh, yes. This one is never going to be *quiet*.`);$.set('ab-gone')}}],run:async $=>{await tell($,`It gets light. It does it the way that it does here: there's no moment when you could say that it had. It's gray, and then it's a sort of pearl, and then there's a bird.
    Fintan's going down the row with the soup. He gets to the end. He goes back. He counts them, with his finger.
    fintan: They're p-pink.
    fintan: Mother! *Mother!* They're all going *pink!*`)}},
{f:'br-bells',id:'ropes',at:['door',19,3,'The bell tower, and eight ropes'],who:[['ita',18,4,0],['cuddy',21,3,-1],['colm',17,3,1],['oonagh',20,5,-2.6],['holiday',21,5,-2]],goal:'It\'s morning. Mother Ita\'s found her eight. Ring the changes, and read the letter.',run:async $=>{
  await tell($,`There are eight ropes, coming down out of the dark. They've got woolly bits on them, in stripes. Every one of them's been darned.
   ita: There's me, and there's Oonagh. There's Colm. There's Cuddy, he's deaf on that side, so stand on the other. Anselm's here, he's supposed to be asleep. That's five.
   ilune: I can count. I'm told that it's mostly counting.
   She's in a borrowed dressing gown, with a duck on it. Caldis has got her elbow.
   caldis!: And one more would make seven. I'm *musical*. I've been told so by people who wanted money.
   ita: And you're the eighth, Captain. You're on number three. She's a pet. She only wants to go when she's *ready*.`);
  if($.ui.bells){const r=await $.ui.bells('voyage');if(r?.good)$.set('be-true')}
  await tell($,f($,'be-true')?`It isn't like playing something. It's like being a leaf, on something that's got a great many leaves. You pull, and there's a wait, and there's a voice up there that says *yes*. And then it's somebody else's turn.
   All over the island, they've stopped to listen. Even the bees.`:`You're late. You're early. You go up with the rope, at one point, and Colm has to pull you down by the boots. But there's a moment, about halfway, when it catches, and it *goes*, and nobody's thinking about it at all.
   All over the island, they've stopped to listen. Even the bees.`,
   `Sixty-one. Sixty-two. Sixty-three.
   And it stops. It just hangs there. It's like a foot, over a stair that isn't there.
   ita: That's it. That's all of it. I *told* him to write it down!
   ledger!: It wants one more. It wants the first bell, to come home. But the first bell is not in the tower. There are eight ropes, and I have counted *nine* beams.`);
  await tell($,`moru!: It is not in the tower.
   She's in the doorway. She's got something in her hands, wrapped in a bit of red blanket. It's a child's blanket. It's very old.
   moru!: It is off the *Amity*. She was drifting, after. We are going back for her. There is nobody to… There is only this. I am keeping it in my trunk.
   moru!: Malachy is saying to me, every year, "Moru, when are you going to give me my last note?" And I am saying, "When I am ready."
   She looks across the room. Captain Tovar's there. She's got a small boy on her hip, and he's got a boot.
   moru!: It is yours. I am only *minding* it.`);
  await choose($,'Rosalind Tovar puts out a finger. She doesn\'t touch it. She looks at Moru, and then she looks at you.',{both:['"Ring it together."',`It's a small bell, and there are two hands on it. One of them's about as big as a chair.
     It's a high note. It's very clear. It's got a crack in it. It goes out over the water, and it goes on, and on. You think that you can still hear it. You think that perhaps you'll always be able to.`,{set:'be-both',like:['moru',3]}],
    ros:['"It\'s Captain Tovar\'s."',`She takes it. She holds it up. She says, very quietly, "You can come in now."
     And she rings it.`,{like:['moru',2]}],
    moru:['"Moru. Are you ready?"',`moru!: No.
     moru!: No, I am not. I do not think that one *is*.
     She rings it.`,{set:'be-moru',like:['moru',2]}]});
  await tell($,`Sixty-four.
   And up in the Scriptorium, Ledger lays the first sheet on the second, and the second on the third, and it turns the fourth one round. And it holds them up to the window.`)}},
{f:'br-letter',at:['library',11,10,'Four sheets of paper, held up to the light'],who:[['ita',13,10,-1],['ilune',9,10,1.4],['ros',14,11,-1.6]],goal:'Ledger\'s got the letter up against the window. Go and read it.',run:async $=>{
  await tell($,`ledger!: May I read it aloud? I should like to do it in a *voice*. It doesn't seem to be the sort of letter that one just hands over.
   Nobody says anything. It takes that for a yes.`);
  await tell($,`ledger!: "To the people of the Hyades. Not to the Governor; to the people. We have tried to send this to all of you, and we don't know who will let you have it.
   ledger!: "There will be no fleet. There will be no money. We are closing the lanes ourselves, from this end, one at a time, and we have told you that it was the weather. That was a lie, and we are sorry for it.
   ledger!: "Look to your own defense, and your own bread. Look to one another. You have been the best of us, for two hundred years. You kept a law that we made up on a bad afternoon, and you kept it better than we did.
   ledger!: "Everyone who has had this letter has found it useful to say nothing. Please don't."`);
  await tell($,`tomas: "From this end." They're *closing* it. They're shutting themselves in.
   cass: But why would they… What are they keeping *out*?
   ledger!: There is a page number, at the foot.
   ledger!: It says, "One of two."`);$.set('letter-key','letter-whole');
  const a=await choose($,'There\'s nobody in the room who\'s breathing.',{where:['"Where\'s the second page?"',`ilune: Maren's got it. She's had it for eleven weeks. She read the first one, and she shut the door, and she sat down on the floor, in her good suit. And then she read the second one, and she got up, and she started giving orders.
     ilune: I asked her what was in it. She said, "Don't, dear. One of us ought to be able to sleep."`,{set:'le-where'}],
    tell:['"Read it again. On the radio. To everybody."',`ita: Every hour?
     ledger!: I should be *honored*.
     It goes out after the bell. It's going out still.`,{set:'le-tell',like:['ledger',2]}],
    sorry:['"They said that they were sorry."',`neve: They did, didn't they?
     neve: You don't write *sorry* to somebody that you're finished with.`,{like:['neve',1]}]});
  await tell($,`There's a click. It's the speaker, on the wall. It's a very calm voice, and you know it.
   cordon: Attention, Brendan's Rest. An infected vessel has been admitted, in breach of quarantine. Sterilization of the island will commence at noon. This is for the protection of others. Thank you for your understanding.
   vance: The *island?* They can't. It isn't even… I'll call them. I'll *tell* them. I'm a… They won't answer. It's automatic. I *signed* for it. It'll go on until there's nothing left to be ill.
   moru!: What time is it?
   It's twenty to.`)}},
{f:'br-stand',at:['door',14,11,'The open Door, and what\'s coming up to it'],who:[['vance',11,9,.4],['ros',17,9,-.4],['fintan',11,8,.6],['ita',18,8,-.6],['pilar',8,12,.8]],goal:'The cordon\'s coming to clean the island. Hold the Door.',run:async $=>{await must($,'moru','Moru has moved the stool.');
  await tell($,`They're all here. Nobody asked them to be. There are three hundred and twelve of them, and they've been well for about six hours. There's a man with no hands, and there's a cook. There's a chief bailiff, with a bandage round his head, and a bowl of soup.
   bailie: I haven't *finished*.
   ilune: Eight of mine can stand. They've asked if they can be on this side of the door. It's warmer.
   pilar: I've got *two* flares.`);
  await tell($,`vance: You could shut it. It'd hold. It's a ship's door, it's a foot thick. We could get nearly everybody in.
   She's saying it to Moru. She isn't pushing. She's just doing the sum, out loud, because somebody's got to.
   vance: Nearly.
   Moru's looking at the door. She's got one hand on it. You can see how easily it'd go.
   moru!: How many is "nearly"?
   vance: There are forty on the stair. They can't be moved.
   moru!: Ah.
   moru!: No, thank you.`);
  await tell($,`She bends down. She gets hold of the hinge.
   It's as thick as your body, and somebody's oiled it every day for sixty years. It comes out like a cork.
   She takes the Door off. She picks it up. She carries it four paces, out into the open, and she plants it in the ground, on its edge, in front of the forty people on the stair. It's as high as a ship.
   moru!: There. Now it is a *wall*.
   moru!: I am always thinking that I am the one who shuts it. And I could have been doing *this*.`);$.set('mo-door');await $.ui.fx?.('unhinge');
  await battle($,[['burner',10,14,'Cordon Cleanser 1'],['drone',14,14,'Cordon Drone 1'],['burner',18,13,'Cordon Cleanser 2'],['drone',22,12,'Cordon Drone 2']],{scale:.39,goal:{type:'guard',ward:['mender',14,9,'Dr. Vance','vance'],text:'Dr. Vance is talking to the cordon. She needs time. Keep her on her feet.',waves:[{at:2,foes:[['walker',12,15,'Cordon Marshal'],['drone',6,12,'Cordon Drone 3']]},{at:4,foes:[['burner',25,11,'Cordon Cleanser 3'],['stalker',24,7,'Mule 1']]},{at:6,foes:[['walker',10,15,'Cordon Marshal 2']]}]}},`You wake up behind the Door. There are about sixty of you behind it. Somebody's doing bandages, and somebody's doing sandwiches.
    vance: I've got through to the *menu*. Keep going!`);
  await tell($,`vance: This is Dr. Adaeze Vance, Secunda Health. Badge four-one-one-nine. I'm the one who wrote you.
   vance: There isn't any plague. It's a *box*. I put it in. I was wrong. Do you understand me? I was *wrong*. I'm revising the instruction.
   cordon: Please state the reason for revision.
   vance: They asked if I was hungry.
   There's a very long pause. They've all stopped, wherever they were. One of them's got a flame on, about an inch from the washing.
   cordon: Revision accepted. Thank you for your patience. *Have you eaten?*
   vance: …I put that in. I put that in when I was a *student*.`);if($.S.level<18)await $.level(18)}},
{f:'br-last',id:'moru',at:['door',14,8,'Moru, looking at a gap'],who:[['bo',13,9,.6],['ros',17,8,-1]],goal:'It\'s evening. There isn\'t a door anymore. Moru\'s gone to look at it.',run:async $=>{
  await tell($,`There's just a gap. There's a step that's been worn down in the middle, and there's the sea, and there's a light coming in from a very long way off.
   moru!: I am not knowing what to do with my hands.
   bo: You could hold Bishop.
   She holds Bishop. The chicken looks at two hundred and twelve bells. It looks as though it's found its church.`);
  await tell($,`ros: We're stopping. Some of us. The *Wind*'ll never fly again, and… They need somebody who can run a manifest. And I thought, somebody ought to sit here.
   ros: I'd like it to be a Tovar.
   Moru looks at her. She looks at the stool. It's a very small stool, really. You'd never seen it before.
   moru!: It is a hard job. It is mostly *soup*.`);
  await choose($,'The bell goes. It\'s the hour. Somebody got up.',{come:['"There\'s a cabin. It\'s got a low ceiling."',`moru!: They are all having low ceilings. I am used to it. I am breathing *out*.
     She's already got her bag. It's on the step. It's been there since breakfast.`,{like:['moru',2]}],
    end:['"What was the end of the joke? Ada\'s. The one about the priest."',`moru!: I am never *knowing*. She is laughing too much.
     A voice behind you says, "Is that the one with the bicycle?" It's Colm. He's got a rope over his shoulder.
     colm: "And he says, 'Well, Father, it was there when I *went in*.'"
     There's a silence.
     You can hear her laughing from the bottom of the Stair. You can hear it from the *boats*.`,{if:f($,'mo-bells')||f($,'near-moru'),set:'mo-joke',like:['moru',3]}],
    hungry:['"Are you hungry?"',`moru!: Do you know, I am *not?*
     She says it with great surprise. She puts her hand on her middle, as though somebody might have moved it.
     moru!: Sixty years.`,{set:'mo-full',like:['moru',2]}]});$.goal('Say goodbye to Brendan\'s Rest, and lift off from the Spare Berth.')}},
{f:'br-done',id:'brleave',at:['ship',22,7,'Lift off'],goal:'There\'s a second page, and Maren Achterberg has got it. The Spare Berth is ready.',run:async $=>{
  await tell($,`ita: *Spare Berth*, this is Brendan's Rest. You've left a bucket.
   ita: You'll have noticed that it's got dark. There are nine lanes gone since this morning. They've read your letter on every world that's got a radio, and nobody's *rioted*. They're all ringing one another up.
   ita: But there's a fleet, at Secunda. It's the last one. She's called it in. She's sitting in the middle of it with the door shut. I'd say that she's frightened out of her wits.
   ita: Go gently. I would.`);
  await tell($,`Caldis has done the washing-up. There's somebody drying. She's got a dressing gown on, with a duck.
   ilune: I know every lock on that ring. I put half of them in.
   ilune: I'll need to be told when to go to bed. I'm out of *practice*.
   moru!: Now.
   Nine cabins. Eleven plates. Ledger says that it'll need a new page.`);
  await tell($,`There's Earth's light, out past everything. It left there a hundred and fifty years ago. It's very small, and it's quite steady.
   And behind you, on the hour, there's a bell.`);
  await $.ui.end?.(summary($),{title:'Brendan’s Rest',text:'Page one of two. Every world in the Hyades has heard it. That’s the end of Act 2.',note:'Act 3 begins on the Spare Berth: look at the chart, in the cockpit.'})}});
export function summary($){const x=k=>f($,k),o=[`From here to Kestrel, they call you “${title($.S)}.”`];o.push(x('me-tents')&&!x('me-land')?'The Second Wind camped on the strand, with the lamps lit.':x('me-swap')?'Sixty people who’d been well for weeks went home, and made room.':'The Second Wind’s three hundred and twelve were let in. All of them.');
  o.push('Moru took the Door off its hinge.',x('be-both')?'Moru and Rosalind Tovar rang the Amity’s bell together.':'The Amity’s bell was rung.','Commander Sable is Ilune. She takes milk.',x('ct-trust')?'Caldis told you everything. You’d have invited her.':'Caldis told you what he’d done. You didn’t make it easy.');if(x('le-tell'))o.push('The letter’s read out every hour, after the bell.');o.push('Arthur Abernathy carried a goat for two miles.');
  for(const k in $.S.quests)if($.S.quests[k].d&&B.titles[k])o.push($.S.quests[k].s);return o}
// People who’ve something to say when there’s nothing pressing
B.talk('stair','colm',14,8,-1.5,'Colm',['br-land','!br-hail'],chat('bcolm',`colm: Are you hungry? …I've got to *ask*.`,`colm: There's a seal who comes. He's got a cough. I've put him on the list.`,`colm: I came in with a broken leg. That's thirty years ago. It's *much* better.`))
.talk('door','moru',14,7,0,'Moru, minding the Door',['br-door','!br-hail'],chat('bmoru',`moru: I am sitting.`,`moru: Somebody is always asking me what I am thinking about. I am thinking, "There is a draft."`,`moru: You are walking very *fast*. It is a small island. You are only going to meet yourself.`))
.talk('wards','fintan',13,6,-1.5,'Brother Fintan',['fu-ward','!br-night'],chat('bfin',`fintan: Mind your f-feet.`,`fintan: I only stammer when I've got t-time to. It's a great compliment.`,`fintan: Mrs. Osei's awake. She says that you walk like her *n-nephew*.`))
.talk('refectory','oonagh',6,5,-.6,'Sister Oonagh','fu-kitchen',chat('boon',`oonagh: There's eleven hundred and six. There's fourteen hundred and eighteen. I just put more *water* in.`,`oonagh: I'd a bakery, in the world. It'd got my name on it. I don't miss it. I miss the *van*.`,`oonagh: You're a good peeler. I've written it down.`))
.talk('refectory','holiday',2,5,1,'Brother Anselm, on holiday','fu-kitchen',$=>tell($,$.next('bans',f($,'an-sleep')?[`Brother Anselm's asleep. He's got a tea towel on his face. It says A PRESENT FROM KESTREL. It goes up and down.`,`holiday: Zürich… No… The *left* boot…`]:[`holiday: In Appenzell, we say, "He who peels, prays." No, we do not. I have made it up. But it is *good*, no?`,`holiday: I had one of the men from the cordon ship. He was burned. He asked me if I minded that he had been, you know, *burning* us. I said, "Which hand?"`])))
.talk('orchard','cuddy',8,8,-1.2,'Brother Cuddy',['tu-bees'],$=>tell($,$.next('bcud',f($,'br-air')?[`cuddy: *Look* at them! Look at them go! They're *drunk!*`,`cuddy: They've been to tell Malachy. I saw them. They went all the way round his stone.`]:[`cuddy: Shh. They're sulking.`])))
.talk('cells','cuddy',4,5,1.2,'Brother Cuddy',['fu-cells','!tu-bees'],chat('bcud2',`cuddy: She's laid it! It's *blue*!`))
.talk('library','ita',12,8,3.14,'Mother Ita',['br-mother','!br-tune'],chat('bita',`ita: Mind the bucket.`,`ita: I'd a freighter called the *Merciful Heavens*. That's what everyone said, when they saw her.`))
.talk('wards','vance',25,6,1,'Dr. Vance','br-bells',chat('bvan',`vance: They've offered me a room. It hasn't got a door on it. I keep *looking* at it.`,`vance: I had two bowls.`))
.talk('wards','ilune',28,12,0,'Ilune','br-night',chat('bilu',`ilune: I've been told to stay in bed. I've been told by a *chicken*.`,`ilune: Captain. I'd like it written down somewhere that I moved the children first. It doesn't *help*. I'd just like it written down.`))
.talk('wards','pilar',18,8,-1.5,'Pilar',['br-stand'],chat('bpil',`pilar: He left me his window. In his *will*. He'd got a will. It's just the window.`,`pilar: Fintan says that they'll go by the summer. I've told him, I'd rather have *wheels*.`))
.talk('causeway','ros',30,6,0,'Captain Tovar',['br-cause','!br-stand'],chat('bros',`ros: She's a good ship. She *was*. She got us here on one engine and a scarf.`))
.stand('wards','nurse',18,7,1);
export async function start($){$.set('br');B.begin($);const c=B.now($);await B.done($,c,c)}
export function sample($,base,prior){prior($,base);$.set('tn','cass-in','tn-done','tn-over','tn-trade','una-self','co-neve','co-wept','va-turned','rask-home','letter-4','sab-room','sr-book','sab-glove');Object.assign($.S,{level:15,place:'ship',x:18,y:7,crew:['juno','tomas','cass'],bench:['neve','caldis','ledger'],money:900});$.S.likes={juno:12,tomas:12,neve:12,caldis:5,ledger:5,cass:5};$.muster()}
