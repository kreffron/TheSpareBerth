// What you’ve found out so far: people, powers, places, and what’s tried to kill you. Nothing’s in here before you’ve come across it.
import {BEAST} from './beasts.js';import {PLACES} from './places.js';
const met=w=>S=>!!S.met?.[w]||[...(S.crew||[]),...(S.bench||[])].includes(w),seen=(...p)=>S=>p.some(q=>(S.seen||[]).includes(q)||S.place===q),has=(...f)=>S=>f.every(x=>S.flags.has(x)),yes=()=>true;
// [name, when you know about it, what it says, …[more, once this is true]]
export const CODEX={
  'The crew':[
    ['Juno Abara',met('juno'),'Pilot. Thirty-eight. Born owing eleven thousand marks to Dray Consolidated. She ran mine rescue on Inari for sixteen years, and brought up two hundred and twelve people. She’ll tell you about the nineteen.',[seen('town'),'She’s got a daughter, Imani, who’s nine. If the debt isn’t cleared by the time that Imani’s fourteen, it’s Imani’s.']],
    ['Tomas Reyhani',met('tomas'),'Engineer. Sixty-one. Two fingers short on the right hand. Forty years with Oyelaran Transit, and then he asked a question in a meeting. He apologizes to machines.',[seen('prom'),'His husband Ilya signs the notices that say the closed lanes are temporary. They hadn’t spoken for two years.']],
    ['Neve Calloway',met('neve'),'Twenty-nine. Grown, not born: Meliora made forty of her year to work in bad air, and then lost interest. A ferry pilot found her living in a cargo lock. She moves people who need moving. Never cargo.'],
    ['Caldis Vo Annath',met('caldis'),'The last prince of a house that’s ruled nothing for nine hundred years. Eleven wars, all of them small, all of them lost. He wears one glove. He’ll tell you why, at length, and it won’t be true.'],
    ['Ledger',met('ledger'),'An audit machine, in a farmer’s hat. It spent thirty-one years alone in a buoy, counting ships. It’s counting people now, and it means to finish.'],
    ['Cass Idowu',met('cass'),'Patrolman, Post Eleven. Twenty-three. There were twelve of them. He’s been standing all twelve watches.'],
    ['Moru Keeps-the-Door',met('moru'),'Orun. Two hundred and twenty years old. She’s been a pilot, a midwife, a mother of six, and a judge who resigned. The bells on her shoulders are one for each person she’s sat with at the end.']],
  'Powers':[
    ['The Earth Protectorate',yes,'Courts, treaties, and a patrol fleet that’s mostly paint. Two hundred years without a war between worlds. It hasn’t paid anybody lately.',[seen('arrivals'),'It’s run from Secunda, by a council that was appointed by somebody who’s stopped answering.']],
    ['Dray Consolidated',seen('town','bay','kestrel'),'Mining. If you’re under the ground anywhere in the Hyades, then you’re under it for Dray. Its rescue crews will go down any shaft, for anyone. Its debts pass from parent to child.'],
    ['Meliora',S=>seen('terrace','under','works')(S),'It makes air, and weather. It gave fourteen dead worlds a sky.',[seen('terrace'),'It can turn the rain off. It has, once, over an unpaid bill. Four thousand people died of it.']],
    ['Oyelaran Transit',yes,'Engines, and the lanes. Every ship that goes faster than light does it on theirs. The plate on the wall says that they’ve never left a ship stranded.',[has('om-done'),'The plate’s wrong. There’s a ship called the *Patience*.']],
    ['Landfall',seen('kestrel','town'),'Rebels, if you’re the Protectorate. Neighbors, if you’re not. They think that people ought to govern the ground they’re standing on.',[seen('post','strand'),'Five years ago they let a place called Corrigan Station go dark, to make a point. It hadn’t been emptied.']],
    ['The Continuance',seen('pier','loop','union'),'What’s left of the government of Earth, or what says that it is. Good coats. Lists.']],
  'How things are':[
    ['The Hyades',yes,'A few hundred young stars, a hundred and fifty-three light-years from Earth. Nothing ever had time to grow here. Every breath you’ve ever taken was made by somebody.'],
    ['The Common Air',yes,'The oldest law there is. Nobody’s refused air, water, or a berth. Enemies keep it. It isn’t written down anywhere, because nobody ever thought that it’d have to be.'],
    ['Lanes',yes,'Roads, more or less, laid across the dark by people who’ve been dead for a long time. You need one at each end. They’ve been closing, one by one, and every notice says “temporary.”'],
    ['Marks',yes,'Money. It’s got Earth’s seal on it. People have started to look at the seal before they take it.'],
    ['Shields',yes,'A box on your collarbone, and about a hand’s width of air that doesn’t like being pushed. Bullets hardly bother it. Shock goes straight through. Leave it alone for a turn, and it comes back.'],
    ['The gift',S=>[...(S.crew||[]),...(S.bench||[])].includes('ledger')||S.hero.cls==='adept'||S.hero.cls==='riftblade'||seen('stair')(S),'Some people can move things without touching them. Most of them were children beside the old lanes. On Pell it’s lucky. On Inari they won’t work a shaft with you. On Brendan’s Rest nobody asks.'],
    ['Bonds',seen('town'),'What Dray calls it when it owns you. You’re billed for your bed, your boots and your air. A good week is one where you only go a little further into it.'],
    ['The letter',yes,'Sealed, from Earth, and addressed to somebody on Secunda. You’re only the post.',[has('act2'),'It was sent in pieces, so that nobody could sit on it. There are four, in four places.'],[seen('arrivals'),'You’ve read the first page. *No fleet. No money. Look to your own defense, and your own bread.*'],[seen('pier'),'The second page is a distress call.']]],
  'Peoples':[
    ['Orun',seen('town','under'),'More than two meters tall, and nearly as wide. They live for about two hundred and fifty years, in the cold, so indoors they wear a suit. They see heat. An Orun’s second name is the thing that they’ve done most.',[seen('stair'),'In 2646 one of their haulers answered the first call for help that people ever made out here. That’s where the Common Air comes from.']],
    ['Sael',seen('town','under'),'About a meter and a half, quick, and always halfway through a sentence. Grown at seven, a grandparent at twenty-five, gone by forty. They don’t write contracts. The family will still be there.'],
    ['Vashenti',seen('town','prom'),'Tall, blue or gray, and very polite. Nine hundred years ago they had two hundred worlds. They lost them slowly, and somebody called every loss temporary. When a Vashenti family starts packing, the neighbors notice.'],
    ['Echoes',seen('candle'),'Something gets into dead ships. It follows warmth, and it says what it’s heard. Mostly what it’s heard is somebody knocking.',[seen('thirteen','undercroft'),'Moru asked the question. What if they aren’t copying? What if they mean it?']]],
  'People you’ve met':[
    ['Overseer Rusk',met('rusk'),'Runs the dock on Inari for Dray. A jaw that was broken once, and set by somebody in a hurry.',[seen('deep','mine'),'It was Juno who broke it. Rusk was her second for seven years. She’s Imani’s godmother.']],
    ['Imani',met('imani'),'Nine. Juno’s. She’d like it to be known that she isn’t scared of anything, and she’s got a list.'],
    ['Hadda Lifts-the-Roof',met('hadda'),'An Orun, in the Lower Row. Nine years ago a roof came down, with her under it, and then it wasn’t down. Now it’s her name. She says to be careful what you do well.'],
    ['Tikk',met('tikk'),'Has a stall in the Lower Row, and nine children, who’ve all sat on the stock.'],
    ['Advocate Oriel',met('oriel'),'Vashenti, and a lawyer. The two are nearly the same word.'],
    ['Sefa',met('sefa'),'She’s kept a lamp in the window for somebody who didn’t come up. It isn’t hope. It’s manners.'],
    ['Gerald',met('gerald'),'Lives in the intake pipe. Doesn’t want to talk about it. Will talk about it.'],
    ['Stationmaster Marrable',met('marrable'),'Kestrel Waystation. A hundred and ninety people are waiting for a lane that isn’t going to open, and she’s got to tell them something every morning.'],
    ['Brother Anselm',met('anselm'),'A lay brother from Brendan’s Rest, a long way from home. He’s got a bag with everything in it. He’ll sit with anybody.'],
    ['Commander Sable',met('sable'),'Black helmet, good boots, and always one door behind you. She wants the letter.',[has('br'),'She’s Caldis’s twin sister. Her name’s Ilune.']],
    ['Director Haskin',met('haskin'),'Runs Inari, in the sense that his name’s on it.'],
    ['Odile Marchand',met('odile'),'Chief Steward of the *Perpetua*. She knows where everybody’s sitting. She knows where everybody *ought* to be sitting.'],
    ['Madam Ishani Varma',met('varma'),'Owns the *Perpetua*, and a good deal of Pell. She hasn’t raised her voice since she was a girl.'],
    ['Mr. Oyelaran',met('oyel'),'The Oyelaran in Oyelaran Transit. He wears two watches.',[has('om-done'),'One of them’s his sister’s. She was first officer of the *Patience*. For her, it’s been about forty minutes.']],
    ['Nan Orla',met('orla'),'Ombra. She remembers it when the sky was still orange. She’s got a kitchen, and you’re going to sit down in it.'],
    ['Factor Hale',met('hale'),'Meliora’s man on Ombra. He’s got a key to the rain, and he hasn’t slept.'],
    ['Wick',met('wick'),'Looks after the lamps at Lantern Landing. Knows which ones have gone out by themselves, and which ones haven’t.'],
    ['Una Thorsen',met('una'),'She speaks last, at the meeting on Tern. People have noticed that it’s generally what happens.'],
    ['Aksel Rask',met('rask'),'Landfall. Easy to like. He’d go a long way for a friend, and he’d take the friend with him whether they wanted to come or not.'],
    ['Commander Vane',met('vane'),'The Protectorate, on Tern, with orders. They’re very clear orders. That’s what’s the matter with them.'],
    ['Mother Ita',met('ita'),'She runs Brendan’s Rest, mostly from up a ladder, and mostly with somebody holding the bottom of it.'],
    ['Brother Fintan',met('fintan'),'He was a surgeon, in the little war on Pell. He’s done everything there is to do on a hospital trolley, except for the brakes.'],
    ['Captain Rosalind Tovar',met('ros'),'Has a ship with plague on it, and nowhere to put her down.'],
    ['Resident Maren Achterberg',met('maren'),'Runs Secunda. She’d known what was on the first page for eleven weeks, and she told nobody, because she thought that it’d start a war.'],
    ['Lupe Marchetti',met('lupe'),'Harbormaster of Chicago. There aren’t many ships. She meets every one.'],
    ['Miss Winifred Okafor',met('winnie'),'One of the six who typed the letter. She’s at Union Station now, with a clipboard, and she’d like the other five to know that somebody answered.'],
    ['Honor Whitcombe',met('whit'),'Of the Continuance. She’s got nine thousand seats, and she’s chosen who’s sitting in them. She thinks that somebody had to.'],
    ['Cardinal Wieczorek',met('card'),'He’d like you to call him Tomasz. There are eleven hundred cots between the pews of Holy Name, and he’s the one up the ladder, changing the bulbs.'],
    ['Augie',met('augie'),'Fifty-one years under the lake, looking after the Lungs. He hits them. One of them stopped, and he took it personally.']]};
