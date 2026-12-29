// More of Tern: nine people waiting for spring, a very small war, a woman who’s owed something, five cakes, and a light in the wrong place.
import {tell,choose,chat,crew,aboard} from './kit.js';
import {T} from './tern.js';
import {battle} from './tern2.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
T.cast({marit:['Marit Holm','marit'],pris1:['A marine, tied to a stove','ensign'],pris2:['Another marine','recruit'],dora:['Dora, who says it’s a sponge','ane'],lotte2:['Lotte','lotte'],smoke:['Captain Pike, of the Smoke','pike'],smith2:['A boy with a lantern','nils']});
// ---------- something’s moved in ----------
T.side('warmend','The Warm End',['tn-dive'],[
 {f:'wm-1',at:['strand',25,13,'A rope, with nothing on the end of it'],who:[['pip',24,13,1.6]],text:'Something\'s been biting through Pipaluk\'s ropes. She doesn\'t mind the ropes. She minds about whoever\'s on them.',run:async $=>{await tell($,`pip: That's the third this week. It's not worn. Look at it. That's been bitten.
   It's as thick as your wrist. It's come off as clean as a carrot.
   pip: It was all right while the pipe was cold. Now it's running again, and there's a warm end, and something's moved into it.
   ${crew($,'neve')?'neve: What sort of something?\n   ':''}pip: I didn't stop to ask. I gave it eleven tugs.`)}},
 {f:'wm-2',at:['seabed',24,4,'A side pipe. It\'s warm'],text:$=>f($,'wm-left')?'You left the things in the pipe alone, and moved the rope. Pipaluk\'s put up a sign. Nobody\'s sure who it\'s for.':'The things in the warm end of the pipe have gone somewhere deeper. You left the eggs where they were.',run:async $=>{await tell($,`It's the only warm place on the whole of the seabed. You can feel it through the glove.
   There's a heap of rope in there, all chewed up small, and pressed down in the middle. You've seen hens do that.
   ${crew($,'cass')?'cass: Sir. I think that we\'re standing on somebody\'s doorstep.\n   ':''}Something unfolds. It's got more legs than it needs, and there's a hook on the end of every one.`);
   const won=await $.fight([['stalker',21,5,'Pipe Claw 1','reaper'],['stalker',26,2,'Pipe Claw 2','reaper'],['stalker',19,8,'Pipe Claw 3','reaper'],['stalker',27,8,'Pipe Claw 4','reaper']],{scale:.9,way:{q:'They\'ve stopped between you and the pipe. They aren\'t coming any nearer.',text:'Put your lamp down. Go backward, slowly, and don\'t look at the heap.',skill:'survival',dc:15,win:'You go back one step at a time. When you\'re about ten yards off, the biggest one picks up the lamp. She carries it in, and puts it down in the middle of the rope, where it\'s warm.',lose:'You go back one step. There\'s one behind you.'}});
   if(!won){$.rest(true);await tell($,`You come up a good deal faster than you went down. Pipaluk's got hold of you by the collar.
     pip: That was no tugs at all.`)}
   await tell($,`There are six of them, in the rope. They're round, and gray, and about as big as a loaf. One of them's got a crack in it, and there's a very small hook coming out of the crack.
   It gets hold of your finger. It isn't hard.`);
   await choose($,'You\'ve got a pry bar. It\'d take about a minute.',{leave:['Give it its hook back. Go and move the rope.',`It takes the two of you most of the afternoon to shift the line forty yards to the left.
     ${crew($,'juno')?'juno: They only want somewhere warm. I\'ve bitten people for less.':'Nothing follows you. You can see the lamp, from there, going very slowly up and down.'}`,{set:'wm-left',like:['neve',2]}],
     seal:['Shut the valve on this end. They\'ll go and look for somewhere else.',`It takes a while to go cold. They come out one at a time. The big one's got the whole heap in her arms, and she goes off down the slope with it, into the dark, without once looking round.
     Skerry gets a bit more heat, that night. About a kettle each.`,{set:'wm-seal'}]});$.pay(60)}},
 {f:'wm-3',at:['strand',25,13,'Pipaluk, with a new rope'],who:[['pip',24,13,1.6]],run:async $=>{await tell($,f($,'wm-left')?`pip: So you moved the hole.
   You say it seemed simpler than moving them.
   pip: It took me two days to cut that hole.
   She thinks about it. She goes and gets her saw.
   pip: Six, you said? My gran would've liked that. She always said it was too quiet down there.`:`pip: No bites. Three days, and there's no bites.
   She pulls up the rope, and looks at the end of it, and lets it down again.
   pip: I keep on looking, though. You get used to somebody.`);$.pay(40)}}]);
