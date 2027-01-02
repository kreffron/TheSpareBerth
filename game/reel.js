// Short films that carry you from one part of the story to the next: the ship setting out, the drones climbing out of the mail, the dock before you get there.
// A reel is a list of shots. Each one lasts as long as its words take to read, or as long as what happens in it. A tap goes on to the next shot, and Skip goes to the end.
// The words come from the story (rules/reels.js), so they’re in the script, and Unreal gets them too.
import * as T from 'three';
import * as V from './view.js';
import * as E from '../rules/engine.js';
import {play,ambience,music} from './sound.js';
import {set as SET} from './settings.js';
const $=id=>document.getElementById(id),L=V.loan,PI=Math.PI,frame=()=>new Promise(requestAnimationFrame),mix=(a,b,k)=>a+(b-a)*k,soft=k=>k*k*(3-2*k),hush=s=>s.replace(/\*(.+?)\*/g,'<em>$1</em>');
let lights=null,box,on=false,nx=false,sk=false,since=0;
function screen(){if(box)return;box=document.createElement('section');box.id='reel';box.hidden=true;box.innerHTML='<h1></h1><p aria-live="polite"></p><button>Skip</button>';document.body.append(box);
  box.onclick=e=>{if(performance.now()-since<350)return;since=performance.now();if(e.target.tagName==='BUTTON')sk=true;nx=true};
  addEventListener('keydown',e=>{if(!on||e.repeat)return;if(/^(Escape|Space|Enter|KeyF)$/.test(e.code)){e.preventDefault();e.stopImmediatePropagation();if(performance.now()-since<350)return;since=performance.now();nx=true;if(e.code==='Escape')sk=true}},true)}
const say=t=>{const p=box.querySelector('p');p.innerHTML=t?hush(t):'';p.className='';void p.offsetWidth;p.className=t?'on':''};
const reading=t=>t?1500+54*t.length:0;
// The camera, exactly where it’s told: at a point, this way round, this far off
function look(v){const c=V.cam;c.mode='shot';c.who=null;c.photo=1;c.exact=v.exact||0;for(const q of[c,c.to]){q.at.set(v.x,0,v.z);q.yaw=v.yaw;q.dist=v.dist;q.pitch=v.pitch;q.lift=v.lift}}
const spot=v=>{const p=v.at?.isVector3?v.at:Array.isArray(v.at)?V.pos(...v.at).clone():new T.Vector3();if(v.exact)return{roll:v.roll||0,x:p.x,y:p.y,z:p.z,yaw:v.yaw,dist:v.dist,pitch:v.pitch,lift:p.y,exact:1};return{x:p.x,z:p.z,yaw:v.yaw??PI,dist:(v.dist??5)*(innerWidth<innerHeight?v.tall??1:1)*(L.big&&V.place.style==='space'?v.near??2:1),pitch:v.pitch??.12,lift:(v.lift??1.1)+(p.y||0)}};
// One shot. from, to: where the camera starts and finishes. cap: the words. ms: how long at least. run(k, seconds): what happens in it. wait: don’t leave until this is done
async function shot({from,to=from,ms=2600,cap='',title,run,start,ease=soft}){if(sk)return;nx=false;const a=spot(from),b=spot({...from,...to}),turn=b.yaw-a.yaw,long=Math.max(ms,reading(cap));if(turn>PI)b.yaw-=2*PI;if(turn<-PI)b.yaw+=2*PI;V.shot(new T.Vector3(a.x,0,a.z),a.yaw,a.dist,a.pitch,a.lift);look(a);start?.();if(lights){lights();lights=null}say(cap);const h=box.querySelector('h1');h.textContent=title||'';h.className=title?'on':'';
  const t0=performance.now();for(;;){const t=performance.now()-t0,k=Math.min(1,t/long),e=SET.calm?1:ease(k),v={};for(const q in a)v[q]=mix(a[q],b[q],e);look(v);run?.(k,t/1000);if(k>=1||nx||sk)break;await frame()}
  run?.(1,long/1000);h.className=''}
// Something that happens partway through a shot, once
const cue=(...l)=>{const q=l.map(([at,f])=>({at,f}));return k=>{for(const c of q)if(!c.gone&&k>=c.at){c.gone=1;if(!sk&&!nx)c.f()}}};
const both=(...f)=>(k,t)=>{for(const g of f)g(k,t)};

// ---------- things ----------
const sheet=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
// A light that fades off at the edges
let soft_;const glow=(c,size)=>{soft_??=sheet(128,128,x=>{const g=x.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.1,'#ffffffa0');g.addColorStop(.24,'#ffffff3c');g.addColorStop(.5,'#ffffff10');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128)});const o=new T.Sprite(new T.SpriteMaterial({map:soft_,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));o.scale.setScalar(size);return o};
// Kestrel: a fat drum with its lights on, a ring round it, and everybody who can’t go anywhere parked along the arms
function kestrel(){let z=7;const r=()=>(z=z*16807%2147483647)/2147483647,g=new T.Group(),panel=(w,h,n,lit)=>sheet(w,h,x=>{x.fillStyle='#59626a';x.fillRect(0,0,w,h);for(let i=0;i<n;i++){x.fillStyle=`hsl(205 ${4+r()*8}% ${26+r()*22}%)`;x.fillRect(r()*w,r()*h,12+r()*60,6+r()*26)}x.strokeStyle='#2a3036';for(let i=0;i<14;i++){x.beginPath();x.moveTo(0,i*h/14);x.lineTo(w,i*h/14);x.stroke()}}),
    lamps=(w,h,p)=>sheet(w,h,x=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let j=6;j<h;j+=14)for(let i=4;i<w;i+=11)if(r()<p){x.fillStyle=r()<.8?'#ffd9a0':'#bfe6ff';x.fillRect(i,j,5,6)}}),
    skin=(w,h,p)=>new T.MeshStandardMaterial({map:panel(w,h,140),emissiveMap:lamps(w,h,p),emissive:0xffffff,emissiveIntensity:1.5,metalness:.4,roughness:.62}),m=(geo,mat,x=0,y=0,zz=0)=>{const o=L.own(new T.Mesh(geo,mat));o.position.set(x,y,zz);g.add(o);return o},steel=new T.MeshStandardMaterial({color:0x68727a,metalness:.55,roughness:.5});
  m(new T.CylinderGeometry(4.2,4.2,6.4,40),skin(1024,256,.5));m(new T.CylinderGeometry(2.4,4.2,1.6,40),steel,0,4);m(new T.CylinderGeometry(4.2,1.8,2.6,40),steel,0,-4.5);m(new T.CylinderGeometry(.12,.2,5,8),steel,0,7.2);
  const ring=new T.Group();g.add(ring);const R=L.own(new T.Mesh(new T.TorusGeometry(9.5,.95,18,96).rotateX(PI/2),skin(2048,128,.45)));ring.add(R);for(let i=0;i<4;i++){const s=L.own(new T.Mesh(new T.BoxGeometry(6,.5,.6),steel)),a=i*PI/2;s.position.set(Math.cos(a)*6.8,0,Math.sin(a)*6.8);s.rotation.y=-a;ring.add(s)}
  const arm=m(new T.BoxGeometry(1,.6,22),steel,0,-3.2,0);arm.material=steel;['fl_Bob','fl_Pancake','fl_Insurgent','fl_Bob','fl_Zenith','fl_Pancake','fl_Bob'].forEach((n,i)=>{const side=i%2?1:-1;for(const q of L.put(n,[[side*2.3,-3.4,(i<4?-1:1)*(6.4+(i%4)*1.6),side*PI/2,.42]],g,false))q.frustumCulled=false});
  const tip=L.sprite(7,0xff5040,1.1);tip.position.y=9.8;g.add(tip);L.every(t=>{ring.rotation.y=t*.05;tip.material.opacity=t%1.6<.25?1:.06});return g}
// One crate of mail. The lid lifts
export function crate(){const wood=sheet(256,128,x=>{x.fillStyle='#6b7780';x.fillRect(0,0,256,128);x.fillStyle='#59646d';for(let i=0;i<4;i++)x.fillRect(0,i*32+29,256,3);x.fillStyle='#d8a24a';x.fillRect(0,50,256,28);x.fillStyle='#2b2f33';x.font='700 24px monospace';x.textAlign='center';x.fillText('SPARE BERTH  MAIL',128,72)}),side=new T.MeshStandardMaterial({map:wood,roughness:.7,metalness:.25}),dark=new T.MeshStandardMaterial({color:0x485159,roughness:.6,metalness:.4}),hole=new T.MeshBasicMaterial({color:0x060708});
  const g=new T.Group(),mk=(a,b,c,mat,x,y,z,p=g)=>{const o=L.own(new T.Mesh(new T.BoxGeometry(a,b,c),mat));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};mk(1.5,.86,1,[dark,dark,hole,dark,side,side],0,.43,0);const lid=new T.Group();lid.position.set(0,.87,-.5);g.add(lid);mk(1.56,.1,1.06,dark,0,.05,.5,lid);mk(.2,.14,.08,dark,0,-.02,1.05,lid);g.lid=lid;
  const eye=glow(0xff2a12,.001);eye.position.set(.1,.82,.55);g.add(eye);g.eye=eye;return g}
// They’re aboard from Kestrel until you’ve dealt with what’s in them
let mail=[];const BERTHS=[[15,5],[16.3,5]];
export function stow(S){mail=[];if(V.place.id!=='ship'||!S.has('underway')||S.has('dockdone'))return;for(const[i,[x,y]]of BERTHS.entries()){const c=crate();V.pos(x,y,c.position);c.position.z-=.2;c.rotation.y=i?-.09:.05;if(S.has('fireout'))c.lid.rotation.x=-1.9+i*.25;L.add(c);mail.push(c)}}

const space=()=>{const c=L.craft;c.position.set(0,0,0);c.rotation.set(0,0,0);return c};
const at=(x,y,z)=>new T.Vector3(x,y,z);
const clang=(k=.16)=>{play('vault',.7);V.shake(k)};

