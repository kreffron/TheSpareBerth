// The inside of somebody else’s machine: boxes and wires. Tap the next one along; the numbers are how much it’ll mind.
import {Hack} from '../rules/hack.js';
import {play} from './sound.js';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
// o: {n, skill, who, title}
export function hack(o){
  const H=new Hack(o.n,o.skill,o.seed??Math.floor(Math.random()*1e9)),box=el('section','hack');box.id='hack';window.hackNow=H;
  box.innerHTML='<header><h2></h2><p class="trace" role="status"></p></header><canvas tabindex="0"></canvas><p class="told" aria-live="polite"></p><div class="foot"><button class="spike"></button><button class="off">Pull the plug</button></div>';document.body.append(box);
  const q=s=>box.querySelector(s),cv=q('canvas'),x=cv.getContext('2d');q('h2').textContent=o.title||'A terminal';let over=false,out,raf,last=performance.now(),spike=false,flash=0,hum=0,sel=0,close=0,beat=0;const glow=H.nodes.map(()=>0),bits=[];
  const say=t=>q('.told').textContent=t,spikes=()=>{const b=q('.spike');b.textContent=spike?'Which one?':`Spike (${H.spikes})`;b.disabled=!H.spikes;b.classList.toggle('on',spike)};spikes();
  say('Tap a box that’s wired to yours, and work across to the gold one. The number underneath is the chance it notices you. A + means there’s something in it.');
  const done=new Promise(r=>out=r),end=v=>{if(over)return;over=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);box.remove();out({ok:v==='in',left:v==='left',quiet:v==='in'&&!H.alarm,found:H.found,H})};
  q('.off').onclick=()=>{play('mdown',.3);end('left')};q('.spike').onclick=()=>{spike=!spike;play('click');spikes();if(spike)say('A spike opens one box at once, and it never knows. Not the last one.')};
  const G={w:0,h:0,p:v=>[G.w*(.075+v.x*.85),G.h*(.04+v.y*.92)]};
  function press(i){const v=H.nodes[i];if(!v||H.done)return;if(H.job)return;
    if(H.can(i)){if(spike&&v.kind!=='core'){H.take(i,true);spike=false;spikes();return}if(H.take(i)){play('beep');glow[i]=.6}}
    else if(H.canWall(i)){if(H.alarm){H.wall(i);play('latch',.4)}else say('That one’s yours. If something comes looking, tap it again to wall it off.')}
    else if(v.lost)say('It’s got that one.');else if(!v.mine){play('deny',.2);say('Nothing of yours is wired to that.')}}
  cv.onpointerdown=e=>{e.preventDefault();const b=cv.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top;let B=null;for(const v of H.nodes){const[a,c]=G.p(v),d=Math.hypot(a-X,c-Y);if(d<52&&(!B||d<B[0]))B=[d,v.id]}if(B){sel=B[1];press(sel)}};
  const kd=e=>{const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],a:[-1,0],d:[1,0],w:[0,-1],s:[0,1]}[e.key];if(e.key==='Escape'){e.preventDefault();e.stopPropagation();end('left');return}if(e.key==='q'){e.stopPropagation();q('.spike').click();return}if(!D&&e.key!=='Enter'&&e.key!==' '&&e.key!=='e')return;e.preventDefault();e.stopPropagation();if(e.repeat)return;if(!D)return press(sel);const[a,c]=G.p(H.nodes[sel]);let B=null;for(const v of H.nodes){if(v.id===sel)continue;const[X,Y]=G.p(v),dx=X-a,dy=Y-c,al=dx*D[0]+dy*D[1];if(al<8)continue;const s=al+2.2*Math.abs(dx*D[1]+dy*D[0]);if(!B||s<B[0])B=[s,v.id]}if(B){sel=B[1];key=true;play('click',.15)}};let key=false;addEventListener('keydown',kd,true);
  // ---------- drawing ----------
  const hex=(X,Y,r)=>{x.beginPath();for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath()};
  const draw=t=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}G.w=w;G.h=h;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);const R=Math.min(25,w/15,h/7.4);
    x.strokeStyle='#52d8ca12';x.lineWidth=1;for(let X=(t*8)%26;X<w;X+=26){x.beginPath();x.moveTo(X,0);x.lineTo(X,h);x.stroke()}for(let Y=0;Y<h;Y+=26){x.beginPath();x.moveTo(0,Y);x.lineTo(w,Y);x.stroke()}
    if(H.alarm){x.fillStyle=`rgba(255,40,30,${.05+.04*Math.sin(t*6)})`;x.fillRect(0,0,w,h)}
    for(const[a,b]of H.links){const A=H.nodes[a],B=H.nodes[b],[X,Y]=G.p(A),[Z,W]=G.p(B),mine=A.mine&&B.mine&&!A.lost&&!B.lost,edge=!mine&&(H.can(a)||H.can(b));x.lineWidth=mine?3.5:2;x.strokeStyle=A.lost&&B.lost?'#ff4a33':mine?'#7ff0c8':edge?'#52d8ca99':'#3b5a63';x.beginPath();x.moveTo(X,Y);x.lineTo(Z,W);x.stroke();
      if(mine){const k=(t*.7+a*.37)%1;x.fillStyle='#e8fffa';x.beginPath();x.arc(X+(Z-X)*k,Y+(W-Y)*k,2.2,0,7);x.fill()}}
    if(H.trace&&!H.done){const T=H.trace,[X,Y]=G.p(H.nodes[T.at]),[Z,W]=G.p(H.nodes[T.to]),k=Math.min(1,T.t/T.of),px=X+(Z-X)*k,py=Y+(W-Y)*k;x.strokeStyle='#ff4a33';x.lineWidth=5;x.beginPath();x.moveTo(X,Y);x.lineTo(px,py);x.stroke();x.fillStyle='#ffd0c4';x.beginPath();x.arc(px,py,5+Math.sin(t*14)*1.5,0,7);x.fill()}
    H.nodes.forEach((v,i)=>{const[X,Y]=G.p(v),r=v.kind==='core'?R*1.35:v.kind==='in'?R*.95:R,can=H.can(i);glow[i]=Math.max(0,glow[i]-.03);const c=v.lost?'#ff4a33':v.mine?'#7ff0c8':v.kind==='core'?'#ffc56e':can?'#a8e9e0':'#5c7f88';
      if(can||glow[i]){x.fillStyle=`rgba(82,216,202,${.1+.08*Math.sin(t*4+i)+glow[i]*.5})`;hex(X,Y,r+7);x.fill()}
      x.fillStyle=v.lost?'#3a0f0a':v.mine?'#0f3b33':'#0c1b22';hex(X,Y,r);x.fill();x.lineWidth=can||v.mine?2.4:1.6;x.strokeStyle=c;x.stroke();if(v.wall){x.lineWidth=2;hex(X,Y,r+5);x.strokeStyle='#e8f2f2';x.stroke()}
      if(key&&sel===i){x.setLineDash([4,4]);x.strokeStyle='#fff';hex(X,Y,r+10);x.stroke();x.setLineDash([])}
      x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';if(v.kind==='core'){x.font=`600 ${r*.95}px "Chakra Petch",sans-serif`;x.fillText('◆',X,Y+1)}else if(v.kind==='in'){x.font=`600 ${r*.62}px "Chakra Petch",sans-serif`;x.fillText('YOU',X,Y+1)}else if(v.kind==='cache'&&!v.mine){x.font=`600 ${r*.8}px "Chakra Petch",sans-serif`;x.fillText('+'+v.r,X,Y+1)}else if(!v.mine&&!v.lost){x.font=`600 ${r*.95}px "Chakra Petch",sans-serif`;x.fillText(v.r,X,Y+1)}else if(v.mine&&!v.lost){x.beginPath();x.arc(X,Y,r*.22,0,7);x.fill()}
      if(can&&v.kind!=='core'&&!H.alarm){const p=Math.round(H.risk(v)*100);x.font='600 12px "Saira",sans-serif';x.fillStyle=p>40?'#ffb09a':'#cfe5e6';x.fillText(p+'%',X,Y+r+11)}
      if(H.job?.i===i){const k=H.job.t/H.job.of;x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(X,Y,r+6,-Math.PI/2,-Math.PI/2+k*Math.PI*2);x.stroke()}});
    if(H.done==='in'){x.fillStyle=`rgba(127,240,200,${Math.min(.3,close*.5)})`;x.fillRect(0,0,w,h)}
    const L=H.left,T=q('.trace');T.textContent=H.done?'':H.alarm?`It’s looking. ${Math.max(0,L).toFixed(1)}s`:'Nobody’s noticed';box.classList.toggle('hot',H.alarm)};
  const loop=now=>{if(over)return;const dt=Math.min(.05,(now-last)/1000);last=now;tick(dt);draw(now/1000);raf=requestAnimationFrame(loop)};
  function tick(dt){if(H.done){close+=dt;if(close>(H.done==='in'?.9:1.1))end(H.done);return}hum-=dt;if(H.job&&hum<=0){hum=.16;play('beep',.05)}if(H.alarm&&(beat-=dt)<=0){beat=Math.max(.22,Math.min(.9,H.left/12));play('click',.35)}
    for(const[k,i]of H.step(dt)){if(k==='got'){play('confirm',.3);glow[i]=1;buzz(12);if(!H.alarm&&H.nodes[i].kind!=='cache')say(['In.','Next.','It hasn’t noticed.','Further in.'][i%4])}if(k==='cache'){play('coins',.4);say('There’s something in this one, and it’s yours now.')}if(k==='alarm'){play('siren',.35);buzz([50,40,50]);say('It’s noticed. It’s coming back along the wires for you. Get there first, or tap your own boxes to wall it off.')}if(k==='wall')say('Walled off. That’ll hold it a few seconds.');if(k==='lost'){play('deny',.25);glow[i]=1}if(k==='in'){play('boot',.5);play('stream');say('You’re in.')}if(k==='out'){play('mdown',.5);buzz(120);say('It’s shut you out.')}}}
  const loopOn=()=>{raf=requestAnimationFrame(loop)};loopOn();
  return{done,H,end,press,step:(dt)=>{tick(dt);draw(performance.now()/1000)}}}
