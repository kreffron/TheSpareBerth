// Act 2: a thread each for the two who'd no world of their own, and the man on Secunda, who until 1.70 was never once named.
// Juno's and Neve's are both on Ombra, which was the short world, and both are on the way: you can't get to the mere, or to the tree, without them.
import {tell,choose,crew} from './kit.js';import {O2} from './extra2.js';
const f=($,...x)=>$.has(...x);
O2.cast({osgood:['Mr. Osgood, of Accounts','walk5'],mahin:['Mahin, from row four','walk4'],sami:['Sami, who was a Pruner','walk']});

// ---------- Juno: the band ----------
O2.side('band','Six Days Old',$=>f($,'om-ledger'),[{f:'ba-1',at:['lantern',14,2,'A clerk with a punch, and a baby'],who:[['osgood',15,2,-1.5],['mahin',13,2,1.5]],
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
