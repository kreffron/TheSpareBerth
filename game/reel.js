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
function look(v){const c=V.cam;c.mode='shot';c.who=null;c.photo=1;for(const q of[c,c.to]){q.at.set(v.x,0,v.z);q.yaw=v.yaw;q.dist=v.dist;q.pitch=v.pitch;q.lift=v.lift}}
const spot=v=>{const p=v.at?.isVector3?v.at:Array.isArray(v.at)?V.pos(...v.at).clone():new T.Vector3();return{x:p.x,z:p.z,yaw:v.yaw??PI,dist:(v.dist??5)*(innerWidth<innerHeight?v.tall??1:1)*(L.big&&V.place.style==='space'?v.near??2:1),pitch:v.pitch??.12,lift:(v.lift??1.1)+(p.y||0)}};
// One shot. from, to: where the camera starts and finishes. cap: the words. ms: how long at least. run(k, seconds): what happens in it. wait: don’t leave until this is done
async function shot({from,to=from,ms=2600,cap='',title,run,start,ease=soft}){if(sk)return;nx=false;const a=spot(from),b=spot({...from,...to}),long=Math.max(ms,reading(cap));V.shot(new T.Vector3(a.x,0,a.z),a.yaw,a.dist,a.pitch,a.lift);look(a);start?.();if(lights){lights();lights=null}say(cap);const h=box.querySelector('h1');h.textContent=title||'';h.className=title?'on':'';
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
for(const k of['acttwo','ombra','tern','rest','left-pp','left-om','left-tn','left-br','secunda','parade','lanes','assembly','earth','chicago','dunes'])FILMS[k]=here;
FILMS.perpetua=outside;FILMS.inari=outside;
export async function sweep(K){if(window.quick&&!window.staging||SET.calm)return;const c=V.cam,t=c.to,w={yaw:t.yaw,pitch:t.pitch,dist:t.dist};if(c.mode!=='follow')return;const[a,b,d]=LOW.test(V.place.id)?[.55,.1,.5]:[1.15,.62,2.3];begin();K.light();const t0=performance.now();nx=false;for(;;){const k=Math.min(1,(performance.now()-t0)/3400),e=1-(1-k)**3;for(const q of[c,t]){q.yaw=w.yaw+a*(1-e);q.pitch=mix(b,w.pitch,e);q.dist=mix(w.dist*d,w.dist,e)}if(k>=1||nx||sk)break;await frame()}Object.assign(t,w);Object.assign(c,w);end()}
const begin=()=>{screen();on=true;sk=nx=false;since=performance.now();say('');box.querySelector('h1').className='';box.hidden=false;document.body.classList.add('film')},end=()=>{on=false;V.cam.photo=0;box.hidden=true;document.body.classList.remove('film')};
export const showing=()=>on;
export async function run({k,cap=[],more},K){if(k==='hold')return window.quick&&!window.staging?0:K.dark(true);if(!FILMS[k]||window.quick&&!window.staging)return;begin();lights=K.light;try{await FILMS[k](cap,{...K,more})}finally{lights?.();lights=null;end();V.alone(false)}}
