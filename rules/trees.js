// Skill trees. Every class has three, of five steps each, and a step needs the one before it.
// A point comes at every even level: ten in all, so nobody finishes more than two trees of the three.
// The first four steps of a tree are old friends (hero.js TALENT, moves.js MOVE). The fifth is a mastery, and lives here.
// Paths (subclasses) are a separate thing altogether: moves.js GROW. Nothing is shared between the two.
// Skill points come at the odd levels, and are counted at the bottom.
export const TREE_AT=[2,4,6,8,10,12,14,16,18,20],SKILL_AT=[3,5,7,9,11,13,15,17,19],RANK_CAP=5;
// [id, name, what it's for, the five steps in order, its symbol]
export const TREES={
  vanguard:[['wall','The Wall','For staying up',['tough','dig','mendself','wind','immovable']],['hammer','The Hammer','For hitting hard',['running','cleave','nail','closer','breakthem']],['shieldmate','The Shield-mate','For keeping the others up',['guard','tuner','riposte','notoday','standbehind']]],
  infiltrator:[['unseen','Unseen','For never being where they look',['vanish','quick','swift','opener','goneagain']],['knife','The Knife','For close work',['trip','running','press','critical','nowitness']],['patient','The Patient One','For the long shot',['breath','dig','marksman','closer','cleanshot']]],
  fieldtech:[['mender','The Mender','For keeping people alive',['medic','hands','mendself','notoday','nobodyleft']],['spark','The Spark','For powers',['cell','chain','reserves','breath','overload']],['shieldwright','The Shieldwright','For shields, yours and theirs',['tuner','shields','dig','breaker','tuned']]],
  adept:[['well','The Deep Well','For never running dry',['reserves','cell','mendself','wind','stillwater']],['storm','The Storm','For hurting people',['opener','chain','critical','closer','saidtwice']],['veil','The Veil','For protecting people',['tuner','shields','dig','notoday','thinplace']]],
  pathfinder:[['longeye','The Long Eye','For one perfect shot',['breath','marksman','dig','critical','calledit']],['hunter','The Hunter','For finishing what’s marked',['opener','swift','press','closer','cleanfinish']],['picket','The Picket','For holding ground with the others',['nail','shoulder','vanish','quick','onwatch']]],
  keeper:[['hearth','The Hearth','For healing',['medic','hands','mendself','notoday','opendoor']],['longwall','The Long Wall','For sheltering',['tough','shoulder','tuner','shields','everybodyin']],['heavyhand','The Heavy Hand','For the blow',['trip','cleave','riposte','grit','sitdown']]],
  marshal:[['voice','The Voice','For holding a crew together',['shields','shoulder','wind','notoday','allofyou']],['baton','The Baton','For orders that land',['nail','breath','marksman','closer','onthebeat']],['blade','The Blade','For doing it yourself',['riposte','press','critical','grit','salute']]],
  riftblade:[['edge','The Edge','For being everywhere',['running','opener','swift','press','threedoors']],['cut','The Cut','For the blade',['trip','cleave','critical','grit','through']],['fold','The Fold','For coming back',['cell','mendself','riposte','wind','folded']]]};
export const MASTERY={
  immovable:['Immovable','You can’t be shoved or knocked flat, and you have +2 armor while you’re below half your hit points.'],
  breakthem:['Break Them','When you put somebody down, one of their friends nearby loses heart: −2 to hit until your next turn.'],
  standbehind:['Stand Behind Me','Once a fight, when a friend within 2 tiles would go down, you take the blow instead.'],
  goneagain:['Gone Again','The first time you put somebody down in a fight, you’re hidden again.'],
  nowitness:['No Witnesses','A hit from hiding rolls its precision dice twice, and keeps the better.'],
  cleanshot:['One Clean Shot','Once a fight, your first shot at somebody behind cover or a shield ignores both.'],
  nobodyleft:['Nobody Left Behind','Your medkits work from 3 tiles away, and clear whatever else is wrong with the person.'],
  overload:['Overload','The first power you use in each fight costs nothing, and rolls twice the dice.'],
  tuned:['Tuned','The first time each friend’s shield breaks in a fight, half of it comes straight back.'],
  stillwater:['Still Water','You get 1 Charge back on any turn when you don’t use a gift.'],
  saidtwice:['Said Twice','Once a fight, a gift you aim at one enemy lands on a second, within 3 tiles of the first.'],
  thinplace:['Thin Place','The first hit on each of your friends in a fight does half.'],
  calledit:['Called It','Once a fight, a shot at your marked foe that would have missed hits instead.'],
  cleanfinish:['Clean Finish','Putting down your marked foe gives you back a technique you’ve used.'],
  onwatch:['On Watch','Once a round, you shoot the first enemy that moves where you can see it, in good range.'],
  opendoor:['Open Door','Your healing touch reaches 3 tiles, and the first one in each fight costs nothing.'],
  everybodyin:['Everybody In','Friends inside your shelter shake off being pinned or knocked flat as their turn starts.'],
  sitdown:['Sit Down','Once a fight, your heavy blow costs whoever it lands on their next turn.'],
  allofyou:['All of You','Rally gives back hit points as well as shields, equal to your level.'],
  onthebeat:['On the Beat','The attacks you order have +2 to hit, and pin whoever they hit.'],
  salute:['Salute','When a fight starts you challenge their best. They have −2 to hit you, and worse aim at anyone else, until one of you falls.'],
  threedoors:['Three Doors','Your first two rift steps in each fight cost nothing: no Charge, and not your bonus action.'],
  through:['Through and Through','A critical hit with a blade carries on, for just as much, into another enemy beside them.'],
  folded:['Folded Away','Once a fight, when you’d go down, you’re somewhere else instead, with 1 hit point.']};
