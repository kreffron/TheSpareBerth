// The Echo. It has no animations: nobody ever taught it to move. Every pose is a list of directions for its bones,
// worked out a few times a second at uneven moments, so that it never moves quite the way a living thing would.
import * as T from 'three';
import {play} from './sound.js';
const V3=T.Vector3,Q=T.Quaternion,v=(a)=>new V3(...a).normalize();
// Directions in its own frame: x is its left, y is up, z is ahead. Limbs are given for the left and mirrored.
const POSE={
  stand:{hips:[0,1,-.12],s0:[0,1,.1],s1:[0,1,.34],s2:[0,.85,.55],neck:[0,.35,1],sh:[1,-.25,.3],arm:[.3,-1,.12],fore:[-.06,-1,.2],hand:[-.12,-1,.05],thigh:[.1,-1,.12],shin:[.03,-1,-.16],foot:[.12,-.5,1]},
  sit:{hips:[0,1,-.06],s0:[0,1,-.04],s1:[0,1,.1],s2:[0,1,.2],neck:[0,1,.22],sh:[1,0,.1],arm:[.2,-1,.16],fore:[-.22,-.4,1],hand:[-.3,-.15,1],thigh:[.12,.04,1],shin:[.02,-1,.05],foot:[.06,-.3,1]},
  // Getting up in the wrong order: hips first, folded in half, then the back one joint at a time, the head last of all
  fold:{hips:[0,.75,.7],s0:[0,.1,1],s1:[0,-.5,.8],s2:[0,-1,.35],neck:[0,-1,-.1],sh:[1,-.5,0],arm:[.25,-1,-.05],fore:[.1,-1,.1],hand:[0,-1,.2],thigh:[.16,-1,.25],shin:[.04,-1,-.25],foot:[.12,-.5,1]},
  unroll:{hips:[0,1,0],s0:[0,1,-.1],s1:[0,.5,.8],s2:[0,-.35,1],neck:[0,-1,.35],sh:[1,-.4,.1],arm:[.35,-1,.25],fore:[.05,-1,.1],hand:[0,-1,.2],thigh:[.12,-1,.12],shin:[.03,-1,-.16],foot:[.12,-.5,1]},
  lean:{hips:[0,1,.3],s0:[0,1,.6],s1:[0,.7,.9],s2:[0,.35,1],neck:[0,.1,1],sh:[1,-.2,.4],arm:[.55,-.8,.35],fore:[-.1,-.5,1],hand:[-.2,-.3,1],thigh:[.12,-1,.1],shin:[.03,-1,-.3],foot:[.12,-.5,1]},
  // On all fours with the joints above the back, like something that lives in corners
  crawl:{hips:[0,.12,1],s0:[0,.05,1],s1:[0,.02,1],s2:[0,.12,1],neck:[0,.5,1],sh:[1,.45,.2],arm:[1,.62,.35],fore:[.1,-1,.22],hand:[.3,-.45,1],thigh:[1,.6,.15],shin:[.05,-1,-.3],foot:[.5,-.4,1]},
  squat:{hips:[0,.6,.8],s0:[0,.55,.9],s1:[0,.45,1],s2:[0,.5,1],neck:[0,.4,1],sh:[1,.2,.4],arm:[.85,-.3,.55],fore:[-.12,-1,.12],hand:[.25,-.5,1],thigh:[.8,.42,.7],shin:[-.02,-1,-.45],foot:[.4,-.5,1]},
  rear:{hips:[0,1,-.15],s0:[0,1,-.35],s1:[0,1,-.5],s2:[0,1,-.35],neck:[0,.8,.8],sh:[1,.7,0],arm:[.75,1,-.2],fore:[.15,1,.55],hand:[-.1,.2,1],thigh:[.35,-1,.35],shin:[.03,-1,-.5],foot:[.2,-.5,1]},
  lash:{hips:[0,.8,.8],s0:[0,.5,1],s1:[0,.3,1],s2:[0,.1,1],neck:[0,.3,1],sh:[1,0,.8],arm:[.3,-.15,1],fore:[-.15,-.55,1],hand:[-.1,-.8,.8],thigh:[.4,-.7,.8],shin:[.05,-1,-.6],foot:[.2,-.5,1]},
  snap:{hips:[0,1,-.3],s0:[0,.8,-.7],s1:[0,.35,-1],s2:[0,0,-1],neck:[0,.5,-1],sh:[1,.3,-.3],arm:[1,.1,-.6],fore:[.5,-.2,-1],hand:[.4,-1,-.4],thigh:[.35,-.8,.5],shin:[.05,-1,-.7],foot:[.2,-.5,1]},
  // Dead: everything folds in at once, like a spider's legs
  husk:{hips:[0,.3,1],s0:[0,.05,1],s1:[0,-.45,1],s2:[0,-.9,.6],neck:[0,-1,-.3],sh:[.7,-.2,.8],arm:[.3,.1,1],fore:[-.7,-.1,-.7],hand:[-.5,-.6,-.5],thigh:[.4,.3,1],shin:[-.1,-.15,-1],foot:[-.2,-1,.2]}};
