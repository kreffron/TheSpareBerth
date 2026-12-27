// Sitting down with somebody, any time you’re aboard: where they came from, what they make of what you did, what they know,
// and how they think you’re doing. And supper, after every world, when they argue about it.
import {tell,choose,aboard,curl} from './kit.js';import {rank} from './bonds.js';import {top,cool} from './character.js';import {over,port,THREE} from './leave.js';import {chat} from './aboard.js';
const f=($,...x)=>$.has(...x),any=($,...x)=>$.any(...x);
const NAME={juno:'Juno',tomas:'Tomas',neve:'Neve',caldis:'Caldis',ledger:'Ledger',cass:'Cass',moru:'Moru'};
export const WHO=Object.keys(NAME);
// ---------- where they came from ----------
// Five each, in order. The later ones want a bit more trust. One new one between lifting off and coming home again.
const NEED=[0,0,1,1,2];
export const PAST={
juno:[
 {n:'the Lower Row, when you were small',run:async $=>{await tell($,`juno: Corridor F. Two rooms, five of us. My nan had the bed by the pipe, because the pipe was warm.
   juno: They put a band on your wrist when you're born, for the bill. Mine said eleven thousand and forty. The forty was for the band.
   She's rubbing her wrist. You don't think she knows.
   juno: I thought it was my name. I went to school, and they said, "What's your name?" and I read it out.`);
  await choose($,'She\'s laughing. It\'s not a very long laugh.',{nan:['"What was your nan like?"',`juno: Tiny. Frightening. She'd save up her scrip for a month, and buy one orange, and cut it in five.
     juno: And then she'd say she didn't care for oranges.`,{like:['juno',1]}],band:['"Have you still got it?"',`juno: Imani has. She found it in a drawer, and she asked me what it was. I said it was a ticket.
     juno: It *was*, I suppose. I've not worked out where to.`,{like:['juno',1]}]})}},
 {n:'your mother',run:async $=>{await tell($,`juno: She did the company's washing. Every collar on Inari. She could tell you who was drinking, and who'd been crying, and who was about to be sacked.
   juno: She sang while she did it. She'd got no voice at all. People used to come and stand in the corridor.
   She folds a cloth that didn't need folding. The corners are perfect.
   juno: It's the dust gets you, not the roof. She was forty-four. I'd done two years on rescue by then. I'd pulled out thirty people. And I sat there, and I held a bowl.`);
  await choose($,'She\'s put the cloth on top of the others, and squared it off.',{fold:['Pick up a cloth. Fold it her way.',`She watches you do it. She undoes it, and she does it again, slower, so that you can see.
     juno: Thumbs inside. There. She'd have let you off with that.`,{like:['juno',2],lean:'m1'}],song:['"What did she sing?"',`juno: Adverts, mostly. She thought they were hymns.`,{like:['juno',1]}]})}},
 {n:'Imani\'s dad',run:async $=>{await tell($,`juno: Marlon. He drove crawlers. He'd a lovely way of leaning on things.
   juno: He's not dead. Everybody thinks he's dead, because I go quiet. He's on Merope. He's got a shop.
   juno: We'd saved three years for the two of us to buy out. There was enough for one. He said he'd go first, and send for us.
   She turns her cup round until the handle's pointing at the wall.
   juno: He sends a card. Midwinter. It's got a snowman on it. She was four months old.`);
  await choose($,'She\'s looking at you quite hard.',{told:['"Does Imani know?"',`juno: She knows that there's a card. She said to me, "He's got very neat writing." She was six.
     juno: I'm not going to run him down to her. I'm going to be so fair to that man that it chokes me.`,{like:['juno',2],lean:'h1'}],angry:['"I\'d like a word with him."',`juno: Get in the queue. Hadda's first. And then Rusk.
     She's smiling, though.`,{like:['juno',2],lean:'p1'}],why:['"Would you have sent for him?"',`She doesn't answer straightaway.
     juno: I'd have come back down and got him. I wouldn't have known how to do the other thing.`,{like:['juno',1],lean:'d1'}]})}},
 {n:'the first one you got out',run:async $=>{await tell($,`juno: Shaft Two. I was twenty-two, and I'd got a certificate. It was about a day old.
   juno: There was a hand. That's all you could see. I took hold of it, and I said, "Rescue, love, you're all right." And I dug for four hours, holding on to it.
   juno: And he came out, and he's sixty, and he's furious. He says, "You've been stood on my foot."
   She's grinning. It takes years off her.
   juno: Mr. Adeyemi. Number one. He sends me a bill every year, for the boot.`);
  await choose($,'She\'s holding her own hand, without noticing.',{hold:['"You held on for four hours."',`juno: You've got to. If you let go, they think that you've gone.
     juno: Everything I know about it is that. The rest's just shovels.`,{like:['juno',2],lean:'p1'}],bill:['"Do you pay it?"',`juno: Every year. It's nine marks. He's got through eleven boots.`,{like:['juno',1]}]})}},
 {n:'how you learned to fly',run:async $=>{await tell($,`juno: They'd sacked me, for the jaw. No rescue crew would have me, and no company crew could. I'd got a little girl, and a debt, and one good coat.
   juno: There was a freight pilot who drank in the canteen. One eye. Mrs. Bello. She said, "Can you listen?" I said that it was the only thing I could do.
   juno: She put me in the seat, and she put a bag over my head. She said, "Now tell me what she wants." And I could. It's only rock. It's only a bit quicker.`);
  await tell($,`juno: I've never told anybody why I said yes to this ship. You'll laugh. I walked up the ramp, and she was groaning. Port side, third frame. I thought, there's somebody who's been propping something up for a long time, and nobody's noticed.`);
  await choose($,'Somewhere behind her, on the port side, the third frame gives a creak.',{mean:['"Did you mean the ship, or me?"',`juno: …The ship.
     It's quite a long time before she looks at you.
     juno: I meant the ship at the *time*.`,{like:['juno',3]}],frame:['"We ought to mend that frame."',`juno: Don't you dare.`,{like:['juno',2]}]})}}],
tomas:[
 {n:'Terrace Nine, when you were a boy',run:async $=>{await tell($,`tomas: There was one tap. It was at the bottom, and we were at the top. I must have carried that valley up those steps, a bucket at a time.
   tomas: Farid carried two. He never let me forget it. So I built a pump, out of a bicycle and a colander. I was nine. It worked for a morning.
   tomas: And then it flooded the schoolroom, and I got a prize for it, and a hiding for it, in the same afternoon.`);
  await choose($,'He\'s drawn it for you, on the back of an envelope. It\'s got a colander on it.',{prize:['"What was the prize?"',`tomas: A book about ships. I read it under the bed, by a lamp that I wasn't supposed to have. That was that, really.`,{like:['tomas',1]}],farid:['"Was Farid cross?"',`tomas: He was proud of me. That was the awful part. He'd gone round telling everybody that I'd be off one day. I don't think he'd thought about what it would be like on the day after.`,{like:['tomas',2]}]})}},
 {n:'your hand',run:async $=>{await tell($,`He holds it up. It's got two fingers short, and he's stopped hiding it from you.
   tomas: I say it was a turbine. It sounds better. It was a door.
   tomas: I was twenty-six. There was a junior on my watch, called Pettifer, and he'd gone back in for his hat. And I'd got my hand on the door, and it was closing, and one has to decide.`,
   `tomas: He's an admiral, now. He writes to me at midwinter. He's never mentioned it. I'm not sure that he knows. He said, "I say, thanks for holding the door."`);
  await choose($,'He\'s laughing so much that he\'s had to take his glasses off.',{tell:['"You ought to tell him."',`tomas: Whatever for? He'd only be sorry. I've had thirty-five years of not having to forgive anybody. It's been marvelous.`,{like:['tomas',1],lean:'h1'}],hat:['"Did he get the hat?"',`tomas: He did. It was a very ordinary hat.`,{like:['tomas',2]}],same:['"You\'d do it again."',`tomas: Oh, yes. But I'd use the left.`,{like:['tomas',2],lean:'m1'}]})}},
 {n:'how you met Ilya',run:async $=>{await tell($,`tomas: I'd written a paper on resonance. Company journal. It came back from the proofreader with a hundred and nine corrections, in green ink.
   tomas: So I went down there, to have it out with him. It was a basement. There's a young man, with a blanket round his knees and a cat on his feet, and he doesn't look up. He says, "You've used 'which' when you mean 'that'. You've done it nineteen times. I began to worry about you."
   tomas: I went back up, and I wrote another paper. There was nothing in it. There was nothing in it at all. I just put in as many mistakes as I could think of.`);
  await choose($,'He\'s gone rather pink.',{corr:['"How many did he find?"',`tomas: All of them. And at the bottom he'd put, "This isn't about resonance, is it? I finish at six."
     He looks at the tin of letters for some time.
     tomas: He left out the comma. He was nervous. I've got it framed.`,{like:['tomas',2]}],cat:['"What was the cat called?"',`tomas: Semicolon.`,{like:['tomas',2]}]})}},
 {n:'where you were, in the dry year',run:async $=>{await tell($,`He's a long time starting. He puts down the thing that he was mending, first.
   tomas: Pell. I was at Pell. I'd a flat, with a balcony. It rained most evenings. They do it on a timer.
   tomas: It was three weeks before it was in the papers. It was on page eleven. "Interruption of service." I read it twice. I'd got toast.
   tomas: I sent money. I sent every mark that I had. It came back. There wasn't anybody at that address.`);
  await choose($,'He isn\'t crying. He\'s just not doing anything else.',{go:['"Why didn\'t you go?"',`tomas: I was afraid that they'd be pleased to see me.
     It's the quietest you've ever heard him.
     tomas: I couldn't have borne that. So I said that I was busy. I was busy for twenty-six years.`,{like:['tomas',2],lean:'h1'}],sit:['Go and make the toast. Sit down. Eat it with him.',`You don't either of you say anything. He has the crust. He always leaves you the middle.
     tomas: Thank you. …I've not been able to face it, on my own.`,{like:['tomas',3],lean:'m1'}]})}},
 {n:'the question you asked in that meeting',run:async $=>{await tell($,`tomas: It was the spring meeting. There's a buffet. The chairman says, "Any other business?" And nobody ever has any, because of the buffet.
   tomas: I'd been going through the old lane logs. I like old logs. And there was one that stopped in the middle of a line. It said, "Holding for" and then nothing.
   tomas: So I stood up. I said, "Excuse me. What were they holding for?"
   He shuts his eyes.
   tomas: You never heard a room go so quiet. And do you know what I thought? I thought, oh, dear, now I've spoiled the sandwiches.`);
  await choose($,'Forty years with the company, and it was four words.',{brave:['"That was brave."',`tomas: No. Brave's when you know. I honestly thought that somebody would tell me.
     tomas: I got home, and Ilya'd heard already, and he said, "Tomas, what have you *done?*" And I said, "I don't know, but I think I'd better go on doing it."`,{like:['tomas',2],lean:'h1'}],found:['"Did you ever find out?"',f($,'oy-2')||f($,'oy-1')||f($,'oy-3')?`tomas: The *Patience*. Yes. We both know, now. They were holding for *us*.
     He picks up his screwdriver again. He puts it down.`:`tomas: Not yet. I've still got the page. I tore it out. It's the only thing that I ever stole.`,{like:['tomas',2]}]})}}],
neve:[
 {n:'the cargo lock',run:async $=>{await tell($,`neve: It was brilliant. It was the best place I ever lived. It'd got a *window*. It was only this big, but it went right through to outside.
   neve: Eight months. I knew every ship on that dock by the noise it made. I had a tin with things in it. I'd got a system for the crew's lunches. You only take from the ones who bring too much.
   neve: I used to say good night to it. The lock. I'd never had anywhere to say it to.`);
  await choose($,'She\'s drawn it, on the table, in spilled sugar. She\'s put in the window.',{old:['"How old were you?"',`neve: Eight? They don't put it on you. They put the date that you're *due*.`,{like:['neve',1]}],tin:['"What was in the tin?"',`neve: A spoon. A button. A bit of blue glass. Half of a postcard, of a horse. I used to think about the other half.
     neve: I'm still a bit sorry that it wasn't you who had it.`,{like:['neve',2]}]})}},
 {n:'Mrs. Calloway',run:async $=>{await tell($,`neve: She opened the hatch, and I bit her. She said, "Well, that's fair." And she sat down on the floor, outside, and she ate her sandwich. And she put the other half on the step.
   neve: She did it for nine days. Same place. She never looked at me. She'd just talk about the engine.
   neve: On the tenth day she says, "I've got a bath." I didn't know what it was. I thought that it was a person.`);
  await choose($,'She\'s smiling, and she\'s got her knees pulled up under her chin.',{sit:['"She knew what she was doing."',`neve: She'd had a cat. She said that it was the same, only I had more pockets.`,{like:['neve',2],lean:'m1'}],now:['"Where is she now?"',`neve: Pell. She runs the bunkhouse. Forty beds, and a jar.
     neve: We don't… I haven't been. Not for a bit.
     She rubs out the sugar with her sleeve.`,{like:['neve',1]}]})}},
 {n:'the first person you moved',run:async $=>{await tell($,`neve: Billy Tran. He'd signed for his brother's bond, and his brother'd run. He was as big as that door, and he was crying so much that you could hear him in the next corridor.
   neve: Cal didn't do people. She did parcels. And I said, "He's only one parcel." I was twelve.
   neve: We put him in a crate marked PIANO. He sneezed. The customs man looks at the crate, and he looks at Cal, and Cal says, "It wants tuning."`);
  await choose($,'She does Cal\'s voice. It\'s flat, and very tired, and it\'s obviously perfect.',{list:['"Number one, on the list."',`neve: He's got four kids. He's got a piano. I mean, he went and *bought* one. He can't play it.`,{like:['neve',2],lean:'p1'}],scared:['"Weren\'t you frightened?"',`neve: No. I'd found out what I was *for*. You don't notice that you're frightened. You notice about a week after, in the bath.`,{like:['neve',2]}]})}},
 {n:'the cup of tea',when:$=>f($,'tn-rask'),run:async $=>{await tell($,`She's turned off the light. She says that it's so she can hear better.
   neve: It was a really nice cup of tea. That's what I can't get round. He'd warmed the pot. He'd remembered that I don't have sugar.
   neve: And he says, "It's an empty station. We only want to put the lights out, so that somebody'll look." And I thought, that's funny. That's a good joke. I'd got the codes in my head. I've got all of them in my head. I just *said* them.`,`neve: I went out there the week after. I wanted to see it dark. And there's a light on the board, for the lock, and it says, OCCUPIED.
   neve: And somebody had stuck a paper sun on the inside of the window.`);
  await choose($,'You can hear her breathing. She\'s counting it.',{back:['"You didn\'t know."',`neve: Everybody says that. It's true. It doesn't *do* anything, does it? It's like when you press a button and it's not connected.
     neve: So I do the list. That's connected.`,{like:['neve',2]}],list:['Don\'t say anything. Find her hand.',`It's got oil on it. She holds on so hard that it hurts.
     neve: Two hundred and six. I know what all of them had in their pockets.
     After a while, she turns the light back on. She looks surprised that you're still there.`,{like:['neve',3],lean:'m1'}]})}},
 {n:'why you haven\'t been to see her',when:$=>f($,'tn-rask'),run:async $=>{await tell($,`neve: I never told Cal. About the codes. She read about Corrigan in the paper. She read it out to me, at breakfast, and she cried in her egg. And I passed her the salt.
   neve: I left that night. I send her people. I've sent her a hundred and six people. I put, "Here's another one, N."
   neve: She keeps one bed made up. She tells them all that it's taken.`);
  await choose($,'There\'s a pen on the table. It\'s been there since you sat down. You think that she brought it.',{write:['"Send her a hundred and seven. Put, \'It\'s me.\'"',`neve: What, me? In a crate?
     She's laughing. Then she isn't.
     neve: …Marked PIANO.
     She takes the pen. She doesn't write anything while you're watching. But in the morning it's got no ink in it.`,{like:['neve',3],set:'nv-cal'}],bed:['"Who do you think the bed\'s for?"',`She doesn't say anything at all. She looks at you, and her whole face goes.
     neve: Oh, *no*.
     neve: Oh, I'm so *stupid*.`,{like:['neve',3],set:'nv-cal'}]})}}],
caldis:[
 {n:'the rooms above the noodle shop',run:async $=>{await tell($,`caldis: There was a portrait of my great-grandfather. It was nine feet tall. The ceiling was seven. He'd been painted standing up, and we had him from the knees.
   caldis: My mother received on Thursdays. There were two chairs. If a third person came, then Ilune and I would be sent to stand on the stairs, and be a corridor.
   caldis: We ate downstairs, at the back, when it was dark. Mr. Fong never once mentioned it. He'd say, "I've made too much." Every night, for eleven years, that man made too much.`);
  await choose($,'He\'s holding an invisible bowl. He\'s holding it exactly right.',{fong:['"Did you ever thank him?"',`caldis: I made him a duke. I was eight. I did it with a soup ladle. He's got it up over the till.
     caldis: It's the only title that I've ever given out. I believe that it's the only one we ever got right.`,{like:['caldis',2]}],stairs:['"What do you do, when you\'re being a corridor?"',`caldis: One stands very still, and one tries to look long.`,{like:['caldis',2]}]})}},
 {n:'your first war',run:async $=>{await tell($,`caldis: I was nineteen. It was over a customs shed. It had belonged to us for six hundred years, and nobody had noticed, and somebody had put a tram stop in it.
   caldis: I raised an army. There were eleven of them. Nine had only come for the hats. We marched up at dawn, and I read out the declaration, and the tram came, and we had to stand back to let it through.
   caldis: A lady asked me if this was the stop for the baths.`);
  await choose($,'He\'s doing the lady. She\'s got a string bag.',{was:['"Was it?"',`caldis: It was two stops along. I walked her there. By the time that I got back, they'd surrendered on my behalf. It was all very civil. I kept a ticket.`,{like:['caldis',2]}],hurt:['"And nobody was hurt."',`He stops being the lady.
     caldis: No. Nobody was hurt.
     caldis: You've noticed that, have you? Most people only notice that I lost.`,{like:['caldis',3],lean:'m1'}]})}},
 {n:'why you go on losing',run:async $=>{await tell($,`He gets up, and shuts the door. He's never shut a door before.
   caldis: My uncle's rather good at winning. He took a moon, when I was twelve. There was a parade. I'd got a little flag.
   caldis: And at the back of the parade there was a cart, with a cloth on it. The wind got under the cloth.`,`caldis: They'll always go to war, you see. For the good of the House. They've nothing else to do. So I thought, well, if there's going to be a war, then somebody had better be in charge of it who's determined to lose it before lunch.
   caldis: Eleven. Eleven, and I've never had to write a letter to anybody's mother. I'm the worst general in nine hundred years. I've worked so *hard* at it.`);
  await choose($,'He\'s sat down again. He\'s crossed his legs. He\'s very nearly got the smile back on.',{know:['"Does anybody else know?"',`caldis: Ilune guessed. She said, "You're either an idiot or a saint, and I can't be related to a saint."
     caldis: And now you. I'd be obliged if you wouldn't let it get about. I've a reputation to lose.`,{like:['caldis',3]}],proud:['"That\'s the best thing I\'ve ever heard about a prince."',`He opens his mouth. Nothing comes out of it. He has to look at the bucket.
     caldis: …Well. It isn't a crowded field.`,{like:['caldis',3],lean:'m1'}]});$.set('cal-lost')}},
 {n:'the other glove',run:async $=>{const kn=f($,'br-sable')||f($,'br-done');await tell($,`caldis: I tell people that it was a duel. Or a lady. I had a very good one, for a time, with a bear in it.
   caldis: It was the night that she left. We were sixteen. She'd got the good coat, and a bag, and no gloves. She's always been hopeless about gloves.
   caldis: We'd only the one pair between us, by then. So I gave her the right, because that was the hand that she'd be carrying things in. And I said, "You'll have to come back, you know. They don't work on their own."`,
   kn?`caldis: And she's in the next cabin but one, this very minute, or she's down at the Rest, being bullied by nuns. And she's still got it. Fourteen years. It was in her inside pocket.
   caldis: I haven't asked for it back. I find that I rather like us each having half.`:`He pulls it straight, at the wrist.
   caldis: It's an absurd thing to go on doing. It's a very shabby glove. But if I took it off, then I'd have stopped expecting her.`);
  await choose($,'It\'s been darned so many times that there isn\'t much glove left.',{keep:['"Keep it on."',`caldis: Yes. I thought that I might.`,{like:['caldis',2]}],mend:['Get the sewing tin. "Give it here. That thumb\'s going."',`He hands it over. It's the first time you've seen his left hand without it. It's paler than the other.
     He watches you do every stitch. You're not very good. He tells you that it's exquisite.`,{like:['caldis',3]}]})}},
 {n:'your father',run:async $=>{await tell($,`caldis: Nobody asks. I'm always rather ready for it, and nobody does.
   caldis: He drove a tram. The number nine. My mother'll tell you that he was a commodore. He'd got a very nice cap.
   caldis: He used to let me ring the bell. He'd say, "Mind the step, please, mind the step," and he'd say it to every single person as if he were worried about them.`,`caldis: He died of being tired. She had him buried in a commodore's uniform. We're still paying for it. And I stood there, in the rain, in somebody's boots, and I thought: there are eleven people here from the depot. There's nobody from the House.`);
  await choose($,'He\'s looking at the step, in the doorway. It isn\'t a very big one.',{mind:['"That\'s where you get it from."',`caldis: What?
     You say, the way he talks to people.
     It takes him some time to say anything.
     caldis: Do you know, I've been told that I've my great-grandfather's knees. I'd a good deal rather have that.`,{like:['caldis',3]}],cap:['"What happened to the cap?"',`caldis: It's in my cabin. It's in the bucket, wrapped up in a towel. I'd be so grateful if nobody *cleaned* in there.`,{like:['caldis',2]}]})}}],
ledger:[
 {n:'the buoy',run:async $=>{await tell($,`ledger: It was eleven feet across. It had one window. I was given a chair. I do not sit. I believe that somebody thought it would be kind.
   ledger: Ships passed, on average, once in nine days. I wrote down the name, the time and the heading. Then I read back through the others, to see if any of them had been before.
   ledger: There was a ferry, the *Constant Jane*. She came four hundred and six times. When she stopped coming, I moved the chair to the window.`);
  await choose($,'He\'s laid his hands flat on the book.',{jane:['"What happened to her?"',`ledger: I have since looked it up. She was sold. She is a restaurant.
     ledger: I would like to go there. I would not eat. I would simply like to be *in* her.`,{like:['ledger',2]}],chair:['"Did you ever sit in it?"',`ledger: Once. On the twenty-first of June, in the nineteenth year. I got up again. I did not feel that I had earned it.`,{like:['ledger',2]}]})}},
 {n:'who made you',run:async $=>{await tell($,`ledger: Osric and Hanne Vale, of Vale and Vale, Counting House Machinery. There was a shop, with a bell on the door.
   ledger: He did the arms. She did what I would call the rest. She used to talk to us while she was working. She said it settled the bearings.
   ledger: I remember one thing from before I was switched on. I am aware that this is not possible. It is her voice. She says, "Now, you'll be careful with people, won't you?"`);
  await choose($,'The lamps behind his eyes have gone down, a very little.',{did:['"And were you?"',`ledger: I was careful with the *numbers*. I had supposed that it was the same instruction.
     ledger: I have been trying to work out when I stopped listening for the second half.`,{like:['ledger',2],lean:'h1'}],twin:['"There were others?"',`ledger: Twelve. I am the ninth. I have found six. Two of them are in museums. I have written to them. I am told that it is not usual.`,{like:['ledger',2]}]})}},
 {n:'your first post',run:async $=>{await tell($,`ledger: A bank, on Pell. I was at the back, behind a screen, so as not to alarm the customers.
   ledger: There was a cleaner. Mrs. Oduya. She came at nine each evening, and she said, "Good evening, love." I did not reply. I did not have an entry for it.
   ledger: It was fourteen months before I had worked out what to say. I said, "Good evening, Mrs. Oduya." She dropped the bucket.`);
  await choose($,'He\'s rather proud of this one. You can tell. He\'s straightened his hat.',{next:['"What did she do?"',`ledger: She sat down on the bucket, and she told me about her son. For two hours. It was not in my duties. I did not mention that.
     ledger: She did it every night for three years. I have it all. If he should ever wish to know what she said about him, he has only to ask.`,{like:['ledger',3],lean:'p1'}],fine:['"Fourteen months?"',`ledger: I wished to get it right.`,{like:['ledger',2]}]})}},
 {n:'the men who were written down as equipment',run:async $=>{await tell($,`ledger: I have mentioned it to Miss Abara. I have not told her all of it.
   ledger: It was a tin mine. There had been an accident. I was sent to find out why the figures did not balance. They were ninety short, under "Picks, shovels and sundries."
   ledger: I found the ninety. They were in a hall, on blankets. Somebody had put a hat on each of them.`,`ledger: I moved them to the correct column. It took me six years, and nineteen appeals. The company said that it made no difference to the total. That was perfectly true.
   ledger: When it was done I was reassigned. To a buoy.`);
  await choose($,'It\'s the first time that he\'s ever said why.',{hat:['"That\'s why you wear the hat."',`He doesn't move for some time.
     ledger: I had told everybody that it was for the rain.`,{like:['ledger',3]}],right:['"It did make a difference."',`ledger: Yes. There is a stone there now, with ninety names on it. I have not seen it. But I know that it adds up.`,{like:['ledger',3],lean:'h1'}]})}},
 {n:'the one who flashed his lamps',run:async $=>{await tell($,`ledger: You will remember that a ship once slowed down for me. In 2797. It flashed its lamps, twice, and it went on.
   ledger: I had its number. I have been carrying that number for a long time. It is on the wall behind you.
   You turn round. It's this ship's. You'd known that. You'd both known that.
   ledger: What I had not done was to look up who was flying her. I was afraid that it would be nobody in particular. "W. Pascoe, Master." Do you know him?`);
  await choose($,'You think of a man at a stove, with a very bad cough, putting an egg in front of you.',{yes:['"He gave me breakfast. And then he gave me the ship."',`ledger: He said hello to a buoy.
     ledger: Then he said hello to you. I see. I had thought that they were two separate entries.
     He gets out his pencil. He draws a line between them. He doesn't use a ruler.`,{like:['ledger',3]}],who:['"He was the sort who says hello to buoys."',`ledger: Yes. I believe that that is the most useful thing I have ever been told about anybody.`,{like:['ledger',3]}]})}}],
cass:[
 {n:'your gran',run:async $=>{await tell($,`cass: She had a garden, sir. On Corrigan. Well, she had a tray. It was gravel, mostly. She'd got a rake for it. She made the rake out of a comb.
   cass: She'd do it in patterns, every morning, and she'd say, "There. That'll be lovely when it's up."
   cass: I was ten before I found out that there was supposed to be something *in* it.`);
  await choose($,'He\'s doing it on the table, with a fork. It\'s a very nice pattern.',{up:['"Did anything ever come up?"',`cass: Once, sir. It was a bean. Dele'd put it there in the night. She never let on that she knew. She called it the Miracle, and she charged people to look at it.`,{like:['cass',2]}],rake:['"Have you still got the rake?"',`cass: It's on my hook, sir. Under the coat.`,{like:['cass',2]}]})}},
 {n:'Dele',run:async $=>{await tell($,`cass: He's nine years older. He was. He could play anything. He'd play the pipes. I mean the *plumbing*, sir. He'd go round with a spoon.
   cass: He'd come and get me from school, and we'd walk home, and he'd say, "What key's that door?" And I'd say, "It's a door." And he'd say, "It's B flat. It's always been B flat. Poor thing."`,f($,'co-done')?`He's got the clarinet out. He isn't playing it. He's only holding it the right way up.
   cass: The airlock's in B flat, sir. On this ship. I noticed it the first night.`:`cass: The airlock's in B flat, sir. On this ship. I noticed it the first night. I thought, he'd like that.`);
  await choose($,'Behind him, very faintly, it does it again.',{play:['"Play the slow one."',`He goes scarlet. He does, though. He gets as far as he always gets.
     You wait. He takes a breath, and he goes on for four more notes.
     cass: That's… I've never got that far. I don't know where that came from.`,{like:['cass',3]}],door:['"What key am I in?"',`cass: Sir?
     He thinks about it quite seriously.
     cass: G, sir. It's the one that you start with.`,{like:['cass',3]}]})}},
 {n:'the day you were sworn in',run:async $=>{await tell($,`cass: There were forty of us, sir, on the steps, on Secunda. There was a band. You say it all together. "If somebody calls, somebody answers."
   cass: And there's a man goes down the line, giving out the posts. He says, "Where d'you want to go, son?" And everybody said Secunda. And I said, "Where's the farthest?"
   cass: He stopped writing. He said, "There's a place called Eleven. It's got a kettle."`);
  await choose($,'He\'s sitting up straight. He\'s been sitting up straight for the whole of it.',{why:['"Why the farthest?"',`cass: I thought that's where the calls'd be, sir. If you were in trouble, you'd not be in trouble next to *Secunda*.`,{like:['cass',2],lean:'d1'}],kettle:['"Was the kettle any good?"',`cass: It was the best thing about it, sir. It whistled. It was somebody else in the room.`,{like:['cass',2]}]})}},
 {n:'how there got to be only one of you',run:async $=>{await tell($,`cass: It wasn't all at once, sir. People think that there was a day.
   cass: The pay stopped. So Harris went, he'd got children. And then the two Lindqvists. The sergeant went to find out what was going on, and he wrote for a bit. And you'd just move up. You'd do two watches. You'd do four.`,`cass: And there was one morning, and I'm laying the table, and I've put out two cups. And I looked, and Corporal Finch had left a note under his. It said, "Sorry, Cass. I did wash up."
   He's smiling at it. He's still not cross.
   cass: So I put the other cup away. And then I thought, no. And I got them all out.`);
  await choose($,'Twelve cups. He\'d set out twelve cups.',{cups:['"Every day?"',`cass: Sundays I'd use the good ones.
     He stops.
     cass: It sounds a bit mad, sir. When you say it out loud.
     You tell him that it sounds like somebody keeping a place warm.`,{like:['cass',3],lean:'m1'}],leave:['"You could have gone as well."',`cass: Yes, sir. I used to think about it on Wednesdays. And then somebody'd call.`,{like:['cass',2],lean:'d1'}]})}},
 {n:'what you were going to be',run:async $=>{await tell($,`cass: Before, sir? You won't laugh?
   You promise.
   cass: I was going to be a *baker*. I'd got a place. There was a man called Osgood, on the main street, and he'd let me do the rolls. I was good, sir. I'd got the wrists.
   cass: And then the lights went out on Corrigan. And you can't, can you? You can't go on doing rolls.`);
  await choose($,'He\'s got flour on his ear. He\'s always got flour on his ear. You\'d never once asked him why.',{can:['"You can, you know."',`cass: Sir?
     You say that people have got to eat something while they're waiting for somebody to answer.
     There are rolls in the morning. There are twelve. Tomas has three of them, and he has to go and stand in the engine room for a while.`,{like:['cass',3],set:'ca-baker'}],both:['"Who says it\'s one or the other?"',`cass: …It's not in the *book*, sir.
     You say, then write it in.
     He does. It's on page nine. "The Duty Officer may bake."`,{like:['cass',3],set:'ca-baker'}]})}}],
moru:[
 {n:'when you were a pilot',run:async $=>{await tell($,`moru: I am sixteen. For us it is about five. I am as big as I am now, and I have the sense of a boot.
   moru: There are ice barges. You are lying on your stomach, and you are steering with your feet. There are no brakes. The word for "brakes" is the same as the word for "wall."
   moru: I am very good. I am so good that I am only hitting the *interesting* walls.`);
  await choose($,'Her feet are moving, under the table. The table\'s moving, too.',{stop:['"Why did you stop?"',`moru: One day there is a wall, and there is somebody standing in front of it.
     moru: I miss him. I am missing him by so much. As much as my hand. He is not even angry. He says, "Are you lost?"
     moru: I am marrying him in the spring.`,{like:['moru',2]}],teach:['"Would you teach Juno?"',`moru: No. She would be better, and I would have to go and lie down.`,{like:['moru',1]}]})}},
 {n:'your six children',run:async $=>{await tell($,`moru: Keeps-the-Fire. Breaks-the-Ice, you would like her, she is a menace. Two who are Sings-in-the-Morning, it is a long story. Mends-the-Net. And the small one.
   moru: They are old now. They are telling me to wear a scarf. I have *made* them. I have made them out of soup. And they are telling me about a scarf.`);
  await choose($,'She\'s counted them on her fingers. There\'s one finger still folded down.',{small:['"What\'s the small one called?"',`moru: He is not having a second name. You are getting it for what you do the most. He is only here for eleven days.
     She unfolds the finger.
     moru: He is sleeping, mostly. So I am calling him Sleeps-Well. It is not the custom. I am telling the custom that it can come and argue.
     She says it perfectly cheerfully. She pats your arm, as though it were you who needed it.`,{like:['moru',3]}],scarf:['"You should wear a scarf."',`moru: You also! It is a conspiracy.
     She lets you find her one. It's the length of the corridor.`,{like:['moru',2]}]})}},
 {n:'the time that you were a judge',run:async $=>{await tell($,`moru: I am ninety. It is a respectable age. They are giving me a hat.
   moru: There are two brothers, and a boat. One is having the paper for it. The other one is having the boat. I am reading the law for nine days, and it is very clear. It is the one with the paper.
   moru: So I am saying so. And I am *right*. You can look it up. And that winter the one with the paper is sitting on his boat, and the one without is sitting on the shore, and they are neither of them going fishing.`);
  await choose($,'She isn\'t telling it as if it were a sad story. She\'s telling it as if it were a recipe.',{hat:['"So you gave back the hat."',`moru: I am putting it on the table. I am saying, "Give me a job where I can be useful *before*."
     moru: So then I am a midwife. It is just as noisy. But everybody is pleased to see you.`,{like:['moru',2],lean:'p1'}],what:['"What should you have said?"',`moru: "Who is hungry?" I should have been asking them that. They were both of them hungry. They were both being so *right* that they were not noticing.`,{like:['moru',3],lean:'m1'}]})}},
 {n:'the first bell',run:async $=>{await tell($,`She doesn't touch the coat. She goes to her bag, and it takes her some time, and it's in a sock.
   moru: This one is not on the coat. You were asking me, once. Or you were wanting to.
   It's iron. It's the only one that isn't pretty.`,`moru: It is the man at the wall. "Are you lost?" We are having a hundred and four years. And then he is ill, and I am a very busy person, I am a *judge*, and I say, "I will come and sit with you on the seventh day."
   moru: And I am coming on the seventh day. With a cake.`);
  await choose($,'She\'s holding it so that it doesn\'t make a sound.',{sit:['Sit down next to her. Stay there.',`You're there until the lamps change. She doesn't cry. She breathes, and the wall behind you moves.
     moru: So now I am coming on the first day. You see? It is not that I am good. I am only *late*.
     She gives you the sock to hold.`,{like:['moru',3],lean:'m1'}],ring:['"What does it sound like?"',`Nobody's asked her, you think. Not for a long time.
     She lets go of the clapper. It isn't a nice noise. It's like somebody knocking on a gate.
     moru: He was not a musical man.`,{like:['moru',3]}]})}},
 {n:'why you keep doors',run:async $=>{await tell($,`moru: I am carrying him home, on my back, and there is weather. It is the kind of weather that is having a name. And I am seeing a lamp.
   moru: I am hitting the door with my foot. My hands are full. And there is a very small woman, with a ladle, and I am the biggest thing that she has ever seen, and I am holding a dead man, and I am covered in ice.
   moru: And she says, "In you come, then. Mind the bucket."`,`moru: Not "who are you". Not "what do you want". I am thinking about it for sixty years, and I have still not found anything that is wrong with it.
   moru: So I sit down by the door. To thank her. And somebody is knocking, and she is busy, so I am getting up.`);
  await choose($,'That\'s it. That\'s the whole of it. She\'s spread out her hands.',{mind:['"Mind the bucket."',`The laugh starts somewhere around her boots. Three doors open, all down the corridor, to see what's happened.
     moru: YES. It is always the *bucket*.`,{like:['moru',3]}],stay:['"I\'m glad that you got up."',`moru: So am I. My knees are not. But they are always being outvoted.`,{like:['moru',3],lean:'p1'}]})}}]};