// ---------- the films ----------
const FILMS={
  // The very beginning, outside
  async open(cap,K){await K.space('quiet');const c=space(),pl=L.gas(34);pl.position.set(-54,-10,92);L.add(pl);const sun=glow(0xfff2d8,46),core=glow(0xffffff,13);sun.position.set(40,24,118);core.position.copy(sun.position);L.add(sun);L.add(core);c.visible=false;music('calm');
    await shot({from:{yaw:PI-.74,dist:20,pitch:-.05,lift:2},to:{yaw:PI-.3,pitch:.03},ms:6500,cap:cap[0]});
    c.visible=true;await shot({from:{yaw:PI-.12,dist:15,pitch:-.05,lift:.5},to:{yaw:PI-.02,dist:13},ms:7000,cap:cap[1],ease:k=>k,run:k=>{c.position.set(mix(10.5,-3.5,k),mix(-2,0,soft(Math.min(1,k*1.6))),mix(-26,26,k));c.rotation.y=-.26}});
    await shot({from:{yaw:PI+.12,dist:12,pitch:.1,lift:.9},to:{yaw:PI,dist:17},ms:5200,title:cap[2],ease:k=>k,run:k=>{c.position.set(mix(1.5,-2,k),0,mix(3,58,k*k));c.rotation.y=-.06}});
    c.position.set(0,0,0);await shot({from:{yaw:.95,dist:11,pitch:.12,lift:.2},to:{yaw:1.35,dist:9.5},ms:6000,cap:cap[3],start:()=>{c.position.set(0,0,0);c.rotation.y=0}});
    // …and somebody coming up behind
    const cut=new T.Group();for(const q of L.put('fl_Imperial',[[0,0,0,PI,1.5]],cut,false))q.frustumCulled=false;const red=glow(0xff2a20,.1),blue=glow(0x2a6aff,.1);red.position.set(-2.2,0,2);blue.position.set(2.2,0,2);for(const q of[red,blue])q.material.depthTest=false;cut.add(red,blue);cut.position.set(5,3,-60);L.add(cut);
    await shot({from:{yaw:.28,dist:13,pitch:.06,lift:.8},to:{yaw:.1,dist:12},ms:5200,run:both((k,t)=>{cut.position.set(mix(8,4.4,k),mix(4,2.7,k),mix(-62,-15,soft(k)));const w=t*2.2%1;red.scale.setScalar(w<.5?7:.1);blue.scale.setScalar(w<.5?.1:7)},cue([.45,()=>play('ping1',.5)],[.75,()=>play('ping1',.5)]))});
    await K.dark(true)},
  // The same morning, inside. Nobody’s noticed yet
  async aboard(cap,K){V.alone(true);
    await shot({from:{at:[9,8],yaw:-1.1,dist:6.4,pitch:.16,lift:1.2},to:{at:[10,7.4],dist:4},ms:5200,cap:cap[0]});
    await shot({from:{at:[7,1.6],yaw:.35,dist:5,pitch:.34,lift:.9},to:{at:[7,1.2],dist:2.5,pitch:.5,lift:.55},ms:6500,cap:cap[1]});
    V.alone(false);const red=new T.PointLight(0xff3a30,0,9,1.4),blue=new T.PointLight(0x3a7aff,0,9,1.4);V.pos(21,6,red.position).setY(2.3);V.pos(21,9,blue.position).setY(2.3);L.add(red);L.add(blue);
    await shot({from:{at:[20,7],yaw:-PI/2+.2,dist:6,pitch:.14,lift:1.3},to:{yaw:-PI/2-.1,dist:4.6},ms:4200,run:both((k,t)=>{const w=t*2.2%1,g=Math.min(1,k*3)*26;red.intensity=w<.5?g:0;blue.intensity=w<.5?0:g},cue([.2,()=>play('ping1',.6)],[.55,()=>play('ping1',.6)]))});L.drop(red);L.drop(blue)},
  // Coming in to Kestrel
  async approach(cap,K){await K.space('quiet');const c=space(),k_=kestrel();if(L.big)c.scale.setScalar(.4);k_.position.set(-5,1,50);L.add(k_);
    await shot({from:{yaw:PI+.2,dist:13,near:1,pitch:.1,lift:1},to:{yaw:PI+.02,dist:10},ms:7000,cap:cap[0],ease:k=>k,run:k=>{c.position.set(mix(2.4,-.6,k),-1,mix(-3,20,soft(k)));c.rotation.y=-.1*k}});
    await shot({from:{at:at(-5,0,43),near:1,yaw:1.25,dist:29,pitch:.1,lift:-1.5},to:{yaw:1.45,dist:22},ms:4200,run:both(k=>{c.position.set(-5,-2.2,mix(20,33.5,1-(1-k)**2));c.rotation.y=0},cue([.8,()=>clang()]))});await K.dark(true)},
  // Through the airlock, and there they all are
  async hall(cap,K){const P=(x,y)=>V.pos(...K.at('kestrel',x,y)).clone(),door=P(1,6),us=K.party.map(u=>V.fig(u)).filter(Boolean),go=us.map((f,i)=>({f,to:f.root.position.clone(),from:f.root.position.clone().add(at(-2.6-i*.5,0,0))}));for(const{f,from}of go){f.root.position.copy(from);f.turn=f.root.rotation.y=PI/2}
    await shot({from:{at:door.clone().add(at(1,0,0)),yaw:1.25,dist:6.2,pitch:.07,lift:1.1},to:{yaw:1.05,dist:5.4},ms:3000,start:()=>{play('door');for(const{f}of go){f.gait(1.3);f.moving=true}},run:k=>{const e=Math.min(1,k*1.25);for(const{f,from,to}of go){f.root.position.lerpVectors(from,to,e);if(e>=1&&f.moving){f.moving=false;f.idle()}}}});
    for(const{f,to}of go){f.root.position.copy(to);f.moving=false;f.idle()}
    await shot({from:{at:V.pos(25,18).clone(),yaw:-PI/2-.5,dist:7,pitch:.1,lift:1.5},to:{at:V.pos(29,20).clone(),yaw:-PI/2+.1,dist:8.6,pitch:.2,lift:1.8},ms:6000,cap:cap[0]});
    await shot({from:{at:P(11,7),yaw:.25,dist:5,pitch:.02,lift:1.7},to:{dist:3.6},ms:4200,cap:cap[1]})},
  // Leaving again, with the crates that somebody else packed
  async undock(cap,K){await K.space('quiet');const c=space(),k_=kestrel();k_.position.set(3,-1,-40);L.add(k_);await shot({from:{yaw:.35,dist:11,pitch:.1,lift:.6},to:{yaw:.15,dist:14},ms:5200,cap:cap[0],ease:k=>k,start:()=>play('blast',.3),run:k=>{c.position.set(0,0,mix(-9,3,soft(k)));k_.position.z=mix(-34,-66,k)}});await K.dark(true)},
  async crates(cap,K){V.alone(true);const c=mail[0];if(!c)return V.alone(false);const p=c.position.clone().setY(0);
    await shot({from:{at:p.clone().add(at(.9,0,0)),yaw:.3,dist:6,pitch:.2,lift:.9},to:{yaw:.1,dist:3.4,lift:.7},ms:3600,cap:cap[0]});
    await shot({from:{at:p,yaw:.12,dist:2.3,pitch:.14,lift:.75},to:{dist:1.9},ms:2600,run:both((k,t)=>{const a=k<.35?0:Math.min(1,(k-.35)*6)*(k>.88?0:1);c.eye.scale.setScalar(.001+a*(1.1+.12*Math.sin(t*9)));c.lid.rotation.x=-.05*a},cue([.35,()=>play('boot',.35)],[.88,()=>play('latch',.5)]))});c.eye.scale.setScalar(.001);c.lid.rotation.x=0;V.alone(false)},
  // The engine room goes up
  async alarm(cap,K){const p=V.pos(2,7).clone();
    await shot({from:{at:[3,7],yaw:PI/2+.25,dist:6.4,pitch:.12,lift:1.1},to:{dist:5},ms:2400,run:cue([.02,()=>{V.explode(p.clone().setY(.9),1.5);play('blast',.7);V.shake(.3)}],[.5,()=>play('steam',.6)])});
    await shot({from:{at:[8,7],yaw:-.5,dist:4.6,pitch:.1,lift:1.25},to:{yaw:-.9,dist:3.8},ms:2200})},
  // What was in the mail
  async drones(cap,K){const[n,places]=K.more;if(!mail.length)return;V.alone(true);const c=mail[0],d=mail[1],p=c.position.clone().setY(0),q=d.position.clone().setY(0);c.lid.rotation.x=d.lid.rotation.x=0;const us=places.slice(0,n).map(([x,y],i)=>{const u=E.makeEnemy('drone',70+i,1);Object.assign(u,{x,y,calm:true,id:'reel'+i});return u});await V.prep(us);
    await shot({from:{at:[13.6,7.4],yaw:.12,dist:7.4,pitch:.1,lift:1},to:{at:[15,6],yaw:.1,dist:5,lift:.85},ms:3600,run:cue([.3,()=>play('knock1',.5)],[.62,()=>play('knock1',.7)])});
    await shot({from:{at:p,yaw:.15,dist:2.6,pitch:.1,lift:.85},to:{dist:2},ms:3000,run:both((k,t)=>{const a=Math.max(0,Math.min(1,(k-.15)*3));c.lid.rotation.x=-.16*a-(k>.5&&k<.62?.05:0);c.eye.scale.setScalar(.001+a*(1.5+.16*Math.sin(t*11)))},cue([.15,()=>play('boot',.6)],[.5,()=>play('joints',.5)]))});
    const F=us.map(u=>{const f=new V.Figure(u);f.tag.hidden=true;f.root.visible=false;f.home=f.root.position.clone();f.turn=f.root.rotation.y=-PI/2;return f}),from=F.map((f,i)=>(i%2?q:p).clone().add(at(((i>>1)-1)*.35,.5,.1)));
    const rise=(f,i,k)=>{f.root.visible=k>0;if(k<=0)return;const e=soft(Math.min(1,k));f.root.position.lerpVectors(from[i],f.home,e);f.root.position.y=f.home.y+Math.sin(Math.min(1,k)*PI)*.95+(1-e)*.45};
    await shot({from:{at:p.clone().add(at(.5,0,.6)),yaw:-.2,dist:4.4,pitch:.06,lift:1},to:{yaw:.2,dist:4.9},ms:3200,start:()=>{play('crash',.35);V.shake(.14)},run:both(k=>{const o=Math.min(1,k*7);c.lid.rotation.x=-1.9*o-.12*Math.sin(Math.min(1,k*3)*PI);c.eye.scale.setScalar(.001);rise(F[0],0,k*2.2);if(F[2])rise(F[2],2,(k-.38)*2.2)},cue([.06,()=>play('charge',.5)],[.45,()=>play('boot',.5)]))});
    await shot({from:{at:[16.4,7.2],yaw:-PI/2+.62,dist:6.6,pitch:.2,lift:1.25},to:{yaw:-PI/2+.38,dist:5.8},ms:3600,start:()=>{play('metal',.7);V.shake(.1)},run:both(k=>{d.lid.rotation.x=-1.65*Math.min(1,k*6);F.forEach((f,i)=>{if(i&&i!==2)rise(f,i,k*2.4-i*.22);else rise(f,i,1)})},cue([.12,()=>play('boot',.6)],[.3,()=>play('boot',.5)],[.5,()=>play('boot',.4)]))});
    F.forEach((f,i)=>rise(f,i,1));c.lid.rotation.x=-1.9;d.lid.rotation.x=-1.65;V.alone(false);
    const me=V.fig(K.party[0]).root.position.clone(),far=F[0].home.clone().sub(me).setY(0),back=Math.atan2(-far.x,-far.z),mid=me.clone().addScaledVector(far.normalize(),1.6);
    await shot({from:{at:mid,yaw:back+.42,dist:5.6,pitch:.16,lift:1.3},to:{yaw:back+.24,dist:5},ms:2600,start:()=>{for(const u of K.party){const f=V.fig(u);if(f){f.face(F[0].home);f.root.rotation.y=f.turn}}}});for(const u of us)V.drop(u)},
  // Down to the moon
  async landing(cap,K){const c=space();await shot({from:{yaw:PI-.5,dist:12,pitch:.16,lift:.5},to:{yaw:PI-.22,dist:8},ms:5200,cap:cap[0],ease:k=>k,run:k=>{c.position.set(mix(0,3.6,k),0,mix(0,24,k*k));c.rotation.y=.2*k}});await K.dark()},
  // The dock, ten minutes before you got there
  async dockin(cap,K){const[heroes,foes,list,who]=K.more,us=list.map((k,i)=>{const u=E.makeEnemy(k,i+80,1);[u.x,u.y]=foes[i];u.calm=true;u.id='reel'+i;const id=who[i];if(id&&K.look(id))u.look=K.look(id);else if(id==='hire')u.look='raider-f';return u});await V.prep(us);const neve=K.party.find(u=>u.id==='neve'),N=V.fig(neve),rest=K.party.filter(u=>u!==neve).map(u=>V.fig(u)).filter(Boolean);for(const f of rest)f.root.visible=false;
    const F=us.map((u,i)=>{const f=new V.Figure(u);f.tag.hidden=true;f.home=f.root.position.clone();f.away=V.pos(17,3+i).clone();f.root.position.copy(f.away);f.turn=f.root.rotation.y=-PI/2;f.root.visible=false;return f});
    const spot_=V.pos(5,5).clone(),hide=V.pos(4,7).clone();N.root.position.copy(spot_);N.turn=N.root.rotation.y=PI/2;N.idle();
    await shot({from:{at:[6.5,5],yaw:-PI/2-.7,dist:11,pitch:.2,lift:1.3},to:{yaw:-PI/2-.45,dist:7},ms:5200,cap:cap[0],run:cue([.12,()=>play('knocks',.9)],[.62,()=>play('knocks',.8)])});
    await shot({from:{at:spot_,yaw:-.75,dist:3.4,pitch:.06,lift:1.35},to:{yaw:-.5,dist:2.7},ms:4600,cap:cap[1],start:()=>N.go('talk'),run:cue([.1,()=>play('knock1',.6)],[.22,()=>play('knock1',.6)],[.34,()=>play('knock1',.6)])});
    await shot({from:{at:[14,7.2],yaw:-PI/2+.36,dist:7.4,pitch:.17,lift:1.2},to:{at:[11.8,7.2],yaw:-PI/2+.26,dist:6.6,pitch:.14},ms:4200,ease:k=>k,start:()=>{play('door');for(const f of F){f.root.visible=true;f.gait(1.5);f.moving=true}},run:both(k=>{for(const[i,f]of F.entries()){const e=Math.max(0,Math.min(1,k*1.22-i*.05));f.root.position.lerpVectors(f.away,f.home,e);if(e<1)f.face(f.home);else if(f.moving){f.moving=false;f.idle()}f.root.rotation.y=f.turn}},cue([.15,()=>play('stomp1',.4)],[.4,()=>play('stomp2',.4)],[.65,()=>play('stomp3',.4)]))});
    for(const f of F){f.root.position.copy(f.home);f.moving=false;f.idle();f.face(spot_);f.root.rotation.y=f.turn}N.face(F[0].home);N.root.rotation.y=N.turn;N.idle();
    // …and the other door
    const go=rest.map((f,i)=>{const[x,y]=heroes[i]||heroes[0],to=V.pos(x,y).clone();return{f,to,from:to.clone().add(at(-5-i*.6,0,0))}});
    await shot({from:{at:[3.2,7.2],yaw:PI/2+.1,dist:5,pitch:.08,lift:1.25},to:{yaw:PI/2-.02,dist:4.2},ms:3000,cap:cap[2],ease:k=>k,start:()=>{play('vault',.8);for(const{f,from}of go){f.root.visible=true;f.root.position.copy(from);f.turn=f.root.rotation.y=PI/2;f.gait(1.5);f.moving=true}},run:k=>{const e=Math.min(1,k*1.2);for(const{f,from,to}of go){f.root.position.lerpVectors(from,to,e);if(e>=1&&f.moving){f.moving=false;f.idle()}}N.face(go[0].f.root.position)}});
    for(const{f,to}of go){f.root.position.copy(to);f.moving=false;f.idle();f.face(F[0].home);f.root.rotation.y=f.turn}F[0].face(go[0].to);F[0].root.rotation.y=F[0].turn;N.face(F[0].home);N.root.rotation.y=N.turn;
    await shot({from:{at:[6.5,7.4],yaw:-PI/2+.5,dist:7.2,pitch:.17,lift:1.2},to:{yaw:-PI/2+.3,dist:6.4},ms:3000});
    for(const{f,to}of go){f.root.visible=true;f.root.position.copy(to);f.moving=false;f.idle()}for(const u of us)V.drop(u)},
  async homeward(cap,K){await FILMS.approach(cap,K)},
  // A new day in Cutter’s Row
  async morning(cap,K){const p=V.fig(K.party[0]).root.position.clone();await shot({from:{at:p,yaw:-.6,dist:10,pitch:.5,lift:2.4},to:{yaw:-.2,dist:6.5,pitch:.16,lift:1.3},ms:5200,cap:cap[0]})},
  // People with guns, coming in by one door. more: the same list the fight is about to use
  async march(cap,K,door,view){const us=K.more.map(([k,x0,y0],i)=>{const u=E.makeEnemy(k,i+80,1),[x,y]=K.at(V.place.id,x0,y0);Object.assign(u,{x,y,calm:true,id:'reel'+i});return u});await V.prep(us);const F=us.map((u,i)=>{const f=new V.Figure(u);f.tag.hidden=true;f.home=f.root.position.clone();f.away=V.pos(...K.at(V.place.id,...door)).clone().add(at(-.9*(i>>1),0,(i%2-.5)*.9));{const d=f.home.clone().sub(f.away),n=d.length();if(n>9)f.away=f.home.clone().addScaledVector(d,-9/n)}f.root.position.copy(f.away);f.face(f.home);f.root.rotation.y=f.turn;f.gait(1.9);f.moving=true;return f});
    const walk=k=>{for(const[i,f]of F.entries()){const e=Math.max(0,Math.min(1,k*1.25-i*.03));f.root.position.lerpVectors(f.away,f.home,e);f.root.position.y=V.ground(f.root.position.x,f.root.position.z);if(e>=1&&f.moving){f.moving=false;f.idle()}}},boots=cue(...[.08,.24,.4,.56,.72].map((t,i)=>[t,()=>play('stomp'+(1+i%3),.5)]));
    await shot({...view,ms:4400,cap,ease:k=>k,run:both(walk,boots)});walk(1);const me=V.fig(K.party[0]).root.position.clone(),to=F[0].home.clone().sub(me).setY(0),back=Math.atan2(-to.x,-to.z);for(const u of K.party){const f=V.fig(u);if(f){f.face(F[0].home);f.root.rotation.y=f.turn}}
    await shot({from:{at:me.clone().addScaledVector(to.normalize(),1.4),yaw:back+.45,dist:5.4,pitch:.14,lift:1.3},to:{yaw:back+.25,dist:4.9},ms:2200});for(const u of us)V.drop(u)},
  async raid(cap,K){const A=(x,y)=>V.pos(...K.at('under',x,y)).clone();if(!sk)await shot({from:{at:A(5,7),yaw:PI/2-.4,dist:9,pitch:.3,lift:1.6},to:{dist:7.6},ms:2600,cap:cap[0],run:cue([.15,()=>play('bells',.25)])});await FILMS.march('',K,[0,7],{from:{at:A(3,7),yaw:PI/2-.35,dist:7.5,pitch:.06,lift:1.1},to:{at:A(5,7),yaw:PI/2-.15,dist:6.6}})},
  async boarders(cap,K){V.explode(V.pos(1,7).clone().setY(1.2),1.4);play('blast',.7);V.shake(.3);await FILMS.march('',K,[1,7],{from:{at:[3.4,7.4],yaw:PI/2-.3,dist:7.4,pitch:.08,lift:1.1},to:{at:[4.4,7.4],yaw:PI/2-.1,dist:6.6}})},
  // Somebody’s in your cabin with a torch
  async prowl(cap,K){const view=$('view').style;view.transition='';view.filter='brightness(.34) saturate(.5) hue-rotate(12deg)';try{V.alone(true);const u={id:'reelmask',look:K.look('mask'),name:'',side:'npc',x:10,y:8,calm:true,hp:1,hpMax:1,sp:0,spMax:0};await V.prep([u]);const f=new V.Figure(u);f.tag.hidden=true;const a=V.pos(9,8).clone(),b=V.pos(13.5,7.4).clone(),l=new T.SpotLight(0xfff0d0,160,16,.34,.5,1.2);L.add(l);L.add(l.target);f.root.position.copy(a);f.face(b);f.gait(.7);
    const beam=t=>{const p=f.root.position,y=f.turn+Math.sin(t*1.3)*.5;l.position.set(p.x+Math.sin(f.turn)*.4,1.35,p.z+Math.cos(f.turn)*.4);l.target.position.set(p.x+Math.sin(y)*5,.5+Math.sin(t*.8)*.5,p.z+Math.cos(y)*5)};
    await shot({from:{at:[11,7.5],yaw:-.55,dist:6.4,pitch:.14,lift:1.2},to:{yaw:-.3,dist:5.6},ms:4600,ease:k=>k,run:both((k,t)=>{f.root.position.lerpVectors(a,b,k*.8);beam(t)},cue([.3,()=>play('latch',.3)],[.7,()=>play('joints',.25)]))});f.idle();
    await shot({from:{at:f.root.position.clone(),yaw:f.turn+.5,dist:2.6,pitch:.03,lift:1.55},to:{yaw:f.turn+.25,dist:2.1},ms:2600,run:(k,t)=>beam(t*.5)});L.drop(l);L.drop(l.target);V.drop(u)}finally{view.filter=''}},
  // Commander Sable
  async sable(cap,K){const u=E.makeEnemy('enforcer',90,1);Object.assign(u,{x:13,y:6,calm:true,id:'reelsable',look:K.look('sable')});await V.prep([u]);const f=new V.Figure(u),b=f.root.position.clone(),a=V.pos(17,6).clone();f.tag.hidden=true;f.root.visible=false;
    await shot({from:{at:[9,7],yaw:-PI/2+.2,dist:9,pitch:.15,lift:2.1},to:{dist:8},ms:3000,cap:cap[0]});f.root.visible=true;f.root.position.copy(a);f.face(b);f.root.rotation.y=f.turn;f.gait(1.15);
    await shot({from:{at:[9,7],yaw:-PI/2+.2,dist:8,pitch:.15,lift:2.1},to:{at:[12.4,6.2],yaw:-PI/2+.1,dist:5.4,pitch:.1,lift:1.5},ms:4200,cap:cap[1],ease:k=>k,run:both(k=>f.root.position.lerpVectors(a,b,k),cue(...[.1,.3,.5,.7,.9].map(t=>[t,()=>play('stomp1',.28)])))});f.idle();f.root.position.copy(b);
    await shot({from:{at:b,yaw:f.turn+.35,dist:3,pitch:-.02,lift:1.55},to:{yaw:f.turn+.15,dist:2.3},ms:2600});V.drop(u)},
  // Away from the dock, with the moon behind
  async liftoff(cap,K){await K.space('quiet');const c=space(),pl=L.gas(26);pl.position.set(-40,2,-74);L.add(pl);const day=new T.DirectionalLight(0xffe2c4,1.7);day.position.set(26,14,40);L.add(day);L.moon();const g=c.parent.children;for(const o of g)if(o.position.z===34||Math.abs(o.position.z-34)<6&&o!==c&&o!==pl)o.position.z-=68;
    await shot({from:{yaw:.55,dist:10,pitch:.05,lift:.4},to:{yaw:.25,dist:13,pitch:.1},ms:5000,cap:cap[0],ease:k=>k,start:()=>{clang(.12);play('blast',.25)},run:k=>{c.position.set(mix(4,0,k),mix(-2,0,k),mix(-16,2,soft(k)));c.rotation.y=-.12*(1-k)}});await K.dark()},
  // She’s followed you up, and she isn’t coming alongside. Hers comes up from underneath, and takes hold
  async grapple(cap,K){await V.need(['anchor-ship']);await K.space('quiet');const c=space(),g=L.anchor({top:false}),old=[],home=at(0,-3.3*L.BIG,4.5*L.BIG),red=new T.PointLight(0xff3a24,0,40,1.3);red.position.set(0,-6,0);L.add(red);L.add(g);g.position.set(0,-40,0);c.traverse(o=>{if(/^Engine/.test(o.name)&&!o.parent?.name.startsWith('Engine'))old.push(o)});
    await shot({from:{yaw:.75,dist:12,pitch:-.12,lift:.4},to:{yaw:.9,dist:11},ms:3600,cap:cap[0],ease:k=>k,run:k=>{red.intensity=60*k;c.rotation.z=Math.sin(k*30)*.01*k}});
    await shot({from:{at:at(0,-2,2),yaw:.95,dist:30,pitch:.3,lift:0},to:{yaw:1.2,dist:26,pitch:.38},ms:5600,ease:k=>k,start:()=>play('hum',.5),run:both(k=>{const e=soft(Math.min(1,k*1.12));g.position.set(home.x,mix(-26,home.y,e),mix(-16,home.z,e));g.rotation.x=.16*(1-e)},cue([.88,()=>{clang(.35);play('crash',.7)}]))});g.position.copy(home);g.rotation.x=0;
    const gone=old.map((o,i)=>({o,p:o.position.clone(),d:at(i%2?1:-1,.2,-1)}));for(const e of c.jets||[])e.visible=false;
    await shot({from:{at:at(0,0,-1),yaw:PI-.7,dist:17,pitch:.28,lift:.6},to:{yaw:PI-.95,dist:20},ms:3800,ease:k=>k,start:()=>{for(const x of[-2.35,2.35])V.explode(at(x,0,-1.6),1.3);play('blast',.8);V.shake(.4)},run:both(k=>{for(const{o,p}of gone){const s=Math.sign(p.x||.01);o.position.set(p.x+s*k*9,p.y+k*2.4,p.z-k*12);o.rotation.set(k*3,k*2*s,k*4)}},cue([.3,()=>play('metal',.6)]))});await K.dark()},
  // Down the ladder, and there’s nobody there
  async below(cap,K){V.alone(true);
    await shot({from:{at:[14,45],yaw:-2.2,dist:3.2,pitch:-.1,lift:2},to:{at:[17,45],yaw:-1.9,dist:6,pitch:.1,lift:1.3},ms:5200,cap:cap[0],start:()=>play('stomp1',.35),run:cue([.2,()=>play('stomp2',.3)],[.4,()=>play('stomp3',.25)])});
    await shot({from:{at:[25,43.5],yaw:-PI/2,dist:5,pitch:.08,lift:1.3},to:{at:[36,43.5],dist:4.4},ms:5600,cap:cap[1],ease:k=>k});
    await shot({from:{at:[29,47.4],yaw:-PI/2-.5,dist:4.5,pitch:.22,lift:1.1},to:{at:[31,48.2],yaw:-PI/2-.62,dist:5.2,pitch:.26},ms:4200});V.alone(false)},
  // The two of them, from outside
  async both(cap,K){await K.space('quiet');const c=space(),day=new T.DirectionalLight(0xffe6c8,1.6);day.position.set(20,18,40);L.add(day);
    await shot({from:{yaw:.5,dist:17,pitch:.34,lift:1},to:{yaw:.15,dist:15,pitch:.44},ms:6200,cap:cap[0],ease:k=>k});
    await shot({from:{at:at(0,1.4,-3),yaw:-.5,dist:5.5,pitch:.14,lift:1.4},to:{yaw:-.1,dist:7,pitch:.2},ms:4800,cap:cap[1]});await K.dark()},
  // White paint
  async named(cap,K){const c=space(),l=[],day=new T.DirectionalLight(0xffe6c8,1.3);day.position.set(-16,20,36);L.add(day);c.traverse(o=>{if(o.isMesh&&/^paint-/.test(o.material.name))l.push(o)});l.sort((a,b)=>'SPAREBTH'.indexOf(a.material.name[6])-'SPAREBTH'.indexOf(b.material.name[6]));for(const o of l)o.visible=false;const show=k=>l.forEach((o,i)=>{const on=k*l.length>i+.4;if(on&&!o.visible)play('click',.25);o.visible=on});
    await shot({from:{at:at(-5,0,-2),yaw:-.35,dist:5.5,pitch:.62,lift:0},to:{at:at(5,0,-2),yaw:.3,dist:5.5},ms:7000,cap:cap[0],ease:k=>k,run:k=>show(k*1.1)});show(2);
    await shot({from:{yaw:.5,dist:11,pitch:.3,lift:1},to:{yaw:.1,dist:17,pitch:.46},ms:6500,title:cap[1],start:()=>play('bells',.3),ease:k=>k,run:k=>{c.position.z=mix(0,6,k*k)}});await K.dark()},
  // No ship leaves Inari
  async clamps(cap,K){await shot({from:{at:[9,7],yaw:-PI/2+.75,dist:8.6,pitch:.03,lift:2.2},to:{yaw:-PI/2+.5,dist:7.8},ms:5200,cap:cap[0],run:cue(...[.12,.32,.52,.72].map((t,i)=>[t,()=>{play(i%2?'boom':'vault',.55+i*.1);V.shake(.14+i*.05)}]))})},
};
// Somewhere with rock overhead, it starts at your ear and draws back instead
const LOW=/^(mine|deep|gallery|larder|meadow)$/;
// The first time you see anywhere: from high up, round, and down to your own shoulder
// ---------- the films of Acts 2 and 3 ----------
// What these ought to show (a liner like a chandelier, a wheel ten miles across, Earth) is for Unreal to make: unreal/FILMS.md has every shot.
// Here they're the words, over a slow look at wherever you're standing, so that nothing that's said is lost. Words all in capitals are a title.
const title_=t=>t.length>3&&t===t.toUpperCase();
const here=async(cap,K)=>{const f=V.fig(K.party[0]);if(!f)return;const p=f.root.position.clone();for(const[i,t]of cap.entries())await shot({from:{at:p,yaw:-.6+i*.45,dist:10-i*.8,pitch:.42-i*.07,lift:2.2},to:{yaw:-.3+i*.45,dist:7.6-i*.5,pitch:.2,lift:1.4},ms:4400,...(title_(t)?{title:t,start:()=>play('bells',.25)}:{cap:t})})};
// Already out in space, looking at her
const outside=async cap=>{for(const[i,t]of cap.entries())await shot({from:{yaw:.55-i*.28,dist:13+i*2,pitch:.1+i*.09,lift:.8},to:{yaw:.32-i*.28,dist:15+i*2,pitch:.16+i*.09},ms:4400,cap:t,ease:k=>k})};
for(const k of['secunda','parade','lanes','assembly','earth','chicago','dunes'])FILMS[k]=here;
FILMS.inari=outside;

