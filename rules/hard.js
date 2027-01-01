// Six people who won't be talked round. Most of the Hyades is decent, and these aren't. Nobody here is sorry, nobody's secretly sad,
// and there's no clever third thing to say. You can pay, or push, or walk away, and whichever you choose they're still there in the morning.
import {tell,choose,aboard} from './kit.js';import {L} from './extra1.js';import {O2} from './extra2.js';import {T} from './tern.js';import './tern3.js';import {B} from './rest.js';import './rest2.js';import {S3} from './ring.js';import './ring2.js';import {C} from './chicago.js';import {REM} from './remarks.js';
const f=($,...x)=>$.has(...x),rich=($,n)=>($.S.money||0)>=n;

// ---------- the Perpetua: two rooms, for the quiet ----------
L.cast({dunmore:['Sir Piers Dunmore, in Suite Nine','walk7']});
L.side('quiet','Two Rooms, for the Quiet',['pp-truth'],[{f:'qu-1',at:['suites',18,6,'Three doors, and two of them are sealed'],who:[['dunmore',18,5,1.57]],goal:'There are people sleeping in the corridors below. Sir Piers Dunmore has a suite, and the empty cabin on either side of it.',
 text:$=>f($,'qu-paid')?'You paid Sir Piers Dunmore for his two empty rooms. He counted it.':f($,'qu-odile')?'Odile opened Sir Piers Dunmore’s two empty rooms with her own keys. She was put off at the next port.':f($,'qu-pick')?'Neve opened Sir Piers Dunmore’s two empty rooms. He had the locks changed, and sent you the bill.':'Sir Piers Dunmore kept his two empty rooms. He said that he’d paid for the quiet.',run:async $=>{
  await tell($,`There's wax on the keyholes of Eight and Ten. There's a card on each: TAKEN. DO NOT AIR.
   dunmore: I bought them at Kestrel. Both. I don't care for noise through a wall. One hears people *turning over*.
   dunmore: You've come about the corridors. Odile's been, and the chaplain, and a child with a drawing. I gave the child a sweet.
   dunmore: I've paid for those rooms. I've paid for what's in them, which is nothing, and I've paid extra for it. I don't see that anybody's arithmetic comes into it.`);
  await choose($,'There\'s a family of five asleep on the carpet outside Eight. He steps over the smallest one to get to his door.',{
    pay:['Buy them from him. (500 marks)',`He counts it. He gives you two keys, and a receipt with his crest on.
      dunmore: I shall take my supper in the Meridian Room until we dock. You've made the corridor unbearable.`,{if:rich($,500),set:'qu-paid',lean:'p2',like:['tomas',2]}],
    odile:['"Odile has a key to every door on this ship."',`odile: I have. I'd lose my place.
      She looks at the smallest one for some time.
      odile: Give me until the morning.
      In the morning there are a dozen people in Eight and Ten, and Sir Piers has written to the Line. She's put ashore at the next port, with a month's money and her ring of keys taken off her.`,{set:'qu-odile',lean:'s1',like:['juno',1]}],
    pick:['"Neve. The wax."',`It takes her less time than it took him to say no.
      He has the locks changed by supper, with the family inside, and the steward sends you the bill for two locks and a carpet. It's sixty marks.`,{if:aboard($,'neve'),set:'qu-pick',lean:'d1',like:['neve',2]}],
    go:['"Good night, Sir Piers."',`dunmore: Good night. Mind the child.`,{set:'qu-left',lean:'w1'}]});
  if(f($,'qu-paid'))$.pay(-500);if(f($,'qu-pick'))$.pay(-60)}}]);