// ---------- waiting for spring ----------
T.side('spring','Waiting for Spring',['tn-dive','tn-store'],[
 {f:'sp-1',at:['larder',17,9,'A door at the back, with a wreath on it'],who:[['solveig',17,10,3]],text:'You can\'t dig a grave in forty feet of ice. So Tern\'s dead are kept at the back of the Store until there\'s a thaw. There hasn\'t been one for forty years.',run:async $=>{await tell($,`There's frost on the hinges. It's quiet in there, and there's a chair.
   solveig: Come in, come in. They don't bite.
   They're on shelves. They're wrapped up in good blankets. They've all got a card, with a name on it, and somebody's done a small drawing.
   solveig: We say they're waiting for spring. You can't get a spade in it, you see. My mother said, "It'll be next year." And *her* mother said it.
   solveig: Only, there's nine on the end that I can't do. They came in with the hulls. There's nobody left who knew them.
   The cards are there. They've got a drawing each. There isn't any writing on them.
   ledger: May I?`);
   await choose($,'She\'s holding nine blank cards.',{yes:['"We\'ll find out who they were."',`solveig: Would you? I talk to them, you know. It's rude, not knowing what to call people.`,{like:['ledger',2]}],
     why:['"Does it matter, now?"',`solveig: Not to them, I shouldn't think.
     She straightens a blanket. It was already straight.
     solveig: It's more that it matters what sort of people we are. Isn't it?`,{like:['ledger',1]}]})}},
 {f:'sp-2',goal:'Nine people came in with the hulls, forty years ago. Somebody must have written something down.',need:3,text:'Nine names. They\'ve all got somebody. It just took a while to introduce them.',parts:[
  {f:'sp-a',at:['strand',8,13,'The oldest hull, with a book in the wall'],run:async $=>{await tell($,`It's a log. Somebody's used it to stop a draft. The first page says THE PATIENT GRISELDA. OUT OF PELL. NINETY SOULS.`);
    await choose($,'It\'s frozen shut.',{warm:['Put it inside your coat, and wait.',`It takes an hour. It's like carrying a fish. But it opens, one page at a time, and there's a list.
      ledger: Five. There are five here who did not get off.`,{like:['ledger',1]}],
      force:['Crack it open.','',{skill:'sleight',dc:19,win:`It goes, with a noise like a biscuit. The names are all on the one side.`,lose:`It goes. It goes into about nine hundred pieces. It takes you all evening, on the floor. ${aboard($,'ledger')?`Ledger helps. He says it's the nicest evening he's had for years.`:`Neve does the edges first. She says that you always do the edges first.`}`}]})}},
  {f:'sp-b',at:['skerry',6,8,'Old Hanne, who never forgets a hat'],who:[['hanne',7,9,-1.2]],run:async $=>{await tell($,`hanne: The one with the red hair, that was the cook. I had a dance with him. He was called… He'd got a silly name. Percival. Percival *Snow*.
    hanne: And there was a woman with a baby coat, and no baby. I never asked. I've thought about that. I ought to have asked.
    It's in her pocket. She's been carrying it since. There's a name sewn into the collar.`)}},
  {f:'sp-c',at:['hulk',12,2,'A row of lockers that nobody\'s opened'],if:'tn-hulk',run:async $=>{await tell($,`It's the *Griselda*'s spare crew kit. She must have swapped it, for coal. There are three jackets. They've all got something in the pocket.
    A ticket. A tooth, in a twist of paper. A note that says, "Buy EGGS."
    juno: I can't look at the eggs one.`)}},
  {f:'sp-d',at:['farlight',5,8,'The stones that haven\'t got names on'],run:async $=>{await tell($,`Three stones. They were put up for people that nobody had found. *A SAILOR. A SAILOR. A BOY.*
    cass: There's a date, sir. That's the same week. They'd made them stones, and all the time they'd got them. They just didn't know which was which.`)}}]},
 {f:'sp-3',at:['larder',17,9,'Nine cards, and a pen'],who:[['solveig',17,10,3],['una',18,10,-2.6]],text:$=>f($,'sp-sea')?'The town took them out through the ice, one at a time, with all of their names. It took until dark. Everybody sang the slow one.':f($,'sp-keep')?'They\'re still waiting for spring. But they\'ve all got names now, and Una\'s stopped saying "next year." She says "one day."':'Tern lit the Kettle\'s fires against the ice for a night and a day. It made one patch of ground. It was just big enough.',run:async $=>{await tell($,aboard($,'ledger')?`Ledger writes them. He's got beautiful handwriting. Nobody'd known.
   ledger!: Percival Snow. Ruth Adeyemi. Ruth's child, who was not named. I have put, "Expected."`:`Sister Solveig writes them. She learned it for wedding invitations. Every letter's got a curl on it.
   solveig: Percival Snow. Ruth Adeyemi. And Ruth's little one, who hadn't got a name yet. I've put "Expected".`,`una: Forty years. My husband's on the third shelf. I come in on a Sunday, and I tell him that it's nearly April.
   una: There isn't going to be a spring, is there?
   Nobody says anything. She wasn't really asking.`);
   await choose($,'The whole town\'s in the Store. They\'ve all come in very quietly, and taken off their hats.',{sea:['"There\'s the sea. It\'s been under you the whole time."',`una: He'd have liked that. He could never sit still.
     Pipaluk cuts the hole. She makes it round, and very neat. And they go down one after another, with a stone and a name, and the light from the lamps goes with them for a long way.
     Nobody tells the children not to sing.`,{set:'sp-sea',like:['cass',2]}],
     fire:['"You\'ve got the Kettle. You could thaw one field."',`una: That'd be a week's heat.
     solveig: It'd be a week's heat between six hundred and eleven of us. That's not much each.
     There's a mutter. It goes round. It's people offering their stoves.`,{if:any($,'kt-lemon','tn-kettle'),set:'sp-fire',like:['juno',2]}],
     keep:['"They\'re company. Let them stay."',`una: …Yes.
     una: Yes. I think I'd miss them.
     She pats the shelf, as you'd pat a horse.`,{set:'sp-keep',like:['ledger',2]}]});$.pay(60);$.like('ledger',2)}}]);
