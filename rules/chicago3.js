// More of Chicago: a dog with somewhere to be, a pass that everybody’s got, a film with no ending, a lady on a train, and the big wheel.
import {tell,choose,chat,crew,aboard,known} from './kit.js';import {battle} from './tern2.js';import {C} from './chicago.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
C.cast({halsted:['A dog called Halsted',null],nowak:['Mr. Nowak, who used to drive the L','oldman4'],eddie:['Eddie Vrba, printing','walk7'],marisol:['Marisol, with a pass','walk6'],morrie:['Morrie Blum, projectionist','reel'],ida:['Ida, who was seven','lady4'],delac:['Mrs. Delacroix, by the window','gran4'],teo:['Teo, from across the hall','bootboy'],ana:['Ana Marchetti, up a ladder','walk4'],medic5:['An ambulance man, asleep standing up','medic4'],pigeon:['A man on a roof, with pigeons','gardn'],bikes:['A girl who mends bicycles','sunniva'],offd:['A Continuance guard, on her break','contg'],sign4:['A man repainting a sign','walk5'],swim:['Two old ladies, in bathing caps','noodle'],nun4:['A very young nun','nurseb'],soup5:['A boy, stirring','kid']});
// ---------- a dog with somewhere to be ----------
C.side('stray','A Dog Called Halsted',['ci-loop'],[
 {f:'dg4-1',id:'halsted',at:['loop',15,11,'A dog, with a ball'],text:'There\'s a dog in the Loop. He\'s got a sandwich in his mouth, and he isn\'t eating it.',run:async $=>{await tell($,`He's sitting in the middle of the street, and people are going round him. He's orange, with white socks. He's got a collar made out of a bit of seat belt, and a tag that says HALSTED ST.
   He puts something down on your boot. It's a ball. It used to be for tennis. Then he picks up a sandwich, that he'd left by the curb. He looks at you, and he looks down the street.
   neve: He's asking.
   juno: He's a dog.
   neve: He's a dog who's *asking*.
   He walks ten yards. He stops, and looks round. He's got a very patient sort of face.`);
   await choose($,'He\'s got the sandwich by one corner, so as not to get any on him.',{go:['Follow the dog.',`He seems relieved. He'd clearly been expecting to have to explain it.`,{lean:'p1',like:['neve',3]}],
    throw:['Throw the ball first.',`It goes about a block. He watches it go. Then he looks at you, quite kindly.
     He goes and gets it. He's being polite. He puts it down, and he picks up the sandwich again, and he starts from the beginning.`,{like:['tomas',2]}]});$.ui.pet?.(15,11)}},
 {f:'dg4-2',id:'halsted',at:['union',27,11,'The dog, sitting very nicely'],who:[['teach',29,13,-1.5]],text:'He goes round the station every day. He takes one sandwich from somebody different, and he carries it all the way to the Pier.',run:async $=>{await tell($,`He's sitting in front of a lady on a cot, with his head on one side. She's got a sandwich. She sighs. She tears it in half.
   teach: Oh, that's Halsted. He does the rounds. It's a different person every day, and he never comes to the same one twice in a week. We thought that he'd got puppies.
   teach: But he's a boy. We checked. We did it as a project.
   He's got two halves now. He's having trouble. He looks round at all of you, and he puts one of them down on Moru's boot.
   moru: Thank you. I will carry it.
   teach: He goes down to the Pier with them. Every day. We're not allowed that far.`)}},
 {f:'dg4-3',id:'nowak',at:['pier',6,17,'A boat, upside down, with a cough underneath it'],who:[['nowak',6,18,3]],text:'Mr. Nowak drove the L for forty years. He\'d been under a boat for nine days, with a bad chest. He\'d kept every sandwich.',run:async $=>{await tell($,`Somebody's put a tarpaulin over one end of the boat. The dog goes in underneath it, backwards, pulling.
   There's a man in there. He's about eighty. He's got a railroad cap on, and he's a very bad color. He's got a row of sandwiches, along the keel, all wrapped up in newspaper. There are eleven of them.
   nowak: Is that the inspector?
   nowak: I've been saving them for him. He goes off somewhere, and he comes back without having had a *thing* to eat. He's skin and bone.
   The dog lies down along the side of him. He puts his chin on the old man's chest, where it's rattling.
   nowak: Forty years, on the Halsted Street line. He got on at Roosevelt. He never got off.`);
   const a=await choose($,'He\'s burning hot. He weighs about as much as a coat.',{carry:['Pick him up.','',{skill:'athletics',dc:18,win:`He's asleep before you're off the pier. You go through the Loop with an old man in your arms, and a dog in front of you, clearing the way. People get off the sidewalk. Somebody takes their hat off, and then sees him snore, and puts it back on.`,lose:`You get as far as the airlock. Then there's a cabdriver on one corner of the tarpaulin, and a lady with a mitten on the other. Nobody asked them. There are six of you, by State Street.`,won:'dg4-fast'}],
    air:['Give him your tank first.',`He takes a breath, and his eyes come open.
     nowak: Oh, that's cold. That's *lovely*. Give him some.
     tomas: He'll get his. You first, sir. Both hands.
     The dog sneezes. Then he sticks his whole nose in it.`,{lean:'m1',set:'dg4-air',like:['tomas',3]}]});$.pay(20)}},
 {f:'dg4-4',id:'nowak',at:['nave',20,7,'A cot with a dog on it'],who:[['nowak',21,7,-1.5],['nurseb',19,6,.4]],text:'He\'s mending. The dog\'s got a job now. He does the rounds at Holy Name, and he only takes a sandwich if you\'re not going to finish it.',run:async $=>{await tell($,`nurseb: It's his lungs. It was nearly his everything. Another night, and… Well, it wasn't another night.
   nurseb: And there are no dogs in here. It's a rule. I made it.
   They both look at her. It's hard to say which of them's better at it.
   nowak: He can't be on his own, Sister. He worries.`);
   await choose($,'She\'s got her arms folded. She\'s got dog hair on both of them.',{rule:['"Is he a dog? I thought he was staff."',`nurseb: …What does he do?
     He gets down off the cot. He goes to the next one along. There's a boy in it who hasn't said a word since he came in. The dog puts a very old tennis ball down on the blanket.
     The boy looks at it.
     nurseb: *Fine.* He'll have to wash his feet.`,{lean:'w1',set:'dg4-staff',like:['neve',3]}],
    lupe:['"Lupe\'s got a truck. She\'d let him ride along until you\'re well."',`nowak: Would he like that? Would you like that, bud?
     The dog thinks it over. He gets up on the cot, and he turns round three times, and he puts his chin back where it was.
     nurseb: After, then. He can go *after*.
     nowak: He always did like to ride up front.`,{lean:'h1',set:'dg4-truck',like:['cass',2]}],
    card:['Look at the Cardinal.',`card: Oh, dear. Is there a rule? I'm so sorry, I've been giving him my toast.
     nurseb: *Eminence*.
     card: He came to the seven o'clock. He sat at the front. He was better behaved than the choir.`,{set:'dg4-staff',like:['moru',3]}]});$.pay(60);$.find()}}]);
