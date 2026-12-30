// Rock that somebody’s dug through, and canyons that the wind has. Both are grown from the map as one solid skin,
// so there are ledges, bulges and overhangs and never the same boulder twice.
import * as T from 'three';import {craggy} from './surface.js';
const step=T.MathUtils.smoothstep,CELL=.375,PAD=3;
const wave=(x,y,z,o)=>Math.sin(x*1.1+o)*Math.sin(z*1.3-o*.7)*.5+Math.sin(x*.47-z*.61+y*.8+o*2)*.45+Math.sin(x*2.7+y*1.9+o)*Math.sin(z*2.3-y*1.4)*.26+Math.sin(z*5.1+x*1.3+y*3.7)*Math.sin(x*4.7-y*2.9)*.1;
// Turn "how solid is it here?" into a surface: one point in every box that the edge passes through
function nets(f,x0,y0,z0,nx,ny,nz){const X=nx+1,Y=ny+1,v=new Float32Array(X*Y*(nz+1)),at=(i,j,k)=>(k*Y+j)*X+i;for(let k=0;k<=nz;k++)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v[at(i,j,k)]=f(x0+i*CELL,y0+j*CELL,z0+k*CELL);
  const P=[],I=[],id=new Int32Array(v.length).fill(-1),E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const g=[];for(let n=0;n<8;n++)g.push(v[at(i+(n&1),j+(n>>1&1),k+(n>>2))]);let a=0,b=0,c=0,n=0;for(const[p,q]of E){if(g[p]>0===g[q]>0)continue;const t=g[p]/(g[p]-g[q]);a+=(p&1)+((q&1)-(p&1))*t;b+=(p>>1&1)+((q>>1&1)-(p>>1&1))*t;c+=(p>>2)+((q>>2)-(p>>2))*t;n++}if(!n)continue;id[at(i,j,k)]=P.length/3;P.push(x0+(i+a/n)*CELL,y0+(j+b/n)*CELL,z0+(k+c/n)*CELL)}
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)};
  for(let k=1;k<nz;k++)for(let j=1;j<ny;j++)for(let i=1;i<nx;i++){const s=v[at(i,j,k)]>0;if(i<nx&&s!==v[at(i+1,j,k)]>0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j-1,k)],id[at(i,j,k)],!s);if(s!==v[at(i,j+1,k)]>0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k-1)],id[at(i,j,k)],!s);if(s!==v[at(i,j,k+1)]>0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i-1,j,k)],id[at(i,j,k)],!s)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
