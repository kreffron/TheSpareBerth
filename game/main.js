// Start-up, the main menu and input. The story runs in explore.js, fights in battle.js, pictures in view.js.
import * as V from './view.js';
import * as E from '../rules/engine.js';
import * as B from './battle.js';
import * as Talk from './talk.js';
import * as X from './explore.js';
import {create} from './sheets.js';
import * as Saves from './saves.js';import * as Menu from './menu.js';import * as Panels from './panels.js';
import {party} from '../rules/party.js';
import {rankFor} from '../rules/data.js';
import {HERO_SPOTS,FIGHTS} from '../rules/bay.js';
import {PLACES} from '../rules/places.js';
import {play,music,ambience,unlock,toggle} from './sound.js';
import {set as SET,change,dress as dressUp} from './settings.js';import * as Pad from './pad.js';import {MARKS} from '../rules/marks.js';
const $=id=>document.getElementById(id);
const menu=async on=>{$('menu').hidden=!on;$('cam').hidden=on;$('tip').hidden=true;$('use').hidden=true;if(!on)V.slide(false);V.cam.behind=false;if(on){$('resume').hidden=!Saves.about('auto');$('again').hidden=!Saves.kept();$('done').lastChild.textContent=`${Object.keys(Saves.marks()).length} of ${Object.keys(MARKS).length}`;$('perp-new').hidden=!Saves.about(Saves.TRY);$('omb-new').hidden=!Saves.about(Saves.TRY3);$('rest-new').hidden=!Saves.about(Saves.TRY5);$('ring-new').hidden=!Saves.about(Saves.TRY6);$('tern-new').hidden=!Saves.about(Saves.TRY4);Panels.hide();$('result').hidden=true;V.clear();Talk.close();$('hud').hidden=true;await V.setPlace('space');V.sail('flying');V.slide(true);ambience('hum');music('menu')}};
async function story(fn){unlock();await menu(false);try{for(let go=fn;go;){await go();const t=X.next();go=t?()=>X.resume(t):null}}catch(e){console.error(e);X.toast('Something broke: '+e.message)}await menu(true)}
$('open').onclick=()=>story(async()=>{V.clear();const h=await create();if(h)await X.begin(h)});
$('again').onclick=()=>story(async()=>{V.clear();const k=Saves.kept(),h=await create(k?.hero);if(h)await X.begin(h,k)});$('done').onclick=()=>{unlock();play('page');Menu.marks()};
$('perp').onclick=()=>story(()=>X.tryTwo());$('omb').onclick=()=>story(()=>X.tryOmbra());$('brest').onclick=()=>story(()=>X.tryRest());$('actthree').onclick=()=>story(()=>X.tryRing());$('ring-new').onclick=()=>story(()=>X.tryRing(true));$('rest-new').onclick=()=>story(()=>X.tryRest(true));$('tern').onclick=()=>story(()=>X.tryTern());$('tern-new').onclick=()=>story(()=>X.tryTern(true));$('omb-new').onclick=()=>story(()=>X.tryOmbra(true));$('perp-new').onclick=()=>story(()=>X.tryTwo(true));
$('credit').onclick=async()=>{unlock();play('click');const C=await import('./credits.js');C.roll()};
$('echo').onclick=()=>story(()=>X.demo());
$('resume').onclick=()=>story(()=>X.resume());
$('loadgame').onclick=async()=>{play('click');const i=await Menu.loadList();if(i)story(()=>X.resume(Saves.read(i)));else{$('resume').hidden=!Saves.about('auto');0}};
dressUp();
async function skirmish(id){unlock();const l=+document.querySelector('#lv [aria-pressed=true]').dataset.lv;await menu(false);V.clear();await V.setPlace('bay');const h=party(l),f=FIGHTS[id];h.forEach((u,i)=>[u.x,u.y]=HERO_SPOTS[i]);const list=f.lists[l],foes=list.map((k,i)=>{const u=E.makeEnemy(k,list.slice(0,i+1).filter(x=>x===k).length,rankFor(l));[u.x,u.y]=f.spots[i];return u});ambience('hum');V.cam.to.yaw=-.55;
  const r=(V.setSpeed(window.quick?60:SET.speed),await B.battle(h,foes,PLACES.bay,l));V.setSpeed(window.quick?60:1);await menu(true);$('result').hidden=false;$('result').textContent=r.won?`The bay is yours. Won in ${r.rounds} ${r.rounds===1?'round':'rounds'} with ${r.standing} of 4 standing.`:'All four are down. Try holding cover and focusing one target at a time.'}
