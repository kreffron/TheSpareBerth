import {set as SET} from './settings.js';
let ctx,on=true,buf={},gain,tunes,song;const names=['pistol','smg','heavy','beam','arc','metal','slash','shield','gift','blast','boom','tech','click','confirm','deny','select','turn','victory','victory2','step','step2','door','page','latch','pot','siren','shake','dice','coins','knocks','knock1','rasp','joints','shriek','card','card2','shuffle','chips','chips2','rattle','tumble'];const LOOPS=['swamp','crickets','wind','surf','deep','rain'],WILD=['bubble1','bubble2','beast1','beast2','cicada'],BED={wreck:.5,swamp:.34,crickets:.22,wind:.3,surf:.3,deep:.42,rain:.5};
// The bigger, rarer ones are only fetched where they’re needed
const fetching={},get=n=>buf[n]?Promise.resolve():fetching[n]??=fetch(`assets/audio/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>{buf[n]=b}).catch(()=>{});
const vol={click:.5,select:.5,confirm:.5,deny:.35,turn:.45,victory:.9,boom:.9,metal:.45,smg:.45,shield:.5,step:.16,step2:.16,siren:.3,door:.6,latch:.7};
export function unlock(){if(ctx)return;try{ctx=new(window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination);tunes=ctx.createGain();tunes.connect(ctx.destination);volume();wake();ctx.resume();for(const n of[...names,'battle','calm','hum','room','wreck'])fetch(`assets/audio/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>{buf[n]=b;if(n===want||n==='calm'&&/menu|race|ending/.test(want||'')||n==='battle'&&want==='final'){if(!deck)music(want)}if(n===air)ambience(n)}).catch(()=>{})}catch{ctx=null}}
let want=null;
// What’s underfoot. Each floor has a few recordings of a step, and no two together sound the same.
const FEET={metal:['step','step2'],wood:['wood1','wood2','wood3'],stone:['stone1'],gravel:['gravel1','mud1'],grass:['leaves1','leaves2'],mud:['mud1','leaves2'],snow:['snow1','snow2','snow3','snow4']},LOUD={metal:.16,wood:.15,stone:.24,gravel:.2,grass:.17,mud:.2,snow:.24};
const GROUND={ship:'metal',bay:'metal',town:'stone',mine:'gravel',under:'stone',works:'metal',flats:'gravel',kestrel:'metal',cutter:'metal',wreck:'metal',grand:'stone',glass:'metal',high:'gravel',wild:'mud',below:'metal',ice:'snow',isle:'grass',ring:'stone',city:'stone',kettle:'metal',garden:'grass',moot:'wood',thing:'wood',wards:'wood',refectory:'wood',library:'wood',casino:'grass',suites:'grass',opera:'wood',larder:'wood',cloister:'stone',cells:'stone',stones:'grass',causeway:'gravel',plague:'grass',undercroft:'stone',meadow:'grass',spine:'metal',lanes:'metal',dark:'metal',pier:'wood',dunes:'gravel',tunnel:'stone',residence:'wood',seabed:'gravel',hulk:'metal'};
let foot='';export function tread(p,hard=1){const k=GROUND[p.id]||GROUND[p.style]||'metal',l=FEET[k];if(k!=='metal')for(const n of l)get(n);let n=l[Math.floor(Math.random()*l.length)];if(l.length>1&&n===foot)n=l[(l.indexOf(n)+1)%l.length];foot=n;play(buf[n]?n:'step',buf[n]?LOUD[k]*hard:.12)}
export function play(n,v){if(!ctx||!buf[n])return;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf[n];s.playbackRate.value=.95+Math.random()*.1;g.gain.value=v??vol[n]??.6;s.connect(g).connect(gain);s.start()}
// A bell, made here: a hum an octave down, the strike, a minor third, a fifth, and the bright ones that die first
export function toll(f,v=.4){if(!ctx||!on)return;const t=ctx.currentTime,o=ctx.createGain();o.gain.value=v*.5;o.connect(gain);for(const[k,a,d]of[[.5,.5,3.2],[1,.8,2],[1.2,.42,1.6],[1.5,.25,1.2],[2,.5,1],[2.51,.18,.6],[3.01,.14,.45],[4.1,.1,.3]]){const q=ctx.createOscillator(),g=ctx.createGain();q.frequency.value=f*k*(1+(Math.random()-.5)*.0016);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a*.3,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);q.connect(g).connect(o);q.start(t);q.stop(t+d+.05)}}
// The score. Each part of the game has a slot of its own; whatever isn’t in assets/music yet falls back on the two old tracks.
const SLOT={candle:['candle'],werest:['ship'],hands:['kestrel'],inari:['bay','town','under','works','six','floor','flats','skin','mine','deep','gallery','intake','guard','cutter'],
  perpetua:['prom','suites','opera','garden','glass'],converge:['crew','drive','baggage','helm','ninth'],casino:['casino'],
  ombra:['terrace','eleven','rain','moot','laststep','lantern','mere','seedhouse'],ana1:['hollow','thirteen','choir','dark'],
  tern:['post','strand','skerry','thing','larder','redoubt','farlight','relief','mile'],kata1:['seabed','hulk','kettle'],
  rest:['stair','door','cloister','orchard','cells','causeway','stones','refectory','library'],unravel:['wards','plague','undercroft'],
  secunda:['arrivals','long','meadow','residence','chamber'],aphelion:['spine','lanes','space'],
  chicago:['pier','loop','union','river','el'],phoenix:['nave','tower'],kata2:['tunnel','lungs'],ending:['dunes']},OF={};for(const k in SLOT)for(const p of SLOT[k])OF[p]=k;