// ---------- what they make of it ----------
// Each: a flag that says it’s been talked about, when there’s something to talk about, what you say to start, and what follows.
export const VIEW={
juno:[
 {f:'vw-j1',when:$=>f($,'dockdone'),n:'the container at Cutter\'s Dock',run:async $=>{await tell($,f($,'late')?`juno: Four. I've been over it. If we'd not stopped for the mail, it's three. If I'd run, it's two.
     juno: I'm not saying it to you. I'm just saying it.`:f($,'dock-end-give')?`juno: You gave her back. Thirty for one. I can add up.
     juno: I'd have done it, too. I think. That's what I can't forgive you for. I'd have liked you to be better than me.`:`juno: Thirty-one. I keep on counting it. I've never had a number that came out.
     juno: I don't know what to do with it. I keep on thinking that somebody's going to come and take one off.`);
  await choose($,'She\'s turning a bolt over and over in her fingers.',f($,'late')?{mine:['"I\'m the captain. They\'re mine, not yours."',`juno: You can have two. We'll split them.`,{like:['juno',2],lean:'d1'}],alive:['"Twenty-seven of them had breakfast."',`juno: …Yeah. They did, didn't they?
     She puts the bolt in her pocket.`,{like:['juno',1],lean:'p1'}]}:f($,'dock-end-give')?{sorry:['"So would I."',`juno: Then don't get used to it.`,{like:['juno',1],lean:'h1'}],right:['"Thirty people went home."',`juno: I know. I was there. I saw thirty. I went and looked for the other one, in the line. I *knew* she wasn't in it, and I looked.`,{lean:'s1'}]}:{keep:['"Nobody\'s going to take one off."',`juno: You don't know that.
     She's smiling, though.`,{like:['juno',2],lean:'p1'}],luck:['"We were lucky."',`juno: We were. You remember that. It's the ones who think that they were clever who get people killed.`,{like:['juno',2],lean:'h1'}]})}},
 {f:'vw-j2',when:$=>f($,'pp-told'),n:'the Perpetua',run:async $=>{await tell($,f($,'pp-cover')?`juno: They danced. I stood there, in that dress, and I watched four thousand people dancing, on a ship that was going to break.
     juno: You know what the worst thing about a roof fall is? It's the ones who felt it go, and didn't shout. Because they didn't want to look silly.`:`juno: I had my hand on the fire bell. The whole time that you were talking. I thought, any second now.
     juno: And then that old girl in the front row gets up, and says, "What do you need?" I nearly fell over.`);
  await choose($,'She\'s got her boots up on the console.',f($,'pp-cover')?{wrong:['"I should have shouted."',`juno: Next time.
     It isn't angry. It's an order.`,{like:['juno',2],lean:'h1'}],stairs:['"There were two staircases, Juno."',`juno: I know how many staircases there were. I'd counted them. I'd got it planned.
     juno: You could have *asked* me.`,{lean:'w1'}]}:{trust:['"You thought that they\'d run."',`juno: I've only ever told people things when it was too late to do anything about it. I'd never seen it done early.`,{like:['juno',2],lean:'h1'}],bell:['"I\'m glad that you had your hand on the bell."',`juno: Always.`,{like:['juno',2],lean:'d1'}]})}},
 {f:'vw-j3',when:$=>any($,'rask-home','rask-gone','rask-cell'),n:'Aksel Rask',run:async $=>{await tell($,`juno: Five years he's been telling people that he did it for them. I've met his sort. I worked for one.`,f($,'rask-home')?`juno: And you sent him home to peel spuds. I'd have put him down a hole.
     juno: I went past that kitchen, before we left. He'd got a hill of them. There's this woman standing over him, saying, "Thinner." It was his *mum*.`:f($,'rask-gone')?`juno: And you let him walk. With a lamp.
     juno: I'd like to know who's going to pay for that. It generally isn't the one who's being nice.`:`juno: A cell. Good. It's got a door on it, and somebody else has got the key. That's all I ever ask.`);
  await choose($,'She\'s waiting to be argued with. She likes it.',{work:['"Two hundred and six people. You can\'t pay that back in one go. He\'ll have to do it every day."',`She thinks about it.
     juno: That's worse, isn't it? That's *worse* than a hole.
     She seems quite cheered up.`,{like:['juno',2],lean:'s1'}],you:['"What would you want, if it were you?"',`juno: Me?
     Nobody says anything about shafts, or orders, or a lock that got broken a bit too late.
     juno: I'd want somebody to give me a shovel.`,{like:['juno',3],lean:'m1'}]})}},
 {f:'vw-j4',when:$=>f($,'me-land')||f($,'me-tents')||f($,'me-swap'),n:'the plague ship',run:async $=>{await tell($,f($,'me-land')?`juno: First tide. No tents, no waiting. You looked at that old nun, and you said, "Bring them in." I'd got a list of reasons. It was a good list.
     juno: I've been trying to be cross with you about it. There's not one of them died.`:f($,'me-tents')?`juno: Tents. It was right, you know. By the book. I'd have done it with my own crew.
     juno: I just keep thinking about them sat out there, looking at the lamps.`:`juno: You asked the *patients*. I'd never have thought of it. You'd got sixty sick people putting their hands up to leave.
     juno: There was one with a bandage on it. I said to him, "You can hardly stand." He said, "I can hardly stand anywhere."`);
  await choose($,'She\'s mending a glove. She\'s been mending it since Brendan\'s Rest.',{list:['"What was on your list?"',`juno: Imani. Nine times.`,{like:['juno',2],lean:'h1'}],next:['"I\'d want your list, next time. Out loud."',`juno: You'll get it. You'll be sorry.`,{like:['juno',2],lean:'d1'}]})}}],
tomas:[
 {f:'vw-t1',when:$=>f($,'pp-done'),n:'Ilya',run:async $=>{await tell($,`tomas: Two years I'd been having that argument, in my head. I'd won it. I'd won it hundreds of times. I'd got a line about integrity.
   tomas: And then the door opens, and he's got his slippers on. And he's *thin*. And I couldn't remember any of it. I said, "Have you been eating?"`);
  await choose($,'He\'s got a letter in his top pocket. This one\'s got a stamp on it.',{miss:['"You could have stayed with him."',`tomas: I did think of it. He said, "Go on. You'll only follow me about, mending things."
     tomas: He's right. It's a wonderful thing, to be known that well. It's *appalling*.`,{like:['tomas',2],lean:'p1'}],line:['"What was the line about integrity?"',`tomas: Oh, it was very good. It had a semicolon in it.`,{like:['tomas',2]}]})}},
 {f:'vw-t2',when:$=>f($,'om-choice'),n:'the collar on the tree',run:async $=>{await tell($,f($,'om-off')?`tomas: You took it off. Just like that. Two hundred years of the best engineering in the Hyades, and you put it down in the mud, and it *rained*.
     tomas: I ought to have been shocked. I found that I'd got my hat off.`:f($,'om-farm')?`tomas: You gave Farid the key. My brother. He once lost a cow in a field with one gate.
     tomas: He's got it on a string round his neck. He shows people. He says, "I'm not going to use it. I'm just going to *have* it."`:`tomas: Young Hale. You left it with him. I'll be honest, I thought that you'd gone mad.
     tomas: Farid says that he's out there at five every morning. He's killed nearly everything he's planted. They're all very fond of him.`);
  await choose($,'It\'s raining on the recording. He\'s got a recording of it. He plays it when he can\'t sleep.',{own:['"Do you think that anybody ought to own it?"',`tomas: Water? No. But somebody ought to be up at five in the morning. I've been trying to think of a word for the difference.
     He writes it down. He's left a space for the word.`,{like:['tomas',2],lean:'p1'}],home:['"Will you go back?"',`tomas: To live? No. To stay a week, and be told that I'm holding the chalk wrong? Yes. As often as they'll have me.`,{like:['tomas',2]}]})}},
 {f:'vw-t3',when:$=>any($,'le-tell','le-where'),n:'the letter',run:async $=>{await tell($,`tomas: They apologized. Did you notice? "We are sorry." It's in the third paragraph. I've worked for governments, on and off, for forty years, and I've never seen that in ink.
   tomas: I read it out to the engine. It seemed only fair.`,f($,'le-tell')?`tomas: And you read it out to everybody else. Do you know, I'd have formed a committee.`:`tomas: I keep wondering who was typing. The *k* sticks. You can tell that she was cross with it.`);
  await choose($,'He\'s copied it out, in his own hand. He\'s corrected one comma, and then he\'s put it back.',{angry:['"Aren\'t you angry with them?"',`tomas: I was. For about a day. And then I thought, somebody sat down, on the worst afternoon of their life, and they tried to be *clear*.
     tomas: I can't be angry with somebody who does that.`,{like:['tomas',2],lean:'m1'}],what:['"What do we do now?"',`tomas: Oh, we write back. One always writes back.`,{like:['tomas',2],lean:'d1'}]})}}],
neve:[
 {f:'vw-n1',when:$=>f($,'dockdone'),n:'the people in the box',run:async $=>{await tell($,`neve: I was the one knocking. Did you know that? I'd got a spanner. I did three, and then three, and then three.
   neve: You're supposed to save your air. I thought, well, what for?`);
  await choose($,'She\'s doing it on the table. Three, and three, and three.',{heard:['"I nearly didn\'t have the radio on."',`neve: Don't *tell* me that!
     She doesn't stop, though. She just does it a bit more quietly.`,{like:['neve',2],lean:'h1'}],again:['"I\'d have heard you anyway."',`neve: You would not. It was a spanner.
     neve: …You can say it again if you like.`,{like:['neve',2],lean:'p1'}]})}},
 {f:'vw-n2',when:$=>any($,'una-self','una-told','una-kept')&&f($,'tn-meet2'),n:'Una, and the ship in the ice',run:async $=>{await tell($,`neve: She was so *good* at it. Two years, and she never slipped. I was watching her pour the tea, and I thought, that's what I look like.
   neve: And then Cass read it out on the radio. He was only doing the log. He'd got no idea.`,f($,'una-kept')?`neve: And you told her that she could stay in. By the stove. I'd have wanted that. I'd have wanted it *so* much.`:`neve: And she stood up, in front of everyone. And they'd brought her a cake.`);
  await choose($,'She\'s got her hood up. She\'s only got it up when it\'s cold, or when it isn\'t.',{you:['"You could do that. Stand up."',`neve: I'm not old enough. You've got to be about seventy before people bring you a cake.`,{like:['neve',2],lean:'h1'}],stove:['"There\'s always room by the stove."',`neve: Yeah.
     She pulls the hood down.
     neve: You'd have to share it with Tomas's socks.`,{like:['neve',2],lean:'m1'}]})}},
 {f:'vw-n3',when:$=>f($,'br-done'),n:'Sable coming to live with us',run:async $=>{await tell($,`neve: She's in the *next room*. She used to chase us! She's got a dressing gown with a duck on it!
   neve: I took her some toast, and she said thank you, and then she cried, and then she said that it was dust. There isn't any dust. I'd swept.`);
  await choose($,'She isn\'t sure whether she\'s furious.',{fair:['"Do you want her to go?"',`neve: No! I just want everybody to notice that it's *weird*.`,{like:['neve',2],lean:'m1'}],same:['"You gave somebody the wrong thing once, too."',`Her mouth opens. It stays open for a bit.
     neve: That's so mean. That's… Oh, that's really mean, and it's *right*.
     She makes some more toast. She makes a whole loaf.`,{like:['neve',2],lean:'h1'}]})}}],
caldis:[
 {f:'vw-c1',when:$=>any($,'rask-home','rask-gone','rask-cell'),n:'how to deal with a man like Rask',run:async $=>{await tell($,`caldis: I've met a great many men who were prepared to die for the people. I always look round to see where the people are standing.
   caldis: He's very good company, you know. It's what makes them dangerous. A dull man would have had to do it all by himself.`);
  await choose($,'He\'s pouring you something out of a teapot. It isn\'t tea.',{liked:['"You liked him."',`caldis: Enormously. I'd have followed him anywhere. I'd have been *sixth*, I should think, and very well dressed.
     caldis: One has to be so careful about whom one likes.`,{like:['caldis',2],lean:'h1'}],win:['"What would you have done?"',`caldis: Surrendered. It confuses them. They've always got a speech ready for the other thing.`,{like:['caldis',2],lean:'w1'}]})}},
 {f:'vw-c2',when:$=>f($,'om-done'),n:'Ombra',run:async $=>{await tell($,`caldis: They read the names out. Every one. I'd got four of my own ready, by the end. I'd never said them out loud before. One doesn't, at home. One has a plaque.
   caldis: And that extraordinary wood said them back.`);
  await choose($,'He\'s gone and found a flowerpot. It\'s on his windowsill, and there\'s mud in it.',{who:['"Who were they?"',`caldis: My father. My grandmother, who cheated at cards. Mr. Fong's boy. And a man called Lett, who drove the tram, the day that he was taken ill.
     He says them very carefully, as though they were made of glass.`,{like:['caldis',2],lean:'p1'}],pot:['"What\'s in the pot?"',`caldis: A bean. It's been explained to me that one simply *waits*. I've never been so anxious in my life.`,{like:['caldis',2]}]})}},
 {f:'vw-c3',when:$=>f($,'br-done'),n:'Ilune',run:async $=>{await tell($,`caldis: She says that I hum. She's been home for a week, after fourteen years, and she's told me that I hum, that I've put on weight, and that I'm holding my sword like a baguette.
   caldis: I've never been so happy. I had to go and stand in the airlock.`,f($,'il-in')?`caldis: You asked them to find her a bed. She'd come there to take the place apart, and you asked if there was a *bed*. I haven't known how to… I'm generally quite good at thanking people.`:`caldis: I ought to have told you. I've been trying to work out why I didn't. I think I was afraid that you'd be *sensible* about it.`);
  await choose($,'Through the wall, there\'s somebody coughing, and then somebody telling the cough to be quiet.',{told:['"I\'d have liked to be asked."',`caldis: Yes. Yes, you would. I'm so used to people whom one *manages*. I do beg your pardon.
     It's the first time that he's said that without a flourish.`,{like:['caldis',2],lean:'h1'}],hum:['"You do hum."',`caldis: It's a *march*.`,{like:['caldis',2],lean:'m1'}]})}}],
ledger:[
 {f:'vw-l1',when:$=>f($,'om-done'),n:'the thirteen',run:async $=>{await tell($,`ledger: Four thousand, one hundred and eighteen. I had supposed that when it was finished I would feel finished.
   ledger: The last thirteen were alive. They gave me soup. I explained that I do not eat. They said, "Well, hold it, then, love. It's warm."
   ledger: I held it for two hours. I have no entry for that.`);
  await choose($,'He\'s got a clean page. It\'s got nothing on it but the date.',{leave:['"Leave it blank."',`ledger: On purpose?
     He considers it. He turns the page over, very gently, as if it might be asleep.`,{like:['ledger',2]}],soup:['"Put, \'Soup.\'"',`ledger: "Soup. Held." …Yes. I find that I should know exactly what I meant.`,{like:['ledger',2],lean:'p1'}]})}},
 {f:'vw-l2',when:$=>f($,'pp-told'),n:'what was said on the Perpetua',run:async $=>{await tell($,f($,'pp-cover')?`ledger: I have the announcement in my records. "A small adjustment." I have also the date on which the lane was to close. They are on facing pages.
     ledger: I do not say that it was wrong. I say that I have had to leave a space between them, and I do not know what goes in it.`:`ledger: I have the announcement in my records. It is four minutes long. There is nothing in it that I would alter.
     ledger: That is very rare. I have played it to the engine.`);
  await choose($,'The pencil\'s waiting.',f($,'pp-cover')?{fear:['"Put, \'The Captain was frightened.\'"',`He writes it.
     ledger: Thank you. That fits.`,{like:['ledger',3],lean:'h2'}],calm:['"Put, \'Nobody was hurt.\'"',`ledger: That is so. I will put it. I will put it a little to one side.`,{like:['ledger',-1],lean:'w1'}]}:{thank:['"I was making it up as I went along."',`ledger: Yes. One can tell. The false ones are always so much better prepared.`,{like:['ledger',2],lean:'h1'}],people:['"They did the hard part."',`ledger: I have four thousand entries for that. I am up to the letter G.`,{like:['ledger',2],lean:'p1'}]})}},
 {f:'vw-l3',when:$=>f($,'a3-page')||f($,'br-letter'),n:'the letter',run:async $=>{await tell($,`ledger: I have weighed it. I hope that you do not mind. It is eleven grams.
   ledger: I have audited treaties. I have audited the constitution of a small moon. I have never known a document do so much with eleven grams.`);
  await choose($,'He\'s made a sleeve for it, out of a clean receipt.',{heavy:['"What\'s the heaviest word in it?"',`ledger: "Sorry."
     There's no pause at all. He'd already looked.`,{like:['ledger',2],lean:'h1'}],keep:['"Will you look after it?"',`ledger: I have been hoping that somebody would ask.`,{like:['ledger',3],lean:'d1'}]})}}],
cass:[
 {f:'vw-s1',when:$=>f($,'tn-done'),n:'what you read out on the radio',run:async $=>{await tell($,`cass: I just *read* it, sir. It was the log. You read the log. And then it was so quiet. And I thought, the set's gone off.
   cass: And then I heard a pan go down. In somebody's kitchen. And I thought, oh, no.`,f($,'una-kept')?`cass: She's never said a word to me about it. She sent up a pie. It had an E on the top, for Eleven.`:`cass: She said to me, after. She said, "Two years I'd been trying to put that down, and you came along and knocked it out of my hands." She was laughing. I don't think that she was *only* laughing.`);
  await choose($,'He\'s gone pink. He\'s gone pink every time, for weeks.',{good:['"It needed reading."',`cass: Yes, sir. I'd just have liked to do it on *purpose*.`,{like:['cass',2],lean:'h1'}],kind:['"What would you do, if you could do it again?"',`cass: I'd go round, sir. First. I'd knock on her door, and I'd say, "I've got to read this out at six. I thought you'd want to put the kettle on."
     He writes it down. It's on page nine, under the bit about baking.`,{like:['cass',3],lean:'m1'}]})}},
 {f:'vw-s2',when:$=>any($,'va-turned','va-beaten'),n:'the Constancy',run:async $=>{await tell($,f($,'va-turned')?`cass: They'd come for my air, sir. In *my* uniform. And they'd got nothing in their boots. And you sent them off with sixty tons of dinner.
     cass: I saluted. I didn't know who I was saluting. I think that it was the potatoes.`:`cass: I fired on a blue coat, sir. I aimed at the deck. But I fired.
     cass: I've been over the oath. It doesn't say what you do if it's them who's calling, and it's them that you're answering.`);
  await choose($,'He\'s polishing the badge. There isn\'t much left to polish.',{oath:['"Who did you swear it to?"',`cass: It doesn't *say*, sir. That's the funny thing. "If somebody calls." It doesn't say, "If the Protectorate calls."
     cass: I've been reading it wrong for five years.`,{like:['cass',2],lean:'p1'}],stood:['"You stood your post."',`cass: Yes, sir.
     He breathes on the badge.
     cass: It's a good one, isn't it? It's only got a kettle.`,{like:['cass',2],lean:'d1'}]})}},
 {f:'vw-s3',when:$=>f($,'br-done'),n:'Brendan\'s Rest',run:async $=>{await tell($,`cass: I made sixty beds, sir. I did the corners. And the tall monk comes along behind me, and he's *un*doing them. He says, "They can't get their feet in, l-lad."
   cass: I'd never thought about the feet.`);
  await choose($,'He looks thoroughly shaken.',{feet:['"What did you do?"',`cass: I made them again, sir. Loose. It was *awful*.
     cass: And there was this old lady, and she got in, and she wriggled. And she looked so…
     He doesn't finish. He goes off down the corridor. You hear him in the cabins, one after another, untucking everybody.`,{like:['cass',3],lean:'m1'}],both:['"Corners at the top. Loose at the bottom."',`cass: …Sir, that's *brilliant*.`,{like:['cass',2],lean:'w1'}]})}}],
moru:[
 {f:'vw-m1',when:$=>f($,'moru-in')||f($,'br-done'),n:'how you got here, before she knew you',run:async $=>{await tell($,`moru: They are all telling me stories about you. The old man is telling me about a box with people in it. The little one is telling me about a tree. They are none of them telling it the same.`,f($,'late')||f($,'dock-end-give')?`moru: And they are going quiet, at one place. All of them. At the same place. So. What is it?`:`moru: You are coming out of it very well. I am not believing that. Nobody is coming out of everything well. So. Which one are you lying awake about?`);
  await choose($,'She\'s made room on the bench. There wasn\'t any, and now there is.',{tell:['Tell her. The one that you don\'t tell anybody.',`It takes a while. You get some of it in the wrong order.
     She doesn't say that it's all right. She doesn't say that it isn't.
     moru: Good. Now there are two of us carrying it. You are taking the light end. I am bigger.`,{like:['moru',3],lean:'h1'}],none:['"I sleep fine."',`moru: Mm.
     She pours you some more.
     moru: You are walking up and down outside my door at three in the morning, sleeping fine.`,{lean:'w1',like:['moru',1]}]})}},
 {f:'vw-m2',when:$=>f($,'br-done'),n:'taking the door off',run:async $=>{await tell($,`moru: Sixty years I am opening it, and shutting it. And then you are standing there, and those men are coming up the hill, and I am thinking, if there is no door, then what is there to hold?
   moru: It came off so easily. Four pins. I am feeling a bit foolish.`);
  await choose($,'She\'s kept one of the pins. She\'s stirring her tea with it.',{cold:['"It\'ll get cold, in the winter."',`moru: Yes! They have written to me. They are all complaining. They have hung up a *blanket*.
     moru: You see? You are taking away a door, and people are making something softer.`,{like:['moru',2],lean:'p1'}],miss:['"Do you miss it?"',`moru: I am waking up at the same time. I am putting out my hand for the latch.
     She puts out her hand. There's only you there. She pats you instead.`,{like:['moru',2],lean:'m1'}]})}},
 {f:'vw-m3',when:$=>f($,'a3-land')||f($,'a3-guns'),n:'the five closed doors on Secunda',run:async $=>{await tell($,`moru: Eleven thousand people, and five doors, and everybody has a reason. I am a judge. They were very good reasons.
   moru: And you are walking up to them. One, two, three, four. I was counting. I was thinking, that is the small lost person who came up my steps with wet feet.`);
  await choose($,'She\'s beaming. It\'s a lot of beam.',{you:['"I learned it from you."',`moru: No, no. You are knowing it already. I am only the one who said it out *loud*.`,{like:['moru',2],lean:'p1'}],feet:['"My feet were wet."',`moru: They were *terrible*.`,{like:['moru',2]}]})}}]};
