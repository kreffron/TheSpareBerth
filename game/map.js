// The minimap in the corner and the full map in the menu. Both draw what you've seen so far.
import * as V from './view.js';import * as E from '../rules/engine.js';import {PLACES,KEY,voidAt} from '../rules/places.js';
const T=10,INK={floor:'#4b525b',wall:'#d8d2c6',low:'#7c848e',high:'#9aa1aa',ledge:'#5d6670',door:'#ffb648'};
// Fog: one string of 0s and 1s for each place, kept in the saved game
const fog=(S,id)=>{const m=PLACES[id].map,n=m.length*m[0].length,F=S.S.fog||={};if(!F[id]||F[id].length!==n)F[id]='0'.repeat(n);return F[id]};
export const seen=(S,id,x,y)=>{const w=PLACES[id].map[0].length;return fog(S,id)[y*w+x]==='1'};
let last='',sheet=null,sheetKey='';
export function reveal(S,u){const id=S.S.place,k=id+u.x+','+u.y;if(k===last||!PLACES[id]||PLACES[id].style==='space')return;last=k;const m=PLACES[id].map,w=m[0].length,f=[...fog(S,id)],s={map:m,units:[]};let ch=false;const put=(x,y)=>{if(m[y]?.[x]===undefined)return;if(f[y*w+x]!=='1'){f[y*w+x]='1';ch=true}};
  for(let y=u.y-9;y<=u.y+9;y++)for(let x=u.x-9;x<=u.x+9;x++){const c=m[y]?.[x];if(c===undefined||c==='#')continue;if(Math.max(Math.abs(x-u.x),Math.abs(y-u.y))>1&&!E.sees(s,u,{x,y}))continue;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)put(x+a,y+b)}
  if(ch){S.S.fog[id]=f.join('');sheetKey=''}}
export const forget=()=>{last='';sheetKey=''};
// The place drawn once, then reused
function plan(S,id){const k=id+fog(S,id);if(sheet&&sheetKey===k)return sheet;sheetKey=k;const p=PLACES[id],m=p.map,w=m[0].length,h=m.length;sheet=document.createElement('canvas');sheet.width=w*T;sheet.height=h*T;const c=sheet.getContext('2d'),at=(x,y)=>m[y]?.[x]??'#';
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!seen(S,id,x,y)||voidAt(p,x,y))continue;const q=at(x,y);if(q!=='#'){c.fillStyle=q==='^'||p.map.ups?.[y][x]>.6?INK.ledge:INK.floor;c.fillRect(x*T,y*T,T+.5,T+.5);if(q==='~'){c.fillStyle='#2c6a78';c.fillRect(x*T,y*T,T+.5,T+.5)}if(q==='o'||q==='P'){c.fillStyle=q==='P'?INK.high:INK.low;c.fillRect(x*T+2,y*T+2,T-4,T-4)}}}
  c.strokeStyle=INK.wall;c.lineWidth=2.4;c.lineCap='round';c.beginPath();for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(at(x,y)==='#'||!seen(S,id,x,y))continue;if(at(x-1,y)==='#'){c.moveTo(x*T,y*T);c.lineTo(x*T,y*T+T)}if(at(x+1,y)==='#'){c.moveTo(x*T+T,y*T);c.lineTo(x*T+T,y*T+T)}if(at(x,y-1)==='#'){c.moveTo(x*T,y*T);c.lineTo(x*T+T,y*T)}if(at(x,y+1)==='#'){c.moveTo(x*T,y*T+T);c.lineTo(x*T+T,y*T+T)}}c.stroke();return sheet}