// ---------- berth 4,117 ----------
C.side('pass','Berth 4,117',['ci-tower'],[
 {f:'ps-1',id:'eddie',at:['loop',4,8,'A man whose coat\'s got a great many pockets'],who:[['eddie',4,7,0],['marisol',6,8,-1.4]],text:'There are passes for Honor Whitcombe\'s ships, for sale on the street. They\'ve all got the same number.',run:async $=>{await tell($,`eddie: Passes. Passes. Get your berth. Genuine, engraved. No? You look like people of discernment.
   They're beautiful. They're thick and cream-colored, with a ship on them, and a gold edge. THE BEARER IS EXPECTED. BERTH 4,117.
   marisol: It's real, isn't it? It's got the ship. I gave him my mother's ring.
   juno: Let me see that. …Let me see *hers*.
   There are four people in the line behind her, and they've all got one. They're holding them flat, so that they won't bend. Every one of them says 4,117.`);
   await choose($,'Eddie\'s stopped smiling. He\'s seen you count.',{loud:['"They\'re all the same number."',`You didn't say it very loudly. It didn't need it.
     It goes down the line. You watch it go. Nobody shouts. They all just look at the card in their hand, and then they look at the one next to it.
     marisol: But I told my kids.
     Eddie's gone. He's left the ring, on top of the mailbox.`,{lean:'h2',set:'ps-told',like:['ledger',2]}],
    quiet:['"Walk with me, Eddie."',`eddie: Sure. Sure! I love a walk.
     You go round the corner. He gets the ring out before you've asked. He's got it wrapped up in a handkerchief, with a name on it.
     eddie: I give them all back. I got a list. I just let them think that they paid. Nobody believes in a thing that's free.`,{lean:'w2',set:'ps-quiet',like:['neve',2]}]});
   await tell($,f($,'ps-told')?`marisol: He's got a shop. It's under the station, where the old ticket windows were. You can smell the ink.`:`eddie: Come and see the shop. It's under the station. I'd sooner that you heard it down there.`)}},
 {f:'ps-2',id:'eddie',at:['union',8,18,'A printing press, still warm'],who:[['eddie',8,17,0]],text:'Eddie\'s an engraver. He was picked. The only real pass in that shop is his own.',run:async $=>{await tell($,`It's hand-cranked, and as big as a stove. There are cards drying on a line, all the way down the wall, like very small washing.
   eddie: I'm an engraver. I did the dollar bill. I did the lady's hair. So then I get a letter. "The bearer is expected." They'll need money, see, where they're going. They'll need somebody to draw it.
   He takes one down that isn't on the line. It's in a frame, on its own. It's dirtier than the rest.
   eddie: That's the real one. That's mine. It's a terrible bit of printing. I could've wept.
   eddie: And I'm walking home with it, and there's this old guy on my step, and he can't sleep. He says, "I wouldn't mind so much if I knew that somebody was going to come for me." So I ran him one up. It took me an hour. He slept like a baby.
   eddie: And he told his friend.`);
   await choose($,'There are six hundred and twelve on the line. He\'s counted them.',{true:['"What happens when they all turn up at the dock?"',`eddie: I don't sleep. That's what happens. He sleeps, and I don't.
     He's sat down on a box of paper.
     eddie: I figured I'd be there. I figured I'd stand at the end of the dock with my hat off, and they could each hit me once.`,{lean:'h1',like:['cass',2]}],
    kind:['"It\'s a kind thing to have done. It\'s a terrible thing as well."',`eddie: Yeah. My wife said that. She said it was both my sides coming out at once.
     moru: You gave him a night's sleep. That is not nothing. But it is morning soon.`,{lean:'m1',like:['moru',3]}],
    frank:['"I sold one of those once, more or less. I told somebody that there was a berth."',`He looks at you for a while.
     eddie: What did she do? When she found out?
     "She walked," you say. "She came aboard, in the end. She still hasn't unpacked."
     eddie: …Huh. But she came.`,{if:f($,'fr-aboard'),lean:'h2',like:['juno',4]}]})}},
 {f:'ps-3',id:'board4',at:['union',16,1,'A big, empty board that says DEPARTURES'],who:[['eddie',14,2,1.2],['marisol',18,2,-1.2],['mayor',16,3,3]],text:$=>f($,'ps-all')?'There are six hundred and thirteen passes on the big board. They all say the same number. It\'s as if they\'d all been given the same address.':'They gave them back, one at a time. He\'s printing something else now. It\'s got a different name on every one.',run:async $=>{await tell($,`Word's got round. There are six hundred people under the board, and they've all got a card. Some of them are angry. Most of them are only holding on to it.
   eddie: My name's Eddie Vrba. I made them up. I'm sorry. I didn't have the heart, and then I'd done it six hundred times.
   You'd thought that there'd be a noise.
   marisol: I knew.
   marisol: I knew when I saw the lady in front of me had one. I just wanted to have it in my pocket. I'd put my hand on it, on the train.
   mayor: I've got one. Don't look at me like that. I'm the *mayor*. I bought it off a kid.`);
   const a=await choose($,'Eddie\'s holding out the real one. He\'s holding it out to you.',{all:['Pin it up on the board. "Then everybody\'s in 4,117."',`It takes a second. Then Marisol gets up on a bench, and she pins hers next to it.
     It goes on for an hour. There's a boy who does it from his father's shoulders. When they've finished, you can't see the board. It's all cream and gold, from one end to the other. It's the same ship, six hundred and thirteen times.
     ledger: Strictly speaking, that is now a fleet.`,{lean:'p2',set:'ps-all',like:['ledger',4]}],
    names:['"Print another one. With their own names on."',`eddie: What'd it say?
     "What does the old one say?"
     He reads it. *The bearer is expected.*
     eddie: …I can do that. I could do that for the whole *city*. It wouldn't say where.
     marisol: It doesn't have to say where.
     He's already got his sleeves rolled up. You can hear him asking her how she spells it.`,{lean:'h2',set:'ps-names',like:['cass',3]}],
    give:['Give the real one to Marisol.',`She looks at it. It's got a smudge on it. It's nowhere near as nice as hers.
     marisol: There's one bed.
     marisol: I've got a mother, and two kids, and my mother's got a bird.
     She tears it, once, across the ship. She's shaking.
     marisol: Okay. Okay. Now I haven't got to think about it.`,{lean:'d1',set:'ps-torn',like:['juno',3]}]});$.pay(80);$.find()}}]);
