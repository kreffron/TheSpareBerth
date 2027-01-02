// Act 2: a thread each for the two who'd no world of their own, and the man on Secunda, who until 1.70 was never once named.
// Juno's and Neve's are both on Ombra, which was the short world, and both are on the way: you can't get to the mere, or to the tree, without them.
import {tell,choose,crew} from './kit.js';import {O2} from './extra2.js';
const f=($,...x)=>$.has(...x);
O2.cast({osgood:['Mr. Osgood, of Accounts','walk5'],mahin:['Mahin, from row four','walk4'],sami:['Sami, who was a Pruner','walk']});

// ---------- Juno: the band ----------
O2.side('band','Six Days Old',$=>f($,'om-ledger'),[{f:'jb-1',at:['lantern',14,2,'A clerk with a punch, and a baby'],who:[['osgood',15,2,-1.5],['mahin',13,2,1.5]],
 text:$=>f($,'ba-law')?'The company bands every baby on Ombra with its share of the terrace’s debt. You found the line that says a parent has to agree. Mahin didn’t.':f($,'ba-paid')?'The company bands every baby on Ombra with its share of the terrace’s debt. You paid one share off. Juno counted the others.':f($,'ba-on')?'The company bands every baby on Ombra with its share of the terrace’s debt. You let the clerk do his job.':'The company bands every baby on Ombra with its share of the terrace’s debt. This one hasn’t got a band. She hasn’t got a water book, either.',
 run:async $=>{
  await tell($,`There's a folding table on the landing, with a cash box on it, and a thing like a stapler. A woman's standing in front of it with a baby. She's holding it the way you hold something that you've been told to hand over.
   osgood: Left wrist, please. It doesn't hurt them. They cry, but that's only the noise.
   mahin: She's six days old.
   osgood: Then she's six days behind. The account's opened at birth. I don't make it up. I only punch it.
   juno!: What's on it?
   He turns the band round, so that she can read it. It's the terrace's whole debt, divided by everybody who lives there. There's a small charge at the end, for the band.
   juno!: They've put the band on the bill.
   osgood: It's a very good band.`);
  const rich=($.S.money||0)>=150;
  const a=await choose($,'Juno hasn\'t moved. She\'s looking at the punch.',{
   cut:['Take the punch out of his hand.',`It's lighter than it looks. Osgood watches it go. He doesn't seem to mind much. He writes something down.
    osgood: Unregistered, then. No account, and no water book. I'd think about that, before she's thirsty.
    mahin: We get an hour a day each. She can have some of mine. She isn't big.
    juno!: She'll have some of everybody's. You watch.
    Juno puts the punch in her pocket. It goes in next to something else, and clicks.`,{set:'ba-cut',like:['juno',3],lean:'p2'}],
   pay:rich&&['"How much, to start her at nothing?"',`osgood: To clear one share? Nobody's ever asked.
    He does it on the back of a form. It comes to a hundred and fifty marks. He punches her anyway, and the band says nought. There's still the charge for the band.
    juno!: That's one. There are four hundred more of them up that hill.
    juno!: I'm not saying don't. I'm saying that I can count.`,{set:'ba-paid',like:['juno',1],lean:'m1'}],
   read:['"Show me where it says that her mother agreed."','',{skill:'lore',dc:15,win:`He gets the book out. He's sure of it. He finds the page, and he reads it, and then he reads it again with his finger.
    osgood: "With the mark of a parent." Well. That's awkward. Nobody's ever not.
    mahin: I'm not.
    osgood: No. I can see that you aren't.
    He folds the table up. It takes him three goes. Juno holds the leg for him.`,lose:`He has the page marked. He reads it to you, and he reads it nicely.
    osgood: "At birth, or at the first opportunity." I'm the first opportunity.
    juno!: Give it here.
    She takes the punch off him, and that's the end of the reading.`,won:'ba-law',lost:'ba-cut',like:['juno',2],lean:'h1'}],
   leave:['Let him do his job.',`It goes click. The baby thinks about it, and then she cries. Osgood writes the number in his book, and blows on the ink.
    Juno's gone down to the water. She's got her back to all of you.
    juno!: Mine had what I owed for the band on it, as well. I thought it was my name.`,{set:'ba-on',like:['juno',-3],lean:'d1'}]});
  if(a.id==='pay')$.pay(-150);
  if(!f($,'ba-on'))await tell($,`mahin: I hadn't given her a name yet. I didn't want them to have it.
   juno!: Give her a long one. Make them write it out.`)}}]);

