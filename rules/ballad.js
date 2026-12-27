// Fitch Merriweather is writing a ballad about you. He’s only ever heard what other people say.
// One verse in every world, and it’s a different verse for every sort of captain.
import {tell,choose,top,aboard} from './kit.js';import {title} from './character.js';
import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import {B} from './rest.js';import {S3} from './ring.js';import {C} from './chicago.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
for(const w of[L,O2,T,B,S3,C])w.cast({fitch:['Fitch Merriweather, balladeer','fitch']});
// How many verses there are so far. You can meet him anywhere first, and he’s never lost for an introduction.
const count=$=>[1,2,3,4,5].filter(i=>f($,'ft-'+i)).length,nth=$=>['one','two','three','four','five'][count($)];
const hello=$=>!count($)&&`He sees who it is. He goes the color of milk.
   fitch: You're them. You're the *Spare Berth*. Oh, my stars. Fitch Merriweather. I do ballads. I've been writing one about you since Kestrel, and I never know if I'm behind you or in front.`;
const J={text:'Fitch Merriweather is writing a ballad about you. He hasn\'t met you before. It shows.'};
L.side('ballad1','The Ballad of the Spare Berth',['pp-table'],[{f:'ft-1',at:['prom',8,4,'A man with an accordion, crossing something out'],who:[['fitch',8,3,0]],...J,run:async $=>{const t=top($);await tell($,`He's thin, and he's got a very large hat, and an accordion that's lost a few teeth. He looks up. He goes the color of milk.
   ${count($)?`fitch: I got here *before* you! I've never done that. I've been sitting here for an hour, feeling clever.
   fitch: I've got verse ${nth($)}. Hold this.`:`fitch: You're them. Oh, my stars. You're the Spare Berth.
   fitch: Fitch Merriweather. I do ballads. Weddings, mostly, and mine disasters. I've been writing one about you since Kestrel. I've got the tune. I've got the first verse. Hold this.`}
   It's a sandwich. He gives the accordion a squeeze. It sounds like somebody sitting on a goose.`);
  await tell($,t==='m'&&`fitch: "*The Captain had them on their knees, and one began to cry, / and out there came a handkerchief, still warm, and nearly dry.*"`,
   t==='s'&&`fitch: "*The Captain never raised a voice. The Captain raised a brow, / and forty men remembered they should be elsewhere, now.*"`,
   t==='h'&&`fitch: "*They asked the Captain, 'Are we doomed?' The Captain said, 'Well, yes. / I make it about half past four. You've time to change your dress.'*"`,
   t==='w'&&`fitch: "*The Captain lost at cards all night, and shook the banker's hand, / and that was how the Captain came to own the banker's land.*"`,
   t==='p'&&`fitch: "*There were two berths, and there were nine, and one of them was ill. / The Captain slept inside a drawer. They're sleeping in there still.*"`,
   t==='d'&&`fitch: "*The hull was gone, the air was gone, the crew was gone, or near. / The Captain knocked and wiped both feet, and said, 'You'll sign right here.'*"`,
   !t&&`fitch: "*The Captain came from nobody knows, and went to who can say, / and did some things, for certain sure, and then they went away.*"
   fitch: I'll be honest. I need more to go on.`);
  await choose($,'He\'s got his pencil out. There\'s a bit of cheese on it.',{true:['"It didn\'t happen like that. It was a lot messier."',`fitch: Messier, he writes. Can you spell that? No. Can you rhyme it?`,{lean:'h1'}],
   more:['"There were sixty of them. And a bear."',`fitch: A bear! He's writing so fast that he's gone through the paper. I knew that there'd be a bear.`,{lean:'w1'}],
   crew:['"You\'ve left the others out. Put them in first."',`juno!: He can leave me out.
     fitch: What rhymes with Juno?
     juno!: Leave me out.`,{lean:'p1',like:['tomas',1]}]});
  await tell($,`fitch: I'll find you. I'll get another verse. I'm very good at following people. I followed a circus for a year.
   He takes his sandwich back. You hadn't noticed you'd eaten half.`)}}]);
O2.side('ballad2','The Ballad of the Spare Berth, on Ombra',['om-thirteen'],[{f:'ft-2',at:['terrace',9,10,'A very large hat, in a bean row'],who:[['fitch',9,9,0]],text:'Fitch has turned up on Ombra. Somebody at Meliora wants you to be the villain in it.',run:async $=>{const t=top($);await tell($,hello($));await tell($,`He's been here for a week. He's sunburned on one side. Somebody's given him a hoe, and he's leaning on it as though it were a thing for leaning on.
   fitch: Verse ${nth($)}.`);
  await tell($,t==='m'&&`fitch: "*'I've done you wrong,' the villain said. The Captain said, 'I know. / There's soup. You'd better sit down here. It's cold, and you should go.'*"
   fitch: It needs work. He's to sit down *and* go.`,
   t==='s'&&`fitch: "*'I've done you wrong,' the villain said. The Captain said, 'That's right.' / They found him on the Tuesday next. He'd painted the school, that night.*"`,
   t==='h'&&`fitch: "*'How is my poem?' asked the Duke. The Captain read it through. / 'It's bad,' the Captain said, 'but short.' The Duke said, 'Thank you. Whew.'*"`,
   t==='w'&&`fitch: "*They searched the ship from top to toe. They searched it twice, and then / the Captain sold them back their boots, and searched the ship again.*"`,
   t==='p'&&`fitch: "*The Captain had a loaf of bread. By noon, it was a crust. / By one, there was a line of folk, and four of them were just / passing.*"
   fitch: I ran out of line.`,
   t==='d'&&`fitch: "*'It's raining fire!' cried the crew. The Captain said, 'I see. / That parcel's due by noon, I think. It's only ten to three.'*"
   fitch: I know. I've got the clock wrong. It's the spirit of it.`,
   !t&&`fitch: "*The Captain might have, so they say, or might have not, instead. / The Captain has a lot of coats, and also has a head.*"
   fitch: You're very hard to rhyme.`);
  await tell($,`fitch: There's a man from Meliora who'll give me two hundred marks if you're the villain. He's got a nice pen. He says you ought to have horns.
   His shoes have got holes in them. He's seen you looking. He's put one behind the other.`);
  await choose($,'He really is very thin.',{take:['"Take it. Buy some boots. I don\'t mind the horns."',`He looks at you for some time.
     fitch: No. But I'll put that in.`,{lean:'m2'}],
   real:['"Write what happened."',`fitch: Nobody'll believe it. You were nice to a hat.`,{lean:'h1'}],
   both:['"Take his money. And then write what happened."',`fitch: …Can I do that?
     caldis!: My dear fellow. It's called patronage.`,{lean:'w2'}],
   job:['"You\'ve got a hoe. Finish the row. Then we\'ll talk."',`He does the whole row. It takes him till dark. It's a terrible row. He's so proud of it that he brings people to look.`,{lean:'d2',like:['cass',1]}]});$.pay(20)}}]);
T.side('ballad3','The Ballad of the Spare Berth, on Tern',['tn-rask'],[{f:'ft-3',at:['strand',18,11,'Somebody who says that he\'s you'],who:[['fitch',18,12,2.9]],text:'Fitch had been telling people on Tern that he was you. They\'d given him soup. They\'d given him seconds.',run:async $=>{const t=top($);await tell($,`There's a captain sitting by the stove. The captain's got a blanket round him, and a bowl, and nine people listening. "And then," he's saying, "I looked the pirate in the eye."
   He looks you in the eye.
   fitch: …Ah.
   Everybody turns round. Everybody turns back. You can see them counting the hats.`,!count($)&&`fitch: Fitch Merriweather. I do ballads. I've been writing one about you since Kestrel. I got… hungry.`);
  await choose($,'He\'s put the bowl down. He\'s holding the spoon as if it might be evidence.',{hungry:['"You must have been hungry."',`He doesn't say anything. He nods. Someone fills the bowl up again. They'd known since the soup, it turns out. They'd wanted to hear how it ended.`,{lean:'m2'}],
   wash:['"Two bowls. You\'ll wash up for a week. For everybody."',`fitch: Yes, Captain.
     He's very good at it. He sings. By Thursday, people are bringing him clean plates.`,{lean:'s2'}],
   play:['"Captain!" You salute. "The ship\'s ready when you are."',`You've never seen anybody so happy. He gets up. He limps, for some reason. He goes out into the snow, and round the corner, and you can hear him being quietly sick with relief.`,{lean:'w2',like:['caldis',1]}]});
  await tell($,`fitch: I've got another one. Nobody's paid for it. It just turned up.`);
  await tell($,t==='m'&&`fitch: "*And some will say the Captain's soft, and some will say, 'How odd.' / But all the ones who say it are the ones who got the nod.*"`,
   t==='s'&&`fitch: "*And some will say the Captain's hard. The Captain never minds. / A door is hard. You're glad of it, on certain sorts of nights.*"
   fitch: It doesn't rhyme. I tried it with one that rhymed. It wasn't as true.`,
   t==='h'&&`fitch: "*And if you want a pretty lie, then go and ask a friend. / But if you want to know the way, the Captain knows the end.*"`,
   t==='w'&&`fitch: "*And no one's seen the Captain cheat, and no one's seen them lose, / and no one's seen the Captain's face, when no one's looking. Whose / is?*"`,
   t==='p'&&`fitch: "*And no one's sure who's on that ship. They've never got it right. / They count them all at suppertime. There's more of them each night.*"`,
   t==='d'&&`fitch: "*And no one's thanked the Captain yet. The Captain hasn't asked. / There's just a light, on some far rock, and somebody who's passed.*"`,
   !t&&`fitch: "*And no one's got the Captain down. I've tried it, line by line. / They're kind on Monday, hard by noon, and home again by nine.*"
   fitch: I don't think you're hard to rhyme, any more. I think you're just busy.`)}}]);
B.side('ballad4','The Ballad of the Spare Berth, on the Stair',['br-full'],[{f:'ft-4',at:['stair',8,8,'An accordion, with somebody behind it'],who:[['fitch',8,9,2.8]],text:'Fitch had come to play for the Long Ward. He\'d got as far as the bottom of the Stair.',run:async $=>{await tell($,!count($)&&`There's a man you've never met. He's thin, and he's got a very large hat with FITCH MERRIWEATHER, BALLADS on the band. He looks at you, and he knows who you are. He hasn't got it in him to say so.`);await tell($,`He's at the bottom of the steps. He isn't playing. He's got his arms round the accordion.
   fitch: They asked me to come up. There's a lady in bed nine. She likes a waltz.
   fitch: I had a sister. It was the same cough. I was going to go in the next day.
   There's a window open, a long way over your heads. Somebody's laughing up there. Then they're coughing.
   fitch: I make things up, you see. I've been all over the cluster, and I've never once gone in.`);
  await choose($,'It\'s a hundred and nine steps. He\'s counted them.',{window:['"Then don\'t go in. Play it here. The window\'s open."',`He looks at the window. He looks at you.
     It's a very quiet waltz, to start with. Then there's a tapping. It's somebody's stick, on the floor. Then it's two sticks.
     A bedsheet comes down out of the window, on a string. It's got ENCORE on it.`,{lean:'m2',like:['moru',1]}],
   up:['"She\'s waiting. Get your hat. I\'ll take the other strap."',`He stops fourteen times. You stop as well.
     He's in there for three hours. When he comes out, he hasn't got his hat. The lady in bed nine's wearing it.`,{lean:'d2',like:['cass',1]}],
   too:['"I\'m frightened of it as well. I go in anyway. I feel sick every time."',`fitch: *You* do?
     You show him your hands.
     He looks at them for a long time. Then he picks up his end.`,{lean:'h2',like:['tomas',1]}]});
  await tell($,`fitch: I haven't got a verse. I've got the tune. Would it be all right if this one was just the tune?`);$.find()}}]);
S3.side('ballad5','The Ballad of the Spare Berth, on the Mile',['a3-powers'],[{f:'ft-5',at:['long',22,9,'Two men in gray, and an accordion'],who:[['fitch',22,10,2.9]],text:'The Resident\'s office wanted Fitch to sing that everything was all right.',run:async $=>{const t=top($);await tell($,hello($));await tell($,`fitch: They want me to sing it. In the street. At six. They've written the words for me. It's about how everything's all right.
   He shows you. It's got a stamp on it. It goes "Hooray, hooray, there is no change today."
   fitch: They'll give me a room. It's got a window. If I don't, there's a form.
   The two men in gray are looking at a shop. It's shut.`);
  await choose($,'It\'s ten to six. There are people coming out to listen.',{wrong:['"Sing it. Get the words wrong."',`He's never sung so beautifully. "*Hooray, hooray,*" he sings, "*there is no* air *today*."
     The whole street's got it by the second chorus. The men in gray are clapping along. They've not been told what to do about a chorus.`,{lean:'w2',like:['neve',1]}],
   no:['"Tell them no. I\'ll be standing here."',`"No, thank you," says Fitch. His voice cracks in the middle. He says it again, and it doesn't.
     The men look at him. They look at you. One of them starts to write it down, and then he's looking at his pencil as if he couldn't think what it was for.`,{lean:'d2',like:['juno',1]}],
   true:['"Sing them yours."',`fitch: It isn't finished.
     He sings it. He does the goose bit. There are four hundred people in the Long, and not one of them coughs.`,{lean:'h2',like:['ledger',1]}],
   room:['"It\'s got a window. I wouldn\'t blame you."',`He thinks about it. He thinks about it for quite a long time.
     fitch: You really wouldn't, would you? That's what's so annoying.
     He tears it in half.`,{lean:'m2'}]});
  await tell($,t==='m'&&`fitch: Verse ${nth($)}. "*They came with guns, and went with bread. I've asked them, and they say / they still don't know quite how it's done. They wave, though, every day.*"`,
   t==='s'&&`fitch: Verse ${nth($)}. "*There is a line. It isn't long. It's drawn across the floor. / The Captain's on the side with you. That's what the Captain's for.*"`,
   t==='h'&&`fitch: Verse ${nth($)}. "*They sealed it up in three great locks, and said that no one knew. / The Captain read it to the hall. It hurt. And it was true.*"`,
   t==='w'&&`fitch: Verse ${nth($)}. "*They locked the door, and set a guard, and set a guard on him, / and in the morning, on the step, a note: 'I've just been in.'*"`,
   t==='p'&&`fitch: Verse ${nth($)}. "*I asked them where the Captain lived. They looked at me, and then / they pointed at a kitchen door. It opened. There were ten.*"`,
   t==='d'&&`fitch: Verse ${nth($)}. "*It's four worlds and a bit of dark. It's been a year, or more. / The post was late. The post was wet. The post was at the door.*"`,
   !t&&`fitch: Verse ${nth($)}. "*I've followed them across six worlds. I've written all I can. / I've got a hat, a cold, a tune, and still don't have a plan / of them.*"`);$.pay(40)}}]);
C.side('ballad6','The Ballad of the Spare Berth, All of It',$=>f($,'ci-last')&&count($)>0,[{f:'ft-6',at:['union',9,10,'Fitch, on a suitcase, tuning up'],who:[['fitch',9,9,.3],['bern',7,11,1.3],['kidc',11,11,-1.3]],text:'Fitch finished it. He sang the whole thing, in Union Station, to forty thousand people.',run:async $=>{const t=top($),n=title($.S);await tell($,`You've no idea how he got here. He says he hid in a crate marked HATS.
   fitch: It's done. I finished it on the way down. I was upside down, for most of it.
   fitch: I had it wrong, you know. I kept putting you at the front. There's always somebody in front of you, whenever I ask. They say, "Oh, the Captain. Yes, they were stood over there. They were helping."
   He gets up on the suitcase. It's quite a small suitcase. He gives the accordion a squeeze.
   It doesn't sound anything like a goose. It must be the ceiling.`);
  await tell($,`It's got nineteen verses. There's a verse for Juno. She's left the room. You can see her shoes, behind the pillar. There's a verse for a man called Magnus, and a verse for a hat.
   It's got a bear in it, after all: a very small one, in a cradle, on Tern.`,
   t==='m'&&`fitch: "*So if you've done a dreadful thing, and can't think where to go, / there is a ship. There is a bunk. They'll ask you if you're cold. They'll know.*"`,
   t==='s'&&`fitch: "*So if there's something at your door, and no one hears you shout, / there is a ship. There's someone on it. They will ask it to get out.*"`,
   t==='h'&&`fitch: "*So if you've something hard to hear, and want it said out loud, / there is a ship. They'll sit you down. They will not draw a crowd.*"`,
   t==='w'&&`fitch: "*So if you're in a locked-up room, and someone's sold the key, / there is a ship. Look out for it. It won't be where it ought to be.*"`,
   t==='p'&&`fitch: "*So if there's one too many of you, and always one too few, / there is a ship. It's full. It's small. They've laid a place for you.*"`,
   t==='d'&&`fitch: "*So if you've sent a letter off, and no one's ever come, / there is a ship. It's on its way. It said it would. It's nearly done.*"`,
   !t&&`fitch: "*So if you ask me what they're like, I'd say, I couldn't tell. / There is a ship. It came. It stayed. And everyone was well.*"`,
   `Nobody claps. It's worse than that. There's a man in a boiler suit who's blowing his nose, and it goes on for some time.
   fitch: I couldn't think what to call it. And then I asked them. I asked everybody, in the crate, and on the ships, and all the way down. I said, "If you'd only got four words."`);
  $.set('ft-name');await $.ui.line?.('fitch',`I’ve called it “${n}.”`);
  await tell($,aboard($,'neve')?`neve!: Has it got a crab in it?
   fitch: …It could have.`:`He's written it on the front, in his best writing. There's a bit of cheese on it.`);$.pay(100);$.perk('rests')}}]);
