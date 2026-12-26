import {open} from './play2.mjs';
const phone=process.argv[2]==='phone',{p,shot,close}=await open(phone?390:1000,phone?844:640,phone);const T=phone?'p_':'d_';
await p.evaluate(()=>{window.quick=1;const r=dev.V.renderer,f=r.render.bind(r);window.real=on=>r.render=on?f:()=>{};real(false)});
await p.evaluate(async()=>{const {Story}=await import('./rules/story.js');const s=new Story({party(){},note(){}} ,5);s.begin({name:'Ada',look:'pilot',origin:'station',background:'soldier',cls:'marshal',path:null});s.S.crew=['juno','tomas','neve'];s.S.level=4;for(const f of['dockdone','fire','fireout','answered','dock-end-won','home0'])s.S.flags.add(f);s.S.goal='Find out why three crews can’t leave Inari';s.S.place='town';s.S.x=24;s.S.y=9;s.S.hero.path='tactician';s.S.hero.path=Object.keys((await import('./rules/hero.js')).CLASS.marshal.paths)[0];s.S.armory=['overseer','goodbye','marrow'];s.muster();localStorage.setItem('spare-berth-1',s.save())});
await p.evaluate(()=>{document.getElementById('resume').click()});await p.waitForFunction('dev.X.walking()',null,{timeout:120000});await p.waitForTimeout(500);
await p.evaluate(()=>{window.quick=0;for(let i=0;i<12;i++){dev.V.draw();dev.tick()}});await p.waitForTimeout(300);
const drive=async(x,y,n)=>{await p.evaluate(async({x,y,n})=>{for(let i=0;i<n;i++){dev.X.stick.x=x;dev.X.stick.y=y;dev.V.draw();dev.tick();await new Promise(r=>setTimeout(r,16))}dev.X.stick.x=dev.X.stick.y=0},{x,y,n})};
const snap=async f=>{await p.evaluate(()=>{for(let i=0;i<8;i++){dev.V.draw();dev.tick()}real(true);dev.V.draw()});await p.screenshot({path:`shots/${T}${f}.png`,timeout:90000});await p.evaluate(()=>real(false))};
await snap('town0');await drive(0,1,30);await snap('town1');await drive(.7,.7,24);await snap('town2');console.log(await p.evaluate(()=>JSON.stringify({pos:dev.X.dev.party.map(u=>[u.x,u.y]),mode:dev.V.cam.mode,n:dev.V.Phys.count(),near:document.getElementById('use').textContent})));
await p.evaluate(()=>{dev.X.stick.x=0;dev.X.stick.y=0});
await p.evaluate(()=>document.querySelector('#crew button').click());await p.waitForTimeout(300);await snap('sheet');await p.evaluate(()=>document.querySelector('#sheet .next').click());

for(const[pl,x,y]of[['ship',8,8],['under',12,6],['works',11,6],['kestrel',8,6],['mine',5,6]]){await p.evaluate(({pl,x,y})=>{const s=dev.X.dev.S;window.quick=1;window.mv=s.move(pl,x,y).then(()=>{window.quick=0})},{pl,x,y});await p.evaluate(()=>window.mv);await p.evaluate(()=>{dev.V.cam.behind=true;const u=dev.X.dev.party[0];for(let i=0;i<25;i++)dev.V.draw()});await snap(pl)}
await close();process.exit(0)