const ACT={rise:[['sit',.5],['fold',1.5],['fold',.35],['unroll',1.1],['unroll',.4],['stand',.9]],claw:[['rear',.24],['rear',.08],['lash',.1],['lash',.22],['squat',.3]],hit:[['snap',.07],['snap',.16],['squat',.22]],die:[['snap',.1],['snap',.18],['husk',.45],['husk',.3]],get:[['husk',.2],['squat',.6]],lean:[['lean',.5]],stand:[['stand',.4]],crawl:[['crawl',.12]],squat:[['squat',.25]],sit:[['sit',.05]]};
const AS=n=>/^(run|walk|sprint|sneak|crouch|dash)$/.test(n)?'crawl':/^(claw|slash|slashB|heavy|punch|punch2|cast|push|throw)$/.test(n)?'claw':/^(hit|hitHead|knock|air)$/.test(n)?'hit':n==='die'?'die':n==='getup'?'get':null;
const TREE=[['Hips',null,'Spine','hips'],['Spine','Hips','Spine1','s0'],['Spine1','Spine','Spine2','s1'],['Spine2','Spine1','Neck','s2'],['Neck','Spine2','Head','neck'],['Head','Neck',null,null],
  ...['Left','Right'].flatMap(s=>[[s+'Shoulder','Spine2',s+'Arm','sh'],[s+'Arm',s+'Shoulder',s+'ForeArm','arm'],[s+'ForeArm',s+'Arm',s+'Hand','fore'],[s+'Hand',s+'ForeArm',s+'HandMiddle2','hand'],[s+'UpLeg','Hips',s+'Leg','thigh'],[s+'Leg',s+'UpLeg',s+'Foot','shin'],[s+'Foot',s+'Leg',s+'ToeBase','foot']])];
