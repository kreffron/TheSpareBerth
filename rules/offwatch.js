// 1.72. Cass had a remark to make on every world but his own, and nothing to do there. Caldis was the same on Tern. So: a scene each, and it's about them.
import {tell,choose,aboard} from './kit.js';import {L} from './extra1.js';import {O2} from './extra2.js';import {B} from './rest.js';import {T} from './tern.js';
const f=($,...x)=>$.has(...x);

// ---------- The Perpetua: the evening log ----------
L.side('evening','Good Night, Anybody',$=>f($,'pp-drive')&&!f($,'pp-told')&&aboard($,'cass'),[{f:'ce-1',at:['crew',15,6,'A gray box on the wall, and Cass'],who:[['cass',16,6,-1.57],['sione',14,6,1.57]],
 text:$=>f($,'ce-all')?'Cass read the crew’s evening log to the whole ship. Some of the guests had never heard the names before.':f($,'ce-low')?'Cass read the crew decks their evening log. They said good night to it.':'Cass read the crew decks’ evening log to a wall. Sione listened.',
 run:async $=>{
  await tell($,`There's a gray box on the wall of the crew corridor, with a slot to talk into. Cass has been looking at it for some time.
   cass!: It goes to every bunk below the line, sir. They only use it for telling people off.
   sione: Deck Three, shirts. Deck Four, noise. That's all it's ever said.
   cass!: It's nearly six.
   sione: What's six?
   cass!: It's when I do the log. I did it here in the cabin, last night. It felt as though I was reading it to the oranges.
   He has it written out, on the back of a menu. He's been at it ever since you came aboard.`);
  await choose($,'Sione\'s got one finger on the switch. He hasn\'t pressed it.',{
   low:['"Read it to them. Only down here."',`cass!: Evening log, crew decks. Wind, none. Moths in the laundry, still.
    cass!: The governor slipped four times today, and it was caught four times. That was Engineer Reed. I thought somebody ought to say so.
    cass!: Seen in the corridor, two stokers, carrying a third one home. All's well below. Good night, anybody.
    There isn't a sound. Then, a long way along, somebody says, "Good night." And then it's both sides, one door after another, all the way down.`,{set:'ce-low',like:['cass',3],lean:'m1'}],
   all:['"Turn it all the way round. Upstairs as well."',`Sione looks at you. Then he turns the switch the other way, as far as it goes.
    cass!: Evening log, the liner *Perpetua*. Six hundred people have been at work underneath you today. I've got some of their names.
    It takes him a quarter of an hour. Up in the casino, a man puts down his cards, and asks who Hetty is.
    It's Hetty who tells him. She's been bringing him his breakfast for a year.`,{set:'ce-all',like:['cass',2],lean:'p1'}],
   wall:['"Not yet. They\'d have it off the wall by the morning."',`cass!: Yes, sir. I expect they would.
    He reads it anyway, very low, with his forehead nearly against the paint. Sione goes and stands at the corner with his back to you, so that nobody can come round it.
    sione: …Go on. What did she do about the moths?`,{set:'ce-wall',like:['cass',1]}]})}}]);