// ---------- Tomas: the gate (1.71) ----------
// Farid says she died on the steps. Dacre, Harker and the wood all talk about a gate. This is where you walk through it, before any of them has.
O2.side('gate','The Gate',$=>f($,'om-hale','sd-done','py-done')&&!f($,'om-thirteen'),[{f:'ga-1',at:['laststep',9,4,'An iron gate, standing open'],
 text:$=>f($,'ga-carry')?'There’s a gate on the Last Step, with the bolt on the upper side. Parisa’s bucket was on the lower side. Tomas has it now.':f($,'ga-bolt')?'There’s a gate on the Last Step. It had a bolt on the upper side. It hasn’t now.':f($,'ga-oil')?'There’s a gate on the Last Step, with the bolt on the upper side. It’s been shut once. Somebody still comes down and oils it.':'There’s a gate on the Last Step, with the bolt on the upper side. Parisa’s bucket is on the lower side, where she left it.',
 run:async $=>{
  await tell($,`There's a gate across the steps. You'd nearly walked straight through it, because it's open. It's iron, and it's a good deal higher than it needs to be.
   juno!: That isn't a lock. It's only a bolt.
   tomas!: I expect it's to keep things from coming up.
   juno!: What things?
   She puts her lamp against the lower side. The paint's come off it, in a band, at about the height of your chest. There's another band underneath, at the height of your knee.
   neve!: That's hands.
   neve!: Those ones are small.
   There's a bucket, just below the gate. Somebody's stood it in against the wall, so that nobody would fall over it. There are two letters on the handle, done with a hot wire.
   tomas!: P. R.
   He doesn't pick it up.
   tomas!: She put her name on everything. We only had the one bucket. I don't know who she thought would take it.
   tomas!: Farid wrote that she'd died on the steps, of the heat. I've thought about it a good deal. I'd always given her somewhere to sit down.`);
  const a=await choose($,'You can still see the light from here. It\'s about thirty steps up. Tomas has put his hands in his pockets.',{
   carry:['"It was on its way up. Bring it."',`He picks it up. There's a split down one side. He looks into it, as if there might be something left.
    tomas!: It's very light.
    tomas!: No, it would be. I'm being silly.
    He carries it by the handle, a little way out from his leg, the way you carry a full one.`,{set:'ga-carry',like:['tomas',3],lean:'m1'}],
   bolt:['"Juno. Have that bolt off."',`It's as long as her arm. It takes her four minutes, and she doesn't say one word to it. Then she throws it down the steps, and it rings on every one.
    When it's stopped, something a long way below you has a try at it.
    wood: …Clang. Clang. Clang.
    juno!: That's it. You've got it.`,{set:'ga-bolt',like:['juno',2],lean:'p1'}],
   look:['Have a look at the bolt.','',{skill:'perception',dc:14,win:`There's a plate on it, under the rust. *Fitted by Meliora Clearance, for the safety of the public.* There's a date, in the dry year.
    And there's no rust on the hinges. You put your thumb on one, and it comes away black, and wet.
    juno!: That's oil. That's this year's.
    neve!: Who comes down here to oil a gate that's open?
    Nobody can think of anybody that they'd like to meet.`,lose:`It's rust, mostly. It comes off in your hand. Tomas asks whether you'd mind leaving it alone, and he asks very nicely.`,won:'ga-oil',lost:'ga-left',lean:'h1'}],
   leave:['Leave it all where it is.',`tomas!: Yes. She'd put it out of the way. She'd want it there, in case somebody… Yes.
    He moves it an inch nearer the wall. Then he comes after you, and he doesn't put his lamp on for quite some time.`,{set:'ga-left',like:['tomas',1]}]});
  if(a.id!=='leave')await tell($,`You go through it one at a time. Everybody keeps their elbows in.`)}}]);

