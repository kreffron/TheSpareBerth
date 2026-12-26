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
await p.evaluate(()=>document.querySelector('#crew button').click());await p.waitForTimeout(300);await p.evaluate(()=>real(true));await snap('sheet');await p.evaluate(()=>document.querySelector('#sheet .next').click());


// a fight with barrels
const boot=async()=>{};
await p.evaluate(async()=>{window.quick=1;await dev.X.dev.S.move('works',4,6);window.quick=0;dev.V.setSpeed(3);const E=dev.E,S=dev.X.dev.S;window.done=0;S.fight([['trooper',7,5,'Guard 1'],['raider',9,7,'Man 1'],['trooper',8,5,'Guard 2'],['drone',15,6,'Drone 1']]).then(w=>window.done=1)});
await p.waitForFunction('dev.B.state.me',null,{timeout:120000,polling:200}).catch(e=>console.log('no turn'));
await snap('fight1');
console.log(await p.evaluate(()=>JSON.stringify({barrels:dev.B.state.s.barrels,units:dev.B.state.s.units.map(u=>[u.name,u.x,u.y,u.hp])})));
await p.evaluate(()=>{const st=dev.B.state,s=st.s;const foes=dev.E.foes(s,st.me);const b=s.barrels[0];foes[0].x=b.x;foes[0].y=b.y-1;foes[1].x=b.x+2;foes[1].y=b.y+1;foes[1].hp=2;foes[1].sp=0;foes[0].hp=3;foes[0].sp=0;for(const f of foes)dev.V.fig(f).root.position.copy(dev.V.pos(f.x,f.y));st.me.x=b.x-3;st.me.y=b.y;dev.V.fig(st.me).root.position.copy(dev.V.pos(st.me.x,st.me.y));dev.B.choose({mode:'barrel',tile:b})});
await snap('barrel');
await p.evaluate(()=>{dev.V.setSpeed(1);dev.B.confirm()});
for(let i=0;i<7;i++){await p.evaluate(async()=>{for(let k=0;k<14;k++){dev.V.draw();await new Promise(r=>setTimeout(r,16))}});if(i>1)await snap('boom'+i)}
await close();process.exit(0)
