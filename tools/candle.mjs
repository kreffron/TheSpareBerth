// Films a story scene on a clock we control: node candle.mjs w h tag [steps]
import {launch,port,srv} from './shot.mjs';import fs from 'fs';
const[w,h]=process.argv.slice(2).map(Number),tag=process.argv[4]||'c',want=process.argv[5]?.split(',');
const b=await launch(),c=await b.newContext({viewport:{width:w,height:h},hasTouch:h>w,deviceScaleFactor:1}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.split('\n').slice(1,4).join('|')));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'&&!/GL Driver|GPU stall/.test(m.text()))console.log(m.type(),m.text().slice(0,900))});
await p.clock.install();await p.route(/cdn\.jsdelivr\.net\/npm\/three@0\.180\.0/,r=>r.fulfill({body:fs.readFileSync('/home/claude/proto/node_modules/three/'+r.request().url().split('three@0.180.0/')[1]),contentType:'text/javascript'}));await p.route(/fonts\./,r=>r.abort());
await p.goto(`http://localhost:${port()}/scifi-rpg/index.html`);await p.waitForFunction('window.ready',null,{timeout:120000});
await p.evaluate(s=>{window.hold=1;window.auto=null;document.getElementById('menu').hidden=true;dev.V.clear();window.R=dev.V.renderer.render;dev.X.resume(s).catch(e=>console.error('SCENE '+e.stack))},fs.readFileSync('/tmp/save.json','utf8'));
await p.waitForFunction(()=>dev.X.walking(),null,{timeout:180000});await p.clock.pauseAt(new Date(Date.now()+60000));
const run=async ms=>{for(let t=0;t<ms;t+=50){await p.clock.runFor(50);await p.evaluate(()=>{const V=dev.V;V.renderer.render=()=>{};V.draw();dev.tick();V.renderer.render=R})}};
let n=0;const snap=async name=>{n++;if(want&&!want.includes(name))return;await p.evaluate(()=>dev.V.draw());await p.screenshot({path:`shots/${tag}_${String(n).padStart(2,'0')}_${name}.png`,timeout:90000})};
const talk=()=>p.evaluate(()=>{const $=id=>document.getElementById(id);return $('talk').hidden?null:$('picks').children.length?'ask':$('next').hidden?'':($('speaker').textContent+'|'+$('words').textContent)});
await run(600);await snap('in');
if(process.env.WALK){for(const[i,[x,y]]of [[5,5],[5,2],[14,5],[20,5],[20,3]].entries()){await p.evaluate(([x,y])=>{dev.X.dev.walk(x,y)},[x,y]);await run(5200);await snap('walk'+i)}}
await p.evaluate(()=>{const X=dev.X.dev;X.go(X.marks.find(m=>m.id===(window.SPOT||'crew')))});await run(200);
let last='',idle=0,k=0;for(let i=0;i<400;i++){await run(i<3?300:150);const t=await talk();if(await p.evaluate(()=>!!dev.B.state.me)){await run(1500);await snap('fight');break}
  if(t==='ask'){await snap('ask'+(++k));await p.evaluate(()=>document.querySelector('#picks').children[0].click());await run(300);continue}
  if(t&&t!==last){last=t;await run(500);await snap('line');console.log(n,t.slice(0,70));await p.evaluate(()=>{document.getElementById('next').click()});continue}
  if(!t){idle++;if(idle%2===0)await snap('cut')}}
await b.close();srv.close();process.exit(0)
