// Walking and running, worked out for each body from its own bones. The hip, knee and foot curves are the ordinary ones
// measured on people; the feet are then pinned to the floor for as long as they are on it, so they can't slide.
import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),RAD=Math.PI/180,TAU=Math.PI*2;
const turn=(a,d)=>Q().setFromAxisAngle(a,d*RAD),from=(a,b)=>Q().setFromUnitVectors(a,b);
// One full cycle from the left heel coming down, every twentieth of the way, in degrees. pitch is the foot, toes up.
const WALK={v:1.35,d:1.08,st:.61,
 hip:[21,20,17,13,9,5,1,-3,-6,-9,-11,-9,-4,3,10,16,20,22,22,21],knee:[4,11,16,18,17,14,10,7,6,7,12,22,37,53,62,60,49,33,16,5],pitch:[19,7,0,0,0,0,0,0,-3,-9,-19,-34,-53,-62,-55,-40,-22,-4,11,19],
 bob:.021,peak:.32,sway:.019,wide:.075,lean:2,tilt:2,list:2,twist:4.5,chest:5,arm:[-17,15],elbow:[12,28],out:8,cross:.12,lift:.02,toe:7};
const BRISK={...WALK,v:1.95,d:.93,st:.585,
 hip:[27,25,20,14,8,3,-2,-6,-10,-13,-13,-9,0,10,19,25,28,29,29,28],knee:[5,15,21,21,18,13,8,6,6,8,15,28,45,61,68,64,51,33,16,6],pitch:[23,9,0,0,0,0,0,-1,-6,-14,-27,-44,-62,-68,-58,-40,-20,0,15,23],
 bob:.03,sway:.014,wide:.06,lean:4,tilt:3,list:2.5,twist:7,chest:8,arm:[-29,24],elbow:[18,46],cross:.16};
const JOG={v:3.1,d:.74,st:.4,
 hip:[28,27,22,14,5,-3,-8,-10,-8,-3,4,13,22,30,35,37,36,33,31,29],knee:[13,27,38,42,39,31,22,20,31,52,71,82,84,78,67,51,35,21,12,10],pitch:[6,1,0,0,-3,-13,-29,-48,-64,-76,-82,-80,-72,-59,-43,-26,-11,0,6,8],
 bob:.036,low:.19,sway:.008,wide:.05,lean:6,tilt:5,list:3,twist:7,chest:13,arm:[-34,10],elbow:[84,90],out:12,cross:.1,lift:.03,toe:5};
const RUN={...JOG,v:4.6,d:.69,st:.33,
 hip:[36,31,18,4,-6,-11,-11,-6,1,9,18,28,37,44,48,48,45,42,39,37],knee:[17,33,42,40,30,20,20,38,64,87,101,105,101,91,75,55,36,22,14,12],pitch:[5,0,0,-3,-16,-37,-60,-80,-93,-98,-97,-90,-77,-60,-41,-23,-8,2,7,8],
 bob:.036,low:.16,wide:.045,lean:13,tilt:7,list:3.5,twist:9,chest:15,arm:[-46,14],elbow:[88,92],cross:.08};
const SPRINT={...JOG,v:6.6,d:.6,st:.27,
 hip:[42,30,11,-5,-14,-18,-15,-7,3,15,29,43,55,63,66,64,58,51,46,43],knee:[21,34,35,25,17,20,40,68,95,114,123,122,113,97,77,55,37,25,18,17],pitch:[-1,-2,-5,-17,-40,-66,-88,-104,-113,-114,-106,-91,-71,-50,-31,-16,-6,0,2,1],
 bob:.028,low:.13,wide:.035,lean:17,tilt:10,list:3.5,twist:11,chest:18,arm:[-60,30],elbow:[84,90],cross:.05,out:13};