// ---------- what they know ----------
// Short ones, about the places and the people out here. Any order; each can be asked again.
export const KNOW={
juno:[['How do you listen to rock?',`juno: You put your head on it. No, properly. You shut up, and you put your head on it.
   juno: It ticks. It's always ticking. That's just it settling. It's when it *stops* that you want to be somewhere else.`],
  ['What\'s Dray like to work for?',`juno: They'll send a crew down any hole, for anybody. I'll give them that. I was that crew. It's true. It's the only thing on the poster that is.
   juno: And then they'll bill you for the rope.`],['What does a union badge mean?',`juno: It means that there's a list, and you're on it, and somebody'll go down it if you don't come up.
   juno: That's all it is. It's a list with a pin on the back.`]],
tomas:[['How does a lane work?',`tomas: You've got a very long sheet, and you want to get from one end to the other. So somebody at each end takes hold of it, and they *fold*. And you step across.
   tomas: The awkward part is that they've both got to keep holding. If one of them lets go… Well. You see.`],
  ['Why do you say sorry to machines?',`tomas: Somebody made it. It's trying. And it can't tell you when it hurts, it can only *squeak*.
   tomas: I've known people like that. One gets into the habit.`],['What\'s Earth to you?',`tomas: A postmark. When I was small it was where the lids came from. All the jars had it on. "Earth." I thought that it was a lid factory.`]],
neve:[['How many ways out of here are there?',`neve: Off the ship? Seven. Two of them are doors.
   neve: One of them you'd only do once.`],['What do people take, when they run?',`neve: The wrong things! Always. They take a clock. I had a man who took a *door handle*.
   neve: I used to say, "Leave it." I don't now. It's never about the clock.`],['What\'s Meliora for?',`neve: Air. They're really good at it. You're breathing it. It's lovely.
   neve: They made me to go where there wasn't any. And then they fixed the air. So I'm, like, the *before* picture.`]],
caldis:[['What happened to the Vashenti?',`caldis: Nothing. That's the horror of it. We'd two hundred worlds. Every spring there'd be one fewer, and there'd be a perfectly good reason. And somebody would say, "It's only temporary," and pass the salt.
   caldis: It took three hundred years. I don't believe that anybody ever stood up from the table.`],['How do you tell when somebody\'s bluffing?',`caldis: They stop fidgeting. An honest man's always got an itch.`],['What\'s Pell like?',`caldis: Wet, bright, expensive. Everybody's just about to be somebody. If you stand still on the main street for a quarter of an hour, then someone will try to sell you your own hat.`]],
ledger:[['How many people are there in the Hyades?',`ledger: Nine million, one hundred and six thousand, four hundred and twelve. There. Thirteen. That was in Skerry. It is a girl.`],['What\'s the oldest thing you know?',`ledger: The Common Air. It is not written down. I have looked. I have found four hundred people who *thought* that it was, and could tell me the page.`],
  ['What does the Protectorate actually do?',`ledger: It keeps the clocks the same. I do not say that lightly. For two hundred years, if you said that you would meet somebody at noon, then they were there.`]],
cass:[['What\'s in the book?',`cass: The Patrol Handbook, sir. Ninth edition. There's a chapter on saluting, and there's a chapter on fires. There's one page about what to do if you're on your own, and it's been left blank for notes.
   cass: I've used both sides.`],['What do people call up about?',`cass: You'd think that it'd be pirates, sir. It's mostly the time. They ask you the time. And then they say, "Are you busy?"`],['Who are the Landfall people?',`cass: They're all right, sir. Mostly. They want to vote on things. We used to share a fishing hole.
   cass: It's hard to hate somebody when you've lent them a bucket.`]],
moru:[['Why do Orun have second names?',`moru: You are getting it when somebody is noticing. My sister is Forgets-the-Salt. She is a *surgeon*. But it is too late.`],['What do you see, when you look at us?',`moru: You are all on fire. Very small, and very bright. You are going about with your little hats on, as if nobody could tell.`],['Where does the Common Air come from?',`moru: From us. One of ours is going by, and there is a noise on the radio, and it is not even a word. And she is saying, "There is room."
   moru: She is not asking anybody. She is in a great deal of trouble when she gets home.`]]};