// Which two trees somebody follows if nobody tells them otherwise, and then the third
export const ROAD={vanguard:['hammer','wall','shieldmate'],infiltrator:['unseen','knife','patient'],fieldtech:['mender','shieldwright','spark'],adept:['well','veil','storm'],pathfinder:['longeye','picket','hunter'],keeper:['hearth','longwall','heavyhand'],marshal:['blade','voice','baton'],riftblade:['edge','cut','fold']};
// The picture for each tree and each step (game-icons.net names; tools/icons.mjs cuts them out)
export const SYMBOL={wall:'stone-wall',hammer:'thor-hammer',shieldmate:'shield-bash',unseen:'hood',knife:'plain-dagger',patient:'spyglass',mender:'first-aid-kit',spark:'electric',shieldwright:'shield-reflect',well:'well',storm:'lightning-storm',veil:'magic-shield',longeye:'eye-target',hunter:'wolf-trap',picket:'watchtower',hearth:'campfire',longwall:'brick-wall',heavyhand:'fist',voice:'megaphone',baton:'musical-notes',blade:'crossed-swords',edge:'portal',cut:'saber-slash',fold:'return-arrow',
  tough:'heart-plus',dig:'stakes-fence',mendself:'healing',wind:'lungs',immovable:'mountaintop',running:'run',cleave:'sword-spin',nail:'bullets',closer:'skull-crack',breakthem:'broken-skull',guard:'guards',tuner:'energy-shield',riposte:'sword-clash',notoday:'angel-wings',standbehind:'shield-echoes',
  vanish:'hidden',quick:'fast-arrow',swift:'wingfoot',opener:'striking-arrows',goneagain:'ghost',trip:'tripwire',press:'sprint',critical:'bullseye',nowitness:'blindfold',breath:'meditation',marksman:'crosshair',cleanshot:'headshot',
  medic:'medical-pack',hands:'hand-bandage',nobodyleft:'ambulance',cell:'battery-pack',chain:'chain-lightning',reserves:'battery-100',overload:'power-lightning',shields:'rally-the-troops',breaker:'cracked-shield',tuned:'settings-knobs',
  stillwater:'water-drop',saidtwice:'double-face-mask',thinplace:'aura',calledit:'targeted',cleanfinish:'cut-diamond',shoulder:'two-shadows',onwatch:'binoculars',
  opendoor:'open-gate',everybodyin:'habitat-dome',grit:'muscle-up',sitdown:'wooden-chair',allofyou:'team-upgrade',onthebeat:'drum',salute:'duel',threedoors:'doorway',through:'pierced-body',folded:'paper-crane'};
export const points=l=>TREE_AT.filter(x=>x<=l).length;
export const treeOf=(cls,id)=>TREES[cls].find(t=>t[3].includes(id));
// have: steps taken with points. free: steps the path has taught, which cost nothing. Returns the step that’s open in each tree.
export function open(cls,have=[],free=[]){const o=[];for(const t of TREES[cls]){const s=t[3].find(id=>!have.includes(id)&&!free.includes(id));if(s)o.push(s)}return o}
// Keep what’s allowed, in the order it was taken: a step needs every step before it, and one the path now teaches gives its point back
export function fair(cls,list,n,free=[]){const o=[];for(const id of list||[]){if(o.length>=n)break;if(!o.includes(id)&&open(cls,o,free).includes(id))o.push(id)}return o}
// …and spend whatever’s left along the road
export function fill(cls,list,n,free=[],road=ROAD[cls]){const o=fair(cls,list,n,free);for(const k of road){const t=TREES[cls].find(t=>t[0]===k);for(const id of t?.[3]||[])if(o.length<n&&!o.includes(id)&&!free.includes(id))o.push(id)}return o}
// Somebody from before the trees: follow the trees that hold the most of what they’d learned
export function oldRoad(cls,had=[]){return[...TREES[cls]].map((t,i)=>[t[0],t[3].filter(id=>had.includes(id)).length,ROAD[cls].indexOf(t[0])]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(t=>t[0])}
// How each tree stands, for a screen to draw: [{id,name,text,steps:[{id,state}]}]. state: have, free, open or shut
export function view(cls,have=[],free=[]){const op=open(cls,have,free);return TREES[cls].map(t=>({id:t[0],name:t[1],text:t[2],steps:t[3].map(id=>({id,state:free.includes(id)?'free':have.includes(id)?'have':op.includes(id)?'open':'shut'}))}))}

// Skill points: at every odd level from 3, two, and half your Intelligence modifier on top, rounded up, if it’s above nothing.
export const pointsFor=int=>2+Math.ceil(Math.max(0,Math.floor((int-10)/2))/2);
// intAt: level => Intelligence at that level
export const skillPoints=(level,intAt)=>SKILL_AT.filter(l=>l<=level).reduce((t,l)=>t+pointsFor(intAt(l)),0);
// What’s been put where, kept honest: whole numbers, five at most in one skill, and no more than there are to spend
export function fairRanks(ranks,n,skills){const o={};let left=n;for(const k of skills){const v=Math.min(RANK_CAP,left,Math.max(0,Math.floor(ranks?.[k]||0)));if(v){o[k]=v;left-=v}}return o}
// …and the rest spent a point at a time on what they’re trained in, and after that on whatever comes next
export function fillRanks(ranks,n,skills,first=[]){const o=fairRanks(ranks,n,skills);let left=n-Object.values(o).reduce((a,b)=>a+b,0);for(const list of[...first,skills])while(left>0){let any=false;for(const k of list){if(left>0&&(o[k]||0)<RANK_CAP){o[k]=(o[k]||0)+1;left--;any=true}}if(!any)break}return o}