// ---------- Chief Harker: three cups (1.71) ----------
// He burns a village, and he’d only ever been talked about. Now he’s asked you first.
O2.side('flask','Three Cups',$=>f($,'me-pump'),[{f:'fk-1',at:['mere',25,10,'A man with a flask of tea'],who:[['harker',26,10,-1.57]],
 text:$=>f($,'fk-doubt')?'Chief Harker asked you, over a cup of tea, to turn round. You asked him what he’d do if the gate had been for nothing. He thought about it.':'Chief Harker asked you, over a cup of tea, to turn round. He was very civil. You didn’t.',
 run:async $=>{
  await tell($,`There's a man at the end of the boards, by himself, next to an upturned crate. He's about sixty, with short gray hair. He's laid the crate like a table, with a flask and three cups, and he's put his helmet on the ground, where nobody will trip on it.
   harker: Good morning, Captain. Mr. Reyhani. Good morning, both of you. I've only brought three cups. I'm sorry about that.
   juno!: Where's everybody else?
   harker: At breakfast. I don't care for an audience, when I'm asking for something.
   He pours. He wipes the neck of the flask, and he holds out a cup with the handle toward you.
   harker: I'm Harker. There's a path behind me that isn't on my map. I think that you're about to go down it. I'd like you to go home instead, and I'd like to tell you why.
   harker: There are two hundred people up there. They get their water from a company. If there's no company, then there isn't any water. I've seen that. I was here.
   harker: Everybody thinks it's a wicked man who shuts a gate. It's only whoever can count.
   tomas!: And what did you count?
   harker: Four days of water. There were more people than that.
   He looks at Tomas for a moment, quite kindly.
   harker: Reyhani. I think I knew a Reyhani.
   tomas!: It's a common name.
   harker: It used to be.`);
  const a=await choose($,'It\'s good tea. Behind him, a long way off across the water, there\'s a row of white lamps, and none of them\'s moving.',{
   form:['"Who told you that it was four days?"',`harker: It came on a form. I never met whoever wrote it. I'd have liked to. It was the only thing that anybody sent me, that whole year, that was clear.
    He holds his cup in both hands.
    harker: I've still got it. I don't know if he kept a copy.`,{set:'fk-form',lean:'h1'}],
   oil:f($,'ga-oil')&&['"You oil the hinges."',`He's pouring, and he doesn't spill any.
    harker: Every spring. It's a good gate. It oughtn't to squeak.
    juno!: It's open.
    harker: Yes. I came back and opened it, afterward. You'd be surprised how few people ask me about that.
    Nobody asks him about that.`,{set:'fk-oil',like:['juno',1],lean:'h1'}],
   why:['"What if it was never the company that made the rain?"','',{skill:'persuasion',dc:15,win:`He takes the question seriously. He turns his cup round, a quarter at a time, until the handle's back where it was.
    harker: Then there'd have been enough. And I'd have shut it for nothing.
    There's a small noise. It's the cup, against the side of the flask. He puts it down.
    harker: So you can see that it can't be that.`,lose:`harker: Then somebody would have told me.
    He says it straightaway. He's sure of it. You think that he's been sure of it for a long time.`,won:'fk-doubt',lost:'fk-no',lean:'h1'}],
   no:['"Thank you for the tea. No."',`harker: No. I thought not.
    He rinses your cup out in the mere, and dries it, and looks at it against the light.
    harker: It was nice to be asked, I expect. It was nice to ask.`,{set:'fk-no',like:['juno',1]}]});
  if(a.id==='form')await tell($,`ledger: I have a question about the form. It will keep.`);
  await tell($,`harker: I'll be along this evening, then. I'd have any children somewhere else.
   He picks up the flask, and puts his helmet under his arm. He says good morning to all of you again, one at a time. Then he goes off along the boards, and he doesn't look round to see whether you've changed your mind.
   neve!: He's left us the crate.
   neve!: I didn't tell him my name. Did anybody tell him my name?
   Something's moving, under the boards. It's trying something out. It's got his voice very nearly right.
   wood: Good morning. Good morning. Good morning.
   juno!: No. Don't you learn that one.`)}}]);

