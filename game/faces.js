// Faces that move. The models came with none: this adds enough corners round the eyes and the mouth for them to bend, cuts a line
// where the lips meet, and moves it all by the measurements in assets/faces.json (tools/faces/ finds those, by looking).
import * as T from 'three';
let F=null;export const load=async()=>{F??=await fetch('assets/faces.json').then(r=>r.json()).catch(()=>({}))};
export const has=f=>!!F?.[f];
const lineY=(M,x)=>{const u=(x-M.xm)/M.w;return M.y+(u<0?M.l:M.r)*Math.min(u*u,1.3)};
function measure(q){const[ax,ay,bx,by,cx,cy,top,bot,z]=q.m,w=(bx-ax)/2,xm=(ax+bx)/2,fw=q.w;return{xm,w,y:cy,l:ay-cy,r:by-cy,top,bot,z,d:w*.085,chin:q.chin[1],fw,e:q.e,b:q.b}}
// ---------- more corners ----------
function build(g,M){const A=g.attributes,names=Object.keys(A),src={},size={};let n=A.position.count;for(const k of names){const a=A[k];size[k]=a.itemSize;const o=src[k]=[];for(let i=0;i<n;i++)for(let j=0;j<a.itemSize;j++)o.push(a.getComponent(i,j))}
  let I=g.index?Array.from(g.index.array):Array.from({length:n},(_,i)=>i);const P=src.position,X=i=>P[i*3],Yy=i=>P[i*3+1],Z=i=>P[i*3+2];
  // The two sides of a join in the skin are different corners in the same spot: they have to go on agreeing with each other, or the face comes apart when the head turns
  const S=new Float32Array(n*3),smooth=[];{const at=new Map(),N=src.normal;for(let i=0;i<n;i++){const k=Math.round(X(i)*2e4)+','+Math.round(Yy(i)*2e4)+','+Math.round(Z(i)*2e4);(at.get(k)||at.set(k,[]).get(k)).push(i)}if(N){const O=N.slice();for(const l of at.values()){let x=0,y=0,z=0;for(const i of l){x+=O[i*3];y+=O[i*3+1];z+=O[i*3+2]}const q=Math.hypot(x,y,z)||1;for(const i of l){S.set([x/q,y/q,z/q],i*3);let a=0,b=0,c=0;for(const k of l)if(O[i*3]*O[k*3]+O[i*3+1]*O[k*3+1]+O[i*3+2]*O[k*3+2]>.35){a+=O[k*3];b+=O[k*3+1];c+=O[k*3+2]}const r=Math.hypot(a,b,c)||1;N[i*3]=a/r;N[i*3+1]=b/r;N[i*3+2]=c/r}}}for(const v of S)smooth.push(v)}
  const between=(a,b,t,round=false)=>{const i=n++;for(const k of names){const s=size[k],o=src[k];if(k==='skinIndex')continue;if(k==='skinWeight'){const m=new Map(),J=src.skinIndex;for(const[c,u]of[[a,1-t],[b,t]])for(let j=0;j<s;j++){const w=o[c*s+j]*u;if(w>0)m.set(J[c*s+j],(m.get(J[c*s+j])||0)+w)}const l=[...m].map(([q,w])=>[q,Math.round(w*1e5)/1e5]).sort((p,q)=>q[1]-p[1]||p[0]-q[0]).slice(0,s);let sum=0;for(const q of l)sum+=q[1];for(let j=0;j<s;j++){J.push(l[j]?.[0]||0);o.push(l[j]?l[j][1]/(sum||1):0)}continue}
      for(let j=0;j<s;j++)o.push(o[a*s+j]*(1-t)+o[b*s+j]*t);if(k==='normal'){const q=o.length-3,l=Math.hypot(o[q],o[q+1],o[q+2])||1;o[q]/=l;o[q+1]/=l;o[q+2]/=l}}
    // and halfway along an edge isn't flat, on a head: it's bowed out a little, by how much the two ends lean apart
    let x=smooth[a*3]*(1-t)+smooth[b*3]*t,y=smooth[a*3+1]*(1-t)+smooth[b*3+1]*t,z=smooth[a*3+2]*(1-t)+smooth[b*3+2]*t;const l=Math.hypot(x,y,z)||1;smooth.push(x/l,y/l,z/l);if(round){const da=(P[b*3]-P[a*3])*smooth[a*3]+(P[b*3+1]-P[a*3+1])*smooth[a*3+1]+(P[b*3+2]-P[a*3+2])*smooth[a*3+2],db=(P[a*3]-P[b*3])*smooth[b*3]+(P[a*3+1]-P[b*3+1])*smooth[b*3+1]+(P[a*3+2]-P[b*3+2])*smooth[b*3+2],lean=smooth[a*3]*smooth[b*3]+smooth[a*3+1]*smooth[b*3+1]+smooth[a*3+2]*smooth[b*3+2];if(lean>.2)for(let j=0;j<3;j++)P[i*3+j]-=.19*(da*smooth[a*3+j]+db*smooth[b*3+j])}return i};
  // How long an edge may be, depending on what it’s next to
  const limit=(a,b)=>{const x=(X(a)+X(b))/2,y=(Yy(a)+Yy(b))/2,z=(Z(a)+Z(b))/2;if(y<M.chin-M.fw*.75||y>M.b[1][1]+M.fw*1.1||Math.abs(x-M.xm)>M.fw*1.3||Math.abs(z-M.z)>M.fw*2)return 9;if(z<M.z-M.fw*.75||y<M.chin-M.fw*.25||y>M.b[1][1]+M.fw*.25)return M.fw*.3;if(Math.abs(x-M.xm)<M.w*1.7&&Math.abs(y-M.y)<M.w*.95)return M.w*.2;for(const e of M.e)if(Math.hypot((x-e[0])/e[2],(y-e[1])/(e[2]))<1.5)return e[2]*.55;return M.w*.5};
  const len=(a,b)=>Math.hypot(X(a)-X(b),Yy(a)-Yy(b),Z(a)-Z(b)),key=(a,b)=>a<b?a*4194304+b:b*4194304+a;
  for(let pass=0;pass<5;pass++){const mid=new Map(),O=[];let any=false;const m=(a,b)=>{const k=key(a,b);if(mid.has(k))return mid.get(k);const v=len(a,b)>limit(a,b)?between(Math.min(a,b),Math.max(a,b),.5,true):-1;mid.set(k,v);return v};
    for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ab=m(a,b),bc=m(b,c),ca=m(c,a),k=(ab>=0)+(bc>=0)+(ca>=0);if(!k){O.push(a,b,c);continue}any=true;
      if(k===3)O.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);else{const R=ab>=0&&(k===1||ca>=0)?[a,b,c,ab,bc,ca]:bc>=0&&(k===1||ab>=0)?[b,c,a,bc,ca,ab]:[c,a,b,ca,ab,bc],[p,q,r,pq,qr,rp]=R;if(k===1)O.push(p,pq,r,pq,q,r);else O.push(p,pq,rp,pq,q,r,pq,r,rp)}}
    I=O;if(!any)break}
  // The line where the lips meet, and another just under it: what’s between them is what opens
  for(const off of[0,-M.d]){const cut=new Map(),O=[],f=i=>Math.abs(X(i)-M.xm)>M.w*1.06||Z(i)<M.z-M.fw*.4||Math.abs(Yy(i)-M.y)>M.w?NaN:Yy(i)-lineY(M,X(i))-off,eps=M.d*.06;
    const at=(a,b)=>{const k=key(a,b);if(cut.has(k))return cut.get(k);let v=-1;const p=f(a),q=f(b);if(p>eps&&q<-eps||p<-eps&&q>eps){const lo=Math.min(a,b),hi=Math.max(a,b),s=f(lo),t=f(hi);v=between(lo,hi,s/(s-t))}cut.set(k,v);return v};
    for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ab=at(a,b),bc=at(b,c),ca=at(c,a),k=(ab>=0)+(bc>=0)+(ca>=0);if(!k)O.push(a,b,c);else if(k===1){const[p,q,r,pq]=ab>=0?[a,b,c,ab]:bc>=0?[b,c,a,bc]:[c,a,b,ca];O.push(p,pq,r,pq,q,r)}else{const[p,q,r,pq,rp]=bc<0?[a,b,c,ab,ca]:ca<0?[b,c,a,bc,ab]:[c,a,b,ca,bc];O.push(p,pq,rp,pq,q,r,pq,r,rp)}}I=O}
  const G=new T.BufferGeometry();for(const k of names)G.setAttribute(k,k==='skinIndex'?new T.BufferAttribute(new Uint16Array(src[k]),size[k]):new T.BufferAttribute(new Float32Array(src[k]),size[k]));G.setIndex(I);G.boundingBox=g.boundingBox?.clone()||null;G.boundingSphere=g.boundingSphere?.clone()||null;return G}
