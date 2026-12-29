// Two evenings in Cutter's Row: the first, when you've only just landed and nothing can be unlocked till morning, and another once the first lock's open.
// Nobody shoots at anybody. It's for finding out where you are, and who you're there with.
import {tell,choose} from './kit.js';import {ROWS} from './canteen.js';
export const FOLK={teague:['Teague, from upstairs','miner']};
export const eve=$=>$.has('row-eve')&&!$.has('row-morn');
const OPEN=/^(fn-supper|reyes|dov|amal|voss|pia|imani|store|a1|a3)$|^(cache|cup|box|wire)/,GATE={stairs:'The stairs are shut off for the night, with a chain, and a sign that says BACK AT SIX.',dock:'The dock gate’s shut. There’s nobody on it. There’s a stool, and half a cup of tea.'};
export const people=($,l)=>eve($)?l.filter(q=>!/^(haskin|orlan|pax|ferris|mabry|a2|bfile)$/.test(q.id)&&!($.has('fn-night')&&/^(dov|amal|bram|a3)$/.test(q.id))):l;
export function spots($,l){if(!eve($))return l;const o=l.filter(q=>OPEN.test(q.id));for(const k in GATE){const q=l.find(q=>q.id===k);if(q)o.push({...q,run:$=>tell($,GATE[k])})}const b=l.find(q=>q.id==='bram');if(b)o.push({...b,run:$=>tell($,`bram: Sit down and eat first. I don't talk business to people who are standing up.`)});return o}
export const goal=$=>$.goal($.has('imani-done')?'Dov’s kept a table for you at the Second Shift. Go and have some supper.':'It’s evening, and nothing opens until the morning bell. Juno’s daughter Imani’s here somewhere. Go with Juno, and find her.');

export async function arrive($){$.set('row-eve');$.S.hour=18.5;await $.move('town',26,9);
  await tell($,`A bell goes somewhere, and all the way down the street the lamps drop to half.
    juno: This is Cutter's Row. I grew up two streets that way.
    tomas: Three locks, then. The power, the order and the clamps. I'd like it noted that I've had one sandwich today.
    neve: They shut the gates at night. Nothing's getting unlocked before morning. Not by us, not by anybody.
    ${$.has('late')?`juno: I want to see Imani. I want to see her now.`:`juno: Then I'm going to find Imani. …You could come, if you want. You don't have to.`}`);goal($)}

// What there is to do with an hour. Two the first night, and one the second
const HOUR={
  neve:['Walk down to the dock gate with Neve.',async $=>{await tell($,`You can't get through, but there's a grille, and you can see the container from there. Somebody's propped its doors open with a chair.
      neve: I'd got the papers. I'd got a van. I'd got a man on the gate who was only going to look the other way.
      you: What happened?
      neve: He looked. He's got children, and he looked. …I'd have looked.`);
    if($.has('late'))await tell($,`neve: I keep doing the sum. Thirty-one, take away four. I know what it comes to. I keep doing it.`);
    await tell($,`neve: I'm good at this, Captain. I don't usually have to ask for help on an open channel.`);$.like('neve',1)}],
  tomas:['Go up on the canteen roof with Tomas.',async $=>{await tell($,`tomas: That's the Air Works, with the steam coming off it. No power there, no power on the dock. The order's in the big house, with the nice windows. And the clamps are under the old shaft, out past the last lamp.
      tomas: So one's engineering, one's manners, and one's a hole in the ground.
      He puts his hand up, and listens.`);
    const a=await choose($,'You can hear the town’s pumps, a long way down.',{ear:['Listen as well.','',{skill:'engineering',dc:12,win:`There ought to be three of them, taking turns. You count two.
      tomas: You heard it too. So the third one's off. I wonder if anybody's told them.`,lose:`It sounds like pumps.
      tomas: There ought to be three. I'm sure it's nothing. That's what I said about the nine percent.`}],bed:['"Tomas. You’re off duty."',`tomas: I've heard of that. Is it nice?`]});if(a.id==='bed'||a.ok)$.like('tomas',1)}],
  juno:['Sit on the schoolhouse step with Juno.',async $=>{await tell($,`Somebody's scratched lines into the wall by the door, low down, in fives.
      juno: Two hundred and six. She wasn't making it up.
      juno: I've been talking to her in my head, all that time. Only it was the one I left. This one's taller. She's got opinions about soup.`);
    await choose($,'She’s got her thumb on the last line.',{knew:['"She knew you straight away."',`juno: She did, didn't she.`,{like:['juno',1]}],say:['Sit there with her for a bit.',`After a while she shifts up, so that there's more step.`,{like:['juno',1]}]})}],
  room:['Stay where it’s warm, and listen to Dov and Amal.',async $=>{await $.say(ROWS[$.next('amalrow',ROWS.map((_,i)=>i))]);await $.say(ROWS[$.next('amalrow',ROWS.map((_,i)=>i))])}]};
async function hour($,n){for(;n>0;n--){const l=Object.keys(HOUR).filter(k=>!$.has('fn-'+k)&&(k==='room'||$.S.crew.includes(k)));if(!l.length)return;
  const a=await $.ask(n>1?'There’s an hour till they turn the lamps off. That’s long enough for two things.':'There’s a bit of time left, before the lamps go off.',l.map(k=>({id:k,text:HOUR[k][0]})));$.set('fn-'+a.id);await HOUR[a.id][1]($)}}

