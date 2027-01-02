// Writes unreal/ROMANCE.md: every romance scene and the two friendship evenings, as a staging sheet. Made from rules/romance.js, so it can't drift.
//   node tools/romance.mjs > unreal/ROMANCE.md
import {DATA,FIVE} from '../rules/romance.js';
const {STEP,FRIEND}=DATA,NAME={juno:'Juno',neve:'Neve',caldis:'Caldis',cass:'Cass',moru:'Moru',tomas:'Tomas',ledger:'Ledger'},$={has:()=>false,S:{hero:{name:'Captain'},likes:{},flags:new Set(),heart:{}},hero:{name:'Captain'}};
const KEY={far:'as far as this step goes',some:'a little closer',hold:'leave it where it is',door:'the door shuts (fade)',vow:'a promise, and no more',back:'no, or not any more'},WHEN=['any time in Act 2','one world finished','two worlds finished','Brendan’s Rest finished'],RANK=['Friend','Trusted','Trusted','Trusted'];
const text=f=>{try{return String(typeof f==='function'?f($):f)}catch(e){return''}},lines=t=>t.split('\n').map(s=>s.trim()).filter(Boolean),said=l=>/^[a-z]+[!?]?:/.test(l),curl=s=>s.replace(/'/g,'’');
const o=[];o.push(`# Romance and the two evenings: a staging sheet

Made by \`tools/romance.mjs\` from \`rules/romance.js\`. Don't edit it by hand: change the rules and make it again. The words themselves are in \`docs/SCRIPT.md\`.

There are twenty scenes for five people (Juno, Neve, Caldis, Cass and Moru: four steps each), and one evening each for Tomas and Ledger, which is friendship and isn't a smaller thing. Nothing is ever more than a kiss. After that, somebody shuts the door. The game is rated T, so keep it there.

## How a scene arrives

1. You come home to the ship. If somebody's ready, the core sends a \`choice\`: they're at the top of the ramp, and it looks as if it's you that's being waited for. Two answers: \`stop\` and \`later\`. Put them at the top of the ramp, doing what the label says (“Juno, with two mugs”), before the choice shows.
2. \`later\`: they go back to their usual place aboard, with the same label over them, and they won't come to the ramp again until you've been away twice more. Walking up to them starts the scene.
3. \`stop\`, or walking up to them: the core sends \`effect\` with \`kind: "private"\` and \`with\`: their id. Everybody else leaves the room, or the two of you go where the scene says. The lines come next, then one \`choice\`, then the lines of the answer.
4. If the answer was the door, the core sends \`effect\` \`fade\`: go to black, hold about two seconds, and come back on the morning.
5. \`effect\` \`private\` with \`with: null\` ends it. Put everybody back.

Only one person comes to the ramp in one homecoming. Once there's somebody you're close to, only that one comes looking. Nobody makes the first move until they trust you. If you're together with one and say yes to another, the first has something to say about it, and it's in the script.

## What each answer means

| id | What it is |
|---|---|
${Object.entries(KEY).map(([k,v])=>`| \`${k}\` | ${v} |`).join('\n')}

Not every scene has every answer. The fourth step is the night before Secunda: \`door\` and \`vow\` are both “together”, and only \`door\` fades.

## Staging, scene by scene

For each: what has to be true first, what you can see when it opens (this is the narrator's opening, and it's the set), how many lines there are, and the answers. Where a line has no speaker, \`line\` carries \`how\`: act it out if it says \`act\`.
`);
let n=0,total=0;
for(const id of FIVE){o.push(`\n### ${NAME[id]}\n`);STEP[id].forEach((E,i)=>{const L=lines(text(E.say)),open=L.filter(l=>!said(l)).slice(0,2);const acts=L.filter(l=>!said(l)).length,keys=Object.keys(KEY).filter(k=>E[k]);n++;total+=L.length;
  o.push(`**${i+1}. ${curl(E.label)}.** Needs: ${WHEN[i]}; ${RANK[i]} or better${i?`; step ${i} gone ${i===3?'well':'at least a little'}`:''}; two homecomings since the last one.`);
  o.push(`- Opens on: ${curl(open.join(' ')||L[0].replace(/^[a-z]+[!?]?:\s*/,''))}`);
  o.push(`- ${L.length} lines before the question, ${acts} of them without a speaker. The question: “${curl(text(E.q))}”`);
  for(const k of keys){const R=lines(text(E[k][1]));total+=R.length;o.push(`- \`${k}\`: ${curl(text(E[k][0]))} (${R.length} lines after${k==='door'?', then the fade':''})`)}o.push('')})}
o.push(`\n### The two evenings\n`);
for(const id in FRIEND){const F=FRIEND[id],L=lines(text(F.say)),open=L.filter(l=>!said(l)).slice(0,2);n++;total+=L.length;o.push(`**${NAME[id]}: ${curl(F.label)}.** Needs: one world finished; Trusted or better. It happens once.`);o.push(`- Opens on: ${curl(open.join(' ')||L[0])}`);o.push(`- ${L.length} lines before the question: “${curl(text(F.q))}”`);
  for(const k in F.a){const R=lines(text(F.a[k][1]));total+=R.length;o.push(`- \`${k}\`: ${curl(text(F.a[k][0]))} (${R.length} lines after)`)}o.push('')}
o.push(`\n## What it comes to\n\n${n} scenes and about ${Math.round(total/10)*10} lines. Each needs: a two-shot that holds while they talk, a close shot for the answer, and nobody else in frame. None of it has been staged or seen in Unreal yet.\n`);
console.log(o.join('\n'));