// ---------- how it ends ----------
C.side('film','How It Ends',['ci-winnie'],[
 {f:'lr-1',id:'morrie',at:['union',26,18,'Morrie Blum, and a machine that ticks'],who:[['morrie',27,18,-1.4]],text:'It\'s the only film in Chicago. It\'s called "The Lady from Duluth". Nobody knows how it ends. The last reel\'s been gone for sixty years.',run:async $=>{await tell($,`There's a white screen, on legs, and a machine with two wheels on it. There are three hundred people sitting on the floor. They've all got their backs to you.
   A lady in a hat's on the edge of a dock. The fog's coming in. There's a man, with a suitcase. She says, "I've got something to tell you."
   *Tickatickatickaticka.* It goes white.
   Three hundred people say, "Awww."
   morrie: Every night! Every night, they know it's coming. They come anyway. Sixty years, it's been missing. My father ran it, and *he* never saw the end. He used to say to me, "Morrie, she shoots him." And my mother'd say, "Over my dead body."
   caldis: You don't mean to tell me that you've been stopping there *every night?*
   morrie: There are folks in here who don't speak because of it.`);
   await choose($,'They\'re all arguing. There\'s a man standing on a chair.',{find:['"Somebody must have seen it. Before it was lost."',`morrie: They'd be ninety. They'd have been *kids*.
     He thinks.
     morrie: There's Ida, at Holy Name. There's that kid Darnell on the Brown Line, his grandmother used to tell it to him. And there's a cop.`,{like:['ledger',2]}],
    guess:['"What do *you* think she says?"',`morrie: Me? I think she says, "I ate your lunch." I'm a widower. I'm not a romantic.
     morrie: Ask Ida, up at Holy Name. She saw it. She was seven. And Darnell's grandmother saw it. And there's a cop, he says he knows a guy.`,{like:['neve',2]}]})}},
 {f:'lr-2',goal:'Find three people who know how "The Lady from Duluth" ends.',need:3,text:'You\'ve got three endings. They\'re all completely different. Everybody\'s sure.',parts:[
  {f:'lr-ida',at:['nave',3,8,'Ida, who was seven'],who:[['ida',3,9,1.4]],run:async $=>{await tell($,`ida: I saw it at the Biograph. I had a blue coat. She *gets on the boat*, sweetie. She says, "I'm going," and she goes. He's left standing there with that stupid suitcase.
     ida: I cried so hard that my father had to carry me out. I'd dropped my gum. I've thought about it all my life. She just *went*.
     ida: I was married for fifty years, and I never once went anywhere.`)}},
  {f:'lr-dar',at:['el',28,2,'Darnell, between stops'],if:$=>f($,'ci-el'),who:[['motor',29,2,-1.4]],run:async $=>{await tell($,`motor: Oh, sure. My grandma told it every Thanksgiving. The *suitcase*. It's the money, right? He opens it up, and there's nothing in it. It's full of *newspaper*. He's broke! He was always broke!
     motor: And she laughs. She laughs so hard she's gotta sit down on the dock. And she says, "Honey, so am I."
     motor: And then there's a dance number.`)}},
  {f:'lr-cop',at:['loop',18,9,'A cop who knows a guy'],who:[['cop',18,10,3]],run:async $=>{await tell($,`cop: It's a murder. It's *obviously* a murder. It's foggy.
     cop: My uncle ran the candy counter. He saw it eleven times. She says, "I've got something to tell you," and there's a splash. And the last thing you see is the hat.
     juno: Whose hat?
     cop: That's what's so good about it!`)}},
  {f:'lr-win',at:['union',22,7,'Miss Okafor, who\'s heard you asking'],who:[['winnie',22,6,0]],run:async $=>{await tell($,`winnie: Oh, that old thing. Gladys and I snuck in. We hadn't got a nickel.
     winnie: She says, "I've been writing to you. I've been writing to you for years, and I never put a stamp on it."
     She's gone back to typing. She does a line, and she stops.
     winnie: It might not have been that. Gladys was holding my hand. I may have been listening to something else.`)}}]},
 {f:'lr-3',id:'morrie',at:['union',26,18,'A white screen, and three hundred people'],who:[['morrie',27,18,-1.4],['ida',24,17,1],['cop',22,19,1]],text:$=>f($,'lr-boat')?'She gets on the boat. They stood up when she did it.':f($,'lr-broke')?'It turned out that they were both broke. There was a dance number.':f($,'lr-stamp')?'She never put a stamp on it. Forty people went off and wrote letters.':'There was a splash. It was the best murder that anybody\'d ever seen.',run:async $=>{await tell($,`*Tickatickaticka.* The fog comes in. The lady says, "I've got something to tell you." It goes white.
   Nobody says "Awww." They've all turned round. They're looking at you.
   morrie: I left the lamp on. In case you wanted the light.
   caldis: Give me the suitcase.
   He's got his collar up. You don't know where he's got the hat from. He goes and stands in front of the screen, just where the man was, and his shadow goes up the wall behind him, twenty feet high.
   caldis: Well, somebody has to be the lady.`);
   const l=await choose($,'There\'s a hat. It\'s Ida\'s. She\'s holding it out.',{juno:['Juno.',`juno: No. No! I don't… Give me that.
     She puts it on. She walks to the edge of the dock. There isn't a dock. You'd swear that you could hear the water.
     juno: *I've got something to tell you.*
     Three hundred people have stopped breathing.`,{if:aboard($,'juno'),like:['juno',3]}],neve:['Neve.',`She doesn't put it on. She just *becomes* somebody who's got it on. It's the way that she's standing.
     neve: *I've got something to tell you.*
     It's exactly the voice. It's so exactly the voice that Morrie looks at the projector.`,{if:aboard($,'neve'),like:['neve',3]}],moru:['Moru.',`It sits on the very top of her head, like a bird. Nobody laughs. She's looking at the fog as if it were hers.
     moru: *I have got something to be telling you.*
     Somebody at the back says, "Oh, she's *good*."`,{if:aboard($,'moru'),like:['moru',3]}],you:['You put it on yourself.',`It's too small. You've got to hold it on. There's a white light in your eyes, and beyond it there's nothing at all, only breathing.
     You've got something to tell him.`,{like:['caldis',3]}]});
   await choose($,'It\'s very quiet. What does she say?',{boat:['"I\'m going."',`And she goes. She doesn't look back. She walks straight off the edge of the light, and you can hear her shoes, all the way down the hall.
     He stands there, with that stupid suitcase. He puts it down.
     Nobody makes a sound. Then there's somebody standing up. It's Ida. She's holding on to the chair in front.
     ida: *That's* it. That's it. Oh, good for her.`,{set:'lr-boat',lean:'d1',like:['juno',2]}],
    broke:['"What\'s in the case?"',`He opens it. It's full of newspaper.
     caldis: I'm afraid, madam, that I haven't got a bean.
     And the lady laughs. She can't stop. She's got to sit down on the dock. "Oh, honey," she says. "Neither have I."
     There's a dance number. Nobody'd planned one. It's got three hundred people in it by the end, and a cop.`,{set:'lr-broke',lean:'h1',like:['caldis',4]}],
    stamp:['"I\'ve been writing to you. I never put a stamp on it."',`He doesn't say anything. He undoes the suitcase. It's full of letters. They haven't got any stamps on them either.
     There's a very long, soft noise. It's three hundred people looking at whoever's next to them.
     Miss Okafor's in the doorway. She's got her coat on. You don't know how long she's been there.
     winnie: Well. I'd call that close enough.`,{set:'lr-stamp',lean:'p1',like:['moru',3]}],
    splash:['Push him in.',`caldis: I beg your —
     There's a splash. It's Tomas, with a bucket. He's never been prouder.
     The hat comes down. It turns over and over, in the light, and it lands. It goes white.
     cop: I TOLD you! I TOLD YOU!`,{set:'lr-splash',lean:'w1',like:['neve',3]}]});
   await tell($,`It takes Morrie a while to get the lamp turned off. He's got something in his eye.
   morrie: Same time tomorrow? I'll have to… I don't know what I'll do. I've never had to put up the *house lights*.`);$.pay(70);$.find()}}]);