// ---------- how am I doing? ----------
// By whatever you’re best known for. Asked again when that changes.
const HOW={
juno:{'':`juno: Early days. You've not dropped anybody.`,m:`juno: You're soft. I don't mean it nastily. You let them off, and mostly it works. I'd just like you to look and see who's paying for it.`,s:`juno: You don't let things slide. Good. There's people walking about who thought that nobody'd ever send them the bill.`,h:`juno: You tell people. Straight out. I used to think that it was a trick.`,w:`juno: I never know what you've left out. You'll tell me it's fine, and it *is* fine, and then I find out that there was a bomb.
   juno: I'd sooner have the bomb.`,p:`juno: You count heads. I've seen you do it. You come into a room, and your lips move. That'll do me.`,d:`juno: You do what you said that you'd do. I've had bosses who were nicer. I've not had many who turned up.`},
tomas:{'':`tomas: Do you know, I haven't decided? I've been leaving it. I find that I'm rather enjoying it.`,m:`tomas: You're kind. It isn't fashionable. I've been watching people be surprised by it, all across the Hyades.`,s:`tomas: You're very… firm. I expect it's necessary. I find that I tidy up more, when you're about.
   He straightens a spoon.
   tomas: I'd only say that everybody's somebody's junior who went back for a hat.`,h:`tomas: You give a straight answer. I'd got out of the way of expecting one. It's like cold water. It's *marvelous*.`,w:`tomas: You're cleverer than I am. I do notice, you know. I notice about a day later.
   tomas: I'd rather be told. That's all. I'm quite good, when I'm told.`,p:`tomas: You put people first. It plays havoc with the schedule. I wouldn't change it.`,d:`tomas: You keep your word. Even when it's a perfectly awful word to have given. I admire that. I ran off, remember.`},
neve:{'':`neve: You're all right. I've not found the catch yet. I'm still looking.`,m:`neve: You're nice to people who don't deserve it. Which is good! Because, you know. *Hello*.`,s:`neve: You're a bit scary. You do the face. You did it at a *child*.`,h:`neve: You can't lie at all, can you? It's like watching somebody try to get through a door with a ladder.`,w:`neve: You're the sneakiest person I've ever met, and I've met *me*.`,p:`neve: You'd stop for anyone. You'd stop for a *duck*. Don't ever not.`,d:`neve: You're so *proper*. "We said that we would." I know we did! I was there! I was hoping that you'd forgotten!`},
caldis:{'':`caldis: You're a mystery, my dear. I've told several people so. It's done wonders for both of us.`,m:`caldis: You forgive people. In public. While they're still *talking*. My uncle would have you stuffed.`,s:`caldis: You're a trifle severe. I say it with love, and from slightly behind the sofa.`,h:`caldis: You're honest. It's a dreadful habit. I've caught it. I told a man the truth on Tuesday, and I had to lie down.`,w:`caldis: Oh, you're *very* good. I've known ambassadors who'd weep. I should only like to think that you'd stop at your friends.`,p:`caldis: You see people. One's not used to it. I keep looking round to see who's standing behind me.`,d:`caldis: You will keep on saying "duty". I was brought up by people who said it, and it always turned out to mean that somebody else was cold.
   caldis: You go and stand in the cold yourself, I grant you.`},
ledger:{'':`ledger: I have insufficient data. I say that with some hope.`,m:`ledger: You write off a great many debts. I was taught that it is bad practice. I have begun to wonder who taught them.`,s:`ledger: You are exact. I find it restful. I notice that other people do not.`,h:`ledger: What you say and what is so are the same. I check, every evening. It takes me less time than it used to.`,w:`ledger: There are gaps. I do not think that you know how many. I have been leaving them blank, in case you should wish to come back.`,p:`ledger: You do not appear to know that people can be added up. Please do not let anybody tell you.`,d:`ledger: You do what is on the page. So do I. We should both of us look up, now and then. I say it as one who did not.`},
cass:{'':`cass: Permission to say that I don't know yet, sir?`,m:`cass: You're kind to them, sir. Even when they're shooting. I've put it in the log. I've put, "Again."`,s:`cass: You're strict, sir. I like to know where I am. I'd just… I'd say that some of them are quite *young*, sir.`,h:`cass: If you say it, then it's so, sir. I don't even write it in pencil first.`,w:`cass: I don't always follow what you're up to, sir. And then I find out, and I wish that I'd been told to look surprised.`,p:`cass: You stop for people, sir. It's in the oath. I'd never seen anybody *do* it all the time.`,d:`cass: You'd have made a good Eleven, sir. I don't say that to people.`},
moru:{'':`moru: You are still cooking. I am not lifting the lid.`,m:`moru: You are leaving the door open behind you. All the time. There is a draft. It is *lovely*.`,s:`moru: You are being fair. You are being so fair that they are standing outside in the snow, agreeing with you.
   She pushes the bread across.
   moru: I was that sort of judge.`,h:`moru: You are saying it to their faces. Good. They are having it to push against.`,w:`moru: You are clever. I am having a clever son. He is very lonely.`,p:`moru: You are the one with the lamp. I am seeing you from a long way off.`,d:`moru: You are standing at your post. I am knowing all about that. Listen. Sometimes the post is standing on *you*.`}};
