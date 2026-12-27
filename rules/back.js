// Coming back. What a place is like once you’ve finished with it, and it’s gone on without you.
import {tell,choose,aboard,crew} from './kit.js';import {MAP,port,over} from './leave.js';import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
const round=$=>f($,'dest-round'),pell=$=>f($,'dest-pell');
// ---------- stepping off again ----------
const AGAIN={
 pp:async $=>tell($,round($)?`She's just where you left her. She's exactly where you left her: that's the trouble with a circle. All of her windows are lit.
   odile: Welcome home, Captain.
   odile: Nobody's gone anywhere. I thought that I'd find that more restful.`:pell($)?`She's tied up at Pell, along the whole of the front. There's washing on the bridge rail. Somebody's put a slide on the gangway.
   odile: Welcome home. We say that to everybody. It's got a good deal easier to mean.
   There's a wall by the door, with names on it, and little arrows. It says who's found whom.`:`She takes up the whole of the long dock at Halfway. The gangway's been worn shiny. There's a queue going up it, with towels.
   odile: Welcome home, Captain. The baths are through there. You'll need a number.
   odile: I had a duchess in the queue this morning. She was behind a man with a goat. They'd got on to recipes.`),
 om:async $=>tell($,`You can hear it before the ramp's down. It's a sort of long, soft roar. It's rain, on nine terraces, and on everybody's hat.
   farid: You're late! You've missed the mud!
   He's got a cow on a string. It looks extremely clean.`,aboard($,'ledger')&&`ledger!: It has rained for nineteen of the last twenty-six days. I had it on good authority. The authority was a root.`,f($,'om-hale')&&!any($,'om-off','om-farm')?`farid: Your Mr. Hale's got a blister. He's shown it to everybody.`:`farid: They've put up a gauge. There's a man whose job it is to go and look at it. He's never been so happy.`),
 tn:async $=>tell($,`post: Post Eleven to *Spare Berth*. You're, um. You're very welcome. Is that right? It says "State your business," but I don't like to.
   It isn't Cass. It's a girl's voice, and it's got a baby in the background.
   post: He left us a list. I've done it all. I did number nine twice.`,aboard($,'cass')&&`cass!: That's Lotte. She's put the clamp right. She's put the *clamp* right, sir. I'd been waiting two years for that part.
   post: I used a spoon.`,`There's a smell coming up from the tender. It takes you a moment. It's somebody's dinner.`),
 br:async $=>tell($,`There's a blanket where the Door was. It's about eleven blankets, really. They've been sewn together by people who'd never met. It bangs when the wind blows.
   ita: Mind your heads. It's got a will of its own.
   ita: We've had four hundred in since you left. I've stopped asking where they'll go. They seem to go.`,aboard($,'moru')&&`Moru lifts up the corner, and looks at the stitching, for a long time.
   moru!: That one is Fintan. Look at it. It is *terrible*. It is holding up the whole thing.`)};