export async function supper($){if(!$.has('imani-done')&&$.S.crew.includes('juno'))return tell($,`juno: You go in. I'll eat when I've seen her.`);
  await tell($,$.has('late')?`There are four bowls upside down on the counter. Nobody's moved them.
      dov: They'd have been in tonight. It's lentils. …Sit down. Everybody sits down.`:$.has('dock-end-give')?`People stop talking when you come in. Then they go on, more quietly, and a man picks up his bowl and takes it to another table.
      amal: Everybody gets soup. Nobody has to sit with you.`:`It's full. Everybody who was on the dock today is in here, and so's everybody who's saying they were.
      dov: That's your table. One of the legs is short. Don't lean on it, and don't mention it.
      amal: He's been going to mend it since we were married.`,
    $.has('imani-aboard')?`Imani's under the table already, with a bowl. She says it's quicker.`:$.has('imani-done')?`Imani's allowed an hour. Her aunt said so twice, and she's written it on her hand.`:'',
    `bram: So what are you? Union? Police? Not journalists?`);
  await choose($,'Old Bram wants to know what you’re doing here.',{post:['"The post."',`bram: We don't get any post.
      He thinks about it.
      bram: Is there any post?`],juno:['"Juno was going home. It was on the way."',`juno: It wasn't on the way.
      bram: No. This isn't on the way to anything.`,{like:['juno',1]}],soup:['"Somebody said there was soup."',`amal: Somebody was misinformed.`]});
  await tell($,`bram: I'll tell you how it goes, then. You'll get your ship loose, because somebody always does. And then you're gone, and it's us that's here on Tuesday.
      dov: Bram.
      bram: I'm only saying. Eat your soup.`);
  await hour($,2);await night($)}

async function night($){$.S.hour=22.5;$.set('fn-night');await $.move('town',8,14);await $.ui.fx?.('unlit',true);const S=$.S;
  await tell($,`Dov's got four beds over the canteen, and three blankets. They turn the lamps off at ten, all over the town, all at once.
      It must be about four when you wake up. It's too quiet. You've been hearing those pumps ever since you landed, and now you can't.
      juno: Don't sit up. Lie flat, and don't talk. You use less.
      tomas: Till when?
      juno: Till they come back on. They told people it was maintenance. It's been maintenance since the spring.
      Through the wall you can hear the family next door, all doing the same thing. They've got a baby in there. Even the baby's quiet.`);
  await choose($,'It’s cold, and your chest’s starting to hurt.',{synth:S.hero.origin==='synth'&&['Stop breathing. You only do it to be polite.',`You stop. It won't make much difference, in a room this size.
      juno: Captain? You've gone very quiet.
      you: I'm all right. Have mine.
      Nobody mentions it in the morning. There's an egg in your soup.`,{like:['juno',1],set:'fn-gave'}],still:['Lie still, and count.',`You get to two thousand and something.`],cot:['Get up, and see to the people next door.',`There's an old man, a girl, and the baby. You carry the cot down to the cellar between you, where it isn't so bad. It takes four minutes, and it takes you an hour to get over it.`,{like:['juno',1],set:'fn-cot'}]});
  await tell($,`Then something coughs, a long way down, and the pumps start. You can hear the whole building breathe in.
      neve: And they get charged for that?
      juno: By the hour.
      neve: Right.
      She doesn't say anything else. But you don't think that she goes back to sleep.`);
  await morning($,3)}
async function morning($,n){$.S.hour=7.5;await $.ui.fx?.('unlit',false);$.rest(true);await $.level(n);$.set('row-morn');await $.move('town',9,14)}

// The first lock's open, and it's cost somebody something
export async function second($){if(!$.has('row-morn')||$.has('row-two'))return;$.set('row-two');$.S.hour=18.5;await $.move('town',8,14);
  await tell($,`By the time you've walked back to the Row, they're shutting the gates, and everybody's heard.
      dov: One! That's one of them. Sit down. No, not there. That's the leg.
      One man doesn't look pleased. He puts a sheet of paper on the table in front of you, and flattens it out with his hand.
      teague: That came under my door at six. We've all had one. Air's gone up. Double, till your ship's handed over.
      teague: I've got two girls. I was eleven days off being clear. I'm not asking you what's right. I'm asking what you're going to do about that.`);
  await choose($,'It’s a bill for forty marks. It’s got his name on it.',{pay:($.S.money||0)>=40&&['Pay it.',`teague: …That's this week's.
      amal: Say thank you, Teague.
      teague: I'll say it if there isn't one next week.`,{set:['teague','teague-paid']}],told:['"Nothing, yet. I can’t promise you anything."',`teague: No. Well. You're the first one who's said so.
      He folds the bill up again, along the same creases, and puts it back in his pocket.`,{set:'teague'}],stop:['"Would you rather we stopped?"',`It goes quiet. He thinks about it properly.
      teague: Yes. …No. I'd rather you'd never come. That's not the same.`,{set:'teague'}]});if($.has('teague-paid'))$.pay(-40);
  await tell($,`juno: He isn't wrong.
      neve: No. I still want the other two.`);
  await hour($,1);await $.ui.fx?.('unlit',true);await tell($,`The lamps go off at ten. The pumps go off at four. This time you wake up before they do, and lie there, waiting for it.`);await morning($,4);await tell($,`The bell goes. They're opening the gates.`)}
// …and he comes to see you off, in his way
export const goodbye=$=>$.has('teague')&&tell($,`Teague's at the dock gate, with his two girls.
      teague: I haven't come to say thank you. They wanted to see it go up.`,$.has('teague-paid')?`He puts four ten-mark notes in your top pocket, and does the button up for you.`:'').then(()=>{if($.has('teague-paid'))$.pay(40)});
