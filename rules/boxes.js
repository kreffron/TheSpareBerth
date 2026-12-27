// Somebody’s locked something up, and left it. Nothing in here has to be opened. It’s only that you’ll wonder.
// [where, x, y, what it looks like, pins, what’s in it, what you get]
const BOXES=[
  ['works','18','6','A toolbox, with a better lock than it needs',3,'Under the spanners there are eleven pay slips, all marked VOID, and the wages that ought to have gone with them. Somebody’s been putting them by.',$=>{$.pay(90);$.charge('spike',1)}],
  ['intake','6','4','A steel locker, blown full of grit',3,'A flask of soup, frozen solid. A photograph of a dog. Two charges, in a sock, for “if the fan ever gets stuck again.”',$=>{$.charge('frag',2);$.pay(40)}],
  ['crew','4','1','A trunk, with somebody’s name filed off',4,'It’s all letters. None of them have been posted. There’s a tin at the bottom, for stamps, and it’s nearly full. You post them.',$=>{$.pay(120);$.stand('oyelaran',1)}],
  ['ninth','4','1','A first-class trunk, a long way from first class',4,'Nine dress shirts, and a first-aid kit that cost more than your ship. It’s got a silk lining. It’s got *instructions* in silk.',$=>{$.perk('kits')}],
  ['eleven','10','3','A seed chest. It’s been locked since the rain stopped',3,'Beans. Real ones, in twists of newspaper, with a name on each twist. You give them to the first person you meet with dirt on their hands.',$=>{$.stand('landfall',1);$.find();$.pay(30)}],
  ['seedhouse','4','12','A company strongbox, with a leaf growing out of the hinge',5,'It’s the petty cash. It’s been the petty cash for two hundred years. Nobody ever signed for it.',$=>{$.pay(260)}],
  ['skerry','27','8','A sledge box, frozen shut and locked as well',4,'Cold charges, packed in straw, in a box marked JAM. There’s one jar of jam.',$=>{$.charge('cryo',2);$.find()}],
  ['redoubt','5','14','An officer’s chest. The officer left in a hurry',4,'A clean uniform, a bad poem, and a bottle that’s been saved for the end of the war. You leave the bottle.',$=>{$.pay(150);$.charge('frag',1)}],
  ['library','12','3','A reading box, for a book that isn’t to be read',4,'It’s a cookery book. There’s a recipe for a *very* wicked cake. Somebody’s copied out a page on dressing burns, and that’s the part that’s been thumbed.',$=>{$.perk('kits')}],
  ['plague','3','1','A surgeon’s case, sealed for a hundred and fifty years',5,'Everything’s in its place. Somebody sharpened it all before they closed the lid. They were expecting to be back.',$=>{$.find();$.find();$.pay(80)}],
  ['spine','12','10','A maintenance safe, behind a loose panel',5,'Forty years of lost property, and the key to a door that isn’t there any more. There’s money in one of the gloves.',$=>{$.pay(220);$.charge('spike',2)}],
  ['river','28','12','A tackle box, chained to the lake',5,'Three lures, a union card from 2031, and an envelope that says FOR A RAINY DAY. It’s raining.',$=>{$.pay(180);$.find()}]];
export function add($,place,p){if(!$.has('dockdone'))return;for(const[pl,x,y,label,n,text,give]of BOXES){const f='box-'+pl;if(pl===place&&!$.has(f))p(f,+x,+y,label,$=>openBox($,f,label,n,text,give))}}
async function openBox($,f,label,n,text,give){
  const a=await $.ask($.has(f+'-try')?'It’s still locked. You’ve bent one pick on it already.':label+'.',[{id:'pick',text:'See if you can open it.',skill:'sleight',dc:8+n*2,lock:n},{id:'boot',text:'Break it open.',skill:'athletics',dc:9+n*2},{id:'no',text:'It isn’t yours.'}]);
  if(a.id==='no')return;if(!a.ok){$.set(f+'-try');return $.say([['',a.id==='pick'?'It isn’t having it. You put the bits of your pick in your pocket.':'You hurt your foot. The box is fine.']])}
  $.set(f);if(a.id==='pick'){await $.say([['',text]]);give($)}else{await $.say([['','It opens. So does everything in it. You pick out what isn’t broken.']]);$.pay(30)}await $.ui.refresh?.()}
export {BOXES};