export async function arrive($,k){if(f($,'bk-'+k)||!AGAIN[k])return;$.set('bk-'+k);await $.move(...MAP[k].at);await AGAIN[k]($)}
// ---------- what they’ve got to say now ----------
// Said once each, in order, before whatever they’d usually say. A function decides who’s still there.
const NOW_={
 pp:{
  odile:$=>round($)?[`odile: I've started leaving one lamp out, on the Promenade, every night. Nobody's mentioned it. I think that they'd like somebody to.`]:[`odile: I have the hotel, Captain. It's nine rooms, at the end of the dock. There are no curtains. I sat in the window, last night, and a man walked past, and he waved. I'd no idea who he was.`,`odile: Madam came to see it. She sat on a bed. She bounced. She'll deny it.`],
  rafael:$=>round($)?[`rafael: Same faces, same cards. I dealt a man four nines last night. He said, "Oh, good." He didn't even sit up.`]:[`rafael: I've got a class. Nine-year-olds. In the Meridian Room, in the mornings, before we open. I'm teaching them fractions with the chips.
   rafael: The house still wins on a tie. I've told them that it isn't fair. They've written to the owner.`],
  sione:$=>pell($)?null:round($)?[`sione: I had a letter from Meleane. She says, "When are you coming?" I've been trying to draw her a circle.`]:[`sione: She came! Meleane. She got a berth on an ice barge. She's as tall as my elbow, now. She's wearing the hat. It's… I'm told that it's *meant* to look like that.`],
  varma:$=>round($)?[`varma: They ask me if we'll be long. I say, "Not long." I've been thinking of having it put on a card.`]:f($,'pp-cover')?[`varma: You told them that it was small. They've forgiven me. They've forgiven me so *easily*, Captain. I find that I can't get warm.`]:[`varma: I've taken up welding. I'm very out of practice. I burned a hole in my sleeve, and a boy of nineteen said, "Easy, Nan." I believe that it was a compliment.`,`varma: I went to see his name. They've put it on the dock, where everybody'll walk on it. He'd have been so pleased. He was always *underneath* things.`],
  kiran:$=>round($)?[`kiran: I go down and hold Tamsin's lamp. She says, "Left a bit." It's the only part of the day when I know what I'm for.`]:[`kiran: I've got a certificate. It says that I may be trusted with a wrench of up to nine kilos, under supervision. I had it framed. Tamsin says that's not what it's for.`],
  pereira:$=>round($)?[`pereira: It's a very good circle. I've made it a little wider. You wouldn't notice. *I* notice.`]:[`pereira: I got off. I walked to the end of the dock, and I stood there. My wife said, "Well?" And I said, "It doesn't *move*, my dear." It just stays there. It lets you stand on it.`,`pereira: I come up here in the evenings, to turn the lamps off. There's no need. I just like to say good night to her.`],
  tamsin:$=>round($)?[`tamsin: She wants to *run*. You can feel it. I tell her, one day. I've started to feel bad about it.`]:[`tamsin: She's asleep. Have you ever heard a drive asleep? She sort of hums. Chief says that he's never slept so badly in his life. It's too quiet. He's got me to come and bang on the pipes.`],
  mina:$=>round($)?[`mina: They've given me a lamp of my own. For the ironing. It's a start, isn't it?`]:[`mina: I sat in the good chair. All the way back. I had my *feet* up. And a lady came past with a tray, and she said, "Can I get you anything?" and it was *Odile*.`],
  harcourt:$=>round($)?[`harcourt: We're having the egg, today. Theodore prefers it to the other egg.`]:[`harcourt: I took his chair down to the dock. I thought that he might like to see the people. A little boy came and sat in it. He said, "Is anybody using this?"
   harcourt: I said, "No, darling. Not anymore."`],
  celeste:$=>round($)?[]:[`celeste: I am singing on a *dock*. There's no curtain. There's a man selling soup. Yesterday somebody shouted, "Louder!" I have waited nineteen years for somebody to want it louder.`]},
 om:{
  farid:()=>[`farid: I've had a cold for a fortnight. It's marvelous. I'd forgotten that you could get one from being *wet*.`,`farid: We still read the names. On the first of the month. The other thing joins in. It's got a good strong voice. It comes in early.`],
  zahra:()=>[`zahra: Row six! Look at it! They're up to my *ear*. I've had to put in a gate.`],
  orla:()=>[`orla: They've all been to see me. The top people. They come down with a lamp and a cake, and they say, "We thought you were dead, Nan." I say, "I'd have written, but you were busy forgetting us." They like that. They have another slice.`],
  wick:()=>[`wick: There's twenty-three of us, now. I've run out of hooks. I had a lad come down from Terrace Two, he said it was too *bright* up there. I could have kissed him.`],
  len:()=>[`len: Thanked a man on Tuesday. He'd held a door. It just came out.`]},
 tn:{
  una:$=>[`una: I said at the meeting, "I'm tired." I just said it. And Ragna said, "So am I." And it went all round the room. We had to stop for cake.`,f($,'tn-own')?`una: We're thin. I'll not say otherwise. We're thin, and we're cross, and there's nothing in the cupboard that we'd be ashamed of.`:`una: There was a ship in on Friday. They asked us what we wanted for it. I said, "A chair." I've no idea why. It's a very nice chair.`],
  ragna:()=>[`ragna: There's a girl here from that ship. The blue one. She came off with a tray, and she never went back on. She says that it's the soup.`],
  magnus:()=>[`magnus: Two hundred and eleven barrels. Of *herring*. I counted them twice. I went and got my wife, and she counted them. We just stood there.`],
  pip:()=>[`pip: They're coming in under the ice again. The big ones. They like the pipe. I go down and lie next to them. Nobody says anything. It's perfect.`],
  solveig:()=>[`solveig: Four babies since you left! And it's only been… Well. They'd been *waiting*, the creatures. You don't like to, on an empty cupboard.`],
  gudrun:()=>[`gudrun: He'd have hated all this fuss. Tor. He'd have gone and stood in the shed. I went out to the shed, and I told him about it. It took me an hour.`],
  ilse:$=>f($,'rask-home')?[`ilse: He's on carrots. He's asked if he could be promoted to onions. His mother's thinking about it.`]:[`ilse: They come to me, now, and they say, "What do we do?" I say, "What do you *think* we do?" It takes a great deal longer. He used to just tell them.`]},
 br:{
  vance:()=>[`vance: I had it wrong, you know. The plague. I'd got it wrong for a month, in front of everybody. I said so at supper. And somebody passed me the potatoes. That was all.`],
  ilune:$=>[`ilune: I've been let up. I'm on dishes. I'm told that I'm nearly as good as my brother.`],
  cuddy:()=>[`cuddy: I put in a new one. Where the old one was. It's about as long as your thumb. I've told it all about her.`],
  pilar:()=>[`pilar: I did the causeway. On my own, on these. Look at that. They squeak. Fintan says he'll oil them. I've told him that if he oils them then I'll break his arm. How else will people know I'm *coming*?`],
  colm:()=>[`Colm holds up the slate. BUSY, it says. He rubs it out. GOOD, he writes.`],
  oonagh:()=>[`oonagh: They've eaten the shed. I mean that we burned it, to cook on. But they'd have eaten it. I've never been so tired. Sit down, you're all bones.`]}};
