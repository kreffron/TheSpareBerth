// Three places to spend money
export const FOLK={};
export const people={};
const open=($,name,text,stock)=>$.ui.shop?.(name,text,stock);
export const spots={
  kestrel($,p){if($.has('mail-marrable')&&!$.has('home-done'))p('lost',5,3,'Lost property',kestrel)},
  under($,p){if($.has('rowcall')&&!$.has('rowdone'))return;p('stall',4,9,'Tikk’s stall',$=>open($,'Tikk’s stall','“Everything’s used. Everything works. I’ve got nine children, and they’ve all sat on it.”',['medkit','ration','frag','cryo','spike','coat','marrow','surveyor']))},
  town($,p){p('store',8,8,'Company store',$=>open($,'The company store',$.has('hearing-won')?'A miner is behind the counter now. She has crossed out half of every price, and then crossed out the price.':'“Company prices. Company measures. No credit. No complaints.”',['medkit','frag','spike','runner','burner','bulkhead']))},
};
const kestrel=$=>open($,'Marrable’s back room','“Lost property. Six years of it. If nobody’s come for it by now, then it’s waiting for you.”',['medkit','ration','cryo','quiet','runner']);
