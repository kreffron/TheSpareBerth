import {open} from './play2.mjs';const{p,close}=await open(390,844,true);const S=async n=>{await p.waitForTimeout(2500);await p.evaluate(async()=>{for(let i=0;i<12;i++){dev.V.draw();dev.V.cut?.();await new Promise(r=>setTimeout(r,20))}});await p.screenshot({path:`shots/cr_${n}.png`,timeout:120000})};
await p.evaluate(()=>document.getElementById('open').click());await p.waitForFunction("!document.getElementById('sheet').hidden",null,{timeout:60000});await S(1);
await p.evaluate(()=>{document.querySelector('#sheet [data-id=m]').click()});await S(2);await p.evaluate(()=>document.querySelector('#sheet [data-id=armor]').click());await S(3);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#sheet [aria-pressed=true]')].map(b=>b.textContent).join()));await close();process.exit(0)