export function later($,place,list){if(f($,'ac')||place==='ship')return list;const k=port($.S),N=k&&over($.S,k)&&NOW_[k];if(!N)return list;const gone=k==='pp'&&!round($)?/^(eleven|wall|nadia)$/:k==='om'?/^(dryask|board)$/:null;
  return list.filter(s=>!(gone?.test(s.id))&&!(s.id==='sione'&&k==='pp'&&pell($))).map(s=>{const l=N[s.id]?.($);if(!l?.length)return s;const i=l.findIndex((t,i)=>!f($,`nw-${k}-${s.id}-${i}`));
    // Captain Pereira’s old lines are all about getting there, and he’s got there
    if(i<0)return s.id==='pereira'?{...s,run:$=>tell($,l.at(-1))}:s;return{...s,run:async $=>{$.set(`nw-${k}-${s.id}-${i}`);await tell($,l[i]);await $.ui.refresh?.()}}})}
export const gone=($,place,l)=>!f($,'ac')&&port($.S)==='pp'&&over($.S,'pp')&&pell($)?l.filter(p=>p.id!=='sione'):l;
// ---------- one more thing, for anybody who comes back ----------
const again=(k,...x)=>$=>f($,'bk-'+k)&&over($.S,k)&&x.every(y=>typeof y==='function'?y($):f($,y));
L.cast({odile:['Odile','odile'],varma:['Madam Varma','varma'],mina:['Mina','mina'],rafael:['Rafael','rafael'],halloran:['Captain Halloran','halloran'],pim2:['A boy with a notebook','teo'],aldous:['Lord Aldous Penhale','lpenh'],nurse2:['A woman with four children','hand2']});
L.side('doors9','Two Hundred Locked Doors',again('pp',$=>!round($)),[
 {f:'d9-1',at:['prom',10,8,'Odile, with a very long list'],who:[['odile',10,7,.2]],text:'There are families sleeping in the corridors at the end of the dock, and there are two hundred suites on the Perpetua with somebody behind every door, not answering.',run:async $=>{await tell($,`odile: Two hundred and six suites. One guest in each. They have sitting rooms, Captain. They have a room for the *hats*.
   odile: And at the other end of the gangway there's a woman with four children, and they're asleep in a lifeboat. In shifts.
   odile: I've knocked. I've left cards. They say, "Not today, Odile." I've been saying that for them for nineteen years, and now they're saying it to me.`);
  await choose($,'She\'s got a bunch of keys on her belt. You notice that she\'s put her hand over it.',{keys:['"You\'ve got the keys."',`odile: I have.
     She looks down at them.
     odile: If I use them, then I've put people in those rooms. I'd so much rather that they had been *asked* in.`,{like:['tomas',1]}],
    meet:['"Have any of them met her? The woman with the four children?"',`odile: Met her?
     odile: Captain, I don't believe that they know which end of the ship the *dock* is.`,{like:['moru',2],lean:'p1'}],
    order:['"You run this ship. Tell them."',`odile: I run the flowers.
     She thinks about it.
     odile: No. That isn't true anymore, is it?`,{like:['juno',1]}]})}},
 {f:'d9-2',goal:'Knock on three doors, on the Long Corridor.',text:'Mr. Lyle, in Suite Two, was dead for nine days before anybody knew. Odile has asked every guest aboard to come down to the Meridian Room.',parts:[
  {f:'d9-a',at:['suites',16,2,'Suite Forty: Lord Aldous Penhale'],who:[['aldous',17,2,-1.4]],run:async $=>{await tell($,`aldous: No. I'm so sorry. I've got the *piano* in there.
   He's opened the door about four inches. Behind him there's a room that you could park a crawler in. There's a piano. There's one chair.
   aldous: Nobody's played it since Marjorie. I dust it.`);await choose($,'You can hear a child, a long way off, on the gangway. It\'s singing something about a crab.',{play:['"Would you like somebody to?"',`He doesn't answer. He listens. It gets to the bit with the hat.
     aldous: She's flat.
     aldous: She's not *very* flat. Somebody ought to…
     The door's come open another foot. You don't think that he did it on purpose.`,{like:['tomas',1],lean:'m1'}],dust:['"What\'s it for, then?"','',{skill:'persuasion',dc:18,win:`He looks at it. He looks at it for so long that you think he's forgotten you.
     aldous: Do you know, I believe it was for *noise*.`,lose:`aldous: It's a *Bechstein*, Captain.
     The door closes. But it doesn't lock. You both hear it not lock.`}]})}},
  {f:'d9-b',at:['suites',20,9,'Suite Nineteen. Somebody\'s put a wardrobe against it'],who:[['halloran',21,9,-1.4]],run:async $=>{await tell($,`halloran: That's the Dowager Quill-Hastings. She's got a crossbow. It's decorative. She doesn't know that.
   "Go away!" says the wardrobe. "I've been *burgled!*"
   halloran: She hasn't. She lost an earring, in the spring. I've got eleven statements about it.`);await choose($,'There\'s a rustle, on the other side. She\'s got her ear to it.',{guard:['"There\'s a woman out here with three big lads and a baby. You\'d never be burgled again."',`A long pause.
     "How big?" says the wardrobe.
     halloran: The eldest's fifteen, ma'am. He carries sacks.
     There's a noise of furniture.`,{like:['caldis',2],lean:'w1'}],plain:['"You\'re frightened. So are they."',`Nothing. And then, very small: "Is it true that we've *stopped?*"
     You say it is. You tell her that she can feel it, if she puts her hand on the floor.
     The wardrobe moves about a foot.`,{like:['neve',2],lean:'h1'}]})}},
  {f:'d9-c',at:['suites',5,3,'Suite Two: no answer'],run:async $=>{await tell($,`Nobody comes. The door isn't locked. There's a tray outside it, and there's another, and another. There's nine days of trays.`,`It's a tidy room. He's sitting by the window, in his good suit, with his hands on his knees. He's been dead for about a week. On the table there's a card. It says, "Please don't trouble."
   You stand there. You can hear the whole ship. It's all people walking about, and calling to one another, and it goes straight past the door.`);await choose($,'His name was Mr. Lyle. It\'s on the luggage. There\'s one very small case.',{sit:['Sit down with him. Somebody ought to.',`You sit until somebody comes. It's a boy with a bucket, looking for the baths. He looks at Mr. Lyle, and he looks at you. He takes off his cap, and he sits down as well.`,{like:['moru',3],lean:'m2'}],tell:['Go and find Odile.',`She comes herself. She shuts his eyes. She straightens his tie, and it was already straight.
     odile: I wrote those cards. "Please don't trouble." I had four thousand of them printed. I thought it was *service*.`,{like:['cass',2],lean:'d1'}]});$.set('d9-lyle')}}],
  run:async $=>tell($,`odile: That's what I'll tell them. I won't shout. I'll go to each of them, and I'll say, "Mr. Lyle, in Suite Two."`)},
 {f:'d9-3',at:['casino',14,8,'The Meridian Room, with all of the tables pushed together'],who:[['odile',14,7,.1],['rafael',9,7,1],['aldous',19,8,-1.2],['nurse2',18,10,-1]],text:$=>f($,'d9-open')?'All two hundred and six doors on the Long Corridor are open. There\'s one rule: nobody eats by themselves.':f($,'d9-swap')?'The suites have been given out by lot. There\'s a countess in the lifeboat. She says that it\'s bracing.':'A hundred and ninety suites have got families in them. Sixteen are still shut. Odile knocks on them every morning.',run:async $=>{await tell($,`They've come. You wouldn't have bet on it. They're all down one side of the room, in their good clothes, and all down the other there are people with towels.
   odile: Ladies and gentlemen. Mr. Lyle died, in Suite Two. It was nine days before anybody knew. I'd like you to look at the person across from you, and to ask them what they're called.
   Nobody moves.
   nurse2: I'm Bel. These are all mine. That one's only half mine.
   aldous: …Aldous. I've got a piano.`);
  await choose($,'It\'s started. It\'s only a sort of mumble. It\'s two hundred people, all saying their own names.',{open:['"Take the locks off. All of them. Nobody eats alone."',`odile: I shall need a screwdriver.
     About forty of the staff have got one. They'd brought them, you think, in case.`,{set:'d9-open',like:['moru',3],lean:'p2'}],lots:['"Put all of the rooms in a hat. Everybody draws."',`There's an awful silence. Then the Dowager Quill-Hastings puts up her hand, with a crossbow in it.
     "I'd like it known," she says, "that I *adore* a raffle."`,{set:'d9-swap',like:['juno',3],lean:'s1'}],ask:['"Let them ask each other. Give it an evening."',`It takes four. By the end of it there's a goat in Suite Eighty, and somebody's teaching the piano to a boy of three, and there are only sixteen doors still shut.`,{like:['tomas',2],lean:'m1'}]});$.pay(140);$.like('juno',1)}}]);