// ---------- Ombra: she'd do it tomorrow ----------
O2.cast({maud:['Maud Tansley, sweeping her step','walk5']});
O2.side('told','Two Barrels',['vi-done'],[{f:'to-1',at:['terrace',12,7,'The only step on the terrace that\'s been swept'],who:[['maud',12,6,1.57]],goal:'Somebody on Terrace Nine told Clearance where the smoke was coming from.',
 text:$=>f($,'to-barrels')?'Maud Tansley told Clearance about the village, for two barrels of water. You took the barrels down the hill. She’s written it down.':f($,'to-said')?'Maud Tansley told Clearance about the village, for two barrels of water. You told the terrace. Half of them already knew.':'Maud Tansley told Clearance about the village, for two barrels of water. She says that she’d do it tomorrow.',run:async $=>{
  await tell($,`Everybody else is out looking at the sky. She's sweeping.
   maud: It was me. You needn't go round asking. I saw the smoke, and I went up to the office, and I said.
   maud: Thirteen people, drinking out of our river for twenty-six years, and never a bill. I've paid every one of mine. I've got them in a tin.
   There are two barrels by her door, with the company's seal on. She hasn't opened them.
   maud: I'd do it tomorrow. You can put that down.`);
  await choose($,'She goes on sweeping. It\'s a very clean step.',{
    barrels:['Take the barrels down to the village.',`She doesn't stop you. She gets out a pencil.
      maud: That's theft. I'll have that back off somebody.
      She will, too. It goes on Farid's bill in the spring.`,{set:'to-barrels',lean:'s1',like:['neve',2]}],
    said:['"Does the terrace know?"',`maud: Half of them'd have gone up themselves, if they'd seen it first. They're only cross that it was me who got the barrels.
      You ask round. She's right about the half.`,{set:'to-said',lean:'h1'}],
    burn:['"They burned a house. There was a boy in the way."',`maud: And mine was mortgaged, the dry year. Nobody came down the hill for that.
      maud: I'm not a wicked woman. I'm a woman who's paid.`,{set:'to-heard',lean:'m1'}]})}}]);

// ---------- Tern: they get dinner ----------
T.cast({brannock:['Mr. Brannock, from Landfall, with a ladle','walk4']});
T.side('ladle','They Get Dinner','tn-meet1',[{f:'la-1',at:['strand',12,13,'A table, a pot, and a line of children'],who:[['brannock',12,14,0]],goal:'There\'s a man from Landfall on the Strand with a pot of stew and a stack of papers. The line is all children.',
 text:$=>f($,'la-fed')?'Mr. Brannock signs Tern’s children to Landfall for five years, for a dinner. You fed them for a day. He was still there in the morning.':f($,'la-moved')?'Mr. Brannock signs Tern’s children to Landfall for five years, for a dinner. You moved him along the Strand, out of sight of the ship.':'Mr. Brannock signs Tern’s children to Landfall for five years, for a dinner. The papers you tore up were copies.',run:async $=>{
  await tell($,`The smallest one's holding her bowl in both hands. She can't be more than ten.
   brannock: Name. Age. Make your mark, there. Go and get your dinner.
   brannock: It's a five-year paper. They fetch, and they carry. They're fed. Their mothers get a sack of meal on the first of the month.
   cass: Some of them are *ten*.
   brannock: They're hungry, all of them. I didn't make them hungry, Patrolman. I only brought a pot.`);
  await choose($,'A girl\'s just made her mark. She\'s looking at the pot, and not at the paper.',{
    tear:['Tear up the papers.',`He watches you do it. He's quite comfortable.
      brannock: Those are copies. The real ones went up to the redoubt this morning.
      brannock: Would you like to tip the pot over, too? They're all watching.`,{set:'la-tore',lean:'s1',like:['juno',1]}],
    feed:['"Feed them out of ours. All of it. Today." (150 marks)',`You feed thirty children for a day, and they're quiet about it, the way that people are who aren't sure it'll happen twice.
      brannock: And tomorrow?
      He's there in the morning, with the pot. So's the line. It's shorter by four.`,{if:rich($,150),set:'la-fed',lean:'p2',like:['tomas',2]}],
    move:['"Pack it up."','',{skill:'intimidation',dc:20,win:`He packs it up. He's polite about it. He sets up again at the far end of the Strand, where you can't see him from the ship.
      cass: I can see him from the tower, sir.`,lose:`brannock: Or what, Captain? You'll shoot a man for ladling? In front of them?
      He gives the next one her bowl.`,won:'la-moved',set:'la-tried'}]});
  if(f($,'la-fed'))$.pay(-150)}}]);