$('lv').onclick=e=>{const b=e.target.closest('button');if(b)for(const x of $('lv').querySelectorAll('button'))x.setAttribute('aria-pressed',x===b)};
for(const id in FIGHTS){const b=document.createElement('button');b.textContent=FIGHTS[id].name;const m=document.createElement('small');m.textContent=FIGHTS[id].note;b.append(m);b.onclick=()=>skirmish(id);$('arena').append(b)}
// ---------- input ----------
const cv=$('view'),pts=new Map();let moved=0,pinch=0,ang=0,thumb=null;
const free=()=>B.live()||X.walking(),follow=()=>V.cam.mode==='follow'&&X.walking();
// In the follow view, or with a thumb on the lower left, the first finger walks and any other finger looks round.
const REACH=62,leftSide=e=>e.pointerType!=='mouse'&&X.walking()&&e.clientX<innerWidth*.46&&e.clientY>innerHeight*.36;
const ringAt=(x,y)=>{$('ring').style.transform=`translate(${x}px,${y}px)`},knob=(x,y)=>{$('ring').firstChild.style.transform=`translate(${x}px,${y}px)`};
function down(e){const label=e.currentTarget===$('spots');if(label&&e.target===$('spots'))return;if(!label)try{cv.setPointerCapture(e.pointerId)}catch{}window.dragged=false;
  const p={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,b:e.button,label,left:!thumb&&leftSide(e),far:0};pts.set(e.pointerId,p);if(pts.size===1)moved=0;else moved=99;pinch=0;clearTimeout(press);if(!label&&pts.size===1&&B.live())press=e.button===2?setTimeout(()=>{if(p.far<9)B.peek(p.x0,p.y0)},180):setTimeout(()=>{if(pts.size===1&&moved<=9&&B.peek(p.x0,p.y0)){pts.clear();moved=99}},520)}let press=0;
cv.addEventListener('pointerdown',down);$('spots').addEventListener('pointerdown',down);
addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.far+=Math.abs(dx)+Math.abs(dy);if(p.far>9)window.dragged=true;if(!free())return;moved=Math.max(moved,p.far);
  if(p.left&&p.far>9&&X.walking()&&(!thumb||thumb===p)){if(!thumb){thumb=p;$('ring').classList.add('on');ringAt(p.x0,p.y0)}let a=p.x-p.x0,b=p.y-p.y0;const l=Math.hypot(a,b);if(l>REACH){a*=REACH/l;b*=REACH/l;if(l>REACH*1.6){p.x0=p.x-a;p.y0=p.y-b;ringAt(p.x0,p.y0)}}knob(a,b);X.stick.x=a/REACH;X.stick.y=-b/REACH;return}
  const rest=[...pts.values()].filter(q=>q!==thumb);if(rest.length===1){if(p.far>9){if(follow())V.lookRound(dx,dy);else if(p.b===2)V.cam.to.yaw-=dx*.008;else V.pan(dx,dy)}}
  else{const[a,b]=rest,d=Math.hypot(a.x-b.x,a.y-b.y),t=Math.atan2(a.y-b.y,a.x-b.x);if(pinch){zoom(pinch/d);let k=t-ang;k=Math.atan2(Math.sin(k),Math.cos(k));if(!follow())V.cam.to.yaw+=k}pinch=d;ang=t}});