export const KIND={walk:WALK,brisk:BRISK,jog:JOG,run:RUN,sprint:SPRINT};
export const which=v=>v<1.65?'walk':v<2.5?'brisk':v<3.8?'jog':v<5.6?'run':'sprint';
// round and round, with no corner where the list begins again
const at=(l,p)=>{const n=l.length,f=((p%1)+1)%1*n,i=Math.floor(f),t=f-i,g=k=>l[(i+k+n)%n],a=g(-1),b=g(0),c=g(1),d=g(2);return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))};
const own=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return k=>{h=Math.imul(h^(h>>>13)^k*977,1540483477);return((h>>>0)%1000)/500-1}};
// Ways of walking recorded from a real person (the 100STYLE set), one average stride each. A turn for each of these bones, twenty to a stride.
const UP=['Hips','Spine','Spine1','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand'],REAL={};
export function learn(j){for(const k in j){const c=j[k],b=atob(c.q),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const a=new Int16Array(u.buffer);REAL[k]={...WALK,...c,st:c.v>1.4?.58:.62,q:Array.from({length:20},(_,f)=>UP.map((_,n)=>Q().fromArray(a,(f*UP.length+n)*4).normalize()))}}}
export const natural=m=>REAL[m]?.v;
const real=(g,p,n)=>{const f=((p%1)+1)%1*20,i=Math.floor(f);return g.q[i%20][n].clone().slerp(g.q[(i+1)%20][n],f-i)};
// How somebody goes about it: everyone is a little different, and some people more than a little
const MANNER={old:{hip:.72,knee:.9,lean:13,arm:.55,chest:.5,v:.78,crouch:.985,elbow:14,slow:1.06},child:{hip:1.05,arm:1.25,bob:1.35,sway:1.2,slow:.86},heavy:{hip:.95,arm:.75,sway:1.7,wide:1.5,bob:.9,out:9,chest:1.1},proud:{lean:-4,arm:1.05,chest:1.15,out:3},hurried:{lean:4,hip:1.05,slow:.94,arm:1.15}};

export function measure(root,h0){root.updateMatrixWorld(true);const g=n=>root.getObjectByName(n),wp=o=>o.getWorldPosition(V(0,0,0)),a17=!g('LeftUpLeg'),n=a17?{h:'Hips',u:'UpperLeg_L',k:'LowerLeg_L',f:'Foot_L'}:{h:'Hips',u:'LeftUpLeg',k:'LeftLeg',f:'LeftFoot',t:'LeftToeBase'};
  const H=wp(g(n.h)),U=wp(g(n.u)),K=wp(g(n.k)),F=wp(g(n.f)),toe=n.t&&g(n.t)?wp(g(n.t)):null,h=H.y,ball=toe?Math.hypot(toe.x-F.x,toe.z-F.z):F.y*1.35;
  return{h,unit:h0/h,hx:Math.abs(U.x-H.x),hy:U.y-H.y,hz:U.z-H.z,a:U.distanceTo(K),b:K.distanceTo(F),ankle:F.y,ball,toe:!!toe,a17,U,K,F,T:toe}}