// ---------- since Christmas ----------
C.side('xmas','Since Christmas',['ci-el'],[
 {f:'xm-1',id:'delac',at:['el',10,4,'A small old lady, by the window'],who:[['delac',9,4,1.4]],text:'Mrs. Delacroix has been going round on the Brown Line since Christmas. She\'s got her key in her glove.',run:async $=>{await tell($,`She's got her best coat on, and a hat, and a string bag with an orange in it. She's got a good seat. Nobody's ever tried to sit in it.
   delac: Is it still going round, dear?
   delac: I only came out for a dollar. The meter'd gone, you see. It was Christmas Eve. I said to Ray, "I'll be ten minutes." And it was a different man on the corner, and he hadn't any change.
   delac: I was forty minutes.
   The train goes round a bend. There's a building, with a lot of dark windows. She turns her head as it goes by. She must do it every time.
   delac: That's us. Third floor. I've got the key. I just haven't liked to.`);
   await choose($,'The orange has gone quite hard. You don\'t think that she\'s noticed.',{sit:['Sit down next to her.',`You go round once. You go round again. She tells you about him. He couldn't whistle. He *thought* that he could.
     On the third time, when the dark windows are coming up, she takes hold of your sleeve.
     delac: Would you come? You wouldn't have to do anything.`,{lean:'p2',set:'xm-sat',like:['moru',3]}],
    offer:['"Would you like somebody to go up with you?"',`delac: Oh, you're busy. You've got the whole world to do.
     tomas: It'll keep. I went up some stairs like that once. I went on my own. I wouldn't recommend it.
     She thinks about it until the next station. She puts the orange in her pocket.`,{lean:'m1',like:['tomas',4]}]})}},
 {f:'xm-2',id:'teo',at:['river',21,1,'A street door, with a Continuance padlock on it'],who:[['delac',20,2,2.8],['teo',23,2,-1.5]],text:'They\'d padlocked the building. It\'s open now.',run:async $=>{await tell($,`There's a new steel hasp on the door. NON-PAYMENT, it says. There's a boy of about ten sitting on the step, with a watering can.
   teo: Mrs. D! You were *ages!*
   delac: Teo, what are you doing out here?
   teo: They locked it. On Friday. We're all out. I've got to get in, I've got to do your *tree*.`);
   const a=await choose($,'It\'s quite a good padlock.',{pick:['Open it.','',{skill:'sleight',dc:18,lock:3,win:`It drops into your hand. You put it in your pocket. It's a nice bit of metal, and it'll do somebody for a doorstop.`,lose:`It isn't going to. Juno's been watching you with her arms folded.
     juno: You done? Mind your feet.
     It takes her one go. It takes the door as well.`}],
    pay:['"What do they owe? All of them."',`It's on a sticker. It's two hundred and six dollars, for the building.
     You go down to the corner. You put it in the meter, a dollar at a time. It takes twenty minutes. Every window on the street has got somebody in it, by the end, and they're counting out loud.
     The lock goes *clunk*, by itself.`,{if:($.S.money||0)>=60,lean:'h1',set:'xm-paid',like:['cass',3]}]});if(f($,'xm-paid')&&!f($,'xm-took')){$.set('xm-took');$.pay(-60)}}},
 {f:'xm-3',id:'delac',at:['river',21,1,'Up three flights'],who:[['delac',20,2,2.8],['teo',23,2,-1.5]],text:$=>f($,'xm-stay')?'She\'s staying. Teo does the tree on Mondays, and she does it on the other days.':'She\'s got the window seat on the Brown Line on Sundays. The rest of the week, she\'s at home.',run:async $=>{await tell($,`It's two rooms. It smells of pine.
   There's a tree. It's in a bucket, by the window, and it's *green*. It's got little new bits, at the ends. It's still got everything on it. The lamp's been put where it'll get the light.
   teo: You said, "Would you water it, till I'm back." You didn't say *when*.
   There's a chair, and there's a coat on the back of it. It's a man's. She goes over, and she stands there. She puts her hand flat on the shoulder.
   delac: They took him to Holy Name. The Cardinal wrote me a card. I had it in my bag, all the time. I knew what it was.
   She sits down in the chair.
   delac: Forty minutes.`);
   await choose($,'Nobody knows where to stand. There\'s a tap dripping.',{said:['"It wasn\'t the forty minutes. It was the dollar."',`juno: It's always the dollar. My dad… It's *always* the dollar. Don't you ever let them put it on you.
     She holds out her hand, without looking round. Juno looks at it for a second. Then she goes and takes it.`,{lean:'h1',set:'xm-stay',like:['juno',5]}],
    tree:['Help Teo take the star down. It\'s gone crooked.',`He gets on your shoulders. He's heavier than he looks.
     teo: Left a bit. That's it. Now it's *looking* at you.
     delac: Ray put it on crooked. Every year. He said that it was at a jaunty angle.
     There's a bit of a silence. You put it back the way that it was.`,{lean:'p1',set:'xm-stay',like:['neve',3]}],
    whistle:['Whistle.',`It's something that you heard on the train. You aren't very good at it.
     There's an awful moment, when you think that you've got it wrong.
     delac: …He couldn't do that bit either.
     She's laughing. It's all mixed up with the other thing. She's got the orange out of her pocket, and she's trying to peel it for everybody.`,{lean:'m1',set:'xm-ride',like:['caldis',4]}]});$.pay(40);$.find()}}]);
