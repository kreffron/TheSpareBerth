// Act 2 can be done in any order, and each world was written for the crew you'd have if you went there first.
// These are for the others: whoever joined somewhere else and has come along, and what one world has heard about another.
// Each line waits for a turn in the main story (a flag), and is said as that scene ends. A turn that passes with nobody there to speak is gone for good:
// nobody clears their throat about it three scenes later. At most two people speak at once.
//   [world, flag, who, line, if?]   who '' is the story itself. flag can be a function of $.
const along=($,w)=>$.S.crew.includes(w);
export const VOICES=[
 // ---------- Neve, who keeps count: what you did on Inari, before anybody had asked her aboard ----------
 ['pp','pp-in','neve','I’ll have the bed by the door. You’d only put me out of any other one.',$=>$.has('nv-out')],
 ['pp','pp-below','neve','There’s one way off this deck, and it’s got a man standing in it. You moved out of a doorway for me once. Nobody’s moving for them.',$=>$.has('nv-room')],
 ['om','om-farid','neve','They’ve been knocking here for a year. You can tell by how polite they’ve got. You said once that knocking was all it took. I’m holding you to that.',$=>$.has('fn-knock')],
 ['om','om-choice','neve','It’s one for a lot again, isn’t it? I was there the last time you did that sum.',$=>$.has('dock-end-give')],
 ['tn','tn-meet1','neve','There’s a letter here as well, and everybody knows what’s in it but them. You never opened yours. I used to think that was the annoying part.',$=>$.has('nv-told')],
 // ---------- The Perpetua: Ledger (from Ombra) and Cass (from Tern) ----------
 ['pp','pp-in','ledger','There are four beds, and four of you. I do not sleep. It is the first time that a room has come out even.'],
 ['pp','pp-in','cass','There are oranges, sir. In a bowl. Nobody’s guarding them. …I’ve put one in my pocket. I’ll put it back if it’s an offense.'],
 ['pp','pp-flicker','ledger','The lights went out for a little under two seconds. Nobody at the tables looked up. I have made a note of who did not.'],
 ['pp','pp-flicker','cass','That was the mains, sir. Two seconds. At the Post I’d have had to log that. I don’t think anybody here’s got a log.'],
 ['pp','pp-below','cass','They’re paid in chips, sir, and they can’t go upstairs to spend them. We had a word for that at home. It wasn’t a polite one.'],
 ['pp','pp-below','ledger','Six hundred crew, and two hundred bunks. I did not ask. It is written on the back of a door, in pencil, with the working shown.'],
 ['pp','pp-chief','ledger','He listens to the engine through the wall. I have seen people do that at a bedside. I did not know that it was done for machines.'],
 ['pp','pp-chief','cass','He got burned keeping her running, and they’ve propped him up on the laundry’s pillows. I’d like to salute him, sir. I don’t know if it’s done.'],
 ['pp','pp-drive','cass','Somebody filed that on purpose, sir, and then swept up after. That’s not a wrecker. That’s somebody who’s been given an order and hates it.'],
 ['pp','pp-drive','ledger','Three teeth, filed, and the filings taken away. Whoever it was kept a tidy account. I find that I cannot dislike them properly.'],
 ['pp','din-done','ledger','He cut the fish into thirty pieces and ate none of them. I counted. It seemed rude to do anything else with the time.'],
 ['pp','din-done','cass','I didn’t know which fork, sir. Mrs. Pereira moved the right one an inch toward me, every course. She never once looked.'],
 ['pp','pp-ilya','cass','Two men on the door of somebody who lives on toast. That’s a guard detail, sir. You don’t guard toast.'],
 ['pp','pp-ilya','ledger','Mr. Marsh’s hand is very good. It gets better toward the end of the pile. That is generally where people stop believing what they are writing.'],
 ['pp','pp-truth','cass','“Nobody’s fault.” That’s what the report said about the *Good Intent*, sir. Word for word.'],
 ['pp','pp-truth','ledger','“It will be nobody’s fault.” I have that sentence written down a great many times, from Ombra. It was not true there either.'],
 ['pp','pp-bomb','cass','Four pins, sir, and she did it with a spanner and her teeth. I’d follow that stoker anywhere.'],
 ['pp','pp-bomb','ledger','They gave it a clock. I think that was meant kindly. It is hard to be sure, with people who all wear the same face.'],
 ['pp','pp-told','cass','They’re queuing, sir. Six deep, and saying “after you.” At home they walked out on the ice in their slippers. It’s the same thing. It’s only got better shoes.',$=>$.has('pp-tell')],
 ['pp','pp-told','cass','They’re dancing, sir. All of them. I keep looking at the doors. I know which ones I’d want open.',$=>!$.has('pp-tell')],
 ['pp','pp-told','ledger','I have not seen so long a queue behave so well. I am keeping the count, in case one of them should ask afterward whether they were in it.',$=>$.has('pp-tell')],
 ['pp','pp-told','ledger','Four thousand people are dancing, and not one of them has been told. I have written that down. I have not decided which column it belongs in.',$=>!$.has('pp-tell')],
 ['pp','pp-end','ledger','Captain Pereira asked me what it is like to arrive. I said that I had only done it the once, and that I recommended it.'],
 ['pp','pp-end','cass','There’s a light ahead, sir, and it isn’t going past. I’ve never seen a captain so pleased to be somewhere.'],
 // ---------- Ombra: Caldis (from the Perpetua) and Cass ----------
 ['om','om-farid','caldis','All those years, and the old man put down his hoe to say so. My father would have sent a note. Through a secretary. In verse.'],
 ['om','om-farid','cass','It’s warm, sir. All the time. I keep undoing my collar and doing it up again. …Mr. Reyhani’s father looked at my boots. I think they’re wrong for here.'],
 ['om','om-hale','caldis','A factor in a suit that’s too big for him, with an umbrella where it doesn’t rain. I’ve been that young man, Captain. I had a better tailor, and no more idea.'],
 ['om','om-hale','cass','He’s got an umbrella stand, sir. With an umbrella in it. I think it’s the saddest thing I’ve seen since I left home.'],
 ['om','ls-fight','caldis','They gave a receipt. I do admire that. My people only ever gave a speech.'],
 ['om','ls-fight','cass','They said “sorry,” sir, and they were careful with the sacks. It was still next year’s seed. Being polite about it doesn’t make it an order you ought to follow.'],
 ['om','om-ledger','caldis','A machine in a straw hat has asked me whether I knew anybody who died here. I said no. It wrote that down as though it were an answer worth having.',$=>!along($,'ledger')],
 ['om','om-ledger','cass','It asked me if I knew anybody who died here, sir. I said seven, but not here. It said that it would keep them on a separate sheet.'],
 ['om','me-pump','caldis','It’s saying their names, Captain. I’ve stood in a great many halls where the dead were read out. It was always to make a point. Nobody ever did it just to keep count.'],
 ['om','me-pump','cass','It’s reading out a list, sir. All night, by the sound of it. I did that for five years and thought nobody heard. …Somebody ought to tell it they’re listening.'],
 ['om','om-thirteen','caldis','Mushroom soup, mushroom bread, and a third thing. I have eaten at a great many courts, Captain, and been less well looked after at every one.'],
 ['om','om-thirteen','cass','They say who isn’t here first, sir, and then who is. We only ever did the second part at home. I think we’d got it the wrong way round.'],
 ['om','om-voice','caldis','That’s the whole trick, then. One collar, on one tree, with a company’s name on it. You could hold a planet with less. People have.'],
 ['om','om-voice','cass','“Do not adjust.” That’s a regulation plate, sir, the same as ours. It’s even got the same screws.'],
 ['om','om-choice','caldis','Whatever you’d chosen, somebody was going to call it theft. I’d stand next to you for this one. I don’t say that about many.'],
 ['om','om-choice','cass','Sir, I’d have asked for orders. I want you to know that. And I’m glad that there wasn’t anybody to ask.'],
 ['om','om-done','cass','It’s rain, sir. I’ve read about it. It gets in your ears. …Permission to stand in it a bit longer.'],
 ['om','om-done','caldis','They’ve stopped work to stand in it. Every one of them. I’ve seen coronations that got less attention.'],
 // ---------- Tern: Caldis and Ledger ----------
 ['tn','tn-post1','caldis','A garrison of one, with flour on his ear, and he saluted as if there were a parade behind him. I’ve commanded regiments with less conviction in them.'],
 ['tn','tn-post1','ledger','He said that everyone else was on their rounds. I have looked at the board. The rounds have been a long time.'],
 ['tn','tn-log','ledger','Twelve bunks, and one that has been slept in. He has made the others every day regardless. I recognize the method.'],
 ['tn','tn-strand','caldis','She met us with a shotgun and a cake. That’s a whole foreign policy, Captain. I’ve known ministers who never managed either.'],
 ['tn','tn-strand','ledger','There are ships here that nobody has dug out, and people are living in them. I should like to know who decided that they had stopped being ships. I do not think that anybody did.'],
 ['tn','tn-houses','caldis','Five chairs and five people, so they all stood. The soup was mostly hot water and good manners. I know an empty larder from the front, Captain. I was brought up in one, with gilding on.'],
 ['tn','tn-houses','ledger','I have been given a bowl in every house. I do not eat. I hold it until it is cold, and then somebody says that I have hardly touched it.'],
 ['tn','tn-meet1','caldis','Anybody can speak, and nobody can stop them. My grandmother would have had the building burned. I’d have liked to watch her try it on Mrs. Thorsen.'],
 ['tn','tn-store','caldis','Sand, in flour sacks, on a world without any sand. He had to import his own disgrace. You almost have to respect the freight bill.'],
 ['tn','tn-store','ledger','One herring, on the top of each barrel of ice. He gave it a face. I have found that people who are lying in a ledger will often decorate it.'],
 ['tn','tn-dive','ledger','The net has a tag. “Recovery of assets in lieu.” It is a mile of fish. Somebody wrote that down as a sum, and the sum came out to a town.'],
 ['tn','tn-hulk','caldis','Eight places laid, and seven of them sat down. I’ve been to state funerals, Captain. Nobody ever thought to lay a place for whoever came to find them.'],
 ['tn','tn-hulk','ledger','Seven. I have written them down, with where each one sat. I was asked once what the use of that is. It is so that the eighth place is not the only record.'],
 ['tn','tn-out','caldis','They came out in slippers. One of them brought a table. I’ve seen armies march with less idea of what they were for, and none that I’d sooner have been in.'],
 ['tn','tn-out','ledger','I counted the lamps as they came. I stopped at three hundred, because one of them was a child carrying a saucepan, and I did not know what to put.'],
 ['tn','tn-rask','caldis','He has a carpet, and the lad wiped his feet on it. That’s how it’s done, Captain. You don’t need a crown. You need one carpet, and a cold street outside.'],
 ['tn','tn-truth','ledger','Landfall knew, and used it. That is two entries, Captain. Most people will only want to read the first.'],
 ['tn','tn-hold','caldis','They’re on a third of rations, and they’d painted the Post’s name on those tanks while they were still hungry. That isn’t an enemy. That’s another cold house, with better uniforms.'],
 ['tn','tn-hold','ledger','They are on a third. I have checked their stores against their log. Their log is honest. That is rarer than their bread.'],
 ['tn','tn-meet2','caldis','Nobody voted. It was settled by who could carry what. I’ve sat through a hundred councils that took longer and decided less.'],
 ['tn','tn-meet2','ledger','Thirty tons of oats, in the street, and no list. I offered to make one. A woman said that she had it already, in her head, and that I might hold the pencil.'],
 // ---------- Brendan's Rest: Cass and Caldis ----------
 ['br','br-land','cass','They don’t ask for papers, sir. I had mine out. He asked me if I’d eaten.'],
 ['br','br-land','caldis','I’ve been received by four emperors, Captain. Not one of them ever thought to ask me if I was hungry.'],
 ['br','br-mother','cass','I saluted, sir, and she saluted back, with the headset on upside down. I don’t think she was making fun.'],
 ['br','br-meet','cass','They put their hands up for half a bed, sir. We had a meeting like that at home. It goes very quiet, just before.'],
 ['br','br-meet','caldis','Half a bed each, and it took them a minute. I know two great houses that went to war over a spoon.'],
 ['br','br-cause','cass','I’d had sixteen, sir, in all my time at the Post. I thought that was a lot. …I’m going to need another book.'],
 ['br','br-cause','caldis','I was going to offer somebody my arm. There was a queue of people offering theirs.'],
 ['br','br-letter','cass','“From this end,” sir. That’s a watch. Somebody’s stayed on the wrong side of the door, so that it’d shut.'],
 ['br','br-stand','cass','She took the door *off*, sir. I’ve spent five years keeping one shut. It never once crossed my mind.'],
 // ---------- Moru joins last, and so only ever sees these three when it's over. One thing each, the first time she's taken back ----------
 ['pp',$=>along($,'moru'),'moru','There is a door on this ship marked STAFF. I am standing in front of it. I am finding that I do not know which side of it I am for.'],
 ['om',$=>along($,'moru'),'moru','It is raining, and nobody is going indoors. I am thinking that this is what a door is for, when you are not needing one.'],
 ['tn',$=>along($,'moru'),'moru','They are hanging a sheet where the front door was. They are saying that they had too much door. I am liking these people very much.'],

 // ---------- What one world has heard about another ----------
 ['pp','pp-in','','In the corridor two stewards are talking with their heads together. “It rained,” one says. “On Ombra. All day. My cousin stood in it.” They stop when they see you, and one of them nearly curtsies.',$=>$.has('om-done')],
 ['pp','pp-flicker','','At the next table a man’s laying odds on whether Tern will last the winter. Somebody tells him that they’ve got oats now, thirty tons, and he looks put out and pays up.',$=>$.has('tn-done')],
 ['pp','din-done','','As the plates go out, a steward says, very quietly, “Is it true about the ship in the ice, Captain? Only my brother was on the relief run before that one.” He doesn’t wait to be told.',$=>$.has('tn-done')],
 ['pp','pp-told','','Somebody near the back says, “It’s the ones who did the rain.” It goes along the row. People who wouldn’t move for a steward move up for you.',$=>$.has('om-done')],
 ['om','om-farid','','There’s a newspaper on the rail, a month old, from Halfway. LINER SAFE, it says, and underneath, smaller: *Guests told the lanes are closing.* Somebody’s drawn a ring round the second part.',$=>$.has('pp-end')&&$.has('pp-tell')],
 ['om','om-farid','','There’s a newspaper on the rail, a month old, from Halfway. LINER SAFE, it says. *A small fault in the drive. Guests were not disturbed.* Somebody’s drawn a ring round “not disturbed,” and put a question mark.',$=>$.has('pp-end')&&!$.has('pp-tell')],
 ['om','om-hale','','Mr. Hale has a memorandum pinned up over his desk. *Re: the liner.* *Staff are reminded that the* Perpetua *affair was a matter for the Houses, and is not to be discussed with growers.* He’s underlined “not” himself. Twice.',$=>$.has('pp-end')],
 ['om','om-thirteen','','One of the old men has heard about Tern. “Walked out on the ice,” he says. “In their slippers. For oats.” He thinks about it. “We’d have had to take our boots off first,” he says. “Out of respect.”',$=>$.has('tn-done')],
 ['tn','tn-strand','','There’s a picture of the *Perpetua* on the wall of the first hull, cut out of a magazine. Somebody’s written on it, in pencil: *they told them.* It’s been put where the children can read it.',$=>$.has('pp-end')&&$.has('pp-tell')],
 ['tn','tn-strand','','There’s a picture of the *Perpetua* on the wall of the first hull, cut out of a magazine. All those lit windows. Somebody’s written on it, in pencil: *and us with one lamp.*',$=>$.has('pp-end')&&!$.has('pp-tell')],
 ['tn','tn-meet1','','Before it starts, a man two rows back says that there’s water on Ombra again, and nobody’s charging for it. Nobody answers. You can hear three hundred people deciding not to ask how.',$=>$.has('om-done')],
 ['tn','tn-hold','','The ensign’s heard of you. “You’re the ones from the liner,” he says. “They said you’d told four thousand people the truth, and they queued.” He looks at the empty tanks. “I’d wondered what that would be like.”',$=>$.has('pp-end')&&$.has('pp-tell')],
 ['br','br-land','','There’s a list chalked up by the stair, of where people have come from. It’s mostly Pell. At the bottom, in a different hand: *Ombra, 2. They say it’s raining. They came anyway, to tell us.*',$=>$.has('om-done')],
 ['br','br-full','','In the kitchen there are sacks with GOOD WISHES stenciled on the side. “Tern sent them,” says the nun. “A sledge, a tug, and a man with a cough. They’d got thirty tons, and they sent us two. I’ve not had the heart to work out what that is as a share.”',$=>$.has('tn-done')],
 ['br','br-mother','','Mother Ita has a postcard of the *Perpetua* propped on the ladder. “Nine hundred empty cabins, I’m told,” she says. “I’ve written. I’ve not had an answer. I’ve written again, in bigger letters.”',$=>$.has('pp-end')],
 // ---------- The captain’s own search, on the one world that had nothing of it ----------
 ['pp','pp-ilya','','On the purser’s desk the passage book’s open at an old page. One line has a ship’s name in the margin, in pencil: yours. A berth through to Kestrel, booked the week after you said that you were full. Paid for, and never taken. The initial’s an F.'],
];
const PORT={pp:'pp',om:'om',tn:'tn',br:'br'};
// The big choices. Each one pleases somebody already; this is who it costs. Whoever it is says so once, if they were there, and thinks it either way.
//   [flag, who, how much, what they say]
export const COSTS=[
 ['pp-tell','neve',-1,'And if the yards go dark, that’s on us as well. I’d still sooner know. I only want it written down that I said so.'],
 ['om-off','caldis',-1,'You’ve given away the only lever on this planet, Captain. I’d have kept it in a drawer. I’d have hated myself, and I’d have kept it.'],
 ['om-farm','neve',-1,'A key’s a key. Somebody uses it in the end. It’s only ever a question of whose turn it is.'],
 ['om-hale','tomas',-2,'That’s my father’s rain, Captain. You’ve hung it round the neck of a man in a company suit. He’s a nice man. They were all nice men.'],
 ['tn-earth','neve',-1,'You’ve pointed them at a government, Captain. A kind one. They all start kind.'],
 ['tn-league','cass',-1,'It’s their street, sir. I know it is. It’s only that I swore to the other one.'],
 ['tn-trade','juno',-1,'So they’re landlords now. Two hundred hulls, and people with no beds. I’ve seen how that goes. So have you.'],
 ['tn-own','tomas',-1,'On their own. Yes. I was on my own for a good while. You get very good at it, and then one winter you aren’t.'],
 ['ha-law','juno',-1,'That’s everybody in those wards you’ve just bet, Captain, on a law. I hope it’s a good one.'],
 ['ha-sums','moru',-2,'I am not arguing with the sums. I am remembering them.'],
 ['me-land','neve',-1,'If the cordon comes, they’re all inside together. I’m not saying don’t. I’m saying that I counted the doors, and there’s the one.'],
 ['me-tents','moru',-1,'Outside. Yes. I am minding it. I am saying so once.'],
 ['me-swap','tomas',-1,'Sixty sick people, in boats, to places that have only just got on their feet. I’d have liked to ask them first.']];
async function settle($){for(const[flag,who,n,line]of COSTS){if(!$.has(flag)||$.has('co:'+flag))continue;$.set('co:'+flag);$.like(who,n);if(along($,who))await $.say([[who,line]])}}
const key=(w,flag,by)=>`vo:${w}:${typeof flag==='string'?flag:'here'}:${by||'_'}`;
// Said as a scene ends. here: which world this is
export async function after($,here){if(!$.has('act2')||$.has('ac'))return;await settle($);if(!here)return;let n=0;const who=new Set(),now=new Set();
  for(const[w,flag,by,line,ok]of VOICES){if(w!==here)continue;const k=key(w,flag,by);if($.has(k)&&!now.has(k)||now.has(k+'!'))continue;if(!(typeof flag==='function'?flag($):$.has(flag)))continue;
    $.set(k);now.add(k);if(ok&&!ok($))continue;if(by!==''&&(!along($,by)||who.has(by)||n>=2))continue;if(by===''&&who.has(''))continue;who.add(by);now.add(k+'!');n++;await $.say([[by,line]])}}
