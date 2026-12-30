// Loose ends, tied. The night Commander Sable got what she wanted; what it cost Tomas; three people who asked for the empty bunk;
// a man eating his lunch; the one who sold the sand; and the lieutenant who always asked if you were sure.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {B} from './rest.js';import './rest2.js';import './rest5.js';import {S3} from './ring.js';import './ring2.js';import {T} from './tern.js';import './tern3.js';import {C} from './chicago.js';import {after} from './ring3.js';import './ring4.js';import './echoes.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
const find=(w,k)=>[...w.story,...w.story.flatMap(c=>c.parts||[])].find(c=>c.f===k);
const at=(w,k,o)=>{const c=find(w,k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{if(o.first)await o.first($);if(await run?.($)===false)return false;if(o.last)await o.last($)}};
const say=($,...t)=>{const l=t.filter(Boolean);return l.length?tell($,...l):null};

// ---------- the empty bunk ----------
// One bunk. Every world has a person on the dock who'd like it, and it's the same bunk each time.
B.cast({masky:['Private Sunniva, without her mask','masked'],hanab:['Hana, eight months gone','walk2'],aksel:['Einar, seventeen','jonas']});
const WHO={su:'Sunniva',ha:'Hana',ak:'Einar'},berth=$=>['su','ha','ak'].find(k=>f($,'bt-'+k));
const full=($,k)=>{const b=berth($);return b&&b!==k?b:null};
export async function askPp($){
  await tell($,`She's sitting on your ramp with her boots off. You've seen the boots before. They were on the other side of a window.
   masky: I'm Sunniva. I was the third one along. You hit me with a wrench.
   masky: They've counted heads, and I'm down as lost. I'd like to stay lost. I heard that you'd got a spare berth.
   neve!: She climbed up the outside of a ship to blow it up.
   masky: Yes. I was quite good at it.`);
  await choose($,'There\'s one bunk. You\'d been keeping it made up, for Frankie.',{take:['"Second on the left. There\'s a blanket."',`She looks at the letter pinned over it. She sleeps on top of the covers, so as not to spoil them.
     neve!: I'm putting a string across my door.`,{set:['bt-su','bt-1'],lean:'m1',like:['tomas',2]}],
    no:['"No. I\'m sorry. It\'s promised."',`masky: That's all right. It's only that you didn't look as if you'd hit me on purpose.
     She puts her boots back on. She does them up slowly. You take off with an empty bunk.`,{set:'bt-su-no',lean:'d1',like:['neve',2]}],
    turn:['"Halloran\'s got nine guards who\'d like a word."',`They come for her at the top of the ramp. She holds out both her hands before they've asked.
     juno!: She'd *got* out. That's the hard bit.`,{set:'bt-su-told',lean:'s1',like:['juno',-2]}]})}
export async function askOm($){const b=full($,'ha');
  await tell($,`Farid walks you to the ramp. He's carrying somebody else's bag.
   hanab: It's turned the wrong way round. Nan Orla's had her hand on it, and she went quiet, and I've never known her go quiet.
   farid: There's no doctor under this rock. There's a hospital on the pilgrim road, at the end of your list. I'm asking. I'll not ask twice.`,
   b&&`Sunniva's already got her boots on. She's standing by the bunk with the blanket folded.
   masky: I can sleep in the hold. I've slept on the *outside* of one.`);
  await choose($,b?'One bunk, and two people being polite about it.':'It\'s Frankie\'s bunk. It\'s been empty for seven years.',{take:[b?'"Hana has the bunk. You have the hold."':'"Mind the step."',`${b?`It's four degrees, in the hold. Tomas finds Sunniva his other coat.
     `:''}Hana lies on her side with her face to the wall. Ledger reads to the wall, through the wall, in case it helps.
     Nothing else that week is as frightening as being told that a foot's moved.`,{set:['bt-ha','bt-1'],lean:'h2',like:['juno',2]}],
    no:['"We\'re going somewhere people get shot at. She\'s safer here."',`farid: You might be right.
     He doesn't say anything else. He picks up the bag. It's easy to be right, going *up* a ramp.`,{set:'bt-ha-no',lean:'w1',like:['juno',-1]}],
    orla:['"Fetch the hospital here. Tomas, get it on the radio."','',{skill:'medicine',dc:18,win:`It takes most of the night. There's a man on the other end with a stammer. He has Nan Orla put her hands here, and then here, and then push.
      It goes over like a boat.
      hanab: Oh. *Oh*. That's its head.
      farid: I'd not have thought of that. I'd have thought of a ship.`,lose:`It's a bad line. You get one word in four, and one of them's "careful."
      farid: No. We'll do it our way. You've been kind. Go on.`,won:['bt-ha-right'],set:'bt-ha-no'}]})}
export async function askTn($){const b=full($,'ak');
  await tell($,`The boy who shot Birk is sitting on your ramp, in the snow. He hasn't got a hat.
   aksel: He gave me his soup. He'd got his arm in a sling, and I'd put it there, and he gave me his *soup*.
   aksel: I can't stop here. They're all so nice. Have you got anywhere that I could be, where they don't know?`,
   b&&`cass!: We've only the one bunk, sir. ${WHO[b]}'s in it.`);
  await choose($,'Up the hill there\'s a lamp in Birk\'s window. It\'s been there since yesterday.',{take:[b?'"You can have mine."':'"Get in, before you freeze."',b?`You sleep in the pilot's chair for nine days. By the third you've stopped being able to turn your head to the left.
     Nobody shot at you, so nobody's sorry for you.`:`He doesn't sleep. He scrubs the galley. He scrubs it until it's a different color.`,{set:['bt-ak','bt-1'],lean:'m2',like:['cass',2]}],
    back:['"See that lamp? Who do you think that\'s for?"',`He looks at it for so long that the snow settles on him.
     aksel: What do I say?
     cass!: You say you've got too much of something. Anything. It doesn't matter what.
     He goes up the hill. It takes him about an hour. The door opens before he's knocked.`,{set:'bt-ak-home',lean:'h2',like:['cass',3]}],
    no:['"There isn\'t anywhere like that."',`aksel: No. I didn't think there was.
     He's still sitting there when you go. You can see him from quite a long way up.`,{set:'bt-ak-no',lean:'d2',like:['juno',-1]}]})}
at(T,'tn-done',{first:askTn});

// ---------- she wins one ----------
B.story.unshift({f:'br-taken',id:'taken',at:['ship',14,8,'A light on, in the galley'],who:[['twin',15,7,-1.2],['maska',17,8,-1.4],['maskb',12,6,1]],goal:'It\'s the middle of the night, and there\'s a light on in the galley. You turned it off.',run:async $=>{
  await tell($,`She's sitting at your table, with her gloves folded beside her. She's made herself a cup of tea.
   twin: Please don't shout. They're young, and it's late, and they've all got their fingers on something.
   Twelve of them, at every door. They've been underneath you for two days, with their engine off, waiting for you to go to bed.
   twin: The catch on your galley hatch sticks, did you know? I was told about it. It cost me forty marks.
   juno!: What do you want?
   twin: I've got it, thank you.`);
  await tell($,`Your letter's on the table: all of it, everything you've been given since Inari. She's laid it out in a square, and she's gone round the edges with a ruler. A boy in a mask is taking pictures.
   twin: I've only ever seen the stamp. I thought I ought to read it, if I was going to go on doing this.
   ledger!: It cannot be read. It wants a key.
   twin: Yes. So I see. And you're on your way to get one. I'd never have known where. Thank you. That's the whole of my winter saved.
     you: You could have asked.`,
   f($,'bt-su')&&`The boy with the camera has seen who's standing in your corridor, in a blanket.
   masky: Hello, Edvard.
   He takes his finger off it. So does the one next to him.
   twin: Private. I wrote to your mother.
   masky: I know, ma'am. I'd like it if you wrote again.`);
  const a=await choose($,'She\'s left her pistol next to the sugar. She\'s a long way from it. She hasn\'t looked at it once.',{gun:['Go for it.','',{skill:'acrobatics',dc:24,lever:'bt-su',win:`You've got it. It's in your hand, and it's pointing at her, and twelve safety catches go off like a zip.
      twin: Well, that *was* quick. And now what?
      You put it down. There isn't anything else to do with it.`,lose:`You get as far as the sugar.
      twin: Everybody does. I leave it there to see who's tired.`,won:'tk-gun'}],
    talk:['"Then read it with us. Come along, and be there when it\'s opened."','',{skill:'persuasion',dc:24,lever:['sb-why','sb-duke','bt-su'],win:`She doesn't answer at once. She looks into her cup.
      twin: Do you know, I'd like to? I'd like that very much. I'm not going to.
      twin: But I'll give you a day's start. I'll have been held up by something.`,lose:`twin: That's kind. No. I find that I don't sleep as it is.`,won:'tk-day'}],
    sit:['Sit down. Pour yourself some of the tea.',`You sit there, the two of you, at three in the morning, like people who've had the same bad news.
     twin: It's good tea. I'd expected a tin.
     tomas!: It *is* a tin.`,{set:'tk-tea',like:['tomas',1]}]});
  await tell($,`And then the boy at the back drops the camera.
   It isn't much of a noise. It's only that everyone's been waiting for one.
   One shot. The kettle jumps off the stove. Everyone's on the floor.
   twin: WHO WAS THAT? Who *was* that? Put it down. Put it DOWN. Is anybody hit?
   She's on her feet. It's the first time that you've ever heard her raise her voice. She goes along you all, one by one, and looks.
   tomas!: No. No, all well. It got the kettle, poor old thing.
   twin: …I'm so sorry about the kettle.`);
  await tell($,`They go out backward, through the galley hatch. It sticks. One of them has to put his shoulder to it.
   There's forty marks on the table, under the sugar.
   neve!: She just… walked in. She walked in, and she took it, and she *paid* for the kettle.
   juno!: She won. You're allowed to say it.
   Caldis comes out of the pantry. You hadn't noticed that he'd gone into it.`);$.set('tk-done')}});
B.cast({maska:['A boy with a camera','masked'],maskb:['Masked Trooper','maskgun']});
after(B,'br-call',{f:'br-knife',id:'tomas-hurt',at:['ship',9,7,'Tomas, sitting down'],goal:'Tomas has been sitting down for an hour. That isn\'t like him.',run:async $=>{
  await tell($,`He's in the galley, holding the kettle. He's trying to work out if it can be mended.
   tomas!: I didn't like to say while you were on the radio.
   He opens his coat. He's got a tea towel in there, folded over twice. It used to be a white one.
   tomas!: It went through the kettle, you see. I'd rather hoped it had stopped there.
   juno!: That was *nine hours ago*.
   tomas!: Well, I wasn't sure. And then I was, and it seemed late to bring it up.`);
  await tell($,`Tomas does the stitching, on this ship. He's done all of you. Nobody's ever had to do Tomas.
   Juno's got him on the table. Neve's got the lamp. The bell's four hours off.
   The man on the radio's got a stammer.
   holiday: This is brother who knows. I am holding microphone for him. He has washed his hands, he says, it is habit.
   fintan: H-hello. Who's got steady hands? No. D-don't tell me who's the bravest. Who's *steady?*`);
  let n=0;const did=async(p,o)=>{const a=await choose($,p,o);if(a.ok)n++;return a};
  await did('Everybody\'s looking at you.',{cut:['Do it yourself. "Where do I start?"','',{skill:'medicine',dc:16,lever:'bt-ha-right',win:`fintan: B-below where it went in. Longer than you'd like. That's it. That's *it*. You'd be amazed how many p-people do it too small.
      tomas!: He's good, isn't he?`,lose:`fintan: Longer. L-longer than that. You're being kind. Don't be kind yet.
      You have to go back and do it again. Tomas looks at the ceiling, and names all the parts of a pump.`}],
    juno:['Give Juno the knife. "You\'ve got the hands. I\'ll hold him."','',{skill:'athletics',dc:15,win:`He's stronger than he looks. You've got your whole weight on his shoulders, and your cheek against his hair. It smells of engine.
      juno!: Hold *still*, you stupid old man. Hold still. Hold still.`,lose:`He gets an arm loose. It isn't his fault. The lamp goes over, and for a moment there's only Juno's voice, in the dark, saying a word you've never heard her use.`}]});
  await did('It\'s in there. You can feel it, against the end of the knife. It clicks.',{slow:['Go slowly.','',{skill:'sleight',dc:16,win:`It comes out like a tooth. It's about as big as a bean.
      fintan: Is it all in one p-piece? Count it. I know that's silly. *Count* it.
      It's one.`,lose:`It comes out in two bits. You've got the bigger one.
      fintan: Then there's another. I'm s-sorry. Go back. There's a big one runs along there, and it'll be jumping. D-don't touch the one that's jumping.`}],
    ask:['"What\'s next to it?"','',{skill:'insight',dc:15,win:`fintan: That's the r-right question. That's the only question. There's a big one runs along the inside, and it'll be jumping. Go in from the *other* side.
      You go in from the other side.`,lose:`The line goes. There's a hiss, and one word in it, and you all agree afterward that it was "left."
      Nobody'd thought to ask whose.`}]});
  await did('He\'s stopped naming the parts of the pump.',{name:['"Tomas. What comes after the impeller?"','',{skill:'engineering',dc:15,lever:'tk-tea',win:`It takes him a long time.
      tomas!: …Seal. Then the… It's the wear ring. *Everybody* forgets the wear ring.
      Neve's laughing, and it isn't laughing.`,lose:`He doesn't say.
      juno!: Tomas. TOMAS.
      The radio's gone quiet too. You can hear a man breathing, four hours away, with his hands clean.`}],
    sew:['Sew. Don\'t look at his face.','',{skill:'medicine',dc:17,win:`Twelve stitches. They're not pretty. They're all the same distance apart, which is more than he's ever managed.
      ledger!: He is still here. I can hear it. I have it at fifty-one, and it is climbing.`,lose:`Your hands have got tired, all at once, both together. Juno takes the needle from you without saying anything.
      ledger!: Fifty-one. Forty-four. …Forty-four. Forty-four. I shall go on saying it.`}]});
  if(n<2)$.set('tk-hand');$.set('tk-n'+n);
  await tell($,`The bell goes, on the radio. *Dong.*
   Somebody a long way off has got out of bed for it, the same as every hour, and he opens his eyes.
   tomas!: Is that one mine?
   juno!: Not yet.`,
   n<2?`He'll live. It's his hand that won't. He can't feel the last two fingers on the left. He keeps on picking up a bolt, and looking to see if he's still got it.
   tomas!: I've another whole hand, you know. It's the one that I hold the tea in.`:`He'll live. He's to lie down for a week. He lies down for a day and a half, and then you catch him under the sink.
   tomas!: I was only *looking*.`,
   `fintan: Is he… Oh. Oh, g-good. I'll just… I'm going to go and sit down.
   holiday: He is crying. It is all right. It is best thing I have heard on this machine.`);$.like('tomas',3);$.like('juno',1);if($.rest)$.rest(true)}});
// Who knew what, once you've arrived
at(B,'br-land',{first:$=>say($,
 f($,'tk-day')?`There's no sign of her. She said a day, and it's been a day and a half.`:`ledger: There is a ship behind the second moon, with its lamps off. It has been there since we came out of the lane. She is letting us find it for her.`,
 f($,'bt-ha')&&`Hana goes up the stair in Colm's own chair, with four people carrying it, arguing about which way round is the front.
   It's a girl. You hear her from the boat. She's furious.`,
 f($,'bt-su')&&`Sunniva stops at the bottom of the stair. She takes her mask out of her bag, and she gives it to a child, who puts it on back to front.`,
 f($,'bt-ak')&&`Einar gets off with a bucket. By the time you've tied up, he's found somebody to give it to, and is scrubbing a step.`)});
at(B,'br-gray0',{first:$=>say($,`fintan: You're the h-hands.
   He takes hold of them, and turns them over, and has a look at them, as if you'd brought him something.
   ${f($,'tk-hand')?`fintan: How's his grip? The l-last two? …Yes. That's where I'd have lost it, too. Don't you dare. You kept the rest.`:`fintan: Twelve stitches. On a kitchen t-table. I'd have had you, you know. In the tent. I could have *done* with you.`}`)});
at(B,'br-last',{last:$=>say($,berth($)&&`There's a note on the bunk, under the pillow. The blanket's been folded so that you can see it.
   ${f($,'bt-su')?`*I never slept in it, really. I only lay there. Thank you for the lamp. S.*`:f($,'bt-ha')?`*Her name's Bell. We thought you'd like that. The bunk's a good one. It wants a softer pillow. H.*`:`*I scrubbed behind the stove. You don't want to know. A.*`}`)});

// ---------- a man on a bench ----------
after(S3,'a3-powers',{f:'a3-bench',id:'lunch',at:['long',18,11,'A bench, and a man eating a sandwich'],who:[['slade',18,12,3.1]],goal:'There\'s an hour until anybody can see you. Have a sit down, on the Mile.',run:async $=>{
  await tell($,`He's got a gray suit, and a tidy beard, and half an egg sandwich in greaseproof paper. He moves along without being asked.
   slade: I come out for eleven minutes. It's all there is, between the two o'clock and the quarter past.
   He's got a notebook on his knee. It's all figures, in columns, in the smallest writing you've ever seen. He's done the sum twice, and it's come out the same, and he's drawn a line under it.
   slade: Do you know what they'd do, if I stopped? Nobody'd die. Not the first day. They'd just all breathe in at once.`);
  await choose($,'A little girl\'s come off her scooter, over there. He\'s the only grown-up who doesn\'t look round.',{what:['"What is it that you do?"',`slade: I decide who's next. That's all it is. There's a list. Someone's always got to be the last on it, and people get so upset if you tell them.
     slade: So I don't tell them.`,{set:'sl-list'}],
    who:['"Who does it when you\'re asleep?"',`slade: I haven't found that anybody else does it properly.
     He says it as you'd say that the milk was off.`,{set:'sl-sleep',like:['caldis',1]}],
    girl:['Go and pick her up.',`It's only a knee. You blow on it. She tells you that you've done it wrong, and she shows you.
     When you come back, he's looked at his watch, and written something down.
     slade: That was four minutes. It's kind. I couldn't run a ring on it.`,{set:'sl-girl',lean:'h1',like:['juno',1]}]});
  await tell($,`He eats the crust. He folds up the paper, in half, and in half, and puts it in his pocket.
   A guard's come running up the Mile. He stops, and he goes as white as a plate.
   guardr: Secretary. Sir. It's section twelve. They're asking which side of the line.
   slade: The near side.
   He hasn't looked at the notebook. He brushes the crumbs off his knee.
   slade: Do finish the other half, if you'd like it. It's only egg.`,
   aboard($,'neve')&&`neve!: What's section twelve?`)}});
at(S3,'a3-crack',{first:$=>say($,`You've seen him before. He had egg on his cuff.`)});

// ---------- good wishes ----------
at(B,'br-scrub',{last:$=>say($,`juno!: Hang on. Turn that one over.
   There's a packer's stamp on the bottom of the box, under the ribbon. INARI. AIR WORKS STORES. It's got a neat initial next to it.
   juno!: That's *home*. That's our stores. Who's got the key to our stores?`)});
S3.cast({crane3:['Mr. Crane, of Pureair','crane'],buyer:['A man with a baby on his arm','walk3'],sandm:['A woman from the queue','walk5']});
S3.side('sand','With Good Wishes',['a3-soup'],[
 {f:'sa-1',at:['long',26,4,'A shop with a ribbon on the door'],who:[['crane3',26,3,0],['buyer',24,5,1.4]],text:'A shop on the Long Mile is selling air filters, in lovely white boxes. You\'ve seen the boxes before.',run:async $=>{
  await tell($,`PUREAIR. FOR THE ONES YOU LOVE. There's a pyramid of white boxes in the window, each with a bow on it. There's a line out of the door.
   crane3: Captain! Arm three. Did you ever get that catch looked at?
   It's Deputy Crane. He's got a new coat, and it fits him. The last time you saw him he'd ${any($,'crane-gone')?'lost forty tanks, a ring of keys, and the use of three ribs':'got a storeroom full of other people\'s air'}.
   crane3: No, I don't suppose you did. I had a lady in here asking about it. I said forty marks. She never even argued.`,
   `juno!: Ten thousand boxes. Halfway, and the Rest, and that ship. You sold them *sand*.
   crane3: I sold them boxes. It says so on the invoice. "Boxes, white, with bow." Protectorate Relief signed for it, and never once opened one. I'd have told them, if they'd asked.`);
  await choose($,'The man with the baby is next. He\'s got the money ready. It\'s all in small coins.',{how:['"People died, Crane."',`crane3: People were dying. That's why there was a market.
     He isn't angry. He isn't anything. He's straightening the bow.`,{set:'sa-how'}],why:['"Weren\'t you ever sorry?"',`crane3: You know, I waited to be. I gave it a fortnight. And then I noticed that I'd slept.`,{set:'sa-why',like:['moru',1]}],
    baby:['Put your hand on the box. "Sir. Don\'t buy that."',`buyer: It's for her chest.
     The baby coughs. It keeps time with something.
     crane3: Take it. Take it for nothing, sir. Compliments of the house. You see, Captain? You can't say that I haven't got a heart. It's a *cost*, but I've got one.`,{set:'sa-baby',lean:'m1',like:['juno',1]}]});
  await tell($,`crane3: Now, I'm a reasonable man. There's six hundred in that drawer. That's what a good word costs, on the Mile. Or you can make a fuss, and I'll be open again on Thursday under a different name. I've got the sign painted.`)}},
 {f:'sa-2',at:['long',22,4,'The end of the line outside Pureair'],who:[['sandm',22,5,-1.4],['buyer',24,5,-1.2],['crane3',26,3,-1.4]],text:'It was Crane who sold the painted sand. He isn\'t sorry. He\'s offered you six hundred marks to walk past.',run:async $=>{
  const a=await choose($,'There are forty people in the line. They\'ve all got the money ready.',{open:['Take a box off the pyramid, and open it in the road.',`It's white, then it's black, then it's yellow, running out over your boots, and it doesn't stop for quite some time.
     sandm: That's *sand*.
     sandm: My mother's on her third.
     Nobody throws anything. They go in, one at a time, orderly, and each of them takes a box out of the window, and empties it on the floor in front of him. By the end he's in it up to the knees.
     crane3: You'll want sweeping up. I know a man.`,{set:'sa-open',lean:'p2',like:['neve',3]}],
    work:['"You\'re going to fill every one of these. Properly. With your own hands."','',{skill:'intimidation',dc:20,lever:['sa-why','br-coal'],win:`There's charcoal, down on Arrivals. Anselm's got a sack of it. There's a stool.
      He does nine that first day. They're perfect. That's what makes it so hard to look at. He could always have done it.
      crane3: And who's paying for this?
      anselm: Nobody. It is terrible business. Sit up straight.`,lose:`crane3: Or what? You'll go. You always do. That's the lovely thing about ships.
      By the time you've come back with Rusk and four miners, there's only the ribbon on the door. And there he is, at the lock, with a suitcase. Rusk picks him up by the coat.
      rusk: Works Guard. Deputy. Under arrest. Been wanting to say that.`,won:'sa-work',set:'sa-dealt'}],
    vance:['Send for Dr. Vance.',`She comes just as she is, with her sleeves rolled up. She's got a list. She doesn't raise her voice.
     vance: Bed one. Osei, Comfort. She was a music teacher. Bed two.
     There are fifty-six. It takes twenty minutes. He tries to go, at nine. Nobody moves out of the way.
     vance: Bed fifty-six. Lark, Peter. He'd just learned to whistle.
     crane3: …I don't know what you want me to say.
     vance: No. I thought that it might be that. I only wanted to be sure.`,{set:'sa-names',lean:'h2',like:['moru',3]}],
    take:['Take the six hundred.',`crane3: There. That wasn't hard. I'll put you down in the book.
     ${aboard($,'juno')?`juno!: Give it to me. Give it here. I'm not having it on the ship.
     She gives it to the man with the baby. She gives him the name of a stall that sells charcoal. She doesn't speak to you until Friday.`:'The man with the baby goes past you, with a white box under his arm. He\'s so pleased.'}`,{set:'sa-took',lean:'d2',like:['juno',-6]}]});
  if(a.id!=='take'){$.stand('dray',-1);$.perk('mk')}}}]);
at(C,'ci-dunes',{first:$=>say($,f($,'sa-work')&&`tomas!: Mother Ita's written. She's got a new man on the filters. He's done nine hundred. She says he still sends her an invoice, every Friday, and she's papering the pantry with them.`)});

// ---------- are you sure? ----------
S3.cast({lisle3:['Mr. Lisle, on a bench','lisle'],yusuf3:['Yusuf, from the liner','yusuf']});
S3.side('lisle','Are You Sure?',['a3-mile','bdg-done'],[
 {f:'lq-1',at:['arrivals',13,10,'A young man in handcuffs, holding his own chain'],who:[['lisle3',13,11,3.1]],text:'Lieutenant Lisle, who tried to take the Perpetua into the lane, is on a bench in Arrivals. Halloran brought him in, and then nobody knew who to give him to.',run:async $=>{
  await tell($,`He's on a bench by himself. He's got his own handcuffs on, and he's keeping the chain from jingling, so as not to bother the people next to him.
   lisle3: Captain. Good morning. I'd get up, but it makes a noise.
   lisle3: Captain Halloran signed me in. There's a form. There isn't a desk for it to go to. I've been here for ten days. They've been awfully good about the soup.
   juno!: You put a gun in an old man's neck.
   lisle3: Yes. I did.`,
   f($,'dl-late')?`lisle3: And there was Mr. Abelard. I expect that you know about Mr. Abelard.
   lisle3: I asked him if he was sure. I've always asked. I thought that was what made it all right.`:`lisle3: And there was a Mr. Marsh. I never found him. I've thought a good deal about what I'd have done if I had. I'd have asked if he was sure.`);
  await choose($,'He isn\'t asking you for anything. He seems to think that you\'ve come about the bench.',{why:['"Why did you do it?"',`lisle3: She was tired. I thought, if I did the hard bits, she might get some sleep.
     He turns his hands over.
     lisle3: She never asked me to. People always suppose that she asked.`,{set:'lq-why'}],
    sure:['"Are you sure? Now?"',`It goes in like a splinter. He looks at the place.
     lisle3: …No.
     lisle3: Isn't that funny. Nobody's ever asked me.`,{set:'lq-sure',like:['moru',2]}],
    away:['"I hope the soup\'s cold."',`lisle3: It was, the first day.
     He's agreeing with you. That's the worst thing about him.`,{set:'lq-cold',like:['juno',2]}]})}},
 {f:'lq-2',wait:$=>f($,'a3-crack'),at:['arrivals',14,10,'Yusuf, with his cap in his hands'],who:[['yusuf3',15,11,-2.4],['lisle3',13,11,1.4]],text:'Lisle\'s still on his bench. Yusuf, from the Perpetua, has come a long way to look at him.',run:async $=>{
  const late=f($,'dl-late');
  await tell($,late?`yusuf3: He taught the piano. Did anyone tell you that? He was going home. He'd got a pupil who was up to the Schubert.
   yusuf3: I've come to see the man who didn't need to keep him. I thought I'd know what to do when I got here.`:`yusuf3: He was looking for a piano teacher who'd have said that he was somebody else. Mr. Abelard would have, too. He told me so. He'd got it all planned.
   yusuf3: He's at home. He's teaching a boy the Schubert. I only came to see what I'd been so frightened of.`,
   `There's nobody watching the door. There hasn't been for days. Lisle could have walked out of it at any time.`);
  await choose($,'Yusuf\'s looking at you. So\'s Lisle.',{hear:['"Tell him about it. All of it. And he can listen."',`It takes the whole of an afternoon. ${late?'There\'s a lot to tell about a piano teacher.':'He tells him about eleven people behind the trunks, and what each of them does before breakfast.'}
     Lisle doesn't say that he's sorry until the end. He asks if he may, first.
     yusuf3: No. Not yet. I'm coming back tomorrow. I haven't done the summers.`,{set:'lq-hear',lean:'h2',like:['tomas',2]}],
    court:['"Una\'s setting up a court. He\'ll be the first one in it. It ought to be done properly."',`una: I haven't any robes. I've got a cardigan.
     He pleads guilty before she's finished the question. She makes him wait, and she finishes it.
     una: Eleven years. And you'll work. There's a ward at the Rest that wants a night porter. You'll knock before you go in.`,{set:'lq-court',lean:'s2',like:['cass',2]}],
    go:['Unlock the handcuffs. "Go home."',`lisle3: I haven't… I'm not sure that there is one.
     He sits there with his wrists apart. When you look back from the Mile, he's still on the bench, holding the chain up, so that it won't jingle.`,{set:'lq-go',lean:'m2',like:['juno',-1]}]})}}]);

// ---------- what people remember ----------
// Forty small things you did, and never heard about again. Whichever of them are true turn up, a few at a time, when everybody's sitting down.
const REM=[
 ['lo-lacey',`tomas!: Colm's written. Mr. Lacey's hat's still on the rail. They've all put a bit in, for the fare, if anybody can find out where to send it.`],
 ['lo-lacey',`juno!: I had them look him up. Lacey. He's on the third dock at Pell, sweeping. He's told them that he's only there for the winter.`],
 ['kt-brass',`cass!: They sent the valve back, sir. The one that they took off the Kettle. There was a bill for the postage.`],
 ['pd-sword',`caldis!: Oren's written. He says that he's sorry about the trunk. He says that I ought to have ducked.`],
 ['sn-coats',`neve!: I've still got that coat. From the scouts. There's a name in the collar. I might write to him.`],
 ['d2-heard',`ledger!: I have been thinking about the man with the radio. He looked at us for some time before he used it.`],
 ['said-please',`tomas!: You said "please" to a lift, once. On Inari. I've been saying it to them ever since. You'd be amazed.`],
 ['oriel-warned',`neve!: Oriel said it'd be polite for a year. Do you remember? It's been nine months.`],
 ['mask-freed',`juno!: That lad in the mask, that you let walk, back in the yards. He sent a card. It just says "Home."`],
 ['imani-knows',`juno!: Imani's still got the present. She's furious with it. She sleeps with it.`],
 ['six-silent',`neve!: I had a letter from a kid in the walls. "We are still quiet. We have a drum now." I think that's a joke.`],
 ['gerald-ines',`tomas!: Gerald's gone back to work. He takes the tickets. He won't tear them. He says that it hurts them.`],
 ['serge-friend',`caldis!: I met a guard who sends you his regards. A large man. Serge. He's taken up the flute, and it's losing.`],
 ['nj-',null],
 ['haskin-turned',`juno!: Haskin's teaching sums. In the Row. He does it with bottle caps. He's *good*, that's what gets me.`],
 ['er-duck-fr',`frankie: Who's been drawing ducks in my margins?`],
 ['er-sheep-dead',`neve!: Rory's told his mam that he isn't dead. She hit him with a tray. He says that it was lovely.`],
 ['er-thumb-top',`tomas!: Ansgar set that alarm. Forty years from last week.`],
 ['hd-one',`neve!: They're still having one each, at Thirteen. Even the big ones. Even when nobody's looking. I *asked*.`],
 ['ly-sat',`neve!: I've got to be back by Saturday. I've got forty children on Saturday. They've done their homework. I don't know what I'm supposed to do with it.`],
 ['pd-asked',`caldis!: My sister sent back your covering note. She's corrected the spelling.`],
 ['cs-away',`caldis!: They've put up a stone, for the one in the middle. It hasn't got a name on it. It says EXCUSE ME.`],
 ['oy-who',`ledger!: Mr. Oyelaran writes that his elder sister has beaten him at cards again. He underlines "elder."`],
 ['tm-cut',`ledger!: The bridge at the Last Step has not been put back. I think about the noise it made.`],
 ['r9-lied',`ledger!: Pim has not written. I said that he would not. I should have liked to be wrong.`],
 ['pk-wall',`neve!: They've run out of wall, on the ship. They've started on the ceiling.`],
 ['bdg-near',`caldis!: I dreamed that you'd all let go of the wheel. It was very nearly a good dream. There was a buffet.`],
 ['din-delay',`tomas!: Pereira's sent a chart. He's drawn it himself. It's got a *beach* on it.`],
 ['har-tip',`caldis!: Theodora Harcourt's bought the card table. She's told everybody that you taught her to cheat.`],
 ['cal-letters',`caldis!: I've had no letters this month. Not one. I keep on looking in the box. I'd no idea that one could miss it.`],
 ['tun-moth',`cass!: Mina's written, sir. She's found another one. It's bigger. She's put it on the payroll.`],
 ['wi-sand',`tomas!: I still can't look at a white box with a ribbon on it.`],
 ['fo2-crew',`neve!: The kid from bed eleven's coming for Christmas. They've sent a list. It says "a Christmas."`],
 ['jo-knows',`moru!: The wren has laid. It is five. The joke is still working.`],
 ['cl-osric',`tomas!: Osric's stick has flowered. There was a service.`],
 ['mo-full',`moru!: I had two breakfasts. I am only telling you.`],
 ['sg-juno',`juno!: I got a pen. It's green. It hasn't got a chip in it. I might put one in.`],
 ['bb-wait',`ledger!: I have written the next line. I am not going to tell you what it is. I wished you to know that there is one.`],
 ['li-jar',`cass!: There's a jar come for you, sir. From Skerry. It says that they've got too much of it. It's empty.`],
 ['be-guard',`cass!: That lad with the net's still on watch, sir. They've built him a hut.`],
 ['tn-potatoes',`cass!: The potatoes came up. About a third. They're forty-one years late, and they're lovely.`],
 ['mi-song',`cass!: They've got the other verse, sir. It was in the hen house all the time.`],
 ['rask-nils',`cass!: Rask's put a lamp in his window. Una wrote. She didn't say anything else about it.`],
 ['ha-mam',`cass!: Siv's mam cried, sir. Siv says to tell you that you were right, and that she's never going to say so again.`],
 ['co-order',`cass!: I've been thinking about what you asked me. The other way round. I think she could work with me. I think it'd be all right.`],
 ['ki2-stay',`cass!: That's four of them that've done their bootlaces up on Tern now, and never come undone. I've put them in the log as "unexplained."`],
 ['way-notes',`moru!: The baker on Thursday is writing back to him. It is the *same lamp*. They have moved nine feet closer.`],
 ['way-log',`neve!: ANYBODY CALLED SANDOVAL has written again. There's a dozen of us, now.`],
 ['way-home',`cass!: The sister sent a line about that lad, sir. There's flowers. She doesn't know who's leaving them.`],
 ['tk-tea',`tomas!: I've found out what was in that tin, by the way. You'll laugh. It was *polish*.`],
 ['bt-ha-right',`ledger!: There is a radio message, from Ombra. It is only crying. Somebody holds it up to the microphone every evening at six.`],
 ['bt-ak-home',`cass!: Birk's got a boy living with him, sir. He says that he'd too much house.`],
].filter(r=>r[1]);
export async function remember($,n=2){const seen=$.S.rem||=[];const l=REM.filter(([k,t])=>f($,k)&&!seen.includes(k)&&((t.match(/^(\w+)!:/)||[])[1]?aboard($,t.match(/^(\w+)!:/)[1]):true)&&!(t.startsWith('frankie')&&!f($,'a3-room')));if(!l.length)return;
  const pick=[],who=new Set();for(const r of l.sort((a,b)=>((a[0].length*7+$.S.level)%11)-((b[0].length*7+$.S.level)%11))){const w=r[1].split('!')[0];if(who.has(w))continue;who.add(w);pick.push(r);if(pick.length>=n)break}for(const[k]of pick)seen.push(k);await tell($,...pick.map(r=>r[1]))}
at(B,'br-mother',{first:$=>remember($,1)});at(B,'br-night',{first:$=>remember($,2)});at(B,'br-done',{first:$=>remember($,3)});
at(S3,'a3-land',{first:$=>remember($,2)});at(S3,'a3-eve',{first:$=>remember($,1)});at(S3,'a3-done',{first:$=>remember($,2)});

// And what he's lost, or hasn't
at(S3,'a3-eve',{last:$=>say($,f($,'tk-hand')?`Tomas drops his fork. He looks at it, and at his hand, and picks it up with the other one. Neve starts to talk, loudly, about cheese.`:f($,'br-knife')&&`Tomas is showing Maren Achterberg his scar. He's got as far as the kettle.`)});
at(C,'ci-last',{last:$=>say($,f($,'tk-hand')&&`tomas!: I felt that. The last two. When she started up. I *felt* that.
   He holds his left hand up, in the noise, and looks at it, and closes it, and opens it.`)});

// ---------- something to decide, where there used to be only something to watch ----------
at(T,'tn-call',{first:async $=>{if($.S.place!=='ship')return;const[x,y]=[$.S.x,$.S.y];await $.ui.fx?.('fade');await $.move('mile',1,8);
  await tell($,`You can't see your own hand. You've got a rope in it, so it must still be there.
   There were five of you on this rope. You've been counting the tugs. It was five a minute ago.
   It's a boy's voice, on the radio, and it's being calm.
   cass!: Don't let go, sir. Whatever you do. If you're holding it, then they've got something to be tied to.
   The rope goes slack.`);
  const a=await choose($,'It\'s thirty-one below. Something\'s breathing, off to the left.',{pull:['Pull.',`It comes in, hand over hand, easy as anything. There's a mitten on the end of it.`],
    hold:['Stand still, and hold on.',`You stand still. You hold on. You've no idea if it's the right thing to do. It's only what he said.`],
    go:['Follow it out.',`One step. Two. On the third, there isn't any ice.`]});$.set('ice-'+a.id);
  await tell($,`That's Thursday. This is Monday.`);await $.ui.fx?.('fade');await $.move('ship',x,y)}});
at(T,'mi-c',{first:$=>say($,any($,'ice-pull','ice-hold','ice-go')&&`It's Thursday. You've got a rope in your hand.`)});
at(T,'hu-crew',{last:async $=>{await choose($,'Seven people, and an eighth plate.',{sit:['Sit down at the eighth place, while he says it.',`It's a tin plate, with a fork. You're the one that they were waiting for. You're four years late.
     Cass gets to the end. He looks at you, and he goes on for another line, that isn't in the book.`,{set:'hu-sat',lean:'h1',like:['cass',2]}],
    read:['Find out their names.',`They're on the mugs. You say them, and Cass says them after you, and Ledger says them after him.
     ledger!: Ruiz. Anand. Bell. Mbeki. Castellan. Hughes. And the cat was called Pudding.`,{set:'hu-names',lean:'p1',like:['ledger',2]}],
    plate:['Take the eighth plate with you.',`You wash it, that night, in Skerry. Solveig puts it on the shelf with the others. She doesn't ask. She puts it at the front.`,{set:'hu-plate',lean:'m1',like:['moru',1]}]})}});
at(S3,'a3-coup',{last:async $=>{await choose($,'It\'s quiet, in the Lane Hall. Slade\'s notebook has fallen open on the floor.',{read:['Read it.',`It's the sum. He's done it again, on the last page, this morning. He'd got a different answer.
     It's out by one. He's gone over it so many times that the pencil's gone through the paper. In the margin, he's written: *who is the one?*
     You think of a little girl with a scooter.`,{set:'sl-read',lean:'w1'}],
    wilf:['Go to Wilf.',`He's still got both hands on the wire. He can't undo them.
     You do it for him, one finger at a time. He says "thank you" for each of them.`,{set:'sl-wilf',lean:'m1',like:['tomas',2]}],
    shut:['Shut it, and give it to Maren.',`maren: He'd want it to be filed.
     maren: I shan't file it. I'll put it with the cups.`,{set:'sl-shut',lean:'d1',like:['ledger',1]}]})}});
at(C,'ci-down',{first:async $=>{await tell($,`Day four, in the lane. There's nothing in the windows, and there's nothing to steer.`);
  await choose($,'It\'s the middle of the night. There\'s one other person awake.',{juno:['It\'s Juno. She\'s sharpening something that\'s already sharp.',`juno!: What if they shoot at us?
     You say that you'll say you're from the post office.
     juno!: …You know, that's not the worst plan that you've had.`,{like:['juno',2],set:'lane-juno'}],
    ledger:['It\'s Ledger. He\'s always awake.',`ledger!: I have been reading the two pages again. I had assumed that they were written by somebody important. I do not think so now. Somebody important would have asked for something.`,{like:['ledger',2],set:'lane-ledger'}],
    moru:['It\'s Moru. She\'s making soup for people she hasn\'t met.',`moru!: I am not knowing how many. So I am making it for one, and then I am making it again.
     There's a line of jars all along the galley. There are sixty-one of them. She's labeled every one: ONE.`,{if:aboard($,'moru'),like:['moru',2],set:'lane-moru'}],
    frankie:['It\'s Frankie, in the pilot\'s chair, with both feet up.',`frankie: I used to do this. When you were asleep. I'd sit here and steer us into things.
     frankie: I never told you I missed it.`,{set:'lane-fr'}]})}});

// ---------- Magnus's tin: somewhere for the money to go ----------
// Every ship that’s going to Earth wants something it hasn’t got. What you put in is mentioned on the ice, at the wire, and on the sand.
const TIN=[['filters',400,'New filters for the *Curlew*',`magnus: That's the *Curlew*. That's two hundred and eleven people who won't have to take turns.
   He writes it down. Then he goes back, and draws a small ship next to it.`],
 ['beds',900,'Mattresses for the *Good Intent*. All six hundred',`magnus: Six hundred. *New* ones. They'll have never been slept on. They'll have to be told what they're for.
   He's had to take his glasses off.`],
 ['coupling',1800,'A drive coupling, for a ship with no name',`magnus: She's been on blocks for thirteen years. They took the coupling out to pay for the paint. There's a crew. They come and sit in her, on Sundays.
   magnus: I'm going to go and tell them. I'm going to go now. Can you watch the tin?
   You watch the tin. It's ten minutes. You can hear the cheering from here.`],
 ['doctor',3000,'A doctor, a proper one, for the hospital ship. For a year',`magnus: I'd put that one at the bottom. I didn't think that anybody'd get to the bottom.
   He counts it twice. He isn't checking. He's only enjoying it.`]];
S3.talk('long','magnus',8,11,1.6,'Magnus, with a tin','a3-mile',async $=>{const left=TIN.filter(q=>!f($,'tin-'+q[0]));
  if(!f($,'tin-met')){$.set('tin-met');await tell($,`He's got a trestle table, and a cash box, and a list. He's wearing the scarf that says THINGS COST WHAT THEY COST.
   magnus: There are ships in that dock that'd go to Earth tomorrow, if they'd got one more thing each. I've been round, and I've asked them all what the thing is.
   magnus: I've had four hundred and six marks, and a button. It's a good button.`)}
  if(!left.length)return tell($,`There's a line through everything on the list.
   magnus: I don't know what to do with my hands.`);
  const l=left.map(([k,n,t])=>({id:k,text:`${t} (${n} marks)`,ok:($.S.money||0)>=n}));
  const c=await $.ask(`You have ${$.S.money||0} marks. What'll you pay for?`.replace(/'/g,'’'),[...l.filter(o=>o.ok).map(({id,text})=>({id,text})),{id:'no',text:'Not today.'}]);
  const id=c?.id??c;const q=TIN.find(t=>t[0]===id);if(!q)return tell($,l.some(o=>o.ok)?`magnus: No. No, of course. It's a lot.`:`magnus: It's all right. Come and look at the button.`);
  $.pay(-q[1]);$.set('tin-'+q[0]);$.like?.('cass',1);await tell($,q[3])});
const tins=$=>TIN.filter(q=>f($,'tin-'+q[0])).length;
at(C,'ci-dunes',{first:$=>tins($)?tell($,tins($)===4?`There are four ships over the lake that weren't coming. One of them's got a name now. It's painted on the side, a bit crooked. It says THE BUTTON.`:f($,'tin-coupling')?`There's a ship over the lake that spent thirteen years on blocks. Somebody's painted a name on her. It says THE BUTTON.`:`There's a ship going over, low down, with all her lights on. She'd wanted one more thing. You'd paid for it.`):null});