export function stride(kind,m,name='',manner){
  const G=/^(walk|brisk)$/.test(kind)?REAL[manner]:null,c={...(G||KIND[kind])},r=own(name),M=G?{}:MANNER[manner]||{},one=(k,by)=>1+r(k)*by,h=m.h,L=m.a+m.b,fast=KIND[kind].st<.5;
  const hip=k=>at(c.hip,k)*(M.hip||1)*one(1,.04),kne=k=>at(c.knee,k)*(M.knee||1),wide=c.wide*(M.wide||1)*one(2,.2)*h,bob=c.bob*(M.bob||1)*one(3,.15)*h,sway=c.sway*(M.sway||1)*one(4,.25)*h;
  const lean=c.lean+(M.lean||0)+r(5)*1.6,arm=(M.arm||1)*one(6,.2),chest=c.chest*(M.chest||1)*one(7,.2),out=c.out+(M.out||0)+r(8)*1.5,elb=(M.elbow||0)+r(9)*5,twist=c.twist*one(10,.2),list=c.list*one(11,.25),toeOut=c.toe+r(12)*3;
  const d=c.d*Math.sqrt(h/.95)*(M.slow||1)*(G?one(13,.06):1),S=c.v*(M.v||1)*Math.sqrt(h/.95)*d,st=c.st,N=32;
  const pr=p=>G?real(G,p,0):turn(Y,twist*Math.cos(TAU*(p-(fast?.02:.08)))*-1).multiply(turn(Z,(fast?-1:-1)*list*Math.sin(TAU*(p-(fast?.02:.03))))).multiply(turn(X,c.tilt));
  const high=p=>fast?-Math.cos(2*TAU*(p-c.low)):Math.cos(2*TAU*(p-c.peak)),px=p=>sway*Math.cos(TAU*(p-(fast?c.low:.3)));
  const joint=(p,s,y0)=>V(s*m.hx,m.hy,m.hz).applyQuaternion(pr(p)).add(V(px(p),y0+bob*high(p),0));
  // where the ankle is while the foot is down: it rolls over the heel, then the ball
  const heel=-m.ankle*.42,ball=m.ball,down=q=>{const a=at(c.pitch,q)*RAD,z=a>0?heel:ball,cz=Math.cos(a),sz=Math.sin(a),oz=-z,oy=m.ankle;return{z:z+oz*cz-oy*sz,y:-0+oz*sz+oy*cz}};
  const swing=q=>{const t=hip(q)*RAD,s=t-kne(q)*RAD;return{z:m.a*Math.sin(t)+m.b*Math.sin(s),y:-(m.a*Math.cos(t)+m.b*Math.cos(s))}};
  // the foot comes down where the curves would have put it, averaged over the time it's down
  let z0=0,n=0;for(let i=0;i<=20;i++){const q=st*i/20;z0+=swing(q).z+m.hz-(down(q).z-S*q);n++}z0/=n;
  const stand=q=>{const k=down(q);return{z:z0+k.z-S*q,y:k.y}};
  // the hips ride as high as the straightest leg allows
  let y0=0;n=0;for(let i=2;i<=14;i++){const q=st*i/20,k=kne(q)*RAD,want=Math.sqrt(m.a**2+m.b**2+2*m.a*m.b*Math.cos(k)),f=stand(q),dz=f.z-m.hz;y0+=f.y+Math.sqrt(Math.max(.01,want*want-dz*dz-wide*wide*.1))-m.hy-bob*high(q);n++}y0/=n;
  const crouch=.996*(M.crouch||1);for(let g=0;g<60;g++){let ok=true;for(let i=0;i<=20&&ok;i++){const q=st*i/20,f=stand(q),J=joint(q,1,y0);if(Math.hypot(f.y-J.y,f.z-J.z,wide-J.x)>L*crouch)ok=false}if(ok)break;y0-=.0025*h}
  // through the air: the curves again, eased into where the foot left and where it lands
  const free=q=>{const f=swing(q),J=joint(q,1,y0);return{z:f.z+J.z,y:f.y+J.y}},dif=(f,q)=>{const e=.004,a=f(q-e),b=f(q+e);return{z:(b.z-a.z)/(2*e),y:(b.y-a.y)/(2*e)}};
  const A=stand(st),B=stand(0),fa=free(st),fb=free(1),da=dif(stand,st-.005),db=dif(stand,.005),ga=dif(free,st),gb=dif(free,1),W=1-st;
  const fly=q=>{const t=(q-st)/W,m0=fast?.4:.8,u=Math.min(1,t/m0),w=Math.max(0,1-(1-t)/m0),h0=2*u**3-3*u*u+1,h1=(u**3-2*u*u+u)*m0,h2=3*w*w-2*w**3,h3=(w**3-w*w)*m0,f=free(q),o={};for(const k of['z','y'])o[k]=f[k]+h0*(A[k]-fa[k])+h1*W*(da[k]-ga[k])+h2*(B[k]-fb[k])+h3*W*(db[k]-gb[k])*(fast?.4:1);
    const a=at(c.pitch,q)*RAD,least=Math.min((ball)*Math.sin(a)-m.ankle*Math.cos(a),heel*Math.sin(a)-m.ankle*Math.cos(a)),clear=c.lift*h*Math.sin(Math.PI*t)**.7;o.y=Math.max(o.y,-least+clear);return o};
  const foot=q=>{q=((q%1)+1)%1;return q<=st?stand(q):fly(q)};
  const frames=[];for(let i=0;i<=N;i++){const p=i/N,R={},hipQ=pr(p),P=V(px(p),y0+bob*high(p),0);R.Hips=hipQ;
    for(let[s,k,q]of[["Left",1,p],['Right',-1,p+.5]]){q=((q%1)+1)%1;const f=foot(q),J=V(k*m.hx,m.hy,m.hz).applyQuaternion(hipQ).add(P),in_=q<=st?wide:wide+.012*h*Math.sin(Math.PI*(q-st)/W),a=V(k*in_,f.y,f.z),D=a.clone().sub(J);let l=D.length();const mx=L*.9985;if(l>mx)l=mx;D.normalize();
      const ca=(m.a*m.a+l*l-m.b*m.b)/(2*m.a*l),sa=Math.sqrt(Math.max(0,1-ca*ca)),fw=V(k*.1,0,1);fw.addScaledVector(D,-fw.dot(D)).normalize();const K=J.clone().addScaledVector(D,m.a*ca).addScaledVector(fw,m.a*sa),An=J.clone().addScaledVector(D,l);
      const seg=(u,w)=>{const y=u.clone().sub(w).normalize(),x=V(0,0,0).crossVectors(y,fw).normalize(),z=V(0,0,0).crossVectors(x,y);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
      const pitch=at(c.pitch,q);R[s+'UpLeg']=seg(J,K);R[s+'Leg']=seg(K,An);R[s+'Foot']=turn(Y,k*toeOut).multiply(turn(X,-pitch));
      const bend=q<=st+.04?Math.max(0,-pitch)*.92*(q>st?1-(q-st)/.04:1):0;R[s+'ToeBase']=R[s+'Foot'].clone().multiply(turn(X,-Math.min(48,bend)))}
    // the back: leaning, and turning the other way from the hips
    const ch=chest*Math.cos(TAU*(p-.04)),roll=-list*.35*Math.sin(TAU*(p-.03))*-1,sp=k=>turn(Y,twist*-Math.cos(TAU*(p-.02))*(1-k)+ch*k).multiply(turn(Z,roll*k)).multiply(turn(X,c.tilt*(1-k)+lean*k+(fast?1.2:.6)*k*Math.sin(2*TAU*(p-.1))));
    R.Spine=sp(.3);R.Spine1=sp(.65);R.Spine2=sp(1);R.Neck=turn(Y,ch*.35).multiply(turn(X,lean*.55));R.Head=turn(Y,ch*.08).multiply(turn(X,lean*(M===MANNER.old?.45:.18)+(fast?1:.5)*Math.sin(2*TAU*(p-.05))));
    for(const[s,k,o]of[['Left',1,0],['Right',-1,.5]]){const w=-Math.cos(TAU*(p-.03-o)),u=w*.5+.5,lo=c.arm[0]*arm,hi=c.arm[1]*arm,sh=lo+(hi-lo)*u,late=.5-.5*Math.cos(TAU*(p-(fast?.03:.07)-o)),el=c.elbow[0]+(c.elbow[1]-c.elbow[0])*late+elb;
      R[s+'Shoulder']=R.Spine2.clone().multiply(turn(Y,-k*(fast?5:2)*w));const a=sh*RAD,e=(sh+el)*RAD,ou=Math.sin(out*RAD),inn=c.cross*(fast?.45+.55*u:u);
      const up=V(k*ou,-Math.cos(a),Math.sin(a)).normalize(),fo=V(k*(ou*.9-inn),-Math.cos(e),Math.sin(e)).normalize();
      const pose=(f,palm)=>{const F=f.clone(),Pn=palm.clone();Pn.addScaledVector(F,-Pn.dot(F)).normalize();const x=F.clone().multiplyScalar(k),y=Pn.negate(),z=V(0,0,0).crossVectors(x,y);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
      // arms hang from the shoulders, which lean and turn, but they swing under gravity
      const C=turn(Y,ch*.85).multiply(turn(X,lean*.35)),pn=V(-k,0,-.35);
      R[s+'Arm']=C.clone().multiply(pose(up,pn));R[s+'ForeArm']=C.clone().multiply(pose(fo,V(-k,-.1,-.25)));R[s+'Hand']=C.clone().multiply(pose(fo.clone().add(V(-k*.08,0,fast?.05:.02)).normalize(),V(-k,-.1,-.25)))}
    if(G)UP.forEach((n,i)=>{if(i)R[n]=real(G,p,i)});
    frames.push({P,R})}
  return{d,speed:S/d,frames,N,st,dbg:{free,fly,stand,z0,y0}}}

// Put the turns onto the bones of one body
const PAR={Spine:'Hips',Spine1:'Spine',Spine2:'Spine1',Neck:'Spine2',Head:'Neck'};for(const s of['Left','Right'])Object.assign(PAR,{[s+'Shoulder']:'Spine2',[s+'Arm']:s+'Shoulder',[s+'ForeArm']:s+'Arm',[s+'Hand']:s+'ForeArm',[s+'UpLeg']:'Hips',[s+'Leg']:s+'UpLeg',[s+'Foot']:s+'Leg',[s+'ToeBase']:s+'Foot'});
export function clipFor(root,h0,kind,name,manner){const m=measure(root,h0),g=stride(kind,m,name,manner),q=o=>o.getWorldQuaternion(Q()),wp=o=>o.getWorldPosition(V(0,0,0)),find=n=>root.getObjectByName(n),times=g.frames.map((_,i)=>g.d*i/g.N),tracks=[];
  const hv=new Float32Array(g.frames.length*3);g.frames.forEach((f,i)=>{hv[i*3]=f.P.x*m.unit;hv[i*3+1]=f.P.y*m.unit;hv[i*3+2]=f.P.z*m.unit});tracks.push(new T.VectorKeyframeTrack('Hips.position',times,hv));
  if(m.a17){const map={Hips:'Hips',Spine:'Spine',Chest:'Spine2',Neck:'Neck',Head:'Head'},par={Spine:'Hips',Chest:'Spine',Neck:'Chest',Head:'Neck'},post={};
    for(const[s,p,k]of[['L','Left',1],['R','Right',-1]]){Object.assign(map,{['UpperArm_'+s]:p+'Arm',['LowerArm_'+s]:p+'ForeArm',['Hand_'+s]:p+'Hand',['UpperLeg_'+s]:p+'UpLeg',['LowerLeg_'+s]:p+'Leg',['Foot_'+s]:p+'Foot'});Object.assign(par,{['UpperArm_'+s]:'Chest',['LowerArm_'+s]:'UpperArm_'+s,['Hand_'+s]:'LowerArm_'+s,['UpperLeg_'+s]:'Hips',['LowerLeg_'+s]:'UpperLeg_'+s,['Foot_'+s]:'LowerLeg_'+s});const n=(x,y,z)=>V(x,y,z).normalize();post['UpperArm_'+s]=from(n(.2*k,-.23,0),n(k,0,0));post['LowerArm_'+s]=post['Hand_'+s]=from(n(.17*k,-.2,0),n(k,0,0));
      const U=wp(find('UpperLeg_'+s)),K=wp(find('LowerLeg_'+s)),F=wp(find('Foot_'+s)),dn=V(0,-1,0);post['UpperLeg_'+s]=from(K.clone().sub(U).normalize(),dn);post['LowerLeg_'+s]=from(F.clone().sub(K).normalize(),dn)}
    const W=(f,n)=>{const w=f.R[map[n]].clone();return post[n]?w.multiply(post[n]):w};
    for(const n in map){const v=new Float32Array(g.frames.length*4);g.frames.forEach((f,i)=>{const w=W(f,n);(par[n]?W(f,par[n]).invert().multiply(w):w).toArray(v,i*4)});tracks.push(new T.QuaternionKeyframeTrack(n+'.quaternion',times,v))}
    return{clip:new T.AnimationClip(kind,g.d,tracks),speed:g.speed,st:g.st}}
  const A={},rest={};for(const n of['Hips',...Object.keys(PAR)]){const o=find(n);if(o)rest[n]=q(o)}
  for(const[s,k]of[['Left',1],['Right',-1]]){const dir=(a,b)=>wp(find(b)).sub(wp(find(a))).normalize(),dn=V(0,-1,0);A[s+'Arm']=from(dir(s+'Arm',s+'ForeArm'),V(k,0,0));A[s+'ForeArm']=A[s+'Hand']=from(dir(s+'ForeArm',s+'Hand'),V(k,0,0));A[s+'UpLeg']=from(dir(s+'UpLeg',s+'Leg'),dn);A[s+'Leg']=from(dir(s+'Leg',s+'Foot'),dn);
    if(find(s+'ToeBase')){const t=dir(s+'Foot',s+'ToeBase');A[s+'Foot']=A[s+'ToeBase']=turn(Y,-Math.atan2(t.x,t.z)/RAD)}}
  const full=n=>(A[n]?.clone()||Q()).multiply(rest[n]);
  for(const n in rest){let p=PAR[n];while(p&&!rest[p])p=PAR[p];const post=full(n),top=p?null:q(find(n).parent).invert(),pf=p&&full(p),v=new Float32Array(g.frames.length*4);
    g.frames.forEach((f,i)=>{const w=f.R[n].clone().multiply(post);(p?f.R[p].clone().multiply(pf).invert():top.clone()).multiply(w).toArray(v,i*4)});tracks.push(new T.QuaternionKeyframeTrack(n+'.quaternion',times,v))}
  return{clip:new T.AnimationClip(kind,g.d,tracks),speed:g.speed,st:g.st}}