let score={},where='',deck=null;export const scored=k=>!!score[k];export const scene=p=>{if(OF[p])where=OF[p]};
fetch('assets/music/index.json').then(r=>r.ok?r.json():{}).then(j=>{score=j;if(want)music(want)}).catch(()=>{});
// Two players, taking turns. A phone only lets a player start by itself if a tap has started it before, so both are woken by the first tap.
let decks=[];const NONE='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
function wake(){for(let i=0;i<2;i++){const el=new Audio(NONE);el.loop=true;const src=ctx.createMediaElementSource(el),g=ctx.createGain();g.gain.value=0;src.connect(g).connect(tunes);el.play().catch(()=>{});decks.push({el,g,slot:null,free:true})}}
const fadeDeck=()=>{if(!deck)return;const d=deck,my=d.n;deck=null;d.g.gain.cancelScheduledValues(ctx.currentTime);d.g.gain.setTargetAtTime(0,ctx.currentTime,.45);setTimeout(()=>{if(d.n!==my||deck===d)return;d.el.pause();d.free=true},2200)};
// If the page can’t play the file straight from its address, fetch it whole. If that fails too, the old tracks still work.
async function rescue(d,slot){if(d.slot!==slot||deck!==d)return;if(!d.el.src.startsWith('blob:'))try{const b=await(await fetch(`assets/music/${slot}.mp3`)).blob();if(deck!==d)return;d.el.src=URL.createObjectURL(b);await d.el.play();return}catch{}delete score[slot];deck=null;d.free=true;music(want)}
export function music(n){want=n;const slot=n==='calm'?where:n==='final'&&!score.final?'battle':n;if(ctx&&n&&score[slot]){if(song){song.stop();song=null}if(deck?.slot===slot)return;fadeDeck();const d=decks.find(q=>q.free)||decks.find(q=>q!==deck&&q.slot!==slot)||decks[0];d.n=(d.n||0)+1;d.free=false;d.slot=slot;d.el.onerror=()=>rescue(d,slot);d.el.src=`assets/music/${slot}.mp3`;d.g.gain.cancelScheduledValues(ctx.currentTime);d.g.gain.setValueAtTime(0,ctx.currentTime);d.g.gain.setTargetAtTime(score[slot].gain||1,ctx.currentTime+.05,1);d.el.play().catch(()=>{});deck=d;return}
  if(ctx)fadeDeck();if(n&&!['calm','battle'].includes(n))n=/final|ana2/.test(n)?'battle':'calm';if(song){song.stop();song=null}if(n&&ctx&&buf[n]){song=ctx.createBufferSource();song.buffer=buf[n];song.loop=true;const g=ctx.createGain();g.gain.value=n==='calm'?3:4.5;song.connect(g).connect(tunes);song.start()}}