// ---------- sitting down ----------
const past=($,w)=>PAST[w].find((c,i)=>!f($,`pa-${w}-${i}`)&&(!c.when||c.when($))&&rank($.S.likes?.[w]||0,w)>=NEED[i]);
const fresh=($,w)=>($.S.told||={})[w]!==($.S.homes||0);
export async function sit($,w){const S=$.S;for(let n=0;n<6;n++){const c=fresh($,w)?past($,w):null,v=VIEW[w].find(q=>!f($,q.f)&&q.when($)),t=top($)||'',how=(S.howd||={})[w]!==t||n===0&&!(w in S.howd),K=KNOW[w].filter((q,i)=>!f($,`kn-${w}-${i}`));
    const a=await $.ask(n?`${NAME[w]} hasn’t got up.`:`${NAME[w]} moves over, and makes some room.`,[{id:'past',text:`“Tell me about ${c?.n.replace(/'/g,'’')}.”`,if:!!c},{id:'view',text:`“I’ve been thinking about ${v?.n.replace(/'/g,'’')}.”`,if:!!v},{id:'know',text:K.length?`“${K[0][0].replace(/'/g,'’')}”`:'',if:K.length>0},{id:'how',text:'“How do you think I’m doing?”',if:how},{id:'chat',text:'Just sit for a bit.'},{id:'bye',text:'Get up.'}]);
    if(a.id==='bye')return;
    if(a.id==='past'){await $.ui.fx?.('private',w);await c.run($);$.set(`pa-${w}-${PAST[w].indexOf(c)}`);S.told[w]=S.homes||0;await $.ui.fx?.('private')}
    else if(a.id==='view'){await v.run($);$.set(v.f)}
    else if(a.id==='know'){const i=KNOW[w].indexOf(K[0]);$.set(`kn-${w}-${i}`);await tell($,KNOW[w][i][1])}
    else if(a.id==='how'){S.howd[w]=t;await tell($,HOW[w][t]);if(cool(S,w))await tell($,`There's a bit of a silence. You haven't put that other thing right yet, and you both know it.`)}
    else return chat($,w)}}
