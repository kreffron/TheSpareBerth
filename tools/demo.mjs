import {open} from './play2.mjs';const{p,shot,close}=await open(412,860,true);await p.screenshot({path:'shots/menu9.png'});
await p.evaluate(()=>{window.quick=1;dev.V.setSpeed(60);document.getElementById('echo').click()});
const say=()=>p.evaluate(()=>({talk:!document.getElementById('talk').hidden,menu:!document.getElementById('menu').hidden,walk:dev.X.walking(),place:window.story?.S.place,fight:!!dev.B.state.me,auto:localStorage.length,words:document.getElementById('words').textContent.slice(0,60)}));
for(let i=0;i<1400;i++){await p.waitForTimeout(40);const s=await say();if(i%60===0)console.log(JSON.stringify(s));if(s.menu&&i>30){console.log('back at the menu',JSON.stringify(s));break}
 await p.evaluate(()=>{const $=q=>document.getElementById(q);if(!$('talk').hidden){const c=[...$('picks').children];if(c.length)c[0].click();else if(!$('next').hidden)$('next').click();return}
  if(dev.B.state.me){if(!window.won){const s=dev.B.state.s;for(const u of s.units)if(u.side==='enemy'&&!u.dead){u.hp=0;u.dead=true}dev.B.endTurn()}return}
  if(dev.X.walking()){const m=dev.X.dev.marks,done=story.has('echo-opened');dev.X.dev.go(m.find(q=>q.id===(done?'out':'crew')))}})}
await close();process.exit(0)