// ---------- what the picture card does with them ----------
const HEAD=`uniform vec4 uFe[2],uFf[2],uFm,uFn,uFo,uFb,uFx,uFy;varying vec3 vFb,vFv;varying vec2 vFd;`;
const VERT=`{vec3 b=position;vFb=b;vFv=vec3(0.,0.,1.);
#ifdef USE_SKINNING
 {mat4 k_=modelViewMatrix*bindMatrixInverse*boneMatX*bindMatrix;vFv=transpose(mat3(k_))*-(k_*vec4(b,1.)).xyz;}
#endif
 float fr=smoothstep(uFo.z-uFo.w*.72,uFo.z-uFo.w*.3,b.z);if(fr>0.&&b.y>uFn.w-uFo.w*.5){float u=(b.x-uFm.x)/uFm.z,y0=uFm.y+(u<0.?uFn.x:uFn.y)*min(u*u,1.3),bel=y0-b.y,A=uFo.w*.135,o=pow(max(0.,1.-u*u),.55),slit=smoothstep(0.,uFn.z,bel);
 float gen=smoothstep(0.,(uFm.y-uFn.w)*.5,bel),D=mix(gen,1.,o*slit)*step(0.,bel)*(1.-smoothstep(0.,uFo.w*.42,uFn.w-b.y))*(1.-smoothstep(uFo.w*.42,uFo.w*.62,abs(b.x-uFm.x)))*fr*uFx.x;transformed.y-=D*A;transformed.z-=D*A*.4;
 transformed.y+=uFx.x*A*.13*o*(1.-smoothstep(0.,uFm.z*.6,-bel))*step(bel,0.)*fr;
 for(int i=0;i<2;i++){float s=i==0?-1.:1.;vec2 c=vec2(uFm.x+s*uFm.z,uFm.y+(i==0?uFn.x:uFn.y)),d=(b.xy-c)/(uFm.z*.85);float g=exp(-dot(d,d)*1.4)*fr;transformed.x+=s*g*(uFx.y*.17-uFx.z*.34)*uFm.z;transformed.y+=g*uFx.w*(uFx.w>0.?.3:.24)*uFm.z;transformed.z-=g*uFx.w*step(0.,uFx.w)*.12*uFm.z;d=(b.xy-c-vec2(s*.35,.95)*uFm.z)/(uFm.z*.8);transformed.y+=exp(-dot(d,d)*1.3)*max(0.,uFx.w)*.17*uFm.z*fr;}
 {vec2 d=(b.xy-uFm.xy)/(uFm.z*vec2(.8,.6));transformed.z+=exp(-dot(d,d))*uFx.z*.22*uFm.z*fr;}
 {float dy=b.y-uFb.y,g=exp(-pow(dy/(uFo.w*(dy<0.?.085:.2)),2.))*fr,a=clamp((abs(b.x-uFb.x)-uFb.z)/(uFb.w-uFb.z),-.3,1.2);transformed.y+=g*uFo.w*(uFy.z*.05+uFy.w*mix(.055,-.03,a))*(1.-smoothstep(1.,1.2,a));transformed.x+=g*clamp((b.x-uFb.x)/(uFb.z*1.1),-1.,1.)*min(0.,uFy.w)*uFo.w*.02*(1.-smoothstep(0.,.5,a));}}vFd=transformed.xy-position.xy;}`;