const letGo=()=>{thumb=null;X.stick.x=X.stick.y=0;$('ring').classList.remove('on');$('ring').style.transform='';knob(0,0)};
const zoom=k=>V.cam.to.dist=follow()?Math.max(2.6,Math.min(9,V.cam.to.dist*k)):Math.max(8,Math.min(X.walking()?22:32,V.cam.to.dist*k));
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{const p=pts.get(e.pointerId);if(!p)return;pts.delete(e.pointerId);pinch=0;if(e.button!==2)clearTimeout(press);if(p===thumb)return letGo();if(t==='pointerup'&&!p.label&&moved<=9&&p.b!==2){if(B.fighting())B.tap(e.clientX,e.clientY);else if(Talk.waiting())Talk.advance();else X.tap(e.clientX,e.clientY)}});
cv.addEventListener('wheel',e=>{e.preventDefault();if(free())zoom(Math.exp(e.deltaY*.001))},{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());
$('auto').onclick=B.auto;$('hist').onclick=B.showLog;$('about').onclick=()=>B.about();$('go').onclick=B.confirm;$('cancel').onclick=B.cancel;const turn=d=>{V.cam.to.yaw+=d;V.cam.held=performance.now()};$('rl').onclick=()=>turn(-Math.PI/4);$('rr').onclick=()=>turn(Math.PI/4);$('mute').onclick=()=>$('mute').classList.toggle('off',!toggle());$('spd').onclick=()=>{const l=[1,1.25,2],n=l[(l.indexOf(SET.speed)+1)%3];change('speed',n);V.setSpeed(n);$('spd').textContent=n+'×';play('click')};$('spd').textContent=SET.speed+'×';
$('next').onclick=Talk.advance;$('said').onclick=()=>{if(Talk.waiting())Talk.advance()};
const held=new Set(),DIR={w:[0,1],arrowup:[0,1],s:[0,-1],arrowdown:[0,-1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};
const steer=e=>{let x=0,y=0;for(const k of held){x+=DIR[k][0];y+=DIR[k][1]}if(!thumb){X.stick.x=Math.sign(x);X.stick.y=Math.sign(y)}X.stick.walk=!!e?.shiftKey};
addEventListener('keyup',e=>{if(held.delete(e.key.toLowerCase()))steer(e);if(e.key==='Shift')X.stick.walk=false});addEventListener('blur',()=>{held.clear();steer();letGo();pts.clear()});
addEventListener('keydown',e=>{if(B.cardUp())return;if(Menu.isOpen()){if(e.key==='Escape'){e.preventDefault();Menu.close()}return}if(!$('menu').hidden||!$('sheet').hidden)return;const k=e.key;if(X.walking()){const q=k.toLowerCase();if(document.getElementById('sneak')&&/^(b|r)$/.test(q)){document.querySelector(q==='b'?'#sneak .bolt':'#sneak .pace').click();return}const tab={escape:'settings',m:'map',i:'inventory',c:'character',j:'journal',p:'save'}[q];if(tab&&!e.ctrlKey&&!e.metaKey){e.preventDefault();held.clear();steer();X.menu(tab);return}if(/^[1-4]$/.test(q)){X.pick(q-1);return}if(q==='tab'){e.preventDefault();X.cycle();return}if(q==='o'&&!e.ctrlKey&&!e.metaKey){X.photo();return}if(q==='g'&&!e.ctrlKey&&!e.metaKey){X.pinch();return}if(DIR[q]&&!e.ctrlKey&&!e.metaKey){e.preventDefault();held.add(q);steer(e);return}if((q==='f'||q==='enter'||q===' ')&&!e.repeat&&(e.target===document.body||q==='f')){e.preventDefault();X.use();return}}if(Talk.active()){if((k==='Enter'||k===' ')&&Talk.waiting()){e.preventDefault();Talk.advance()}else if(/^[1-9]$/.test(k))Talk.pickNumber(k);return}if(k==='l'&&B.live()){B.showLog();return}if(k==='b'&&B.fighting()){document.querySelector('#acts [data-id=bag]')?.click();return}if(k==='q')$('rl').click();if(k==='e')$('rr').click();if(!B.fighting())return;if(k==='Escape')$('cancel').click();if(k==='Enter'&&document.activeElement.tagName!=='BUTTON')B.confirm();if(/^[1-9]$/.test(k))$('acts').children[k-1]?.click()});
// ---------- boot ----------
(async()=>{try{await V.load(p=>$('load').textContent=`Loading… ${Math.round(p*100)}%`);await menu(true);$('load').hidden=true;$('fights').hidden=false;
  const lend={stick:X.stick,walking:()=>X.walking(),use:()=>X.use(),cycle:()=>X.cycle(),menu:k=>X.menu(k),look:(a,b)=>V.cam.mode==='follow'?V.lookRound(a,b):V.pan(-a,-b),turn,talk:{waiting:()=>Talk.waiting(),advance:()=>Talk.advance()},battle:B};let then=performance.now();
  (function loop(){{const t=performance.now();Pad.tick(Math.min(.1,(t-then)/1000),lend);then=t}if(!window.hold){V.draw();X.tick()}$('stick').hidden=!X.walking();document.body.classList.toggle('behind',V.cam.mode==='follow'&&X.walking());if(!$('menu').hidden)V.cam.to.yaw+=.0008;requestAnimationFrame(loop)})();window.ready=1;setTimeout(()=>{for(const m of['ball','bells','parlor','play3','race','credits','lock','sneak'])import(`./${m}.js`).catch(()=>{})},9000);window.dev={V,E,B,X,Talk,tick:X.tick}
}catch(e){console.error(e);$('load').textContent='The game could not load. It needs a browser with WebGL. '+e.message}})();
