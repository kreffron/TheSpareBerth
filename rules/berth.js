// The ship after the end of Act 1: what’s left of the old one upstairs, and Commander Sable’s underneath. The map’s in places.js, under “anchor”.
// Positions written for the old ship are carried over to the same room on the new one by its “moved” list. Anything here is where it says it is.
import {PLACES,hull} from './places.js';
// From the end of Act 1 on. Older saves that are already past it have her too
export const taken=S=>['anchor','act2','home','act1-done'].some(f=>S.flags.has(f));
export const fitHull=S=>{const on=!!S?.flags&&taken(S);if(on)S.flags.add('anchor');hull(on);return on};
export const TOP=[12,13],FOOT=[14,45];
export const upstairs=y=>y<18;
export const split=()=>PLACES.ship.hull==='anchor';
// By the stairs. go: 'up' or 'down'
export async function climb($,go){const[x,y]=go==='up'?TOP:FOOT;await $.ui.fx?.('climb',1);$.S.x=x;$.S.y=y;await $.ui.place?.(x,y);await $.ui.fx?.('climb',0)}
import {tell,chat} from './kit.js';
const f=($,...x)=>$.has(...x),has=($,w)=>$.S.crew.includes(w)||($.S.bench||[]).includes(w);
// Three rooms to look at. Each says something else once you know more
async function desk($){const n=f($,'br-done')?2:has($,'caldis')?1:0,k='hm-desk'+n;if(f($,k))return tell($,$.next('hmd',['Everything on it’s square with everything else. You find that you’ve straightened it again.','Somebody’s put a mug down on the corner, without a mat. You move it. You don’t know why.']));$.set(k);
  if(n===2)return tell($,`The drawer's been emptied. There's a clean square in the dust, where a drawing was.
   caldis!: I asked her if she wanted it. She said that I could have it, on condition that I stopped telling people it was a good likeness.
   caldis!: It is a good likeness. I'm losing.`);
  await tell($,`It's the tidiest desk you've ever seen. There are forty names on a card, with a tick by everyone who's had their teeth done. There's a tin of throat sweets, and a letter that only says "Dear Mrs. Aldous", nine times, on nine sheets of paper.
   Under those there's a child's drawing, in pencil, of a boy with a wooden sword. He's lying on his back, and he's waving. On the other side it says, "Cal, losing."`);
  if(n===1)await tell($,`caldis!: May I?
   He holds it up to the lamp for a good while.
   caldis!: Dreadful likeness. I've never lost so neatly in my life. I mean that whoever it is hasn't.
   He puts it back where it was. He lines up the corner.`)}
async function cells($){if(f($,'hm-cells'))return tell($,$.next('hmc',['Three rooms, and no doors. Somebody’s put a gnome in one of them.','There’s a sock in the middle one. It’s a good sock. Nobody’s said whose.']));$.set('hm-cells');await tell($,`There were three cells. Now there are three rooms with a draft.
   neve!: I've put the doors down the chute. All of them. I counted.
   neve!: It's only so that nobody ever shuts one by accident.`)}
async function empty($){const k=f($,'ac')?'hm-berth2':'hm-berth';if(f($,k))return tell($,$.next('hmb',['There’s a clean sheet on the bed. There’s always a clean sheet on the bed.','The lamp’s on. You could turn it off, to save the bulb. Nobody ever has.']));$.set(k);
  if(k==='hm-berth2')return tell($,`The bed's been slept in, and made, and slept in, and made. There's a list of names on the wall by the lamp, in a dozen sorts of writing. Somebody's drawn a duck.
   juno!: And it's empty again. Look. I think that's it working.`);
  await tell($,`It's the biggest room on the ship. There's a bed in it, and a lamp, and a stool, and an amber square on the floor that you can see from space.
   juno!: My mum laid one more plate than there were people, every night. And we didn't have a lot of plates.
   juno!: So I'm not having anybody put *crates* in here.`)}
export const spots=($,p)=>{if(!split())return;if($.has('act2')){p('hm-desk',45,41,'Her desk',desk);p('hm-cells',29,41,'The cells',cells);p('hm-berth',32,48,'The spare berth',empty)}p('stair-down',...TOP,'Down to the galley',()=>climb($,'down'));p('stair-up',...FOOT,'Up to the old ship',()=>climb($,'up'))};
// Which stairs you’d want, to get from here to there
export const stairs=(y0,y1)=>upstairs(y0)===upstairs(y1)?null:upstairs(y0)?'stair-down':'stair-up';
// Where people are when they’re in a place the old ship didn’t have. Like POST in aboard.js, and used instead of anything there with the same key
export const POST={
  caldis:{0:[21,29,0,'hip','Caldis, behind the bar'],2:[21,31,0,'drink','Caldis, being elegant']},
  ledger:{0:[21,57,0,'read','Ledger, in the mail room']},
  cass:{0:[39,26,1.57,'stand','Cass, on watch']},
  moru:{2:[36,59,1.57,'water','Moru, in the garden','garden']},
  neve:{0:[8,14,3.14,'read','Neve, reading']}};