// ---------- Act 2, shot properly ----------
// How these are directed: one idea to a film, and every shot adds something the last one didn't have. Our ship is there for size, and never in the way.
// eye and to are where the camera stands and what it looks at. near: 1 is built in
const eye=(e,t)=>{const a=V3_(e),b=V3_(t),d=a.sub(b),n=d.length();return{at:b,near:1,exact:1,yaw:Math.atan2(d.x,d.z),pitch:Math.asin(d.y/n),dist:n,lift:0}},V3_=q=>q.isVector3?q.clone():new T.Vector3(...q);
// A world from orbit, from the painted surfaces (assets/worlds): lit from one side, lamps on the night side, and a thin edge of air
const AIR={ombra:0xffb67a,tern:0xcfe6ff,rest:0x7fc0ff},pic=f=>new T.TextureLoader().loadAsync('assets/worlds/'+f+'.webp').then(t=>{t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t}).catch(()=>null);
async function world(n,r,{clouds=0,night=.02,lamps=1.6,air=1}={}){const[day,lit,cl]=await Promise.all([pic(n),pic(n+'-lights'),clouds?pic('rest-clouds'):null]);if(day)day.colorSpace=T.SRGBColorSpace;
  const u={day:{value:day},lit:{value:lit},cl:{value:cl},clouds:{value:cl?clouds:0},turn:{value:0},sun:{value:at(1,0,0)},rim:{value:new T.Color(AIR[n])},night:{value:night},lamps:{value:lamps},air:{value:air},dusk:{value:n==='ombra'?.05:.006}},
    vs='varying vec2 vUv;varying vec3 vN,vP;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',end='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    g=new T.Group(),ball=L.own(new T.Mesh(new T.SphereGeometry(r,128,96),new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:`uniform sampler2D day,lit,cl;uniform float clouds,turn,night,lamps,air,dusk;uniform vec3 sun,rim;varying vec2 vUv;varying vec3 vN,vP;void main(){vec3 N=normalize(vN),E=normalize(cameraPosition-vP);float s=dot(N,sun),d=smoothstep(-.1,.42,s),c=clouds>0.?texture2D(cl,vUv*vec2(1.,1.)+vec2(turn,0.)).r*clouds:0.,sh=clouds>0.?texture2D(cl,vUv+vec2(turn+.0035,.0025)).r*clouds:0.;
      vec3 col=texture2D(day,vUv).rgb*(1.-sh*.35);col=mix(col,vec3(.96,.97,1.),c);float l=texture2D(lit,vUv).r;vec3 o=col*(d*1.06+night)+vec3(1.,.62,.26)*smoothstep(.35,.9,l)*lamps*(1.-smoothstep(-.16,.03,s))*(1.-c);o+=vec3(1.,.42,.16)*dusk*smoothstep(-.12,.04,s)*(1.-smoothstep(.04,.24,s));float f=pow(1.-max(dot(N,E),0.),3.2);o+=rim*f*(.05+1.1*d)*air;gl_FragColor=vec4(o,1.);${end}`}))),
    halo=L.own(new T.Mesh(new T.SphereGeometry(r*1.022,128,96),new T.ShaderMaterial({uniforms:u,vertexShader:vs,side:T.BackSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fragmentShader:`uniform vec3 sun,rim;uniform float air;varying vec2 vUv;varying vec3 vN,vP;void main(){vec3 N=normalize(vN),E=normalize(cameraPosition-vP);float k=clamp(-dot(N,E)*4.6,0.,1.),s=smoothstep(-.35,.35,dot(N,sun));gl_FragColor=vec4(rim*pow(k,2.4)*s*.9*air,1.);${end}`})));
  g.add(ball,halo);L.add(g);L.used=true;g.ball=ball;g.u=u;g.sunAt=(x,y,z)=>{u.sun.value.set(x,y,z).normalize();return u.sun.value};
  // A spot on the map (0 to 1 across, 0 to 1 down), out in the world
  g.spot=(a,b,up=1)=>{const p=a*2*PI,t=b*PI;g.updateMatrixWorld(true);return ball.localToWorld(at(-Math.cos(p)*Math.sin(t)*r*up,Math.cos(t)*r*up,Math.sin(p)*Math.sin(t)*r*up))};
  // Turn it so that a spot on the map faces a direction
  g.face=(a,b,dir)=>{const p=a*2*PI,t=b*PI,v=at(-Math.cos(p)*Math.sin(t),Math.cos(t),Math.sin(p)*Math.sin(t)),d=dir.clone().normalize();ball.quaternion.setFromUnitVectors(v,d);return g};return g}
// The light on the ship and on everything else, from the same side as the light on the world; and a small hard star where the sun is
const day=(v,i=2.6,c=0xfff0dc)=>{const d=new T.DirectionalLight(c,i);d.position.copy(v).multiplyScalar(60);L.add(d);return d},
  star=(v,size=1,d=210)=>{const a=glow(0xfff2d8,46*size),b=glow(0xffffff,13*size);a.position.copy(v).normalize().multiplyScalar(d);b.position.copy(a.position);L.add(a);L.add(b);return[a,b]},
  // Nothing's moving: put out the streaks that say you are
  still=()=>{const q=L.craft.parent;for(const o of[...q.children,...(q.parent?.children||[])])if(o.isLineSegments)o.visible=false},
  // Our ship in something's hand, so that it can be put anywhere, any size. She goes on bobbing by herself
  ours=(k=1)=>{const c=space(),h=new T.Group();c.parent.add(h);h.add(c);h.scale.setScalar(k);L.used=true;return h},
  // An upright phone is a third as wide as the picture was drawn for. Slide her back in from the side, by as much as she's out, so that all of her shows.
  // k: how firmly, from 0 (let her come and go as she likes) to 1
  tall=()=>innerHeight>innerWidth,box_=new T.Box3(),c_=new T.Vector3(),r_=new T.Vector3(),
  inside=(h,k=1)=>{if(!tall()||k<=0)return;const C=V.camera;h.updateMatrixWorld(true);if(!h.userData.box){const inv=h.matrixWorld.clone().invert(),b=new T.Box3();h.traverse(o=>{if(!o.isMesh||!o.visible)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();b.union(box_.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)))});h.userData.box=b}
    const b=h.userData.box;let lo=9,hi=-9;for(let i=0;i<8;i++){c_.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(h.matrixWorld);if(c_.clone().applyMatrix4(C.matrixWorldInverse).z>-.5)return;c_.project(C);lo=Math.min(lo,c_.x);hi=Math.max(hi,c_.x)}
    const m=.93,go=hi-lo>2*m?-(lo+hi)/2:hi>m?m-hi:lo<-m?-m-lo:0;if(!go)return;const d=-h.getWorldPosition(c_).applyMatrix4(C.matrixWorldInverse).z;r_.setFromMatrixColumn(C.matrixWorld,0);h.position.addScaledVector(r_,go*k*d*Math.tan(C.fov*PI/360)*C.aspect)},
  // Other people's ships, a long way off: points of light that go where f says
  fleet=(n,f,size=.9)=>{const l=[];for(let i=0;i<n;i++){const o=glow(i%4?0xffdca8:0xbfe2ff,size*(.7+((i*7)%5)*.16));L.add(o);l.push(o)}const go=t=>l.forEach((o,i)=>f(o,i,t));go(0);L.every(go);return l},
  line=(a,b,k)=>at(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k));
const even=k=>k,late=k=>1-(1-k)**2.2;

Object.assign(FILMS,{
  // The gate's dead. First the ring with one cold star in the middle of it, which is where the road went, and a queue of lights that goes up to it and stops.
  // Then close on the one lamp still working, and back, until you can see how small you are in front of it
  async acttwo(cap,K){await K.space('quiet');still();const h=ours(.16),steel=new T.MeshStandardMaterial({color:0x3b434c,metalness:.75,roughness:.42,envMapIntensity:.6}),dark=new T.MeshStandardMaterial({color:0x1d2228,metalness:.5,roughness:.6}),G=new T.Group(),m=(g,mat,f)=>{const o=L.own(new T.Mesh(g,mat));f?.(o);G.add(o);return o};
    m(new T.TorusGeometry(20,1,20,160),steel);m(new T.TorusGeometry(18.6,.22,10,160),dark);m(new T.TorusGeometry(21.5,.16,8,160),steel);
    for(let i=0;i<48;i++){const a=i*PI/24,big=i%4===0;m(new T.BoxGeometry(big?3.4:1.5,big?2.6:1.1,big?3.2:2.3),i%3?dark:steel,o=>{o.position.set(Math.cos(a)*(big?20.6:20),Math.sin(a)*(big?20.6:20),0);o.rotation.z=a})}
    for(let i=0;i<12;i++){const a=i*PI/6+.13;m(new T.CylinderGeometry(.09,.09,2.6,8),steel,o=>{o.position.set(Math.cos(a)*22.6,Math.sin(a)*22.6,.4);o.rotation.z=a+PI/2})}
    G.position.set(0,0,70);L.add(G);day(at(.5,.55,1),3.2,0xdfe9ff);day(at(-1,.2,-.5),.5,0x8fa6c8);
    const sol=glow(0xdfeaff,9),sol2=glow(0xffffff,3);sol.position.set(0,0,230);sol2.position.copy(sol.position);L.add(sol);L.add(sol2);
    const lamp=glow(0xff3b28,2.6),L0=at(Math.cos(2.49)*21.4,Math.sin(2.49)*21.4,68);lamp.position.copy(L0);L.add(lamp);L.every(t=>{const on=t%1.9<.8;lamp.material.opacity=on?1:.06;lamp.scale.setScalar(on?4.2:2)});
    // The queue. It goes right up to the ring. One after another, from the front, they turn and go
    let T0=null;fleet(26,(o,i,t)=>{if(t)T0??=t;const e=T0?t-T0:0,go=Math.max(0,e-6.2-i*.3),x=(i%2?1:-1)*(1.8+i*.3);o.position.set(x+(i%2?1:-1)*go*go*.5,-1.6+Math.sin(i*1.7)*.9-go*.35,63-i*1.55-go*1.5)},2.6);
    h.position.set(0,-4.6,13);
    await shot({from:eye([0,1.5,-22],[0,1.2,70]),to:eye([0,1,-12],[0,1,70]),ms:5600,title:cap[0],ease:even,start:()=>{music('calm');play('bells',.3)}});
    await shot({from:eye([-21.5,15,58.5],[-15.5,12,70]),to:eye([-23,-2,2],[2,0,68]),ms:9000,cap:cap[1],ease:k=>soft(k)**1.15,start:()=>{h.position.set(-12.6,-3.6,24);h.rotation.y=.25},run:k=>{h.position.z=mix(20,27,late(k))}});
    // And then you turn round. Four roads, out through the dark: you've been down one of them
    const ends=[[36,7,-82],[13,19,-90],[-13,13,-88],[-37,5,-80]],from=[0,-2.2,33],roads=ends.map((e,n)=>{const N=70,a=new Float32Array((N+1)*3);for(let i=0;i<=N;i++){const k=i/N,p=line(from,e,k);p.y+=Math.sin(k*PI)*(n%2?1.5:-1.5);a.set([p.x,p.y,p.z],i*3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const l=L.own(new T.Line(g,new T.LineBasicMaterial({color:n?0x7fa6d8:0xffb85c,transparent:true,opacity:n?.5:.9,depthWrite:false})));l.visible=false;L.add(l);const o=glow(n?0x9cc4ff:0xffb050,n?5:9);o.position.set(...e);o.material.opacity=0;L.add(o);return{l,o,n,N}});
    await shot({from:eye([0,3,58],[0,1,-20]),to:eye([0,2.4,50],[0,1,-60]),ms:9000,cap:cap[2],ease:soft,start:()=>{h.position.set(0,-2.6,35);h.rotation.y=PI;h.scale.setScalar(.14)},run:(k,t)=>{for(const{l,o,n,N}of roads){const q=Math.max(0,Math.min(1,(k-(n?.16+n*.13:.02))/(n?.3:.2)));l.visible=q>0;l.geometry.setDrawRange(0,Math.ceil(q*N)+1);o.material.opacity=q<1?0:n?.45+.3*Math.sin(t*2+n*2):1}}});
    await K.dark()},
  // The liner. A bright thing, a long way off, that's too big; then from underneath, with us going by for size; then her windows, close enough to count
  async perpetua(cap,K){await K.space('quiet');const h=ours(.5),l=L.liner(),far=L.gas(40);l.position.set(6,7,78);l.rotation.set(.08,.42,.05);L.add(l);far.position.set(-92,-30,165);L.add(far);const key=new T.PointLight(0xffd8a0,1100,80,1.6);key.position.set(4,-5,62);L.add(key);day(at(-1,.5,-.4),1.1,0xffe6c8);
    await shot({from:eye([-7,2.5,-22],[3,4.5,60]),to:eye([-3,2,-12],[4,5.5,70]),ms:6000,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(-8,-1,k),mix(-3.5,-1.5,k),mix(-8,12,k));inside(h,Math.min(1,(k-.08)*5))}});
    await shot({from:eye([-9,-15,46],[4,6,78]),to:eye([8,-11,45],[7,6.5,78]),ms:8000,cap:cap[1],ease:even,start:()=>{still();h.scale.setScalar(.11);h.rotation.y=-1.1},run:k=>{h.position.set(mix(13,0,k),mix(-9.2,-7.4,k),mix(58,62,k));inside(h)}});
    await shot({from:eye([-5.5,8.6,58.5],[3.4,8.6,74]),to:eye([1.2,8.9,64.5],[3.9,8.7,74]),ms:6500,cap:cap[2],ease:even,start:()=>{h.visible=false}})},
  // Ombra keeps one face to its sun. So: come round out of the dark and into the light; then along the edge, where the farms are, with Meliora's works strung over them; then out over the dry side, and there isn't a cloud
  async ombra(cap,K){await K.space('quiet');const h=ours(.16),S=at(1,.12,-.1).normalize(),w=await world('ombra',40,{night:.06});w.position.set(0,0,90);w.face(.5,.5,S);w.sunAt(S.x,S.y,S.z);day(S,3);const s=star(S.clone().applyAxisAngle(at(0,1,0),0).add(at(0,0,.55)),.9);
    still();fleet(15,(o,i,t)=>{const a=-1.5+i*.085+t*.003,R_=42.6;o.position.set(Math.sin(a*.35+.12)*4+2,Math.sin(a+.9)*R_*.62,90-Math.sqrt(Math.max(0,R_*R_-(Math.sin(a+.9)*R_*.62)**2)));o.scale.setScalar(i===8?2.6:.9)},1);
    await shot({from:eye([-72,10,-4],[2,0,90]),to:eye([-22,6,-24],[3,0,90]),ms:7500,cap:cap[0],ease:soft,start:()=>{music('calm')},run:k=>{h.position.set(mix(-51,-11,k),mix(6,3.4,k),mix(14,12,k));h.rotation.y=.9}});
    await shot({from:eye([-9,-24,38],[3,6,52]),to:eye([-5,-8,36],[4,16,54]),ms:8000,cap:cap[1],ease:even,start:()=>{h.visible=false;for(const o of s)o.visible=false}});
    await shot({from:eye([38,25,63],[2,34,84]),to:eye([31,29,62],[-6,33,84]),ms:6800,cap:cap[2],ease:even,start:()=>{h.visible=true;h.scale.setScalar(.05);h.rotation.set(.06,-1.2,0)},run:k=>{h.position.set(mix(27,17,k),mix(30.5,34.6,k),mix(68.5,72,k))}});await K.dark()},
  // Tern is white all over, and it's got one light. So: all that white, and us on it like a fly; then the ice from just above, going on; then over into the night, and the light, and it turns out to be a town
  async tern(cap,K){await K.space('quiet');const h=ours(.1),S=at(.75,.35,-.55).normalize(),w=await world('tern',40,{lamps:0});w.position.set(0,-6,90);w.face(.56,.324,at(-.72,.42,.35));w.sunAt(S.x,S.y,S.z);const sun=day(S,3,0xf4f8ff);still();
    await shot({from:eye([6,2,18],[0,-4,90]),to:eye([3,1,24],[-1,-4,90]),ms:6000,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(13,2,k),mix(3,.5,k),mix(34,40,k));h.rotation.y=-.9}});
    await shot({from:eye([10,35,64],[-30,33,92]),to:eye([-2,35.6,68],[-42,31,98]),ms:7000,cap:cap[1],ease:even,start:()=>{h.visible=false}});
    const town=w.spot(.5634,.3243,1.002),out=town.clone().sub(w.position).normalize(),side=at(0,1,0).cross(out).normalize(),up=out.clone().cross(side);let z=5;const R=()=>(z=z*16807%2147483647)/2147483647;
    const lit=Array.from({length:44},()=>{const o=glow(R()<.85?0xffb45c:0xffd9a0,.075+R()*.07),a=R()*2*PI,q=Math.sqrt(R())*.95;o.position.copy(town).addScaledVector(side,Math.cos(a)*q*1.5).addScaledVector(up,Math.sin(a)*q*.6).addScaledVector(out,.02);L.add(o);return o});
    const all=glow(0xffb45c,2.2);all.position.copy(town).addScaledVector(out,.3);L.add(all);
    const E1=town.clone().addScaledVector(out,26).addScaledVector(up,-9).addScaledVector(side,6),E2=town.clone().addScaledVector(out,2.6).addScaledVector(up,-1.9);
    await shot({from:eye(E1,town),to:eye(E2,town.clone().addScaledVector(up,.25)),ms:8500,cap:cap[2],ease:k=>1-(1-k)**3,start:()=>{sun.intensity=.4},run:k=>{all.material.opacity=.9*(1-k)**1.5;all.scale.setScalar(mix(2.6,1.2,k))}});await K.dark()},
  // Brendan's Rest is sea, and everybody's come. So: one blue world, and us; then the sea going by, with nothing on it at all; then the one island, and every light in the sky going to it
  async rest(cap,K){await K.space('quiet');const h=ours(.13),S=at(.8,.4,-.5).normalize(),w=await world('rest',40,{clouds:.85,lamps:3});w.position.set(0,-5,90);w.face(.4211,.5165,at(-.3,.28,-.9));w.sunAt(S.x,S.y,S.z);const sun=day(S,3);still();L.every(t=>{w.u.turn.value=(t-(w.t0??=t))*.0009});
    await shot({from:eye([-9,3,10],[0,-3,90]),to:eye([-5,2,17],[1,-3,90]),ms:6000,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(-12,-2.5,k),mix(-.5,-1,k),mix(24,34,k));h.rotation.y=.7}});
    await shot({from:eye([6,-34,28],[1,-13,90]),to:eye([-8,-30,22],[0,-11,90]),ms:6500,cap:cap[1],ease:even,start:()=>{h.visible=false}});
    const isle=w.spot(.4211,.5165,1.004),out=isle.clone().sub(w.position).normalize(),side=at(0,1,0).cross(out).normalize(),up=out.clone().cross(side),low=out.clone().multiplyScalar(.2).addScaledVector(side,-.95).addScaledVector(up,.2).normalize();w.sunAt(low.x,low.y,low.z);w.u.lamps.value=0;sun.position.copy(low).multiplyScalar(60);
    fleet(46,(o,i,t)=>{const k=((i*.618+t*.045)%1),a=i*2.4,far_=(1-k)**1.25;o.position.copy(isle).addScaledVector(side,(Math.cos(a)*11+(i%3-1)*3)*far_).addScaledVector(up,(Math.sin(a)*7+2)*far_).addScaledVector(out,.25+17*far_*(.55+(i%5)*.12));o.scale.setScalar((.5+(i%4)*.12)*(.45+.55*far_));o.material.opacity=Math.min(1,k*6,(1-k)*9+.25)},.5);
    const home=glow(0xffc070,.9);home.position.copy(isle).addScaledVector(out,.15);L.add(home);
    await shot({from:eye(isle.clone().addScaledVector(out,31).addScaledVector(up,8).addScaledVector(side,-9),isle),to:eye(isle.clone().addScaledVector(out,15).addScaledVector(up,-3).addScaledVector(side,-3),isle),ms:8500,cap:cap[2],ease:late});await K.dark()},
  // Leaving. Each of these answers the film that you came in by
  // The liner goes away behind us, and she's the only thing out there with a light on. She gets to be a star, and then you can't tell which
  async 'left-pp'(cap,K){await K.space('quiet');const h=ours(.42),l=L.liner();l.rotation.set(.08,-2.6,.05);L.add(l);const key=new T.PointLight(0xffd8a0,1100,90,1.6);L.add(key);day(at(.6,.5,1),1.4,0xffe6c8);const g=glow(0xffdba0,0);L.add(g);
    await shot({from:eye([8,3.2,25],[0,1,-20]),to:eye([-3,2.6,19],[-3,2,-40]),ms:9500,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{const q=k**1.25;l.position.set(mix(-9,-8,k),mix(6,9,k),mix(-36,-205,q));key.position.set(l.position.x-4,l.position.y-10,l.position.z+18);g.position.set(l.position.x,l.position.y,l.position.z+12);g.scale.setScalar(.01+26*q*q);g.material.opacity=.55*q;h.position.set(mix(4,1,k),mix(-3,-2.2,k),0);h.rotation.y=-.08;inside(h)}});await K.dark()},
  // You came in over the dry side. You go out over the wood. If it's been let rain, there's cloud on it, for the first time in twenty-six years
  async 'left-om'(cap,K){await K.space('quiet');const h=ours(.16),S=at(1,.15,.35).normalize(),w=await world('ombra',40,{night:.05,clouds:K.has('om-choice')?.8:0});w.position.set(0,0,-90);w.face(.5,.5,S);w.sunAt(S.x,S.y,S.z);const sun=day(S,3);L.every(t=>{w.u.turn.value=.3+(t-(w.t0??=t))*.0012});
    await shot({from:eye([24,5,-26],[2,0,-90]),to:eye([16,6,-12],[3,1,-90]),ms:6000,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(13,11,k),mix(1,3,k),mix(-46,-27,k));h.rotation.y=.15}});
    await shot({from:eye([26,2,-18],[4,1,-90]),to:eye([-52,7,-10],[-4,0,-90]),ms:9500,cap:cap[1],ease:soft,start:()=>{h.visible=false;sun.intensity=1},run:k=>{w.u.night.value=mix(.06,1.25,soft(k))}});await K.dark()},
  // You came in to one light, and it was a town. Going out, it's the other way round: a town, and then one light, and then the sun comes up behind it
  async 'left-tn'(cap,K){await K.space('quiet');const h=ours(.1),S=at(.2,.1,-1).normalize(),w=await world('tern',40,{lamps:0,night:.03});w.position.set(0,-4,-90);w.face(.5634,.3243,at(-.1,.35,1));w.sunAt(-.5,.5,.9);const sun=day(at(-.5,.5,.9).normalize(),1.5,0xf4f8ff);still();
    await shot({from:eye([12,2,-22],[0,-2,-90]),to:eye([8,3,-12],[1,-2,-90]),ms:5600,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(4,5.5,k),mix(-3,0,k),mix(-46,-26,k));h.rotation.y=.12}});
    const town=w.spot(.5634,.3243,1.002),out=town.clone().sub(w.position).normalize(),side=at(0,1,0).cross(out).normalize(),up=out.clone().cross(side);let z=5;const R=()=>(z=z*16807%2147483647)/2147483647;
    const lit=Array.from({length:44},()=>{const o=glow(R()<.85?0xffb45c:0xffd9a0,.075+R()*.07),a=R()*2*PI,q=Math.sqrt(R())*.95;o.position.copy(town).addScaledVector(side,Math.cos(a)*q*1.5).addScaledVector(up,Math.sin(a)*q*.6).addScaledVector(out,.02);L.add(o);return o}),all=glow(0xffb45c,2);all.position.copy(town).addScaledVector(out,.3);L.add(all);
    await shot({from:eye(town.clone().addScaledVector(out,2.4).addScaledVector(up,-1.7),town),to:eye(town.clone().addScaledVector(out,58).addScaledVector(up,-12),w.position.clone().add(at(0,16,0))),ms:10000,cap:cap[1],ease:k=>k**2.4,start:()=>{h.visible=false;sun.intensity=.3},run:k=>{const e=Math.max(0,(k-.45)/.55);w.sunAt(.35,mix(.3,.75,e),mix(-1,-.72,e));all.material.opacity=Math.min(.95,k*1.6);all.scale.setScalar(mix(.4,2.6,k))}});await K.dark()},
  // You came in with everybody. You're the only one going the other way
  async 'left-br'(cap,K){await K.space('quiet');const h=ours(.1),w=await world('rest',40,{clouds:.85,lamps:0,night:.03});w.position.set(0,-5,-90);w.face(.4211,.5165,at(0,.3,1));const sun=day(at(.8,.4,.5).normalize(),1.5);w.sunAt(.9,.45,.45);still();L.every(t=>{w.u.turn.value=(t-(w.t0??=t))*.0009});
    const isle=w.spot(.4211,.5165,1.004),out=isle.clone().sub(w.position).normalize(),side=at(0,1,0).cross(out).normalize(),up=out.clone().cross(side),boats=fleet(40,(o,i,t)=>{const k=((i*.618+t*.04)%1),a=i*2.4,f=(1-k)**1.25;o.position.copy(isle).addScaledVector(side,(Math.cos(a)*13+(i%3-1)*3)*f).addScaledVector(up,(Math.sin(a)*8+2)*f).addScaledVector(out,.25+40*f*(.6+(i%5)*.1));o.scale.setScalar((.34+(i%4)*.09)*(.45+.55*f));o.material.opacity=Math.min(1,k*6,(1-k)*9+.25)},.5),home=glow(0xffc070,1.2);home.position.copy(isle).addScaledVector(out,.15);L.add(home);
    await shot({from:eye([10,4,-20],[0,-1,-90]),to:eye([6,4,-8],[0,0,-90]),ms:6000,cap:cap[0],ease:even,start:()=>{music('calm')},run:k=>{h.position.set(mix(1,3.6,k),mix(1,1.6,k),mix(-44,-21,k));h.rotation.y=.1}});
    await shot({from:eye(isle.clone().addScaledVector(out,9).addScaledVector(up,-2.4),isle),to:eye(isle.clone().addScaledVector(out,34).addScaledVector(up,3).addScaledVector(side,7),isle),ms:8500,cap:cap[1],ease:soft,start:()=>{h.visible=false;const low=out.clone().multiplyScalar(.16).addScaledVector(side,.96).addScaledVector(up,.2).normalize();w.sunAt(low.x,low.y,low.z)}});await K.dark()}});
// ---------- Act 2's big moments, where they happen ----------
// These play in the place itself, with the people who are there. Everybody's put back where they were at the end.
const P_=(x,y,h=0)=>{const p=V.pos(x,y).clone();p.y=h;return p},lead_=K=>V.fig(K.party[0]),
  // Everybody out of shot but these. Gives back a function that puts them all back
  only=(...keep)=>{const was=V.everyone().map(f=>[f,f.root.visible,f.root.position.clone(),f.turn]);for(const[f]of was)if(!keep.includes(f))f.root.visible=false;return()=>{for(const[f,v,p,t]of was){f.root.visible=v;f.root.position.copy(p);f.turn=f.root.rotation.y=t;f.moving=false;f.idle()}}},
  // People brought in for the shot. They go again afterwards
  extras=async(K,ids,at_)=>{const us=ids.map((id,i)=>({...K.person({id,x:1,y:1}),id:'reel-'+id,rest:null}));await V.prep(us);return us.map((u,i)=>{const f=new V.Figure(u);f.tag.hidden=true;f.root.position.copy(at_[i]);return f})},
  gone=l=>{for(const f of l)V.discard(f)},
  // Somebody left alone for a bit starts shifting about. In a shot they've got to go on with what they're doing
  hold_=(f,clip)=>{if(f.now!==clip)f.go(clip,{fade:.15})},
  stroll=(f,a,b,k,pace=1.15)=>{const p=a.clone().lerp(b,k);f.root.position.set(p.x,V.ground(p.x,p.z),p.z);f.face(b);f.root.rotation.y=f.turn;if(k<1&&!f.moving){f.gait(pace);f.moving=true}if(k>=1&&f.moving){f.moving=false;f.idle()}};
// Between worlds: two shots, and never the same two running. The star you're making for has the color of the place. more: {to, n}
const MAKING={pp:0xffd08a,om:0xffa860,tn:0xe6f2ff,br:0x8ec8ff,ac:0xfff2d8};
FILMS.flight=async(cap,K)=>{const{to='om',n=1}=K.more||{},v=n%3,tint=MAKING[to]||0xffffff;await K.space('quiet');const sun=at(.5,.35,1);day(sun,2.4);
  // the band of the galaxy, a long way behind everything
  const band=sheet(1024,256,x=>{let z=9;const R=()=>(z=z*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){const y=128+(R()+R()+R()-1.5)*92,a=.04+R()**6*.9;x.fillStyle=`rgba(${205+R()*50|0},${205+R()*40|0},${225+R()*30|0},${a})`;const q=.5+R()**5*1.7;x.fillRect(R()*1024,y,q,q)}for(let i=0;i<70;i++){const g=x.createRadialGradient(0,0,0,0,0,1),px=R()*1024,py=128+(R()-.5)*70,q=26+R()*80;for(const dx of[-1024,0,1024]){x.save();x.translate(px+dx,py);x.scale(q*1.7,q*.6);g.addColorStop(0,['rgba(120,140,200,.10)','rgba(200,150,120,.08)','rgba(150,120,190,.08)'][i%3]);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}}}),sky=L.own(new T.Mesh(new T.CylinderGeometry(235,235,120,64,1,true),new T.MeshBasicMaterial({map:band,side:T.BackSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false})));band.wrapS=T.RepeatWrapping;band.repeat.x=3;sky.rotation.set([-.05,.02,-.09][v],0,[.34,-.28,.16][v]);band.offset.x=n*.37;L.add(sky);
  const goal=glow(tint,10),core=glow(0xffffff,3.4);goal.position.set(0,8,225);core.position.copy(goal.position);L.add(goal);L.add(core);music('calm');
  const h=ours(v===1?.5:.42),flare=glow(0xffa860,.1);h.add(flare);flare.position.set(0,0,-13);
  // One: she gets going
  if(v===0)await shot({from:tall()?eye([13,3,-21],[0,.2,-1]):eye([9,1.6,-9],[0,.2,1]),to:tall()?eye([9,4,-24],[0,1,16]):eye([7,2.4,-15],[0,.6,20]),ms:3600,ease:soft,start:()=>play('blast',.2),run:k=>{h.position.z=mix(-2,16,k*k);h.rotation.z=.16*(1-k);inside(h);flare.scale.setScalar(.1+13*Math.sin(Math.min(1,k*1.2)*PI)**2)}});
  else if(v===1)await shot({from:tall()?eye([-9,5,-17],[1,.6,8]):eye([-3.4,1.9,-4.4],[1.2,1.1,12]),to:tall()?eye([-6,4.2,-13],[1,1.2,16]):eye([-2.6,1.7,-1.2],[1.4,1.4,20]),ms:3800,ease:even,start:()=>play('hum',.3)});
  else await shot({from:eye([1.5,-1.6,24],[0,0,0]),to:eye([2.2,-2.2,14],[0,.4,0]),ms:3800,ease:even,start:()=>play('blast',.15),run:k=>{h.position.z=mix(-26,30,k**1.5);h.rotation.z=-.12*Math.sin(k*PI);inside(h,1-Math.max(0,k-.8)*5)}});
  // Two: and there's a long way to go
  h.scale.setScalar(.2);h.rotation.set(0,0,0);flare.scale.setScalar(.01);still();
  await shot({from:eye([-5,2,-16],[0,3,60]),to:eye([-3.5,1.2,-10],[0,4.5,80]),ms:6200,cap:cap[0],ease:even,run:k=>{h.rotation.z=.1*Math.sin(k*PI);h.position.set(mix(-2.4,-.4,k),mix(-.9,1.5,k),mix(3,36,k**1.25));goal.scale.setScalar(mix(9,13,k));inside(h)}});await K.dark()};
Object.assign(FILMS,{
  // The Perpetua misses a step. A row of glasses, and the room behind them; the lights go, the floor leans, and the glasses go an inch to the left
  async stumbles(cap,K){const f=lead_(K),p=f.root.position.clone(),d=at(Math.sin(f.turn),0,Math.cos(f.turn)),s=at(-d.z,0,d.x),c=p.clone().addScaledVector(d,2.6),g=new T.Group();g.position.copy(c);g.rotation.y=f.turn;L.add(g);
    const shelf=L.own(new T.Mesh(new T.BoxGeometry(5.2,.08,.5),new T.MeshStandardMaterial({color:0x2a1410,roughness:.25,metalness:.2})));shelf.position.y=1.02;g.add(shelf);const edge=L.own(new T.Mesh(new T.BoxGeometry(5.2,.03,.54),new T.MeshStandardMaterial({color:0xc8a050,metalness:.85,roughness:.3})));edge.position.y=.97;g.add(edge);
    const cup=new T.LatheGeometry([[.001,0],[.045,0],[.045,.006],[.008,.012],[.007,.1],[.03,.14],[.042,.2],[.036,.27]].map(q=>new T.Vector2(...q)),20),glass=new T.MeshPhysicalMaterial({color:0xfff4e0,transparent:true,opacity:.34,roughness:.05,metalness:0,side:T.DoubleSide,depthWrite:false}),wine=new T.LatheGeometry([[.001,.13],[.028,.14],[.04,.2],[.038,.225],[.001,.225]].map(q=>new T.Vector2(...q)),18),gold=new T.MeshStandardMaterial({color:0xf0b848,emissive:0x8a5410,emissiveIntensity:.5,roughness:.2}),row=[];
    for(let i=0;i<17;i++){const q=new T.Group();q.add(L.own(new T.Mesh(wine,gold)),L.own(new T.Mesh(cup,glass)));q.position.set(-1.2+i*.15+(i%3)*.012,1.06,(i%2)*.07-.03);g.add(q);row.push([q,q.position.x])}
    const a=c.clone().addScaledVector(d,1.15).addScaledVector(s,.5);a.y=1.34;const t=c.clone().addScaledVector(d,-1.2);t.y=1.22;const a2=a.clone().addScaledVector(s,-.35);
    await shot({from:eye(a,t),to:eye(a2,t),ms:3800,cap:cap[0],ease:even,run:cue([.34,()=>{play('boom');V.stumble(4300)}])});
    await shot({from:{...eye(a2,t),roll:0},to:{...eye(a2.clone().addScaledVector(d,-.1),t),roll:0},ms:5200,cap:cap[1],ease:even,run:both(k=>{const q=Math.sin(Math.min(1,k*1.25)*PI),z=soft(Math.min(1,k*2.2));V.cam.roll=.1*q;g.rotation.z=.02*q;for(const[o,x]of row)o.position.x=x+.085*z+.002*Math.sin(k*60+x*9)*(1-k)},cue([.1,()=>play('loot',.5)],[.3,()=>play('loot',.4)]))});V.cam.roll=0;L.drop(g)},
  // The Winter Garden shuts itself. Straight up through the willow: the petals come over one at a time, until there's one star left, and then there isn't
  async petals(cap,K){const back=only(...K.party.map(u=>V.fig(u)).filter(Boolean)),p=lead_(K).root.position.clone(),l=V.petals(),c=l.center,up=new T.PointLight(0xffd9a0,0,40,1.05);up.position.set(c.x,3.2,c.z);L.add(up);l.turn(()=>0);const last=glow(0xffe9c4,2.4),le=at(p.x+.3,1.7,p.z+.5);last.position.copy(at(c.x,11,c.z)).sub(le).multiplyScalar(2.1).add(le);L.add(last);
    await shot({from:{...eye([p.x+2.6,1.1,p.z+3.4],[p.x,1.5,p.z]),roll:0},to:{...eye([p.x+2,.9,p.z+2.9],[p.x,1.9,p.z]),roll:0},ms:3400,cap:cap[0],ease:even,start:()=>{play('boom');V.stumble(700);V.shake(.35)},run:k=>{V.cam.roll=.13*Math.sin(k*PI*1.5)*(1-k)}});V.cam.roll=0;
    await shot({from:eye([p.x+.6,1.2,p.z+.9],[c.x,10,c.z]),to:eye([p.x+.3,1.7,p.z+.5],[c.x,11,c.z]),ms:7600,cap:cap[1],ease:even,run:both(k=>{up.intensity=60*(1-.75*k);l.turn(i=>(k*1.18-i*.072)/.34)},cue(...l.leaves.map((_,i)=>[Math.min(.97,(.34+i*.072)/1.18),()=>play('metal',.25+i*.03)])))});
    // All the lamps go. There's one star left, in the gap. Then somebody gets a hand lamp going
    L.drop(up);await shot({from:eye([p.x-2.2,1.35,p.z-2.6],[p.x,1.4,p.z]),to:eye([p.x-1.9,1.35,p.z-2.2],[p.x,1.4,p.z]),ms:4600,cap:cap[2],ease:even,start:()=>V.shut(0),run:cue([.12,()=>play('latch',.8)])});L.drop(last);back()},
  // The Little Opera. From behind you, out of the dark, and into all those faces; and then from the last row, and there's hardly anything of you
  async house(cap,K){const f=lead_(K),back=only(f),p=f.root.position.clone(),b=P_(13.5,12.4);f.turn=f.root.rotation.y=0;f.idle();const lamp=new T.SpotLight(0xfff6e2,0,30,.2,.55,1.1);lamp.position.set(p.x+1.5,8.5,p.z+11);lamp.target.position.set(p.x,.9,p.z);L.add(lamp);L.add(lamp.target);
    await shot({from:eye([p.x+.75,1.85,p.z-3.4],[p.x-.25,1.45,p.z+5]),to:eye([p.x+.5,1.72,p.z-1.5],[p.x-.5,1.25,p.z+8]),ms:6800,cap:cap[0],ease:soft,start:()=>{play('crowd',.2)},run:k=>{lamp.intensity=0}});
    await shot({from:eye([b.x+1.2,1.75,b.z],[p.x,1.5,p.z]),to:eye([b.x+.3,1.62,b.z-3],[p.x,1.35,p.z]),ms:6000,cap:cap[1],ease:soft,run:both(k=>{lamp.intensity=k<.3?0:210*soft(Math.min(1,(k-.3)*9))},cue([.3,()=>play('vault',.6)]))});for(const o of[lamp,lamp.target])L.drop(o);back()},
  // It rains on Ombra. One drop; and everybody looks up; and then the whole wood
  async rains(cap,K){const f=lead_(K),p=f.root.position.clone(),d=at(Math.sin(f.turn),0,Math.cos(f.turn)),s=at(d.z,0,-d.x),drop=L.own(new T.Mesh(new T.CylinderGeometry(.006,.011,.34,6),new T.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.95})));drop.visible=false;L.add(drop);const hit=glow(0xbfefff,.01);L.add(hit);const q=p.clone().addScaledVector(d,.55).addScaledVector(s,-.16);
    const us=K.party.map(u=>V.fig(u)).filter(Boolean);
    await shot({from:eye(p.clone().addScaledVector(d,2.5).addScaledVector(s,.9).setY(1.3),p.clone().addScaledVector(s,-.15).setY(1.5)),to:eye(p.clone().addScaledVector(d,2).addScaledVector(s,.7).setY(1.3),p.clone().addScaledVector(s,-.12).setY(1.56)),ms:5200,cap:cap[0],ease:even,start:()=>{ambience('hum');for(const g of us)g.go('look',{fade:.5})},run:both(k=>{for(const g of us)hold_(g,'look');const z=(k-.6)/.07;drop.visible=z>0&&z<1;if(drop.visible)drop.position.set(q.x,mix(4.4,1.05,z*z),q.z);const h=(k-.67)/.16;hit.position.set(q.x,1.05,q.z);hit.scale.setScalar(h>0&&h<1?.5*h+.05:.001);hit.material.opacity=h>0?1-h:0},cue([.67,()=>play('click',.5)]))});
    await shot({from:eye(p.clone().addScaledVector(d,1.4).setY(.55),p.clone().addScaledVector(d,-.5).setY(3)),to:eye(p.clone().addScaledVector(d,3.2).addScaledVector(s,1.2).setY(1),p.clone().setY(2.3)),ms:6200,cap:cap[1],ease:soft,start:()=>{V.rain(true);ambience('rain');music('artemis')}});
    await shot({from:eye(p.clone().addScaledVector(d,6).addScaledVector(s,3).setY(2.6),p.clone().setY(1.8)),to:eye(p.clone().addScaledVector(d,13).addScaledVector(s,7).setY(11),p.clone().setY(2.6)),ms:7500,cap:cap[2],ease:soft});L.drop(drop);L.drop(hit);for(const g of us)g.idle()},
  // Skerry. Somebody across the street puts their lamp out. Then the whole hill does, one after another; and there are lanterns in the snow, and they're all going one way
  async lampsout(cap,K){const H=V.homes(),U=H[1].li.position.clone().setY(0),near=H.map((h,i)=>({h,i,d:h.li.position.distanceTo(H[1].li.position)})).filter(q=>q.i!==1&&q.d>1).sort((a,b)=>a.d-b.d),one=near[0].h,S=near.slice(1),back=only();
    const o=one.li.position,out=at(o.x,0,o.z),lan=[];const lantern=(from,t0)=>{const l=glow(0xffb45c,1.15),pt=lan.length<3?new T.PointLight(0xffa850,0,7,1.6):null;l.position.copy(from).setY(1.05);l.material.opacity=0;L.add(l);if(pt)L.add(pt);const side=((lan.length*.618)%1-.5)*5;lan.push({l,pt,from:from.clone(),t0,to:U.clone().add(at(side,0,2.2+Math.abs(side)*.35)),len:from.distanceTo(U)})};let T0=null,now=0;
    const tick=t=>{T0??=t;now=t-T0;for(const q of lan){const e=Math.max(0,now-q.t0),k=Math.min(1,e*3.3/Math.max(4,q.len));q.l.position.lerpVectors(q.from,q.to,k);q.l.position.y=V.ground(q.l.position.x,q.l.position.z)+1.02+Math.sin(e*5.2+q.len)*.05*(k<1?1:0);q.l.material.opacity=Math.min(1,e*1.6);if(q.pt){q.pt.position.copy(q.l.position);q.pt.intensity=Math.min(9,e*9)}}};L.every(tick);tick(0);T0=null;
    await shot({from:eye([o.x+4.2,1.7,o.z+9.5],[o.x,1.5,o.z]),to:eye([o.x+3.2,1.6,o.z+7.6],[o.x,1.4,o.z]),ms:4600,cap:cap[0],ease:even,run:cue([.5,()=>{one.to=0;play('click',.5)}],[.72,()=>{lantern(out,now);play('door',.35)}])});
    const mid=S.reduce((a,q)=>a.add(q.h.li.position),at(0,0,0)).multiplyScalar(1/S.length),dir=mid.clone().sub(U).setY(0).normalize();
    await shot({from:eye(U.clone().addScaledVector(dir,-16).setY(11),U.clone().addScaledVector(dir,26).setY(0)),to:eye(U.clone().addScaledVector(dir,-13).setY(17),U.clone().addScaledVector(dir,22).setY(0)),ms:9500,cap:cap[1],ease:soft,run:cue(...S.map((q,i)=>[.06+.72*i/S.length,()=>{q.h.to=0;play('click',.16);lantern(q.h.li.position.clone().setY(0),now+.35)}]))});
    const ids=['gudrun','birk','magnus','solveig','lotte','eskil'],start=ids.map((_,i)=>U.clone().add(at((i%2?1:-1)*(1.5+i*.55),0,9.5+i*1.5))),stop=ids.map((_,i)=>U.clone().add(at((i%2?1:-1)*(.8+(i>>1)*1.15),0,1.7+(i>>1)*.9))),F=await extras(K,ids,start),held=F.map(()=>{const l=glow(0xffb45c,.5),pt=new T.PointLight(0xffb060,5,5,1.5);L.add(l);L.add(pt);return[l,pt]});
    for(const q of lan.splice(0)){L.drop(q.l);if(q.pt)L.drop(q.pt)}
    await shot({from:eye([U.x-4.6,1.35,U.z+1.2],[U.x+1.4,1.1,U.z+9]),to:eye([U.x-5.4,2.2,U.z+6.8],[U.x+.9,1.15,U.z+1.6]),ms:8500,cap:cap[2],ease:soft,start:()=>{music('artemis');H[1].to=0},run:k=>{F.forEach((f,i)=>{stroll(f,start[i],stop[i],Math.min(1,k*1.25-i*.04>0?k*1.25-i*.04:0));const[l,pt]=held[i],p=f.root.position;l.position.set(p.x+Math.cos(f.turn)*-.3+Math.sin(f.turn)*.25,p.y+.95,p.z+Math.sin(f.turn)*.3+Math.cos(f.turn)*.25);pt.position.copy(l.position)})}});
    for(const q of lan){L.drop(q.l);if(q.pt)L.drop(q.pt)}for(const[l,pt]of held){L.drop(l);L.drop(pt)}gone(F);back()},
  // Moru, and the Door. Her hand on the hinge; then it's coming toward you, with her underneath it; then through the arch where it used to be
  async thedoor(cap,K){const D=V.isle,h=D.leaf;if(!h)return;const[cx,cz]=D.at,all=V.everyone();let m=all.find(f=>f.u.id==='moru'),own=[];if(!m){own=await extras(K,['moru'],[at(cx,0,cz)]);m=own[0]}const back=only(m);m.root.visible=true;const p0=h.position.clone(),r0=h.rotation.y,to=at(cx+2.35,0,cz+6.4),hx=p0.x,g=(x,z)=>V.ground(x,z);
    const put=(x,z,t)=>{m.root.position.set(x,g(x,z),z);m.turn=m.root.rotation.y=t};put(hx+.55,cz+1.75,PI+.15);m.go('push',{fade:.1});
    await shot({from:eye([hx-4.6,1.05,cz+4.3],[hx+.1,1.9,cz+1.2]),to:eye([hx-3.7,.95,cz+3.9],[hx+.1,2.15,cz+1.1]),ms:6800,cap:cap[0],ease:even,run:both(k=>{hold_(m,'push');if(k>.6){h.position.x=p0.x+.012*Math.sin(k*190);h.position.y=.05*soft((k-.6)/.4)}},cue([.6,()=>play('metal',.5)],[.82,()=>play('metal',.7)]))});
    m.go('heft',{fade:.25});
    await shot({from:eye([cx-9.2,1.2,cz+4.6],[cx+.2,2.3,cz+1.6]),to:eye([cx-9.6,1.35,cz+3.2],[cx,2.3,cz+5.8]),ms:6600,cap:cap[1],ease:soft,start:()=>{play('boom',.5);V.shake(.2)},run:both(k=>{hold_(m,'heft');const e=soft(Math.min(1,k*1.08));h.position.lerpVectors(p0,to,e);h.rotation.y=r0*(1-soft(Math.min(1,k*1.7)));h.position.y=.42*Math.max(0,Math.sin(Math.min(1,k*1.1)*PI))**.5;const c=h.position.clone().add(at(-Math.cos(h.rotation.y)*2.35,0,Math.sin(h.rotation.y)*2.35));put(c.x,c.z-.78,0);if(k>=.9){h.position.copy(to);h.rotation.y=0}},cue(...[.12,.3,.48,.66].map(t=>[t,()=>{play('stomp1',.6);V.shake(.05)}]),[.91,()=>{play('crash',.8);play('boom',.8);V.shake(.5)}]))});
    h.position.copy(to);h.rotation.y=0;put(cx-.9,cz+5.2,0);m.go('lean2',{fade:.3});
    await shot({from:eye([cx,1.7,cz-5.8],[cx,2.3,cz+6]),to:eye([cx,1.6,cz-2.6],[cx-.1,2.15,cz+6]),ms:7200,cap:cap[2],ease:soft,run:()=>hold_(m,'lean2')});gone(own);back()}});
export async function sweep(K){if(window.quick&&!window.staging||SET.calm)return;const c=V.cam,t=c.to,w={yaw:t.yaw,pitch:t.pitch,dist:t.dist};if(c.mode!=='follow')return;// Out of doors it starts lower and a good way back, so that what you see first is the place, and not the ground
  const open_=/^(ice|isle|high|wild)$/.test(V.place.style),[a,b,d]=LOW.test(V.place.id)?[.55,.1,.5]:open_?[1.3,.3,3.4]:[1.15,.62,2.3],long=open_?4400:3400;begin();K.light();const t0=performance.now();nx=false;for(;;){const k=Math.min(1,(performance.now()-t0)/long),e=1-(1-k)**3;for(const q of[c,t]){q.yaw=w.yaw+a*(1-e);q.pitch=mix(b,w.pitch,e);q.dist=mix(w.dist*d,w.dist,e)}if(k>=1||nx||sk)break;await frame()}Object.assign(t,w);Object.assign(c,w);end()}
const begin=()=>{screen();on=true;sk=nx=false;since=performance.now();say('');box.querySelector('h1').className='';box.hidden=false;document.body.classList.add('film')},end=()=>{on=false;V.cam.photo=0;V.cam.exact=0;V.cam.roll=0;box.hidden=true;document.body.classList.remove('film')};
export const showing=()=>on;
export async function run({k,cap=[],more},K){if(k==='hold')return window.quick&&!window.staging?0:K.dark(true);if(!FILMS[k]||window.quick&&!window.staging)return;begin();lights=K.light;try{await FILMS[k](cap,{...K,more})}finally{lights?.();lights=null;end();V.alone(false)}}
