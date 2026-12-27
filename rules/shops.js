// Three places to spend money
import {tell} from './kit.js';
// Tikk has nine children. You’ll meet five of them. They’ve all got a crate, a cousin in shipping, and views on each other.
const KIDS=[
  ['takk','Takk, Tikk’s eldest','moot',20,11,`takk: You're off Inari! Don't tell me. I can smell the *dust*.
     takk: My father's got the stall in Lower Row. He wrote to say that you could *count*. He doesn't say that about people.
     takk: Eldest of nine. I've got standards. Everything here has been sat on by people I *trust*.`,'takk: Prices are the prices. My father haggles. I had to grow *up* with that.',
     ['medkit','ration','frag','cryo','spike','dot','glass','steady','sling','weight','pad','hush','lamplight','opinion']],
  ['tokk','Tokk, Tikk’s third','post',8,2,`tokk: Shut the door! Shut the… There isn't one. All right. Stand *in front* of where the door'd be.
     tokk: I drew straws for this. There were nine of us. Takk got a barn.
     tokk: Buy something heavy. I'm not taking it home.`,`tokk: Are you warm? Is it warm, on your ship? I'm not asking for anything. I'm only going to think about it.`,
     ['medkit','ration','cryo','frag','spike','dot','heat','ion','long','live','plate','cell','mesh','iceaxe','lowtide','parka']],
  ['tekk','Tekk, Tikk’s fifth','stair',14,4,`tekk: I came to sell them something. That was two years ago.
     tekk: They don't *want* anything. It's the most restful place I've ever failed.
     tekk: You've got the look of somebody who still wants things. Sit down. Take your time.`,`tekk: They've got me on the washing-up. I'm *good* at it. Don't tell my father.`,
     ['medkit','ration','frag','cryo','spike','heat','keen','long','kick','drum','hone','cell','plate','psalter','paperknife','habit']],
  ['tukk','Tukk, Tikk’s seventh','arrivals',24,12,`tukk: You're with the *queue*? Good. Everybody here's got nothing to do, and pockets.
     tukk: It's all legal. I've got a form. It's *a* form.
     tukk: Is it true you met Takk? Did he say that he's the clever one? He says that.`,`tukk: Eleven days I've been in this line. I'm not going anywhere. I just like the crowd.`,
     ['medkit','ration','frag','cryo','spike','dot','glass','heat','keen','long','ion','kick','drum','weight','hone','live','plate','cell','pad','mesh','metronome','neighbor','icebreaker']],
  ['tykk','Tykk, Tikk’s youngest','union',30,8,`tykk: You're *them!* You're the ones! I've had letters from every single one of you. I mean, from my family. About you.
     tykk: I'm the ninth. I'm the only one who got to Earth. I walked in, and I put my crate down, and a man gave me a sandwich.
     tykk: I'm never leaving. Look at the *ceiling*.`,`tykk: I've written to my father. I told him that it's all real. I told him that there's a lake.`,
     ['medkit','ration','frag','cryo','spike','dot','glass','heat','keen','long','ion','hush','kick','steady','drum','sling','weight','hone','live','plate','cell','pad','mesh','wabash','thunder','neighbor','habit']]];
export const FOLK=Object.fromEntries(KIDS.map(k=>[k[0],[k[1].split(',')[0],'vash-m']]));
const at=(id,$)=>KIDS.filter(k=>k[2]===id&&$.has('act2'));
export const people=Object.fromEntries(KIDS.map(k=>[k[2],$=>at(k[2],$).map(q=>({id:q[0],x:q[3],y:q[4],turn:0}))]));
export const late={people,spots:Object.fromEntries(KIDS.map(k=>[k[2],($,p)=>{for(const q of at(k[2],$))p(q[0],q[3],q[4],q[1],$=>sell($,q))}]))};
async function sell($,[id,name,,,,hi,again,stock]){if(!$.has('kid-'+id)){$.set('kid-'+id);await tell($,hi)}else await tell($,again);await open($,name,'“Fittings go on anybody. Guns go on whoever they go on.”',stock)}
const open=($,name,text,stock)=>$.ui.shop?.(name,text,stock);
export const spots={
  kestrel($,p){if($.has('mail-marrable')&&!$.has('home-done'))p('lost',5,3,'Lost property',kestrel)},
  under($,p){if($.has('rowcall')&&!$.has('rowdone'))return;p('stall',4,9,'Tikk’s stall',$=>open($,'Tikk’s stall','“Everything’s used. Everything works. I’ve got nine children, and they’ve all sat on it.”',['medkit','ration','frag','cryo','spike','coat','marrow','surveyor','dot','steady','weight','pad']))},
  town($,p){p('store',8,8,'Company store',$=>open($,'The company store',$.has('hearing-won')?'A miner is behind the counter now. She has crossed out half of every price, and then crossed out the price.':'“Company prices. Company measures. No credit. No complaints.”',['medkit','frag','spike','runner','burner','bulkhead','glass','plate']))},
};
const kestrel=$=>open($,'Marrable’s back room','“Lost property. Six years of it. If nobody’s come for it by now, then it’s waiting for you.”',['medkit','ration','cryo','quiet','runner','sling','hush']);
