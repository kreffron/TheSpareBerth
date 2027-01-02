// What it means to be close to somebody. Approval climbs through three ranks; each one changes how you both fight and talk.
// me: what the companion gains. you: what the hero gains while that person is in the crew. Values add up.
import {gifts,cool,apart} from './character.js';
export const RANKS=['Crew','Friend','Trusted','Sworn'],STEPS=[4,10,18],LATE=[3,8,14];
const steps=id=>id==='caldis'||id==='ledger'?LATE:STEPS;
// Nobody is ever so sure of you that you can’t disappoint them
export const roof=id=>steps(id)[2]+6;
// Somebody who can’t stand the thing you’re famous for can still be your friend. They won’t swear to it, until you’ve had it out.
export const limit=(S,id)=>apart(S,id)?steps(id)[2]-1:roof(id);
export const rank=(n,id)=>{const t=steps(id);return n>=t[2]?3:n>=t[1]?2:n>=t[0]?1:0};
export const BOND={
  juno:[{me:{ac:1},say:'She stops checking the door behind you. Juno has +1 armor.'},{you:{ac:1},say:'She’s taught you where to stand. You have +1 armor while she’s with you.'},
    {pick:'juno-vow',a:['jv-shield','Behind Me',{you:{unbreakable:1}},'Once per full rest, you stay up at 1 hit point.'],b:['jv-lead','You Lead',{me:{hit:1,dmg:3}},'Juno has +1 to hit and +3 damage.']}],
  tomas:[{me:{kits:1},say:'He packs for two. Tomas carries another medkit.'},{you:{kits:1},say:'He’s started packing for you as well. You carry another medkit.'},
    {pick:'tomas-vow',a:['tv-home','A Light in the Window',{all:{sp:6}},'Everyone in the crew has +6 shields.'],b:['tv-word','The Right Word',{you:{skill:{lore:3,insight:3}}},'You have +3 to Lore and Insight.']}],
  neve:[{me:{speed:1},say:'She’s stopped sleeping in her boots. Neve has +1 movement.'},{you:{speed:1},say:'She’s shown you the quick way round. You have +1 movement while she’s with you.'},
    {pick:'neve-vow',a:['nv-stay','Nobody’s Number',{me:{crit:1}},'Neve’s attacks are critical one number sooner.'],b:['nv-teach','Two Against the Door',{you:{hit:1,skill:{stealth:3,sleight:3}}},'You have +1 to hit, and +3 to Stealth and Sleight.']}],
  caldis:[{me:{skill:{persuasion:2,intimidation:2}},say:'He speaks for you now, not only beside you. Caldis has +2 to Persuasion and Intimidation.'},{you:{skill:{persuasion:2,intimidation:2}},say:'He’s been correcting your posture. You have +2 to Persuasion and Intimidation while he’s with you.'},
    {pick:'caldis-vow',a:['cv-sword','The House of One',{me:{hit:1,ac:1}},'Caldis has +1 to hit and +1 armor.'],b:['cv-spoon','I Have Had Enough',{all:{ac:1}},'Everyone in the crew has +1 armor.']}],
  ledger:[{me:{skill:{lore:3,science:3}},say:'There’s a page about you now. Ledger has +3 to Lore and Science.'},{you:{skill:{insight:2,medicine:2}},say:'You’ve been read the page. You have +2 to Insight and Medicine while Ledger’s with you.'},
    {pick:'ledger-vow',a:['lv-count','The Living',{all:{kits:1}},'Everyone in the crew carries another medkit.'],b:['lv-hat','Miscellaneous',{me:{charge:5,ac:1}},'Ledger has +5 Charge and +1 armor.']}],
  cass:[{me:{hit:1},say:'Cass has +1 to hit.'},{you:{hit:1},say:'He’s taught you how to breathe out first. You have +1 to hit while Cass is with you.'},
    {pick:'cass-vow',a:['ca-post','Wheresoever',{all:{hit:1}},'Everyone in the crew has +1 to hit.'],b:['ca-home','Thursday',{all:{kits:1}},'Everyone in the crew carries another medkit.']}],moru:[{me:{sp:6},say:'Moru has +6 shields.'},{you:{sp:6},say:'She’s taken in your coat, and let out the shoulders. You have +6 shields while Moru is with you.'},
    {pick:'moru-vow',a:['mo2-ring','One Each',{all:{ac:1}},'Everyone in the crew has +1 armor.'],b:['mo2-rest','In the Morning',{me:{ac:1,sp:10},you:{unbreakable:1}},'Moru has +1 armor and +10 shields, and once per full rest you stay up at 1 hit point.']}]};