L.side('round9','A Boy Who Counted the Stars',again('pp',round),[
 {f:'r9-1',at:['prom',7,5,'A boy, writing down the sky'],who:[['pim2',7,6,3]],text:'Pim is ten. He\'s been drawing the stars, out of the big windows, every night for a year. He\'s got a question for the Captain.',run:async $=>{await tell($,`pim2: They're the same.
   He shows you. It's a school notebook. Every page is the sky out of that window, done very carefully, in pencil.
   pim2: That's the first of March. That's the first of June. That's last night. We're not going anywhere. We're going *round*.
   pim2: Everybody says it's lovely, and I should have a bun.`);
  await choose($,'He isn\'t upset. He only wants to know if he\'s got it right.',{yes:['"You\'ve got it right."',`pim2: I *knew* it!
     He's so pleased that it takes him a moment. You see it arrive.
     pim2: …Does my mum know?`,{set:'r9-true',like:['tomas',2],lean:'h2'}],who:['"Who else have you shown?"',`pim2: Only Mina. She went a funny color. She said to show you.`,{lean:'w1'}],bun:['"It\'s a very long way. It\'d look the same for a while."',`He looks at you. He looks at his notebook.
     pim2: Oh.
     He closes it. He's ten, and he's very polite, and he's never going to ask you anything again.`,{set:'r9-lied',like:['neve',-2],lean:'w2'}]})}},
 {f:'r9-2',at:['ninth',20,9,'Madam Varma, with a notebook'],who:[['varma',20,8,.2],['kiran',22,8,-1]],text:$=>f($,'r9-stop')?'She\'s told them, at last. The Perpetua has turned for Halfway. Pim\'s got a chart, and they let him do the crosses.':'They\'ve given Pim a telescope. It\'s pointed at something else.',run:async $=>{await tell($,`varma: Somebody pushed it under my door. He's got a very neat hand.
   varma: I've been over it for mistakes. I'm an engineer. There aren't any.
   kiran: He's *ten*, Mother.
   varma: Yes. I'd got it past two admirals and a bishop.`);
  await choose($,'She\'s holding it in both hands.',{stop:['"I told you to keep it quiet. I was wrong. Stop going round."','',{skill:'persuasion',dc:18,lever:['r9-true','din-husband'],win:`varma: Do you know what he's written, on the last page? "Maybe they have forgotten how to stop."
     She gets up. She goes to the speaking tube, and she takes the cover off.
     varma: Arun? It's Ishani. …Yes. I rather think that it's *time*, don't you?`,lose:`varma: You were very persuasive, the last time.
     She closes the notebook.
     varma: I'll think about it. I promise you that I shall think about nothing else.`,won:'r9-stop',like:['juno',2]}],let:['"Somebody else will see it. It\'ll be somebody louder."',`varma: Yes. That had occurred to me.
     She puts it in the drawer. She doesn't lock it.`,{lean:'w1'}]});if(f($,'r9-stop')){$.S.flags.delete('dest-round');$.set('dest-halfway');$.like('tomas',2);$.like('juno',1)}$.pay(120)}}]);