// ---------- a very small war ----------
T.side('kings','Kings',['tn-steps','tn-rask'],[
 {f:'ki2-1',at:['redoubt',17,12,'Two marines, tied to a stove'],who:[['pris1',16,12,1],['pris2',18,12,-1],['ilse',20,11,-1.4]],text:'Landfall\'s got two of the Protectorate\'s marines tied to a stove. Ilse will play for them. She\'s never lost.',run:async $=>{await tell($,`It's a very warm stove. They've got a blanket each. One of them's got a mustache drawn on him.
   ilse: They came up the cliff on Thursday. They'd got maps. They'd got them the wrong way up.
   pris1: Name, rank and number. That's all you'll… Is that soup?
   ilse: They're mine. It's fair. I won't hurt them, and I won't give them back. They eat like horses.
   There's a chessboard on a crate, carved out of ice. It's beautiful, and it's very slightly melting.
   ilse: Unless somebody would like to play for them.
   caldis!: Oh, I say.`);
   await choose($,'She\'s already put the kettle on.',{cal:aboard($,'caldis')&&['"Caldis plays."',`caldis!: I ought to warn you, madam. I'm the best loser in the Hyades.
     ilse: And I ought to warn you that I'm not interested in how you lose.
     He sits up, slightly. You've not seen him do that before.`,{set:'ki2-cal',like:['caldis',2]}],
     you:['"I\'ll play."',`ilse: Good. I've been playing Tor. He's dead.`,{set:'ki2-you'}]})}},
 {f:'ki2-2',at:['redoubt',17,12,'A game, on melting ice'],who:[['pris1',16,12,1],['pris2',18,12,-1],['ilse',20,11,-1.4]],text:$=>f($,'ki2-won')?'Ilse lost. It\'s the first time. She\'s had the board put away, just as it was, so that she can look at it.':'It melted before anybody could win. Ilse gave them back anyway. She said it was the best conversation she\'d had all year.',run:async $=>{let n=0;await tell($,`She opens as if she were closing a door. There's a crowd. Nobody's saying anything.`);
   const a=await choose($,'She\'s left a castle on its own, out on the left. It looks like a mistake.',{take:['Take it.',`It wasn't a mistake.
     ilse: Everybody takes it.`],leave:['Leave it alone.',`ilse: …Oh.
     She looks up, for the first time.
     ilse: Who taught you?`],ask:['"Why d\'you want me to have it?"',`ilse: Because then I'll know what you're like.
     She moves it back, all the same.`,{like:['caldis',1]}]});if(a.id!=='take')n++;
   await tell($,`An hour in, there's a puddle. The bishops are getting shorter.`);
   const b=await choose($,'You could win a queen. It\'d cost you all of your pawns.',{queen:['Spend the pawns.',`ilse: Yes. That's what he does.
     She doesn't look at Rask. She doesn't look at him quite hard.`],pawns:['Keep the pawns.',`ilse: They're only pawns.
     You say they'd probably put it differently.
     One of the marines has stopped eating.`,{like:['juno',1]}],bold:['Do something that isn\'t in any of the books.','',{skill:'deception',dc:20,win:`It's a terrible move. It's so terrible that she thinks about it for thirteen minutes.`,lose:`It's a terrible move. It turns out that that's all it is.`,won:'ki2-odd'}]});if(b.id==='pawns'||f($,'ki2-odd'))n++;
   const c=await choose($,'There are nine pieces left, and most of them are just water with a hat on.',{end:['Finish it.','',{skill:'insight',dc:n>1?15:20,win:`There's nowhere for her king to go. He's sitting in the corner, in about an inch of water.
     ilse: Well.
     ilse: Well. Would you look at that.`,lose:`She puts out her hand to move. There's nothing there. It's gone. It's all gone. It's a wet board.
     She laughs. It's quite rusty.`,won:'ki2-won'}],
     draw:['Offer her a draw.',`ilse: I've never had one of those. What do you do?
     caldis!: One shakes hands. And then one has a drink.
     She thinks it over. It seems to be a new sort of idea.
     ilse: You can have them. They've been singing.`,{set:'ki2-draw',like:['caldis',2]}]});
   await tell($,`pris2: We can go? Can we… Would it be all right if we had the end of the soup?`);if(f($,'ki2-cal'))$.like('caldis',2);$.pay(70);$.stand('protectorate',1)}},
 {f:'ki2-3',at:['post',5,8,'Two marines, who don\'t want to go'],wait:'ki2-2',who:[['pris1',5,7,1],['pris2',6,8,-1.2]],text:$=>f($,'ki2-home')?'The two marines went back to their ship. They took Ilse\'s recipe. It was the first thing that anybody aboard had thanked Landfall for.':'The two marines haven\'t reported in. There are two new people peeling potatoes in Skerry. One of them\'s got half of a mustache.',run:async $=>{await tell($,`pris1: We've been talking, sir. It's just, they told us they were animals. And then she gave me her gloves.
   pris2: If we go back, then we'll have to go up that cliff again.`);await choose($,'They\'re about twenty. They\'ve both gone very red.',{home:['"Go back. Tell everyone about the soup."',`pris1: …Just the soup?
     You say you'd be surprised how far it gets.`,{set:'ki2-home',like:['cass',2]}],
     stay:['"There\'s a town down there that needs people who can lift things."',`cass: That's desertion, sir.
     He looks down at his boots for rather a long time.
     cass: I didn't hear it. I was doing my bootlace.`,{set:'ki2-stay',like:['neve',1]}]})}}]);
