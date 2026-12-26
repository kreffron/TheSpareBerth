// What your crew make of the captain you’re turning into: the word they want with you when you’ve gone too far for them,
// and the questions they ask when it’s all over and the kettle’s on.
import {tell,choose} from './kit.js';
import {VALUES,OPP,chill,shift,of_} from './character.js';
const f=($,...x)=>$.has(...x);
const NAME={juno:'Juno',tomas:'Tomas',neve:'Neve',caldis:'Caldis',ledger:'Ledger',cass:'Cass',moru:'Moru'};
const near=($,id)=>$.S.crew.includes(id)||($.S.bench||[]).includes(id);

// ---------- a word ----------
// own: you come round to them. talk: you try to explain. stand: you don’t move, and it costs you, for a while.
const RIFT={
  juno:{open:`She's shut the galley door. She's put a chair against it.
   juno: I had a captain once who was clever. He was so clever that nobody could ever work out what he'd *said*. We'd stand about in the corridor, afterward, trying to put it together.
   juno: And then one day it was eighteen people. And he'd been very clever about that, as well.
   juno: I'm not saying that you're him. I'm saying that I've started standing in the corridor.`,ask:'She\'s got her arms folded. She\'s left you the good chair.',
   own:['"You\'re right. From now on, you\'ll know what I know."',`She looks at you for quite a while.
     juno: Everything? Even when it's bad?
     You tell her the thing that you've been keeping back. It's only small. She lets out a breath.
     juno: See? I'm still here. Get up, you're in my chair.`,'h'],
   talk:['"I did it so that nobody\'d get shot. Count them, Juno. They\'re all still walking."',`juno: …Huh.
     She counts them. She does it on her fingers. She gets all the way round, and starts again.
     juno: All right. *All right.* But you tell me first, next time. I want to be in on it.`,`juno: That's just what *he'd* have said.
     She moves the chair. She doesn't slam the door. You wish that she had.`],
   stand:['"It worked. I\'d do it again."',`juno: I know that you would. That's what I came in to find out.
     She takes her mug with her.`]},
  tomas:{open:`He's made the tea. He's put it down in front of you. He hasn't sat.
   tomas: I've been trying to think how to put this. I've written it out twice.
   tomas: I knew a lot of hard men, when I was young. I was a bit in awe of them. They always knew what ought to be *done* to people.
   tomas: And I've been thinking about it, and I can't remember one of them ever being asked to anybody's house.`,ask:'His hand\'s shaking a bit. He\'s put it in his pocket.',
   own:['"I don\'t much like the sound of myself, lately. Help me stop."',`tomas: Oh, my dear. That's most of it *done*, you know. That's the hard bit.
     He sits down. He drinks your tea, by mistake.
     tomas: I find that it helps if one asks them what they had for *breakfast*. It's very difficult to be stern with somebody, once you know that it was toast.`,'m'],
   talk:['"Somebody had to say no to them. I\'d sooner that it was me than you."',`He takes his glasses off.
     tomas: I hadn't thought of it as something you were doing *for* us.
     tomas: I don't like it any better. But I shan't let you do it by yourself. Budge up.`,`tomas: That's very kind. I don't think that it's true, though. I think that it's just what you'd *like* to be true.
     He says it so gently that it takes a moment to hurt.`],
   stand:['"They had it coming."',`tomas: Yes. I dare say. I had it coming, once. Somebody let me off.
     He takes the tray away. He's left you a biscuit. You don't feel like it.`]},
  neve:{open:`She's got her back to you. She's been standing like that for some time. You can tell that she's been practicing it.
   neve: I'm not *talking* to you. I just want you to know that I'm not.
   neve: You did it by the book. You looked at them, and there was a whole *person* there, and you looked at the book.
   neve: I was in a book, you know. I was in it for eleven years. It said, "Unit, small, one."`,ask:'She\'s glaring at you, over her shoulder.',
   own:['"I should have looked at them. I\'m looking now."',`She thinks about it. She turns round, a bit at a time.
     neve: You've got to look for a *whole minute*. That's the rule. — *Don't* say anything about it being a rule.
     You do a whole minute. She lasts about nine seconds. Then she starts to laugh, and she has to sit down on the floor.`,'p'],
   talk:['"If I\'d bent it for them, somebody at the back of the queue would have gone without."',`neve: …There was a *back* of the queue?
     She hadn't seen it. She goes very quiet. She's stopped glaring.
     neve: You should've *said*. I'd have gone and got them out of the queue.`,`neve: That's what they always say! There's always somebody at the *back!* And nobody ever goes and looks!
     She's gone up into the duct. You can hear her not talking to you, all the way to the engine room.`],
   stand:['"The rules are there for a reason."',`neve: Yeah. So was the box.
     She's gone before you've thought of anything.`]},
  caldis:{open:`He's dressed for it. He's got the collar on.
   caldis: I should like to resign my commission.
   You say that he hasn't got a commission.
   caldis: Then I should like to be *given* one, so that I can throw it at you.
   caldis: I left a house full of people who were always in the right. There were portraits of them, all the way up the stairs. Not one of them was smiling. I looked round, just now, and I thought that I'd got back in by mistake.`,ask:'He\'s quite serious. You can tell, because his cuffs don\'t match.',
   own:['"All right. I\'ve been insufferable. Give me the hat."',`caldis: *Which* hat?
     There's always a hat. It's got a feather on it. You wear it to dinner. Nobody says a word, and Neve has to leave the room.
     caldis: There. You see? One can't be a monument in *that*.`,'p'],
   talk:['"You yielded to a woman with a mop. She was in the right as well."',`He opens his mouth. He shuts it.
     caldis: That was a low blow. It was also rather *good*.
     caldis: She was. She was in the right, and she was *kind* about it. That's the trick, I suppose. I'll thank you to learn it.`,`caldis: Do you know, I believe that my uncle used to quote my own mistakes at me. He did it in just that voice.
     He bows. It's a perfect bow. It's like having a door shut on you by an expert.`],
   stand:['"I haven\'t got time to be charming."',`caldis: No. One never *has*. And then one's a portrait.
     He takes his plate, and he goes to eat with the engine.`]},
  ledger:{open:`It's waiting outside your cabin. It's got the big book under its arm. You think that it's been there since four.
   ledger: There is a discrepancy.
   ledger: I have two columns. In the first, I put what was said. In the second, I put what was so. They ought to agree. For the last little while, in your handwriting, they do not.
   ledger: I was built by people who had two columns. It is how they did it. I did not know that there was another way, until I came here.`,ask:'It has opened the book. It\'s holding out the pencil.',
   own:['Take the pencil. Put them right, one line at a time.',`It takes until breakfast. Some of them are quite hard to write.
     It checks each one. It doesn't say anything about any of them. At the end, it blows on the page, though it hasn't got any breath.
     ledger: They agree. …I find that I had been *worried*. I had not known that that was what it was.`,'h'],
   talk:['"There ought to be a third column. For why."',`ledger: A third column.
     You can hear it thinking. It's like somebody winding a very large clock.
     ledger: That is *highly* irregular. I shall need a wider book.
     It rules the line itself. It's a bit crooked. It leaves it crooked.`,`ledger: They had a third column. It was called "Notes." It was where they put the *excuses*.
     It shuts the book. It does it with both hands.`],
   stand:['"Then leave out the second column."',`It doesn't move for some time.
     ledger: That is what they said.
     It goes away down the passage. It's walking very carefully, as if it were carrying something full.`]},
  cass:{open:`He's standing to attention. He's got his kit bag with him. It's packed.
   cass: Permission to speak, sir.
   cass: It's only that… I used to talk to people on the radio. For two years. I couldn't see them, and they couldn't see me. So it had to be *true*. That's all we'd got.
   cass: And you've told a few people a few things, sir. And they believed you. I was stood right there. I had my *hat* on.`,ask:'He\'s looking at a place just over your head.',
   own:['"Put the bag down, Cass. I\'ll go back, and I\'ll tell them."',`cass: All of them, sir?
     You get on the radio. It takes most of the watch. Some of them had guessed. One of them laughs. One of them doesn't.
     He's unpacked by the time that you've finished. He's put his socks in your drawer. You think that it's a sort of medal.`,'h'],
   talk:['"What would you have told them, at three in the morning, with nothing to give them?"',`He thinks about it. He's stopped looking over your head.
     cass: …I told one of them that it was nearly light. It wasn't. It was only two.
     cass: I've never told anybody that. I suppose that it's not the *same*, but it's… I suppose that it's next door.
     He puts the bag down.`,`cass: I'd have told them that I'd got nothing, sir. And then I'd have stayed on the line.
     He salutes. It's the worst thing that he could have done.`],
   stand:['"Sometimes the job\'s to say the thing that works."',`cass: Yes, sir.
     He takes the bag away with him. He puts it at the end of his bunk, where he can see it. He doesn't unpack it.`]},
  moru:{open:`She's standing in the doorway, so that you can't get by. You don't think that it's an accident.
   moru: I am telling you a story. There was a keeper, before me. Very good keeper. Very *fair*. He is counting everybody in, and he is counting everybody out, and he is never once wrong.
   moru: And one night there is a knock, and it is after the hour. And he is not opening. It is the *rule*. In the morning, he is opening.
   She touches one of the bells. It's quite a new one, for something so old.
   moru: This is her.`,ask:'She isn\'t cross. It\'d be easier if she were cross.',
   own:['Sit down in the doorway with her.',`There isn't really room. She breathes out.
     You don't say anything. After a while she takes your hand, and puts it on the bell, and it's cold, and it goes on being cold for a long time, and then it isn't.
     moru: There. Now you are knowing her as well. It is harder, after that. To be only *fair*.`,'m'],
   talk:['"If I let everyone in, there\'ll come a night when there\'s no air for any of them."',`moru: Yes. That is what he said. It is not a *stupid* thing to say.
     She thinks about it.
     moru: So. You are counting the air, and I am counting the people. We will shout at each other. It is how a door is working. It has two sides.
     She moves her boots.`,`moru: Yes. There will be a night. It is always the *next* night.
     She gets up. It takes a while. She doesn't look round.`],
   stand:['"I can\'t open the door for everybody, Moru."',`moru: No. You are only opening it for the one who is *there*.
     She lets you by. You'd got used to there being less room.`]}};