export function volume(){if(!gain)return;gain.gain.value=on?SET.fx*.69:0;tunes.gain.value=on?SET.music*.79:0}
export function toggle(){on=!on;volume();return on}
// ---------- voices ----------
// Each line has its own few seconds inside a bigger file. Nothing is fetched until somebody speaks.
let words=null,packs={},mouth,vgain,saying=null,level=null,turn_=0;const keyOf=(w,t)=>{let h=2166136261;for(const c of w+'|'+t){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
export function hush(){turn_++;if(saying){try{saying.stop()}catch{}saying=null}if(tunes&&ctx)tunes.gain.setTargetAtTime(on?SET.music*.79:0,ctx.currentTime,.4)}
export async function speak(w,t){hush();if(!ctx||!on||!(SET.voice>0))return 0;const me=turn_;try{words??=fetch('assets/voice/index.json').then(r=>r.ok?r.json():{}).catch(()=>({}));const q=(await words)[keyOf(w,t)];if(!q||me!==turn_)return 0;const all=await(packs[q[0]]??=fetch(`assets/voice/v${q[0]}.mp3`).then(r=>r.arrayBuffer()));if(me!==turn_)return 0;const b=await ctx.decodeAudioData(all.slice(q[1],q[1]+q[2]));if(me!==turn_)return 0;
  if(!vgain){vgain=ctx.createGain();mouth=ctx.createAnalyser();mouth.fftSize=512;level=new Uint8Array(512);vgain.connect(mouth);mouth.connect(ctx.destination)}vgain.gain.value=SET.voice*1.5;const s=ctx.createBufferSource();s.buffer=b;s.connect(vgain);s.onended=()=>{if(saying===s){saying=null;hush()}};s.start();saying=s;tunes.gain.setTargetAtTime(SET.music*.79*.45,ctx.currentTime,.15);return b.duration}catch{return 0}}
// How loud the voice is at this moment, 0 to 1
export function loudness(){if(!saying||!mouth)return 0;mouth.getByteTimeDomainData(level);let m=0;for(const v of level)m=Math.max(m,Math.abs(v-128));return Math.min(1,m/46)}
document.addEventListener('visibilitychange',()=>{if(ctx)document.hidden?ctx.suspend():ctx.resume()});
// A quiet loop of the place itself, under everything
let air=null,bed;let soon;
// Now and then, something out in the trees
function calls(){clearTimeout(soon);if(air!=='swamp'||!ctx)return;soon=setTimeout(async()=>{const n=WILD[Math.floor(Math.random()*WILD.length)];await get(n);if(air==='swamp'&&!document.hidden)play(n,.35+Math.random()*.3);calls()},9000+Math.random()*16000)}
export function ambience(n){air=n;if(bed){bed.stop();bed=null}calls();if(LOOPS.includes(n)&&ctx&&!buf[n]){get(n).then(()=>{if(air===n&&buf[n])ambience(n)});return}if(n&&ctx&&buf[n]){bed=ctx.createBufferSource();bed.buffer=buf[n];bed.loop=true;const g=ctx.createGain();g.gain.value=BED[n]||.09;bed.connect(g).connect(tunes);bed.start()}}

// What each place sounds like when nobody’s talking
export const AIR=p=>({candle:'wreck',terrace:'crickets',lantern:'swamp',laststep:'swamp',mere:'swamp',thirteen:'swamp',choir:'swamp',hollow:'swamp',eleven:'swamp',seabed:'deep',hulk:'deep',stair:'surf',causeway:'surf',cells:'surf',plague:'surf',ship:'room',works:'room',crew:'room',drive:'room',baggage:'room',kettle:'room',garden:'crickets',meadow:'crickets',pier:'surf',dunes:'surf',river:'surf',tunnel:'swamp',dark:'wreck',lungs:'room',lanes:'room',spine:'hum',el:'room',residence:'room'})[p.id]||(p.style==='ice'?'wind':p.style==='isle'?'wind':'hum');
export const speaking=()=>!!saying;