const FRAG=`vec2 fU=vMapUv,fX=dFdx(vMapUv),fY=dFdy(vMapUv);vec3 fL=vec3(0.);float fA=0.,fE=0.;{vec2 bx=dFdx(vFb.xy),by=dFdy(vFb.xy);float dt=bx.x*by.y-bx.y*by.x;if(vFb.z>uFo.z-uFo.w*.6)for(int i=0;i<2;i++){vec2 q=vFb.xy-uFe[i].xy;float cs=cos(uFf[i].y),sn=sin(uFf[i].y);q=vec2(cs*q.x+sn*q.y,cs*q.y-sn*q.x);float a=q.x/uFe[i].z;if(abs(a)<1.15&&abs(q.y)<uFe[i].z){float k=max(0.,1.-a*a),yu=uFe[i].w*pow(k,.62),yl=-uFf[i].x*pow(k,.8),C=i==0?uFy.x:uFy.y;
  // The eye looks about: the picture of it slides, and its edges don’t
  float in_=smoothstep(1.,.45,length(vec2(a,q.y/(q.y>0.?uFe[i].w:uFf[i].x)*.8)));if(in_>0.&&abs(dt)>1e-14){vec2 s=-uFg.xy*uFe[i].z*in_,ab=vec2(by.y*s.x-by.x*s.y,-bx.y*s.x+bx.x*s.y)/dt;fU+=fX*ab.x+fY*ab.y;}
  if(C>.015){float h=uFe[i].w+uFf[i].x,ed=mix(yu,yl*.8,C),sf=h*.07,on=smoothstep(ed-sf,ed+sf,q.y)*(1.-smoothstep(yu+h*.1,yu+h*.3,q.y))*smoothstep(1.08,.96,abs(a));vec3 c=(i==0?uFl0:uFl1)*mix(.78,1.02,clamp((q.y-ed)/h,0.,1.));float ls=exp(-pow((q.y-ed)/(h*.11),2.))*smoothstep(1.05,.8,abs(a));c=mix(c,vec3(.045,.03,.025),ls*.8);fL=mix(fL,c,on);fA=max(fA,on);}}}}
#ifdef USE_MAP
 vec4 sampledDiffuseColor=textureGrad(map,fU,fX,fY);diffuseColor*=sampledDiffuseColor;
#endif`,AFTER=`diffuseColor.rgb=mix(diffuseColor.rgb,fL,fA);
 {float W=uFm.z,u=(vFb.x-uFm.x)/W,y0=uFm.y+(u<0.?uFn.x:uFn.y)*min(u*u,1.3),v=(y0-vFb.y)/uFn.z,e=pow(max(0.,1.-u*u),.55),J=uFx.x,o=e*J;if(vFb.z>uFo.z-uFo.w*.35&&abs(u)<1.&&v>-.05&&v<1.05){float m=smoothstep(.015,.09,o)*smoothstep(-.05,.02,v)*smoothstep(1.05,.98,v);
  // Behind the lips there’s a room, and it doesn’t stretch: the top teeth are fixed to the skull, the bottom ones and the tongue go down with the jaw, and each is as far back as it ought to be
  float A=uFo.w*.135,up=J*A*.13*e,dn=J*A*e+uFn.z,y=up-clamp(v,0.,1.)*(up+dn);vec2 h=vFb.xy+vFd-uFm.xy,s=-vFv.xy/max(abs(vFv.z),length(vFv)*.45)*sign(vFv.z+1e-6);
  vec3 c=mix(vec3(.10,.022,.02),vec3(.016,.005,.005),smoothstep(0.,.5*W,-y));
  float fw=fwidth(h.y)+1e-6,fx=fwidth(h.x)+1e-6;
  {vec2 q=h+s*W*.34;float T=uFg.z,ty=-J*A*.92+W*(.03+.3*T*min(1.,J*1.6)),r=length(vec2(q.x/(W*.6),(q.y-ty)/(W*(.24+.1*T))));float t=q.y<ty?step(abs(q.x),W*.6):smoothstep(1.+.06,1.-.06,r);vec3 k=vec3(.30,.078,.07)*(.5+.5*smoothstep(-.2*W,.2*W,q.y-ty))*(1.-.28*exp(-pow(q.x/(W*.07),2.))*smoothstep(-.1*W,.15*W,q.y-ty));c=mix(c,k*mix(.45,1.,min(1.,J*1.4)),t);}
  {vec2 q=h+s*W*.16;float a=q.x/W,g=W*.02*sin(a*31.),ed=-J*A+W*(.035-.05*a*a);float t=smoothstep(ed+fw,ed-fw,q.y+g*.25)*smoothstep(.72,.6,abs(a));float n=abs(fract(a*6.5)-.5)*2.;vec3 k=vec3(.47,.42,.35)*(1.-.55*abs(a))*(1.-.3*smoothstep(.75,1.,n)*smoothstep(.5,.1,fx/W*6.5));c=mix(c,k*.8,t);}
  {vec2 q=h+s*W*.13;float a=q.x/W,big=smoothstep(.55,.15,abs(a)),ed=-W*(.135-.03*(1.-big)-.05*a*a);float t=smoothstep(ed-fw,ed+fw,q.y)*smoothstep(.86,.74,abs(a));float n=abs(fract(a*5.2+.5)-.5)*2.;vec3 k=vec3(.56,.51,.43)*(1.-.6*a*a)*(1.-.35*smoothstep(.8,1.,1.-n)*smoothstep(.5,.1,fx/W*5.2));c=mix(c,k,t);}
  // The lips throw a shadow in, and the corners are dark
  c*=mix(.42,1.,smoothstep(0.,W*.2,up-y))*mix(.5,1.,smoothstep(0.,W*.12,y+dn))*smoothstep(1.,.55,abs(u))*mix(.4,1.,smoothstep(W*.04,W*.34,up+dn));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,m);fE=m;}}`;