// Creatures come off what you’ve fought; places come off where you’ve been
const PLACE_LINE={ship:'A courier, and the oldest one still flying. Built to carry eleven people and a lot of rope. She pulls to the left.',town:'A company town on a mining moon. Every door’s got a number, and every number’s got a bill.',kestrel:'A waystation. You’re only meant to be here for an hour.',candle:'An ore hauler that should have come in six years ago. It’s been calling for help ever since.',prom:'The *Perpetua* never docks. Her passengers prefer it that way.',terrace:'Ombra. Farms up in the light, and a forest underneath that nobody planted on purpose, or not like *that*.',strand:'Tern stopped paying its taxes, and then it stopped apologizing. There’s a lamp in every window.',stair:'Brendan’s Rest. An island, an abbey, and a door that hasn’t been shut in two hundred years.',arrivals:'A ring with a city on the inside. Everybody important’s here, and nobody’s in charge.',pier:'Earth. It’s hot, and there’s a lake.',lungs:'Three engines under Lake Michigan. They’re the only reason that anybody in Chicago’s breathing.'};
export function pages($){const S=$.S,o=[];for(const h in CODEX){const l=CODEX[h].filter(e=>e[1](S)).map(e=>[e[0],[e[2],...e.slice(3).filter(m=>m[0](S)).map(m=>m[1])].join(' ')]);if(l.length)o.push([h,l,CODEX[h].length])}
  const pl=[...new Set([S.place,...(S.seen||[]),'ship'])].filter(p=>PLACE_LINE[p]).sort((a,b)=>Object.keys(PLACE_LINE).indexOf(a)-Object.keys(PLACE_LINE).indexOf(b)).map(p=>[PLACES[p]?.name||p,PLACE_LINE[p]]);o.push(['Places',pl,Object.keys(PLACE_LINE).length]);
  const f=Object.keys(S.foes||{}).filter(k=>BEAST[k]).map(k=>[BEAST[k][0],`${BEAST[k][1]} ${BEAST[k][2]} You’ve met ${S.foes[k]}.`]);if(f.length)o.push(['What’s tried to kill you',f,Object.keys(BEAST).length]);return o}