// ---------- Ombra: the telephone ----------
O2.side('phone','Hello, Rain Office',$=>f($,'py-done')&&!f($,'om-choice')&&aboard($,'cass'),[{f:'ph-1',at:['rain',18,5,'A telephone, ringing'],who:[['cass',19,5,-1.57],['hale',17,5,1.57]],
 text:$=>f($,'ph-hale')?'The Rain Office had a telephone that nobody ever answered. Mr. Hale answers it now.':f($,'ph-truth')?'The Rain Office had a telephone that nobody ever answered. Cass answered it. She said to take a coat.':'The Rain Office had a telephone that nobody ever answered. Cass answered it, and said what you told him to.',
 run:async $=>{
  await tell($,`There's a telephone on the wall, under a card that says COMPLAINTS. It's ringing. It's been ringing for so long that it's shaken its own dust off.
   cass!: Isn't anybody going to get that, sir?
   hale: It does it all day. We don't… We write down that it rang.
   cass!: But there's somebody on the other end.
   hale: Well, yes. That's what it's for.
   Cass has already got it. He's standing up straight to do it.
   cass!: Rain Office. Idowu speaking.
   It's a small voice, and a cross one. It wants to know who that is. It says that nobody's ever been in before.
   cass!: No, ma'am. I'm sorry about that. I'm in now.`);
  await choose($,'He puts his hand over it. "She\'s been ringing since she was four, sir. She\'d like to know when it\'s going to rain."',{
   truth:['"Tell her we don\'t know. Tell her we\'re going down to look."',`cass!: The Captain doesn't know, ma'am. The Captain's going down to see about it. …Yes, in person. Yes. I'll pass that on.
    He hangs it up with both hands.
    cass!: She says to take a coat, sir. In case it works.`,{set:'ph-truth',like:['cass',3],lean:'h1'}],
   hale:['Hold it out to Mr. Hale.',`hale: I can't. What do I, what would I say?
    cass!: You say "Rain Office," sir, and then you listen. It's mostly that.
    He takes it as if it's hot.
    hale: …Rain Office. No. No, it's a person. Yes, I know. I *know*. I'm so sorry.
    He's on it for half an hour. As soon as he's put it down, it rings, and he's got it before anybody else has moved.`,{set:'ph-hale',like:['cass',2],lean:'p1'}],
   soon:['"Tell her soon."',`cass!: The Captain says soon, ma'am.
    He listens. He goes a bit pink.
    cass!: She says that's what it says on the poster.`,{set:'ph-soon',like:['cass',-1]}]});
  await tell($,`cass!: We had one of these at the Post, sir. It never rang. I used to pick it up, now and then, to be sure that it was working.`)}}]);

// ---------- Brendan's Rest: off watch ----------
B.side('offwatch','Off Watch',$=>f($,'br-full')&&!f($,'br-cause')&&aboard($,'cass'),[{f:'cf-1',at:['wards',8,7,'A very well made bed, and Cass'],who:[['cass',9,7,-1.57],['fintan',8,8,3.14],['oonagh',7,7,1.57]],
 text:$=>f($,'cf-stand')?'Cass hadn’t slept since the Post. You stood his watch for him, and read the log.':f($,'cf-sit')?'Cass hadn’t slept since the Post. You took your boots off, and so did he. Sister Oonagh minded the door.':'Cass hadn’t slept since the Post. You made it an order.',
 run:async $=>{
  await tell($,`Cass is sitting on the end of a bed. He has his coat on, and his boots on, and his hands on his knees.
   oonagh: He's mended the roof. He's washed two hundred bowls. I asked him was he hungry, and he told me who else was.
   cass!: I'm quite all right, ma'am.
   oonagh: He fell asleep in the soup.
   cass!: Only the once.
   fintan: I g-gave him a bed. He's made it.
   It's a beautiful piece of work. He's done the ones on either side as well, and there are people in those.
   cass!: I've never slept anywhere with somebody else on watch, sir. I don't know how it's done. I keep on listening, to hear if they're listening.`);
  await choose($,'He\'s a bad color. It isn\'t the Gray. Fintan\'s looked.',{
   stand:['"Then I\'ll stand it. Show me what you look at."',`He shows you. There's the window, and the door, and the lamp, and a man in the end bed who calls out at about two.
    cass!: And the log's at six, sir.
    you: I know when the log is.
    He lies down on top of the covers, with his boots on. He starts telling you one more thing about the lamp, and he doesn't get to the end of it.
    At six, you do the log. *Brendan's Rest. Wind, west. One patrolman, off watch.* You read it quietly. The whole row says good night to you.`,{set:'cf-stand',like:['cass',4],lean:'p1'}],
   sit:['Sit down on the next bed, and take your own boots off.',`It's some time before he says anything.
    cass!: Are you off watch as well, sir?
    you: It looks like it.
    cass!: Then who's…
    oonagh: I am.
    She's brought a chair, and a sack of potatoes. She puts the chair in the doorway, and there isn't a great deal of doorway left.
    oonagh: Thirty years, I've been doing nights. There's nobody got past me yet. Lie *down*.`,{set:'cf-sit',like:['cass',3],lean:'m1'}],
   order:['"Patrolman. Six hours. That\'s an order."',`cass!: Yes, sir.
    He's asleep before you've got as far as the door.
    fintan: It's the only k-kind of rest he's ever been given. I'd go on giving it to him, for a bit. And then I'd s-stop.`,{set:'cf-order',like:['cass',1],lean:'d1'}]})}}]);