// ---------- one for each person ----------
const V4=(a,b,c,d)=>new T.Vector4(a,b,c,d),lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace);
export const prepare=(f,scene)=>F?.[f]?fit(F[f],scene):null;
// The same for somebody made here, who comes with their own measurements
export function fit(q,scene){const M=measure(q);scene.traverse(o=>{if(o.isSkinnedMesh&&!o.geometry.userData.face){const g=build(o.geometry,M);g.userData.face=M;o.geometry=g}});const br=q.b;
  return{M,u:{uFe:{value:q.e.map(e=>V4(e[0],e[1],e[2],e[3]))},uFf:{value:q.e.map(e=>V4(e[4],e[5],e[6],0))},uFl0:{value:lin(...q.e[0].slice(7,10))},uFl1:{value:lin(...q.e[1].slice(7,10))},uFm:{value:V4(M.xm,M.y,M.w,0)},uFn:{value:V4(M.l,M.r,M.d,M.chin)},uFo:{value:V4(M.top,M.bot,M.z,M.fw)},uFb:{value:V4((br[2][0]+br[3][0])/2,(br[1][1]+br[4][1]+br[2][1]+br[3][1])/4-M.fw*.02,Math.abs(br[3][0]-br[2][0])/2,Math.abs(br[5][0]-br[0][0])/2)}}}}