O2.cast({farid:['Farid Reyhani','farid'],hobb9:['A farmer from the bottom terrace','hobb'],zahra:['Zahra','zahra'],hale:['Mr. Hale, with a spade','hale'],nasrin:['Nasrin','nasrin'],wood:['The wood',null],orla:['Nan Orla','orla']});
O2.side('toomuch','Rather a Lot of Rain',again('om'),[
 {f:'tm-1',at:['terrace',15,10,'Farid, and a man with wet boots'],who:[['farid',15,9,.6],['hobb9',17,10,-1.4]],text:'It\'s rained for a month. The top terrace is delighted. The bottom terrace is under a foot of it.',run:async $=>{await tell($,`hobb9: I've got fish. In my *kitchen*.
   farid: Fish! I'd have given my arm for a fish.
   hobb9: You can have them! They're in the bread!
   farid: He wants it turned down. I've waited twenty-six years for that rain. I'll not be the one who says, "Thank you, that's enough."`,f($,'om-off')?`hobb9: And there isn't a tap. They took the tap off! Who do I even *write* to?`:f($,'om-farm')?`hobb9: And he's got the key! It's round his neck! And he won't so much as *look* at it!`:`hobb9: And Mr. Hale says that he'd be glad to, only he's frightened of it.`);
  await choose($,'They\'ve both got a point. They\'re both standing in a puddle.',{see:['"Show me the water. Where\'s it going?"',`hobb9: Down! It's going *down!* It's water!
     He stops.
     hobb9: It used to go down the Hollow. My dad's time. There was a sort of a drain. It never goes there now.`,{like:['tomas',2],lean:'d1'}],both:['"Farid, he\'s got fish in his bread."',`farid: …Is it a nice fish?
     hobb9: It's all *right*.
     farid: My wife used to say that you can't call it a blessing if you're the only one that's dry.`,{like:['caldis',1],lean:'p1'}]})}},
 {f:'tm-2',at:['hollow',15,8,'A dam, made of roots'],who:[['orla',14,9,1.2]],text:'The wood had dammed the old drain. It had been thirsty for two hundred years, and it had thought that somebody might take the water away again.',run:async $=>{await tell($,`It's right across the Hollow Way. It's all roots, plaited together, and there's a lake behind it. It's black, and it's perfectly still.
   wood: Ours.
   orla: It's saving it up, look. Same as I did. I'd eleven jars, after the dry year. I'd have bitten anybody who touched them.
   wood: Bucket. Bucket. Not enough. Never enough.`);
  await choose($,'You put your hand on it. It\'s shaking.',{say:['"It\'s going to rain tomorrow, as well."','',{skill:'insight',dc:19,lever:['om-voice','ha-name'],win:`wood: …To-mor-row?
     It says it as if it'd never tried it before.
     wood: And. Af-ter?
     You tell it, and after. You've got no idea if that's true. You say that somebody'll read out the names, on the first of the month, and it can listen out for itself.
     And one root lets go. And then another.`,lose:`It pulls away. The whole wall creaks. You get a fair bit of it down your neck.
     orla: Let me, love. It's known me longer.
     She sits down, and she tells it about the jars. All eleven. It takes her most of the night.`,won:'tm-said',like:['moru',2]}],share:['"There\'s a man down there with fish in his bread."',`It thinks about that. You can feel it thinking, up through your boots.
     wood: Whose?
     You say his name. Hobb. You spell it.
     wood: Hobb. Cold? Wet?
     wood: Oh.
     It lets it out very slowly, so as not to frighten the fish.`,{set:'tm-said',like:['neve',2],lean:'p1'}],cut:['"Mind your backs." Cut one root. Only one.',`It screams. It isn't loud. The water goes, all of it, all at once, and it takes the bridge.
     orla: Well. It's *done*.
     She doesn't look at you for a while.`,{set:'tm-cut',like:['ledger',-1],lean:'s2'}]})}},
 {f:'tm-3',at:['moot',12,7,'The first meeting ever held about too much rain'],who:[['nasrin',12,6,.1],['farid',10,7,1],['hobb9',14,7,-1],['zahra',9,9,.8],...[]],text:$=>f($,'tm-rota')?'There\'s a rota, on the barn wall. The bottom terrace has the say when it\'s wet, and the top one when it\'s dry. The wood\'s down for alternate Thursdays.':f($,'tm-ditch')?'They\'ve dug the old drain out, from top to bottom. Everybody dug the bit outside somebody else\'s house.':'They\'re going to talk about it again next month. Nasrin says that it\'s the best meeting she\'s ever been to. Nobody was thirsty.',run:async $=>{await tell($,`nasrin: Item one. It's raining.
   There's a cheer.
   nasrin: Item two. It's *still* raining.
   There's a different sort of noise.
   hobb9: I'm only asking for somebody to be in charge of it.
   zahra: We *had* somebody in charge of it!`);
  await choose($,'They\'ve all turned round. There\'s a cat asleep on the ballot box.',{rota:['"Then take turns. Whoever\'s got the most to lose has the say."',`farid: So when it's wet, it's him.
     hobb9: And when it's dry, it's you.
     They look at each other. It seems to be dawning on them that they'll have to be civil to one another all year round.`,{set:'tm-rota',like:['caldis',2],lean:'p1'}],ditch:['"You don\'t need a tap. You need a ditch."',`There's a silence. It's the silence of three hundred people remembering that they own spades.
     zahra: I'll start at the top.
     hobb9: You'll start at *my* end. I've got the fish.`,{set:'tm-ditch',like:['tomas',2],lean:'d1'}],talk:['"It\'s your rain. What do *you* want?"',`It goes on until two in the morning. They get as far as item four. Somebody's brought a cake, and it's got wet, and they eat it with spoons.`,{like:['juno',1],lean:'h1'}]});if(f($,'tm-said'))await tell($,`wood: Wet. Enough.
     It comes up through the floor of the barn. Nobody had known that it was listening.
     farid: Did you hear that? It said, "Enough"! It's never said that before!`);$.pay(130);$.like('tomas',1)}}]);