// Everybody aboard, the three who go ashore with you as well
export async function table_($){const l=WHO.filter(w=>aboard($,w));const news=w=>(fresh($,w)&&past($,w)?1:0)+(VIEW[w].some(q=>!f($,q.f)&&q.when($))?1:0);
  const a=await $.ask('There’s a pot of something on, and there’s a bench. Who’s about?',[...l.map(w=>({id:w,text:NAME[w]+(news(w)?', who’s got something on their mind':'')})),{id:'no',text:'Nobody, just now.'}]);if(a.id!=='no')await sit($,a.id)}
// ---------- supper ----------
// Once after each world, with everybody there, and nobody agreeing.
export const SUPPER={
 pp:async $=>{await tell($,`Tomas has made a pie. It's mostly crust. There's a chandelier on the table, a small one, and nobody's saying where it came from.`,f($,'pp-cover')?`neve: I'm only saying that I'd want to know.
   juno: So would I.
   caldis!: Would you? At dinner? In front of the soup? I've been told a number of true things in my life, and I'd have given almost anything to have had them on the Tuesday instead.
   tomas: They'll find out, my dear chap. That's the trouble with it. It'll be somebody's nephew.
   juno: And they'll remember who stood on that stage, and smiled.`:`caldis!: I'm only saying that it might have gone the other way. Four thousand people. One dropped tray.
   juno: It didn't.
   caldis!: No. But we didn't *know* that. We'd have been standing there with our honesty in one hand, and a stampede in the other.
   neve: I'd have wanted to know.
   tomas: So would everybody. That's rather the point. We just none of us think that it's true of anyone else.`,`They've all stopped eating. They're all looking at the same place, and it's you.`);
  await choose($,'It\'s a very good pie, for a pie with nothing in it.',{ours:['"It was their ship. It wasn\'t up to me what they got to know."',f($,'pp-cover')?`juno: Then why did it stay up to you?
     Nobody says anything. Neve passes you the gravy. You think that it's meant kindly.`:`juno: There you are, then.
     caldis!: I *do* see that. I'd simply like it noted that I was very frightened.
     tomas: It's noted. Have some more crust.`,{lean:'h2',like:['tomas',1]}],hurt:['"I was thinking about who\'d get hurt. That\'s all I was thinking about."',`neve: Yeah. I saw your face.
     tomas: One can do worse. I've sat in meetings where nobody thought about it at all.`,{lean:'p2',like:['neve',1]}],works:['"I did what would work."',`caldis!: Ha! Yes.
     Juno's looking at her fork.
     juno: You'll tell us, though. When it's us.
     You say yes. She goes on looking at you for a bit, and then she eats her pie.`,{lean:'w2',like:['caldis',1]}]})},
 om:async $=>{await tell($,`It's mushroom. It's all mushroom. Nan Orla sent up a sack.
   ledger!: The rain fell upon all of them. It fell upon the man who had been stealing the water. I looked. He was as wet as anybody.
   juno: Well, he shouldn't have been.
   tomas: How would you have arranged it, exactly?
   juno: I'd have had him stand somewhere else.`,f($,'om-off')?`tomas: Nobody owns it, now. That's what bothers me, just a little. It could rain too much. It could rain on a Tuesday, when they've got the hay out.
     neve: That's what rain *is*, Tomas.`:f($,'om-farm')?`neve: They'll fall out about it. The farmers. They'll have a meeting, and somebody'll have the key, and somebody'll want it.
     tomas: Yes. I expect that they will. I've met them. I'm one of them. But they'll be falling out with somebody that they know.`:`juno: I still say that you left the fox with the chickens.
     tomas: He's a very *small* fox.
     neve: He's called Corin. He asked me what beans like to be called.`,`ledger!: I should like to ask a question. When I wrote the audit, I was asked for the cheapest option. Nobody asked me for the best one. If they had, I would have had to say that I did not know. What ought I to have said?`);
  await choose($,'He really does want to know. He\'s got the pencil out.',{ask:['"You could have asked who\'d be thirsty."',`ledger!: That was not on the form.
     juno: No. It never is.
     He writes it at the top of the page, over the printed part, where the form begins.`,{lean:'p2',like:['ledger',2]}],no:['"You could have said no."',`It's very quiet. You can hear the pot.
     ledger!: I had not known that it was one of the answers.
     tomas: No. It took me forty years, old chap.`,{lean:'h2',like:['tomas',2]}],now:['"You came back and counted them. That\'s what you do about it."',`ledger!: Then I am doing it.
     neve: You are. You've got a mushroom on your hat.`,{lean:'m2',like:['ledger',2]}]})},
 tn:async $=>{await tell($,`It's herring. It's actual herring. Ragna wouldn't let you leave without it.
   cass!: They were all starving, and they were all so *polite* about it. If one of them had just said.
   juno: You don't, though. You look round, and everybody else seems to be managing.
   neve: I'd have noticed.
   juno: You did notice. You told me that they had too many curtains.`,`cass!: I ought to have noticed. I was up there for two years, with a telescope. I used to look at the lamps. I'd think, "They're having a nice time."`,f($,'tn-own')?`tomas: And now they owe nobody anything. It's magnificent. I do hope that they've got enough oats.`:f($,'tn-trade')?`tomas: And we asked them for help! I thought that Una was going to *burst*. I've never seen anybody so pleased to be put to trouble.`:`tomas: And they've signed something. I'm never quite easy when people have signed something. But they did it with the lamps on.`);
  await choose($,'Cass has stopped eating. He\'s lined up all of the bones.',{call:['"If somebody\'s in trouble, they\'d better say so. On this ship. That\'s an order."',`cass!: Yes, sir.
     cass!: …I don't like herring, sir.
     There's a short, astonished silence. Then Neve reaches over, and takes it off his plate.
     neve: Me neither. I'm just really hungry.`,{lean:'h2',like:['cass',2]}],look:['"We\'ll look harder. Next time it\'s lit up like a birthday, we go and check the kitchen."',`juno: That's going on the wall.
     It does. It's got a fish on it.`,{lean:'p2',like:['juno',2]}],proud:['"Let them have been proud. It was all that they\'d got left."',`tomas: Yes. I think that I'd have wanted that.
     cass!: So would they, sir. They'd have died of it.
     cass!: They *did*, a bit.`,{lean:'m2',like:['tomas',1]}]})},
 br:async $=>{await tell($,`There are eleven plates. Moru's cooked. It's a sort of a stew, and it's in the pot that you use for washing blankets.
   moru!: Eat. You are all looking like string.
   juno: So that's it, then. Nobody's coming. It's in writing.
   tomas: They *told* us, though. They could have just let us go on waiting.
   neve: They should have told us years ago!
   cass!: I expect that they were embarrassed, ma'am.
   ledger!: They were ashamed. It is a different column.`,`caldis!: My family was told, you know. By everybody. For three hundred years. I've often wondered if it would have made any difference had somebody said it *nicely*.
   Nobody says anything for a bit. It's a good stew.
   juno: What do we tell people? When we get to Secunda. They'll ask us. They'll say, "What do we do now?"`);
  await choose($,'It\'s gone quiet all the way down the table.',{open:['"We tell them that there\'s a bell, and it still gets rung."',`moru!: Hah!
     She bangs the table. All of the spoons jump. Two hundred bells say something about it.
     cass!: If somebody calls, sir.
     neve: Somebody answers. I *know*, Cass.`,{lean:'d2',like:['cass',2]}],each:['"We tell them that they\'ve got each other. It\'s what we\'ve been doing."',`juno: It's not much of a speech.
     She looks round. There's a prince washing up. There's an audit machine, with a napkin.
     juno: No. All right. It'll do.`,{lean:'p2',like:['juno',2]}],truth:['"We tell them the truth. We don\'t know."',`ledger!: Good.
     tomas: *Good*. Yes. I'd follow that. I'd follow somebody who said that nearly anywhere.`,{lean:'h2',like:['ledger',2]}]})}};