// ---------- somebody who’s owed something ----------
T.side('marit','Number Seventy-Two',['co-done'],[
 {f:'mr-1',at:['strand',22,6,'A woman, waiting for Neve'],who:[['marit',23,6,-1.4]],text:'Marit Holm\'s daughter was number seventy-two at Corrigan Station. Marit has walked across six miles of ice to hit somebody.',run:async $=>{await tell($,`She's a big woman, in a man's coat. She's been standing there long enough to have snow on her shoulders.
   marit: You're her. You're the one with the hood.
   neve!: Yes.
   And she hits her. It isn't a slap. Neve goes down, and she doesn't put her hands out.
   juno: Oi!
   neve!: Don't. Don't, it's all right. It's fine.
   marit: Get up! Get up, so I can do it again!`);
   await choose($,'Neve\'s getting up. She\'s wiping her mouth. She\'s putting her hands behind her back.',{stop:['Stand between them.',`marit: She was eleven!
     She's hitting you now. It's your chest. It's got no weight in it at all. After a bit, it's just her forehead.`,{like:['neve',2]}],
     name:['"What was her name?"',`marit: …
     marit: Kari. She was called Kari.
     neve!: Seventy-two. Kari Holm. She'd got a loose tooth.
     Marit's arm's still up. `,{set:'mr-name',like:['neve',2]}],
     let:['Don\'t do anything.',`She hits her again. Then she stops. She looks at her own hand.
     marit: I thought it'd be… I've been thinking about that for five years.
     neve!: I know. Did it help?
     marit: No!`]});
   await tell($,`marit: There's a thing. I can't lift it. It's on the Mile. I've come to ask somebody, and it might as well be you.`)}},
 {f:'mr-2',at:['mile',27,4,'Something under a tarpaulin, on a sledge'],who:[['marit',26,4,1.4]],text:'It was a bell. Marit had cast it herself, out of saucepans. The Mile\'s got things on it that like metal.',run:async $=>{await tell($,`It's a bell, about as high as your waist. It's not very round.
   marit: It's pans. It's everybody's pans. I'm not a bell maker. I wanted a noise that'd carry.
   Round the rim, in very small letters, there are two hundred and six names.
   marit: The runner's gone through the ice. I can't…
   And there's a sort of clanking. It's coming from three sides. It's old, and it's rusty, and it's spent forty years looking for scrap.`);
   await battle($,[['walker',32,7,'The Digger'],['stalker',30,2,'Grit Spreader 1'],['stalker',22,8,'Grit Spreader 2'],['drone',31,4,'Gaff Drone 1'],['stalker',24,2,'Ice Corer'],['drone',20,6,'Gaff Drone 2']],{scale:.88,goal:{type:'guard',ward:['mender',26,5,'Marit','marit'],text:'They want the bell. Marit won\'t let go of it.'}},`You wake up under the tarpaulin, with the bell. It's humming, quietly, all by itself. Somebody's holding your hand. It's Marit. She lets go of it as soon as she notices.`);
   await tell($,`Neve's got the rope over her shoulder. She's got blood on her chin. She's already pulling.
   marit: You're little. I'd thought you'd be… In my head, you're about ten feet tall.`)}},
 {f:'mr-3',at:['farlight',15,11,'A frame, looking out over the ice'],who:[['marit',14,11,1.2]],text:$=>f($,'mr-neve')?'Neve rings the bell at Farewell Light, whenever she\'s on Tern. It takes two hundred and six pulls. Marit brings her a cup of tea at about sixty.':f($,'mr-both')?'They rang it together. They still don\'t like each other very much. They write.':'Marit rings the bell herself. You can hear it from the Mile. She says she\'s getting used to the sound.',run:async $=>{await tell($,`It's up. It's facing the place in the sky where Corrigan used to be. You can't see anything there. You wouldn't know.
   marit: There. It wants ringing.
   She's got the rope. She's not doing anything with it.
   marit: I can't. I've come all this way. I've made the thing, and I can't.`);
   await choose($,'There\'s no wind at all.',{both:['"Together."',`neve!: She won't want…
     marit: Get hold of it, girl.
     It's an awful noise. They do it two hundred and six times. By about the thirtieth, it's the best sound you've ever heard.`,{set:'mr-both',like:['neve',3]}],
     neve:['"Neve. You know what order they go in."',`Neve takes it. She shuts her eyes.
     neve!: One. Peter Abbot. He'd got odd socks.
     *Clang*.
     neve!: Two. Jean Abbot. She'd told him about the socks.
     *Clang*.
     It takes until the lamp's come round four hundred times. Marit doesn't sit down.`,{set:'mr-neve',like:['neve',4]}],
     marit:['Wait. She\'ll do it when she\'s ready.',`You all stand there. It's twenty minutes. Nobody even coughs.
     *Clang*.
     marit: …Kari.
     She does the rest very fast.`,{set:'mr-self',like:['cass',1]}]});
   await tell($,`marit: I don't forgive you.
   neve!: No.
   marit: You can come and have some tea, though. You look dreadful.`);$.pay(80)}}]);