T.cast({finch9:['A man with a kitbag','hand1']});
T.side('back11','The Twelfth Chair',again('tn'),[
 {f:'b11-1',at:['post',10,8,'A man, standing where he used to stand'],who:[['finch9',10,7,.3]],text:'One of the eleven has come back to Post Eleven. He\'s heard that there\'s somebody answering. He\'d thought that there wouldn\'t be anybody left to mind.',run:async $=>{await tell($,`He's got a kitbag. He's standing on one particular square of the floor. He's got it exactly.
   finch9: Corporal Finch. I was… I used to do mornings.
   finch9: I did wash up.`,aboard($,'cass')&&`Cass has stopped, in the lock. He's gone quite white.
   cass!: Corporal.
   finch9: You're *taller*.
   cass!: Yes, Corporal. It's been two years.
   finch9: They told me on Halfway. They said, "There's a lad out there who does all twelve watches." I thought that they were having a joke with me.`);
  await choose($,'He can\'t seem to put the bag down.',{why:['"Why did you come back?"',`finch9: I've got a good job. I've got a window. And every night, at about nineteen-forty, I'd stop what I was doing, and listen.
     finch9: You can't tell that to people. They ask if you've seen somebody.`,{like:['cass',1],lean:'h1'}],hard:['"He laid twelve places. Every Sunday."',`finch9: Oh, *no*.
     He does put the bag down, then. He has to sit on it.`,{like:['juno',2],lean:'s1'}],tea:['"Kettle\'s where you left it."',`finch9: Is it?
     He goes and looks. He comes back, and he can't speak. He's holding it by the handle.`,{like:['moru',2],lean:'m1'}]})}},
 {f:'b11-2',at:['post',10,4,'Twelve bunks, and one with a kitbag on it'],who:[['finch9',10,5,3],['lotte',11,3,3]],text:$=>f($,'b11-sorry')?'Finch said it. It was four words. Cass said that it was quite all right, and then he said that it wasn\'t, and then they did the washing up.':'Finch has got his old bunk back. Nobody\'s talked about it. The corners are perfect.',run:async $=>{await tell($,`lotte: He's made all of them. He's done it twice. I said, "There's only me on nights, and I've got a cot." He said, "It isn't for that."`,aboard($,'cass')?`cass!: I don't know what I'm supposed to say, sir. I had something. It was quite good. It had "abandoned" in it.
     cass!: And then he turns up, and he's got the same *socks*.`:`finch9: He's not here, is he? No. I asked the baby. I'd got a speech.`);
  await choose($,'It\'s only a little room. They\'re both very carefully not looking at the hooks.',{push:['"Say it, Corporal."',`finch9: I'm sorry. I left you.
     It's very quiet. You can hear the air.`,{set:'b11-sorry',like:['cass',2],lean:'h1'}],cups:['Get down two cups. Put them next to each other.',`They stand there. Then somebody laughs, and you don't see which of them it is, because they've both got their hands over their faces.
     finch9: I'm so *sorry*, lad.`,{set:'b11-sorry',like:['cass',3],lean:'m1'}],leave:['Leave them to it.',`You wait in the corridor. There isn't any shouting. There's a sort of rhythmic noise. When you look in, one of them's washing, and one of them's drying.`,{like:['cass',1]}]});if(f($,'b11-sorry')&&aboard($,'cass'))await tell($,`cass!: It's all right, Corporal.
     He thinks about it.
     cass!: It wasn't, actually. It was *horrible*. …It's all right now.`)}},
 {f:'b11-3',at:['thing',10,8,'A dinner, with too many chairs'],who:[['una',10,5,.1],['ragna',8,8,1.2],['finch9',12,8,-1.2],['magnus',13,10,-1.5],['nils',8,10,1.2]],text:'Skerry gave a dinner. It was the first in two years with something on the plates. There were eleven patrolmen at it, by the end. They\'d written to one another.',run:async $=>{await tell($,`una: Sit! Sit down. There's *seconds*. I'd like you all to notice that. There's seconds, and I'm going to have them, and you can all watch.`,f($,'tn-lost')?`There's one chair with nobody in it. It's got Harald Sorley's hat on it. Somebody's given it a potato.`:`Harald Sorley's on his third plate. He's crying. He says it's the mustard.`,`finch9: I wrote to the others. I hope that's all right. I only said, "He's still there. There's soup."
   The door bangs. There's a lot of snow, and there's a man in it, stamping his boots. And there's another. They've got gray in their beards, now. They all stop on the mat. They look at the hooks by the door, as if somebody might tell them off.
   una: Well, don't let the warm out! How many are you?`);
  await choose($,'They\'re looking at you. No. They\'re looking past you, at whoever\'s laid the table.',{eleven:['"Eleven. And one who never left."',`Nobody cheers. It isn't that sort of a thing. They come in, one after another, and every one of them stops, on the way past, and touches the back of the twelfth chair.`,{like:['cass',3],lean:'d2'}],late:['"They\'re late."',`una: They're *very* late. There's pudding.
     There's a roar. It takes about ten minutes to get everybody sat down.`,{like:['cass',2],lean:'m1'}]});$.pay(140);$.like('cass',1)}}]);
