// A controller, and keys that go where you’d like them. Both work by pretending to be the ordinary keyboard, so every game inside the game gets them for nothing.
import {set as SET,change} from './settings.js';
const $=id=>document.getElementById(id);
// ---------- your own keys ----------
// [id, what it does, the usual key, its code]
export const KEYS=[['up','Walk forward','w','KeyW'],['down','Walk back','s','KeyS'],['left','Walk left','a','KeyA'],['right','Walk right','d','KeyD'],['walk','Walk quietly','Shift','ShiftLeft'],['use','Talk, open, pick up','f','KeyF'],['pinch','Pick a pocket','g','KeyG'],['go','Continue, confirm, swing, shoot',' ','Space'],['swap','Change who’s in front','Tab','Tab'],['turnl','Turn the view left','q','KeyQ'],['turnr','Turn the view right','e','KeyE'],['char','Character','c','KeyC'],['inv','Inventory','i','KeyI'],['map','Map','m','KeyM'],['log','Journal','j','KeyJ'],['save','Saves','p','KeyP'],['bag','The bag, in a fight','b','KeyB'],['hist','What’s happened, in a fight','l','KeyL'],['photo','Photo mode','o','KeyO'],['back','Back, or the menu','Escape','Escape']];
const mine=()=>SET.keys||{};
export const keyFor=id=>mine()[id]||KEYS.find(k=>k[0]===id)[3];
export const nameOf=code=>({Space:'Space',Escape:'Esc',ShiftLeft:'Shift',ShiftRight:'Right Shift',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Tab:'Tab',ControlLeft:'Ctrl',AltLeft:'Alt',Enter:'Enter',Backquote:'`',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:'’',Comma:',',Period:'.',Slash:'/',Backslash:'\\'}[code]||code.replace(/^Key|^Digit/,'').replace(/^Numpad/,'Pad '));
// Two things can’t be on one key: whoever had it takes the old one
export function bind(id,code){const m={...mine()},was=keyFor(id);for(const[k]of KEYS)if(k!==id&&keyFor(k)===code)m[k]=was;m[id]=code;for(const[k,,,c]of KEYS)if(m[k]===c)delete m[k];change('keys',Object.keys(m).length?m:null)}
export const unbind=()=>change('keys',null);
let listening=null;export const listen=f=>{listening=f};
const send=(type,key,code,extra={})=>{const e=new KeyboardEvent(type,{key,code,bubbles:true,cancelable:true,shiftKey:code==='ShiftLeft'&&type==='keydown',...extra});e.made=true;(document.activeElement&&document.activeElement!==document.body&&!/^(BUTTON|A|SUMMARY)$/.test(document.activeElement.tagName)?document.activeElement:document.body).dispatchEvent(e);return e};
for(const type of['keydown','keyup'])addEventListener(type,e=>{if(e.made)return;if(type==='keydown')pads(false);
  if(listening){e.preventDefault();e.stopImmediatePropagation();if(type==='keydown'&&!e.repeat){const f=listening;listening=null;f(e.code)}return}
  if(!SET.keys||e.ctrlKey||e.metaKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;const as=KEYS.find(k=>keyFor(k[0])===e.code),was=KEYS.find(k=>k[3]===e.code);
  if(as&&as[3]!==e.code){e.preventDefault();e.stopImmediatePropagation();send(type,as[2],as[3],{repeat:e.repeat})}else if(was&&!as){e.preventDefault();e.stopImmediatePropagation()}},true);
// ---------- the controller ----------
let on=false,was=[],last={},hush=0;const pads=v=>{if(on!==v){on=v;document.body.classList.toggle('pad',v)}};
const B={a:0,b:1,bx:2,by:3,lb:4,rb:5,lt:6,rt:7,back:8,start:9,l3:10,r3:11,up:12,down:13,left:14,right:15};
const dead=v=>Math.abs(v)<.2?0:(v-Math.sign(v)*.2)/.8;
function read(){let p=null;try{p=window.fakePad||[...(navigator.getGamepads?.()||[])].find(q=>q?.connected&&q.buttons?.length>9)}catch{}if(!p)return null;const o={x:dead(p.axes[0]||0),y:dead(p.axes[1]||0),rx:dead(p.axes[2]||0),ry:dead(p.axes[3]||0)};for(const k in B)o[k]=!!(p.buttons[B[k]]?.pressed||p.buttons[B[k]]?.value>.4);if(o.left)o.x=-1;if(o.right)o.x=1;if(o.up)o.y=-1;if(o.down)o.y=1;return o}
// For games that want to know what’s held down right now
export function held(){const p=read();return p&&(on||p.x||p.y||p.a)?p:null}
export const using=()=>on;
const vis=e=>{if(!e||e.disabled||e.hidden)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden'};
// Whatever’s on top, if it’s something with buttons in it
const TOPS=['#photo','#pause','#sheet','.parlor','#play3','#bells','#menu'];
function top(){for(const s of TOPS){const e=document.querySelector(s);if(e&&!e.hidden&&vis(e))return e}const t=$('picks');return vis(t)&&t.children.length?t:null}
const things=box=>[...box.querySelectorAll('button,summary,input,[tabindex="0"]')].filter(vis);
function move(box,dx,dy){const L=things(box),c=document.activeElement,i=L.indexOf(c);if(!L.length)return;if(i<0)return focus(L.find(e=>e.getAttribute('aria-pressed')==='true'&&box.id!=='pause')||L[box.id==='pause'?Math.min(L.length-1,L.findIndex(e=>!e.closest('nav'))<0?0:L.findIndex(e=>!e.closest('nav'))):0]);
  if(c.type==='range'&&dx){c.value=+c.value+dx*(+c.step||.05)*2;c.dispatchEvent(new Event('input'));c.dispatchEvent(new Event('change'));return}
  const a=c.getBoundingClientRect(),ax=a.x+a.width/2,ay=a.y+a.height/2;let b=null;for(const e of L){if(e===c)continue;const r=e.getBoundingClientRect(),x=r.x+r.width/2-ax,y=r.y+r.height/2-ay;const f=dx?x*dx:y*dy;if(f<=4)continue;const side=dx?Math.max(0,Math.abs(y)-(a.height+r.height)/2+4):Math.max(0,Math.max(r.x-a.right,a.x-r.right)),gap=dx?Math.max(0,dx>0?r.x-a.right:a.x-r.right):Math.max(0,dy>0?r.y-a.bottom:a.y-r.bottom);const v=gap+side*2.6+f*.12;if(!b||v<b.v)b={v,e}}if(b)focus(b.e)}
function focus(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'})}
const tap=(key,code)=>{send('keydown',key,code);send('keyup',key,code)};
// Held-down directions, for the little games that only know about arrow keys
const ARROW={up:['ArrowUp','ArrowUp'],down:['ArrowDown','ArrowDown'],left:['ArrowLeft','ArrowLeft'],right:['ArrowRight','ArrowRight'],go:[' ','Space'],shift:['Shift','ShiftLeft']};const down=new Set();
function hold(want){for(const k of[...down])if(!want.has(k)){down.delete(k);send('keyup',...ARROW[k])}for(const k of want)if(!down.has(k)){down.add(k);send('keydown',...ARROW[k])}}
const GAMES='#flight,#race,#lock,#hack,#sneak,.ball,#ball';
// api: what main.js lends us {walking,stick,use,cycle,menu,look,turn,talk,battle}
let rep=0;
export function tick(dt,api){const p=read();if(!p){if(down.size)hold(new Set());return}const any=Math.hypot(p.x,p.y)>.3||Math.hypot(p.rx,p.ry)>.3||Object.keys(B).some(k=>p[k]);if(any&&!on){pads(true);last=p}if(!on)return;
  const hit=k=>p[k]&&!last[k],dx=Math.abs(p.x)>.55?Math.sign(p.x):0,dy=Math.abs(p.y)>.55?Math.sign(p.y):0,lx=Math.abs(last.x||0)>.55?Math.sign(last.x):0,ly=Math.abs(last.y||0)>.55?Math.sign(last.y):0;rep=dx||dy?rep+dt:0;const step=(dx&&dx!==lx||dy&&dy!==ly)||rep>.38;if(step&&rep>.38)rep=.26;const done=()=>{last=p};
  const box=top(),game=document.querySelector(GAMES);
  if(box){hold(new Set());api.stick.x=api.stick.y=0;if(step)move(box,dy?0:dx,dy);const sc=box.querySelector('.body')||box;if(p.ry)sc.scrollTop+=p.ry*dt*900;
    if(hit('a')){const c=document.activeElement;if(box.contains(c)&&vis(c)){if(!/^(BUTTON|SUMMARY|INPUT)$/.test(c.tagName)||c.type!=='range')c.click()}else move(box,0,1)}
    if(hit('b')){if(box.id==='picks')void 0;else if(box.id==='sheet')box.querySelector('.back')?.click();else if(box.id==='pause'&&box.querySelector('.x'))box.querySelector('.x').click();else tap('Escape','Escape')}
    if((hit('lb')||hit('rb'))&&box.id==='pause'){const T=[...box.querySelectorAll('[role=tab]')],i=T.findIndex(t=>t.getAttribute('aria-selected')==='true');if(T.length){const t=T[(i+(p.rb?1:T.length-1))%T.length];t.click()}}
    if(hit('start')&&box.id==='pause')box.querySelector('.x')?.click();return done()}
  if(game){const w=new Set();if(dx)w.add(dx>0?'right':'left');if(dy)w.add(dy>0?'down':'up');if(game.id!=='flight'){if(p.a||p.rt)w.add('go');if(p.lt||p.lb)w.add('shift')}if(game.id==='flight')w.clear();hold(w);if(hit('b')&&game.id!=='flight')game.id==='sneak'?tap('b','KeyB'):tap('Escape','Escape');if(hit('bx'))tap('r','KeyR');if(hit('by'))tap('q','KeyQ');if(hit('back')&&game.id==='flight')game.querySelector('.quit').click();if(game.id==='sneak'){api.stick.x=p.x;api.stick.y=-p.y;if(hit('a'))tap('f','KeyF')}return done()}
  hold(new Set());
  if(api.talk.waiting()){if(hit('a')||hit('b'))api.talk.advance();return done()}
  if(api.battle.fighting()){const b=api.battle;if(step)b.pad('move',dx,dy);if(hit('a'))b.pad('a');if(hit('b'))b.pad('b');if(hit('by'))b.pad('end');if(hit('bx'))b.pad('who');if(hit('lb'))b.pad('act',-1);if(hit('rb'))b.pad('act',1);if(hit('lt'))b.pad('foe',-1);if(hit('rt'))b.pad('foe',1);if(hit('back'))tap('l','KeyL');if(hit('start'))tap('b','KeyB');if(p.rx||p.ry)api.look(p.rx*dt*420,p.ry*dt*420);return done()}
  if(api.walking()){const l=Math.hypot(p.x,p.y);api.stick.x=l?p.x:0;api.stick.y=l?-p.y:0;api.stick.walk=p.lt;if(p.rx||p.ry)api.look(p.rx*dt*420,p.ry*dt*300);if(hit('a'))api.use();if(hit('b'))api.cycle();if(hit('by'))api.menu('character');if(hit('bx'))api.menu('inventory');if(hit('back'))api.menu('map');if(hit('start'))api.menu('settings');if(hit('lb'))api.turn(-Math.PI/4);if(hit('rb'))api.turn(Math.PI/4);if(hit('r3'))tap('o','KeyO');if(hit('l3'))tap('g','KeyG')}
  done()}
export const PAD=[['Left stick','Walk, or move about'],['Right stick','Look round'],['A','Talk, open, choose, confirm'],['B','Back. When walking: change who’s in front'],['X','Inventory. In a fight: who’s that?'],['Y','Character. In a fight: end the turn'],['LB and RB','Turn the view, change page, or change action'],['LT and RT','Walk quietly. In a fight: the next enemy'],['Start and Back','Menu and map. In a fight: the bag, and what’s happened'],['Right stick, pressed','Photo mode'],['Left stick, pressed','Pick a pocket']];