// ---------- the big wheel ----------
C.side('wheel','Left a Light On',['ci-union'],[
 {f:'bw-1',id:'ana',at:['pier',22,3,'Somebody\'s feet, on a ladder'],who:[['ana',23,4,-2.6]],text:'Lupe does the harbor light. Her sister\'s been mending the big wheel, on her own, for six years. She\'d rather that Lupe didn\'t know.',run:async $=>{await tell($,`There's a wheel at the end of the pier. It's fifteen stories high. It hasn't got a light on it. There's a pair of boots, about ten feet up, and somebody's swearing in Italian.
   ana: Who's that? You didn't see me. I'm Ana. I'm the one who told her that she was *nuts*.
   ana: Every night, she's down here with that lamp. On, off, on, off. And I thought, well, if she's going to be crazy, then she ought to have something that you can *see*.
   ana: Six years. I got it nearly there. I got every bulb. I got two thousand, two hundred and six bulbs, and I'm three things short, and I'm out of places to steal from.`);
   await choose($,'She\'s wiped her nose. It\'s left some grease on it.',{list:['"What are the three things?"',`ana: A fuse. A big one, like a loaf of bread. A drive belt: forty feet. And grease. And I don't mean *oil*.
     tomas: She means grease.
     They nod at each other. It's like watching two dogs meet.`,{like:['tomas',3]}],
    lupe:['"You ought to tell her."',`ana: When it's *on*. I'm not going to say, "Hey, I was wrong, here's a big dark wheel."
     ana: I need a fuse, like a loaf of bread. I need forty feet of belt. And grease. Then I'll tell her. I'll tell the whole goddamn lake.`,{lean:'h1',like:['cass',2]}]})}},
 {f:'bw-2',goal:'A big fuse, forty feet of belt, and grease. Ana says that she\'s out of places to steal from.',need:3,text:'You\'ve got a fuse, and a belt, and a drum of something that used to be for pizza.',parts:[
  {f:'bw-fuse',at:['river',15,2,'A gray steel box that hums'],run:async $=>{await tell($,`It's on the wall of the lock-house. CONTINUANCE POWER. DO NOT. There's a fuse in there as big as a loaf. It's running a sign, on the other side of the river. The sign says CONSERVE.`);
     await choose($,'You can feel it in your teeth from here.',{pull:['Take it out, with the power on.','',{skill:'systems',dc:19,win:`Juno's got her eyes shut. You get two fingers round it, and you twist, and you *think* about being made of wood.
       Across the river, the sign goes out, one letter at a time. The last one to go is the C.`,lose:`There's a bang, and a smell. When you can see, you're sitting in the river, and you've got the fuse.
       neve: Your hair's like *mine*.`,won:'bw-neat'}],sign:['"What\'s it say now? CONSERVE? I\'ll conserve it."',`juno: Hold my coat.
       She goes along the wall, with a screwdriver. The sign flickers. When she's done, it's still on, and it's running off somebody's doorbell. It says SERVE.
       juno: Didn't need the first bit.`,{if:aboard($,'juno'),set:'bw-serve',lean:'w1',like:['juno',4]}]})}},
  {f:'bw-belt',at:['union',10,13,'A great many people, holding up their trousers'],who:[['teach',12,13,-1.4]],run:async $=>{await tell($,`Forty feet of belt. You'd asked one man. You'd only asked him if he'd *seen* any.
     He's thought about it. Then he's taken his off. And the man next to him's done it.
     teach: It's fractions! If each belt's three feet, and they've got to overlap by six inches —
     There are eighteen belts. The children have laid them end to end down the middle of the station. There's one with a silver buckle in the shape of a duck.
     caldis: I should like it known that that one was *mine*.`)}},
  {f:'bw-grease',at:['loop',6,10,'The back door of a pizza place'],who:[['dish',5,10,1.5],['tavern',8,10,-1.5]],run:async $=>{await tell($,`dish: Grease? You came to the right guy.
     tavern: He's got a *drum* of it. He's never thrown it out. He's got grease in there from before our mother died.
     dish: That's seasoning.
     tavern: That's *evidence*.
     It's in a steel drum. It's gone a sort of gold color. Tomas puts his finger in it, and rubs it, and holds it up to the light. He's got tears in his eyes.
     tomas: It's perfect. What *is* that?
     dish: Mozzarella, mostly.`)}}]},
 {f:'bw-3',id:'ana',at:['pier',23,6,'A switch, as long as your arm'],who:[['ana',24,5,-2.6]],text:'It\'s on. You can see it from Indiana.',run:async $=>{await tell($,`ana: Okay. That's the belt. That's the fuse. And whatever that is.
   ana: It takes a lot. When I throw this, half the meters on the lakefront are going to dip. They'll come. They'll come with wrenches. I need it to go round *once*.
   She's got both hands on the switch.`);
   const a=await choose($,'It\'s a very big wheel. It\'s a very dark night.',{now:['"Do it."',`She throws it.
     Nothing.
     Then a sort of a groan. It's fifteen stories high, and it's thinking about it.`,{like:['juno',2]}],
    wait:['"Do it at a quarter past. When they\'re changing shifts."',`cass: That's when I'd do it, miss.
     You wait. It's very cold. Somebody passes round a hot dog. At a quarter past she spits on her hands, and she throws it, and half of the ones who'd have come are looking for their hats.`,{lean:'w1',set:'bw-quiet',like:['cass',2]}]});
   await battle($,[['enforcer',28,9,'Meter Captain'],['raider',26,11,'Meter Man 1'],['raider',29,5,'Meter Man 2'],['gunner',29,11,'Meter Marksman'],['burner',21,11,'Meter Man with a torch'],['drone',27,3,'Meter Drone 1'],...(f($,'bw-quiet')?[]:[['drone',20,8,'Meter Drone 2'],['spotter',29,7,'Meter Reader']])],{scale:.7,goal:{type:'guard',ward:['mender',24,5,'Ana','walk4'],text:'It only needs to go round once. Keep them away from Ana.'}},`You wake up on your back. There's a wheel, right over you. It's *nearly* moving. "Again!" somebody's yelling. "It went an INCH!"`);
   await tell($,`There's a *tick*.
   One bulb comes on. It's at the very bottom. It's yellow, and it's about as bright as a match. It starts to go up.
   And then the one behind it comes on, and the one behind that.
   It's all the way round. It's red and white and gold, and it's in the lake as well, upside down. It goes on up into the brown sky, and it's got its own little patch of evening round it.
   Down at the end of the pier there's a woman, with a lamp in her hand. She's forgotten to put it down.
   lupe: …*Ana?*
   ana: Yeah. So. I was wrong.`);
   await choose($,'You can hear windows opening, all along the shore. It takes as much power as a street does.',{nine:['"Nine minutes a night. People\'ll pay for nine minutes."',`lupe: Pay?
     ana: Not with money, dummy. With *belts*.
     They've got hold of each other. It's hard to see who's holding up whom.`,{lean:'h1',set:'bw-nine',like:['ledger',3]}],
    stay:['"Leave it on. All of it. All night."',`ana: They'll be a light short on every corner from here to Evanston.
     There's a shout, from one of the windows. It's an old man's voice. "LEAVE IT ON!" it says. "I'LL SIT IN THE DARK!" And somebody else shouts it, and then it's all down the shore.`,{lean:'p1',set:'bw-stay',like:['moru',3]}]});$.set('bw-lit');$.pay(100);$.find();await $.ui.refresh?.()}}]);