export class Face{
  constructor(body,P){this.x=V4(0,0,0,0);this.y=V4(0,0,0,0);this.g=new T.Vector3();this.want=[0,0,0,0,0,0];this.t=Math.random()*4;this.b=0;this.next=1+Math.random()*4;this.dart=0;const own={uFx:{value:this.x},uFy:{value:this.y},uFg:{value:this.g}};
    body.traverse(o=>{if(!o.isSkinnedMesh||!o.geometry.userData.face)return;const m0=o.material,m=o.material=m0.clone(),was=m0.onBeforeCompile,key=m0.customProgramCacheKey?.()||'';m.userData={...m0.userData};
      m.onBeforeCompile=(q,r)=>{was?.call(m,q,r);Object.assign(q.uniforms,P.u,own);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\n'+HEAD).replace('#include <begin_vertex>','#include <begin_vertex>\n'+VERT);q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\n'+HEAD+'uniform vec3 uFl0,uFl1;uniform vec3 uFg;').replace('#include <map_fragment>',FRAG).replace('#include <color_fragment>','#include <color_fragment>\n'+AFTER).replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;','mapN.xy *= normalScale*mix(1.,.3,smoothstep(uFo.z-uFo.w*1.1,uFo.z-uFo.w*.5,vFb.z)*smoothstep(uFn.w-uFo.w*.5,uFn.w-uFo.w*.1,vFb.y));'))};m.customProgramCacheKey=()=>key+'face'})}
  // The feeling somebody’s got. Each is: [corners of the mouth, wide, brows up, brows sad or cross, eyes half shut]
  feel(k){this.mood=MOOD[k]||MOOD.plain}
  tick(dt,talk=0,shape=null){this.t+=dt;const M=this.mood||MOOD.plain,k=1-Math.exp(-dt*7),q=1-Math.exp(-dt*22);const w=shape||[0,0];
    this.x.x+=(Math.min(1,talk)-this.x.x)*q;this.x.y+=(M[1]+w[0]-this.x.y)*(shape?q:k);this.x.z+=(w[1]-this.x.z)*q;this.x.w+=(M[0]-this.x.w)*k;this.g.z+=((shape?w[3]??.12:0)-this.g.z)*q;const lift=talk>.55?.35*(talk-.55):0;this.y.z+=(M[2]+lift-this.y.z)*k;this.y.w+=(M[3]-this.y.w)*k;
    if((this.next-=dt)<0){this.b=1;this.next=Math.random()<.14?.28:1.8+Math.random()*4.6}if(this.b>0)this.b=Math.max(0,this.b-dt/.19);const s=this.b>0?Math.sin(Math.PI*Math.pow(this.b,.7)):0,c=Math.min(1,Math.max(M[4],this.heavy||0,s*1.05));this.y.x=this.y.y=c;
    if((this.dart-=dt)<0){this.dart=.5+Math.random()*2.6;const a=Math.random()<.45?0:1;this.at=[(Math.random()-.5)*.3*a,(Math.random()-.5)*.1*a]}const e=1-Math.exp(-dt*30);this.g.x+=((this.look||this.at)[0]-this.g.x)*e;this.g.y+=((this.look||this.at)[1]-this.g.y)*e}}
export const MOOD={plain:[0,0,0,0,0],happy:[.62,.42,.08,.08,.24],warm:[.36,.2,.06,.1,.12],sad:[-.5,-.1,.1,.9,.2],cross:[-.35,-.1,-.35,-.95,.14],shock:[-.1,-.15,1,.25,0],wry:[.24,.14,.32,-.18,.12],worry:[-.3,0,.45,.75,0],tired:[-.2,0,-.1,.35,.38],hurt:[-.6,.3,-.2,.6,.6]};
// What the lips do for each letter: [wide, round, how open, how far up the tongue goes]
const LIP={a:[.2,0,1,.05],e:[.6,0,.62,.35],i:[.75,0,.45,.5],y:[.6,0,.4,.5],o:[-.1,.85,.8,.05],u:[-.2,1,.5,.1],w:[-.3,1,.3,.1],m:[0,.1,0,.1],b:[0,.1,0,.1],p:[0,.15,0,.1],f:[.2,0,.12,0],v:[.2,0,.12,0],s:[.5,0,.2,.7],z:[.5,0,.2,.7],r:[0,.45,.35,.6],l:[.25,0,.45,1],t:[.3,0,.3,1],d:[.3,0,.3,1],n:[.3,0,.3,1],k:[.1,0,.4,.4],g:[.1,0,.4,.4],h:[.1,0,.6,.1]};
// Reads a line for how it’s being said
const SAID=[[/\b(ha|haha)\b[!,.]|hooray|hurrah|wonderful|lovely|brilliant|marvell?ous|thank you!|i love|so glad|good girl|good lad|well done|oh, yes/i,'happy'],[/how dare|get out|get off|liar|shut up|damn|don’t you (dare|ever)|i said\b|that’s enough|never (?:ever )?touch|murder|coward|put (it|that) down/i,'cross'],[/\bwhat\?!|!\?|\?!|oh my|good god|good lord|where did|how did you|who’s there|you’re (alive|dead)/i,'shock'],[/i’m (so )?sorry|\bdied\b|he’s dead|she’s dead|they’re dead|buried|funeral|i miss|never came (back|home)|lost (him|her|them)|on my own|i couldn’t save/i,'sad'],[/careful|hurry|run!|afraid|frightened|scared|trouble|please\b|can’t breathe|help (me|us)|are you hurt|is (he|she) all right/i,'worry'],[/tired|haven’t slept|long night|yawn/i,'tired'],[/thank you|welcome|glad|my dear|sweetheart|honey|good (morning|evening)|there you are|sit down|have (some|a)/i,'warm']];
export function guess(t){for(const[r,m]of SAID)if(r.test(t))return m;if(/!\s*$/.test(t)&&t.length<60)return'shock';return'plain'}
// And reads what the story says somebody’s face is doing
const DONE=[[/\b(smil|grin|laugh|beam|giggl)/i,'happy'],[/\b(cr(ies|ying)|tears?|weep|sob|chin’s (going|wobbl))/i,'sad'],[/\b(scowl|glar|frown|jaw’s (gone|set)|narrows)/i,'cross'],[/\b(stares?|eyes (go|have gone) wide|mouth(’s| is) open|goes white|gone white)/i,'shock'],[/\b(sighs?|rubs (his|her|their) eyes|closes (his|her|their) eyes)/i,'tired'],[/\b(winces|flinch)/i,'hurt'],[/raises (an|one) eyebrow|one eyebrow/i,'wry']];
export function told(t){for(const[r,m]of DONE)if(r.test(t))return m;return null}
export function lips(t,at){const c=t[Math.max(0,Math.min(t.length-1,Math.floor(at*t.length)))]?.toLowerCase();return LIP[c]||[0,0,c===' '?.25:0]}