export const rift=id=>async $=>{const v=of_($),R=RIFT[id],good=R.own[2],side=OPP[good];delete v.want[id];(v.had_||=[]);
  if(!v.had_.includes(id)){v.had_.push(id);await $.ui.fx?.('private',id);await tell($,R.open);const dc=12+Math.floor($.S.level/3);
    // Written out here, so that what they say can be found and recorded
    const a=await $.ask(R.ask.replace(/'/g,'’'),[{id:'own',text:curled(R.own[0])},{id:'talk',text:curled(R.talk[0]),skill:'persuasion',dc},{id:'stand',text:curled(R.stand[0])}]);
    if(a.id==='own'){await tell($,R.own[1]);shift($,good,4);$.like(id,3);$.set('rift-own-'+id)}
    else if(a.id==='talk'){await tell($,a.ok?R.talk[1]:R.talk[2]);if(a.ok){$.like(id,2);$.set('rift-heard-'+id)}else chill($,id,3)}
    else{await tell($,R.stand[1]);shift($,side,2);$.like(id,-2);chill($,id,5);$.set('rift-stood-'+id)}
    await $.ui.fx?.('private')}
  else{await tell($,`${NAME[id]} doesn't say anything this time. That's the trouble.`);chill($,id,4)}
  v.sore[id]=0;await $.ui.refresh?.()};
const curled=t=>t.replace(/(^|[\s(—])"/g,'$1“').replace(/"/g,'”').replace(/'/g,'’');

// ---------- why? ----------
// The same thing can be done for different reasons. Somebody asks, once in every world, when it’s quiet.
const WHY=[
 {f:'why-1',who:'neve',when:$=>f($,'pp-done'),run:async $=>{const told=f($,'pp-tell');await tell($,`She's eating somebody's pudding. You don't think that she asked.`,told?`neve: Why'd you *tell* them? All those people. I'd have said that it was a wobble. I'd have said that it was a *feature*.`:`neve: They still think that it was an adjustment. I was watching them eat their *pudding*.
    neve: Why didn't you tell them?`);
  await choose($,'She really wants to know.',told?{theirs:['"Because it was theirs. It isn\'t up to me what they get to know."',`neve: Huh. Nobody ever told *me* anything. I had to get it all out of bins.
      She thinks about it.
      neve: I'd have liked it if somebody'd just said.`,{lean:'h2'}],alone:['"Because they\'d have found out anyway. And they\'d have been by themselves when they did."',`neve: Oh.
      neve: So it wasn't about the *truth*. It was so that there'd be somebody *there*.
      She's put the spoon down.`,{lean:'p2',like:['neve',2]}],smart:['"Because it only works once, a lie that size. I might need it later."',`neve: That is so *sneaky*. You were honest *on purpose*.
      She's delighted. You think that she might write it down.`,{lean:'w2',like:['neve',2]}]}:{
     stairs:['"Four thousand people, and two staircases. I was thinking about the stairs."',`neve: …I didn't think about the stairs.
      She's gone quiet. You can tell that she's thinking about them now.`,{lean:'p2',like:['neve',2]}],worked:['"Because I was good at it, and it worked."',`neve: It *did* work. You were amazing. I believed you, and I *knew*.
      She doesn't say anything for a bit.
      neve: That's a bit scary, actually.`,{lean:'w2'}],wrong:['"I should have. I lost my nerve."',`neve: You *can't* lose your nerve. You're the captain.
      You say that that's when it goes.
      She gives you the rest of the pudding. It's the nicest thing that she knows how to do.`,{lean:'h2',like:['neve',2]}]})}},
 {f:'why-2',who:'tomas',when:$=>f($,'om-done'),run:async $=>{await tell($,`He's trying to get the mud off his boots. There's a good deal of Ombra on them.
   tomas: May I ask you something? It's about the rain. I keep going over it.
   tomas: When you stood there, with your hand on the thing. Did you *know?* That it was right?`);
  await choose($,'He\'s stopped scraping.',{no:['"No. I still don\'t."',`tomas: Oh, thank goodness.
      He starts on the other boot.
      tomas: I was so afraid that you were going to say yes.`,{lean:'h2',like:['tomas',2]}],thirsty:['"I knew who was thirsty. I started from there."',`tomas: Yes. Yes, I suppose that you could do a good deal worse.
      tomas: I taught ethics for a term, you know. Somebody was ill. It took me twelve *weeks* to say that.`,{lean:'p2',like:['tomas',2]}],there:['"I knew that somebody had to, and that I was the one standing there."',`tomas: That's what it is, isn't it? One's just the person who's *there*.
      He holds up the boot. It's no better.`,{lean:'d2'}],hand:['"I knew that whoever I didn\'t choose would remember it. I made sure that they could live with it."',`tomas: Goodness. All that, with your hand on a lever?
      He looks at you with some interest, as though you'd got an extra drawer.`,{lean:'w2'}]})}},
 {f:'why-3',who:'cass',when:$=>f($,'tn-done')&&f($,'cass-in'),run:async $=>{await tell($,`He's on watch. He doesn't need to be. You're in dock.`,f($,'una-kept')?`cass: Sir? You kept it quiet. About Miss Thorsen. I'd have… I don't know what I'd have done.
    cass: I just wondered what it was *for*.`:`cass: Sir? They know, now. About Miss Thorsen. Everybody does. She came by, after. She'd been crying, and she'd brought a *cake*.
    cass: I just wondered. If it had been worse. If they'd been *awful* to her. Would you still have thought that it was right?`);
  await choose($,'You can see all of Tern from here. It\'s very small, and there\'s a lamp on.',{yes:['"Yes. It\'d have cost more. It\'d still have been right."',`cass: Yes, sir.
      cass: I thought that you'd say that. I hoped that you would. It's a bit frightening, though, isn't it?`,{lean:'d2',like:['cass',2]}],her:['"I wasn\'t thinking about right. I was looking at *her*."',`cass: At… oh.
      He thinks about it for most of a minute.
      cass: That isn't in the book, sir. I've looked.`,{lean:'m2'}],truth:['"It goes bad, if you keep it. I\'ve seen it. It gets into everything."',`cass: Like damp.
      You say yes. Quite like damp.
      cass: I had that at the post. You've got to get it *early*.`,{lean:'h2',like:['cass',2]}]})}},
 {f:'why-4',who:'ledger',when:$=>f($,'br-done'),run:async $=>{await tell($,`It's in the galley, with the lamp turned down. It has the book open at a page with your name on it.
   ledger: I have a great many entries under your name. What you did. When. What it cost. I am rather proud of the totals.
   ledger: There is also a column headed "Reason." It is blank. I had assumed that it would fill itself in. It has *not*.`);
  await choose($,'It\'s got a fresh point on the pencil.',{door:['"There was somebody at the door. That\'s all. That\'s the whole column."',`It writes it down. It goes back up the page, and it writes it down again, and again, all the way to the top.
      ledger: It appears to be the same reason *every time*.
      ledger: How very economical.`,{lean:'p2'}],said:['"I said that I would."',`ledger: To whom?
      You say, to whoever asked.
      It rules a line under it. It's a very good line.
      ledger: I believe that this is the best-kept page in the book.`,{lean:'d2',like:['ledger',2]}],sorry:['"Somebody was kind to me once, when they\'d no reason to be."',`ledger: Who?
      You tell it. You've never told anybody.
      ledger: Then the entry should not be under *your* name. I shall open a page for them.`,{lean:'m2',like:['ledger',2]}],tell:['"Put down whatever looks best."',`ledger: That is not a reason. That is a *decoration*.
      It writes it down, all the same. After a moment, it puts a small question mark next to it.`,{lean:'w2',like:['ledger',-1]}]})}},
 {f:'why-5',who:'juno',when:$=>f($,'a3-done'),run:async $=>{await tell($,`Juno's got the boots off. She's looking out at the lake. It goes on rather longer than any of you had expected.
   juno: You ever think that you might be wrong? Not about a *thing*. About all of it.
   juno: Everybody says yes to you now. I've been watching. You say something, and nineteen worlds write it down. If you'd got it wrong, all the way back to Kestrel, who'd tell you?`);
  await choose($,'It\'s a real question. She\'s put her mug down to ask it.',{you:['"You would."',`She snorts.
      juno: Too right I would.
      juno: I'll do it in front of people, as well.`,{lean:'h2',like:['juno',3]}],check:['"Nobody. That\'s why I check."',`juno: Every time?
      You say, every time. You say that it's mostly at about four in the morning.
      juno: …Knock on my door, next time. I'm up.`,{lean:'s2',like:['juno',2]}],have:['"I *have* been wrong. People let me off. I\'m trying to pass it on."',`juno: Hm.
      She picks up the mug.
      juno: I didn't let you off. I just hadn't *finished*.
      She bumps you with her shoulder. It hurts a bit.`,{lean:'m2'}],watch:['"That\'s why I never say all of it. It leaves me room to change my mind."',`juno: That's a politician's answer.
      You say that you've met a lot of them lately. It rubs off.
      juno: Wash it *off*, then.`,{lean:'w2'}]})}}];
export const why=$=>WHY.find(w=>!f($,w.f)&&near($,w.who)&&w.when($));
export async function asks($,w){$.set(w.f);await $.ui.fx?.('private',w.who);await w.run($);await $.ui.fx?.('private');await $.ui.refresh?.()}
// For the ship: who’s waiting, and what for
export const wants=($,id)=>!!$.S.soul?.want?.[id]&&near($,id);
export {NAME as CREWS};