// ---------- Brendan's Rest: it's free at the top ----------
B.cast({lorcan:['Lorcan, with a book of tickets','hand1']});
B.side('tickets','It\'s Free at the Top',['br-land'],[{f:'lor-1',at:['stair',18,6,'A man selling tickets for a bed'],who:[['lorcan',19,6,3.14]],goal:'Somebody on the Stair is selling tickets for a bed at Brendan\'s Rest. The beds are free.',
 text:$=>f($,'lor-told')?'Lorcan sells tickets on the Stair for beds that are free. You went down and told everybody. About half had already paid.':f($,'lor-bought')?'Lorcan sells tickets on the Stair for beds that are free. You bought the book. He had another.':'Lorcan sells tickets on the Stair for beds that are free. The monks know. They feed him.',run:async $=>{
  await tell($,`He's got a good step, in the sun, and a book of pink tickets.
   lorcan: Bed tonight, two marks. Bed by the stove, five. You're in luck: I've one left by the stove.
   lorcan: 'Course they're free, at the top. But it's three days of queue, and *he* doesn't know that, does he? Look at him. He's got a kid with a chest.
   lorcan: And they feed me whatever I do. They've got to. It's their one rule. I've had the soup every day for a year.
   He's eating an apple. It's one of theirs.`);
  await choose($,'A man with a child on his back is counting out five marks, in very small coins.',{
    colm:['"Brother Colm ought to hear about you."',`colm: Ah, we know Lorcan.
      colm: He's hungry. That's all we ask.
      lorcan: See?
      moru: I am knowing him for a year. I am carrying him his soup. I am not liking him. It is not a rule that I am liking him.`,{set:'lor-colm',lean:'h1'}],
    buy:['Buy the whole book, and tear it up. (60 marks)',`lorcan: Pleasure.
      He has another book in his other pocket. He shows you. They're blue.`,{if:rich($,60),set:'lor-bought',lean:'p1'}],
    tell:['Go down the Stair, and tell every one of them that it\'s free.',`It takes you an hour. They thank you. About half of them have paid already.
      One man says that he'd rather keep his ticket, all the same. Just in case.`,{set:'lor-told',lean:'h1',like:['moru',2]}]});
  if(f($,'lor-bought'))$.pay(-60)}}]);

// ---------- Secunda: every sandwich on the ring ----------
S3.cast({farrant:['Mrs. Farrant, wholesale','walk6']});
S3.side('bread','Every Sandwich on the Ring',['a3-powers'],[{f:'fa-1',at:['long',15,10,'A bakery, with a card in the window'],who:[['farrant',15,11,0]],goal:'Somebody has bought every sandwich on Secunda. There\'s a queue outside a bakery on the Long Parade, and it goes round the corner.',
 text:$=>f($,'fa-paid')?'Mrs. Farrant owns every sandwich on Secunda. You bought a day of them for the queue. She gave you a receipt.':f($,'fa-robbed')?'Mrs. Farrant owns every sandwich on Secunda. Her storeroom was emptied onto the Parade. She was insured, and it’s gone on the price.':'Mrs. Farrant owns every sandwich on Secunda. It’s quite legal. She had it made legal.',run:async $=>{
  await tell($,`There's nothing in the window but a card. ALL STOCK SOLD. ENQUIRE WITHIN.
   farrant: Mrs. Farrant. Do come in. You'll want the price. It's eight marks.
   farrant: It was one, on Monday. It'll be twelve on the day of the vote. I've a chart.
   juno: You've bought every sandwich on the ring.
   farrant: And the bread. And, as of this morning, the ovens. It's all quite legal. I had it made legal. It cost me less than the ovens did.
   farrant: People do like to tell me that I'll be sorry. I've waited, you know. I've given it every chance.`);
  await choose($,'She\'s counting the queue, through the blind. She does it with one finger.',{
    kids:['"There are children in that queue."',`farrant: Yes. They're half price.
      farrant: I'm not a monster, Captain. I'm a wholesaler.`,{set:'fa-heard',lean:'m1'}],
    pay:['Buy a day of it, for the queue. (600 marks)',`She counts it twice. She gives you a receipt.
      farrant: That's today. I'll see you tomorrow, I expect. You've that sort of face.`,{if:rich($,600),set:'fa-paid',lean:'p2',like:['tomas',2]}],
    rob:['"Neve. The back door."','',{if:aboard($,'neve'),skill:'stealth',dc:19,win:`By the morning there's a loaf on every step of the Parade, and no lock on her storeroom.
      farrant: I'm insured, dear. I put in for it before breakfast. It's gone on the price.`,lose:`She's had the lock changed. She's put up your picture, next to the card. It's quite a good likeness.`,won:'fa-robbed',set:'fa-tried',like:['neve',1]}]});
  if(f($,'fa-paid'))$.pay(-600)}}]);