// ---------- somebody to talk to ----------
const T=(...a)=>C.talk(...a);
T('pier','swim',13,9,.4,'Two old ladies, in bathing caps','ci-land',chat('ysw4',`swim: We go in every morning. It's four degrees. It smells of pennies.
   swim: Doris goes in first. If Doris stops shouting, then I don't go in.`,`swim: They say that it's not good for you. I say, "What is?"`,`swim: There was a light out on the water, the night before you came. Doris said, "That's a ship." I said, "That's your *eyes*, Doris." I've had to buy her a drink.`));
T('pier','ana',24,5,-2.6,'Ana Marchetti, under a great many lights',['bw-3'],chat('yan4',`ana: She comes and sits up in the top one, with her lamp. She still does the signal. I said, "Loops, there's *two thousand bulbs*." She said, "I like to be specific."`,`ana: I kept the duck buckle on. I hope he doesn't want it back.`));
T('loop','bikes',27,9,-1.4,'A girl who mends bicycles',['ci-union'],chat('ybi4',`bikes: They're not mine. They're anybody's. You take one, you leave it someplace, somebody else gets on. I just go round with a pump.`,`bikes: You get about six blocks before you've got to stop and breathe. So I painted a line, every six blocks. There's a chair at every one. I didn't put the chairs there.`,`bikes: That ship of yours. Does it have, like, pedals?`));
T('loop','sign4',30,8,-1.4,'A man repainting a sign',['ci-land'],$=>tell($,$.next('ysi4',[`sign4: It said, NO LOITERING. I've been meaning to fix it for years. I've done the NO.`,f($,'ci-last')?`sign4: I'm doing one for the door. It's the same as the one on the station. FULL. COME IN ANYWAY. I had to ask how to spell "anyway". I'd never had to write it down.`:`sign4: The Continuance sent me out to do a new one. It says PLEASE BREATHE CONSIDERATELY. I've been at it for three weeks. I keep running out of *C*.`])));
T('union','medic5',29,18,-1.2,'An ambulance man, asleep standing up',['ci-union'],chat('yme4',`medic5: Hm? Sorry. I can do it with my eyes open, too. It upsets people.`,`medic5: It's got wheels, and it's got a siren. It hasn't had gas since I was in school. We push it. You'd be amazed how fast you can go when there's a kid in the back.`,`medic5: I had a lady tip me, last night. She gave me a radish. I've got it here. I don't want to eat it. I just take it out, and I look at it.`));
T('river','pigeon',27,2,.4,'A man with pigeons',['ci-winnie'],chat('ypi4',`pigeon: That's Marie Curie. That's Marie Antoinette. That's just Marie.`,`pigeon: They used to say, "Rats with wings." I say, you try it. You go round and round a dead city for a hundred years, and still come home at night. *I* call that class.`,`pigeon: I let Marie go, when your ship came in. She went up, and she had a good look, and she came back, and she did it on my hat. So I figured that you were all right.`));
T('river','offd',11,8,.6,'A Continuance guard, on her break',['ci-need','!ci-last'],$=>tell($,$.next('yof4',[`offd: I'm on my break. I'm not here. Don't tell me anything.
   offd: …Is it true that there's a place where it *rains?*`,`offd: They give you a hot meal, and boots. My brother said, "You're shutting people's air off, Kath." I said, "I'm shutting it off with *dry feet*."
   offd: It was funnier when I said it.`,`offd: She's never raised her voice to me. Miss Whitcombe. She knows all our names. She knows my kid's *shoe size*. You keep thinking that somebody who knows that can't be… You keep on thinking it.`])));