// ---------- Neve: one parcel ----------
O2.side('parcel','One Parcel',$=>f($,'om-thirteen'),[{f:'pc-1',at:['thirteen',21,9,'Somebody asleep, under the boat racks'],who:[['sami',22,9,-1.5]],
 text:$=>f($,'pc-crate')?'Sami signed his sister’s bond with the Clearance, and ran. He left Ombra in a crate of seed potatoes.':f($,'pc-wood')?'Sami signed his sister’s bond with the Clearance, and ran. The crate was too small. He’s in the wood.':f($,'pc-village')?'Sami signed his sister’s bond with the Clearance, and ran. He lives in the village that isn’t there. He can’t cook.':'Sami signed his sister’s bond with the Clearance, and ran. You sent him back. He’s got five years to go.',
 run:async $=>{
  await tell($,`There's a boy asleep under the boat racks, in half of a Clearance uniform. He's taken the badges off, and he's kept them. He wakes up with his hands already in the air.
   sami: I'll go back. I was only having a sit.
   neve!: Who signed you?
   sami: Me. For my sister. She'd got the cough, and they take you off the list if there's a bond in the family.
   neve!: How long?
   sami: Six years. I've done one. They give you a saw, and you're to cut where it sings.
   neve!: He's only one parcel.
   She's said it to you, and not to him.`);
  await choose($,'Neve\'s looking at the boats, and the crates, and the mere. She\'s already doing the sum.',{
   crate:['"What does Ombra send out, in crates?"','',{skill:'sleight',dc:15,win:`Seed potatoes. Neve does the label. She does it badly on purpose, because the real ones are.
    Warden Brandt has the lid up, at the landing. He looks in at the potatoes, and the potatoes look back, and one of them blinks.
    brandt: These want planting.
    neve!: They've got a long way to go first.
    He puts the lid down, and he chalks it. You carry it up the Hollow Way between you, and it sneezes.`,lose:`The label's good. The crate's too small. There's a foot.
    brandt: I'm going to go and look at a lamp, for about as long as it'd take somebody to run to those trees.
    He does. Sami runs. He's quick, for somebody who was asleep.`,won:'pc-crate',lost:'pc-wood',like:['neve',3],lean:'w1'}],
   stay:['"Nan Orla. Have you got room for one more who isn\'t here?"',`orla: We've had twenty-six years of not being here. He'll pick it up.
    orla: Can you cook, boy?
    sami: No.
    orla: Good. Nor can Teo, and he won't be told.
    Neve gives him his badges back. He doesn't know what to do with them, so she shows him. The best one skips four times.`,{set:'pc-village',like:['neve',2],lean:'p1'}],
   back:['"He signed. It\'s six years, and then it\'s over."',`sami: Yes. That's right. That's what it says.
    He puts his jacket back on. One of the sleeves is inside out, and he leaves it.
    neve!: You sounded like a form.
    She walks him as far as the boat. You aren't asked.`,{set:'pc-back',like:['neve',-3],lean:'d2'}]});
  if(!f($,'pc-back'))await tell($,`neve!: Cal never let me keep count. She said that if you count them, you start to think you're owed.`)}}]);

// ---------- the man on Secunda ----------
// The liner: Captain Pereira has had it in his pocket for a week
export async function slipPP($){if(f($,'sl-pp'))return;$.set('sl-pp');await tell($,`pereira: This came with the lane tables. I've had it in my pocket for a week, so as not to read it again.
  It's a slip of gray paper, and it's typed. *The Perpetua is not expected at Secunda. Do not come. The ration is sufficient. J. Slade, Secretary, for the Resident.*
  pereira: Thirty years, I've brought her in there. There wasn't a Secretary. There was a harbor master called Phyllis, and she waved.
  caldis!: Slade. One hears the name, and never the man. I've always found that the wrong way round.`)}