B.cast({fintan:['Brother Fintan','fintan'],ita:['Mother Ita','ita'],danny9:['A boy from the Second Wind','kidc'],pilar:['Pilar','pilar']});
B.side('planks','What to Do with a Door',again('br'),[
 {f:'pk-1',at:['door',9,12,'The Door, lying down'],who:[['fintan',9,11,.2],['ita',11,12,-1.3]],text:'The Door\'s been lying on its side in the grass since Moru took it off. It\'s two hundred years old. Everybody has an idea about it.',run:async $=>{await tell($,`fintan: It's good oak. It's from E-Earth. It'd make a t-table.
   ita: It'd make a table, and a bench, and a lid for the well. I've had forty-one suggestions. Somebody wants it for a *raft*.
   ita: And there's one of the little ones been at it with a nail. Come and see.`,`It's down at the bottom corner, where a child could reach. It's a name, and a date. And there's another next to it, much older. And another. You get down on your knees, and you part the grass. They go all the way across.`);
  await choose($,'There must be hundreds of them. They\'re all at about the height of your belt.',{read:['Read some of them out.',`"Tam." "Little Ros." "Jun Park, age 6, I WAS SICK." "Bartholomew." "Me."
     ita: Sixty years I've been scrubbing that door. I thought it was *mice*.`,{like:['ledger',3],lean:'p1'}],why:['"Why down there?"',`fintan: It's what you d-do. When you're little, and you're w-waiting. You sit down, and you put your back against it.
     He's got down next to you. He's found one. He's put his thumb on it.
     fintan: That's m-mine.`,{like:['moru',3],lean:'m1'}]})}},
 {f:'pk-2',at:['wards',9,8,'A boy who won\'t say what he scratched'],who:[['danny9',9,9,3],['pilar',11,8,-1.5]],text:'The newest name on the Door belongs to a boy off the Second Wind. He\'d thought that he\'d be sent away for it.',run:async $=>{await tell($,`danny9: It wasn't me.
   pilar: He's got the nail in his hand.
   danny9: It's a *different* nail.
   He's about eight. He's been here for three weeks, and he hasn't unpacked.`);
  await choose($,'He\'s got his bag on his knees.',{show:['"There\'s six hundred names on that door. Do you know whose is the oldest?"',`danny9: Whose?
     You say that you don't. It's worn off. But he must have been about the same height.
     He thinks it over. He puts the bag on the floor.`,{like:['tomas',2],lean:'m1'}],spell:['"You\'ve spelled it wrong."',`danny9: I have NOT!
     He tells you how it's spelled. He tells you his other name, and his street, and what his dad was called. Pilar's writing it down behind her back, as fast as she can go.
     pilar: Three *weeks* we've been trying to get that.`,{like:['caldis',3],lean:'w1'}],why:['"Why did you write it there?"',`danny9: So somebody'd know that I got here.`,{like:['cass',3],lean:'h1'}]})}},
 {f:'pk-3',at:['refectory',12,8,'Forty-one suggestions, and a saw'],who:[['ita',12,6,.1],['fintan',14,8,-1.2],['danny9',10,9,1.2],['pilar',16,8,-1.4]],text:$=>f($,'pk-table')?'The Door\'s a table now. It\'s got the names on top. You can eat your dinner next to somebody who was frightened here two hundred years ago.':f($,'pk-cots')?'They made eleven beds out of the Door. They\'re small ones. Every one\'s got somebody\'s name at the foot of it.':'The Door\'s been hung on the refectory wall, sideways, at the height of your belt. There\'s a nail next to it, on a string.',run:async $=>{await tell($,`ita: I've a vote for a table, and I've a vote for a boat. And the bishop's written, and he'd like it for a *reliquary*.
   ita: It isn't mine to say. It never was. It was hers, and she took it off, and she gave it to whoever came.`,aboard($,'moru')&&`moru!: I am only the hinge.`);
  await choose($,'It\'s on two trestles. The saw\'s next to it. Nobody\'s touched the saw.',{table:['"A table. Names up."',`fintan: You'd have your s-soup on them.
     You say, yes. You say that it's about time somebody gave them dinner.
     He runs his hand along it. He doesn't need the saw at all. He only needs four legs.`,{set:'pk-table',like:['moru',3],lean:'p2'}],cots:['"Beds. For whoever\'s that high."',`danny9: Can mine be the one with mine on it?
     Nobody says anything for a moment.
     ita: Give me the saw.`,{set:'pk-cots',like:['juno',3],lean:'m2'}],wall:['"Leave it as it is. Put it where they can reach it."',`ita: As a *door?* To where?
     You say that it doesn't have to go anywhere. It only has to have room on it.
     danny9: There's loads of room.`,{set:'pk-wall',like:['ledger',3],lean:'h1'}]});$.pay(130);$.like('moru',1)}}]);