T('nave','nun4',12,4,.8,'A very young nun, with a very large ladle',['ci-winnie'],$=>{if(f($,'pot-jar')&&!f($,'yn-pot')){$.set('yn-pot');$.like('moru',2);$.rest(true);return tell($,`nun4: It's onion. It's onion again. It's onion that's been *introduced* to an onion.
   Moru undoes her coat. She takes out the jar. It's still warm. She's been topping it up. She's had it next to her skin for eleven days.
   moru!: It is from a lady. It has been on the fire for sixty-one years. She says that you are to top it up.
   She tips it in. It goes in slowly, and it's the color of a violin.
   For a moment, nothing happens. Then somebody lifts their head, on the nearest cot. And then the next one does.
   nun4: What *is* that?
   moru!: It is somebody's grandmother. Not literally.`)}return tell($,$.next('ynu4',f($,'yn-pot')?[`nun4: I had a man ask for *seconds*. I didn't know what to say. I'd never had to say it.`,`nun4: I sit up with it. We've got a rota. The Cardinal's on Tuesdays. He sings to it.`]:[`nun4: I'm on soup. I've been on soup since I took my vows. There wasn't anything about it in the vows.`,`nun4: There are eleven hundred of them, and I know what they all take in their coffee. We haven't *got* coffee. I ask anyway. I like to know.`]))});
T('dunes','soup5',22,6,-1.2,'A boy, stirring',['ci-dunes'],chat('yso5',`soup5: I'm in charge of this. Don't touch it.`));
