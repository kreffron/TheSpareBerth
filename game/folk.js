// Everybody else. The crowds and the smaller parts are dressed here, out of two bodies, a drawer of clothes and a few heads of hair,
// so that a street has a street’s worth of people on it. The cloth is cut by tools/folk.mjs.
import * as T from 'three';
let kit=null;const V3=T.Vector3,ss=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const lin=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},dyeing=h=>{const c=lin(h),g=c[0]*.3+c[1]*.55+c[2]*.15;return c.map(v=>(g+(v-g)*.78)*.86)};
const picture=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;ok(t)};i.onerror=no;i.src=u});
export async function open(){return kit??=(async()=>{const[j,m,f]=await Promise.all([fetch('assets/folk.json').then(r=>r.json()),picture('assets/folk-m.webp'),picture('assets/folk-f.webp')]),b=atob(j.data),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);j.buf=u.buffer;delete j.data;
  const mat=map=>{const m=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.62});m.userData.skin=true;return m};return kit={...j,skin:{m:mat(m),f:mat(f)},cloth:new T.MeshStandardMaterial({map:cloth(),vertexColors:true,roughness:.92,side:T.DoubleSide})}})().catch(e=>{kit=null;throw e})}
// Eight kinds of cloth on one bolt, each wrapping once round whoever’s wearing it: across is round the body, up is up
const PRINT={plain:0,knit:1,stripe:2,pin:3,plaid:4,button:5,dots:6,weave:7};
function cloth(){const S=256,H=512,c=document.createElement('canvas');c.width=S*4;c.height=H*2;const x=c.getContext('2d');let z=9;const R=()=>(z=z*16807%2147483647)/2147483647;for(let k=0;k<8;k++){const X=k%4*S,Y=(k>>2)*H;x.save();x.beginPath();x.rect(X,Y,S,H);x.clip();x.fillStyle='#fff';x.fillRect(X,Y,S,H);
    if(k){for(let i=0;i<900;i++){x.fillStyle=`rgba(${R()>.5?'255,255,255':'0,0,0'},.05)`;x.fillRect(X+R()*S,Y+R()*H,2+R()*9,1)}x.fillStyle='rgba(0,0,0,.1)';if(k!==6)for(const u of[.25,.75])x.fillRect(X+u*S,Y,1.5,H)}
    if(k===1)for(let i=0;i<48;i++){x.fillStyle='rgba(0,0,0,.13)';x.fillRect(X+i*S/48,Y,1.6,H);if(i<9){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(X,Y+H-i*3,S,1.4);x.fillRect(X,Y+i*3,S,1.4)}}
    if(k===2)for(let i=0;i<14;i++){x.fillStyle='rgba(20,24,40,.62)';x.fillRect(X,Y+i*H/14,S,H/34)}
    if(k===3)for(let i=0;i<40;i++){x.fillStyle='rgba(255,255,255,.0)';x.fillStyle='rgba(0,0,0,.26)';x.fillRect(X+i*S/40,Y,1.2,H)}
    if(k===4){for(let i=0;i<10;i++){x.fillStyle='rgba(20,16,30,.34)';x.fillRect(X+i*S/10,Y,S/26,H);x.fillStyle='rgba(120,20,20,.28)';x.fillRect(X+i*S/10+S/17,Y,2,H)}for(let i=0;i<18;i++){x.fillStyle='rgba(20,16,30,.34)';x.fillRect(X,Y+i*H/18,S,H/46);x.fillStyle='rgba(230,200,90,.3)';x.fillRect(X,Y+i*H/18+H/30,S,2)}}
    if(k===5){x.fillStyle='rgba(0,0,0,.24)';x.fillRect(X+S*.5+7,Y,1.8,H);x.fillRect(X+S*.5-6,Y,1,H);for(let i=0;i<7;i++){x.fillStyle='rgba(30,24,20,.8)';x.beginPath();x.arc(X+S*.5+1,Y+H*(.1+i*.125),2.6,0,7);x.fill()}x.strokeStyle='rgba(0,0,0,.3)';for(const u of[.57,.35]){x.strokeRect(X+S*u,Y+H*.3,S*.08,H*.1)}}
    if(k===6)for(let j=0;j<20;j++)for(let i=0;i<14;i++){x.fillStyle='rgba(255,250,235,.0)';x.fillStyle='rgba(20,20,40,.42)';x.beginPath();x.arc(X+(i+(j%2)/2)*S/14,Y+j*H/20,2.5,0,7);x.fill()}
    if(k===7)for(let j=0;j<96;j++)for(let i=0;i<48;i++)if((i+j)%2){x.fillStyle=`rgba(0,0,0,${.06+R()*.16})`;x.fillRect(X+i*S/48,Y+j*H/96,S/48,H/96)}x.restore()}
  const t=new T.CanvasTexture(c);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
// ---------- proportions ----------
// Heights and widths as shares of the model: leg, torso, arm, head; sw shoulders, hip; th limbs; fat; jaw, long: the face
export const BUILD={man:{leg:.97,torso:.97,arm:.95,head:1.05,sw:.85,hip:.93,th:.82,fat:0},woman:{leg:.98,torso:.98,arm:.97,head:1.06,sw:.95,hip:.94,th:.9,fat:0},teen:{leg:.92,torso:.88,arm:.88,head:1.04,sw:.8,hip:.86,th:.74,fat:0},child:{leg:.665,torso:.71,arm:.66,head:1.04,sw:.7,hip:.66,th:.68,fat:.1,jaw:.06,long:.92,flat:1},small:{leg:.53,torso:.61,arm:.55,head:1.0,sw:.62,hip:.6,th:.63,fat:.2,jaw:.08,long:.9,flat:1}};
// Move any point of the body, joints included, to where it is on somebody of another shape
function shaper(J,s){const hip=J.Hips[1],nk=J.Neck[1],hd=J.Head,A=J.LeftArm,H=J.LeftHand,E=J.LeftForeArm,F=J.LeftFoot,L=J.LeftUpLeg,fat=s.fat||0,jaw=s.jaw||0,long=s.long||1,D=s.deep||mix(1,s.sw,.55),base=hip*s.leg,Yn=base+(nk-hip)*s.torso;
  return(p,ring=false)=>{const[x,y,z]=p,ax=Math.abs(x),sg=Math.max(-1,Math.min(1,x/.04));
    let Y=y<hip?y*s.leg:y<nk?base+(y-hip)*s.torso:Yn+(y-nk)*s.head;
    // trunk
    const t=ss(y,hip+.02,nk-.12),bell=Math.exp(-(((y-hip-.13)/.17)**2))*fat,wx=mix(s.hip,s.sw,t)*(1+bell*.42);let X=x*wx,Z0=s.flat&&z>.05?.05+(z-.05)*mix(1,.3,ss(y,nk-.42,nk-.32)*ss(y,nk-.02,nk-.1)):z,Z=(Z0+.02)*mix(mix(1,s.hip,.6),D,t)*(1+bell*(z>0?.95:.35))-.02;
    // legs
    if(!ring&&y<hip-.02){const k=ss(y,hip-.02,hip-.16),lx=mix(L[0],F[0],ss(y,hip,F[1])),thick=s.th*(1+fat*.34*ss(y,F[1],hip)),fx=sg*lx*s.hip+(x-sg*lx)*thick,fz=z*mix(thick,mix(s.leg,s.th,.5)+.06,ss(y,F[1]+.05,F[1]-.03));X=mix(X,fx,k);Z=mix(Z,fz,k)}else if(ring&&y<hip)Z=z*mix(1,s.hip,.8);
    // arms
    const a=ss(ax,A[0]-.045,A[0]+.035)*ss(y,A[1]-.22,A[1]-.12);if(a>0&&!ring){const u=Math.min(1,Math.max(0,(ax-A[0])/(H[0]-A[0]))),yc=mix(A[1],H[1],u),zc=mix(A[2],H[2],u),hand=ss(ax,H[0]-.03,H[0]+.02),thick=mix(s.th*mix(.88,1,ss(u,0,.4))*(1+fat*.4*(1-u)),mix(s.arm,s.head,.35),hand),Ya=base+(A[1]-hip)*s.torso;X=mix(X,Math.sign(x)*(A[0]*s.sw+(ax-A[0])*mix(s.arm,s.arm,hand)),a);Y=mix(Y,Ya+(yc-A[1])*s.arm+(y-yc)*thick,a);Z=mix(Z,A[2]*D+(z-zc)*thick,a)}
    // head: all of a piece, with a chin of its own
    const h=ss(y,nk-.015,nk+.05)*(ax<.2?1:0);if(h>0){const low=ss(y,hd[1]+.075,hd[1]-.02)*ss(z,-.02,.05),e=Yn+(hd[1]-nk)*s.head;const neck=1-.1*Math.exp(-(((y-nk-.045)/.045)**2));X=mix(X,x*s.head*neck*(s.wide||1)*(1-jaw*low),h);Z=mix(Z,hd[2]*D+(z-hd[2])*s.head,h);Y=mix(Y,e+(y-hd[1])*s.head*mix(1,long,ss(y,hd[1]+.1,hd[1]-.01)),h)}
    // the neck’s as thick as the shoulders under it need
    return[X,Y,Z]}}
// what a garment covers up, so that nothing underneath has to be carried about
const HIDES={tee:['torso'],shirt:['torso','upperarm','forearm'],jacket:['torso','upperarm','forearm'],trousers:['thigh','calf'],leggings:['thigh','calf'],shoes:['foot'],boots:['foot'],longskirt:['thigh']},RING=new Set(['skirt','longskirt','coattail','tunictail','apron','belt']),PARTS=['head','torso','upperarm','forearm','hand','thigh','calf','foot'];
const PAR={Hips:null,Spine:'Hips',Spine1:'Spine',Spine2:'Spine1',Neck:'Spine2',Head:'Neck'};for(const s of['Left','Right']){Object.assign(PAR,{[s+'Shoulder']:'Spine2',[s+'Arm']:s+'Shoulder',[s+'ForeArm']:s+'Arm',[s+'Hand']:s+'ForeArm',[s+'UpLeg']:'Hips',[s+'Leg']:s+'UpLeg',[s+'Foot']:s+'Leg',[s+'ToeBase']:s+'Foot'});for(const f of['Thumb','Index','Middle','Ring','Pinky']){PAR[s+'Hand'+f+1]=s+'Hand';PAR[s+'Hand'+f+2]=s+'Hand'+f+1}}
// r: {sex, build, skin, hair, dye, brow, beard, wear:[[garment, color, print]…]}
export function dress(name,r){const K=kit,Q=r.body||r.sex,B=K.sex[Q],J=B.joints,s={...BUILD[r.build||(r.sex==='m'?'man':'woman')],...r.shape},go=shaper(J,s),skin=lin(r.skin),dye=lin(r.dye??0x2a1c14),wear=[...r.wear],hide=new Set(wear.flatMap(w=>HIDES[w[0]]||[]));if(!wear.some(w=>/tee|shirt|jacket/.test(w[0])))hide.delete('torso');
  // Layers. Whatever goes under something else is trimmed back to where it still shows, so that nothing pokes through
  const has=re=>wear.some(w=>re.test(w[0])),hipY=J.Hips[1],kn=J.LeftLeg[1],skirt=has(/skirt$/),tuck=r.tuck||skirt,low=has(/^jacket/)?hipY-.065:has(/^vest/)?hipY-.02:has(/^(tee|shirt)/)&&!tuck?hipY-.035:9;
  // (each says how far inside the line a point is; whatever’s outside is cut off)
  const A0=J.LeftArm[0],up=J.Neck[1],mx=Math.max,mn=Math.min,ab=Math.abs,front=(x,y,z,w)=>mn(w-ab(x),z*2,y-hipY+.04);
  const under=g=>g==='leggings'&&skirt?(x,y)=>kn+(has(/^longskirt/)?-.1:.1)-y:/^(trousers|shorts|leggings)$/.test(g)?low===9?null:(x,y)=>low+.03-y:/^(tee|shirt)$/.test(g)?tuck||has(/^(jacket|vest)/)?(x,y,z)=>mn(tuck?y-hipY-.085:1,has(/^jacket/)?mx(front(x,y,z,.105),mn(y-up+.005,.09-ab(x)),ab(x)-J.LeftHand[0]+.045):has(/^vest/)?mx(front(x,y,z,.014+.052*ss(y,hipY+.18,up-.03)),mn(y-up-.005,.09-ab(x)),mn(ab(x)-A0+.008,y-hipY-.27)):1):null:g==='jacket'&&has(/^coattail/)?(x,y)=>y-hipY+.012:null;
  const bare=p=>p==='thigh'&&has(/^shorts/)?(x,y)=>kn+.13-y:p==='upperarm'&&has(/^tee/)?x=>ab(x)-A0-.1:null;
  const make=(list,mat)=>{const P=[],N=[],C=[],U=[],SI=[],SW=[],I=[];
    for(const{m,c,ring,print,fix,on}of list){const o=P.length/3,p=new Int16Array(K.buf,m.p,m.n*3),nr=new Int8Array(K.buf,m.nr,m.n*4),j=new Uint8Array(K.buf,m.j,m.n*4),w=new Uint8Array(K.buf,m.w,m.n*4),cc=new Uint8Array(K.buf,m.c,m.n*4),uv=new Uint16Array(K.buf,m.uv,m.n*2),ix=new Uint16Array(K.buf,m.i,m.t),X=(print||0)%4,Y=(print||0)>>2,F=[];
      for(let i=0;i<m.n;i++){const r=[p[i*3]/1e4,p[i*3+1]/1e4,p[i*3+2]/1e4];if(on)F.push(on(...r));P.push(...go(fix?fix(r):r,ring));for(let e=0;e<3;e++){N.push(nr[i*4+e]/127);C.push(cc[i*4+e]/255*c[e])}const u=uv[i*2]/65535,v=uv[i*2+1]/65535;if(print===undefined)U.push(u,v);else U.push((X+.012+u*.976)/4,(Y+.012+(1-v)*.976)/2);for(let e=0;e<4;e++){SI.push(j[i*4+e]);SW.push(w[i*4+e]/255)}}
      if(!on){for(let i=0;i<m.t;i++)I.push(ix[i]+o);continue}
      // cut along the line, with new points where it crosses. They hang from whichever bones the kept side does.
      const mid=new Map(),cross=(a,b)=>{if(F[a]<=0)[a,b]=[b,a];const k=a*65536+b;let i=mid.get(k);if(i===undefined){const t=F[a]/(F[a]-F[b]),q=a+o,r=b+o;i=P.length/3;mid.set(k,i);for(const[L,n]of[[P,3],[N,3],[C,3],[U,2]])for(let e=0;e<n;e++)L.push(L[q*n+e]+(L[r*n+e]-L[q*n+e])*t);for(let e=0;e<4;e++){SI.push(SI[q*4+e]);SW.push(SW[q*4+e])}}return i};
      for(let i=0;i<m.t;i+=3){const T=[ix[i],ix[i+1],ix[i+2]],g=[];for(let k=0;k<3;k++){const a=T[k],b=T[(k+1)%3];if(F[a]>0)g.push(a+o);if(F[a]>0!==F[b]>0)g.push(cross(a,b))}for(let k=2;k<g.length;k++)I.push(g[0],g[k-1],g[k])}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('skinIndex',new T.Uint8BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));g.setIndex(I);return new T.SkinnedMesh(g,mat)};
  if(tuck&&!skirt&&!has(/^(belt|jacket|vest)/))wear.push(['belt',0x2c2018]);const flesh=PARTS.filter(p=>!hide.has(p)).map(p=>({m:B[p],c:skin,on:bare(p)})),rest=[{m:B.eyes,c:r.eyes?lin(r.eyes).map(v=>.35+v*1.6):[1,1,1],print:0},{m:B.brows,c:lin(r.brow??r.dye??0x2a1c14),print:0,fix:([x,y,z])=>[x,y+(.032-Math.abs(x))*(r.mood??(s.flat?.2:.1)),z]}];
  for(const[g,c,pr='plain']of wear)if(B[g]&&!(g==='belt'&&has(/^jacket/)))rest.push({m:B[g],c:dyeing(c),ring:RING.has(g),print:PRINT[pr],on:under(g),fix:tuck&&/^(tee|shirt)$/.test(g)?([x,y,z])=>{const k=1-.075*ss(y,hipY+.24,hipY+.09)*(ab(x)<A0?1:0);return[x*k,y,z*k]}:/^apron/.test(g)&&skirt?([x,y,z])=>{const d=mx(0,hipY+.13-y);return[x*(1+.5*d),y,z*(1+.75*d)]}:null});
  // hair was made for one head or the other, and has to be let out a little for its neighbor
  const fit=h=>{const own=/buns|long|shortf/.test(h)?'f':'m';const a=K.sex[own],d=B.top-a.top,k=Q===own?1.012:own==='f'?1.05:.985,y0=a.joints.Head[1]+.06,z0=a.joints.Head[2]+.03;return([x,y,z])=>[x*k,y0+(y-y0)*k+d,z0+(z-z0)*k+(J.Head[2]-a.joints.Head[2])]};
  for(const h of[r.hair,r.beard?'beard':null])if(h&&K.hair[h])rest.push({m:K.hair[h],c:h==='beard'?lin(r.beard===true?(r.dye??0x2a1c14):r.beard):dye,print:0,fix:fit(h)});
  const a=make(flesh,K.skin[Q]),b=make(rest,K.cloth),bones={},W={};for(const n of K.bones){const o=bones[n]=new T.Bone();o.name=n;W[n]=new V3(...go(J[n]||J.Head))}const root=new T.Group();for(const n of K.bones){const p=PAR[n];bones[n].position.copy(W[n]);if(p){bones[n].position.sub(W[p]);bones[p].add(bones[n])}else root.add(bones[n])}root.name='folk';root.updateMatrixWorld(true);
  const sk=new T.Skeleton(K.bones.map(n=>bones[n]));for(const m of[a,b]){m.name=name;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;root.add(m);m.bind(sk,new T.Matrix4())}return{scene:root,animations:[],folk:r,high:go([0,B.top,0])[1]}}