// ---------- five cakes ----------
T.side('cakes','The Harvest Tea',['tn-store','tn-meet1'],[
 {f:'ck-1',at:['thing',15,9,'Five cakes, on a very long table'],who:[['gudrun',16,10,-2.4],['dora',13,9,1.4],['magnus',11,10,1.2]],text:'Tern has a cake competition every autumn. There hasn\'t been any flour for two years. Nobody\'s mentioned it.',run:async $=>{await tell($,`gudrun: We need a judge. It's got to be somebody who can still taste.
   magnus: It's a very… It's a strong field, this year.
   There are five. They've got doilies. They're all extremely beautiful. And you've got a feeling about them, the kind that you get about a very quiet dog.
   dora: Mine's a sponge.
   It *is* a sponge. It's a bath sponge. It's got jam on it.
   juno: Captain. I think that these are…
   gudrun: The Harvest Tea has been held in this hall for *a hundred and twelve years*.
   They're all looking at you. They've got their good collars on.`);
   await choose($,'Someone\'s handed you a fork.',{eat:['Eat a slice of every one of them.',`There's the sponge. There's a sort of a tart, made of candle. There's something with raisins in it, and they aren't raisins. There's a thing that rings when you cut it.
     You have a second helping of the third one. Nobody breathes.
     "It's a bit dry," you say.
     It's the biggest cheer you've ever had for anything.`,{set:'ck-ate',like:['juno',2]}],
     say:['"There isn\'t any cake here, is there?"',`There's a horrible pause.
     gudrun: …No.
     gudrun: No, there isn't. There's not been any for two years. I made mine out of plaster.
     dora: I thought I was the only one!
     And then somebody's crying, and somebody's got the giggles, and it's all coming out. It's about time that it did.`,{set:'ck-said',like:['cass',1]}],
     share:['Empty your pockets onto the table.',`It's ration biscuit, and a bit fluffy, and there's enough for about a crumb each.
     magnus: That's cheating. That's got flour in it!
     They cut it with a ruler.`,{set:'ck-shared',like:['juno',1]}]})}},
 {f:'ck-2',at:['thing',14,3,'The prize-giving'],who:[['gudrun',16,3,-1.6],['dora',11,3,1],['magnus',9,3,1.4]],text:$=>f($,'ck-dora')?'Dora\'s bath sponge won the Harvest Tea. She\'s had it framed.':f($,'ck-magnus')?'Magnus won, with a cake made out of ledger paper. You could still read the numbers. That was the point.':'Everybody won. There\'s a five-way tie, and it\'s going to be argued about for a hundred and twelve years.',run:async $=>{await tell($,`magnus: Mine's the paper one. I made it out of the stock book. It's all in there. It's what we've got left, if anyone cares to read it. I couldn't… I couldn't say it out loud. So I put icing on it.
   He's looking at his shoes.`);
   await choose($,'There\'s a small tin cup, with a hundred and twelve names on it.',{dora:['"The sponge."',`dora: It's very light!
     It is.`,{set:'ck-dora'}],
     magnus:['"The paper one. Everybody ought to have a slice."',`They pass it along. They all take a page. You can hear them reading it. It goes very quiet, from one end of the table to the other.
     gudrun: Oh, Magnus. You silly man. Why didn't you say?
     magnus: I'd used up all of the icing.`,{set:'ck-magnus',like:['cass',2]}],
     tie:['"It\'s a tie."',`"Between which ones?" says everybody.
     "All of them."
     There's going to be trouble about it for years. They're so happy.`,{set:'ck-tie'}]});$.pay(40);$.like('cass',1)}}]);