const add=(o,x)=>{for(const k in x)if(k==='skill')for(const s in x.skill)(o.skill||={})[s]=(o.skill[s]||0)+x.skill[s];else o[k]=(o[k]||0)+x[k]};
// Everything somebody gains from who they’re standing next to. S: the saved story, id: whose sheet.
// What somebody does for you while they’re aboard and you’re ashore. Leaving a person behind isn’t leaving them out.
//   all: for everybody who went. you: for the captain. pay and rest are read by the story (story.js)
export const JOB={
  juno:{all:{sp:4},say:'Juno’s been over everybody’s seals before you left. +4 shields.'},
  tomas:{you:{kits:1},say:'Tomas has put a spare medkit in your bag. He says not to look at the label.'},
  neve:{all:{skill:{stealth:1,perception:1}},say:'Neve’s listening to their radio, and telling you what’s round the corner. +1 to Stealth and Perception.'},
  caldis:{pay:.1,say:'Caldis is keeping the books. Whatever you’re paid, it comes to a tenth more.'},
  ledger:{all:{dmg:1},say:'Ledger has read up on who you’re likely to meet. +1 damage.'},
  cass:{all:{speed:1},say:'Cass is on the radio, calling the ground ahead. +1 movement.'},
  moru:{rest:.15,say:'Moru has the kettle on. A breather gives back more.'}};
export const jobs=S=>(S.bench||[]).filter(c=>JOB[c]&&S.flags.has('act2'));
export function gains(S,id){const o={};for(const c of jobs(S)){if(JOB[c].all)add(o,JOB[c].all);if(id==='you'&&JOB[c].you)add(o,JOB[c].you)}for(const c of S.crew||[]){if(cool(S,c))continue;const r=rank(S.likes?.[c]||0,c),B=BOND[c]||[];for(let i=0;i<r;i++){let g=B[i];if(!g)continue;if(g.pick){g=[g.a,g.b].find(x=>S.flags.has(x[0]))?.[2];if(!g)continue}if(g.all)add(o,g.all);if(id===c&&g.me)add(o,g.me);if(id==='you'&&g.you)add(o,g.you)}}for(const g of gifts(S)){if(g.all)add(o,g.all);if(id==='you'&&g.you)add(o,g.you)}return o}
export function apply(u,g){u.ac+=g.ac||0;u.speed+=g.speed||0;u.kits+=g.kits||0;u.spMax=u.sp+=g.sp||0;if(g.charge&&u.chargeMax)u.charge=u.chargeMax+=g.charge;if(g.unbreakable)u.unbreakable=(u.unbreakable||0)+1;if(g.crit)u.critOn-=g.crit;if(g.hit||g.dmg)for(const w of u.weapons){w.atk+=g.hit||0;w.bonus+=g.dmg||0}for(const k in g.skill)u.skill[k]+=g.skill[k];return u}
// For the character page: what each rank brings, and whether you have it yet
export const ladder=(S,id)=>{const r=rank(S.likes?.[id]||0,id);return(BOND[id]||[]).map((g,i)=>{const p=g.pick&&[g.a,g.b].find(x=>S.flags.has(x[0]));return{name:RANKS[i+1],have:i<r,text:g.say||(p?`${p[1]}. ${p[3]}`:i<r?'There’s something to say to each other, aboard the ship.':'Something neither of you has said yet.')}})};
// How a place treats you depends on what its owners have heard.
const OWNER={dray:/^(town|works|under|mine|floor|office|guard|six|intake|flats)$/,meliora:/^rain$/,landfall:/^(terrace|eleven|moot|lantern|laststep|hollow|thirteen)$/,oyelaran:/^(prom|casino|suites|opera|crew|drive|baggage|helm|garden)$/};
export const ownerOf=p=>Object.keys(OWNER).find(k=>OWNER[k].test(p));
export const fair=(S,n)=>{const w=ownerOf(S.place),s=w==='dray'?-(S.standing[w]||0):S.standing[w]||0;return Math.round(n*(1-.1*Math.max(-2,Math.min(3,s)))/5)*5};