const GROW={LeftForeArm:1.24,RightForeArm:1.24,LeftHand:1.08,RightHand:1.08,Neck:1.3,Head:.8},TOUCH=['LeftFoot','RightFoot','LeftHand','RightHand','LeftLeg','RightLeg','Hips','Head'],REACH={LeftFoot:.07,RightFoot:.07,LeftHand:.03,RightHand:.03,LeftLeg:.08,RightLeg:.08,Hips:.12,Head:.1};
const SAID=['“Captain?”','“It’s me.”','“Open the door.”','“Please.”','“We’re still in here.”','“Breathe out.”','“Nine. Ten. Eleven.”'];
// It has no face, only the place for one. As it learns to speak, hollows sink in where a face would be, and the lowest one opens.
const heads=new WeakMap();export function headOf(m){const g=m.geometry;if(heads.has(g))return heads.get(g);const i=m.skeleton.bones.findIndex(b=>b.name==='Head'),P=g.attributes.position,I=g.attributes.skinIndex,K=g.attributes.skinWeight,b=new T.Box3(),q=new V3();for(let k=0;k<P.count;k++)for(let j=0;j<4;j++)if(I.getComponent(k,j)===i&&K.getComponent(k,j)>.6)b.expandByPoint(q.fromBufferAttribute(P,k));const o={c:b.getCenter(new V3()),h:b.getSize(new V3()).multiplyScalar(.5)};heads.set(g,o);return o}
function hollow(m,u){const h=headOf(m);m.material.onBeforeCompile=q=>{Object.assign(q.uniforms,{uHc:{value:h.c},uHh:{value:h.h},uFace:u.face,uMouth:u.mouth});
  const pits=`float pit(vec3 h){vec2 p=h.xy;p.x+=.05*sin(h.y*9.+1.3)+.03*sin(h.y*23.);p.y+=.04*sin(h.x*11.);float e1=length((p-vec2(.43,.1-.05*step(p.y,.1)))/vec2(.27,p.y<.1?.4:.21)),e2=length((p-vec2(-.4,.03))/vec2(.3,p.y<.03?.5:.23)),m=length((p-vec2(.04,-.52-.12*uMouth))/vec2(.17+.13*uMouth,.05+.42*uMouth));float a=1.-smoothstep(.1,1.15,e1),b=1.-smoothstep(.1,1.15,e2),c=(1.-smoothstep(.35,1.15,m))*smoothstep(0.,.25,uMouth+uFace*.15);return max(max(a,b*.92),c)*uFace*smoothstep(.02,.45,h.z);}`;
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vHd;uniform vec3 uHc,uHh;uniform float uFace,uMouth;'+pits).replace('#include <begin_vertex>','#include <begin_vertex>\nvHd=(position-uHc)/uHh;if(abs(vHd.x)<1.05&&abs(vHd.y)<1.05)transformed.z-=pit(vHd)*uHh.z*.38;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vHd;uniform float uFace,uMouth;'+pits).replace('#include <map_fragment>',`#include <map_fragment>
   {float d=abs(vHd.x)<1.05&&abs(vHd.y)<1.1?pit(vHd):0.,v=fract(sin(dot(floor(vHd.xy*vec2(26.,7.)),vec2(12.9,78.2)))*43758.5);diffuseColor.rgb*=1.-.55*smoothstep(.0,.55,d);diffuseColor.rgb*=1.-.93*smoothstep(.45,.95,d);diffuseColor.rgb*=1.-.3*uFace*smoothstep(.0,.3,d)*v;}`)};m.material.customProgramCacheKey=()=>'echo'}
export const eyes={at:null}; // what every one of them is looking at; null for the camera
export class Ghost{
  static POSE=POSE;
  constructor(f,camera){this.u={face:{value:f.calm||f.u.calm?0:.75},mouth:{value:0}};this.want=[this.u.face.value,0];this.f=f;this.camera=camera;const b=f.body;b.updateMatrixWorld(true);const inv=b.getWorldQuaternion(new Q()).invert(),S=b.scale.x,o=b.getWorldPosition(new V3()),wp=n=>b.getObjectByName(n)?.getWorldPosition(new V3()).sub(o).applyQuaternion(inv).divideScalar(S);
    this.B=TREE.map(([n,p,c,k])=>{const bone=b.getObjectByName(n),right=n.startsWith('Right');return{n,p,k,right,bone,q0:inv.clone().multiply(bone.getWorldQuaternion(new Q())),d0:c?wp(c).sub(wp(n)).normalize():null,at:wp(n),grow:GROW[n]||1}});this.by=Object.fromEntries(this.B.map(q=>[q.n,q]));for(const q of this.B){q.off=q.p?q.at.clone().sub(this.by[q.p].at):q.at.clone();q.bone.scale.setScalar(q.grow)}
    this.hip=this.by.Hips.bone;this.hipInv=new T.Matrix4().copy(b.matrixWorld).invert().multiply(this.hip.parent.matrixWorld).invert();this.pq=inv.clone().multiply(this.hip.parent.getWorldQuaternion(new Q()));
    for(const s of['Left','Right'])for(const[i,k]of[['Index',1.45],['Middle',1.6],['Ring',1.5],['Pinky',1.4],['Thumb',1.3]]){const g=b.getObjectByName(s+'Hand'+i+'1');if(g)g.scale.setScalar(k)}
    b.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.multiply(new T.Color(0xaab4bc));m.material.roughness=.55;m.frustumCulled=false;if(m.isSkinnedMesh)hollow(m,this.u)}});
    this.now='stand';this.seq=[['stand',.01]];this.t=0;this.from='stand';this.acc=1;this.wait=0;this.phase=Math.random()*6;this.roll=0;this.look=[0,0];this.track=true;this.hold=false;this.reach=null;this.y=0;this.flat=1}
  base(){return this.f.calm?this.rest||'stand':'squat'}
  go(n){const a=AS(n);if(!a&&this.f.lying)return 0;const want=a||this.base();if(want===this.now&&(want==='crawl'||!a))return .3;return this.act(want)}
  act(n){this.from=this.pose();this.now=n;this.seq=ACT[n];this.t=0;this.wait=0;if(n==='die'){this.dying=true}else if(n==='get')this.dying=false;return this.seq.reduce((a,s)=>a+s[1],0)}
  // The mixture of poses it is in at this instant
  pose(){if(!this.seq)return POSE.stand;let t=this.t,a=typeof this.from==='string'?POSE[this.from]:this.from;for(const[n,d]of this.seq){const p=POSE[n];if(t<d){const k=t/d,e=k*k*(3-2*k),o={};for(const j in p)o[j]=p[j].map((x,i)=>a[j][i]+(x-a[j][i])*e);return o}t-=d;a=p}
    if(!this.dying&&this.now!=='crawl'&&['claw','hit','get'].includes(this.now)){this.now=this.base();this.from=a;this.seq=ACT[this.now];this.t=0}return a}
  // How much of a face it has made, and how far open the mouth is
  mask(face,mouth){this.want=[face,mouth]}
  tick(dt){const gape=['claw','hit'].includes(this.now)&&!this.f.calm?1:this.want[1];this.u.face.value+=(this.want[0]-this.u.face.value)*Math.min(1,dt*2.2);this.u.mouth.value+=(gape-this.u.mouth.value)*Math.min(1,dt*(gape?7:4));this.acc+=dt;this.t+=dt;if((this.wait-=dt)>0)return;const moving=this.now==='crawl'||this.t<this.seq.reduce((a,s)=>a+s[1],0);const d=Math.min(this.acc,.25);this.acc=0;
    // Uneven frames; now and then it simply stops, and then it is somewhere else
    this.wait=moving?.05+Math.random()*.05:Math.random()<.14?.35+Math.random()*.7:.07+Math.random()*.08;if(this.now==='crawl'&&!this.hold)this.phase+=d*13;this.set(moving)}
  set(moving){const p=this.pose(),R={},W={},P={},sc={},tmp=new V3(),dead=this.dying,twitch=!dead&&!moving&&Math.random()<.1?this.B[1+Math.floor(Math.random()*(this.B.length-1))].k:null;
    for(const q of this.B){const par=q.p&&R[q.p];sc[q.n]=(q.p?sc[q.p]:1)*q.grow;P[q.n]=q.p?q.off.clone().applyQuaternion(R[q.p]).multiplyScalar(sc[q.p]).add(P[q.p]):new V3();
      if(q.n==='Head'){R.Head=this.gaze(P.Head,R.Neck,dead);W.Head=R.Head.clone().multiply(q.q0);continue}
      const w=[...p[q.k]];if(q.right)w[0]*=-1;const j=dead?.01:.045;for(let i=0;i<3;i++)w[i]+=(Math.random()-.5)*j;if(twitch===q.k)for(let i=0;i<3;i++)w[i]+=(Math.random()-.5)*.55;
      if(this.now==='crawl'&&/arm|fore|thigh|shin/.test(q.k)){const front=/arm|fore/.test(q.k),ph=this.phase+(q.right===front?0:Math.PI)+(front?.4:0),s=Math.sin(ph),up=Math.max(0,Math.cos(ph));w[2]+=s*(q.k==='arm'||q.k==='thigh'?.75:.35);w[1]+=up*(q.k==='arm'||q.k==='thigh'?.35:.2)}
      if(this.reach&&q.n.startsWith(this.reach.side)&&/arm|fore|hand/.test(q.k)){const r=this.reach[q.k];for(let i=0;i<3;i++)w[i]=r[i]+(Math.random()-.5)*.03}
      const want=v(w),have=par?q.d0.clone().applyQuaternion(par):q.d0.clone();R[q.n]=new Q().setFromUnitVectors(have,want).multiply(par||new Q());W[q.n]=R[q.n].clone().multiply(q.q0)}
    let low=9;for(const n of TOUCH)if(!dead||n!=='Head')low=Math.min(low,P[n].y-REACH[n]/(this.f.size||1));this.up=-low+this.y;this.hip.position.copy(tmp.set(0,this.up,0)).applyMatrix4(this.hipInv);
    for(const q of this.B)q.bone.quaternion.copy(q.p?W[q.p].clone().invert().multiply(W[q.n]):this.pq.clone().invert().multiply(W[q.n]))}
  // The head turns to whatever it is listening to, however far round that is, and never travels: it arrives.
  gaze(at,neck,dead){if(dead||!this.track)return neck.clone().multiply(new Q().setFromEuler(new T.Euler(this.look[1]+(dead?.4:0),this.look[0],this.roll,'YXZ')));if(this.t>.1&&Math.random()<(this.still?0:.045)){this.roll=[0,.45,-.5,.95,-1.05,.2][Math.floor(Math.random()*6)];if(this.near)play('joints',.25)}
    const b=this.f.body,p=(eyes.at?eyes.at.clone():this.camera.position.clone());b.updateWorldMatrix(true,false);p.sub(b.localToWorld(at.clone().add(new V3(0,this.up||.9,0))));p.applyQuaternion(b.getWorldQuaternion(new Q()).invert());const yaw=Math.atan2(p.x,p.z),pitch=-Math.atan2(p.y,Math.hypot(p.x,p.z));return new Q().setFromEuler(new T.Euler(pitch,yaw,this.roll,'YXZ'))}
  // Something it has heard, given back
  say(V,chance=1){if(Math.random()<chance){V.pop(this.f.chest().add(new V3(0,.6,0)),SAID[Math.floor(Math.random()*SAID.length)],'echo');if(Math.random()<.5)play('rasp',.35)}}
}