// ---------- the wrong light ----------
T.side('wrong','A Light in the Wrong Place',['tn-chase'],[
 {f:'wl-1',at:['farlight',10,9,'Donal, counting lighthouses'],who:[['donal',9,9,1.4]],text:'There are two lighthouses at Farewell. There\'s only ever been the one.',run:async $=>{await tell($,`donal: One. Two.
   donal: There's meant to be one.
   He's right. There's the big one behind you, going round. And there's another, away off on the Mile, and it's going round at just the same speed.
   cass: That's on the Teeth, sir. If you steered by that, then you'd be…
   donal: You'd be kindling.`)}},
 {f:'wl-2',at:['mile',31,11,'A lighthouse, made of bedsheets'],text:'It was a bedsheet, a stove and a bicycle. The Smoke had been using it to bring ships down onto the ice, so that they could be sorry about it afterwards, and sell the coal.',run:async $=>{await tell($,`They've hung a sheet on a mast, with a stove behind it. A boy on a bicycle makes it all go round.
   smith2: I'm not allowed to stop.
   smoke: No more he is. Evening, all! Captain Pike. Salvage and removals.
   She's got a very long scarf, and seven friends.
   smoke: We don't wreck anybody. We just put a light on. What people do about it is up to them.
   cass: Sir. There's a boat.
   There is. It's small, and it's coming in fast, and it's turning towards you.`);
   await battle($,[['enforcer',29,11,'Freight Boss Pike'],['raider',27,9,'Smoke Cutter 1'],['raider',33,8,'Smoke Cutter 2'],['gunner',26,14,'Smoke Harpooner'],['burner',31,14,'Smoke Stoker'],['raider',24,11,'Smoke Cutter 3'],['spotter',32,5,'Smoke Lookout']],{scale:.86,goal:{type:'reach',zone:[[31,11],[32,11],[31,12],[30,12],[32,12],[31,10],[32,10]],text:'Get to the false light and put it out before the boat hits the Teeth.'}},`You wake up on a sledge, going quite fast. There's a boy next to you, on half a bicycle. "I fell off," he says. "It was brilliant." Behind you, there isn't a light.`)}},
 {f:'wl-3',at:['strand',17,3,'A boy, and no bicycle'],who:[['smith2',18,3,-1.4],['donal',19,4,-1.4]],text:$=>f($,'wl-light')?'There\'s a boy at Farewell Light. He runs up and down the stairs. Donal says it\'s like having a very loud cat.':'The boy went with Pike. She\'d come back for him. She was crying so hard that she couldn\'t read him his rights.',run:async $=>{await tell($,`smith2: What happens to me now?
   He's about ten. He's called Smith. It's the name that was on the sack.
   smith2: She wasn't bad. She always gave me the middle of the bread.`);
   await choose($,'Donal\'s looking at him in the way some people look at an empty shelf.',{light:['"Can you go up and down stairs?"',`smith2: How many stairs?
     donal: Two hundred and four.
     smith2: …Do I get to touch the light?
     donal: You get to polish it.
     It's as if somebody'd told him about Christmas.`,{set:'wl-light',like:['cass',2]}],
     pike:['"Where would you like to go?"',`smith2: With her.
     It's very quick. He looks surprised at himself.
     It takes a bit of arranging. She's in the cell at Post Eleven. She gives you a promise, and a set of false keys, and the end of her scarf.
     cass: I've written it down as "left on foot." They did, sir.`,{set:'wl-pike',like:['neve',2]}]});$.pay(90);$.stand('landfall',1)}}]);
T.talk('farlight','smith2',9,6,1,'Smith, polishing','wl-light',chat('xsmi',`smith2: I've been up fourteen times!`,`smith2: They both told me not to listen to the other one.`));