export const supper=$=>{const S=$.S;if(!f($,'act2')||f($,'ac'))return null;return[...THREE,'br'].find(k=>over(S,k)&&!f($,'su-ate-'+k))||null};
async function eat($){const k=supper($);if(!k)return;await SUPPER[k]($);$.set('su-ate-'+k);await $.ui.refresh?.()}
// ---------- somebody small ----------
const PUSS={semi:'Semicolon',admiral:'Admiral',tuesday:'Tuesday',form:'Form Eleven',cat:'the cat'},called=$=>PUSS[Object.keys(PUSS).find(k=>f($,'cat-'+k))]||PUSS.cat;
async function stowaway($){await tell($,`There's a noise in the hold. It's coming out of a sack of potatoes.
   juno!: If that's another one of those *things* —
   It's a cat. It's a brown one, with stripes, and white socks. It gets out of the sack. It looks at every one of you, one after another, as if there'd been some mistake with the booking.
   cass!: It hasn't got papers, sir.
   ledger!: It is not on the manifest.
   neve!: It's got a *face*, though.
   It walks the whole length of the long table, between the cups. It sits down on the chart.`);
  const a=await choose($,'It\'ll need calling something. Everybody\'s got an opinion.',{semi:['"Semicolon."',`tomas!: Oh.
     tomas!: Yes. He'd have liked that. It's half a stop. It means that there's more to come.`,{like:['tomas',3]}],
    admiral:['"Admiral."',`It looks round. It seems to have been called that for years.
     cass!: Do we salute, sir?
     You all end up doing it. It doesn't salute back.`,{like:['juno',2]}],
    tuesday:['"What day is it?"',`neve!: Tuesday.
     The cat's ears go up.
     neve!: See? It *knows*.`,{like:['neve',3]}],
    cat:['"It\'s a cat. It can have its own opinion."',`caldis!: At last. A person of rank.
     It goes and sits on Caldis's coat.`,{lean:'h1'}]});
  $.set('cat-'+a.id,'cat-in');await tell($,`moru!: It has eaten already. It has eaten your supper, Captain.`);await $.ui.refresh?.()}
