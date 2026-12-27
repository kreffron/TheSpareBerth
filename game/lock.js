// The lock, cut open so you can see the pins. Drag up under a pin to lift it. The one that pushes back is the one that’s holding.
import {Lock,PICKS} from '../rules/lock.js';
import {play} from './sound.js';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
// o: {n, skill, who, title, keep (a Lock you’ve already started), live (somebody’s walking about behind you), noise(how loud)}
export function lock(o){
  const L=o.keep||new Lock(o.n,o.skill,o.seed??Math.floor(Math.random()*1e9)),box=el('section','lock'+(o.live?' live':''));box.id='lock';box.innerHTML='<header><h2></h2><p class="left" aria-label=""></p></header><canvas tabindex="0"></canvas><p class="told" aria-live="polite"></p><div class="foot"><button class="off"></button></div>';document.body.append(box);
  const q=s=>box.querySelector(s),cv=q('canvas'),x=cv.getContext('2d'),touch=matchMedia('(pointer:coarse)').matches;q('h2').textContent=o.title||'A lock';q('.off').textContent=o.live?'Hands off':'Leave it';
  let hand=null,said='',over=false,out,raf,last=performance.now(),tick=0,shake=0,open=0,sel=0;const keys=new Set(),flash=L.pins.map(()=>0),sparks=[];
  const say=t=>{if(t!==said)q('.told').textContent=said=t},left=()=>{const e=q('.left');e.innerHTML='';for(let i=0;i<PICKS;i++)e.append(el('i',i<L.picks?'':'gone'));e.setAttribute('aria-label',`${L.picks} picks left`)};left();
  say(touch?'Hold under a pin and drag up. Find the one that pushes back.':'Hold under a pin and drag up, or use the arrow keys. Find the one that pushes back.');
  const done=new Promise(r=>out=r),end=v=>{if(over)return;over=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);box.remove();out({ok:v==='open',broke:v==='broke',left:v==='left',slips:L.slips,clean:v==='open'&&!L.slips,L})};
  // ---------- hands ----------
  const G={};const pinAt=px=>Math.max(0,Math.min(L.n-1,Math.round((px-G.x0)/G.gap)));let id=null,y0=0,from=0;
  cv.onpointerdown=e=>{e.preventDefault();if(open)return;const b=cv.getBoundingClientRect();sel=pinAt(e.clientX-b.left);id=e.pointerId;y0=e.clientY;from=0;hand={i:sel,lift:0};try{cv.setPointerCapture(id)}catch{}};
  const mv=e=>{if(e.pointerId!==id||!hand)return;const b=cv.getBoundingClientRect(),l=Math.max(0,Math.min(1,from+(y0-e.clientY)/(b.height*.52)));if(L.pins[hand.i].y<.05&&l<.12){const n=pinAt(e.clientX-b.left);if(n!==hand.i){sel=n;hand={i:n,lift:0};y0=e.clientY}}hand.lift=l},up=e=>{if(e.pointerId===id){id=null;hand=null}};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  const K={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',' ':'u'};
  const kd=e=>{const k=K[e.key];if(e.key==='Escape'){e.preventDefault();e.stopPropagation();end('left');return}if(!k)return;e.preventDefault();e.stopPropagation();if(e.repeat)return;if(k==='u'){keys.add('u');hand={i:sel,lift:0}}else{sel=Math.max(0,Math.min(L.n-1,sel+(k==='l'?-1:1)));hand=null;keys.clear();play('click',.2)}},ku=e=>{if(K[e.key]==='u'){e.stopPropagation();keys.clear();hand=null}};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);q('.off').onclick=()=>{play('click');end('left')};
  // ---------- drawing ----------
  const draw=()=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
    const bw=Math.min(w-16,L.n*96+70),bx=(w-bw)/2,top=h*.04,shear=h*.46,bot=h*.86;G.gap=(bw-60)/L.n;G.x0=bx+30+G.gap/2+8;const pw=Math.min(30,G.gap*.46),sx=shake?Math.sin(performance.now()/18)*shake*5:0;x.save();x.translate(sx,0);
    // the housing, and the barrel that wants to turn
    let g=x.createLinearGradient(0,top,0,shear);g.addColorStop(0,'#1b2f37');g.addColorStop(.5,'#36525b');g.addColorStop(1,'#1c3038');x.fillStyle=g;x.beginPath();x.roundRect(bx,top,bw,shear-top,[14,14,0,0]);x.fill();
    g=x.createLinearGradient(0,shear,0,bot);g.addColorStop(0,'#8d6f35');g.addColorStop(.35,'#c9a14f');g.addColorStop(1,'#5e4720');x.fillStyle=g;x.beginPath();x.roundRect(bx+6,shear,bw-12,bot-shear,[0,0,18,18]);x.fill();
    x.fillStyle='#0b1418';x.beginPath();x.roundRect(bx+16,shear+(bot-shear)*.6,bw-6,(bot-shear)*.24,5);x.fill();
    for(let i=0;i<5;i++){x.fillStyle='#ffffff08';x.fillRect(bx+8,top+8+i*(shear-top)/5,bw-16,1)}
    const ease=open?Math.min(1,open*2.2):0;x.fillStyle=open?'#7ff0c8':'#52d8ca';x.globalAlpha=open?1:.55;x.fillRect(bx+4,shear-1,bw-8,2);x.globalAlpha=1;
    const hum=L.hum();L.pins.forEach((p,i)=>{const X=G.x0+i*G.gap,range=(shear-top)*.5,rest=shear+range*(p.line),y=p.set?shear:rest-p.y*range+0,len=(bot-shear)*.42;const mine=hand&&hand.i===i&&!p.jam,stiff=i===L.next;
      x.fillStyle='#0b1418';x.fillRect(X-pw/2-3,top+10,pw+6,shear-top-10);x.fillRect(X-pw/2-3,shear,pw+6,(bot-shear)*.62);
      // spring, driver, key pin
      const dt=p.set?shear-range*.42:y-range*.42,dl=range*.42;x.strokeStyle='#a9bcc0';x.lineWidth=2;x.beginPath();const s0=top+14;for(let k=0;k<=14;k++){const Y=s0+(dt-s0)*k/14;x.lineTo(X+(k%2?1:-1)*pw*.36,Y)}x.stroke();
      const near=mine&&stiff?hum:0;g=x.createLinearGradient(X-pw/2,0,X+pw/2,0);g.addColorStop(0,'#6d8086');g.addColorStop(.4,'#dfe9ea');g.addColorStop(1,'#5a6c72');x.fillStyle=g;x.beginPath();x.roundRect(X-pw/2,dt,pw,dl,3);x.fill();
      const ky=p.set?Math.max(shear+1,shear+range*.1+(1-ease)*0):y,kl=Math.min(len+range*.2,bot-shear-10);g=x.createLinearGradient(X-pw/2,0,X+pw/2,0);const hot=p.jam?['#6d2417','#ff6a4d','#5a1c10']:p.set?['#1d6a52','#7ff0c8','#185a45']:['#7a5a20','#ffd98a','#6a4d1a'];g.addColorStop(0,hot[0]);g.addColorStop(.4,hot[1]);g.addColorStop(1,hot[2]);x.fillStyle=g;x.beginPath();x.moveTo(X-pw/2,ky+2);x.lineTo(X+pw/2,ky+2);x.lineTo(X+pw/2,ky+kl*.72);x.lineTo(X,ky+kl*.72+pw*.5);x.lineTo(X-pw/2,ky+kl*.72);x.fill();
      if(near>.05){x.strokeStyle=`rgba(127,240,200,${near*near})`;x.lineWidth=2+near*5;x.beginPath();x.roundRect(X-pw/2-5,y-4,pw+10,kl*.72+8,6);x.stroke()}
      else if(mine&&stiff){x.strokeStyle='#ffc56e88';x.lineWidth=2;x.beginPath();x.roundRect(X-pw/2-5,y-4,pw+10,kl*.72+8,6);x.stroke()}
      else if(L.feel&&stiff&&!hand&&Math.sin(L.t*2.4)>.86){x.strokeStyle='#ffc56e66';x.lineWidth=2;x.beginPath();x.roundRect(X-pw/2-5,y-4,pw+10,kl*.72+8,6);x.stroke()}
      if(L.sure&&mine&&stiff){x.fillStyle='#7ff0c833';x.fillRect(X-pw/2-9,shear-L.band*range,pw+18,L.band*2*range)}
      if(flash[i]>0){x.globalAlpha=flash[i];x.fillStyle=p.set?'#7ff0c8':'#ff6a4d';x.beginPath();x.arc(X,shear,pw*(1.9-flash[i]),0,7);x.fill();x.globalAlpha=1;flash[i]-=.05}
      p._tip=ky+kl*.72+pw*.5});
    // the pick
    if(!open){const i=hand?hand.i:sel,p=L.pins[i],X=G.x0+i*G.gap,ty=Math.min(p._tip??bot,bot-4)+1,by=shear+(bot-shear)*.78;x.strokeStyle='#e8f2f2';x.lineWidth=4;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w+10,by+12);x.quadraticCurveTo(X+G.gap*.9,by+4,X+16,Math.max(ty+7,by-20+0));x.lineTo(X,ty);x.stroke();x.strokeStyle='#3a4a50';x.lineWidth=1;x.stroke()}
    for(const s of sparks){s.t+=.03;s.x+=s.vx;s.y+=s.vy;s.vy+=.25;x.fillStyle=`rgba(255,${s.c},90,${Math.max(0,1-s.t)})`;x.fillRect(s.x,s.y,2.4,2.4)}while(sparks[0]?.t>1)sparks.shift();x.restore()};
  const frame=t=>{if(over)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(keys.has('u')&&hand)hand.lift=Math.min(1,hand.lift+dt*.62);shake=Math.max(0,shake-dt*3);
    if(!open){for(const[k,i,stiff]of L.step(dt,hand)){const X=G.x0+i*G.gap;
        if(k==='touch'){play('pick'+(1+Math.floor(Math.random()*3)),stiff?.34:.14);buzz(stiff?14:4);say(stiff?'That one’s stiff. Slowly.':'That one’s only sitting there. Try another.')}
        if(k==='near'){play('click',.4);buzz(12);say('There. Hold it…')}
        if(k==='set'){play('pinset');buzz(34);flash[i]=1;hand=null;keys.clear();const n=L.pins.filter(p=>!p.set).length;say(n?`Click. ${n===1?'One more.':n+' to go.'}`:'It’s open.')}
        if(k==='slip'||k==='snap'){play('deny');play('metal',.5);buzz([40,30,60]);shake=1;flash[i]=1;hand=null;keys.clear();left();for(let j=0;j<12;j++)sparks.push({x:X,y:G.y||cv.clientHeight*.46,vx:(Math.random()-.5)*5,vy:-Math.random()*4,t:0,c:140+Math.random()*100|0});say(k==='slip'?'Too far. That was your pick.'+(o.live?' That was loud, as well.':''):'That was your last pick.');o.noise?.(k==='slip'?1:2);if(k==='snap')setTimeout(()=>end('broke'),1100)}
        if(k==='open'){open=.01;play(L.n>4?'vault':'unlock');setTimeout(()=>play(L.n>3?'clunk':'bolt'),L.n>4?1100:420)}}
      // it ticks under your fingers, faster as you come up to the line
      const hum=L.hum();if(hand&&hum>.08){tick-=dt;if(tick<=0){tick=.3-.25*hum;play('click',.03+hum*.09)}}}
    else if((open+=dt)>.95){draw();return end('open')}
    draw();o.tick?.(dt);raf=requestAnimationFrame(frame)};
  raf=requestAnimationFrame(t=>{last=t;frame(t)});window.lockNow=L;return{done,close:()=>end('left'),L,hold:h=>{hand=h}}}