// ---------- Chicago: near the top ----------
C.cast({prewitt:['Mr. Prewitt, with a cash box','walk4']});
C.side('seat','Near the Top',['ci-union'],[{f:'se9-1',at:['union',30,7,'A card table, by the ticket windows'],who:[['prewitt',31,7,3.14]],goal:'There\'s a man in Union Station selling places on Miss Whitcombe\'s list.',
 text:$=>f($,'se9-table')?'Mr. Prewitt sells places on the Continuance’s list. You turned his table over. He says that he’s the cheap one.':f($,'se9-paid')?'Mr. Prewitt sells places on the Continuance’s list. You paid for a stranger’s. Nobody could tell you if the card went anywhere.':'Mr. Prewitt sells places on the Continuance’s list. Miss Whitcombe has never asked him how the seats get filled.',run:async $=>{
  await tell($,`He's got a card table, and a cash box, and a line of people who aren't looking at one another.
   prewitt: It's a seat. Under the lake. Miss Whitcombe's list. I can't put you *on* it, pal. I can put you near the top.
   prewitt: Two hundred. Or a ring. I've had a lot of rings.
   juno: She's taking nine thousand. There's thirty-one million.
   prewitt: Then it's cheap, isn't it?`);
  await choose($,'The man at the front has his wedding ring in his fist. He\'s holding it so hard that it\'s marked him.',{
    table:['Turn the table over.',`The box bursts. There are rings all over the floor of Union Station, and nobody picks one up.
      prewitt: You think I'm the only one? I'm the *cheap* one.
      He's back by the afternoon, at the other end of the hall, with a smaller table.`,{set:'se9-table',lean:'s1',like:['juno',2]}],
    whit:['"Does Miss Whitcombe know about you?"',`prewitt: She knows there's nine thousand seats, and she knows that I fill 'em. She's never asked how. She's a busy lady.
      You do ask her, later. She says, "Are they full?" and goes back to her list.`,{set:'se9-asked',lean:'h1'}],
    pay:['Pay for the man at the front. (200 marks)',`Prewitt takes it. He writes the man's name on a card, and puts the card in the box.
      You can't tell, from here, if it's a list.`,{if:rich($,200),set:'se9-paid',lean:'p1',like:['tomas',1]}]});
  if(f($,'se9-paid'))$.pay(-200)}}]);

REM.push(
 ['qu-odile',`tomas!: Odile's got a place on Halfway, doing the keys for a boarding house. Six rooms. She says that it's restful. I don't think that she means it.`],
 ['fa-paid',`juno!: That Farrant woman's been made Controller of Bread. By the new lot. She was the only one who'd got a chart.`],
 ['la-tore',`cass!: That man with the pot's gone home to Landfall, sir. He took seven of them with him. Their mothers got the meal.`],
 ['la-fed',`cass!: That man with the pot's gone home to Landfall, sir. He took seven of them with him. Their mothers got the meal.`],
 ['lor-told',`moru!: Lorcan is selling blue tickets now. I am bringing him his soup. He is saying that it wants salt.`],
 ['se9-table',`juno!: I saw that Prewitt, down at the boats. He'd got a clipboard. He was on the *inside* of the rope.`]);