const purr=async $=>{const n=called($),N=n[0].toUpperCase()+n.slice(1);$.ui.pet?.(13.6,8.7);await tell($,$.next('catx',[`You scratch behind an ear. It turns its head round, so that you can do the other one.`,
   `${N}'s asleep on the warm bit of the deck, over the coolant line. Somebody's put a folded blanket under there. It's got very neat corners. You think that you know whose.`,aboard($,'ledger')?`ledger!: I have been told that I am comfortable. It was not said in words. I was sat on, for three hours and nine minutes. I did not like to move.`:`It's brought you something. It's a bolt. It puts it down on your boot, and waits to be thanked.`,
   `${N} looks at the airlock, and then at you.
   No, you say.
   It had only been asking.`,aboard($,'caldis')?`caldis!: I had a cat, at the palace. She had her own footman. I once saw her dismiss him.`:`You sit down on the deck. After a minute there's something warm against your leg. It isn't looking at you. It just happened to be going that way.`]))};
export const spots=($,p)=>{if(!f($,'act2'))return;if(supper($))p('supper',9,6,'Supper, and an argument',eat);p('sitdown',11,5,'A bench, and a pot of tea',table_);if(!f($,'cat-in')){if([...THREE].some(k=>over($.S,k)))p('stowaway',18,9,'Something\'s moving, in the potatoes',stowaway)}else p('shipcat',14,8,curl(called($)[0].toUpperCase()+called($).slice(1)+', on patrol'),purr)};
