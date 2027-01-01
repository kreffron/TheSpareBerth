// The ship was Commander Sable's, and you took it. Nobody's forgotten: not Traffic, not Customs, and not her.
// Four places where it comes up again: a hail on the first flight of Act 2, a form on Secunda with her standing beside you, the night that she asks for it back, and the last evening.
import {tell,choose} from './kit.js';import {L} from './extra1.js';import {S3} from './ring.js';import './ring2.js';import {C} from './chicago.js';import {REM} from './remarks.js';import {grain} from './grain.js';import {B} from './rest.js';import './rest2.js';import './rest3.js';import './rest5.js';import './ring3.js';import './ring4.js';
const f=($,...x)=>$.has(...x);
const find=(w,k)=>[...w.story,...w.story.flatMap(c=>c.parts||[])].find(c=>c.f===k);
const at=(w,k,o)=>{const c=find(w,k);if(!c)throw new Error('No chapter '+k);const run=c.run;c.run=async $=>{if(o.first)await o.first($);if(await run?.($)===false)return false;if(o.last)await o.last($)}};
L.cast({ptraffic:['Protectorate Traffic, on the radio',null]});

// ---------- the first flight: she's still in the hull ----------
export async function hail($){if(f($,'hers-hail')||!f($,'anchor'))return false;$.set('hers-hail');
  await tell($,`The set clicks, on the second day out. Nobody's touched it.
   ptraffic: Cutter Sixty-Two, good evening, ma'am. You're on my board, and you're cleared straight through. I'm not to keep you.
   juno!: It's still telling everybody that it's hers. It's in the hull. I've had the panel off. There isn't a switch.
   ptraffic: And the lads on the night desk would like to know if you got him, ma'am. The one with the letter.`);
  await choose($,'The lamp on the set is green. He\'s waiting, and he\'s being polite about it.',{
    lie:['"I got him. Carry on."','',{skill:'deception',dc:15,win:`ptraffic: Thank you, ma'am. I'll tell them.
      You can hear a chair go back. He's stood up to say it.
      neve!: You're good at her. I don't know that I like it.`,lose:`ptraffic: …Yes, ma'am.
      He's a long time clicking off.
      cass: She'd never have said "carry on," sir. She says "thank you." She says it to everybody. It's how you know that it's her.`,won:'hers-lie',set:'hers-heard',like:['neve',-1]}],
    true:['"This isn\'t the commander. I took her ship. She was in mine at the time."',`It's so quiet that you can hear his pencil.
      ptraffic: I've got to put something, you see. There's "lost," and there's "lent."
      ptraffic: I've put "lent." It's only until somebody asks me.
      cass: He'll have to sign that, sir. With his name.`,{set:['hers-true','hers-heard'],lean:'h1',like:['cass',2]}],
    quiet:['Say nothing. Let him think that she\'s busy.',`The lamp stays green for a full minute. Then it goes out.
      juno!: There's a card by the set. It's in her writing. "If I don't answer, I'm thinking. Don't call again."
      juno!: She'd have hated us.`,{set:'hers-quiet',lean:'d1'}]});
  await $.ui.refresh?.();return true}

// ---------- Secunda: there isn't a box for it. She's standing next to you ----------
at(S3,'a3-land',{last:async $=>{if(!f($,'anchor'))return;
  await tell($,`There's a woman at the Customs desk, in a cardigan, with a form that she's been saving.
   pruett: One Protectorate cutter, number sixty-two, in the name of a Commander I. Sable. She's been stamped in at four ports, and signed for at none. You aren't her, dear.
   ilune: No. I am.
   pruett: Then you'll know what I'm to put. I can't put "stolen." There isn't a box. I've got "lost," "lent," and "lapsed."
   Ilune looks at you. She isn't going to help.`,
   f($,'hers-true')&&`pruett: Somebody in Traffic's already put "lent." It's a young man's writing. He's pressed very hard.`);
  await choose($,'Her pen\'s over the boxes. There are six people behind you, and none of them is in a hurry.',{
    lent:['"Lent."',`ilune: Was she? I don't remember being asked.
      pruett: That'll do for the form. It wouldn't do for me.`,{set:'hers-lent',lean:'d1'}],
    lost:['"Lost. She lost it."',`ilune: I did. I knew where she was, the whole time. It isn't the same as having her.
      pruett: I'll put the day that you noticed, dear.`,{set:'hers-lost',like:['neve',1]}],
    margin:['"Put what happened. In the margin."',`She does. It takes the margin, and the back, and a second sheet that she has to go and fetch.
      pruett: The commander gets a copy. That's the rule. She's thirty days to reply.
      ilune: I'll read it tonight.
      ledger: It is an admirable rule. I have never seen it kept before.`,{set:'hers-margin',lean:'h1',like:['ledger',2]}]})}});

// ---------- the night before: she asks, once ----------
at(S3,'a3-eve',{last:async $=>{if(!f($,'anchor'))return;
  await tell($,`There's somebody on the ladder up to the old cockpit, with a lamp in her teeth. It's Ilune. She's mending the third rung.
   ilune: I'd been meaning to have it seen to. For six years.
   She doesn't look round.
   ilune: I'd like her back, Captain. Not tonight: I can see that you're using her. When you've finished.
   ilune: I won't ask twice. I've only just found out how to do it once.`);
  await choose($,'She\'s holding the wrench out to you, handle first. She doesn\'t seem to know that she\'s doing it.',{
    promise:['"When we\'ve finished. You\'ve got my word."',`ilune: Thank you.
      She says it the way that she says it to everybody. It's how you know that she means it.`,{set:'hers-promise',lean:'h1',like:['caldis',2]}],
    keep:['"No. She\'s the *Spare Berth* now. She isn\'t anybody\'s."',`ilune: No. I don't suppose that she is.
      ilune: I had her for six years, and I never once had a guest.
      She tightens the last bolt, and gives you the wrench.`,{set:'hers-keep',lean:'s1',like:['juno',2]}],
    berth:['"She\'s yours. So\'s the berth in her. They go together."',`ilune: That isn't what I asked for.
      "No."
      She goes on with the rung. It takes her a long time. Nobody's ever seen her be slow at anything.`,{set:'hers-berth',lean:'m1',like:['caldis',3]}]})}});

// ---------- the last evening ----------
at(C,'ci-dunes',{first:$=>f($,'hers-promise')?tell($,`There's a Protectorate dock slip clipped into the log, filled in ahead of time, in Juno's writing. The date's been left blank. Under "Condition" she's put: *Galley clean. Third rung mended.*`)
  :f($,'hers-keep')?tell($,`Somebody's painted a number on the inside of the galley hatch: small, where you'd only see it if you knew to look. It's sixty-two. Nobody's said who.`)
  :f($,'hers-berth')?tell($,`There's a second cup out on the galley table, on a mat. Caldis put it there. He says that it's only in case.`):null});

REM.push(
 ['hers-lie',`cass!: You told Traffic that you were a commander, sir. I looked it up. It's four years. I haven't written it down.`],
 ['hers-true',`cass!: That lad in Traffic's been moved to a desk with no radio, sir. He sent a card. He says that he'd put "lent" again.`],
 ['hers-margin',`ledger!: Mrs. Pruett has sent me a copy of her margin. She has numbered the paragraphs. I did not ask her to.`],
 ['hers-keep',`juno!: She still reaches for the light by the hatch without looking. Every time. I've stopped watching her do it.`]);

// ---------- and three more evenings when one of the crew goes against the grain ----------
at(B,'br-done',{first:grain});at(S3,'a3-call',{first:grain});at(C,'ci-down',{first:grain});
