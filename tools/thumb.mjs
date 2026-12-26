import {open} from './play2.mjs';
const{p,close}=await open(390,844,true);
await p.evaluate(()=>{window.quick=1;const r=dev.V.renderer,f=r.render.bind(r);window.real=on=>r.render=on?f:()=>{};real(true)});
await p.evaluate(async()=>{const {Story}=await import('./rules/story.js');const {CLASS}=await import('./rules/hero.js');const s=new Story({party(){},note(){}} ,5);s.begin({name:'Ada',look:'helm',origin:'station',background:'soldier',cls:'riftblade',path:null});s.S.crew=['juno','tomas','neve'];s.S.level=4;for(const f of['dockdone','fire','fireout','answered','dock-end-won'])s.S.flags.add(f);s.S.goal='Find out why three crews can’t leave Inari';s.S.place='town';s.S.x=24;s.S.y=9;s.S.hero.path=Object.keys(CLASS.riftblade.paths)[0];s.S.armory=['quiet','goodbye'];s.muster();localStorage.setItem('spare-berth-1',s.save())});
await p.evaluate(()=>document.getElementById('resume').click());await p.waitForFunction('dev.X.walking()',null,{timeout:120000});await p.evaluate(()=>{real(false);window.quick=0});
const run=ms=>p.evaluate(async ms=>{const t=performance.now();while(performance.now()-t<ms){dev.V.draw();dev.tick();document.getElementById('stick').hidden=!dev.X.walking();await new Promise(r=>setTimeout(r,16))}},ms);
const snap=async f=>{await run(200);await p.evaluate(()=>{real(true);dev.V.draw()});await p.screenshot({path:`shots/p_${f}.png`,timeout:90000});await p.evaluate(()=>real(false))};
const at=()=>p.evaluate(()=>{const f=dev.V.fig(dev.X.dev.party[0]).root.position;return[f.x.toFixed(2),f.z.toFixed(2),dev.V.cam.to.yaw.toFixed(2),dev.V.cam.to.pitch.toFixed(2)].join(' ')});
const c=await p.context().newCDPSession(p),T=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([id,x,y])=>({id,x,y}))});
console.log('start',await at());await T('touchStart',[[1,90,680]]);await T('touchMove',[[1,90,660]]);await T('touchMove',[[1,92,620]]);await run(1500);console.log('walked',await at());await snap('stick');
await T('touchStart',[[1,92,620],[2,300,400]]);await T('touchMove',[[1,92,620],[2,260,400]]);await T('touchMove',[[1,92,620],[2,200,410]]);await run(100);console.log('looked',await at());await T('touchEnd',[]);await run(500);const a=await at();await run(500);console.log('stopped',a===await at(),a);
// a tap on the floor still walks
await p.touchscreen.tap(195,470);await run(1800);console.log('tapped',await at());
// drag that starts on a name must look, not talk
const lab=await p.evaluate(()=>{const e=[...document.querySelectorAll('.spot')].find(e=>!e.hidden);if(!e)return null;const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2,e.textContent]});console.log('label',lab);if(lab){await T('touchStart',[[1,lab[0],lab[1]]]);for(let i=1;i<6;i++)await T('touchMove',[[1,lab[0]-i*12,lab[1]]]);await T('touchEnd',[]);await run(200);console.log('still walking',await p.evaluate(()=>dev.X.walking()),await at())}
await p.evaluate(()=>{const u=dev.X.dev,m=u.marks.find(m=>m.u)||u.marks[0],v=dev.V.pos(m.x,m.y).clone(),f=dev.V.fig(u.party[0]);f.root.position.copy(v);f.root.position.z+=1.3;f.turn=Math.PI});await snap('near');console.log('use',await p.evaluate(()=>[document.getElementById('use').textContent,document.getElementById('use').hidden].join()));
await p.evaluate(()=>{window.quick=1;const b=document.getElementById('use');if(!b.hidden)b.click()});await run(1500);await snap('talk');
await p.evaluate(()=>{window.auto=0});await close();process.exit(0)
