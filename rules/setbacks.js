// Things that go wrong, and stay wrong. Two of them depend on the order in which the Perpetua, Ombra and Tern were finished:
// the one that was finished first comes apart again before Secunda, and the one that was left till last is already hurt when you get back to it.
// (Cass's arrest and Brother Anselm's last day are written into the Secunda chapters themselves: ring.js, ring2.js and ring3.js.)
import {tell,choose,aboard} from './kit.js';import {MAP,THREE} from './leave.js';import {S3} from './ring.js';import './ring2.js';import './ring3.js';import {C} from './chicago.js';import {REM} from './remarks.js';
const f=($,...x)=>$.has(...x);
const find=(w,k)=>[...w.story,...w.story.flatMap(c=>c.parts||[])].find(c=>c.f===k);
const at=(w,k,o)=>{const c=find(w,k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{if(o.first)await o.first($);if(await run?.($)===false)return false;if(o.last)await o.last($)}};

// ---------- keeping the order ----------
// Called when one of the three is finished. An old save has no list, so it starts from whatever's already over.
export function mark(S,k){if(!THREE.includes(k))return;const o=S.order||=THREE.filter(x=>x!==k&&S.flags.has(MAP[x].over));if(!o.includes(k))o.push(k);
  if(o.length===2)S.flags.add('late-'+THREE.find(x=>!o.includes(x)))}
// What it says on the card at the end of the one you came to last
export const HURT={pp:'The lane to Pell shut before you came back. Nobody aboard was given the choice.',
  om:'You came to Ombra last. Two terraces had gone to dust by then, and they won’t be planted this year.',
  tn:'You came to Tern last. Skerry had read out four names by then.'};

// ---------- the one you left till last ----------
const LATE={
 pp:$=>tell($,`The *Perpetua*'s where you left her. There are fewer lights in her than there were.
   The dance band's on the radio. Under it there's a man reading out the lanes, the way that they read the weather.
   "…Pell. Closed, as of Tuesday. Passengers for Pell are asked to see the purser."
   juno: Half that ship's got somebody on Pell.
   tomas: We'd have been back a month ago, if we'd finished here first.
   Nobody says anything to that. It's true.`),
 om:$=>tell($,`Ombra's half in the light and half out of it, the way that it always is. The farm band's on the radio.
   "…Rain today, one hour, at six. The bottom two terraces are stood down. There's room in the packing sheds for anybody from the bottom two. Bring a blanket."
   tomas: ${f($,'om')?`It was three hours when we left.`:`It was three hours when they sent for us.`}
   juno: We went to the other two first.
   Nobody says anything to that. It's true.`),
 tn:$=>tell($,`Tern's white, all the way round. There's one light on it, and that's Skerry.
   The harbor's on the radio. It's a woman, reading a list, and the list is names. It isn't long. She gets to the end, and she says the date, and then it's the wind.
   "…That's four, since the last boat. Wind's northwest."
   neve: They read them out. They don't say what of.
   tomas: Nobody reads a list like that for nothing.
   juno: We'd have been here a month ago, if we'd come here first.`)};
export async function late($,k){if(!LATE[k]||!f($,'late-'+k)||f($,'late-seen')||f($,MAP[k].over))return;$.set('late-seen');await LATE[k]($)}

// ---------- the one you finished first ----------
const UNDONE={
 pp:async $=>{await tell($,`There's a letter for Tomas. It came over on the mail boat, at the Rest, and it's taken him three days to open it.
   tomas: It's from Ilya. He's put all of his commas in the right places. I knew that it was bad.
   tomas: The House's debts were sold, the week after we left. Somebody bought the lot, for the hull and the air in her. The breakers are aboard. They've begun at the top. They've had the glass out of the Stargazers' Walk.
   ${f($,'pp-tell')?`tomas: They all know the truth. It hasn't stopped anything. It turns out that you can know a thing perfectly well, and still be put ashore.`:`tomas: You had the floor. You had the whole of House Varma. It went with the debts. Nobody thought to ask who was holding those.`}
   tomas: He signed the notices himself. He says that somebody had to do it in good grammar.
   caldis: One always supposed that she'd be there. It was rather the point of her.`);
  await choose($,'He\'s folded it up very small.',{back:['"We could go back."',`tomas: And do what? We did it. That was us, doing it. It lasted five weeks.`,{like:['tomas',2]}],
   sorry:['"I\'m sorry, Tomas."',`tomas: He's all right. He says that there's a queue, and he's in it. He says that it's very well punctuated.`,{like:['tomas',3]}],
   who:['"Who bought her?"',`ledger: The buyer is a number. I have looked for the person behind it. There is a timetable behind it.`,{like:['ledger',2]}]})},
 om:async $=>{await tell($,`Ledger's in the hold, with the radio on. He's been there for some time.
   It's the farm band, from Ombra. Somebody's left a set switched on in a packing shed. What it's picking up is a fire.
   ledger: Clearance came back. There was nobody between them and the terraces. ${f($,'om-off')?`There was no key for them to take. So they brought the torch.`:f($,'om-farm')?`The farmers had the key. It is not much use against a torch.`:`Mr. Hale had the key. He gave it to them. I do not blame him. He was always frightened.`}
   ledger: The lower terraces are gone. The oldest tree is standing. I do not think that they dared.
   ledger: I had ruled a line under the count. Four thousand, one hundred and eighteen. I have had to rub it out.
   ledger: Four thousand, one hundred and nineteen. I do not have the name yet.`);
  await choose($,'All of his lights have gone down to one.',{name:['"We\'ll find out who it was."',`ledger: Yes. It is the least that is owed. It is also the most that I can do. I find that hard.`,{like:['ledger',3]}],
   did:['"We did what we could."',`ledger: We did. I have it entered. It is a true entry. It does not make the other one any smaller.`,{like:['ledger',1]}],
   off:['"Turn it off, Ledger."',`ledger: I would rather not. Somebody should be listening. The wood did it for two hundred years, and nobody thanked it.`,{like:['ledger',2]}]})},
 tn:async $=>{await tell($,`Cass has the radio on for Skerry, the way that he does at supper. It's Ragna Sorley, reading the harbor news. She's reading it flat.
   "…And there's a lock on the store," she says. "It went on Tuesday. I never thought that I'd read that out. It's a good lock. It came off one of the hulls."
   "Fourteen have moved out to the hulls, with a stove. They say that they aren't coming back to a town with a key in it."
   cass: There's never been one, sir. I used to put that in the log. Under "nothing to report."
   ${f($,'tn-earth')?`neve: They signed a paper that said they'd share. In big letters. I saw them do it.`:`neve: It was settled in the street. Among the sacks. I was there.`}
   neve: It's gone, hasn't it? It didn't even take two months.`);
  await choose($,'Cass has turned it down. He hasn\'t turned it off.',{una:['"Does Una know?"',`cass: She's on the mail boat, sir, with the others. She'll hear it when she lands. I'd sooner that it wasn't from a stranger.`,{set:'un-una',like:['cass',2]}],
   who:['"Who\'s got the key?"',`cass: She didn't say, sir. I don't think that it matters who. I think that it matters that there is one.`,{like:['cass',3]}],
   back:['"We could go back."',`neve: And stand in the street again? We can't live there. That was the whole trouble with it.`,{like:['neve',2]}]})}};
// On the way to Secunda. The first of the three that you finished has come apart behind you.
export async function undone($){const k=$.S.order?.[0];if(!UNDONE[k]||f($,'un-told'))return;$.set('un-told','un-'+k);await UNDONE[k]($);
  await tell($,`juno: So that's one. There were three.
   Nobody asks her which one's next.`)}
// And some of them are in the queue
const QUEUE={
 pp:`There's a woman in the queue in a ball gown, with a numbered ticket pinned to the front of it. She's carrying a dinner gong.
   "You're the one from the *Perpetua*," she says. "You were marvelous. Everybody said so."
   "They let us keep one thing each," she says. "I can't think why I chose this."`,
 om:`There are farmers in the queue. You can tell by the hands. One of them's got a sack of seed beans, and he won't put it down, even for the stamp.
   "It rained properly for a month," he says. "I'd like you to know that. We'd never seen it do that."`,
 tn:`There's a boy from Skerry in the queue, with a sledge. There isn't any snow. He came on the mail boat, behind Una's lot, and he says that he isn't going home to a lock.
   "It was good, though," he says. "When it was in the street. I was there for that."`};
at(S3,'a3-land',{last:async $=>{const k=$.S.order?.[0];if(f($,'un-told')&&QUEUE[k]&&!f($,'un-queue')){$.set('un-queue');await tell($,QUEUE[k])}}});
at(S3,'po-tern',{last:$=>f($,'un-una')&&aboard($,'cass')?tell($,`una: Cass. You've a face like a wet Sunday. What's happened at home?
   He tells her. He stands up to do it.
   una: A lock.
   una: Well. I'll have it off when I get back. And I'll want to know whose idea it was, and I shall ask them to tea.`):null});

// ---------- afterward ----------
at(C,'ci-dunes',{first:$=>f($,'an-gone')?tell($,`Moru's put the bag down in the sand. She's been carrying it since Secunda, and this is the first time that she's opened it.
   moru: There is a candle. He was saying that it is for if you are frightened. Or if you are not.
   It takes her three goes, in the wind.`):null});
REM.push(
 ['an-gone',`moru!: I am looking in the bag. There is everything in it. There is also a spoon, with his name scratched on.`],
 ['an-gone',`ledger!: I have Brother Anselm in the book. I have put him under "kept". I will defend the entry.`],
 ['an-gone',`tomas!: I made the soup his way. From the bottom. It still doesn't work.`],
 ['cs-back',`cass!: I've a milk bill in my pocket, sir. It says that I was properly relieved. I read it when I can't sleep.`],
 ['un-pp',`tomas!: Ilya's written again. They've let him keep the purser's stamp. He says that it's the only part of her that still works.`],
 ['un-om',`ledger!: I have the name. She was called Solange Achebe, and she was going back for a goat. I have written it in.`],
 ['un-tn',`cass!: I've started the log again, sir. There's a line in it now for the lock. I'd like to be the one who crosses it out.`]);
