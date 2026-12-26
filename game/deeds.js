// When the story says that somebody does something, they do it.
// Reads a line of narration and works out who moves, and how. No drawing here, so it can be tested on the whole script.
const HE='(?:his|her|their|your|both|the)';
// what the words look like, the motion, and whether they stay that way till the scene is over
const DEEDS=[
 [`(?:kneels?|knelt|kneeling|(?:gets?|goes|go|going|gone|got|is|’s|'s|drops?|went) (?:down )?on(?:to)? one knee)\\b`,'kneel',1],
 [`(?:(?:gets?|goes|go|falls?|drops?|sinks?|is|’s|'s) (?:down )?(?:on|to|onto) ${HE} knees|prays?|is praying|says? a prayer|crosses (?:himself|herself|themselves))\\b`,'pray',1],
 [`salutes?\\b(?! back)`,'salute'],[`salutes? back\\b`,'salute'],
 [`(?:bows?|takes? a bow|makes a (?:small |little |deep )?bow|bows? ${HE} head)\\b`,'bow'],
 [`(?:waves?|waving|raises? a hand|lifts? a hand)\\b(?! (?:it|that|this|them|his|her|a|the|both|away|of) )`,'wave'],
 [`(?:claps|clap|clapping|applauds?|applauding)\\b(?! (?:you|him|her|them|a|his|their|your))`,'clap',1],
 [`(?:cheers|cheer|cheering|punches the air|throws? up ${HE} arms|throws? ${HE} arms up)\\b`,'cheer'],
 [`(?:hugs?|puts? (?:both )?(?:his |her |their |your )?(?:both )?arms (?:a)?round|holds? on(?:to)? (?:to )?you|throws? ${HE} arms (?:a)?round)\\b`,'hug'],
 [`(?:shakes? (?:your|his|her|hands|the captain’s) ?(?:hand|with|on|very|once|and)|shakes? hands|shakes? on it|holds? out (?:his|her|a) hand)\\b`,'shake'],
 [`(?:lays?|puts?|rests?) (?:a|his|her|one) hand on (?:your|his|her|\\w+’s) (?:shoulder|arm|back)\\b`,'comfort'],
 [`(?:points|pointing|point) (?:at|to|up|down|out|toward|with|through|past|across|along|into|behind|over|back)\\b`,'point'],
 [`(?:shrugs?|spreads? ${HE} hands)\\b`,'shrug'],
 [`(?:nods?|nodding)\\b`,'yes'],[`(?:shakes? ${HE} head|shaking ${HE} head)\\b`,'no'],
 [`(?:folds? ${HE} arms|crosses ${HE} arms)\\b`,'fold',1],
 [`(?:(?:cries|weeps|sobs|starts? (?:to cry|crying)|begins? (?:to cry|crying)|is crying|’s crying|'s crying|bursts? into tears)|(?:puts?|has|’s got|'s got|drops?|hides?|covers?) (?:his|her|their|your) (?:head|face) (?:in|with) (?:his|her|their|your) hands|covers? ${HE} face)\\b`,'weep',1],
 [`(?:dances|dance|dancing|waltzes)\\b`,'swing',1],
 [`(?:digs|starts? digging|starts? to dig|digging)\\b`,'dig',1],
 [`(?:(?:puts?|has|holds?) (?:both )?(?:his|her|your) hands (?:to|on|over) (?:his|her|your) (?:head|ears|temples)|(?:holds?|clutches|grips) (?:his|her|your) head)\\b`,'pain'],
 [`(?:sits?|sat) (?:back )?(?:down )?(?:again )?(?:cross-legged|on the (?:floor|ground|deck|sand|ice|grass|snow|carpet|tiles|boards|road|pavement|sidewalk))\\b`,'floor',1],
 [`(?:jumps? (?:up and down|for joy)|leaps? (?:up|in the air|about))\\b`,'joy'],
 [`(?:sits?|sat) (?:back )?down\\b(?! on (?:the|an?) (?:floor|ground|deck|sand|ice|grass|snow|carpet|tiles|boards|road|pavement|sidewalk))`,'chair',1],
 [`(?:sings|sing|singing|starts? to sing|starts? singing)\\b(?! (?:in|to) (?:his|her) (?:ear|sleep))`,'sing',1],
 [`(?:sulks?|sulking|pouts?|pouting|scowls?|scowling)\\b`,'sulk',1],
 [`(?:hangs? ${HE} head|looks? (?:down )?at ${HE} (?:boots|shoes|feet))\\b`,'sad'],
 [`(?:winces?|limps?|clutches ${HE} (?:side|arm|ribs|leg|knee))\\b`,'hurt2'],
 [`(?:pours?|pouring)\\b(?! (?:down|over|in|out of|off))`,'bar'],
 [`(?:laughs|laugh|laughing|giggles|roars with laughter)\\b`,'laugh'],
 [`(?:thinks? about (?:it|that|this|him|her|them)|considers? (?:it|this|that)|scratches ${HE} (?:chin|beard|head)|rubs? ${HE} (?:chin|jaw))\\b`,'think'],
 [`(?:(?:gives?|hands?|passes) (?:you|him|her|it|them|over)|holds? (?:it|them|one|something|out)(?: out| up)?|slides? it (?:over|across))\\b(?! up)`,'give'],
 [`(?:picks? (?:it|them|one|something|up)(?: up)?|bends down|bends over)\\b`,'pickup'],
 [`(?:puts? (?:it|them|the \\w+|${HE} \\w+) (?:down|on|in|back|away|under|into|onto)|presses|turns? the (?:key|handle|knob|dial|wheel|valve)|rings? (?:it|the bell)|knocks)\\b`,'use'],
 [`(?:reads? (?:it|the|them|his|her|you|out|all|every)|writes? (?:it|the|them|something|down|a)|unfolds?|turns? (?:the page|a page|it over))\\b`,'read'],
 [`(?:drinks?|takes? a (?:sip|drink|swallow))\\b`,'drink'],
 [`(?:eats?|chews?|takes? a bite)\\b`,'eat'],
 [`(?:gets? (?:back )?up|stands? (?:back )?up|gets? to ${HE} feet|straightens? up)\\b`,'up']
].map(([r,...a])=>[new RegExp('(?:^|[^\\w])'+r.replaceAll("'",'[’\']').replaceAll('’','[’\']').replaceAll("[[’']']","[’']"),'i'),...a]);
const NOT=/\b(not|never|nobody|no one|nor|without|almost|nearly|if|as if|as though|like|would|could|might|wants? to|used to|didn[’']t|doesn[’']t|don[’']t|isn[’']t|hasn[’']t|can[’']t|won[’']t|before|until|when|who|which|that|had|has to|have to|ought|should|tries|trying|asks?|said|says|hears?|see|watch|gets to)\b/i;
const MANY=/^(they|everybody|everyone|people|the crowd|the whole \w+|the room|the hall|half the|all of them|somebody|someone)\b/i;
const STARTS=/^(?:And |Then |So |But |Slowly,? |Very slowly,? |Now |Gravely,? |At last,? |After a (?:while|moment|bit),? |Finally,? |And then,? |Then,? )*/i;
// names: [[id,'Brother Anselm'],…] for whoever is in the room. last: who “he” or “she” would be, going by who has spoken. sexOf: tells a he from a she.
export function deeds(text,names,last=()=>null,sexOf=()=>null){const out=[];let on=null;for(const raw of text.replaceAll('*','').split(/(?<=[.!?…]["”]?)\s+/)){const s=raw.replace(STARTS,'');if(/^["“]/.test(s))continue;let who=null,n=0;
    const hit=names.map(([id,name])=>{const w=name.split(' '),l=[name,w[w.length-1],w[0]].find(x=>x.length>2&&!/^(The|Mr|Mrs|Miss|Dr|Old|Commander|Captain|Brother|Sister|Father|Madam|Sergeant|Chief|Lady|Lord)\.?$/.test(x)&&new RegExp('^'+x.replace(/[.*+?^${}()|[\]\\]/g,'')+'\\b').test(s));return l&&[id,l.length]}).filter(Boolean).sort((a,b)=>b[1]-a[1])[0];
    if(hit){who=hit[0];n=hit[1]}else if(/^You\b/.test(s)){who='you';n=3}else if(/^(He|She)\b/.test(s)){const g=s[0]==='H'?'m':'f';who=on&&(sexOf(on)||g)===g?on:last(g);n=g==='m'?2:3}else if(MANY.test(s)){who='all';n=MANY.exec(s)[0].length}else{on=null;continue}
    if(who&&who!=='all'&&who!=='you')on=who;if(!who)continue;let rest=s.slice(n),best=null;
    for(const[r,clip,hold]of DEEDS){const m=r.exec(rest);if(m&&(!best||m.index<best.at)){const pre=rest.slice(0,m.index+1);if(NOT.test(pre)||/\b(a|an|the|of|his|her)\s*$/i.test(pre)||pre.length>(who==='all'?34:70)||/[;:“"]/.test(pre)||/, and (he|she|it|they|the|a|you|somebody|everybody)\b/i.test(pre)&&!new RegExp(`, and (${who==='you'?'you':'he|she'})\\b`,'i').test(pre))continue;best={at:m.index,who,clip,hold:!!hold}}}
    if(best){delete best.at;if(best.who==='all'&&!['clap','cheer','swing','pray','kneel','up','wave','chair'].includes(best.clip))continue;out.push(best)}
    // Where somebody looks
    const g=who!=='all'&&/^(?:[^,.;:]{0,18}?)\blooks? (at (?:you|him|her|them|the|his|her|it|all|\w+)|up\b(?! at)|down\b|away\b|round\b|out\b)/i.exec(rest);if(g&&!NOT.test(rest.slice(0,g.index+g[0].indexOf('look')))){const a=g[1].toLowerCase(),at=a.startsWith('at ')?(/^at you/.test(a)?'you':names.find(([,q])=>q.split(' ').some(w=>w.length>2&&new RegExp('^at '+w+'\\b','i').test(g[1])))?.[0]||(/^at (it|his|the)\b/.test(a)?'down':null)):a.split(' ')[0];if(at&&at!==who)out.push({who,look:at})}}
  return out}
// A choice that is a thing to do and not a thing to say: “Hug her.”
export const chosen=t=>/^[A-Z][a-z]+\b/.test(t)&&!/^(You|He|She|They|It|I|The|A|An|What|Why|How|Who|Where|When|Yes|No|Tell|Ask|Say)\b/.test(t)?deeds('You '+t[0].toLowerCase()+t.slice(1),[]).filter(d=>d.who==='you'&&!d.look):[];