// ---------- Tern: the goat ----------
T.side('goat','Not the Goat',$=>f($,'tn-meet1')&&!f($,'tn-out')&&aboard($,'caldis'),[{f:'cg-1',at:['thing',13,6,'Caldis, and two women, and a goat'],who:[['caldis',14,6,-1.57],['gudrun',12,6,1.57],['lotte',12,7,1.57],['una',13,5,0]],
 text:$=>f($,'cg-hatch')?'Caldis was asked to say whose goat it was. He had the wall taken out.':f($,'cg-self')?'Caldis was asked to say whose goat it was. He found for the goat.':'Caldis was asked to say whose goat it was. He said that he didn’t know. It had been on the list for four years.',
 run:async $=>{
  await tell($,`There's a goat tied to the leg of the Speaker's table. It's eaten one corner of the minutes.
   una: No. I said, not the goat.
   gudrun: He's a prince. He must be able to do goats.
   lotte: He'd be fair. He doesn't know either of us.
   caldis!: Madam, I was brought up to do precisely this. My grandfather heard petitions every morning. I sat next to him, on a smaller chair.
   gudrun: What did he do about goats?
   caldis!: He fined both parties, and he kept the goat.
   Nobody laughs. He looks at them not laughing. Then he sits down on the floor, so that he's about as high as the goat is.
   caldis!: Tell me about her.
   gudrun: I had her from a kid. I fed her out of a glove.
   lotte: She walked in at my door, the second winter. She's had the end of my bed ever since. I never shut it on her.
   caldis!: I gave a judgment once. I was twenty. It was about a well, and I was extremely clever. There were two villages, before that.`);
  await choose($,'He\'s looking at you. He\'s taking some trouble not to seem to be.',{
   dunno:['"You\'re allowed not to know."',`caldis!: I don't know.
    He tries it again, to see if it'll hold his weight.
    caldis!: I haven't the faintest idea whose goat that is. I was always told that somebody had to say.
    gudrun: …Well, I don't know either. Not if I'm honest.
    lotte: You *don't*?
    gudrun: She's very fond of your bed.
    una: Four years, that's been on the list.`,{set:'cg-dunno',like:['caldis',4],lean:'h1'}],
   self:['"Ask the goat."',`He unties her. She looks at Gudrun, and she looks at Lotte. Then she walks right between them, and eats the rest of the minutes.
    caldis!: I find that she belongs to herself. You may each have the honor of feeding her. I'd suggest that neither of you ever admits to it.
    lotte: She'll get fat.
    gudrun: She'll get *fat*.
    They're both delighted.`,{set:'cg-self',like:['caldis',2],lean:'m1'}],
   hatch:['"You live next door. What\'s the wall made of?"',`gudrun: It's only a bulkhead. There's a hatch in it.
    lotte: It's been stuck since your mother.
    Caldis looks at the goat, and then at the pair of them. He's started to smile.
    caldis!: Then I rule on the hatch. The goat's only a witness.
    It takes four people and a crowbar. By suppertime it's one long room with two stoves, and there's a goat lying exactly in the middle of it.`,{set:'cg-hatch',like:['caldis',3],lean:'p1'}]});
  await tell($,`una: You can come again.
   caldis!: I don't think that anybody's ever said that to me, after a verdict.`)}}]);