const BAND={larder:[0xd8ecf8,0xa8cfe4,0xe8f6ff,0x8fbcd8],mine:[0x8a6a58,0x6e4e40,0xa07a62,0x5c4238],deep:[0x5c5a66,0x4a4658,0x6e6272,0x3c3a48],gallery:[0x94705a,0x7a5440,0xb08a68,0x644638],flats:[0xd08a62,0xa85a3e,0xe0a878,0x8a4630],skin:[0x9a8478,0x7c665c,0xb49a88,0x685248]};
export function build(p,{stage,above,TS,W,H,skin}){const roofed=p.style==='mine'||p.id==='larder',o=[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0)*.37,TOP=roofed?4.7:6.6,CUT=2.2;
  const rock=(x,y)=>{const cx=Math.max(0,Math.min(W-1,x)),cy=Math.max(0,Math.min(H-1,y)),out=x!==cx||y!==cy;if((p.grid||p.map)[cy][cx]==='#')return 1;return out&&(x<=-PAD||y<=-PAD||x>=W+PAD-1||y>=H+PAD-1)&&roofed?1:0};
  const mask=(X,Z)=>{const x=X/TS+W/2-.5,z=Z/TS+H/2-.5,i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j;return(rock(i,j)*(1-u)+rock(i+1,j)*u)*(1-v)+(rock(i,j+1)*(1-u)+rock(i+1,j+1)*u)*v};
  const memo=new Map(),M=(x,z)=>{const k=Math.round(x*8)*4096+Math.round(z*8);let m=memo.get(k);if(m===undefined)memo.set(k,m=mask(x,z));return m},high=(x,z)=>3.1+Math.sin(x*.31+o)*1.1+Math.sin(z*.27-o)*.9+Math.sin(x*.9+z*.7)*.35;
  const f=roofed?(x,y,z)=>{const m=M(x,z),n=wave(x,y,z,o);return(m-.5)*2.3+n*(.16+.14*step(y,.6,2))+step(.45-y,0,.5)*.16+step(y,1.7,4.3)*.62+Math.max(0,y-3.7-n*.7)*1.5}
    :(x,y,z)=>{const m=M(x,z),t=high(x,z);return(m-.5)*2.3+wave(x,y,z,o)*.2+Math.sin(y*4.4+Math.sin(x*.5)*.8+Math.sin(z*.4))*.13+step(.5-y,0,.6)*.2-Math.max(0,y-t+.5)*1.7};
  const x0=-(W/2+PAD+.5)*TS,z0=-(H/2+PAD+.5)*TS,nx=Math.ceil(-2*x0/CELL),nz=Math.ceil(-2*z0/CELL),band=(BAND[p.id]||BAND.mine).map(c=>new T.Color(c));
  const mat=skin||craggy(new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:1,side:T.DoubleSide}),{moss:-2,scale:.2});
  const make=(g,to)=>{const q=g.attributes.position,c=new Float32Array(q.count*3),a=new T.Color();for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),h=(y+Math.sin(x*.35+o)*.4+Math.sin(z*.3)*.4+Math.sin(x*2+z*1.7)*.08)*1.5+20,k=Math.floor(h),t=step(h-k,.7,1);a.copy(band[(k*3+(k>>2))%4]).lerp(band[((k+1)*3+((k+1)>>2))%4],t);c.set([a.r,a.g,a.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));const m=new T.Mesh(g,mat);m.userData.own=true;m.castShadow=to===stage;m.receiveShadow=true;m.frustumCulled=false;to.add(m);return m};
  const low=make(nets((x,y,z)=>Math.min(f(x,y,z),(CUT-y)*3),x0,-.5,z0,nx,Math.ceil((CUT+1)/CELL),nz),stage);stage.userData.rock=sinks(low,{TS,W,H,CUT});
  make(nets(f,x0,CUT-.4,z0,nx,Math.ceil((TOP-CUT+.8)/CELL),nz),above)}

// In a fight, rock that would stand between you and somebody sinks to knee height. want: one number a tile, 1 to sink it.
const KNEE=.5;
function sinks(m,{TS,W,H,CUT}){const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,y0=new Float32Array(P.count),n0=N.array.slice(),at=new Int32Array(P.count*4),wt=new Float32Array(P.count*4),now=new Float32Array(W*H);let to=now.slice(),busy=false;
  for(let i=0;i<P.count;i++){y0[i]=P.getY(i);const x=Math.max(0,Math.min(W-1.001,P.getX(i)/TS+W/2-.5)),z=Math.max(0,Math.min(H-1.001,P.getZ(i)/TS+H/2-.5)),a=Math.floor(x),b=Math.floor(z),u=x-a,v=z-b;at.set([b*W+a,b*W+a+1,(b+1)*W+a,(b+1)*W+a+1],i*4);wt.set([(1-u)*(1-v),u*(1-v),(1-u)*v,u*v],i*4)}
  return{mesh:m,want(f){to=f;busy=true},step(e){if(!busy)return;busy=false;for(let i=0;i<now.length;i++){const d=to[i]-now[i];if(Math.abs(d)>.01){now[i]+=d*e;busy=true}else now[i]=to[i]}
    const A=P.array,B=N.array;for(let i=0;i<P.count;i++){const j=i*4,k=now[at[j]]*wt[j]+now[at[j+1]]*wt[j+1]+now[at[j+2]]*wt[j+2]+now[at[j+3]]*wt[j+3],s=k>.75?1:k<.25?0:(k-.25)*2,h=CUT+.3-(CUT+.3-KNEE)*s,y=y0[i],q=i*3,c=y>h;A[q+1]=c?h+(y-h)*.06:y;const f=c?Math.min(1,(y-h)*3):0;B[q]=n0[q]*(1-f);B[q+1]=n0[q+1]*(1-f)+f;B[q+2]=n0[q+2]*(1-f)}P.needsUpdate=N.needsUpdate=true}}}
