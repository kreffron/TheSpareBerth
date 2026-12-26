// Films any story scene on a clock we control: node scene.mjs w h tag save.json spot [stopAfterLines]   PICK=id,id chooses answers
import {launch,port,srv} from './shot.mjs';import fs from 'fs';
const[w,h]=process.argv.slice(2,4).map(Number),tag=process.argv[4],save=process.argv[5],spot=process.argv[6],stop=+process.argv[7]||60,picks=(process.env.PICK||'').split(',').filter(Boolean);
const b=await launch(),c=await b.newContext({viewport:{width:w,height:h},hasTouch:h>w,deviceScaleFactor:1}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.split('\n').slice(1,4).join('|')));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))console.log(m.type(),m.text().slice(0,900))});
await p.clock.install();await p.route(/cdn\.jsdelivr\.net\/npm\/three@0\.180\.0/,r=>r.fulfill({body:fs.readFileSync('/home/claude/proto/node_modules/three/'+r.request().url().split('three@0.180.0/')[1]),contentType:'text/javascript'}));await p.route(/fonts\./,r=>r.abort());
await p.goto(`http://localhost:${port()}/scifi-rpg/index.html`);await p.waitForFunction('window.ready',null,{timeout:120000});
await p.evaluate(s=>{window.hold=1;document.getElementById('menu').hidden=true;dev.V.slide(false);dev.V.clear();window.R=dev.V.renderer.render;dev.X.resume(s).catch(e=>console.error('SCENE '+e.stack))},fs.readFileSync(save,'utf8'));
await p.waitForFunction(()=>dev.X.walking(),null,{timeout:180000});await p.clock.pauseAt(new Date(Date.now()+60000));
const run=async ms=>{for(let t=0;t<ms;t+=50){await p.clock.runFor(50);await p.evaluate(()=>{const V=dev.V;V.renderer.render=()=>{};V.draw();dev.tick();V.renderer.render=R})}};
let n=0;const snap=async name=>{n++;await p.evaluate(()=>dev.V.draw());await p.screenshot({path:`shots/${tag}_${String(n).padStart(3,'0')}_${name}.png`,timeout:90000})};
const talk=()=>p.evaluate(()=>{const $=id=>document.getElementById(id);return $('talk').hidden?null:$('picks').children.length?'ask':$('next').hidden?'':($('speaker').textContent+'|'+$('words').textContent)});
await run(400);const ok=await p.evaluate(s=>{const X=dev.X.dev,m=X.marks.find(m=>m.id===s);if(!m)return X.marks.map(m=>m.id).join();X.go(m)},spot);if(ok)console.log('no such spot; have',ok);
let last='',idle=0,k=0,won=0;for(let i=0;i<900&&k<stop;i++){await run(150);const t=await talk();
  if(await p.evaluate(()=>{const sh=document.getElementById('sheet');if(sh.hidden)return false;for(const o of sh.querySelectorAll('.opts')){const bs=[...o.children].filter(b=>!b.disabled);if(!bs.length)continue;if(o.classList.contains('two')){bs[0].click();bs[1]?.click()}else bs[0].click()}const n=sh.querySelector('.next');if(n&&!n.disabled)n.click();return true})){idle=0;continue}
  if(await p.evaluate(()=>!!dev.B.state.me)){await run(900);await snap('fight');console.log(n,'FIGHT');if(++won>+(process.env.FIGHTS||0))break;await p.evaluate(()=>{const s=dev.B.state.s;for(const u of s.units)if(u.side==='enemy'){u.hp=0;u.dead=true}s.goal=null;dev.B.endTurn()});await run(2500);continue}
  if(t==='ask'){const id=await p.evaluate(ps=>{const c=[...document.querySelector('#picks').children],b=c.find(b=>ps.includes(b.dataset.id))||c.find(b=>!/^(no|bye|back|later|lost)$/.test(b.dataset.id))||c[0];window.nb=b;return b.dataset.id+' of '+c.map(b=>b.dataset.id)},picks);await snap('ask');console.log(n,'ASK',id);await p.evaluate(()=>nb.click());await run(300);continue}
  if(t&&t!==last){last=t;k++;await run(450);await snap('line');console.log(n,t.slice(0,90));await p.evaluate(()=>document.getElementById('next').click());idle=0;continue}
  if(!t){if(++idle%5===0)await snap('cut');if(idle>120)break}}
await b.close();srv.close();process.exit(0)
