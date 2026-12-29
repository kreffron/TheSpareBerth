// Knows where every mission leads next. The map, the marker and the tests all ask here.
const HUB={ship:'out',bay:{floor:'town',gallery:'town',skin:'town',guard:'town',intake:'town',six:'town',town:'town',under:'town',works:'town',mine:'town',deep:'town',ship:'ship',flats:'flats',cutter:'flats',candle:'flats'},town:{floor:'lift',gallery:'shaft',skin:'ladder',guard:'guard',intake:'stairs',six:'stairs',under:'stairs',works:'stairs',mine:'shaft',deep:'shaft',bay:'dock',ship:'dock',flats:'dock',cutter:'dock',candle:'dock'},under:{works:'works',intake:'works',six:'six'},works:{intake:'hatch'},intake:'out',guard:'out',six:'out',mine:{deep:'lift',gallery:'past'},gallery:{},floor:'down',skin:'in',deep:'up',flats:{cutter:'tracks',candle:'hauler'},cutter:'off',candle:'out'};
// Act 2 keeps its own map
export const ACT2={main:null,route:null};
export const route=($,place)=>{if($.has('act2'))return ACT2.route?.($,place)||null;const t=HUB[$.S.place];if(!t)return null;return typeof t==='string'?t:t[place]||{under:'up',mine:'back',flats:'in',works:'back',gallery:$.has('gal-done')&&place==='mine'?'on':'back'}[$.S.place]};

// The main story's next steps: [place, spot]. Several when the player can choose the order.
export function main($){const f=x=>$.has(x),p=$.S.place;if(f('act2'))return ACT2.main?.($)||[];
  if(f('home'))return[['kestrel',!f('home-told')?'marrable':!f('home-done')?'pumps':'ship']];
  if(!f('dockdone')){if(p==='kestrel')return!f('mail-marrable')||!f('mail-quill')||!f('mail-anselm')?['marrable','quill','anselm'].filter(k=>!f('mail-'+k)).map(k=>['kestrel',k]):[['kestrel','ship']];
    return!f('fire')?f('underway')?[['ship','nap']]:f('metjuno')&&f('mettomas')?[['ship','seat']]:[['ship',f('metjuno')?'tomas':'juno']]:!f('fireout')?[['ship','fire']]:!f('answered')?[['ship','radio']]:[['ship','down']]}
  if(f('row-eve')&&!f('row-morn'))return[['town',f('imani-done')||!$.S.crew.includes('juno')?'fn-supper':'imani']];
  if(f('summoned')&&!f('hearing-done')){const o=[];if(!f('lead-slip'))o.push(['town','slip']);if(!f('lead-bond'))o.push(['town','bondfile']);if(!f('lead-shift'))o.push(['works','shift']);if(!f('floor-done'))o.push(!f('floor-in')?['town','lift']:['floor',!f('fl-mail')?'mail':!f('fl-archive')?'archive':!f('fl-pay')?'holt':'leave']);if(!o.length&&!f('accused'))o.push(['works','confront']);return o.length?o:[['town','session']]}
  if(f('rowcall')&&!f('rowdone')){const o=['doors','stairs','kids','watch','arms'].filter(k=>!f('n-'+k)).map(k=>['under','n-'+k]);return o.length?o:[['under','supper']]}
  if(f('letter-gone')&&!f('letter-back'))return[p==='cutter'?['cutter','safe']:['flats','tracks']];
  if(f('free'))return[['ship','cast']];
  const o=[];if(!f('lock-clamps')){if(f('collapse')){const g=['west','north','east'].filter(k=>!f('deep-'+k));o.push(...(g.length?g.map(k=>['deep',k]):[['deep',!f('deep-heard')?'listen':!f('deep-done')?'listen':'pins']]))}else o.push(!f('tunnel')?['town','bram']:!f('shaftclear')?['mine','crew']:!f('gal-done')?['gallery','winch']:['mine','motor'])}
  if(!f('lock-power')){if(f('white-fouled')&&!f('intake-done'))o.push(['intake',!f('gerald-met')?'den':!f('intake-fight')?'nest':'fan']);else o.push(['works',!f('br-blue')?'blue':!f('br-white')?'white':'amber'])}
  if(!f('lock-order')){if(f('order-paper'))o.push(f('pouch')?['town','pouch']:['guard',!f('guard-quiet')&&!f('guard-fought')?'serge':'seal']);else o.push(['town',f('codes')?'file':f('raid')?'orlan':'haskin'])}
  // Whichever they said they’d start with, until it’s done
  const first=['clamps','power','order'].find(k=>f('first-'+k)&&!f('lock-'+k)),on={clamps:/^(deep|mine|gallery)$|bram/,power:/^(works|intake)$/,order:/^guard$|pouch|file|orlan|haskin/};if(first&&!(f('collapse')&&!f('deep-done')&&p==='deep')){const l=o.filter(q=>on[first].test(q[0])||on[first].test(q[1]));if(l.length)return l}
  return o}
// One side mission's next step, or null when it has none yet
export function quest($,id){const f=x=>$.has(x),a=x=>$.active(x);if(!a(id))return null;switch(id){
  case'plate':return f('hollis-home')||f('hollis-stay')?['town','dov']:['under','hollis'];case'air':return!f('pumplog')?['works','reg']:!f('crane-gone')&&!f('air-up')?['works','crane']:['under','hadda'];
  case'promise':return f('tank-given')||!f('tank')?['under','tikk']:['town','bram'];case'harp':return f('harp')?['under','oriel']:['works','harp'];case'lamp':return f('lamp-done')?['under','sefa']:['flats','crawler'];case'knock':return f('knock-done')?['bay','bett']:f('candle-in')?['candle','crew']:['flats','hauler'];
  case'rain':return f('rain-valve')?['town','pax']:['works','valve'];case'batch':return f('batch-file')?['town','ferris']:['town','bfile'];case'toll':return f('toll-done')?['under','pim']:['under','nib'];case'grinder':return['flats','grinder'];case'file':return['town','files'];case'god':return['town','god'];
  case'eleven':return!f('tag-a7')?['bay','a7']:!f('tag-a5')?['under','a5']:['town','bram'];case'mail':if(!f('letter-found'))return['town','undel'];{const n=[['bay','bay'],['town','town'],['works','works']].find(q=>!f('note-'+q[0]));return n?[n[1],'note-'+n[0]]:null}
  case'six':return!f('six-in')?['six',!f('six-lamp')?'lamp':!f('six-wall')?'wall':'door']:['six',!f('six-cache')?'cache':'moll'];case'pawn':return['guard','vault'];case'dice':return!f('dice-rikk')?['under','rikk']:null}
  return EXTRA[id]?.($)||null}
// Later modules add their own missions here
export const EXTRA={};
// Which spots to point at from where you stand: the story in red, the mission you follow in blue
export function markers($){const here=$.S.place,o=[];const add=(t,kind)=>{const id=t&&(t[0]===here?t[1]:route($,t[0]));if(id)o.push({id,kind,place:t[0]})};const T=$.S.track&&quest($,$.S.track);if(T)add(T,'side');for(const t of main($))add(t,'main');return o}