const star=(c,x,y,r,fill)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.45:r;c.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}c.closePath();c.fillStyle=fill;c.strokeStyle='#0c0e12';c.lineWidth=1.6;c.stroke();c.fill()};
const COLOR={main:'#ff4452',side:'#4fc3ff'};
// view: {S,party,lead,marks,goals:[{id,kind}]}. Up on the minimap is whichever way the camera looks.
export function mini(cv,{S,party,lead,marks,goals,foes}){const p=V.fig(lead)?.root.position;if(!p)return;const d=Math.min(2,devicePixelRatio||1),n=cv.clientWidth||120;if(cv.width!==Math.round(n*d))cv.width=cv.height=Math.round(n*d);const c=cv.getContext('2d'),m=PLACES[S.S.place].map,W=m[0].length,H=m.length,k=n/(T*15),yaw=V.cam.mode==='high'?V.cam.yaw:V.cam.yaw;
  const at=q=>[(q.x/V.TS+W/2)*T,(q.z/V.TS+H/2)*T],[px,py]=at(p);c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,n,n);c.save();c.beginPath();c.arc(n/2,n/2,n/2-1,0,7);c.clip();c.fillStyle='#14171bea';c.fillRect(0,0,n,n);c.translate(n/2,n/2);c.scale(k,k);c.rotate(yaw);c.translate(-px,-py);c.drawImage(plan(S,S.S.place),0,0);
  const R=(n/2-9)/k,G=Object.fromEntries((goals||[]).map(g=>[g.id,g.kind]));
  for(const q of marks||[]){if(G[q.id]||!seen(S,S.S.place,q.x,q.y))continue;const x=(q.x+.5)*T,y=(q.y+.5)*T;c.fillStyle=q.exit?INK.door:q.u?'#fff':'#c9c6bf';if(q.exit)c.fillRect(x-4,y-4,8,8);else{c.beginPath();c.arc(x,y,q.u?3.6:2.8,0,7);c.fill()}}
  for(const u of foes||[]){const f=V.fig(u);if(!f||u.dead)continue;const[x,y]=at(f.root.position);c.fillStyle='#ff4452';c.beginPath();c.arc(x,y,4,0,7);c.fill()}
  for(const u of party){if(u===lead)continue;const f=V.fig(u);if(!f)continue;const[x,y]=at(f.root.position);c.fillStyle='#5fd4ee';c.beginPath();c.arc(x,y,3.4,0,7);c.fill()}
  const beat=1+Math.sin(performance.now()/260)*.14;for(const q of marks||[]){const kind=G[q.id];if(!kind)continue;let x=(q.x+.5)*T-px,y=(q.y+.5)*T-py;const l=Math.hypot(x,y);if(l>R){x*=R/l;y*=R/l}c.save();c.translate(px+x,py+y);c.rotate(-yaw);star(c,0,0,8.5*beat,COLOR[kind]);c.restore()}
  c.translate(px,py);c.rotate(Math.PI-(V.fig(lead).turn||0));c.beginPath();c.moveTo(0,-8);c.lineTo(5.6,6);c.lineTo(0,3);c.lineTo(-5.6,6);c.closePath();c.fillStyle='#ffb300';c.strokeStyle='#0c0e12';c.lineWidth=1.6;c.stroke();c.fill();c.restore();
  c.strokeStyle='#ece9e3';c.lineWidth=2.5;c.beginPath();c.arc(n/2,n/2,n/2-2,0,7);c.stroke();
  // north
  const a=yaw,r=n/2-8;c.fillStyle='#ece9e3';c.font='700 11px "Chakra Petch",sans-serif';c.textAlign='center';c.textBaseline='middle';const nx=n/2+Math.sin(a)*r,ny=n/2-Math.cos(a)*r;c.beginPath();c.arc(nx,ny,8,0,7);c.fillStyle='#24272c';c.fill();c.fillStyle='#ece9e3';c.fillText('N',nx,ny+.5)}
// The whole place, with numbers that match a list beside it. Returns that list.
// The whole place, cut down to the part that’s really there so that it fills the box, and as much bigger again as zoom says
export function full(cv,{S,lead,marks,goals},zoom=1){const id=S.S.place,p=plan(S,id),d=Math.min(2,devicePixelRatio||1),box=cv.parentNode.clientWidth,rows=PLACES[id]?.map||[];
  let x0=1e9,y0=1e9,x1=-1,y1=-1;rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='#'&&ch!==' '){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}));if(x1<0){x0=y0=0;x1=p.width/T-1;y1=p.height/T-1}
  const cx=Math.max(0,(x0-1)*T),cy=Math.max(0,(y0-1)*T),cw=Math.min(p.width,(x1+2)*T)-cx,ch_=Math.min(p.height,(y1+2)*T)-cy,k=Math.min(box/cw,(innerHeight*.62)/ch_)*zoom,w=cw*k,h=ch_*k;cv.style.width=w+'px';cv.style.height=h+'px';cv.width=w*d;cv.height=h*d;const c=cv.getContext('2d');c.setTransform(d*k,0,0,d*k,-cx*d*k,-cy*d*k);c.drawImage(p,0,0);
  const G=Object.fromEntries((goals||[]).map(g=>[g.id,g.kind])),list=marks.filter(q=>G[q.id]||seen(S,id,q.x,q.y)).sort((a,b)=>!!G[b.id]-!!G[a.id]||!!a.exit-!!b.exit);const r=Math.max(7,9/k);
  list.forEach((q,i)=>{const x=(q.x+.5)*T,y=(q.y+.5)*T;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=G[q.id]?COLOR[G[q.id]]:q.exit?INK.door:'#ece9e3';c.fill();c.strokeStyle='#0c0e12';c.lineWidth=1.5;c.stroke();c.fillStyle=G[q.id]?'#fff':'#1d1f23';c.font=`700 ${r*1.35}px "Chakra Petch",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,x,y+.6)});
  const x=(lead.x+.5)*T,y=(lead.y+.5)*T;c.translate(x,y);c.rotate(Math.PI-(V.fig(lead)?.turn||0));c.beginPath();c.moveTo(0,-r*1.2);c.lineTo(r*.85,r);c.lineTo(0,r*.5);c.lineTo(-r*.85,r);c.closePath();c.fillStyle='#ffb300';c.strokeStyle='#0c0e12';c.lineWidth=1.6;c.stroke();c.fill();return list.map(q=>({...q,kind:G[q.id]}))}
